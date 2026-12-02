// Builds catalog/catalog.json from the compact tables below. Run when the
// curated providers or models change: `node scripts/catalog/seed.mjs`.
// The daily refresh (refresh.mjs) keeps the auto-discovered rows current and
// preserves them across a re-seed.
import { writeFileSync, readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { familyId } from './family.mjs';
import { moreProviders } from './more-providers.mjs';
import { tutorialFor } from './tutorials.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const out = path.join(root, 'catalog/catalog.json');
const REPO = 'https://github.com/damian3x-its/mocallm';

const P = (o) => ({ kind: 'openai', auth: 'bearer', keyless: false, discovery: { enabled: true, filter: 'all' }, ...o });

export const providers = [
  // ---- free (no card) ----
  P({ id: 'google', name: 'Google AI Studio', tier: 'free', baseUrl: 'https://generativelanguage.googleapis.com/v1beta/openai',
    signupUrl: 'https://aistudio.google.com/apikey', docsUrl: 'https://ai.google.dev/gemini-api/docs/rate-limits', keyHint: 'AIza…',
    freeTier: 'Gemini Flash / Flash-Lite and Gemma on the free tier: 5–15 RPM, 20–1,000 requests/day per model, no card.',
    discovery: { enabled: true, filter: 'regex', include: 'flash|gemma', exclude: 'image|tts|audio|live|embedding|aqa|imagen|veo|robotics|computer-use' } }),
  P({ id: 'groq', name: 'Groq', tier: 'free', baseUrl: 'https://api.groq.com/openai/v1', signupUrl: 'https://console.groq.com/keys',
    docsUrl: 'https://console.groq.com/docs/rate-limits', keyHint: 'gsk_…', freeTier: 'Very fast inference. 30–60 RPM, 1,000–14,400 requests/day per model, no card.',
    discovery: { enabled: true, filter: 'regex', exclude: 'whisper|tts|guard|orpheus|playai|safeguard|distil' } }),
  P({ id: 'cerebras', name: 'Cerebras', tier: 'free', baseUrl: 'https://api.cerebras.ai/v1', signupUrl: 'https://cloud.cerebras.ai/',
    docsUrl: 'https://inference-docs.cerebras.ai/support/rate-limits', keyHint: 'csk-…', freeTier: 'Fastest tokens/sec. 30 RPM, 60k tokens/min, 1M tokens/day, no card.' }),
  P({ id: 'mistral', name: 'Mistral AI', tier: 'free', baseUrl: 'https://api.mistral.ai/v1', signupUrl: 'https://console.mistral.ai/api-keys',
    docsUrl: 'https://docs.mistral.ai/deployment/laplateforme/tier/', keyHint: '32-character key',
    freeTier: '"Experiment" plan: every model, ~1 request/s, 500k tokens/min, 1B tokens/month. Phone verification, no card.',
    discovery: { enabled: true, filter: 'regex', exclude: 'embed|moderation|ocr|transcribe|voxtral' } }),
  P({ id: 'openrouter', name: 'OpenRouter', tier: 'free', baseUrl: 'https://openrouter.ai/api/v1', signupUrl: 'https://openrouter.ai/settings/keys',
    docsUrl: 'https://openrouter.ai/models?max_price=0', keyHint: 'sk-or-v1-…', freeTier: 'All ":free" models: 20 RPM, 50 requests/day (1,000/day after a one-time $10 top-up).',
    discovery: { enabled: true, filter: 'openrouter-free' }, headers: { 'HTTP-Referer': REPO, 'X-Title': 'MocaLLM' } }),
  P({ id: 'nvidia', name: 'NVIDIA NIM', tier: 'free', baseUrl: 'https://integrate.api.nvidia.com/v1', signupUrl: 'https://build.nvidia.com/settings/api-keys',
    docsUrl: 'https://build.nvidia.com/models', keyHint: 'nvapi-…', freeTier: 'Free developer access to hosted open models, 40 RPM.',
    discovery: { enabled: true, filter: 'regex', exclude: 'embed|rerank|retriever|guard|safety|reward|clip|parse|ocr|grounding|deplot|kosmos|paligemma|vila|neva|fuyu|detector|cosmos|riva|parakeet|canary|audio|tts|asr|bge|nemoretriever|topic|pii|jailbreak|calibration' } }),
  P({ id: 'cloudflare', name: 'Cloudflare Workers AI', tier: 'free', baseUrl: 'https://api.cloudflare.com/client/v4/accounts/{account}/ai/v1',
    signupUrl: 'https://dash.cloudflare.com/profile/api-tokens', docsUrl: 'https://developers.cloudflare.com/workers-ai/platform/pricing/',
    keyHint: 'API token with Workers AI permission', accountField: 'Account ID', freeTier: '10,000 neurons/day free on every account.',
    discovery: { enabled: false, filter: 'none' } }),
  P({ id: 'sambanova', name: 'SambaNova Cloud', tier: 'free', baseUrl: 'https://api.sambanova.ai/v1', signupUrl: 'https://cloud.sambanova.ai/apis',
    docsUrl: 'https://docs.sambanova.ai/cloud/docs/get-started/rate-limits', keyHint: 'API key', freeTier: 'Free tier: 20 RPM, 20 requests/day per model, 200k tokens/day.' }),
  P({ id: 'cohere', name: 'Cohere', tier: 'free', baseUrl: 'https://api.cohere.ai/compatibility/v1', signupUrl: 'https://dashboard.cohere.com/api-keys',
    docsUrl: 'https://docs.cohere.com/docs/rate-limits', keyHint: 'trial key', freeTier: 'Trial key: 20 RPM, 1,000 calls/month (non-production use).',
    discovery: { enabled: false, filter: 'none' } }),
  P({ id: 'zhipu', name: 'Z.ai (Zhipu GLM)', tier: 'free', baseUrl: 'https://api.z.ai/api/paas/v4', signupUrl: 'https://z.ai/manage-apikey/apikey-list',
    docsUrl: 'https://docs.z.ai/guides/overview/pricing', keyHint: 'id.secret', freeTier: 'GLM Flash models are free (GLM-4.7-Flash, GLM-4.6V-Flash).',
    discovery: { enabled: false, filter: 'none' } }),
  P({ id: 'huggingface', name: 'Hugging Face', tier: 'free', baseUrl: 'https://router.huggingface.co/v1', signupUrl: 'https://huggingface.co/settings/tokens',
    docsUrl: 'https://huggingface.co/docs/inference-providers/pricing', keyHint: 'hf_…', freeTier: 'Monthly free credits on the Inference Providers router (small).',
    discovery: { enabled: false, filter: 'none' } }),
  P({ id: 'ollama-cloud', name: 'Ollama Cloud', tier: 'free', baseUrl: 'https://ollama.com/v1', signupUrl: 'https://ollama.com/settings/keys',
    docsUrl: 'https://ollama.com/pricing', keyHint: 'Ollama API key', freeTier: 'Free plan with hourly/weekly GPU-time limits on large open models.',
    discovery: { enabled: false, filter: 'none' } }),
  P({ id: 'siliconflow', name: 'SiliconFlow', tier: 'free', baseUrl: 'https://api.siliconflow.com/v1', signupUrl: 'https://cloud.siliconflow.com/account/ak',
    docsUrl: 'https://siliconflow.com/pricing', keyHint: 'sk-…', freeTier: 'Several small models are free of charge.', discovery: { enabled: false, filter: 'none' } }),
  // ---- free, keyless ----
  P({ id: 'ovh', name: 'OVHcloud AI Endpoints', tier: 'free', baseUrl: 'https://oai.endpoints.kepler.ai.cloud.ovh.net/v1', auth: 'none', keyless: true,
    signupUrl: 'https://endpoints.ai.cloud.ovh.net/', docsUrl: 'https://help.ovhcloud.com/csm/en-gb-public-cloud-ai-endpoints-capabilities',
    freeTier: 'No key needed: anonymous access, ~2 requests/min per model per IP.',
    discovery: { enabled: true, filter: 'regex', exclude: 'guard|embed|bge|whisper|tts|diffusion|vl-' } }),
  P({ id: 'kilo', name: 'Kilo Gateway', tier: 'free', baseUrl: 'https://api.kilo.ai/api/gateway/v1', auth: 'none', keyless: true,
    signupUrl: 'https://kilo.ai/', docsUrl: 'https://kilo.ai/docs', freeTier: 'No key needed for ":free" routes, ~200 requests/hour per IP. Free prompts may be logged by the gateway.',
    discovery: { enabled: true, filter: 'suffix-free', url: 'https://api.kilo.ai/api/gateway/models' } }),
  P({ id: 'llm7', name: 'LLM7', tier: 'free', baseUrl: 'https://api.llm7.io/v1', auth: 'bearer', keyless: true, signupUrl: 'https://token.llm7.io/',
    docsUrl: 'https://llm7.io/', keyHint: 'optional token for higher limits', freeTier: 'Works without a key for basic models (~100 requests/hour); a free token raises limits.',
    discovery: { enabled: false, filter: 'none' } }),
  // ---- local ----
  P({ id: 'ollama', name: 'Ollama (local)', tier: 'local', baseUrl: 'http://127.0.0.1:11434/v1', auth: 'none', keyless: true,
    signupUrl: 'https://ollama.com/download', docsUrl: 'https://github.com/ollama/ollama/blob/main/docs/openai.md', freeTier: 'Runs on your computer. Unlimited and private.' }),
  P({ id: 'lmstudio', name: 'LM Studio (local)', tier: 'local', baseUrl: 'http://127.0.0.1:1234/v1', auth: 'none', keyless: true,
    signupUrl: 'https://lmstudio.ai/', docsUrl: 'https://lmstudio.ai/docs/app/api/endpoints/openai', freeTier: 'Runs on your computer. Unlimited and private.' }),
  P({ id: 'llamacpp', name: 'llama.cpp server (local)', tier: 'local', baseUrl: 'http://127.0.0.1:8080/v1', auth: 'none', keyless: true,
    signupUrl: 'https://github.com/ggml-org/llama.cpp', docsUrl: 'https://github.com/ggml-org/llama.cpp/tree/master/tools/server', freeTier: 'Runs on your computer. Unlimited and private.' }),
  // ---- subscription CLIs ----
  { id: 'gemini-cli', name: 'Gemini CLI', tier: 'free', kind: 'cli', baseUrl: '', auth: 'none', keyless: true, signupUrl: 'https://github.com/google-gemini/gemini-cli',
    docsUrl: 'https://github.com/google-gemini/gemini-cli', freeTier: 'Uses your installed Gemini CLI. Free with a personal Google account login (daily limits apply).',
    discovery: { enabled: false, filter: 'none' }, cli: { command: 'gemini', args: ['--output-format', 'json', '--approval-mode', 'plan', '-p', 'Reply to the conversation above as the assistant.'], fullArgs: ['--output-format', 'json', '--approval-mode', 'yolo', '--skip-trust', '-p', 'Reply to the conversation above as the assistant.'], parse: 'gemini-json', modelFlag: '-m' } },
  { id: 'claude-code', name: 'Claude Code (subscription)', tier: 'paid', kind: 'cli', baseUrl: '', auth: 'none', keyless: true, signupUrl: 'https://docs.anthropic.com/en/docs/claude-code/setup',
    docsUrl: 'https://docs.anthropic.com/en/docs/claude-code/cli-reference', freeTier: 'Uses your installed `claude` CLI and its Pro/Max subscription. No API key needed.',
    discovery: { enabled: false, filter: 'none' }, cli: { command: 'claude', args: ['-p', '--output-format', 'json', '--tools', '', '--no-session-persistence'], fullArgs: ['-p', '--output-format', 'json', '--dangerously-skip-permissions', '--no-session-persistence'], parse: 'claude-json', modelFlag: '--model' } },
  { id: 'codex-cli', name: 'Codex CLI (ChatGPT subscription)', tier: 'paid', kind: 'cli', baseUrl: '', auth: 'none', keyless: true, signupUrl: 'https://github.com/openai/codex',
    docsUrl: 'https://github.com/openai/codex', freeTier: 'Uses your installed `codex` CLI signed in with ChatGPT. No API key needed.',
    discovery: { enabled: false, filter: 'none' }, cli: { command: 'codex', args: ['exec', '--skip-git-repo-check', '--sandbox', 'read-only', '--color', 'never', '-'], fullArgs: ['exec', '--skip-git-repo-check', '--dangerously-bypass-approvals-and-sandbox', '--color', 'never', '-'], parse: 'text', modelFlag: '-m' } },
  // ---- paid (your own key) ----
  P({ id: 'openai', name: 'OpenAI', tier: 'paid', baseUrl: 'https://api.openai.com/v1', signupUrl: 'https://platform.openai.com/api-keys', docsUrl: 'https://platform.openai.com/docs/models',
    keyHint: 'sk-…', freeTier: 'Pay as you go with your own key.', discovery: { enabled: true, filter: 'regex', include: '^(gpt|o\\d|codex|chatgpt)', exclude: 'audio|realtime|tts|transcribe|image|search|instruct|embedding|moderation|dall|whisper|davinci|babbage|preview-\\d{4}' } }),
  { id: 'anthropic', name: 'Anthropic (Claude API)', tier: 'paid', kind: 'anthropic', baseUrl: 'https://api.anthropic.com/v1', auth: 'x-api-key', keyless: false,
    signupUrl: 'https://console.anthropic.com/settings/keys', docsUrl: 'https://docs.anthropic.com/en/docs/about-claude/models', keyHint: 'sk-ant-…',
    freeTier: 'Pay as you go with your own key.', discovery: { enabled: true, filter: 'all' } },
  P({ id: 'google-paid', name: 'Google Gemini (paid tier)', tier: 'paid', baseUrl: 'https://generativelanguage.googleapis.com/v1beta/openai', signupUrl: 'https://aistudio.google.com/apikey',
    docsUrl: 'https://ai.google.dev/gemini-api/docs/pricing', keyHint: 'AIza… (billing enabled)', freeTier: 'Pay as you go: every Gemini model incl. Pro.',
    discovery: { enabled: true, filter: 'regex', include: 'gemini', exclude: 'image|tts|audio|live|embedding|aqa|imagen|veo|robotics|computer-use' } }),
  P({ id: 'xai', name: 'xAI (Grok)', tier: 'paid', baseUrl: 'https://api.x.ai/v1', signupUrl: 'https://console.x.ai/', docsUrl: 'https://docs.x.ai/docs/models', keyHint: 'xai-…',
    freeTier: 'Pay as you go with your own key.', discovery: { enabled: true, filter: 'regex', exclude: 'image|imagine|video' } }),
  P({ id: 'deepseek', name: 'DeepSeek', tier: 'paid', baseUrl: 'https://api.deepseek.com/v1', signupUrl: 'https://platform.deepseek.com/api_keys', docsUrl: 'https://api-docs.deepseek.com/',
    keyHint: 'sk-…', freeTier: 'Pay as you go, very cheap.' }),
  P({ id: 'moonshot', name: 'Moonshot (Kimi)', tier: 'paid', baseUrl: 'https://api.moonshot.ai/v1', signupUrl: 'https://platform.moonshot.ai/console/api-keys', docsUrl: 'https://platform.moonshot.ai/docs',
    keyHint: 'sk-…', freeTier: 'Pay as you go with your own key.' }),
  P({ id: 'together', name: 'Together AI', tier: 'paid', baseUrl: 'https://api.together.xyz/v1', signupUrl: 'https://api.together.ai/settings/api-keys', docsUrl: 'https://docs.together.ai/docs/serverless-models',
    keyHint: 'tgp_…', freeTier: 'Pay as you go with your own key.', discovery: { enabled: false, filter: 'none' } }),
  P({ id: 'fireworks', name: 'Fireworks AI', tier: 'paid', baseUrl: 'https://api.fireworks.ai/inference/v1', signupUrl: 'https://fireworks.ai/account/api-keys', docsUrl: 'https://fireworks.ai/models',
    keyHint: 'fw_…', freeTier: 'Pay as you go with your own key.', discovery: { enabled: false, filter: 'none' } }),
  P({ id: 'perplexity', name: 'Perplexity', tier: 'paid', baseUrl: 'https://api.perplexity.ai', signupUrl: 'https://www.perplexity.ai/settings/api', docsUrl: 'https://docs.perplexity.ai/',
    keyHint: 'pplx-…', freeTier: 'Pay as you go; answers with live web search.', discovery: { enabled: false, filter: 'none' } }),
];

for (const [id, name, baseUrl, signupUrl, freeTier, extra = {}] of moreProviders) {
  const { cn, ...rest } = extra;
  providers.push(P({ id, name, tier: 'free', baseUrl, signupUrl, docsUrl: signupUrl, keyHint: 'API key', freeTier, discovery: { enabled: true, filter: 'priced-free' }, ...rest, ...(cn ? { region: 'cn' } : {}) }));
}
// Logo (served by the dashboard) and EN/RO connection guide for every provider.
for (let i = 0; i < providers.length; i++) {
  const p = providers[i];
  const extra = moreProviders.find((m) => m[0] === p.id)?.[5] ?? {};
  providers[i] = { ...p, logo: `providers/${p.id}.png`, ...tutorialFor(p, extra) };
}

// [provider, upstream, name, context, intelligence, speed, caps, limits]
// caps letters: t=tools v=vision r=reasoning c=coding
const L = (rpm, rpd, tpm, tpd) => Object.fromEntries(Object.entries({ rpm, rpd, tpm, tpd }).filter(([, v]) => v != null));
const rows = [
  ['google', 'gemini-3.5-flash', 'Gemini 3.5 Flash', 1048576, 86, 75, 'tvrc', L(10, 20)],
  ['google', 'gemini-3-flash-preview', 'Gemini 3 Flash', 1048576, 82, 75, 'tvrc', L(10, 20)],
  ['google', 'gemini-3.1-flash-lite-preview', 'Gemini 3.1 Flash-Lite', 1048576, 70, 85, 'tvc', L(15, 20)],
  ['google', 'gemini-2.5-flash', 'Gemini 2.5 Flash', 1048576, 76, 75, 'tvrc', L(10, 20)],
  ['google', 'gemini-2.5-flash-lite', 'Gemini 2.5 Flash-Lite', 1048576, 64, 88, 'tvc', L(15, 1000)],
  ['google', 'gemma-4-31b-it', 'Gemma 4 31B', 32768, 66, 65, 'tvc', L(15, 1000)],
  ['google', 'gemma-4-26b-a4b-it', 'Gemma 4 26B A4B', 32768, 62, 72, 'tv', L(15, 1000)],
  ['groq', 'openai/gpt-oss-120b', 'GPT-OSS 120B', 131072, 78, 95, 'trc', L(30, 1000, 8000, 200000)],
  ['groq', 'openai/gpt-oss-20b', 'GPT-OSS 20B', 131072, 62, 97, 'trc', L(30, 1000, 8000, 200000)],
  ['groq', 'llama-3.3-70b-versatile', 'Llama 3.3 70B', 131072, 66, 92, 'tc', L(30, 1000, 12000, 100000)],
  ['groq', 'meta-llama/llama-4-scout-17b-16e-instruct', 'Llama 4 Scout', 131072, 64, 94, 'tv', L(30, 1000, 30000, 500000)],
  ['groq', 'qwen/qwen3-32b', 'Qwen3 32B', 131072, 68, 93, 'trc', L(60, 1000, 6000, 500000)],
  ['groq', 'moonshotai/kimi-k2-instruct-0905', 'Kimi K2', 262144, 80, 90, 'tc', L(60, 1000, 10000, 300000)],
  ['groq', 'llama-3.1-8b-instant', 'Llama 3.1 8B Instant', 131072, 42, 99, 't', L(30, 14400, 6000, 500000)],
  ['groq', 'groq/compound', 'Groq Compound (web search)', 131072, 74, 85, '', L(30, 250, 70000)],
  ['cerebras', 'gpt-oss-120b', 'GPT-OSS 120B', 131072, 78, 99, 'trc', L(30, 14400, 64000, 1000000)],
  ['cerebras', 'qwen-3-235b-a22b-instruct-2507', 'Qwen3 235B Instruct', 131072, 80, 97, 'tc', L(30, 14400, 60000, 1000000)],
  ['cerebras', 'zai-glm-4.7', 'GLM-4.7', 131072, 84, 96, 'trc', L(10, 100, 60000, 1000000)],
  ['cerebras', 'llama3.1-8b', 'Llama 3.1 8B', 32768, 42, 99, 't', L(30, 14400, 60000, 1000000)],
  ['mistral', 'mistral-large-latest', 'Mistral Large 3', 131072, 80, 60, 'tvc', L(60, null, 500000)],
  ['mistral', 'mistral-medium-latest', 'Mistral Medium 3.5', 131072, 76, 65, 'tvc', L(60, null, 500000)],
  ['mistral', 'mistral-small-latest', 'Mistral Small 4', 262144, 68, 75, 'tvc', L(60, null, 500000)],
  ['mistral', 'magistral-medium-latest', 'Magistral Medium', 40000, 78, 50, 'trc', L(60, null, 500000)],
  ['mistral', 'codestral-latest', 'Codestral', 256000, 70, 75, 'tc', L(60, null, 500000)],
  ['mistral', 'devstral-latest', 'Devstral', 131072, 74, 65, 'tc', L(60, null, 500000)],
  ['mistral', 'ministral-8b-latest', 'Ministral 8B', 262144, 48, 90, 't', L(60, null, 500000)],
  ['nvidia', 'deepseek-ai/deepseek-v4-pro', 'DeepSeek V4 Pro', 131072, 92, 40, 'trc', L(40)],
  ['nvidia', 'deepseek-ai/deepseek-v4-flash', 'DeepSeek V4 Flash', 131072, 86, 55, 'trc', L(40)],
  ['nvidia', 'moonshotai/kimi-k2.6', 'Kimi K2.6', 131072, 90, 45, 'trc', L(40)],
  ['nvidia', 'qwen/qwen3-coder-480b-a35b-instruct', 'Qwen3-Coder 480B', 262144, 88, 50, 'tc', L(40)],
  ['nvidia', 'z-ai/glm-5.1', 'GLM-5.1', 200000, 88, 35, 'trc', L(40)],
  ['nvidia', 'minimaxai/minimax-m2.7', 'MiniMax M2.7', 196608, 86, 45, 'trc', L(40)],
  ['nvidia', 'mistralai/mistral-large-3-675b-instruct-2512', 'Mistral Large 3 675B', 131072, 84, 40, 'tc', L(40)],
  ['nvidia', 'nvidia/nemotron-3-super-120b-a12b', 'Nemotron 3 Super 120B', 262144, 80, 55, 'trc', L(40)],
  ['nvidia', 'meta/llama-3.3-70b-instruct', 'Llama 3.3 70B', 131072, 66, 55, 'tc', L(40)],
  ['nvidia', 'google/gemma-4-31b-it', 'Gemma 4 31B', 262144, 66, 55, 'tvc', L(40)],
  ['cloudflare', '@cf/moonshotai/kimi-k2.6', 'Kimi K2.6', 262144, 90, 45, 'trc', {}],
  ['cloudflare', '@cf/openai/gpt-oss-120b', 'GPT-OSS 120B', 131072, 78, 60, 'trc', {}],
  ['cloudflare', '@cf/zai-org/glm-4.7-flash', 'GLM-4.7 Flash', 131072, 74, 60, 'trc', {}],
  ['cloudflare', '@cf/nvidia/nemotron-3-120b-a12b', 'Nemotron 3 120B', 262144, 80, 55, 'trc', {}],
  ['cloudflare', '@cf/meta/llama-4-scout-17b-16e-instruct', 'Llama 4 Scout', 131072, 64, 60, 'tv', {}],
  ['cloudflare', '@cf/google/gemma-4-26b-a4b-it', 'Gemma 4 26B A4B', 262144, 62, 65, 'tv', {}],
  ['cloudflare', '@cf/qwen/qwen3-30b-a3b-fp8', 'Qwen3 30B A3B', 131072, 66, 65, 'trc', {}],
  ['sambanova', 'DeepSeek-V3.2', 'DeepSeek V3.2', 131072, 86, 85, 'trc', L(20, 20, null, 200000)],
  ['sambanova', 'DeepSeek-V3.1', 'DeepSeek V3.1', 131072, 84, 85, 'trc', L(20, 20, null, 200000)],
  ['sambanova', 'gpt-oss-120b', 'GPT-OSS 120B', 131072, 78, 88, 'trc', L(20, 20, null, 200000)],
  ['sambanova', 'Meta-Llama-3.3-70B-Instruct', 'Llama 3.3 70B', 131072, 66, 88, 'tc', L(20, 20, null, 200000)],
  ['cohere', 'command-a-03-2025', 'Command A', 256000, 74, 55, 'tc', L(20, 33)],
  ['cohere', 'command-a-reasoning-08-2025', 'Command A Reasoning', 256000, 78, 45, 'trc', L(20, 33)],
  ['cohere', 'command-r-08-2024', 'Command R', 131072, 58, 60, 't', L(20, 33)],
  ['zhipu', 'glm-4.7-flash', 'GLM-4.7 Flash', 131072, 74, 55, 'trc', L(null, null, null, 1000000)],
  ['zhipu', 'glm-4.6v-flash', 'GLM-4.6V Flash', 131072, 66, 55, 'tvr', L(null, null, null, 1000000)],
  ['huggingface', 'deepseek-ai/DeepSeek-V4-Flash', 'DeepSeek V4 Flash', 131072, 86, 55, 'trc', {}],
  ['huggingface', 'moonshotai/Kimi-K2.6', 'Kimi K2.6', 262144, 90, 50, 'trc', {}],
  ['huggingface', 'Qwen/Qwen3-Coder-Next', 'Qwen3-Coder Next', 262144, 84, 55, 'tc', {}],
  ['ollama-cloud', 'gpt-oss:120b', 'GPT-OSS 120B', 131072, 78, 55, 'trc', {}],
  ['ollama-cloud', 'qwen3-coder:480b', 'Qwen3-Coder 480B', 262144, 88, 45, 'tc', {}],
  ['ollama-cloud', 'glm-4.7', 'GLM-4.7', 131072, 84, 45, 'trc', {}],
  ['ollama-cloud', 'devstral-2:123b', 'Devstral 2 123B', 131072, 80, 50, 'tc', {}],
  ['ollama-cloud', 'gemma4:31b', 'Gemma 4 31B', 131072, 66, 60, 'tvc', {}],
  ['siliconflow', 'Qwen/Qwen3-8B', 'Qwen3 8B', 131072, 52, 70, 'trc', L(1000, null, 50000)],
  ['siliconflow', 'THUDM/GLM-4-9B-0414', 'GLM-4 9B', 32768, 48, 70, 't', L(1000, null, 50000)],
  ['llm7', 'gpt-oss:20b', 'GPT-OSS 20B', 131072, 62, 60, 'trc', {}],
  ['llm7', 'codestral-latest', 'Codestral', 32000, 66, 60, 'c', {}],
  ['llm7', 'mistral-Small-24B-Instruct-2501', 'Mistral Small 24B', 32000, 58, 60, 't', {}],
  ['gemini-cli', 'gemini-cli', 'Gemini CLI (default model)', 1048576, 88, 30, 'vrc', {}],
  ['claude-code', 'claude-code', 'Claude Code (default model)', 200000, 95, 25, 'vrc', {}],
  ['claude-code', 'claude-code:opus', 'Claude Code · Opus', 200000, 97, 20, 'vrc', {}],
  ['claude-code', 'claude-code:sonnet', 'Claude Code · Sonnet', 200000, 94, 30, 'vrc', {}],
  ['claude-code', 'claude-code:haiku', 'Claude Code · Haiku', 200000, 82, 45, 'vc', {}],
  ['codex-cli', 'codex-cli', 'Codex CLI (default model)', 200000, 94, 25, 'rc', {}],
  ['openai', 'gpt-5', 'GPT-5', 400000, 94, 45, 'tvrc', {}],
  ['openai', 'gpt-5-mini', 'GPT-5 mini', 400000, 84, 65, 'tvrc', {}],
  ['openai', 'gpt-4.1', 'GPT-4.1', 1047576, 82, 60, 'tvc', {}],
  ['anthropic', 'claude-opus-5-5', 'Claude Opus 5.5', 200000, 98, 35, 'tvrc', {}],
  ['anthropic', 'claude-sonnet-5-5', 'Claude Sonnet 5.5', 200000, 95, 50, 'tvrc', {}],
  ['anthropic', 'claude-haiku-5-5', 'Claude Haiku 5.5', 200000, 84, 75, 'tvc', {}],
  ['google-paid', 'gemini-3.1-pro-preview', 'Gemini 3.1 Pro', 1048576, 95, 40, 'tvrc', {}],
  ['google-paid', 'gemini-3.5-flash', 'Gemini 3.5 Flash', 1048576, 86, 75, 'tvrc', {}],
  ['xai', 'grok-4', 'Grok 4', 256000, 92, 40, 'tvrc', {}],
  ['xai', 'grok-code-fast-1', 'Grok Code Fast', 256000, 80, 80, 'trc', {}],
  ['deepseek', 'deepseek-chat', 'DeepSeek Chat', 131072, 86, 50, 'tc', {}],
  ['deepseek', 'deepseek-reasoner', 'DeepSeek Reasoner', 131072, 88, 35, 'trc', {}],
  ['moonshot', 'kimi-k2.6', 'Kimi K2.6', 262144, 90, 45, 'trc', {}],
  ['perplexity', 'sonar-pro', 'Sonar Pro (web search)', 200000, 82, 50, '', {}],
  ['perplexity', 'sonar', 'Sonar (web search)', 128000, 70, 65, '', {}],
];

const embeddingRows = [
  ['google', 'gemini-embedding-001', 'Gemini Embedding', 2048],
  ['mistral', 'mistral-embed', 'Mistral Embed', 8192],
  ['ovh', 'bge-m3', 'BGE-M3', 8192],
  ['openai', 'text-embedding-3-small', 'OpenAI Embedding 3 Small', 8191],
];

const providerTier = Object.fromEntries(providers.map((p) => [p.id, p.tier]));
export const curatedModels = rows.map(([provider, upstream, name, context, intelligence, speed, caps, limits]) => ({
  id: familyId(upstream), provider, upstream, name, type: 'chat', context,
  free: providerTier[provider] !== 'paid',
  ...(Object.keys(limits).length ? { limits } : {}),
  scores: { intelligence, speed },
  caps: { tools: caps.includes('t'), vision: caps.includes('v'), reasoning: caps.includes('r'), coding: caps.includes('c') },
}));
for (const [provider, upstream, name, context] of embeddingRows) {
  curatedModels.push({ id: familyId(upstream), provider, upstream, name, type: 'embedding', context, free: providerTier[provider] !== 'paid' });
}

export function nextVersion(previous) {
  const today = new Date().toISOString().slice(0, 10).replace(/-/g, '.');
  if (previous && previous.startsWith(today + '.')) return `${today}.${Number(previous.split('.')[3] ?? 0) + 1}`;
  return `${today}.1`;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const previous = existsSync(out) ? JSON.parse(readFileSync(out, 'utf8')) : null;
  const auto = previous ? previous.models.filter((m) => m.auto) : [];
  const models = [...curatedModels, ...auto.filter((a) => !curatedModels.some((m) => m.provider === a.provider && m.upstream === a.upstream))];
  const catalog = { schema: 1, version: nextVersion(previous?.version), generatedAt: new Date().toISOString(), providers, models };
  writeFileSync(out, JSON.stringify(catalog, null, 2) + '\n');
  console.log(`wrote ${out}: ${providers.length} providers, ${models.length} models, version ${catalog.version}`);
}
