// Step-by-step "how to connect" guides for every provider, in English and
// Romanian. Shown in the dashboard (Providers, Guides) and in docs/PROVIDERS.md.

// Provider-specific details: how to sign up, where the key is, caveats.
const specifics = {
  google: {
    signup: ['Sign in with your Google account', 'Autentifică-te cu contul Google'],
    key: ['Click "Get API key" → "Create API key" (any Google Cloud project works)', 'Apasă „Get API key” → „Create API key” (orice proiect Google Cloud merge)'],
    note: ['Free-tier prompts may be used by Google to improve its products; don\'t send private data. Limits are per model and per day (see the docs link).', 'Prompturile din planul gratuit pot fi folosite de Google pentru a-și îmbunătăți produsele; nu trimite date private. Limitele sunt pe model și pe zi (vezi linkul de documentație).'],
  },
  groq: { signup: ['Sign up with Google, GitHub or email', 'Creează cont cu Google, GitHub sau email'], key: ['Open "API Keys" → "Create API Key"', 'Deschide „API Keys” → „Create API Key”'] },
  cerebras: { signup: ['Sign up with Google, GitHub or email', 'Creează cont cu Google, GitHub sau email'], key: ['Open "API Keys" in the left menu and copy your key', 'Deschide „API Keys” din meniul din stânga și copiază cheia'] },
  mistral: {
    signup: ['Create an account, then choose the free "Experiment" plan (needs phone verification, no card)', 'Creează un cont și alege planul gratuit „Experiment” (cere verificare prin telefon, fără card)'],
    key: ['Open "API Keys" → "Create new key"', 'Deschide „API Keys” → „Create new key”'],
    note: ['On the Experiment plan your requests may be used to train models.', 'Pe planul Experiment cererile tale pot fi folosite la antrenarea modelelor.'],
  },
  openrouter: {
    key: ['Open "Keys" → "Create Key" (leave the credit limit empty)', 'Deschide „Keys” → „Create Key” (lasă limita de credit goală)'],
    note: ['Only models ending in ":free" are used. 50 free requests/day; a one-time $10 top-up raises it to 1,000/day.', 'Se folosesc doar modelele care se termină în „:free”. 50 de cereri gratuite pe zi; o încărcare unică de 10 $ crește limita la 1.000/zi.'],
  },
  nvidia: { signup: ['Create an NVIDIA account (phone verification may be required)', 'Creează un cont NVIDIA (poate cere verificare prin telefon)'], key: ['Open "API Keys" → "Generate API Key"', 'Deschide „API Keys” → „Generate API Key”'] },
  cloudflare: {
    key: ['Create a token with the "Workers AI" template, then copy your Account ID from the dashboard home (right side)', 'Creează un token cu șablonul „Workers AI”, apoi copiază Account ID de pe pagina principală a dashboardului (în dreapta)'],
    note: ['Paste the token as the key and the Account ID in the extra field.', 'Lipește tokenul ca cheie și Account ID în câmpul suplimentar.'],
  },
  cohere: { key: ['Open "API Keys" and copy the Trial key', 'Deschide „API Keys” și copiază cheia Trial'], note: ['Trial keys are free but meant for testing, not production.', 'Cheile Trial sunt gratuite, dar sunt pentru testare, nu pentru producție.'] },
  huggingface: { key: ['Create a "Fine-grained" token with "Make calls to Inference Providers" enabled', 'Creează un token „Fine-grained” cu opțiunea „Make calls to Inference Providers” bifată'] },
  zhipu: { signup: ['Create an account on z.ai (international site)', 'Creează un cont pe z.ai (site-ul internațional)'] },
  sambanova: { key: ['Open "APIs" and create a key', 'Deschide „APIs” și creează o cheie'] },
  aihorde: { note: ['Anonymous key 0000000000 works but gets the lowest priority; answers can take minutes.', 'Cheia anonimă 0000000000 merge, dar are prioritatea cea mai mică; răspunsurile pot dura minute.'] },
  blaze: { signup: ['Create an account and verify it through Discord', 'Creează un cont și verifică-l prin Discord'] },
  kilo: { note: ['Free prompts may be logged by the gateway for training. Don\'t send private data.', 'Prompturile gratuite pot fi înregistrate de gateway pentru antrenare. Nu trimite date private.'] },
  ovh: { note: ['Anonymous access is limited to about 2 requests per minute per model.', 'Accesul anonim e limitat la circa 2 cereri pe minut pentru fiecare model.'] },
};

const localSteps = {
  ollama: [
    ['Install Ollama from https://ollama.com/download', 'Instalează Ollama de pe https://ollama.com/download'],
    ['Download a model in a terminal, e.g. "ollama pull llama3.2" (or qwen3, gemma3, gpt-oss)', 'Descarcă un model din terminal, de ex. „ollama pull llama3.2” (sau qwen3, gemma3, gpt-oss)'],
    ['Make sure Ollama is running (it starts with your computer)', 'Asigură-te că Ollama rulează (pornește odată cu calculatorul)'],
  ],
  lmstudio: [
    ['Install LM Studio from https://lmstudio.ai and download a model in it', 'Instalează LM Studio de pe https://lmstudio.ai și descarcă un model din el'],
    ['Open the "Developer" tab and press "Start Server" (port 1234)', 'Deschide tabul „Developer” și apasă „Start Server” (portul 1234)'],
  ],
  llamacpp: [
    ['Download llama.cpp from https://github.com/ggml-org/llama.cpp/releases and a GGUF model', 'Descarcă llama.cpp de pe https://github.com/ggml-org/llama.cpp/releases și un model GGUF'],
    ['Start the server: "llama-server -m model.gguf --port 8080"', 'Pornește serverul: „llama-server -m model.gguf --port 8080”'],
  ],
};

