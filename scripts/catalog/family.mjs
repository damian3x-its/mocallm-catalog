// Shared helpers for catalog scripts. Kept in sync with
// server/src/catalog/heuristics.ts (the server applies the same rules to
// models it discovers at runtime); a server test checks both agree.

/** Provider-independent model name, so the same model on several providers
 *  routes as one family ("gpt-oss-120b", "llama-3.3-70b"). */
export function familyId(upstream) {
  let s = String(upstream).toLowerCase();
  s = s.replace(/^@cf\//, '').replace(/^accounts\/[^/]+\/models\//, '');
  s = s.split('/').pop();
  s = s.replace(/[:-]free$/, '').replace(/[:_\s]+/g, '-');
  for (let i = 0; i < 3; i++) s = s.replace(/-(instruct|versatile|instant|it|fp8|fast|latest|preview|turbo)$/, '');
  s = s.replace(/^meta-llama-/, 'llama-').replace(/^llama(\d)/, 'llama-$1').replace(/^llama-3-3/, 'llama-3.3').replace(/^llama-3-1/, 'llama-3.1');
  return s.replace(/-+/g, '-').replace(/^-|-$/g, '');
}

/** Rough capability/score guess from a model id, for rows with no curated data. */
export function guessModel(upstream, context) {
  const id = String(upstream).toLowerCase();
  const size = Number((id.match(/(\d+(?:\.\d+)?)b\b/) ?? [])[1] ?? 0);
  let intelligence = 60;
  if (size >= 300 || /pro|ultra|large|opus|k2|v4|glm-5|405b/.test(id)) intelligence = 82;
  else if (size >= 60 || /medium|super|120b|235b|sonnet/.test(id)) intelligence = 74;
  else if (size > 0 && size <= 9) intelligence = 45;
  else if (/mini|nano|lite|small|flash-lite|haiku|tiny/.test(id)) intelligence = 55;
  const speed = size > 0 && size <= 9 ? 85 : /nano|mini|lite|flash|lightning|fast/.test(id) ? 75 : 55;
  return {
    scores: { intelligence, speed },
    caps: {
      tools: !/guard|safety|embed|ocr/.test(id),
      vision: /vision|vl\b|-vl|omni|gemini|gemma-?[34]|llama-4|pixtral|glm-4\.\dv/.test(id),
      reasoning: /think|reason|r1|qwq|magistral|gpt-oss|o\d|deepseek-v[34]|nemotron|glm/.test(id),
      coding: /code|coder|devstral|codestral|gpt-oss|kimi|glm|deepseek|qwen3/.test(id),
    },
    context: context || 32768,
  };
}
