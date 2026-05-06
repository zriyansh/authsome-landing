export const nav = {
  links: [
    { label: "Docs", href: "https://authsome.mbajaj.me" },
    { label: "PyPI", href: "https://pypi.org/project/authsome/" },
    { label: "GitHub", href: "https://github.com/manojbajaj95/authsome" },
  ],
};

export const hero = {
  eyebrow: "Local credential broker",
  headline: "Local auth for AI agents.",
  subhead:
    "Log in once via OAuth2 or API key. Authsome keeps credentials fresh for every agent. Locally, headlessly, with zero cloud dependency.",
  primaryCommand: "uvx authsome login github",
  secondary: {
    label: "Source on GitHub",
    href: "https://github.com/manojbajaj95/authsome",
  },
  meta: "MIT · Python 3.13+ · macOS, Linux, WSL",
};

export const terminalLines = [
  { prompt: "$", text: "uvx authsome login github", delay: 0 },
  { prompt: "", text: "→ opening browser at http://127.0.0.1:7999/callback", delay: 700, muted: true },
  { prompt: "", text: "Successfully logged in to github (default).", delay: 1500, success: true },
  { prompt: "$", text: "uvx authsome run -- python agent.py", delay: 1900 },
  { prompt: "", text: "→ proxy bound to 127.0.0.1:53317", delay: 2500, muted: true },
  { prompt: "", text: "→ child env: OPENAI_API_KEY=authsome-proxy-managed", delay: 2800, muted: true },
  { prompt: "", text: "→ injecting Authorization for api.openai.com", delay: 3100, muted: true },
];

export const specs = [
  { value: "13", label: "OAuth2 providers" },
  { value: "31", label: "API-key providers" },
  { value: "5", label: "architecture layers" },
  { value: "0", label: "cloud dependencies" },
  { value: "MIT", label: "license" },
];

export const context = {
  eyebrow: "Why this exists",
  body:
    "Agents run without an interactive session. Tokens expire, rotate, and need refresh. The same auth has to work in cron, CI, SSH, background workers, and parallel pipelines. Hardcoded env tokens leak or go stale, and rebuilding flow logic, token storage, refresh handling, and per-provider config for every project is a tax you pay forever. Authsome is the local credential layer your agent calls at runtime. One encrypted store, every provider, every machine. The agent process never has to hold the secret.",
};

export const architecture = {
  eyebrow: "Architecture",
  title: "Five layers, one orchestrator.",
  caption:
    "Each layer has a single bounded responsibility. Layers do not reach sideways. Explicit orchestrators compose them, so every layer is independently testable and swappable.",
  layers: [
    { name: "identity", body: "Signed principal chain. actor = agent, subject = user." },
    { name: "policy", body: "Allow / deny gate evaluated before any credential read." },
    { name: "vault", body: "Per-profile encrypted SQLite store under ~/.authsome/." },
    { name: "auth", body: "OAuth2 + API-key flows. PKCE, device code, browser bridge." },
    { name: "audit", body: "Append-only log of every read, refresh, and policy decision." },
  ],
};

export const runModes = {
  eyebrow: "Two run modes",
  title: "Sidecar or library. Same internals.",
  items: [
    {
      label: "Sidecar",
      command: "uvx authsome run -- python agent.py",
      body:
        "Local HTTP proxy bound to 127.0.0.1. The child process points at it via HTTP_PROXY. Authorization headers are injected at the proxy boundary, so the agent never sees the raw secret in its environment.",
    },
    {
      label: "Library",
      command: "from authsome.context import AuthsomeContext",
      body:
        "Programmatic API for in-process credential reads. Same vault, same policy, same audit log. Use it when a proxy will not fit your runtime.",
    },
  ],
};

export const codeSplit = {
  eyebrow: "Drop-in",
  title: "No auth code in your agent.",
  caption:
    "The SDK reads OPENAI_API_KEY as usual. Inside the process, the value is the placeholder authsome-proxy-managed. The real key is attached at the proxy boundary on the way out.",
  code: `# agent.py
from openai import OpenAI

client = OpenAI()  # reads OPENAI_API_KEY

resp = client.responses.create(
    model="gpt-4.1-mini",
    input="hello",
)
print(resp.output_text)
`,
  command: "uvx authsome run -- python agent.py",
};

export const features = {
  eyebrow: "What is in the box",
  title: "Built for the way agents actually run.",
  items: [
    { title: "Encrypted vault", body: "Per-profile SQLite store under ~/.authsome/. Master key file at mode 0600, derived from your passphrase." },
    { title: "Automatic refresh", body: "OAuth2 tokens renew before expiry. Stale credentials are refreshed on read." },
    { title: "Profiles", body: "Independent namespaces: default, work, per-agent. Connections do not cross profiles." },
    { title: "Multiple connections", body: "Personal and team credentials per provider, side by side via --connection." },
    { title: "Headless flows", body: "Device-code grant for SSH and CI. Browser-bridge form for raw API keys." },
    { title: "Custom providers", body: "Drop a JSON file in ~/.authsome/providers/ to override or add a service." },
    { title: "Audit log", body: "Every credential read, refresh, and policy decision appended to ~/.authsome/audit.log." },
    { title: "Doctor", body: "uvx authsome doctor checks home layout, encryption availability, and provider parsing." },
  ],
};

