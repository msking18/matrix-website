import { icon, codeBlock, callout, badge, table, cmdBar } from '../lib/layout.mjs';

function featureBlock({ eyebrow, title, text, bullets = [], visual, id = '' }) {
  return `<section class="feature-block"${id ? ` id="${id}"` : ''}>
  <div class="feature-block__copy">
    <span class="eyebrow">${eyebrow}</span>
    <h2>${title}</h2>
    <p>${text}</p>
    ${bullets.length ? `<ul>${bullets.map((b) => `<li>${icon('check')}<span>${b}</span></li>`).join('')}</ul>` : ''}
  </div>
  <div class="feature-block__visual">${visual}</div>
</section>`;
}

export function featuresPage() {
  const body = `
<section class="section section--tight">
  <div class="container">
    <div class="section-head">
      <span class="eyebrow">Features</span>
      <h2>One runtime for the whole agentic loop.</h2>
      <p>Matrix covers the full lifecycle of an agent run — planning, delegation, execution, memory, verification and accounting — so you stop stitching together five tools and a prayer.</p>
    </div>
    <div class="btn-row">
      <a class="btn btn--primary" href="docs/index.html">Read the docs ${icon('arrow')}</a>
      <a class="btn btn--secondary" href="architecture.html">See the architecture</a>
    </div>
  </div>
</section>

<div class="container">
  ${featureBlock({
    id: 'dag',
    eyebrow: 'Orchestration',
    title: 'Conversations are graphs, not transcripts.',
    text: 'Every turn is a node. Branch from any point to explore an alternative, rewind without losing the original path, and merge the result you trust. Sub-agents run as child branches with their own model and tool scope.',
    bullets: [
      'Branch, rewind and compare alternative approaches side by side',
      'Parallel sub-agents with inherited — never expanded — permissions',
      'Swarm sessions with shared contract files and conflict resolution',
      'Checkpoints before every write, so any turn can be restored',
    ],
    visual: codeBlock({
      title: 'matrix -p — governed run',
      lang: 'bash',
      code: `<span class="tok-c"># dispatch a governed run with a budget cap</span>
<span class="tok-f">matrix</span> -p <span class="tok-s">"Add search to the docs site"</span> \\
  --provider anthropic --model claude-sonnet-4-5 \\
  --permission-mode supervised \\
  --max-budget-usd 5

<span class="tok-c"># fork turn 6 to try a different approach</span>
<span class="tok-f">matrix</span> -p <span class="tok-s">"Implement the index with Pagefind instead"</span> --fork 6
<span class="tok-f">matrix</span> nodes`,
    }),
  })}

  ${featureBlock({
    id: 'routing',
    eyebrow: 'Multi-model routing',
    title: 'The right model for each job — not one model for everything.',
    text: 'Matrix treats providers as interchangeable adapters behind one runtime. Assign a model per agent, per turn or per task; fall back automatically when a provider is unavailable; keep the same tools, memory and provenance regardless of who answers.',
    bullets: [
      'Anthropic, Google Gemini, OpenAI, OpenRouter and local endpoints',
      'Per-agent model overrides with fallback chains',
      'Streaming responses, tool calls and reasoning traces',
      'Bring your own keys — stored in the OS keychain, never in the repo',
    ],
    visual: `<div class="card" style="padding:18px">
      <div class="wb-panel__head"><h4>Model assignment</h4><span>workspace defaults</span></div>
      <div class="wb-commit"><code>planner</code><span>Decompose tasks · read-only</span><em>claude-sonnet-4-5</em></div>
      <div class="wb-commit"><code>coder</code><span>Implement changes · edit + shell</span><em>gemini-2.5-flash</em></div>
      <div class="wb-commit"><code>reviewer</code><span>Verify diffs · tests</span><em>gpt-4.1</em></div>
      <div class="wb-commit"><code>classifier</code><span>Route cheap tasks locally</span><em>ollama/qwen3</em></div>
      <div class="wb-commit"><code>fallback</code><span>When primary is rate-limited</span><em>openrouter/auto</em></div>
      <div class="wb-inspector__note" style="margin-top:12px"><strong>Same contract everywhere.</strong> Tools, memory and provenance do not change when the model does.</div>
    </div>`,
  })}

  ${featureBlock({
    id: 'sandbox',
    eyebrow: 'Execution boundary',
    title: 'Agents can act. Within limits you set.',
    text: 'Shell commands, file writes and network access are mediated by a tiered sandbox. Choose how much freedom each workspace gets, and require approval for the operations that matter.',
    bullets: [
      'Tier 1 — workspace-write: writes confined to the project, shell mediated',
      'Tier 2 — container: full process isolation for untrusted or generated code',
      'Approval policies for shell, writes, network and destructive commands',
      'Hardware guard: VRAM thresholds, GPU residency and overflow policy',
    ],
    visual: `<div class="card" style="padding:18px">
      <div class="wb-panel__head"><h4>Sandbox tiers</h4><span>workspace setting</span></div>
      <div class="wb-commit"><code>tier 1</code><span>Workspace-write · mediated shell</span><em>default</em></div>
      <div class="wb-commit"><code>tier 2</code><span>Container isolation · no host writes</span><em>strict</em></div>
      <div class="wb-commit"><code>approval</code><span>on-write · on-shell · on-network</span><em>policy</em></div>
      <div class="wb-commit"><code>guard</code><span>VRAM threshold · GPU residency · overflow policy</span><em>hardware</em></div>
      <div class="wb-inspector__note" style="margin-top:12px"><strong>Fail closed.</strong> If the sandbox cannot be established, the tool call is refused — not silently run on the host.</div>
    </div>`,
  })}

  ${featureBlock({
    id: 'memory',
    eyebrow: 'Persistent memory',
    title: 'Agents that remember what worked — and what didn’t.',
    text: 'Matrix keeps a local knowledge graph of decisions, patterns, entities and dead-ends. Agents recall relevant context at the start of a turn, save durable facts as they learn them, and consolidate duplicates over time.',
    bullets: [
      'Search, save, relate and forget facts through a dedicated toolset',
      'Dead-end records stop agents from repeating failed approaches',
      'Consolidation, contradiction detection and graph repair',
      'Export and import the graph as portable JSON',
    ],
    visual: codeBlock({
      title: 'memory tools — agent view',
      lang: 'json',
      code: `<span class="tok-p">{</span>
  <span class="tok-f">"tool"</span><span class="tok-p">:</span> <span class="tok-s">"memory_search"</span><span class="tok-p">,</span>
  <span class="tok-f">"query"</span><span class="tok-p">:</span> <span class="tok-s">"docs search index build step"</span><span class="tok-p">,</span>
  <span class="tok-f">"limit"</span><span class="tok-p">:</span> <span class="tok-n">5</span>
<span class="tok-p">}</span>

<span class="tok-c">// → returns decisions, patterns and active dead-ends</span>
<span class="tok-c">//   ranked by relevance to the current workspace</span>`,
    }),
  })}

  ${featureBlock({
    id: 'provenance',
    eyebrow: 'Provenance',
    title: 'Every line has a paper trail.',
    text: 'Matrix records model, prompt hash, cost, turn and approval against every changed line, stored as git notes alongside your commits. Reviewers can see how code was produced without leaving the repository.',
    bullets: [
      'Per-line attribution via git notes — travels with the repo',
      'Prompt hashes and cost recorded per turn',
      'Approval records linked to the operations they authorized',
      'Exportable audit trail for compliance review',
    ],
    visual: codeBlock({
      title: 'matrix blame',
      lang: 'bash',
      code: `<span class="tok-f">$</span> matrix blame src/search/index.ts --lines 42-44

<span class="tok-n">42</span>  <span class="tok-k">export function</span> <span class="tok-f">buildIndex</span>(docs) {
<span class="tok-n">43</span>    <span class="tok-k">return</span> docs.<span class="tok-f">map</span>(toRecord);
<span class="tok-n">44</span>  }

<span class="tok-c">  model      claude-sonnet-4-5</span>
<span class="tok-c">  turn       #14 · branch feat/docs-search</span>
<span class="tok-c">  prompt     sha256:9f2c…a41e</span>
<span class="tok-c">  cost       $0.42</span>
<span class="tok-c">  approval   auto · policy on-write</span>`,
    }),
  })}

  ${featureBlock({
    id: 'governance',
    eyebrow: 'Governance &amp; FinOps',
    title: 'Spend, access and risk — under one policy.',
    text: 'Budgets are enforced before a request is dispatched. API tokens carry only the scopes they need. Sensitive data is scanned before it leaves the machine, and secrets stay in the vault.',
    bullets: [
      'Per-workspace, per-agent and per-turn budget caps',
      '18 granular permission scopes for tokens and plugins',
      'DLP scanning and secret vaulting before outbound calls',
      'Append-only audit log and webhook notifications',
    ],
    visual: `<div class="card" style="padding:18px">
      <div class="wb-panel__head"><h4>Budget enforcement</h4><span>workspace · $10.00 cap</span></div>
      <div class="wb-bars">
        <div class="wb-bar"><div class="wb-bar__top"><span>Anthropic · Claude</span><span>$0.94 · 51%</span></div><div class="wb-bar__track"><div class="wb-bar__fill" style="width:51%;--pc:var(--provider-anthropic)"></div></div></div>
        <div class="wb-bar"><div class="wb-bar__top"><span>OpenAI · GPT</span><span>$0.46 · 25%</span></div><div class="wb-bar__track"><div class="wb-bar__fill" style="width:25%;--pc:var(--provider-openai)"></div></div></div>
        <div class="wb-bar"><div class="wb-bar__top"><span>Google · Gemini</span><span>$0.31 · 17%</span></div><div class="wb-bar__track"><div class="wb-bar__fill" style="width:17%;--pc:var(--provider-gemini)"></div></div></div>
      </div>
      <div class="wb-inspector__note" style="margin-top:14px"><strong>Hard stop at the cap.</strong> Turns that would exceed the budget are rejected with a clear error, not queued silently.</div>
    </div>`,
  })}

  ${featureBlock({
    id: 'extensibility',
    eyebrow: 'Extensibility',
    title: 'Script it, extend it, schedule it.',
    text: 'Everything the desktop app can do is available through the CLI, the typed SDK and the local HTTP API. Add capabilities with MCP servers and plugins, and automate recurring work with schedules and webhooks.',
    bullets: [
      'Typed TypeScript SDK with streaming turn events',
      'OpenAPI 3.1 description at /api/v1/openapi.json',
      'MCP servers and plugins with scoped permissions',
      'Automations: scheduled and event-triggered runs',
    ],
    visual: codeBlock({
      title: 'sdk — stream a turn',
      lang: 'ts',
      code: `<span class="tok-k">import</span> { MatrixClient } <span class="tok-k">from</span> <span class="tok-s">'@matrix/sdk'</span>;

<span class="tok-k">const</span> client = <span class="tok-k">new</span> <span class="tok-f">MatrixClient</span>({
  baseUrl: <span class="tok-s">'http://127.0.0.1:4173'</span>,
  token: process.env.<span class="tok-f">MATRIX_TOKEN</span>,
});

<span class="tok-k">const</span> [workspace] = <span class="tok-k">await</span> client.<span class="tok-f">listWorkspaces</span>();

<span class="tok-k">const</span> turn = <span class="tok-k">await</span> client.<span class="tok-f">dispatchTurn</span>(workspace.id, {
  prompt: <span class="tok-s">'Add a search index to the docs site'</span>,
  agent: <span class="tok-s">'coder'</span>,
});

<span class="tok-k">for await</span> (<span class="tok-k">const</span> event <span class="tok-k">of</span> client.<span class="tok-f">subscribeEventsSse</span>({ workspaceId: workspace.id })) {
  console.<span class="tok-f">log</span>(event.topic, event.type, event.data);
}`,
    }),
  })}
</div>

<section class="section">
  <div class="container">
    <div class="cta-band">
      <h2>See it running on your machine.</h2>
      <p>Install the CLI, run onboarding, and explore the workbench. Every feature above is documented with commands, settings and examples.</p>
      <div class="btn-row">
        <a class="btn btn--primary btn--lg" href="downloads.html">Download Matrix ${icon('arrow')}</a>
        <a class="btn btn--secondary btn--lg" href="docs/index.html">${icon('book')} Documentation</a>
      </div>
    </div>
  </div>
</section>
`;
  return {
    title: 'Features',
    description: 'Explore Matrix features: conversation DAG orchestration, multi-model routing, tiered sandboxes, persistent memory, git-native provenance, governance, FinOps and extensibility.',
    active: 'features',
    body,
  };
}
