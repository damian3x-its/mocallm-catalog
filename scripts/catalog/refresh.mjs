// Daily catalog refresh (run by .github/workflows/catalog-refresh.yml).
// Pulls the public model lists of providers whose free roster changes often
// and that can be read without a key (OpenRouter, Kilo, OVH), rewrites the
// auto-discovered rows (`auto: true`) and bumps the version when anything
// changed. Curated rows are never touched here.
//
//   node scripts/catalog/refresh.mjs [--dry-run]
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { familyId, guessModel } from './family.mjs';
import { nextVersion } from './seed.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const file = path.join(root, 'catalog/catalog.json');
const dryRun = process.argv.includes('--dry-run');

async function getJson(url) {
  const res = await fetch(url, { headers: { 'user-agent': 'mocallm-catalog-refresh' }, signal: AbortSignal.timeout(30_000) });
  if (!res.ok) throw new Error(`${url} → HTTP ${res.status}`);
  return res.json();
}
const list = (j) => (Array.isArray(j) ? j : j.data ?? []);
const isFreePrice = (m) => m.pricing && Number(m.pricing.prompt) === 0 && Number(m.pricing.completion) === 0;
const textOnly = (m) => {
  const out = m.architecture?.output_modalities;
  return !out || out.includes('text');
};

function row(provider, m, name) {
  const g = guessModel(m.id, m.context_length);
  const caps = { ...g.caps };
  if (Array.isArray(m.supported_parameters)) caps.tools = m.supported_parameters.includes('tools');
  if (Array.isArray(m.architecture?.input_modalities)) caps.vision = m.architecture.input_modalities.includes('image');
  return { id: familyId(m.id), provider, upstream: m.id, name: name ?? m.name ?? m.id, type: 'chat', context: g.context, free: true, scores: g.scores, caps, auto: true };
}

export const sources = {
  async openrouter() {
    const j = await getJson('https://openrouter.ai/api/v1/models');
    return list(j)
      .filter((m) => isFreePrice(m) && textOnly(m) && m.id !== 'openrouter/free' && !/safety|guard/.test(m.id))
      .map((m) => ({ ...row('openrouter', m), limits: { rpm: 20, rpd: 50 } }));
  },
  async kilo() {
    const j = await getJson('https://api.kilo.ai/api/gateway/models');
    return list(j)
      .filter((m) => /:free$|-free$/.test(m.id) && textOnly(m) && !/safety|guard|^kilo-auto/.test(m.id))
      .map((m) => ({ ...row('kilo', m), limits: { rph: 200 } }));
  },
  async ovh() {
    const j = await getJson('https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/models');
    return list(j)
      .filter((m) => !/guard|embed|bge|whisper|tts|diffusion|-vl-/i.test(m.id))
      .map((m) => ({ ...row('ovh', m, m.id.replace(/[_-]/g, ' ')), limits: { rpm: 2 } }));
  },
};

export function merge(catalog, fresh) {
  const curated = catalog.models.filter((m) => !m.auto);
  const has = new Set(curated.map((m) => `${m.provider}/${m.upstream}`));
  const auto = [];
  for (const [provider, rows] of Object.entries(fresh)) {
    if (rows === null) {
      // Source failed: keep yesterday's rows for it rather than dropping them.
      auto.push(...catalog.models.filter((m) => m.auto && m.provider === provider));
      continue;
    }
    for (const r of rows) if (!has.has(`${r.provider}/${r.upstream}`)) auto.push(r);
  }
  auto.sort((a, b) => `${a.provider}/${a.upstream}`.localeCompare(`${b.provider}/${b.upstream}`));
  const models = [...curated, ...auto];
  const key = (ms) => JSON.stringify(ms.map((m) => [m.id, m.provider, m.upstream, m.caps, m.context]));
  const changed = key(models) !== key(catalog.models);
  return { changed, catalog: changed ? { ...catalog, version: nextVersion(catalog.version), generatedAt: new Date().toISOString(), models } : catalog };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const catalog = JSON.parse(readFileSync(file, 'utf8'));
  const fresh = {};
  for (const [name, fn] of Object.entries(sources)) {
    try {
      fresh[name] = await fn();
      console.log(`${name}: ${fresh[name].length} free models`);
    } catch (err) {
      fresh[name] = null;
      console.warn(`::warning::${name} refresh failed: ${err.message}`);
    }
  }
  const { changed, catalog: next } = merge(catalog, fresh);
  if (!changed) {
    console.log('catalog unchanged');
  } else if (dryRun) {
    console.log(`would write version ${next.version} with ${next.models.length} models`);
  } else {
    writeFileSync(file, JSON.stringify(next, null, 2) + '\n');
    console.log(`wrote version ${next.version} with ${next.models.length} models`);
  }
}
