import { icon, codeBlock, callout, badge, table, tabs } from '../lib/layout.mjs';

export const docsReferenceB = [
  {
    slug: 'cli-reference',
    num: '14',
    group: 'Reference',
    title: 'CLI reference',
    navTitle: 'CLI reference',
    description: 'Matrix CLI reference: implemented commands and flags for headless runs, keys, models, config, memory, MCP, daemon, tokens, webhooks, plugins, macros and automations.',
    lede: 'The matrix command is the scriptable surface of the harness. This page lists the commands dispatched by the CLI binary, the flags accepted by the headless runner, and the commands that are advertised but not yet wired.',
    badges: ['implemented'],
    body: `
<h2 id="synopsis">Synopsis</h2>
${codeBlock({ title: 'terminal', lang: 'bash', code: `<span class="tok-f">matrix</span> [options] [command]

<span class="tok-c"># headless prompt</span>
<span class="tok-f">matrix</span> -p <span class="tok-s">"Explain this repository"</span> --output-format text

<span class="tok-c"># interactive terminal conversation</span>
<span class="tok-f">matrix</span> chat

<span class="tok-c"># help for any command</span>
<span class="tok-f">matrix</span> help &lt;command&gt;` })}

<h2 id="commands">Implemented commands</h2>
<p>These command groups are dispatched by the CLI binary today.</p>
${table(
  ['Command', 'Description'],
  [
    ['<code>matrix -p "&lt;prompt&gt;"</code> / <code>matrix run</code>', 'Run a headless prompt and exit.'],
    ['<code>matrix chat</code>', 'Start an interactive terminal conversation.'],
    ['<code>matrix keys add|list|remove</code>', 'Add, list and remove provider API keys.'],
    ['<code>matrix models list|discover|default</code>', 'List, discover and set default models.'],
    ['<code>matrix config get|set</code>', 'Get or set global settings from the terminal.'],
    ['<code>matrix memory status|search</code>', 'Show memory status or search workspace memory (<code>.ag-memory-mcp</code>).'],
    ['<code>matrix mcp list|inspect|enable|disable|call|import|status|logs|restart</code>', 'Manage MCP servers and their tools.'],
    ['<code>matrix import list|run</code>', 'List importable sessions or import one from Antigravity, Claude Code or Codex.'],
    ['<code>matrix nodes</code>', 'List conversation DAG nodes.'],
    ['<code>matrix diff</code>', 'Show the workspace diff.'],
    ['<code>matrix revert &lt;nodeId&gt; &lt;turnId&gt;</code>', 'Revert a turn.'],
    ['<code>matrix reconcile</code>', 'Reconcile provenance records with the repository.'],
    ['<code>matrix proxy env|start</code> / <code>matrix env</code>', 'Print proxy environment variables or start the local proxy.'],
    ['<code>matrix daemon start|stop|status</code>', 'Control the local control plane.'],
    ['<code>matrix mcp-serve</code>', 'Expose Matrix as an MCP server over stdio.'],
    ['<code>matrix tokens create|list|revoke</code>', 'Create, list and revoke scoped API tokens.'],
    ['<code>matrix webhooks create|list|delete</code>', 'Manage webhook subscriptions.'],
    ['<code>matrix plugin list|install|enable|disable|uninstall|inspect|import-legacy</code>', 'Manage plugins.'],
    ['<code>matrix macro list|run|templates|install-template</code>', 'List, run and install saved prompt macros.'],
    ['<code>matrix automation list|run|templates|install-template|inbox|schedule</code>', 'List, run, install and schedule automations.'],
    ['<code>matrix blame &lt;filePath&gt;</code>', 'Attribute a file to models, turns and prompt hashes.'],
    ['<code>matrix stats</code>', 'Show workspace usage and activity statistics.'],
    ['<code>matrix completion &lt;shell&gt;</code>', 'Generate shell completion (bash, zsh, powershell).'],
  ]
)}

<h2 id="headless-flags">Headless runner flags</h2>
<p>These flags apply to <code>matrix -p "…"</code> and <code>matrix run</code>.</p>
${table(
  ['Flag', 'Description'],
  [
    ['<code>-v, --version</code>', 'Print the installed Matrix version (<code>matrix 1.0.0</code>).'],
    ['<code>-p, --print &lt;prompt&gt;</code>', 'Run a single headless prompt and exit.'],
    ['<code>-c, --continue</code>', 'Continue the most recent non-archived conversation node.'],
    ['<code>--resume &lt;node-id&gt;</code>', 'Resume a specific conversation node.'],
    ['<code>--fork &lt;node-id&gt;</code>', 'Fork a node into a new branch before running.'],
    ['<code>--quick-chat</code>', 'Use a global Quick Chat conversation instead of a project node.'],
    ['<code>--provider &lt;id&gt;</code>', 'Provider id for this run.'],
    ['<code>-m, --model &lt;id&gt;</code>', 'Model id for this run.'],
    ['<code>--thinking &lt;level&gt;</code>', 'Thinking level: <code>auto|off|low|medium|high|xhigh|max</code>.'],
    ['<code>--permission-mode &lt;mode&gt;</code>', '<code>read-only</code>, <code>supervised</code> or <code>autonomous</code>.'],
    ['<code>--allow-tool &lt;names&gt;</code>', 'Comma-separated tools allowed without prompting in headless mode.'],
    ['<code>-y, --yes</code>', 'Auto-approve approval-gated tools.'],
    ['<code>--max-steps &lt;n&gt;</code>', 'Maximum agent steps for this run.'],
    ['<code>--max-budget-usd &lt;n&gt;</code>', 'Maximum spend for this run in US dollars.'],
    ['<code>--output-format &lt;fmt&gt;</code>', '<code>text</code>, <code>json</code> or <code>stream-json</code>.'],
    ['<code>-f, --file &lt;path&gt;</code>', 'Attach a file to the prompt (repeatable).'],
    ['<code>-d, --dir &lt;path&gt;</code>', 'Attach a directory to the prompt (repeatable).'],
    ['<code>--show-thinking</code>', 'Include model reasoning traces when available.'],
  ]
)}
${codeBlock({ title: 'examples', lang: 'bash', code: `<span class="tok-c"># read-only analysis, JSON output for scripts</span>
<span class="tok-f">matrix</span> -p <span class="tok-s">"List the public API surface"</span> \\
  --permission-mode read-only --output-format json

<span class="tok-c"># supervised implementation with a budget cap</span>
<span class="tok-f">matrix</span> -p <span class="tok-s">"Add pagination to the search endpoint"</span> \\
  --provider anthropic --model claude-sonnet-4 \\
  --permission-mode supervised --max-budget-usd 3

<span class="tok-c"># fork an earlier node and try another approach</span>
<span class="tok-f">matrix</span> -p <span class="tok-s">"Try cursor pagination instead"</span> --fork 6` })}

<h2 id="config">config</h2>
${codeBlock({ title: 'terminal', lang: 'bash', code: `<span class="tok-f">matrix</span> config get                 <span class="tok-c"># print all settings</span>
<span class="tok-f">matrix</span> config get sandboxMode     <span class="tok-c"># print one key</span>
<span class="tok-f">matrix</span> config set sandboxMode TIER2_CONTAINER
<span class="tok-f">matrix</span> config set dailyBudgetUsd 25` })}
<p>Keys use dot notation for nested settings, for example <code>orchestration.orchestrator</code> or <code>defaultRoles.coder</code>. See <a href="settings.html">Settings</a> for the full key list.</p>

<h2 id="keys-and-models">keys and models</h2>
${codeBlock({ title: 'terminal', lang: 'bash', code: `<span class="tok-f">matrix</span> keys add anthropic work --stdin
<span class="tok-f">matrix</span> keys list
<span class="tok-f">matrix</span> keys remove &lt;key-id&gt;

<span class="tok-f">matrix</span> models discover --provider anthropic
<span class="tok-f">matrix</span> models list --provider anthropic
<span class="tok-f">matrix</span> models default anthropic claude-sonnet-4 --thinking medium` })}

<h2 id="memory">memory</h2>
${codeBlock({ title: 'terminal', lang: 'bash', code: `<span class="tok-f">matrix</span> memory status
<span class="tok-f">matrix</span> memory search <span class="tok-s">"docs search index"</span> --scope project --limit 20
<span class="tok-f">matrix</span> memory search <span class="tok-s">"quota"</span> --json` })}
<p>The CLI exposes two memory subcommands: <code>status</code> reports project/global node counts and active dead-ends, and <code>search</code> queries <code>.ag-memory-mcp</code> with <code>--scope all|project|global</code> and <code>--limit</code>. Memory authoring, consolidation and graph operations live in the desktop workbench and the memory API.</p>

<h2 id="mcp-and-import">mcp and import</h2>
${codeBlock({ title: 'terminal', lang: 'bash', code: `<span class="tok-f">matrix</span> mcp list
<span class="tok-f">matrix</span> mcp import filesystem npx -y @modelcontextprotocol/server-filesystem ./docs --scope workspace
<span class="tok-f">matrix</span> mcp inspect filesystem
<span class="tok-f">matrix</span> mcp enable filesystem
<span class="tok-f">matrix</span> mcp call filesystem list_directory <span class="tok-s">'{"path":"./docs"}'</span>
<span class="tok-f">matrix</span> mcp status
<span class="tok-f">matrix</span> mcp logs filesystem
<span class="tok-f">matrix</span> mcp restart filesystem

<span class="tok-c"># list and import sessions from another agent tool</span>
<span class="tok-f">matrix</span> import list --source claude-code
<span class="tok-f">matrix</span> import run claude-code &lt;session-id&gt; --forkable` })}

<h2 id="workflow-and-provenance">nodes, diff, revert, reconcile, blame</h2>
${codeBlock({ title: 'terminal', lang: 'bash', code: `<span class="tok-f">matrix</span> nodes
<span class="tok-f">matrix</span> diff
<span class="tok-f">matrix</span> revert &lt;nodeId&gt; &lt;turnId&gt;
<span class="tok-f">matrix</span> reconcile
<span class="tok-f">matrix</span> blame src/search/index.ts
<span class="tok-f">matrix</span> stats` })}
<p>Provenance is inspected through <code>matrix blame</code>, <code>matrix reconcile</code>, <code>matrix diff</code> and <code>matrix revert</code>, and through the workbench Provenance view and the <code>/provenance/*</code> API endpoints.</p>

<h2 id="daemon-and-proxy">daemon, proxy and mcp-serve</h2>
${codeBlock({ title: 'terminal', lang: 'bash', code: `<span class="tok-f">matrix</span> daemon start
<span class="tok-f">matrix</span> daemon start --port 4173 --foreground
<span class="tok-f">matrix</span> daemon status
<span class="tok-f">matrix</span> daemon stop

<span class="tok-f">matrix</span> proxy env
<span class="tok-f">matrix</span> proxy start

<span class="tok-c"># expose Matrix as an MCP server over stdio</span>
<span class="tok-f">matrix</span> mcp-serve` })}

<h2 id="tokens-and-webhooks">tokens and webhooks</h2>
${codeBlock({ title: 'terminal', lang: 'bash', code: `<span class="tok-f">matrix</span> tokens create <span class="tok-s">"ci-reader"</span> --scopes turns:read,provenance:read
<span class="tok-f">matrix</span> tokens list
<span class="tok-f">matrix</span> tokens revoke &lt;token-id&gt;

<span class="tok-f">matrix</span> webhooks create turn-alerts \\
  --url https://example.internal/hooks/matrix \\
  --topics approval.requested,turn.completed,budget.threshold
<span class="tok-f">matrix</span> webhooks list
<span class="tok-f">matrix</span> webhooks delete &lt;id&gt;` })}

<h2 id="extensions">plugin, macro, automation</h2>
${codeBlock({ title: 'terminal', lang: 'bash', code: `<span class="tok-f">matrix</span> plugin list
<span class="tok-f">matrix</span> plugin install ./my-plugin
<span class="tok-f">matrix</span> plugin enable my-plugin
<span class="tok-f">matrix</span> plugin inspect my-plugin

<span class="tok-f">matrix</span> macro list
<span class="tok-f">matrix</span> macro run release-notes
<span class="tok-f">matrix</span> macro templates

<span class="tok-f">matrix</span> automation list
<span class="tok-f">matrix</span> automation run nightly-deps-audit
<span class="tok-f">matrix</span> automation templates
<span class="tok-f">matrix</span> automation install-template nightly-deps-audit
<span class="tok-f">matrix</span> automation inbox
<span class="tok-f">matrix</span> automation schedule` })}
<p>See <a href="mcp-and-automations.html">MCP, plugins &amp; automations</a> for configuration formats and the permission model.</p>

<h2 id="roadmap-commands">Advertised but not yet wired</h2>
<p>The following command groups appear in <code>matrix --help</code> but are not dispatched by the CLI binary in the current build. Use the desktop workbench or the HTTP API for these capabilities today.</p>
${table(
  ['Command', 'Status', 'Use instead'],
  [
    ['<code>matrix onboard</code>', badge('roadmap', 'Roadmap'), 'Configure keys, models and settings with the commands on this page.'],
    ['<code>matrix desktop</code>', badge('roadmap', 'Roadmap'), 'Launch the desktop workbench from its own build.'],
    ['<code>matrix agent</code>', badge('roadmap', 'Roadmap'), 'Use <code>matrix -p</code> with <code>--provider</code> / <code>--model</code>.'],
    ['<code>matrix swarm</code>', badge('roadmap', 'Roadmap'), 'Use the workbench or the <code>/swarms</code> API.'],
    ['<code>matrix workflow</code>', badge('roadmap', 'Roadmap'), 'Use <code>matrix nodes</code>, <code>matrix diff</code> and <code>matrix revert</code>.'],
    ['<code>matrix provenance</code>', badge('roadmap', 'Roadmap'), 'Use <code>matrix blame</code>, <code>matrix reconcile</code> and the Provenance API.'],
    ['<code>matrix plugins</code> / <code>matrix skills</code>', badge('roadmap', 'Roadmap'), 'Use <code>matrix plugin</code>; manage skills in the workbench.'],
    ['<code>matrix automations</code> / <code>matrix hooks</code>', badge('roadmap', 'Roadmap'), 'Use <code>matrix automation</code>; manage hooks in the workbench.'],
    ['<code>matrix permissions</code>', badge('roadmap', 'Roadmap'), 'Edit <code>.matrix/workspace-settings.json</code> or use the workbench.'],
    ['<code>matrix vault</code> / <code>matrix dlp</code> / <code>matrix audit</code>', badge('roadmap', 'Roadmap'), 'Use the workbench Vault, DLP and Audit views.'],
    ['<code>matrix finops</code> / <code>matrix hardware</code>', badge('roadmap', 'Roadmap'), 'Use the workbench FinOps view and the <code>/finops</code> and <code>/hardware</code> API endpoints.'],
    ['<code>matrix settings</code> / <code>matrix providers</code>', badge('roadmap', 'Roadmap'), 'Use <code>matrix config</code> and <code>matrix keys</code>.'],
    ['<code>matrix update</code> / <code>matrix uninstall</code>', badge('roadmap', 'Roadmap'), 'Update or remove the package with your package manager.'],
  ]
)}

<h2 id="exit-codes">Exit codes</h2>
${table(
  ['Code', 'Meaning'],
  [
    ['<code>0</code>', 'Success.'],
    ['<code>1</code>', 'General error: invalid arguments, failed request, or aborted run.'],
    ['<code>2</code>', 'Usage error: unknown command or missing required option.'],
    ['<code>130</code>', 'Interrupted by the user (Ctrl+C).'],
  ]
)}
${callout('tip', 'Every command supports <code>--help</code>. When in doubt, run <code>matrix &lt;command&gt; --help</code> to see the options for your installed version.')}
`,
  },
  {
    slug: 'mcp-and-automations',
    num: '15',
    group: 'Reference',
    title: 'MCP, plugins & automations',
    navTitle: 'MCP, plugins & automations',
    description: 'Extend Matrix with MCP servers, plugins, hooks, skills and automations. Configuration locations, commands, trust model and permissions.',
    lede: 'Matrix is extensible at every layer: MCP servers add tools, plugins add capabilities and UI, hooks observe or gate actions, and automations run work on a schedule or trigger.',
    badges: ['implemented'],
    body: `
<h2 id="mcp">MCP servers</h2>
<p>Matrix is an MCP client. Servers are configured per workspace or globally, and their tools become available to agents through the tool runtime, subject to scopes and approval policy.</p>
${table(
  ['Scope', 'Configuration file'],
  [
    ['Workspace', '<code>&lt;workspace&gt;/.matrix/mcp.json</code>'],
    ['Global', '<code>~/.matrix/mcp.json</code>'],
  ]
)}
${codeBlock({ title: '.matrix/mcp.json', lang: 'json', code: `<span class="tok-p">{</span>
  <span class="tok-f">"mcpServers"</span><span class="tok-p">:</span> <span class="tok-p">{</span>
    <span class="tok-f">"filesystem"</span><span class="tok-p">:</span> <span class="tok-p">{</span>
      <span class="tok-f">"command"</span><span class="tok-p">:</span> <span class="tok-s">"npx"</span><span class="tok-p">,</span>
      <span class="tok-f">"args"</span><span class="tok-p">:</span> <span class="tok-p">[</span><span class="tok-s">"-y"</span><span class="tok-p">,</span> <span class="tok-s">"@modelcontextprotocol/server-filesystem"</span><span class="tok-p">,</span> <span class="tok-s">"./docs"</span><span class="tok-p">]</span>
    <span class="tok-p">}</span>
  <span class="tok-p">}</span>
<span class="tok-p">}</span>` })}
${codeBlock({ title: 'terminal', lang: 'bash', code: `<span class="tok-f">matrix</span> mcp list
<span class="tok-f">matrix</span> mcp import filesystem npx -y @modelcontextprotocol/server-filesystem ./docs --scope workspace
<span class="tok-f">matrix</span> mcp inspect filesystem
<span class="tok-f">matrix</span> mcp enable filesystem
<span class="tok-f">matrix</span> mcp call filesystem list_directory <span class="tok-s">'{"path":"./docs"}'</span>
<span class="tok-f">matrix</span> mcp status
<span class="tok-f">matrix</span> mcp logs filesystem
<span class="tok-f">matrix</span> mcp restart filesystem` })}
<p><code>matrix mcp import</code> accepts <code>--scope workspace|global</code>, <code>--transport stdio|http</code>, <code>--url</code>, <code>--header K=V</code>, <code>--env K=V</code>, <code>--disabled</code> and <code>--trusted</code>.</p>
<h3 id="mcp-trust">Trust and disabling</h3>
<p>Workspace MCP servers are executable configuration, so Matrix treats them as untrusted until you mark them trusted. Per-workspace settings control this:</p>
${table(
  ['Setting', 'Effect'],
  [
    ['<code>trustedWorkspaceMcpServers</code>', 'Workspace servers explicitly trusted to run.'],
    ['<code>disabledMcpServers</code>', 'Servers hidden from agents in this workspace.'],
    ['<code>disabledMcpTools</code>', 'Individual tools hidden even if their server is enabled.'],
  ]
)}
<p>Invoking MCP tools through the API requires the <code>mcp:invoke</code> scope. Plugin-provided MCP tools are additionally bounded by the plugin’s granted scopes.</p>
<h3 id="mcp-serve">Exposing Matrix as an MCP server</h3>
<p><code>matrix mcp-serve</code> runs Matrix as an MCP server over stdio, so other MCP-capable clients can call Matrix tools. The same tool surface is available over HTTP under <code>/api/v1/workspaces/:id/mcp/matrix/:toolName</code>.</p>

<h2 id="plugins">Plugins</h2>
<p>Plugins extend Matrix with tools, provider adapters, hooks and UI panels. They live in <code>.matrix/plugins</code> (workspace) or <code>~/.matrix/plugins</code> (global) and declare the permissions they need.</p>
${table(
  ['Capability', 'Required scope'],
  [
    ['Register tools', '<code>tools:register</code>'],
    ['Register provider adapters', '<code>providers:register</code>'],
    ['Contribute a UI panel', '<code>ui:panel</code>'],
    ['Register policy hooks', '<code>hooks:policy</code>'],
    ['Register observation hooks', '<code>hooks:observe</code>'],
    ['Invoke MCP tools', '<code>mcp:invoke</code>'],
    ['Call the local model proxy', '<code>proxy:invoke</code>'],
  ]
)}
${codeBlock({ title: 'terminal', lang: 'bash', code: `<span class="tok-f">matrix</span> plugin list
<span class="tok-f">matrix</span> plugin install ./my-plugin
<span class="tok-f">matrix</span> plugin inspect my-plugin
<span class="tok-f">matrix</span> plugin enable my-plugin
<span class="tok-f">matrix</span> plugin disable my-plugin
<span class="tok-f">matrix</span> plugin uninstall my-plugin` })}
${callout('warn', '<strong>Plugins run with the permissions you grant.</strong> Review a plugin’s requested scopes before enabling it. A plugin can never grant itself more scopes than the workspace policy allows.')}

<h2 id="hooks">Hooks</h2>
<p>Hooks let extensions observe or gate runtime actions. <strong>Observation hooks</strong> receive events such as turn completion or tool calls. <strong>Policy hooks</strong> can allow, deny or require approval for an action before it executes.</p>
<p>Hooks are registered by plugins and managed in the workbench. Policy hooks fail closed: if a policy hook errors or times out, the gated action is denied rather than allowed.</p>

<h2 id="automations">Automations</h2>
<p>Automations run agent work without a human pressing enter. They are defined in <code>.matrix/automations</code> and can be triggered on a schedule, by an event, or manually.</p>
${table(
  ['Trigger', 'Examples'],
  [
    ['Schedule', 'Nightly dependency audit; weekly docs regeneration; hourly issue triage.'],
    ['Event', 'On pull request opened; on webhook received; on file change.'],
    ['Manual', '<code>matrix automation run &lt;id&gt;</code> or the workbench button.'],
  ]
)}
${codeBlock({ title: 'terminal', lang: 'bash', code: `<span class="tok-f">matrix</span> automation list
<span class="tok-f">matrix</span> automation templates
<span class="tok-f">matrix</span> automation run nightly-deps-audit
<span class="tok-f">matrix</span> automation inbox
<span class="tok-f">matrix</span> automation schedule` })}
<p>Automation runs support <code>CRON_TZ</code> timezone-aware schedules, per-step <code>thinkingLevel</code> overrides, and <strong>Continue in Chat</strong> handoff into an interactive conversation node. Scheduled and inbound webhook runs execute unattended under the same sandbox, approval, budget, and provenance rules, and fail closed if the host lacks a required sandbox tier.</p>
${table(
  ['Setting', 'Default', 'Meaning'],
  [
    ['<code>globalAutomationNoWorkspaceMode</code>', '<code>quick_chat</code>', 'Where global automations run when no workspace is open: a Quick Chat conversation, or require a workspace.'],
  ]
)}

<h2 id="skills-and-macros">Skills and macros</h2>
<p>Skills (<code>.matrix/skills/&lt;name&gt;/SKILL.md</code>) and macros (<code>.matrix/macros</code>) are the lightweight extension points and require no code. See <a href="agents-and-tools.html#skills">Agents, rules &amp; tools → Skills</a> for the file format and progressive loading model. Macros can be listed and run from the CLI with <code>matrix macro list</code> and <code>matrix macro run &lt;name&gt;</code>.</p>

<h2 id="permissions-summary">Permission summary</h2>
${table(
  ['Extension', 'Bound by'],
  [
    ['MCP server', 'Workspace trust list, disabled servers/tools, <code>mcp:invoke</code> scope, tool approval policy.'],
    ['Plugin', 'Granted scopes (subset of the 18), workspace policy, sandbox tier.'],
    ['Policy hook', 'Runs before the action; fail-closed on error.'],
    ['Automation', 'Workspace permissions, budgets, approvals, provenance.'],
    ['Skill / macro', 'Instructions only, with no additional permissions.'],
  ]
)}
`,
  },
];
