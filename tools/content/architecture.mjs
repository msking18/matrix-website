import { icon, codeBlock, callout, badge, table } from '../lib/layout.mjs';

export function architecturePage() {
  const body = `
<section class="section section--tight">
  <div class="container">
    <div class="section-head">
      <span class="eyebrow">Architecture</span>
      <h2>A local control plane with a small, legible surface.</h2>
      <p>Matrix runs entirely on your machine. Clients speak to a loopback-only HTTP server; the core runtime owns orchestration, tools, memory and provenance; providers are adapters at the edge. Nothing leaves the host unless a policy allows it.</p>
    </div>
    <div class="btn-row">
      <a class="btn btn--primary" href="docs/architecture.html">Architecture docs ${icon('arrow')}</a>
      <a class="btn btn--secondary" href="docs/api-reference.html">API reference</a>
    </div>
  </div>
</section>

<section class="section section--flush-top">
  <div class="container">
    <div class="arch">
      <div class="arch__layer">
        <div class="arch__layer-head"><span class="arch__layer-title"><i></i>1 · Clients</span><span class="arch__layer-sub">desktop · CLI · SDK · HTTP</span></div>
        <div class="arch__nodes">
          <div class="arch__node"><strong>Desktop workbench</strong><span>Electron renderer · DAG, provenance, FinOps, vault, settings</span></div>
          <div class="arch__node"><strong>CLI</strong><span>@matrix/cli · run, onboard, blame, memory, mcp, swarm</span></div>
          <div class="arch__node"><strong>SDK</strong><span>@matrix/sdk · typed client, streaming events</span></div>
          <div class="arch__node"><strong>HTTP API</strong><span>OpenAPI 3.1 · /api/v1/* · SSE streams</span></div>
        </div>
      </div>
      <div class="arch__connector">${icon('chevron')} loopback only · 127.0.0.1:4173 ${icon('chevron')}</div>
      <div class="arch__layer arch__layer--accent">
        <div class="arch__layer-head"><span class="arch__layer-title"><i></i>2 · Control plane &amp; core runtime</span><span class="arch__layer-sub">the harness</span></div>
        <div class="arch__nodes">
          <div class="arch__node"><strong>API gateway</strong><span>Auth · scoped tokens · rate limits · SSE</span></div>
          <div class="arch__node"><strong>Orchestrator</strong><span>Conversation DAG · sub-agents · swarms · checkpoints</span></div>
          <div class="arch__node"><strong>Provider adapters</strong><span>Anthropic · Gemini · OpenAI · OpenRouter · local</span></div>
          <div class="arch__node"><strong>Tool runtime</strong><span>Files · shell · search · web · MCP · plugins</span></div>
          <div class="arch__node"><strong>Sandbox</strong><span>Tier 1 workspace-write · Tier 2 container</span></div>
          <div class="arch__node"><strong>Memory bridge</strong><span>Knowledge graph · recall · consolidation · dead-ends</span></div>
          <div class="arch__node"><strong>Provenance</strong><span>Git notes · blame · prompt hashes · approvals</span></div>
          <div class="arch__node"><strong>Governance</strong><span>Approvals · DLP · vault · budgets · audit log</span></div>
        </div>
        <div class="arch__rail">
          <div class="arch__rail-item">${icon('gauge')} Hardware guard</div>
          <div class="arch__rail-item">${icon('wallet')} Metering &amp; FinOps</div>
          <div class="arch__rail-item">${icon('clock')} Automations</div>
          <div class="arch__rail-item">${icon('eye')} Observability</div>
          <div class="arch__rail-item">${icon('plug')} MCP &amp; plugins</div>
        </div>
      </div>
      <div class="arch__connector">${icon('chevron')} outbound only when policy allows ${icon('chevron')}</div>
      <div class="arch__layer">
        <div class="arch__layer-head"><span class="arch__layer-title"><i></i>3 · Providers</span><span class="arch__layer-sub">interchangeable model backends</span></div>
        <div class="arch__nodes">
          <div class="arch__node"><strong>Anthropic</strong><span>Claude models · API key in keychain</span></div>
          <div class="arch__node"><strong>Google Gemini</strong><span>Gemini models · API key in keychain</span></div>
          <div class="arch__node"><strong>OpenAI</strong><span>GPT models · API key in keychain</span></div>
          <div class="arch__node"><strong>OpenRouter</strong><span>Multi-vendor gateway · model routing</span></div>
          <div class="arch__node"><strong>Local</strong><span>Ollama · LM Studio · OpenAI-compatible</span></div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section section-divider">
  <div class="container">
    <div class="section-head">
      <span class="eyebrow">Request lifecycle</span>
      <h2>What happens when you press enter.</h2>
      <p>A turn moves through the same governed path whether it was started in the desktop app, the CLI or the SDK.</p>
    </div>
    <div class="steps" style="max-width:820px">
      <div class="step"><h4>Authenticate &amp; scope</h4><p>The request is checked against the caller's token scopes and the workspace policy. Missing scopes fail before any model is contacted.</p></div>
      <div class="step"><h4>Assemble context</h4><p>The orchestrator loads the conversation DAG, workspace rules, agent definition, relevant memory and any attached files.</p></div>
      <div class="step"><h4>Budget &amp; DLP gate</h4><p>Estimated cost is checked against workspace, agent and turn budgets. Outbound content is scanned for secrets and sensitive data.</p></div>
      <div class="step"><h4>Dispatch to provider</h4><p>The provider adapter streams the response. Tool calls are parsed and routed to the tool runtime — never executed directly by the model.</p></div>
      <div class="step"><h4>Mediate tools</h4><p>Each tool call is checked against the agent's tool scope and approval policy, then executed inside the sandbox tier for the workspace.</p></div>
      <div class="step"><h4>Checkpoint &amp; record</h4><p>Writes are checkpointed to a git worktree. Provenance records model, prompt hash, cost and approval; metering updates the ledger.</p></div>
      <div class="step"><h4>Stream events</h4><p>Turn, tool, approval and cost events stream back to every subscribed client over SSE.</p></div>
    </div>
  </div>
</section>

<section class="section section-divider">
  <div class="container">
    <div class="section-head">
      <span class="eyebrow">Subsystems</span>
      <h2>Separation of concerns, not a monolith.</h2>
    </div>
    <div class="bento">
      <article class="card span-2"><div class="card__icon">${icon('workflow')}</div><h3>Orchestrator</h3><p>Owns the conversation DAG, turn scheduling, sub-agent delegation, swarm coordination and checkpoints. It never talks to a provider directly — adapters do.</p></article>
      <article class="card span-2"><div class="card__icon">${icon('cpu')}</div><h3>Provider adapters</h3><p>Normalize streaming, tool calls, token accounting and errors across 14 provider adapters. Adding a provider does not change the tool or memory contract.</p></article>
      <article class="card span-2"><div class="card__icon">${icon('shield')}</div><h3>Sandbox</h3><p>Mediates every shell command and file write. Tier 1 confines writes to the workspace; Tier 2 runs execution in an isolated container.</p></article>
      <article class="card span-2"><div class="card__icon">${icon('database')}</div><h3>Memory bridge</h3><p>Exposes the local knowledge graph to agents through a bounded toolset: search, save, relate, consolidate, forget and repair.</p></article>
      <article class="card span-2"><div class="card__icon">${icon('fingerprint')}</div><h3>Provenance</h3><p>Writes attribution into git notes and an append-only audit log. Resolves any changed line to its turn, model, prompt hash and cost.</p></article>
      <article class="card span-2"><div class="card__icon">${icon('lock')}</div><h3>Governance</h3><p>Enforces scoped tokens, approval policies, DLP rules, secret vaulting, budgets and webhook notifications at the control-plane boundary.</p></article>
    </div>
  </div>
</section>

<section class="section section-divider">
  <div class="container">
    <div class="section-head">
      <span class="eyebrow">Trust boundaries</span>
      <h2>Local-first is an architecture, not a slogan.</h2>
      <p>Matrix binds its control plane to loopback, stores credentials in the OS keychain, and keeps conversation, memory and provenance data on disk in your workspace.</p>
    </div>
    <div class="reveal">
      ${table(
        ['Boundary', 'What crosses it', 'Default'],
        [
          ['Renderer → control plane', 'User actions, prompts, settings', 'Loopback HTTP with session auth'],
          ['Control plane → provider', 'Prompt context, tool results', 'Only when a turn is dispatched; DLP-scanned'],
          ['Agent → host filesystem', 'File reads and writes', 'Sandbox tier 1: workspace-write only'],
          ['Agent → shell', 'Commands and output', 'Mediated; approval policy applies'],
          ['Agent → network', 'HTTP requests', 'Denied unless the tool scope and policy allow it'],
          ['Plugin / MCP → runtime', 'Tool calls and resources', 'Scoped permissions; 18 scopes available'],
          ['Telemetry', 'Usage analytics', 'None by default'],
        ]
      )}
    </div>
    ${callout('note', '<strong>Prototype status.</strong> This site documents the current implementation of Matrix (v0.1). Interfaces may evolve before a stable release; anything not yet implemented is marked as roadmap in the documentation.')}
  </div>
</section>

<section class="section section-divider">
  <div class="container">
    <div class="cta-band">
      <h2>Go deeper into the runtime.</h2>
      <p>The documentation covers each subsystem with settings, commands, endpoints and examples drawn from the source.</p>
      <div class="btn-row">
        <a class="btn btn--primary btn--lg" href="docs/architecture.html">Read architecture docs ${icon('arrow')}</a>
        <a class="btn btn--secondary btn--lg" href="docs/api-reference.html">API reference</a>
      </div>
    </div>
  </div>
</section>
`;
  return {
    title: 'Architecture',
    description: 'How Matrix is built: a loopback-only control plane, core runtime with orchestrator, provider adapters, sandbox, memory, provenance and governance, plus interchangeable provider backends.',
    active: 'architecture',
    body,
  };
}
