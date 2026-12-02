// Additional free OpenAI-compatible providers. Their free rosters change
// often, so they ship without curated model rows: models are discovered from
// the provider's /models endpoint when you connect a key ("priced-free" keeps
// only zero-priced models when the provider publishes prices).
//
// [id, name, baseUrl, signupUrl, freeTier, extra]
export const moreProviders = [
  ['pollinations', 'Pollinations', 'https://gen.pollinations.ai/v1', 'https://enter.pollinations.ai', 'Free publishable key; shared free capacity that refills every hour.', { keyless: false }],
  ['aihorde', 'AI Horde', 'https://oai.aihorde.net/v1', 'https://aihorde.net/register', 'Crowd-sourced volunteer GPUs. Free, slow; use the key 0000000000 for anonymous access or register for priority.', { keyHint: '0000000000 (anonymous) or your key' }],
  ['llmtr', 'LLMTR', 'https://llmtr.com/v1', 'https://llmtr.com', 'Daily free-model quotas.'],
  ['gizmo', 'Gizmo', 'https://api.gizmoplatforms.com/api/v1', 'https://gizmoplatforms.com/developers', 'Monthly free-model request allowance.'],
  ['blockrun', 'BlockRun', 'https://api.blockrun.ai/v1', 'https://user.blockrun.ai/dashboard/keys', 'Several zero-priced models.'],
  ['speka', 'Speka', 'https://speka.me/v1', 'https://speka.me/dashboard/keys', 'Shared monthly free credits.'],
  ['kenari', 'Kenari', 'https://kenari.id/v1', 'https://kenari.id', 'Shared daily free chat quota.'],
  ['kiosapi', 'KiosAPI', 'https://api.kiosapi.id/v1', 'https://kiosapi.id/dashboard/keys', 'Shared daily free chat quota.'],
  ['apinex', 'APINex', 'https://api.apinex.bond/v1', 'https://apinex.bond/keys', 'Shared daily free chat quota.'],
  ['onomeo', 'onomeo', 'https://onomeo.com/v1', 'https://onomeo.com/dashboard', 'About 30 free calls every 5 hours (shared).'],
  ['iteracompute', 'IteraCompute', 'https://api.iteracompute.com/v1', 'https://iteracompute.com/free/', 'Around 30M free tokens per month (shared allowance).'],
  ['typhoon', 'Typhoon', 'https://api.opentyphoon.ai/v1', 'https://playground.opentyphoon.ai', 'Free research API (Thai/English models).'],
  ['plugsky', 'Plugsky', 'https://plugsky.com/v1', 'https://plugsky.com/dashboard', 'Free chat model aliases.'],
  ['inferbase', 'Inferbase', 'https://api.inferbase.ai/v1', 'https://inferbase.ai', 'Shared monthly and daily free allowance.'],
  ['simplellm', 'SimpleLLM', 'https://api.simplellm.eu/v1', 'https://app.simplellm.eu', 'Shared hourly and daily free quota (EU-hosted).'],
  ['electronhub', 'ElectronHub', 'https://api.electronhub.ai/v1', 'https://app.electronhub.ai', 'Shared weekly free credits.'],
  ['experiential', 'Experiential Labs', 'https://api.experientiallabs.ai/v1', 'https://platform.experientiallabs.ai', 'Shared monthly free credits.'],
  ['router9', 'Router9', 'https://api.router9.com/v1', 'https://www.router9.com', 'Shared monthly free credits.'],
  ['septor', 'Septor Labs', 'https://api.septorlabs.com/v1', 'https://septorlabs.com/dashboard', 'Daily free-model quota.'],
  ['clod', 'CLōD', 'https://api.clod.io/v1', 'https://app.clod.io', 'Shared daily free requests.'],
  ['blaze', 'BlazeAPI', 'https://api.blazeapi.org/paid/v1', 'https://blazeapi.org/dashboard', 'Daily free tokens after Discord verification.'],
  ['lucidity', 'Lucidity Composite', 'https://composite.lucidity.sh/v1', 'https://composite.lucidity.sh', 'Daily free-model requests.'],
  ['airforce', 'Api.Airforce', 'https://api.airforce/v1', 'https://api.airforce', 'Daily free requests, about 1 per minute.'],
  ['dreamprompting', 'DreamPrompting', 'https://dreamprompting.com/api/v1', 'https://dreamprompting.com', 'Rolling 24-hour free token and request budget.'],
  ['waterfall', 'Waterfall', 'https://api.getwaterfall.org/v1', 'https://getwaterfall.org', 'Community-run free models.'],
  ['logfare', 'Logfare', 'https://logfare.ai/v1', 'https://logfare.ai', 'Fair-use free models.'],
  ['bai', 'B.AI', 'https://api.b.ai/v1', 'https://b.ai', 'Promotional free model(s).'],
  ['radeon', 'AMD Radeon Cloud', 'https://developer.amd.com.cn/radeon/api/v1', 'https://developer.amd.com.cn/radeon/tokenfactory', 'Free shared models on AMD GPUs.'],
  ['agnes', 'Agnes AI', 'https://apihub.agnes-ai.com/v1', 'https://platform.agnes-ai.com', 'Free key; in-house models currently served at no cost.'],
  ['reka', 'Reka', 'https://api.reka.ai/v1', 'https://platform.reka.ai', 'Free credits on signup.'],
  ['routeway', 'Routeway', 'https://api.routeway.ai/v1', 'https://routeway.ai', 'Free key with free models.'],
  ['bazaarlink', 'BazaarLink', 'https://bazaarlink.ai/api/v1', 'https://bazaarlink.ai', 'Free key with free models.'],
  ['ainative', 'AINative Studio', 'https://api.ainative.studio/api/v1', 'https://ainative.studio', 'Free key with free models.'],
  ['aion', 'Aion Labs', 'https://api.aionlabs.ai/v1', 'https://www.aionlabs.ai', 'Free key with free models.'],
  ['requesty', 'Requesty', 'https://router.requesty.ai/v1', 'https://www.requesty.ai', 'Free key; router with free models.'],
  ['navy', 'NavyAI', 'https://api.navy/v1', 'https://api.navy', 'Free key with a daily free allowance.'],
  ['nara', 'NaraRouter', 'https://router.bynara.id/v1', 'https://router.bynara.id', 'Free key with free models.'],
  ['sealion', 'SEA-LION', 'https://api.sea-lion.ai/v1', 'https://sea-lion.ai', 'Free key; Southeast-Asian language models.'],
  ['orcarouter', 'OrcaRouter', 'https://api.orcarouter.ai/v1', 'https://www.orcarouter.ai', 'Free key with free models.'],
  ['unorouter', 'UnoRouter', 'https://api.unorouter.com/v1', 'https://unorouter.com', 'Free key with free models.'],
  ['xkiro', 'xKiro', 'https://api.xkiro.com/v1', 'https://xkiro.com', 'Free key with free models.'],
  ['anyapi', 'AnyAPI', 'https://api.anyapi.ai/v1', 'https://anyapi.ai', 'Advertises 100k free tokens/day on basic models.'],
  ['longcat', 'LongCat', 'https://api.longcat.chat/openai/v1', 'https://longcat.chat/platform', 'Free daily allowance; email signup works outside China.'],
  ['modelscope', 'ModelScope', 'https://api-inference.modelscope.cn/v1', 'https://modelscope.cn/my/myaccesstoken', 'Free daily calls on Qwen, DeepSeek and GLM.', { cn: true }],
  ['qianfan', 'Baidu Qianfan', 'https://qianfan.baidubce.com/v2', 'https://console.bce.baidu.com/qianfan/overview', 'Free ERNIE models.', { cn: true }],
  ['volcengine', 'Volcengine Ark', 'https://ark.cn-beijing.volces.com/api/v3', 'https://console.volcengine.com/ark', 'Free daily tokens on Doubao models.', { cn: true }],
  ['xfyun', 'iFlytek Spark', 'https://spark-api-open.xf-yun.com/v1', 'https://console.xfyun.cn', 'Spark Lite is free.', { cn: true }],
];