export const providers = {
  eyebrow: "Providers",
  title: "Forty-four out of the box.",
  caption: "Anything else via custom providers. A single JSON file in ~/.authsome/providers/.",
  oauth: [
    "Atlassian", "Discord", "GitHub", "GitLab", "Google", "HubSpot",
    "Klaviyo", "Linear", "Microsoft", "Notion", "Postiz", "Slack", "X",
  ],
  apiKey: [
    "Ahrefs", "Apollo", "Ashby", "Beehiiv", "Brevo", "Buffer", "Calendly", "Clearbit",
    "Dub.co", "G2", "Hunter", "Instantly", "Intercom", "Keywords Everywhere",
    "Lemlist", "Livestorm", "Mailchimp", "Mention Me", "OpenAI", "Optimizely",
    "Postmark", "Resend", "Rewardful", "SavvyCal", "SEMrush", "SendGrid",
    "Tolt", "Typeform", "Wistia", "Zapier",
  ],
};

export const comparison = {
  eyebrow: "Compared",
  title: "Where authsome fits.",
  columns: ["Authsome", ".env files", "Doppler / Infisical", "1Password CLI"],
  rows: [
    { label: "Local-only by design", values: [true, true, false, true] },
    { label: "Built for agents", values: [true, false, false, false] },
    { label: "Open source", values: [true, true, "partial", false] },
    { label: "Free for individuals", values: [true, true, "limited", "limited"] },
    { label: "Automatic OAuth2 refresh", values: [true, false, false, false] },
    { label: "Device code flow", values: [true, false, false, false] },
    { label: "Multi-account per provider", values: [true, false, true, true] },
    { label: "Header injection at proxy", values: [true, false, false, false] },
    { label: "No SaaS dependency", values: [true, true, false, "partial"] },
  ] as const,
};

export const security = {
  eyebrow: "Security",
  title: "Credentials never leave your machine.",
  bullets: [
    "Encrypted SQLite vault under ~/.authsome/. Master key file at mode 0600.",
    "API keys are never accepted as command-line arguments. Only the local browser-bridge form or a masked terminal prompt.",
    "Append-only audit log records every credential read, refresh, and policy decision.",
    "No telemetry. No cloud sync. No account. Egress only to providers you authorize.",
    "MIT licensed. Read every line.",
  ],
};

export const faq = {
  eyebrow: "Questions",
  items: [
    {
      q: "Where are credentials stored?",
      a: "On your machine, in a per-profile encrypted SQLite vault under ~/.authsome/. The master key file is at mode 0600 and the encryption key is derived from your passphrase.",
    },
    {
      q: "Does authsome talk to any cloud?",
      a: "No. There is no SaaS, no account, no telemetry. Authsome only contacts the providers you authorize, for OAuth refresh and the API calls your agent itself makes.",
    },
    {
      q: "How does sidecar mode work?",
      a: "uvx authsome run starts a local mitmproxy-based HTTP proxy on 127.0.0.1, points the child process at it via HTTP_PROXY and HTTPS_PROXY, and injects the right Authorization header on outbound requests. Provider-specific placeholder env vars like OPENAI_API_KEY=authsome-proxy-managed let SDKs initialize without crashing.",
    },
    {
      q: "Can I add my own provider?",
      a: "Yes. Drop a JSON file describing the OAuth2 or API-key flow in ~/.authsome/providers/<name>.json. Custom providers always win over bundled ones with the same name.",
    },
    {
      q: "How is this different from Doppler, Infisical, or 1Password?",
      a: "Those are config and secrets managers. They deliver the raw secret to your environment, where the agent process holds it. Authsome injects auth headers at the proxy boundary, so the agent never sees the secret value. It also handles OAuth refresh automatically and runs entirely on your machine without an account.",
    },
    {
      q: "Is authsome production-ready?",
      a: "Authsome is open source, MIT licensed, and tested. The proxy and vault are in active development. Read the changelog and the source before depending on it for high-stakes systems.",
    },
  ],
};

export const footerCta = {
  headline: "Run an agent in five minutes.",
  command: "uvx authsome login github",
  github: "https://github.com/manojbajaj95/authsome",
  docs: "https://authsome.mbajaj.me",
};

export const footer = {
  links: [
    { label: "Docs", href: "https://authsome.mbajaj.me" },
    { label: "GitHub", href: "https://github.com/manojbajaj95/authsome" },
    { label: "PyPI", href: "https://pypi.org/project/authsome/" },
    { label: "License", href: "https://github.com/manojbajaj95/authsome/blob/main/LICENSE" },
  ],
  copyright: "authsome · MIT licensed",
};