const cliSteps = {
  'gemini-cli': [
    ['Install Node.js, then run "npm install -g @google/gemini-cli"', 'Instalează Node.js, apoi rulează „npm install -g @google/gemini-cli”'],
    ['Run "gemini" once in a terminal and sign in with your personal Google account', 'Rulează o dată „gemini” într-un terminal și autentifică-te cu contul Google personal'],
  ],
  'claude-code': [
    ['Install Claude Code: "npm install -g @anthropic-ai/claude-code" (or the native installer from the docs)', 'Instalează Claude Code: „npm install -g @anthropic-ai/claude-code” (sau installerul nativ din documentație)'],
    ['Run "claude" once and sign in with your Pro or Max subscription', 'Rulează o dată „claude” și autentifică-te cu abonamentul Pro sau Max'],
  ],
  'codex-cli': [
    ['Install Codex CLI: "npm install -g @openai/codex"', 'Instalează Codex CLI: „npm install -g @openai/codex”'],
    ['Run "codex" once and sign in with your ChatGPT account', 'Rulează o dată „codex” și autentifică-te cu contul ChatGPT'],
  ],
};

const TAB = { free: ['Free', 'Gratuite'], paid: ['Paid', 'Plătite'], local: ['Local & CLI', 'Local și CLI'] };

/** Builds { tutorial: {en, ro}, notes?: {en, ro} } for one provider. */
export function tutorialFor(p, extra = {}) {
  const s = specifics[p.id] ?? {};
  const en = [];
  const ro = [];
  const add = ([e, r]) => {
    en.push(e);
    ro.push(r);
  };
  const tab = p.kind === 'cli' || p.tier === 'local' ? TAB.local : TAB[p.tier];
  const where = [`In MocaLLM open Providers → ${tab[0]} → ${p.name}`, `În MocaLLM deschide Furnizori → ${tab[1]} → ${p.name}`];

  if (p.kind === 'cli') {
    for (const step of cliSteps[p.id] ?? []) add(step);
    add([`${where[0]} and switch it on, then press Test to check the CLI is found`, `${where[1]} și pornește-l, apoi apasă Test ca să verifici că CLI-ul e găsit`]);
    add(['Use it as a model ("' + p.id + '/' + p.id + '") or choose it as the Central coordinator in Settings', 'Folosește-l ca model („' + p.id + '/' + p.id + '”) sau alege-l drept Coordonator central în Setări']);
    if (p.tier === 'paid') add(['It counts as paid: set the paid policy in Settings, or pick it only as coordinator', 'Contează ca plătit: setează politica pentru plătite în Setări sau alege-l doar drept coordonator']);
  } else if (p.tier === 'local') {
    for (const step of localSteps[p.id] ?? [['Start your OpenAI-compatible server', 'Pornește serverul compatibil OpenAI']]) add(step);
    add([`${where[0]}, switch it on and press "Discover models"`, `${where[1]}, pornește-l și apasă „Descoperă modele”`]);
    add(['Your local models now appear in Models and are used by "auto" — free, unlimited and private', 'Modelele locale apar acum în Modele și sunt folosite de „auto” — gratuit, nelimitat și privat']);
  } else if (p.keyless && !p.keyHint) {
    add(['Nothing to do: it works without an account and is switched on by default', 'Nu trebuie să faci nimic: merge fără cont și e pornit implicit']);
    add([`${where[0]} to switch it off or on, or press "Discover models" to refresh its list`, `${where[1]} ca să-l oprești sau să-l pornești, sau apasă „Descoperă modele” ca să-i reîmprospătezi lista`]);
  } else {
    add(s.signup ? [`Open ${p.signupUrl} — ${s.signup[0]}`, `Deschide ${p.signupUrl} — ${s.signup[1]}`] : [`Open ${p.signupUrl} and create a free account`, `Deschide ${p.signupUrl} și creează-ți un cont gratuit`]);
    if (p.tier === 'paid') add(['Add a payment method or credits in the billing section', 'Adaugă o metodă de plată sau credit în secțiunea de facturare']);
    add(s.key ?? ['Create a new API key and copy it (it is usually shown only once)', 'Creează o cheie API nouă și copiaz-o (de obicei se afișează o singură dată)']);
    add([`${where[0]} → Connect, paste the key${p.accountField ? ` and the ${p.accountField}` : ''} and press Connect`, `${where[1]} → Conectează, lipește cheia${p.accountField ? ` și ${p.accountField}` : ''} și apasă Conectează`]);
    add(['MocaLLM tests the key and finds the models; you can add several keys to get more free capacity', 'MocaLLM testează cheia și găsește modelele; poți adăuga mai multe chei ca să ai mai multă capacitate gratuită']);
    if (p.tier === 'paid') add(['Choose in Settings → Paid providers when it may be used (never / only as fallback / prefer)', 'Alege în Setări → Furnizori plătiți când poate fi folosit (niciodată / doar ca rezervă / preferat)']);
    else if (p.keyless) add(['Optional: without a key it already works with lower limits', 'Opțional: fără cheie merge deja, cu limite mai mici']);
  }

  let note = s.note;
  if (extra.cn) note = ['Needs a mainland-China account with real-name verification.', 'Necesită un cont din China continentală cu verificare de identitate.'];
  return { tutorial: { en, ro }, ...(note ? { notes: { en: note[0], ro: note[1] } } : {}) };
}
