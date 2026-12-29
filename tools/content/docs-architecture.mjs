import { icon, codeBlock, callout, badge, table } from '../lib/layout.mjs';

export const docsArchitecture = [
  {
    slug: 'architecture',
    num: '08',
    group: 'Platform',
    title: 'Architecture',
    navTitle: 'Architecture',
    description: 'Matrix system architecture: process model, core subsystems, request lifecycle, data storage, transports, extension points and trust boundaries.',
    lede: 'Matrix is a local control plane surrounded by clients and provider adapters. This page describes how the pieces fit together and where data lives.',
    badges: ['implemented'],
    body: `
<h2 id="design-principles">Design principles</h2>
<ul>
  <li><strong>Local-first.</strong> The control plane binds to <code>127.0.0.1</code>. Conversations, memory, provenance and audit data live on your machine.</li>
  <li><strong>Provider-neutral.</strong> Providers are adapters behind one runtime. Tools, memory and provenance do not change when the model does.</li>
  <li><strong>Fail closed.</strong> If a sandbox, approval or DLP check cannot be completed, the operation is refused.</li>
  <li><strong>Least privilege.</strong> Agents get scoped tools; sub-agents inherit the intersection of parent scopes; API tokens carry only granted scopes.</li>
  <li><strong>Git-native.</strong> Provenance is stored as git notes so attribution travels with the repository.</li>
  <li><strong>Inspectable.</strong> Every run is recorded as a DAG, a cost ledger, and an audit trail alongside the conversation transcript.</li>
</ul>

<h2 id="process-model">Process model</h2>
${table(
  ['Component', 'Role'],
  [
    ['Desktop workbench (Electron)', 'Renderer UI for the DAG, provenance, FinOps, vault, settings and customizations.'],
    ['Control plane (local HTTP server)', 'Owns the API under <code>/api/v1</code>, authentication, SSE/WebSocket events and the core runtime. Default <code>127.0.0.1:4173</code>.'],
    ['CLI', 'Headless runner and management commands. Talks to the control plane or starts it.'],
    ['SDK', 'Typed TypeScript client over the same HTTP API and event streams.'],
    ['Provider adapters', 'Outbound calls to model providers, only when a turn is dispatched and policy allows.'],
  ]
)}
<p>The desktop app starts the control plane if it is not already running. A daemon lock file records the active port and connection details so the SDK and CLI can attach to the running instance.</p>

<h2 id="subsystems">Core subsystems</h2>
${table(
  ['Subsystem', 'Responsibility'],
  [
    ['API gateway', 'Authentication, scope checks, rate limits, request validation and event streaming.'],
    ['Orchestrator', 'Conversation DAG, turn scheduling, sub-agent delegation, swarm coordination and checkpoints.'],
    ['Provider adapters', 'Normalize streaming, tool calls, token accounting and errors across 14 provider identifiers.'],
    ['Tool runtime', 'Exposes file, shell, git, memory, web, MCP and plugin tools to models; mediates every call.'],
    ['Sandbox', 'Tier 1 workspace-write and Tier 2 container isolation for shell and code execution.'],
    ['Memory bridge', 'Local knowledge graph: search, save, relate, consolidate, forget and repair.'],
    ['Provenance', 'Git notes and attribution records: model, prompt hash, cost, turn and approval per changed line.'],
    ['Governance', 'Workspace permissions, approval gates, DLP scanning, secret vault, tokens, webhooks and audit log.'],
    ['Metering &amp; FinOps', 'Token and cost accounting, budgets, warnings and hard caps before dispatch.'],
    ['Hardware guard', 'Samples GPU and memory telemetry and applies overflow policy for local models.'],
  ]
)}

<h2 id="request-lifecycle">Request lifecycle</h2>
<div class="steps">
  <div class="step"><h4>Authenticate and scope</h4><p>The caller’s token is validated and the required scope is checked. Missing scopes fail before any model is contacted.</p></div>
  <div class="step"><h4>Assemble context</h4><p>The orchestrator loads the conversation DAG, workspace rules, agent definition, relevant memory and attachments.</p></div>
  <div class="step"><h4>Budget and DLP gate</h4><p>Estimated cost is checked against workspace, agent and turn budgets. Outbound content is scanned for secrets and sensitive data.</p></div>
  <div class="step"><h4>Dispatch to provider</h4><p>The provider adapter streams the response. Tool calls are parsed and routed to the tool runtime rather than executed directly by the model.</p></div>
  <div class="step"><h4>Mediate tools</h4><p>Each tool call is checked against the agent’s tool scope and approval policy, then executed inside the workspace’s sandbox tier.</p></div>
  <div class="step"><h4>Checkpoint and record</h4><p>Writes are checkpointed to a git worktree. Provenance records model, prompt hash, cost and approval; metering updates the ledger.</p></div>
  <div class="step"><h4>Stream events</h4><p>Turn, tool, approval and cost events stream to subscribed clients over SSE or WebSocket.</p></div>
</div>

<h2 id="data-storage">Data storage</h2>
${table(
  ['Data', 'Location', 'Notes'],
  [
    ['Workspace governance', '<code>&lt;workspace&gt;/.matrix/workspace-settings.json</code>', 'Committed with the project and shared by the team.'],
    ['Rules, skills, macros', '<code>&lt;workspace&gt;/.matrix/rules</code>, <code>skills</code>, <code>macros</code>', 'Workspace-scoped customizations.'],
    ['MCP configuration', '<code>&lt;workspace&gt;/.matrix/mcp.json</code>', 'Workspace MCP servers; global servers live in <code>~/.matrix/mcp.json</code>.'],
    ['Global registry &amp; state', '<code>~/.matrix/global.db</code>', 'Workspace registry, quick chats, global settings, OS Keychain vault v2, plugins, webhooks, and automation inbox.'],
    ['Pre-upgrade DB backups', '<code>~/.matrix/backups/</code>', 'Automatic <code>VACUUM INTO</code> snapshots before version upgrades (retains last 5, staged offline rollback).'],
    ['Global preferences', '<code>user_settings</code> in <code>global.db</code>', 'Models, orchestration, sandbox mode, budgets, hardware guard, browser safety, updates, UI, and shortcuts.'],
    ['Global customizations', '<code>~/.matrix/rules</code>, <code>~/.matrix/skills</code>', 'Available in every workspace.'],
    ['Memory graph', 'Local SQLite database (built-in backend)', 'Scoped to the workspace; exportable as JSON.'],
    ['Provenance', 'Git notes under the <code>matrix</code> ref', 'Travels with the repository when notes are pushed.'],
    ['Audit log', 'Local append-only store', 'Exportable as JSON.'],
    ['Secrets &amp; provider keys', 'Encrypted vault backed by the OS keychain', 'Never written to the repository or plain-text settings.'],
  ]
)}

<h2 id="transports">Transports and events</h2>
<ul>
  <li><strong>HTTP JSON</strong> under <code>/api/v1</code>, described by OpenAPI 3.1 at <code>/api/v1/openapi.json</code>.</li>
  <li><strong>SSE</strong> at <code>/api/v1/events</code> for streaming turn, tool, approval and cost events.</li>
  <li><strong>WebSocket</strong> upgrade on the same events endpoint for bidirectional clients.</li>
  <li><strong>Loopback binding:</strong> the server listens on <code>127.0.0.1</code> by default.</li>
</ul>

<h2 id="extension-points">Extension points</h2>
${table(
  ['Extension', 'Mechanism', 'Documentation'],
  [
    ['MCP servers', 'External tool servers configured per workspace or globally.', '<a href="mcp-and-automations.html#mcp">MCP</a>'],
    ['Plugins', 'Tools, provider adapters, hooks and UI panels with scoped permissions.', '<a href="mcp-and-automations.html#plugins">Plugins</a>'],
    ['Hooks', 'Observation and policy hooks around runtime actions.', '<a href="mcp-and-automations.html#hooks">Hooks</a>'],
    ['Skills', 'Progressive instruction packages in <code>SKILL.md</code>.', '<a href="agents-and-tools.html#skills">Skills</a>'],
    ['Rules &amp; macros', 'Markdown rules and saved prompt templates.', '<a href="agents-and-tools.html#rules">Rules</a>'],
    ['Automations', 'Scheduled, event-triggered or manual runs.', '<a href="mcp-and-automations.html#automations">Automations</a>'],
  ]
)}

<h2 id="trust-boundaries">Trust boundaries</h2>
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

<h2 id="source-layout">Source layout</h2>
${codeBlock({ title: 'repository', lang: 'text', code: `<span class="tok-f">apps/</span>
  <span class="tok-f">desktop/</span>        Electron workbench + local control plane
  <span class="tok-f">cli/</span>            @matrix/cli: headless runner and commands
<span class="tok-f">packages/</span>
  <span class="tok-f">llm-gateway/</span>     14 provider adapters, discovery filtering, quirk normalization
  <span class="tok-f">metering/</span>        token accounting, cost ledger, budget enforcement
  <span class="tok-f">sandbox/</span>         Tier 1 kernel / Tier 2 container containment &amp; checkpoints
  <span class="tok-f">security-vault/</span>  OS Keychain Vault v2, DLP firewall, domain-guard
  <span class="tok-f">storage/</span>         SQLite WAL repositories &amp; DAG persistence
  <span class="tok-f">vcs-provenance/</span>  git notes attribution &amp; blame engine
  <span class="tok-f">sdk/</span>             @matrix/sdk: typed TypeScript client
  <span class="tok-f">shared-types/</span>    API types, version constants, permission scopes, shared contracts
<span class="tok-f">docs/</span>              architecture notes and design system` })}
${callout('note', 'This page describes the architecture at the level needed to operate and extend Matrix. The source tree is the authoritative reference for implementation details.')}
`,
  },
];
