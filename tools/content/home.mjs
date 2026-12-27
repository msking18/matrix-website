import { icon, codeBlock, cmdBar, callout, badge, table } from '../lib/layout.mjs';

export function homePage() {
  const body = `
<section class="hero">
  <div class="container hero__grid">
    <div class="hero__copy">
      <span class="pill"><span class="pill__dot"></span>Local-first agent harness · v1.0.0</span>
      <h1>
        <span class="line">One harness.</span>
        <span class="line">Every model.</span>
        <span class="line gradient-text">Full provenance.</span>
      </h1>
      <p class="hero__lede">Matrix is the <strong>local-first control plane for agentic coding</strong>. Route work across Anthropic, Gemini, OpenAI, OpenRouter, local models and more inside one governed runtime — with sandboxed execution, persistent memory, and git-native provenance for every line changed.</p>
      <div class="btn-row hero__cta">
        <a class="btn btn--primary btn--lg" href="downloads.html">Download v1.0.0 ${icon('arrow')}</a>
        <a class="btn btn--secondary btn--lg" href="architecture.html">${icon('layers')} Explore the architecture</a>
      </div>
      <div class="hero__install">${cmdBar('matrix -p "Explain this repo" --permission-mode read-only')}</div>
      <div class="hero__stats">
        <div><div class="stat__value">14</div><div class="stat__label">Provider adapters</div></div>
        <div><div class="stat__value">2</div><div class="stat__label">Sandbox tiers</div></div>
        <div><div class="stat__value">18</div><div class="stat__label">Scoped API permissions</div></div>
        <div><div class="stat__value"><em>0</em></div><div class="stat__label">Telemetry by default</div></div>
      </div>
    </div>
    <div class="hero__visual">
      <div class="graph-card">
        <div class="graph-card__head">
          <span class="graph-card__title"><i></i>conversation DAG · matrix-website</span>
          <span class="graph-card__meta">7 nodes · 6 edges · 2 aux</span>
        </div>
        <div class="graph-card__canvas">
          <svg class="graph-svg" data-graph viewBox="0 0 680 380" role="img" aria-label="Interactive conversation DAG of the seeded Matrix workspace: a root planning node branches to a gateway router and a dead-end, the router hot-swaps to an OpenRouter branch and forks a local arena, with memory ADR and commit provenance nodes."></svg>
        </div>
        <dl class="graph-card__detail" data-graph-detail aria-live="polite"></dl>
      </div>
    </div>
  </div>
</section>

<section class="provider-strip" aria-label="Supported providers">
  <div class="container provider-strip__inner">
    <span class="provider-strip__label">One harness · 14 provider adapters</span>
    <div class="provider-list">
      <span class="provider" style="--pc:var(--provider-anthropic)"><i></i>Anthropic <small>Claude</small></span>
      <span class="provider" style="--pc:var(--provider-gemini)"><i></i>Google <small>Gemini</small></span>
      <span class="provider" style="--pc:var(--provider-openai)"><i></i>OpenAI <small>GPT</small></span>
      <span class="provider" style="--pc:var(--provider-openrouter)"><i></i>OpenRouter <small>300+ models</small></span>
      <span class="provider" style="--pc:var(--provider-local)"><i></i>Local <small>Ollama · LM Studio</small></span>
      <span class="provider" style="--pc:var(--text-tertiary)"><i></i><small>+ Groq, DeepSeek, xAI, Mistral, Together, Cerebras, llama.cpp, vLLM</small></span>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow">Why Matrix exists</span>
      <h2>Agentic coding is powerful. Unmanaged, it is also opaque.</h2>
      <p>Every serious team hits the same three walls. Matrix was built to remove them — without asking you to hand your codebase to another cloud.</p>
    </div>
    <div class="bento">
      <article class="card card--hover span-2 reveal">
        <div class="card__icon">${icon('globe')}</div>
        <h3>Provider lock-in</h3>
        <p>Your workflow should not reset when a better model ships. Matrix treats providers as interchangeable backends behind one agent runtime, one tool contract and one conversation model.</p>
        <div class="card__meta">${badge('implemented', 'Implemented')}</div>
      </article>
      <article class="card card--hover span-2 reveal">
        <div class="card__icon">${icon('wallet')}</div>
        <h3>Invisible spend</h3>
        <p>Multi-agent runs burn tokens in parallel. Matrix meters every turn, enforces per-workspace budgets, and shows cost per agent, per model and per task before the invoice arrives.</p>
        <div class="card__meta">${badge('implemented', 'Implemented')}</div>
      </article>
      <article class="card card--hover span-2 reveal">
        <div class="card__icon">${icon('fingerprint')}</div>
        <h3>Unverifiable changes</h3>
        <p>When an agent edits forty files, “the model did it” is not an audit trail. Matrix records model, prompt hash, cost and approval against every changed line in git.</p>
        <div class="card__meta">${badge('implemented', 'Implemented')}</div>
      </article>
    </div>
  </div>
</section>

<section class="section section--flush-top">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow">The platform</span>
      <h2>Everything an agent needs. Everything you need to trust it.</h2>
      <p>Matrix is not a chat wrapper. It is a full runtime: orchestration, tools, sandboxes, memory, governance and observability — designed as one system.</p>
    </div>
    <div class="bento">
      <article class="card card--hover span-3 reveal">
        <div class="card__icon">${icon('workflow')}</div>
        <h3>Conversation DAG &amp; orchestration</h3>
        <p>Every conversation is a directed acyclic graph. Branch from any turn, run sub-agents in parallel, and merge results without losing context.</p>
        <div class="feature-rows">
          <div class="feature-row">${icon('check')}<span>Branch, rewind and compare alternative approaches</span></div>
          <div class="feature-row">${icon('check')}<span>Sub-agent delegation with inherited, never-expanded permissions</span></div>
          <div class="feature-row">${icon('check')}<span>Swarm sessions with shared contracts and conflict resolution</span></div>
        </div>
        <a class="card__link" href="docs/workflows.html">Workflow documentation ${icon('arrow')}</a>
      </article>
      <article class="card card--hover span-3 reveal">
        <div class="card__icon">${icon('cpu')}</div>
        <h3>Multi-model routing</h3>
        <p>Pick a model per agent, per turn or per task. Mix Claude for implementation, Gemini for planning, GPT for review and a local model for cheap classification.</p>
        <div class="feature-rows">
          <div class="feature-row">${icon('check')}<span>Anthropic, Gemini, OpenAI, OpenRouter and local endpoints</span></div>
          <div class="feature-row">${icon('check')}<span>Per-agent model overrides and fallback chains</span></div>
          <div class="feature-row">${icon('check')}<span>Streaming responses, tool calls and reasoning traces</span></div>
        </div>
        <a class="card__link" href="docs/providers.html">Provider documentation ${icon('arrow')}</a>
      </article>
      <article class="card card--hover span-2 reveal">
        <div class="card__icon">${icon('shield')}</div>
        <h3>Sandboxed execution</h3>
        <p>Shell commands and file writes run inside a tiered sandbox. Tier 1 confines writes to the workspace; Tier 2 isolates execution in a container.</p>
        <a class="card__link" href="docs/agents-and-tools.html">Tools &amp; sandbox ${icon('arrow')}</a>
      </article>
      <article class="card card--hover span-2 reveal">
        <div class="card__icon">${icon('database')}</div>
        <h3>Persistent memory</h3>
        <p>A local knowledge graph of decisions, patterns and dead-ends. Agents recall what worked, avoid what failed, and carry context across sessions.</p>
        <a class="card__link" href="docs/memory.html">Memory documentation ${icon('arrow')}</a>
      </article>
      <article class="card card--hover span-2 reveal">
        <div class="card__icon">${icon('fingerprint')}</div>
        <h3>Git-native provenance</h3>
        <p>Every changed line is attributed to a model, a prompt hash and a cost. Ask <code>matrix blame</code> who wrote a line — and why.</p>
        <a class="card__link" href="docs/provenance.html">Provenance documentation ${icon('arrow')}</a>
      </article>
      <article class="card card--hover span-3 reveal">
        <div class="card__icon">${icon('lock')}</div>
        <h3>Governance built in</h3>
        <p>Scoped API tokens, approval gates, DLP scanning, secret vaulting, webhook notifications and an append-only audit log — all local to your machine.</p>
        <div class="feature-rows">
          <div class="feature-row">${icon('check')}<span>18 granular permission scopes for API tokens and plugins</span></div>
          <div class="feature-row">${icon('check')}<span>Approval policies for shell, writes and network access</span></div>
          <div class="feature-row">${icon('check')}<span>Hardware guard: VRAM thresholds, GPU residency and overflow policy</span></div>
        </div>
        <a class="card__link" href="docs/governance.html">Governance documentation ${icon('arrow')}</a>
      </article>
      <article class="card card--hover span-3 reveal">
        <div class="card__icon">${icon('terminal')}</div>
        <h3>Desktop, CLI, SDK &amp; API</h3>
        <p>Drive Matrix from the Electron workbench, a scriptable CLI, a typed TypeScript SDK, or the local HTTP API on <code>127.0.0.1:4173</code>.</p>
        <div class="feature-rows">
          <div class="feature-row">${icon('check')}<span>OpenAPI 3.1 description at <code>/api/v1/openapi.json</code></span></div>
          <div class="feature-row">${icon('check')}<span>SSE streaming for turns, tool calls and approvals</span></div>
          <div class="feature-row">${icon('check')}<span>Plugin &amp; MCP ecosystem with scoped permissions</span></div>
        </div>
        <a class="card__link" href="docs/sdk.html">SDK &amp; API documentation ${icon('arrow')}</a>
      </article>
    </div>
  </div>
</section>

<section class="section section-divider">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow">The workbench</span>
      <h2>Watch the run, not just the answer.</h2>
      <p>The Matrix desktop workbench makes the agent runtime legible: the conversation DAG, the provenance trail and the cost ledger are first-class views — not logs you grep afterwards.</p>
    </div>
    <div class="workbench reveal" data-workbench>
      <div class="workbench__bar">
        <span class="code-block__dots"><i></i><i></i><i></i></span>
        <span class="workbench__title">Matrix — matrix-website</span>
        <span class="workbench__bar-right"><span class="status-dot"></span>control plane · 127.0.0.1:4173</span>
      </div>
      <div class="workbench__body">
        <div class="wb-side" role="tablist" aria-label="Workbench views" aria-orientation="vertical">
          <div class="wb-side__label">Workspace</div>
          <button class="wb-nav" type="button" role="tab" id="wb-tab-dag" aria-selected="true" aria-controls="wb-panel-dag" data-wb-target="dag">${icon('workflow')} Graph <span class="wb-nav__count">7</span></button>
          <button class="wb-nav" type="button" role="tab" id="wb-tab-provenance" aria-selected="false" aria-controls="wb-panel-provenance" data-wb-target="provenance">${icon('fingerprint')} Provenance <span class="wb-nav__count">42</span></button>
          <button class="wb-nav" type="button" role="tab" id="wb-tab-finops" aria-selected="false" aria-controls="wb-panel-finops" data-wb-target="finops">${icon('wallet')} Usage <span class="wb-nav__count">$1.84</span></button>
          <div class="wb-side__label" style="margin-top:10px">Orchestrate</div>
          <button class="wb-nav" type="button" role="tab" id="wb-tab-agents" aria-selected="false" aria-controls="wb-panel-agents" data-wb-target="agents">${icon('users')} Swarms <span class="wb-nav__count">4</span></button>
        </div>
        <div class="wb-main">
          <div class="wb-panel is-active" data-wb-panel="dag" id="wb-panel-dag" role="tabpanel" aria-labelledby="wb-tab-dag">
            <div class="wb-panel__head"><h4>Graph</h4><span>7 nodes · 6 edges · 2 aux</span></div>
            <div class="wb-dag" data-dag>
              <div class="wb-dag__bar">
                <span class="wb-dag__chip">Topology</span>
                <span class="wb-dag__legend">
                  <span><i class="wb-dag__swatch wb-dag__swatch--seq"></i>SEQUENTIAL</span>
                  <span><i class="wb-dag__swatch wb-dag__swatch--hot"></i>HOT_SWAP_HANDOFF</span>
                  <span><i class="wb-dag__swatch wb-dag__swatch--arena"></i>ARENA_FORK</span>
                  <span><i class="wb-dag__swatch wb-dag__swatch--mem"></i>MEMORY_ANCHOR</span>
                </span>
              </div>
              <div class="wb-dag__canvas">
                <svg class="wb-dag__svg" data-dag-svg viewBox="0 0 680 380" role="group" aria-label="Conversation DAG of the seeded Matrix workspace: a root planning node branches to a gateway router and a dead-end, the router hot-swaps to an OpenRouter branch and forks a local arena, with memory ADR and commit provenance nodes."></svg>
              </div>
              <dl class="wb-dag__detail" data-dag-detail aria-live="polite"></dl>
            </div>
          </div>
          <div class="wb-panel" data-wb-panel="provenance" id="wb-panel-provenance" role="tabpanel" aria-labelledby="wb-tab-provenance">
            <div class="wb-panel__head"><h4>Provenance</h4><span>git-native · per-line attribution</span></div>
            <div class="wb-commit"><code>a3f9c21</code><span>feat: add docs search index</span><em>claude-sonnet-4-5 · $0.42</em></div>
            <div class="wb-commit"><code>7b2e0d4</code><span>fix: correct TOC scrollspy offset</span><em>gpt-4.1 · $0.18</em></div>
            <div class="wb-commit"><code>c91d5aa</code><span>docs: provider configuration matrix</span><em>gemini-2.5-flash · $0.11</em></div>
            <div class="wb-commit"><code>e4f8b07</code><span>chore: regenerate search index</span><em>local/qwen3-coder · $0.00</em></div>
            <div class="wb-inspector__note" style="margin-top:14px"><strong>matrix blame</strong> resolves any line to its turn, model, prompt hash and approval record.</div>
          </div>
          <div class="wb-panel" data-wb-panel="finops" id="wb-panel-finops" role="tabpanel" aria-labelledby="wb-tab-finops">
            <div class="wb-panel__head"><h4>Usage &amp; FinOps</h4><span>workspace budget · $10.00</span></div>
            <div class="wb-bars">
              <div class="wb-bar"><div class="wb-bar__top"><span>Anthropic · Claude</span><span>$0.94 · 51%</span></div><div class="wb-bar__track"><div class="wb-bar__fill" style="width:51%;--pc:var(--provider-anthropic)"></div></div></div>
              <div class="wb-bar"><div class="wb-bar__top"><span>OpenAI · GPT</span><span>$0.46 · 25%</span></div><div class="wb-bar__track"><div class="wb-bar__fill" style="width:25%;--pc:var(--provider-openai)"></div></div></div>
              <div class="wb-bar"><div class="wb-bar__top"><span>Google · Gemini</span><span>$0.31 · 17%</span></div><div class="wb-bar__track"><div class="wb-bar__fill" style="width:17%;--pc:var(--provider-gemini)"></div></div></div>
              <div class="wb-bar"><div class="wb-bar__top"><span>OpenRouter</span><span>$0.13 · 7%</span></div><div class="wb-bar__track"><div class="wb-bar__fill" style="width:7%;--pc:var(--provider-openrouter)"></div></div></div>
              <div class="wb-bar"><div class="wb-bar__top"><span>Local</span><span>$0.00 · 0%</span></div><div class="wb-bar__track"><div class="wb-bar__fill" style="width:1%;--pc:var(--provider-local)"></div></div></div>
            </div>
            <div class="wb-inspector__note" style="margin-top:16px"><strong>18.4% of budget used.</strong> Per-turn and per-agent caps are enforced before a request is dispatched.</div>
          </div>
          <div class="wb-panel" data-wb-panel="agents" id="wb-panel-agents" role="tabpanel" aria-labelledby="wb-tab-agents">
            <div class="wb-panel__head"><h4>Swarms &amp; Roles</h4><span>4 active workers</span></div>
            <div class="wb-commit"><code>planner</code><span>Read-only planning · decomposes tasks</span><em>claude-sonnet-4-5</em></div>
            <div class="wb-commit"><code>coder</code><span>Implementation · edit, write, shell</span><em>gemini-2.5-flash</em></div>
            <div class="wb-commit"><code>reviewer</code><span>Verification · diff, tests</span><em>gpt-4.1</em></div>
            <div class="wb-commit"><code>docs-audit</code><span>Sub-agent · scoped to docs/</span><em>openrouter/auto</em></div>
            <div class="wb-inspector__note" style="margin-top:14px"><strong>Inherited permissions.</strong> Sub-agents can never exceed the tool scope granted to their parent.</div>
          </div>
        </div>
        <aside class="wb-inspector" aria-label="Workspace inspector">
          <h5>Workspace</h5>
          <div class="wb-inspector__row"><span>Branch</span><span>feat/docs-search</span></div>
          <div class="wb-inspector__row"><span>Sandbox</span><span>tier 1</span></div>
          <div class="wb-inspector__row"><span>Approval</span><span>on-write</span></div>
          <div class="wb-inspector__row"><span>Budget</span><span>$1.84 / $10.00</span></div>
          <div class="wb-inspector__row"><span>Memory</span><span>128 nodes</span></div>
          <div class="wb-inspector__row"><span>Telemetry</span><span>off</span></div>
          <div class="wb-inspector__note"><strong>Local by default.</strong> The control plane binds to 127.0.0.1 and never phones home.</div>
        </aside>
      </div>
    </div>
  </div>
</section>

<section class="section section-divider">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow">Architecture</span>
      <h2>Four layers. One local control plane.</h2>
      <p>Clients talk to a loopback-only control plane. The core runtime owns orchestration, tools, memory and provenance. Providers are interchangeable adapters at the edge.</p>
    </div>
    <div class="arch reveal">
      <div class="arch__layer">
        <div class="arch__layer-head"><span class="arch__layer-title"><i></i>Clients</span><span class="arch__layer-sub">how you drive Matrix</span></div>
        <div class="arch__nodes">
          <div class="arch__node"><strong>Desktop workbench</strong><span>Electron · DAG, provenance, FinOps</span></div>
          <div class="arch__node"><strong>CLI</strong><span>@matrix/cli · scriptable</span></div>
          <div class="arch__node"><strong>SDK</strong><span>@matrix/sdk · typed TypeScript</span></div>
          <div class="arch__node"><strong>HTTP API</strong><span>OpenAPI 3.1 · SSE streams</span></div>
        </div>
      </div>
      <div class="arch__connector">${icon('chevron')} loopback · 127.0.0.1:4173 ${icon('chevron')}</div>
      <div class="arch__layer arch__layer--accent">
        <div class="arch__layer-head"><span class="arch__layer-title"><i></i>Core runtime</span><span class="arch__layer-sub">the harness itself</span></div>
        <div class="arch__nodes">
          <div class="arch__node"><strong>Orchestrator</strong><span>Conversation DAG · sub-agents · swarms</span></div>
          <div class="arch__node"><strong>Tool runtime</strong><span>Files, shell, search, MCP, plugins</span></div>
          <div class="arch__node"><strong>Sandbox</strong><span>Tier 1 workspace · Tier 2 container</span></div>
          <div class="arch__node"><strong>Memory bridge</strong><span>Knowledge graph · recall · consolidation</span></div>
          <div class="arch__node"><strong>Provenance</strong><span>Git notes · blame · audit log</span></div>
          <div class="arch__node"><strong>Governance</strong><span>Approvals · DLP · vault · budgets</span></div>
        </div>
        <div class="arch__rail">
          <div class="arch__rail-item">${icon('gauge')} Hardware guard</div>
          <div class="arch__rail-item">${icon('wallet')} Metering &amp; FinOps</div>
          <div class="arch__rail-item">${icon('clock')} Automations &amp; schedules</div>
          <div class="arch__rail-item">${icon('eye')} Observability</div>
        </div>
      </div>
      <div class="arch__connector">${icon('chevron')} provider adapters ${icon('chevron')}</div>
      <div class="arch__layer">
        <div class="arch__layer-head"><span class="arch__layer-title"><i></i>Providers</span><span class="arch__layer-sub">interchangeable model backends</span></div>
        <div class="arch__nodes">
          <div class="arch__node"><strong>Anthropic</strong><span>Claude family</span></div>
          <div class="arch__node"><strong>Google</strong><span>Gemini family</span></div>
          <div class="arch__node"><strong>OpenAI</strong><span>GPT family</span></div>
          <div class="arch__node"><strong>OpenRouter</strong><span>Multi-vendor gateway</span></div>
          <div class="arch__node"><strong>Local</strong><span>Ollama · LM Studio</span></div>
        </div>
      </div>
    </div>
    <div class="btn-row" style="margin-top:28px"><a class="btn btn--secondary" href="architecture.html">Read the architecture ${icon('arrow')}</a></div>
  </div>
</section>

<section class="section section-divider">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow">Who it is for</span>
      <h2>Built for people who ship code with agents — and answer for it.</h2>
    </div>
    <div class="persona-grid">
      <article class="persona reveal">
        <div class="persona__icon">${icon('terminal')}</div>
        <span class="persona__tag">Solo builders</span>
        <h3>Move faster without losing the thread</h3>
        <p>Run a planner, coder and reviewer on one task, switch models when one stalls, and keep memory of what worked across sessions.</p>
      </article>
      <article class="persona reveal">
        <div class="persona__icon">${icon('users')}</div>
        <span class="persona__tag">Platform teams</span>
        <h3>Standardize how agents touch your repos</h3>
        <p>One runtime, shared agent definitions, scoped tokens and budgets. Bring any provider without rewriting your workflow.</p>
      </article>
      <article class="persona reveal">
        <div class="persona__icon">${icon('scale')}</div>
        <span class="persona__tag">Regulated engineering</span>
        <h3>Prove who changed what, and why</h3>
        <p>Per-line provenance, approval records, DLP scanning and an append-only audit log — all stored locally, exportable on demand.</p>
      </article>
      <article class="persona reveal">
        <div class="persona__icon">${icon('code')}</div>
        <span class="persona__tag">OSS maintainers</span>
        <h3>Automate the backlog on your own hardware</h3>
        <p>Route routine work to local models, keep sensitive repos offline, and let agents triage issues and docs with a verifiable trail.</p>
      </article>
    </div>
  </div>
</section>

<section class="section section-divider">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow">How it compares</span>
      <h2>Not another wrapper. Not just a gateway.</h2>
      <p>Most tools solve one slice: a chat UI, a proxy, a cost dashboard. Matrix is the harness that connects them under one local runtime.</p>
    </div>
    <div class="reveal">
      ${table(
        ['Capability', 'Matrix', 'IDE agent', 'Model gateway', 'Fleet wrappers'],
        [
          ['Multi-provider routing', '<span class="yes">Yes — 14 adapters</span>', '<span class="partial">Usually 1–2</span>', '<span class="yes">Yes</span>', '<span class="partial">Varies</span>'],
          ['Conversation DAG &amp; branching', '<span class="yes">Yes</span>', '<span class="no">No</span>', '<span class="no">No</span>', '<span class="partial">Limited</span>'],
          ['Sandboxed execution tiers', '<span class="yes">Tier 1 + Tier 2</span>', '<span class="partial">Editor-scoped</span>', '<span class="no">No</span>', '<span class="partial">Varies</span>'],
          ['Per-line provenance in git', '<span class="yes">Yes</span>', '<span class="no">No</span>', '<span class="no">No</span>', '<span class="no">No</span>'],
          ['Persistent memory graph', '<span class="yes">Yes</span>', '<span class="partial">Session rules</span>', '<span class="no">No</span>', '<span class="partial">Varies</span>'],
          ['Local-first, no telemetry', '<span class="yes">Yes</span>', '<span class="partial">Varies</span>', '<span class="partial">Cloud-hosted</span>', '<span class="partial">Varies</span>'],
          ['Scoped API tokens &amp; audit log', '<span class="yes">18 scopes</span>', '<span class="no">No</span>', '<span class="partial">Keys only</span>', '<span class="partial">Varies</span>'],
        ],
        'compare-table'
      )}
    </div>
    <div class="btn-row" style="margin-top:24px"><a class="btn btn--secondary" href="compare.html">See the full comparison ${icon('arrow')}</a></div>
  </div>
</section>

<section class="section section-divider">
  <div class="container">
    <div class="cta-band reveal">
      <span class="eyebrow" style="justify-content:center">Start building</span>
      <h2>Bring your own models. Keep your own machine.</h2>
      <p>Download Matrix Desktop or run the CLI, add a provider key, and dispatch your first governed agent run in minutes. The full documentation covers every setting, tool and endpoint.</p>
      <div class="btn-row">
        <a class="btn btn--primary btn--lg" href="downloads.html">Download Matrix ${icon('arrow')}</a>
        <a class="btn btn--secondary btn--lg" href="docs/index.html">${icon('book')} Read the documentation</a>
      </div>
    </div>
  </div>
</section>
`;
  return {
    title: 'Matrix',
    description: 'Matrix is the local-first control plane for multi-model agentic coding — one harness across Anthropic, Gemini, OpenAI, OpenRouter and local models, with sandboxed execution, persistent memory and git-native provenance.',
    active: 'home',
    body,
  };
}
