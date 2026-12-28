import { icon, codeBlock, callout, badge, table, tabs, cmdBar } from '../lib/layout.mjs';

export const docsStart = [
  {
    slug: 'index',
    num: '01',
    group: 'Getting started',
    title: 'Introduction to Matrix',
    navTitle: 'Introduction',
    description: 'What Matrix is, the core concepts behind it, and how to navigate the documentation.',
    lede: 'Matrix is a local-first control plane for multi-model agentic coding. It gives you one governed runtime for planning, delegating, executing, remembering and auditing agent work across providers.',
    badges: ['implemented'],
    body: `
${callout('note', '<strong>Release documentation (v1.0.0).</strong> This site documents Matrix v1.0.0, released under <a href="https://github.com/msking18/matrix/blob/master/LICENSE">AGPL-3.0</a>. Features planned for future releases are marked ' + badge('roadmap', 'Roadmap') + '.')}

<h2 id="what-matrix-is">What Matrix is</h2>
<p>Matrix sits between your workflow and your model providers. You describe a task; Matrix decomposes it, routes each part to the model you choose, mediates every tool call through a sandbox, records what happened, and keeps a memory of what worked.</p>
<p>It is not a chat wrapper and not a hosted service. The control plane runs on <code>127.0.0.1:4173</code>, data lives in your workspace and <code>~/.matrix</code>, and provider keys are stored in the OS keychain.</p>
<ul>
  <li><strong>One harness, many models.</strong> 14 provider adapters — Anthropic, Google Gemini, OpenAI, OpenRouter, Groq, DeepSeek, xAI, Mistral, Together, Cerebras, Ollama, LM Studio, llama.cpp and vLLM.</li>
  <li><strong>Governed by default.</strong> Sandbox tiers, approval policies, scoped tokens, DLP scanning, budgets and an audit log.</li>
  <li><strong>Verifiable.</strong> Git-native provenance attributes every changed line to a model, prompt hash, cost and approval.</li>
</ul>

<h2 id="core-concepts">Core concepts</h2>
<p>These terms appear throughout the documentation and the interface.</p>
${table(
  ['Concept', 'What it means'],
  [
    ['Workspace', 'A project directory registered with Matrix. Owns its settings, sandbox tier, budget, memory scope and provenance.'],
    ['Turn', 'One prompt-and-response cycle with a model, including any tool calls it triggers.'],
    ['Conversation DAG', 'The graph of turns and branches for a conversation. Any node can be forked, resumed or archived.'],
    ['Agent', 'A named role with a model, system prompt, tool scope and guardrails — for example <code>planner</code>, <code>coder</code> or <code>reviewer</code>.'],
    ['Sub-agent', 'A delegated worker spawned by an agent. It inherits the parent’s permissions and can never exceed them.'],
    ['Tool', 'A capability the runtime exposes to a model: file reads and writes, shell, search, web, memory, MCP and plugins.'],
    ['Sandbox tier', 'The execution boundary for tool calls: <strong>Tier 1</strong> workspace-write, or <strong>Tier 2</strong> container isolation.'],
    ['Memory', 'A local knowledge graph of decisions, patterns, entities and dead-ends that agents can search and update.'],
    ['Provenance', 'The record of how code was produced: model, prompt hash, cost, turn and approval, stored as git notes.'],
    ['Budget', 'A spending cap at workspace, agent or turn level, enforced before a request is dispatched.'],
    ['Approval', 'A policy gate that requires confirmation before a shell command, write or network call runs.'],
    ['Scope', 'One of 18 granular permissions granted to an API token or plugin.'],
  ]
)}

<h2 id="documentation-map">Documentation map</h2>
<p>New here? Start with installation and onboarding, then read the workflow guide. Reference pages are designed to be skimmed and searched.</p>
<div class="doc-cards">
  <a class="doc-card" href="installation.html"><code>02</code><strong>Installation</strong><span>Requirements, CLI install, provider keys and verification.</span></a>
  <a class="doc-card" href="onboarding.html"><code>03</code><strong>Onboarding</strong><span>First-run setup and your first governed turn.</span></a>
  <a class="doc-card" href="workflows.html"><code>04</code><strong>Workflows &amp; DAG</strong><span>Turns, branching, sub-agents, swarms and checkpoints.</span></a>
  <a class="doc-card" href="providers.html"><code>05</code><strong>Providers &amp; models</strong><span>Keys, model discovery, defaults and routing.</span></a>
  <a class="doc-card" href="agents-and-tools.html"><code>06</code><strong>Agents, rules &amp; tools</strong><span>Agent definitions, rules, skills, tools and sandbox tiers.</span></a>
  <a class="doc-card" href="settings.html"><code>07</code><strong>Settings</strong><span>Global and workspace settings, with defaults.</span></a>
  <a class="doc-card" href="architecture.html"><code>08</code><strong>Architecture</strong><span>Process model, subsystems, storage and trust boundaries.</span></a>
  <a class="doc-card" href="memory.html"><code>09</code><strong>Memory</strong><span>The knowledge graph, memory tools and consolidation.</span></a>
  <a class="doc-card" href="provenance.html"><code>10</code><strong>Provenance</strong><span>Git notes, blame, audit trail and export.</span></a>
  <a class="doc-card" href="governance.html"><code>11</code><strong>Governance &amp; security</strong><span>Approvals, tokens, DLP, vault, webhooks and audit.</span></a>
  <a class="doc-card" href="sdk.html"><code>12</code><strong>TypeScript SDK</strong><span>Install, authenticate and stream turns from code.</span></a>
  <a class="doc-card" href="api-reference.html"><code>13</code><strong>API reference</strong><span>Local HTTP API, endpoints, scopes and errors.</span></a>
  <a class="doc-card" href="cli-reference.html"><code>14</code><strong>CLI reference</strong><span>Every command, flag and exit code.</span></a>
  <a class="doc-card" href="mcp-and-automations.html"><code>15</code><strong>MCP, plugins &amp; automations</strong><span>Extend the runtime and schedule recurring work.</span></a>
</div>

<h2 id="implementation-status">Implementation status</h2>
<p>Every page carries a status badge so you can tell what is real today from what is planned.</p>
${table(
  ['Badge', 'Meaning'],
  [
    [badge('implemented', 'Implemented'), 'Available in the current Matrix build and covered by the source.'],
    [badge('preview', 'Preview'), 'Available, but the interface or behavior may change before a stable release.'],
    [badge('roadmap', 'Roadmap'), 'Planned. Not available yet — do not build on it.'],
  ]
)}
${callout('tip', 'Looking for something specific? Press <kbd>Ctrl</kbd> + <kbd>K</kbd> (or <kbd>/</kbd>) anywhere in the docs to search commands, settings and endpoints.')}
`,
  },
  {
    slug: 'installation',
    num: '02',
    group: 'Getting started',
    title: 'Installation',
    navTitle: 'Installation',
    description: 'Install the Matrix CLI and desktop workbench, configure provider keys and verify your setup.',
    lede: 'Matrix runs locally on macOS, Linux and Windows. You need Node.js, git, and at least one provider key or a local model runtime.',
    badges: ['implemented'],
    body: `
<h2 id="requirements">Requirements</h2>
${table(
  ['Requirement', 'Details'],
  [
    ['Node.js', 'Bundled (Node 24) in desktop installers. Standalone CLI / source builds require Node.js 24 or newer with npm.'],
    ['Git', 'Required for checkpoints, worktrees and provenance notes.'],
    ['Operating system', 'macOS, Linux, or Windows 10/11.'],
    ['Provider access', 'At least one API key (Anthropic, Gemini, OpenAI, OpenRouter and others) <em>or</em> a local runtime such as Ollama or LM Studio.'],
    ['Docker', 'Optional. Required only for Tier 2 container sandboxing.'],
    ['Disk', 'Workspace data lives in the project; global state lives in <code>~/.matrix</code>.'],
  ]
)}

<h2 id="install-cli">Install the CLI</h2>
<p>The <code>matrix</code> CLI is bundled inside every desktop installer with its own Node 24 runtime (<code>resources/app/cli/</code>). Add it to your <code>PATH</code> on Windows/macOS, or link the standalone CLI from source on Linux and headless machines.</p>
${tabs('install-cli-tabs', [
  { label: 'From Desktop Installer', html: codeBlock({ title: 'terminal', lang: 'bash', code: `<span class="tok-c"># Windows — add this folder to PATH (uses bundled Node 24)</span>
%LOCALAPPDATA%\\Programs\\Matrix\\resources\\app\\cli

<span class="tok-c"># macOS — symlink the bundled CLI shim</span>
<span class="tok-f">sudo</span> ln -sf /Applications/Matrix.app/Contents/Resources/app/cli/matrix /usr/local/bin/matrix

<span class="tok-c"># verify the install</span>
<span class="tok-f">matrix</span> --version` }) },
  { label: 'Standalone / Linux (Source)', html: codeBlock({ title: 'terminal', lang: 'bash', code: `<span class="tok-f">git</span> clone https://github.com/msking18/matrix.git
<span class="tok-f">cd</span> matrix
<span class="tok-f">npm</span> ci --ignore-scripts
<span class="tok-f">npm</span> run build:dist
<span class="tok-f">npm</span> link

<span class="tok-c"># verify the install</span>
<span class="tok-f">matrix</span> --version` }) },
])}

<h2 id="desktop">Install the Desktop app or start the control plane</h2>
<p>The self-contained desktop installers (<a href="../downloads.html">Downloads</a>) bundle a SHA-256 verified Node 24 runtime and launch the persistent control plane at <code>http://127.0.0.1:4173</code> automatically. For standalone CLI usage:</p>
${codeBlock({ title: 'terminal', lang: 'bash', code: `<span class="tok-f">matrix</span> daemon start
<span class="tok-f">matrix</span> daemon status` })}
<p>For the GUI experience, install the self-contained desktop app from <a href="../downloads.html">Downloads</a> (it starts the control plane automatically). The <code>matrix desktop</code> launcher shown in <code>matrix --help</code> is not yet wired in the CLI binary (${badge('roadmap', 'Roadmap')}).</p>

<h2 id="provider-keys">Configure providers</h2>
<p>Keys are stored in the OS keychain through Matrix’s encrypted vault. They are never written to the repository or to plain-text config files.</p>
${tabs('install-keys', [
  { label: 'Add a key', html: codeBlock({ title: 'terminal', lang: 'bash', code: `<span class="tok-c"># read the key from stdin so it never lands in shell history</span>
<span class="tok-f">matrix</span> keys add anthropic work --stdin

<span class="tok-c"># or pass it directly (less private)</span>
<span class="tok-f">matrix</span> keys add openai personal sk-...` }) },
  { label: 'List keys', html: codeBlock({ title: 'terminal', lang: 'bash', code: `<span class="tok-f">matrix</span> keys list` }) },
  { label: 'Remove a key', html: codeBlock({ title: 'terminal', lang: 'bash', code: `<span class="tok-f">matrix</span> keys remove &lt;key-id&gt;` }) },
])}
<p>Supported provider identifiers: <code>anthropic</code>, <code>gemini</code>, <code>openai</code>, <code>openrouter</code>, <code>groq</code>, <code>deepseek</code>, <code>xai</code>, <code>mistral</code>, <code>together</code>, <code>cerebras</code>, <code>ollama</code>, <code>lm-studio</code>, <code>llama-cpp</code> and <code>vllm</code>.</p>

<h2 id="discover-models">Discover models and set a default</h2>
<p>After adding a key, ask Matrix to discover the models that key can access, then choose the default orchestrator model.</p>
${codeBlock({ title: 'terminal', lang: 'bash', code: `<span class="tok-f">matrix</span> models discover --provider anthropic
<span class="tok-f">matrix</span> models list --provider anthropic

<span class="tok-c"># set the default orchestrator model and thinking level</span>
<span class="tok-f">matrix</span> models default anthropic claude-sonnet-4-5 --thinking medium` })}
<p>Thinking levels are <code>auto</code>, <code>off</code>, <code>low</code>, <code>medium</code>, <code>high</code>, <code>xhigh</code> and <code>max</code>.</p>

<h2 id="verify">Verify your setup</h2>
<p>Check that settings resolve and a model is available before running a turn.</p>
${codeBlock({ title: 'terminal', lang: 'bash', code: `<span class="tok-f">matrix</span> config get orchestration.orchestrator
<span class="tok-f">matrix</span> models list

<span class="tok-c"># run a read-only prompt in the current directory</span>
<span class="tok-f">matrix</span> -p <span class="tok-s">"Summarize this repository"</span> --permission-mode read-only` })}

<h2 id="platform-notes">Platform notes</h2>
<h3 id="windows">Windows</h3>
<p>Install <code>Matrix-1.0.0-win-x64.exe</code> or use PowerShell / Windows Terminal for the CLI. Provider keys are protected by Windows DPAPI (OS Keychain Vault v2). Tier 2 sandboxing requires Docker Desktop with WSL 2.</p>
<h3 id="macos">macOS</h3>
<p>Install the Apple Silicon or Intel DMG. Keychain access uses macOS Login Keychain (<code>security</code>) to seal provider keys via OS Keychain Vault v2.</p>
<h3 id="linux">Linux</h3>
<p>Run the x64 AppImage. Matrix uses Secret Service (<code>libsecret</code> / GNOME Keyring / KWallet) when available, with a restricted <code>0600</code> keyfile fallback warning on headless machines.</p>

<h2 id="updating">Updating, rollbacks, and bug reports</h2>
<p>Matrix Desktop includes a zero-dependency update notifier in <strong>Settings → Updates &amp; Diagnostics</strong> backed by <code>data/releases.json</code> (12h cache, no telemetry). Before version upgrades, Matrix automatically snapshots <code>global.db</code> (retains last 5) with staged rollback. Report bugs using the DLP-scrubbed diagnostic bundle and <a href="https://github.com/msking18/matrix/issues/new/choose">GitHub Issue Forms</a>.</p>
${codeBlock({ title: 'terminal', lang: 'bash', code: `<span class="tok-c"># Bundled CLI — re-run the latest desktop installer to update</span>

<span class="tok-c"># Source install — pull &amp; rebuild, or unlink</span>
<span class="tok-f">git</span> pull &amp;&amp; npm ci --ignore-scripts &amp;&amp; npm run build:dist
<span class="tok-f">npm</span> unlink -g matrix` })}
${callout('warn', '<strong>Uninstalling removes the CLI and desktop app.</strong> Your workspaces, <code>~/.matrix</code> data and git notes are left in place. Remove them manually if you want a clean slate.')}

<h3 id="full-uninstall">Full uninstall &amp; data cleanup</h3>
<p>Uninstalling Matrix intentionally preserves <code>~/.matrix</code> and your OS Keychain / DPAPI vault master key so manual version upgrades and reinstalls do not wipe your API keys, conversations, or settings. To remove all local data and vault secrets completely:</p>
${codeBlock({ title: 'Full data & vault cleanup', lang: 'bash', code: `<span class="tok-c"># Windows (PowerShell, after uninstalling via Installed Apps)</span>
<span class="tok-f">Remove-Item</span> -Recurse -Force <span class="tok-s">"$env:USERPROFILE\\.matrix"</span>

<span class="tok-c"># macOS</span>
<span class="tok-f">rm</span> -rf /Applications/Matrix.app ~/.matrix
<span class="tok-f">security</span> delete-generic-password -s matrix.agent.harness -a vault-master-key-v2

<span class="tok-c"># Linux</span>
<span class="tok-f">rm</span> -rf ~/.matrix
<span class="tok-f">secret-tool</span> clear service matrix.agent.harness account vault-master-key-v2` })}

<h2 id="troubleshooting">Troubleshooting</h2>
${table(
  ['Symptom', 'Likely cause and fix'],
  [
    ['<code>matrix: command not found</code>', 'The npm global bin directory is not on your PATH. Run <code>npm prefix -g</code> and add its <code>bin</code> (or root on Windows) directory to PATH.'],
    ['No models listed', 'Run <code>matrix models discover</code> after adding an active key, or start your local runtime (Ollama, LM Studio).'],
    ['Tier 2 sandbox unavailable', 'Docker is not running or not installed. Tier 1 still works; install Docker Desktop to enable containers.'],
    ['Keychain prompt denied', 'Re-run <code>matrix keys add</code> and approve keychain access, or use environment variables for provider keys.'],
    ['Port 4173 already in use', 'Another Matrix instance is running. Stop it, or start the daemon with <code>matrix daemon start --port &lt;port&gt;</code>.'],
  ]
)}
`,
  },
  {
    slug: 'onboarding',
    num: '03',
    group: 'Getting started',
    title: 'Onboarding & first run',
    navTitle: 'Onboarding',
    description: 'Set up your first Matrix workspace, configure a provider and model, and complete your first governed agent turn.',
    lede: 'The first-run path configures a workspace, a provider, a default model and a safe execution policy. It takes a few minutes and can be repeated at any time.',
    badges: ['implemented'],
    body: `
<h2 id="run-the-wizard">Set up your first workspace</h2>
<p>Run these commands from the root of the repository you want to work in. Matrix resolves the workspace from the current directory.</p>
${codeBlock({ title: 'terminal', lang: 'bash', code: `<span class="tok-c"># 1. store a provider key in the encrypted vault</span>
<span class="tok-f">matrix</span> keys add anthropic work --stdin

<span class="tok-c"># 2. discover models and choose a default</span>
<span class="tok-f">matrix</span> models discover --provider anthropic
<span class="tok-f">matrix</span> models default anthropic claude-sonnet-4-5 --thinking medium

<span class="tok-c"># 3. choose a sandbox tier and start the control plane</span>
<span class="tok-f">matrix</span> config set sandboxMode TIER1_KERNEL
<span class="tok-f">matrix</span> daemon start` })}
${callout('note', 'An interactive <code>matrix onboard</code> wizard is advertised in <code>matrix --help</code> but is not yet wired in the CLI binary (' + badge('roadmap', 'Roadmap') + '). The commands above configure the same settings today.')}

<h2 id="what-it-configures">What first-run setup configures</h2>
<div class="steps">
  <div class="step"><h4>Workspace</h4><p>Registers the current directory as a Matrix workspace. Matrix stores workspace metadata in <code>~/.matrix</code> and keeps project files in place.</p></div>
  <div class="step"><h4>Provider &amp; key</h4><p>Lets you pick a provider and store an API key in the encrypted vault, or connect a local runtime such as Ollama or LM Studio.</p></div>
  <div class="step"><h4>Default model</h4><p>Discovers available models for the provider and sets the orchestrator default, including the thinking level.</p></div>
  <div class="step"><h4>Sandbox tier</h4><p>Chooses <strong>Tier 1</strong> (workspace-write, the default) or <strong>Tier 2</strong> (container isolation, requires Docker).</p></div>
  <div class="step"><h4>Approval policy</h4><p>Decides when Matrix must ask before acting: on writes, on shell commands, on network access, or never for read-only tools.</p></div>
  <div class="step"><h4>Memory</h4><p>Initializes the workspace memory graph and optionally seeds it from repository docs such as <code>README.md</code> and <code>AGENTS.md</code>.</p></div>
</div>

<h2 id="first-turn">Your first turn</h2>
<p>Start with something read-only so you can watch the runtime without changing files.</p>
${codeBlock({ title: 'terminal', lang: 'bash', code: `<span class="tok-f">matrix</span> -p <span class="tok-s">"Map this repository: entry points, main modules, and how tests run"</span> \\
  --permission-mode read-only \\
  --output-format text` })}
<p>Or install the self-contained desktop app from <a href="../downloads.html">Downloads</a> to continue in the GUI (it launches the control plane automatically):</p>
${codeBlock({ title: 'terminal', lang: 'bash', code: `<span class="tok-f">matrix</span> daemon start` })}

<h2 id="what-happens">What happens during a turn</h2>
<p>Even a read-only turn goes through the full governed path:</p>
<ol>
  <li><strong>Context assembly</strong> — the orchestrator loads workspace rules, agent definition, relevant memory and attached files.</li>
  <li><strong>Budget and DLP gate</strong> — estimated cost is checked against the budget; outbound content is scanned for secrets.</li>
  <li><strong>Provider dispatch</strong> — the selected model streams a response and any tool calls.</li>
  <li><strong>Tool mediation</strong> — each tool call is checked against the agent’s tool scope and approval policy, then run in the sandbox.</li>
  <li><strong>Checkpoint and record</strong> — writes are checkpointed; provenance and metering record model, prompt hash, cost and approval.</li>
</ol>

<h2 id="reading-the-result">Reading the result</h2>
<p>After a turn completes, the CLI prints the response and a summary. In the workbench, the same information is available in dedicated views:</p>
${table(
  ['View', 'What to look for'],
  [
    ['Conversation DAG', 'The turn node, any branches, and sub-agents spawned during the run.'],
    ['Provenance', 'Files changed, the model and prompt hash behind each change, and the approval record.'],
    ['FinOps', 'Tokens and cost for the turn, broken down by model and agent.'],
    ['Memory', 'Facts the agent saved, and any dead-ends it recorded.'],
  ]
)}

<h2 id="next-steps">Next steps</h2>
<div class="doc-cards">
  <a class="doc-card" href="workflows.html"><code>04</code><strong>Workflows &amp; DAG</strong><span>Branch, delegate and coordinate multiple agents.</span></a>
  <a class="doc-card" href="providers.html"><code>05</code><strong>Providers &amp; models</strong><span>Add more providers and route per agent.</span></a>
  <a class="doc-card" href="agents-and-tools.html"><code>06</code><strong>Agents &amp; tools</strong><span>Define roles, rules, skills and tool scopes.</span></a>
  <a class="doc-card" href="settings.html"><code>07</code><strong>Settings</strong><span>Tune sandbox, approvals, budgets and more.</span></a>
</div>
${callout('tip', 'Change defaults at any time with <code>matrix config set</code> or the workbench Settings view. Existing conversations, memory and provenance are preserved.')}
`,
  },
  {
    slug: 'workflows',
    num: '04',
    group: 'Using Matrix',
    title: 'Workflows & conversation DAG',
    navTitle: 'Workflows & DAG',
    description: 'How Matrix models conversations as a DAG, and how to branch, delegate to sub-agents, run swarms and manage checkpoints.',
    lede: 'Matrix treats a conversation as a directed acyclic graph of turns. That makes branching, parallel delegation and rollback first-class operations instead of prompt tricks.',
    badges: ['implemented'],
    body: `
<h2 id="turns-and-dag">Turns and the conversation DAG</h2>
<p>Each conversation is a graph of <code>ConversationNodeRecord</code> nodes connected by <code>ConversationEdgeRecord</code> edges. A node holds a sequence of turns — a prompt, the model response, tool calls and their results — plus the provider, model and API key that produced them. When you branch from a node, Matrix creates a child node that shares history up to the fork point and diverges afterwards.</p>
${table(
  ['Node type', 'Meaning'],
  [
    ['<code>ROOT</code>', 'The first node of a conversation.'],
    ['<code>AGENT_BRANCH</code>', 'A normal agent turn or a hot-swap handoff branch.'],
    ['<code>ARENA_FORK</code>', 'A worktree-isolated competitor in a model arena.'],
    ['<code>MERGE_RESOLUTION</code>', 'A node that reconciles an arena or swarm merge.'],
    ['<code>DEAD_END</code>', 'An abandoned path kept for reference; excluded from active context.'],
  ]
)}
${table(
  ['Edge type', 'Meaning'],
  [
    ['<code>SEQUENTIAL</code>', 'Normal parent → child turn.'],
    ['<code>HOT_SWAP_HANDOFF</code>', 'A mid-conversation model/provider switch; carries a handoff note.'],
    ['<code>ARENA_FORK</code>', 'A fork into a worktree-isolated arena competitor.'],
    ['<code>SWARM_MERGE</code>', 'A merge of swarm worker output back into the graph.'],
    ['<code>MEMORY_ANCHOR</code>', 'A link from a node to a memory ADR or memory node.'],
  ]
)}
<p>Nodes carry a status of <code>IDLE</code>, <code>RUNNING</code>, <code>PAUSED_QUOTA</code>, <code>PAUSED_GATE</code>, <code>COMPLETED</code> or <code>DEAD_END</code>. The workbench renders the graph top-to-bottom by BFS depth, with sibling nodes spread horizontally, and overlays auxiliary <code>MemoryADRNode</code> and <code>CommitProvenanceNode</code> cards anchored to the nodes that produced them.</p>

<h2 id="headless-cli">Running turns from the CLI</h2>
<p>The headless runner accepts a prompt with <code>-p</code> and supports session continuity flags.</p>
${codeBlock({ title: 'terminal', lang: 'bash', code: `<span class="tok-c"># start a new conversation node</span>
<span class="tok-f">matrix</span> -p <span class="tok-s">"Add a search index to the docs site"</span> \\
  --provider anthropic --model claude-sonnet-4 \\
  --permission-mode supervised \\
  --max-budget-usd 5

<span class="tok-c"># continue the most recent node</span>
<span class="tok-f">matrix</span> -p <span class="tok-s">"Now add tests for the indexer"</span> --continue

<span class="tok-c"># resume a specific node, or fork it to try another approach</span>
<span class="tok-f">matrix</span> -p <span class="tok-s">"Try a different chunking strategy"</span> --fork &lt;node-id&gt;` })}
${table(
  ['Flag', 'Purpose'],
  [
    ['<code>-p, --print &lt;prompt&gt;</code>', 'Run a single headless prompt and exit.'],
    ['<code>-c, --continue</code>', 'Continue the most recent non-archived conversation node.'],
    ['<code>--resume &lt;node-id&gt;</code>', 'Resume a specific conversation node.'],
    ['<code>--fork &lt;node-id&gt;</code>', 'Fork a node into a new branch before running.'],
    ['<code>--quick-chat</code>', 'Use a global Quick Chat conversation instead of a project node.'],
    ['<code>--provider &lt;id&gt;</code> / <code>-m, --model &lt;id&gt;</code>', 'Override the provider and model for this run.'],
    ['<code>--permission-mode &lt;mode&gt;</code>', '<code>read-only</code>, <code>supervised</code> or <code>autonomous</code>.'],
    ['<code>--allow-tool &lt;names&gt;</code>', 'Comma-separated tools that may run without prompting in headless mode.'],
    ['<code>-y, --yes</code>', 'Auto-approve approval-gated tools (use with care).'],
    ['<code>--max-steps &lt;n&gt;</code>', 'Cap the number of agent steps for this run.'],
    ['<code>--max-budget-usd &lt;n&gt;</code>', 'Cap spend for this run in US dollars.'],
    ['<code>--output-format &lt;fmt&gt;</code>', '<code>text</code>, <code>json</code> or <code>stream-json</code>.'],
    ['<code>-f, --file &lt;path&gt;</code> / <code>-d, --dir &lt;path&gt;</code>', 'Attach files or directories to the prompt.'],
    ['<code>--show-thinking</code>', 'Include model reasoning traces when the provider supports them.'],
    ['<code>--thinking &lt;level&gt;</code>', 'Thinking level: <code>auto|off|low|medium|high|xhigh|max</code>.'],
  ]
)}

<h2 id="branching">Branching, hot-swap and arenas</h2>
<p>Branching is how you explore alternatives without losing the original path. Matrix exposes three graph operations in the workbench:</p>
${table(
  ['Action', 'What it does'],
  [
    ['Hot-swap handoff', 'Creates an <code>AGENT_BRANCH</code> child with a <code>HOT_SWAP_HANDOFF</code> edge and a handoff note; the source node is marked <code>PAUSED_QUOTA</code> (quota/429) or <code>COMPLETED</code>.'],
    ['Worktree arena fork', 'Creates <code>ARENA_FORK</code> siblings, each in its own <code>.matrix/worktrees/…</code> workspace, connected by <code>ARENA_FORK</code> edges.'],
    ['Promote arena winner', 'Marks the winning competitor <code>COMPLETED</code> and the losers <code>DEAD_END</code>.'],
  ]
)}
<p>From the CLI, use <code>--fork</code> with a node id to branch before running.</p>
${codeBlock({ title: 'terminal', lang: 'bash', code: `<span class="tok-c"># fork a node into a new branch</span>
<span class="tok-f">matrix</span> -p <span class="tok-s">"Implement the index with Pagefind instead"</span> --fork &lt;node-id&gt;

<span class="tok-c"># list nodes to find ids</span>
<span class="tok-f">matrix</span> nodes` })}
<p>Each branch keeps its own turns, checkpoints and provenance. Merging is a normal git operation; provenance notes travel with the commits.</p>

<h2 id="sub-agents">Sub-agents</h2>
<p>A sub-agent is a delegated worker spawned by an agent. It gets its own model and a scoped toolset, but it <strong>inherits the parent’s permissions and can never exceed them</strong>. Sub-agents are useful for parallelizable work: auditing docs, repairing tests, or researching a dependency while the main agent continues.</p>
${codeBlock({ title: 'terminal', lang: 'bash', code: `<span class="tok-c"># run a turn on a specific provider and model</span>
<span class="tok-f">matrix</span> -p <span class="tok-s">"Audit docs/ for broken links"</span> \\
  --provider openrouter --model openrouter/auto \\
  --permission-mode read-only` })}
${callout('note', 'Sub-agent tool scopes are intersected with the parent scope at spawn time. A sub-agent configured with broader tools will still only receive the intersection.')}

<h2 id="swarms">Swarms</h2>
<p>A swarm coordinates several workers on one goal. Workers share a contract — files or interfaces locked for the duration — and Matrix tracks their status, spend and conflicts. When two workers edit the same contract, the swarm enters a conflict state that can be resolved manually or by an agent merge pass.</p>
${table(
  ['Swarm concept', 'Meaning'],
  [
    ['Worker', 'A named participant with a role such as coder, reviewer or planner.'],
    ['Contract lock', 'A shared file or interface that workers must not change incompatibly.'],
    ['Isolation mode', '<code>shared</code> workspace or <code>worktree</code> per worker.'],
    ['Conflict', 'Two workers changed a locked contract; requires resolution.'],
    ['Budget', 'Optional token or USD cap for the whole swarm.'],
  ]
)}

<h2 id="checkpoints">Checkpoints and rollback</h2>
<p>Before an agent writes to the workspace, Matrix creates a checkpoint. In the workbench, open the DAG node and choose <strong>Restore checkpoint</strong> to return the workspace to that point. Checkpoints are stored under <code>.matrix/checkpoints/&lt;id&gt;</code> as file snapshots and do not disturb your main branch.</p>
${callout('warn', '<strong>Restoring a checkpoint discards uncommitted changes made after it.</strong> Commit or stash work you want to keep before restoring.')}

<h2 id="automations">Scheduled and triggered runs</h2>
<p>Recurring work — nightly dependency audits, docs regeneration, issue triage — can be expressed as automations. See <a href="mcp-and-automations.html">MCP, plugins &amp; automations</a> for the schedule and trigger model.</p>
`,
  },
];