// Domain used to fetch each provider's logo (favicon).
export const logoDomains = {
  google: 'aistudio.google.com', 'google-paid': 'ai.google.dev', groq: 'groq.com', cerebras: 'cerebras.ai', mistral: 'mistral.ai',
  openrouter: 'openrouter.ai', nvidia: 'nvidia.com', cloudflare: 'cloudflare.com', sambanova: 'sambanova.ai', cohere: 'cohere.com',
  zhipu: 'z.ai', huggingface: 'huggingface.co', 'ollama-cloud': 'ollama.com', ollama: 'ollama.com', siliconflow: 'siliconflow.com',
  ovh: 'ovhcloud.com', kilo: 'kilo.ai', llm7: 'llm7.io', lmstudio: 'lmstudio.ai', llamacpp: 'github.com', 'gemini-cli': 'gemini.google.com',
  'claude-code': 'claude.ai', 'codex-cli': 'openai.com', openai: 'openai.com', anthropic: 'anthropic.com', xai: 'x.ai',
  deepseek: 'deepseek.com', moonshot: 'moonshot.ai', together: 'together.ai', fireworks: 'fireworks.ai', perplexity: 'perplexity.ai',
  'opencode-zen': 'opencode.ai', radeon: 'amd.com',
};
for (const [id, , , signup] of moreProviders) logoDomains[id] ??= new URL(signup).hostname.replace(/^(www|app|platform|console|user|playground)\./, '');
