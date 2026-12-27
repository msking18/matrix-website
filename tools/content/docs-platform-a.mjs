import { icon, codeBlock, callout, badge, table, tabs } from '../lib/layout.mjs';

export const docsPlatformA = [
  {
    slug: 'providers',
    num: '05',
    group: 'Using Matrix',
    title: 'Providers & models',
    navTitle: 'Providers & models',
    description: 'Configure provider keys, discover models, set defaults and route models per agent in Matrix.',
    lede: 'Matrix treats providers as interchangeable adapters behind one runtime. Add keys, discover models, and assign the right model to each role.',
    badges: ['implemented'],
    body: `
<h2 id="supported-providers">Supported providers</h2>
<p>Matrix ships adapters for 14 provider identifiers. Cloud providers use an API key; local runtimes use a base URL and usually need no key.</p>
${table(
  ['Provider id', 'Family', 'Notes'],
  [
    ['<code>anthropic</code>', 'Anthropic', 'Claude models. Supports prompt caching (5m or 1h TTL).'],
    ['<code>gemini</code>', 'Google', 'Gemini models.'],
    ['<code>openai</code>', 'OpenAI', 'GPT models. Supports cache retention settings.'],
    ['<code>openrouter</code>', 'OpenRouter', 'Multi-vendor gateway; model ids use the <code>vendor/model</code> form.'],
    ['<code>groq</code>', 'Groq', 'Fast inference for open-weight models.'],
    ['<code>deepseek</code>', 'DeepSeek', 'DeepSeek models.'],
    ['<code>xai</code>', 'xAI', 'Grok models.'],
    ['<code>mistral</code>', 'Mistral', 'Mistral models.'],
    ['<code>together</code>', 'Together', 'Hosted open-weight models.'],
    ['<code>cerebras</code>', 'Cerebras', 'High-throughput inference.'],
    ['<code>ollama</code>', 'Local', 'Default endpoint <code>http://127.0.0.1:11434</code>.'],
    ['<code>lm-studio</code>', 'Local', 'Default endpoint <code>http://127.0.0.1:1234</code>.'],
    ['<code>llama-cpp</code>', 'Local', 'Default endpoint <code>http://127.0.0.1:9931</code>.'],
    ['<code>vllm</code>', 'Local', 'Default endpoint <code>http://127.0.0.1:8000</code>.'],
  ]
)}

<h2 id="keys">Adding and managing keys</h2>
<p>Provider keys are stored in Matrix’s encrypted vault, backed by the OS keychain. They are never written to the repository or to plain-text settings.</p>
${tabs('provider-keys', [
  { label: 'Add', html: codeBlock({ title: 'terminal', lang: 'bash', code: `<span class="tok-c"># read the key from stdin (recommended)</span>
<span class="tok-f">matrix</span> keys add anthropic work --stdin

<span class="tok-c"># or pass it as an argument</span>
<span class="tok-f">matrix</span> keys add openai personal sk-...` }) },
  { label: 'List', html: codeBlock({ title: 'terminal', lang: 'bash', code: `<span class="tok-f">matrix</span> keys list` }) },
  { label: 'Remove', html: codeBlock({ title: 'terminal', lang: 'bash', code: `<span class="tok-f">matrix</span> keys remove &lt;key-id&gt;` }) },
])}
<p>Each key has a provider, a label and an id. Multiple keys per provider are supported — for example a work key and a personal key — and the vault UI shows which one is active.</p>
${callout('tip', 'You can also manage keys in the desktop workbench under <strong>Vault</strong>. The vault is encrypted at rest and unlocked for the current session.')}

<h2 id="discovering-models">Discovering models</h2>
<p>Model catalogs change frequently. Ask Matrix to query the provider for the models your key can access, then set a default.</p>
${codeBlock({ title: 'terminal', lang: 'bash', code: `<span class="tok-f">matrix</span> models discover --provider anthropic
<span class="tok-f">matrix</span> models list --provider anthropic

<span class="tok-c"># set the default orchestrator model</span>
<span class="tok-f">matrix</span> models default anthropic claude-sonnet-4 --thinking medium` })}
${table(
  ['Command', 'What it does'],
  [
    ['<code>matrix models list [--provider &lt;id&gt;]</code>', 'List known models, optionally filtered by provider.'],
    ['<code>matrix models discover --provider &lt;id&gt;</code>', 'Query the provider for available models and refresh the local catalog.'],
    ['<code>matrix models default &lt;provider&gt; &lt;modelId&gt; [--thinking &lt;level&gt;]</code>', 'Set the default orchestrator model and thinking level.'],
  ]
)}
<p>Thinking levels are <code>auto</code>, <code>off</code>, <code>low</code>, <code>medium</code>, <code>high</code>, <code>xhigh</code> and <code>max</code>. Not every model supports every level; unsupported levels fall back to the provider default. Non-chat and media-generation models (image, video, TTS, embeddings) are filtered out of chat switchers by default, and provider-specific quirks such as OpenRouter <code>reasoning_details</code> replay and Mistral message normalization are handled automatically.</p>

<h2 id="routing">Model routing</h2>
<p>Routing is configured in settings. There are three layers, applied in order:</p>
<ol>
  <li><strong>Orchestrator and sub-agent defaults</strong> — <code>orchestration.orchestrator</code> and <code>orchestration.subAgent</code>.</li>
  <li><strong>Role defaults</strong> — <code>defaultRoles.planner</code>, <code>defaultRoles.coder</code> and <code>defaultRoles.reviewer</code>.</li>
  <li><strong>Role overrides</strong> — <code>orchestration.roleOverrides</code>, which take precedence when set.</li>
</ol>
${codeBlock({ title: 'terminal', lang: 'bash', code: `<span class="tok-c"># inspect current routing</span>
<span class="tok-f">matrix</span> config get orchestration.orchestrator
<span class="tok-f">matrix</span> config get defaultRoles

<span class="tok-c"># route the reviewer role to a different model</span>
<span class="tok-f">matrix</span> config set orchestration.roleOverrides.reviewer '{"provider":"openai","modelId":"gpt-5"}'` })}
${table(
  ['Setting', 'Default', 'Purpose'],
  [
    ['<code>orchestration.orchestrator</code>', '<code>anthropic / claude-sonnet-4-5</code>', 'Model that plans and routes the conversation.'],
    ['<code>orchestration.subAgent</code>', '<code>gemini / gemini-2.5-flash</code>', 'Default model for delegated sub-agents.'],
    ['<code>defaultRoles.planner</code>', '<code>anthropic / claude-sonnet-4-5</code>', 'Planning role default.'],
    ['<code>defaultRoles.coder</code>', '<code>gemini / gemini-2.5-flash</code>', 'Implementation role default.'],
    ['<code>defaultRoles.reviewer</code>', '<code>openai / gpt-4.1</code>', 'Review role default.'],
    ['<code>orchestration.maxSubAgentDepth</code>', '<code>1</code>', 'How deep sub-agents may delegate (0–3).'],
    ['<code>orchestration.maxSubAgentSteps</code>', '<code>50</code>', 'Step cap per sub-agent (1–250).'],
    ['<code>orchestration.defaultSwarmBudgetTokens</code>', '<code>null</code>', 'Optional token cap for swarms.'],
  ]
)}

<h2 id="fallback-and-retries">Fallback, retries and caching</h2>
${table(
  ['Setting', 'Default', 'What it controls'],
  [
    ['<code>autoFallbackEnabled</code>', '<code>true</code>', 'Fall back to another available model when the primary fails or is rate-limited.'],
    ['<code>apiRetryEnabled</code>', '<code>true</code>', 'Retry transient provider errors.'],
    ['<code>apiMaxRetries</code>', '<code>2</code>', 'Maximum retries per request (0–10).'],
    ['<code>anthropicCacheTtl</code>', '<code>5m</code>', 'Anthropic prompt cache TTL: <code>5m</code> or <code>1h</code>.'],
    ['<code>openaiCacheRetention</code>', '<code>in_memory</code>', 'OpenAI cache retention: <code>in_memory</code> or <code>24h</code>.'],
    ['<code>nativeWebSearchEnabled</code>', '<code>false</code>', 'Allow provider-native web search tools where supported.'],
  ]
)}

<h2 id="local-runtimes">Local runtimes</h2>
<p>Local providers are OpenAI-compatible endpoints. Point them at your runtime and discover models as usual.</p>
${codeBlock({ title: 'terminal', lang: 'bash', code: `<span class="tok-c"># start Ollama and pull a model</span>
<span class="tok-f">ollama</span> pull qwen3-coder

<span class="tok-c"># discover and use it</span>
<span class="tok-f">matrix</span> models discover --provider ollama
<span class="tok-f">matrix</span> models default ollama qwen3-coder` })}
${table(
  ['Runtime', 'Default URL', 'Setting key'],
  [
    ['Ollama', '<code>http://127.0.0.1:11434</code>', '<code>localRuntimeUrls.ollama</code>'],
    ['LM Studio', '<code>http://127.0.0.1:1234</code>', '<code>localRuntimeUrls.lm-studio</code>'],
    ['llama.cpp', '<code>http://127.0.0.1:9931</code>', '<code>localRuntimeUrls.llama-cpp</code>'],
    ['vLLM', '<code>http://127.0.0.1:8000</code>', '<code>localRuntimeUrls.vllm</code>'],
  ]
)}
${callout('note', 'Local models still go through the same tool mediation, sandbox, memory and provenance pipeline. The only difference is where inference runs.')}

<h2 id="troubleshooting">Troubleshooting</h2>
${table(
  ['Symptom', 'Fix'],
  [
    ['<code>models discover</code> returns nothing', 'Check the key is active and has access to the provider API. For local runtimes, confirm the server is running and the URL is correct.'],
    ['401 / authentication error', 'Re-add the key with <code>matrix keys add</code>. Confirm you are using the right key label if you stored several.'],
    ['429 / rate limited', 'Enable <code>autoFallbackEnabled</code> or lower concurrency. Retries are controlled by <code>apiMaxRetries</code>.'],
    ['Model not found', 'Run <code>matrix models discover</code> again; model ids change as providers retire and add models.'],
  ]
)}
`,
  },
  {
    slug: 'agents-and-tools',
    num: '06',
    group: 'Using Matrix',
    title: 'Agents, rules, skills & tools',
    navTitle: 'Agents, rules & tools',
    description: 'Define agent roles, workspace rules, progressive skills, tool scopes, sandbox tiers and approval policies in Matrix.',
    lede: 'Agents are named roles with a model, instructions and a tool scope. Rules, skills and macros shape their behavior; the sandbox and approval policy bound what they can do.',
    badges: ['implemented'],
    body: `
<h2 id="agents">Agents</h2>
<p>An agent definition combines a role, a model configuration, instructions and a tool scope. Matrix has three core execution roles — <code>planner</code>, <code>coder</code> and <code>reviewer</code> — plus the <code>orchestrator</code> and the default <code>subAgent</code>.</p>
${table(
  ['Role', 'Typical job', 'Default model', 'Typical tools'],
  [
    ['Orchestrator', 'Understand the request, plan, route and delegate.', '<code>anthropic / claude-sonnet-4-5</code>', 'Planning, delegation, memory'],
    ['Planner', 'Decompose a task into steps; read-only research.', '<code>anthropic / claude-sonnet-4-5</code>', 'Read, search, todo'],
    ['Coder', 'Implement changes in the workspace.', '<code>gemini / gemini-2.5-flash</code>', 'Read, write, edit, shell'],
    ['Reviewer', 'Inspect diffs, run tests, verify behavior.', '<code>openai / gpt-4.1</code>', 'Read, diff, tests'],
    ['Sub-agent', 'Delegated worker with a scoped toolset.', '<code>gemini / gemini-2.5-flash</code>', 'Intersection of parent scope'],
  ]
)}
<p>Model assignment per role is described in <a href="providers.html#routing">Providers &amp; models → Model routing</a>.</p>

<h2 id="rules">Rules</h2>
<p>Rules are Markdown files that are injected into the agent’s context. They are the place for coding conventions, architectural constraints and “always / never” instructions.</p>
${table(
  ['Scope', 'Location', 'Applies to'],
  [
    ['Workspace', '<code>&lt;workspace&gt;/.matrix/rules/&lt;slug&gt;.md</code>', 'Conversations in that workspace.'],
    ['Global', '<code>~/.matrix/rules/&lt;slug&gt;.md</code>', 'All workspaces on the machine.'],
  ]
)}
<ul>
  <li>File names must match <code>^[a-z0-9-]+$</code> — lowercase letters, digits and hyphens.</li>
  <li>Rules are plain Markdown. Keep each rule focused; smaller files are easier to enable, disable and review.</li>
  <li>Workspace rules can be disabled per project in <code>.matrix/workspace-settings.json</code> via <code>disabledRules</code>.</li>
  <li>Plugin-provided and legacy root rule files are read-only in the rules manager.</li>
</ul>
${codeBlock({ title: '.matrix/rules/testing.md', lang: 'md', code: `<span class="tok-k"># Testing conventions</span>

- Run <span class="tok-s">\`npm test\`</span> before proposing a change is complete.
- Never delete or skip a failing test to make a suite pass.
- New behavior needs at least one test that fails without the change.
- Prefer table-driven tests for parsers and validators.` })}

<h2 id="skills">Skills</h2>
<p>Skills are reusable instruction packages loaded progressively. Only a compact catalog (name and description) is placed in the agent’s prefix; the full instructions and resources are loaded when the skill is activated.</p>
${codeBlock({ title: '.matrix/skills/release-notes/SKILL.md', lang: 'md', code: `<span class="tok-p">---</span>
<span class="tok-f">name</span>: release-notes
<span class="tok-f">description</span>: Draft release notes from merged PRs and conventional commits.
<span class="tok-p">---</span>

<span class="tok-k"># Release notes</span>

1. Collect commits since the last tag.
2. Group them into Added, Changed, Fixed and Removed.
3. Link each entry to its PR or commit.
4. Keep the summary under 120 words.` })}
${table(
  ['Location', 'Purpose'],
  [
    ['<code>.matrix/skills/&lt;name&gt;/SKILL.md</code>', 'Workspace skill. Requires YAML frontmatter with <code>name</code> and <code>description</code>.'],
    ['<code>~/.matrix/skills/&lt;name&gt;/SKILL.md</code>', 'Global skill available in every workspace.'],
    ['<code>scripts/</code>, <code>references/</code>, <code>resources/</code>', 'Optional folders mounted alongside the skill when it is activated.'],
  ]
)}
<p>Manage skills in the workbench under <strong>Customizations</strong>. Skills can be disabled per workspace with <code>disabledSkills</code>. The <code>matrix skills</code> command shown in <code>matrix --help</code> is not yet wired in the CLI binary (${badge('roadmap', 'Roadmap')}).</p>

<h2 id="macros">Macros</h2>
<p>Macros are saved prompt templates stored under <code>.matrix/macros</code>. Use them for repeated instructions such as “review this diff against our checklist” or “write a migration plan”.</p>

<h2 id="tools">Tools</h2>
<p>Models never execute actions directly. They emit tool calls, and the Matrix tool runtime decides whether the call is allowed, asks for approval, or refuses it.</p>
${table(
  ['Tool family', 'Examples', 'Notes'],
  [
    ['Files', '<code>read_file</code>, <code>write_file</code>, <code>edit_file</code>, <code>list_files</code>, <code>search_files</code>', 'Reads are scoped to included folders; writes are checkpointed first.'],
    ['Shell', '<code>run_shell</code>', 'Mediated by the sandbox tier and approval policy.'],
    ['Git &amp; provenance', '<code>git_diff</code>, <code>git_blame</code>, <code>provenance_log</code>', 'Read-only inspection of history and attribution.'],
    ['Memory', '<code>memory_search</code>, <code>memory_save</code>, <code>memory_consolidate</code>, <code>memory_forget</code>', 'See <a href="memory.html">Memory</a>.'],
    ['Planning', '<code>todo_write</code>', 'Tracks multi-step plans in the workbench.'],
    ['Web', 'Search and fetch', 'Disabled unless the tool scope and policy allow network access.'],
    ['MCP &amp; plugins', 'Server-defined tools', 'Scoped permissions; see <a href="mcp-and-automations.html">MCP &amp; plugins</a>.'],
  ]
)}

<h2 id="sandbox">Sandbox tiers</h2>
<p>The sandbox tier is a workspace-level setting (<code>sandboxMode</code>). It determines the execution boundary for shell commands and code execution.</p>
${table(
  ['Tier', 'Setting value', 'Boundary'],
  [
    ['Tier 1 — workspace-write', '<code>TIER1_KERNEL</code> (default)', 'File writes are confined to the workspace. Shell commands are mediated and checked against protected paths and approved prefixes.'],
    ['Tier 2 — container', '<code>TIER2_CONTAINER</code>', 'Execution runs inside an isolated container. Requires Docker. Host writes are not permitted from inside the container.'],
  ]
)}
${callout('warn', '<strong>Fail closed.</strong> If the requested sandbox cannot be established — for example Docker is unavailable for Tier 2 — the tool call is refused rather than run on the host.')}

<h2 id="approvals">Approval policies</h2>
<p>Workspace permissions are stored in <code>.matrix/workspace-settings.json</code>. Each capability has a mode: <code>allow</code>, <code>ask</code> or <code>deny</code>.</p>
${table(
  ['Capability', 'Key', 'What it governs'],
  [
    ['File read', '<code>permissions.fileRead</code>', 'Reading files in the workspace and included folders.'],
    ['File write', '<code>permissions.fileWrite</code>', 'Creating, editing and deleting files.'],
    ['Terminal', '<code>permissions.terminalExec</code>', 'Running shell commands.'],
    ['Code execution', '<code>permissions.codeExec</code>', 'Executing scripts and generated code.'],
    ['Sub-agent spawn', '<code>permissions.subAgentSpawn</code>', 'Delegating work to sub-agents.'],
  ]
)}
${table(
  ['Preset', 'File read', 'File write', 'Terminal', 'Code exec', 'Sub-agent'],
  [
    ['<code>read-only</code>', 'allow', 'deny', 'deny', 'deny', 'ask'],
    ['<code>supervised</code> (default)', 'allow', 'ask', 'ask', 'ask', 'allow'],
    ['<code>autonomous</code>', 'allow', 'allow', 'allow', 'allow', 'allow'],
    ['<code>custom</code>', 'per capability', 'per capability', 'per capability', 'per capability', 'per capability'],
  ]
)}
<p>For headless runs, the CLI accepts <code>--permission-mode read-only|supervised|autonomous</code>, plus <code>--allow-tool</code> and <code>--yes</code> for non-interactive approval.</p>
<p>Shell commands whose prefix appears in <code>approvedShellPrefixes</code> (for example <code>git status</code>, <code>npm test</code>, <code>pytest</code>) can run without prompting. Protected paths and commands — such as <code>.git/hooks</code>, <code>.git/config</code> and Matrix’s own vault — are always refused.</p>

<h2 id="folders">Included, excluded and external folders</h2>
<p>Workspace folder configuration controls what agents can see:</p>
${table(
  ['Key', 'Meaning'],
  [
    ['<code>folders.includedSubdirs</code>', 'Subdirectories explicitly included in the workspace scope.'],
    ['<code>folders.excludedSubdirs</code>', 'Subdirectories hidden from tools and search.'],
    ['<code>folders.externalFolders</code>', 'Folders outside the workspace root that are explicitly scoped in.'],
  ]
)}
`,
  },
  {
    slug: 'settings',
    num: '07',
    group: 'Using Matrix',
    title: 'Settings reference',
    navTitle: 'Settings',
    description: 'Global and per-workspace Matrix settings: models, orchestration, sandbox, budgets, hardware guard, UI and shortcuts.',
    lede: 'Matrix has two settings layers: global preferences for the machine, and per-workspace governance stored inside the project. This page lists the keys, defaults and bounds.',
    badges: ['implemented'],
    body: `
<h2 id="where-settings-live">Where settings live</h2>
${table(
  ['Layer', 'Location', 'Contains'],
  [
    ['Global preferences', 'Matrix settings store (managed by the app)', 'Models, orchestration, sandbox mode, budgets, hardware guard, UI, shortcuts.'],
    ['Workspace governance', '<code>&lt;workspace&gt;/.matrix/workspace-settings.json</code>', 'Permission preset, per-capability permissions, folders, disabled rules/skills/MCP tools.'],
  ]
)}
<p>Use the CLI to read and write global settings:</p>
${codeBlock({ title: 'terminal', lang: 'bash', code: `<span class="tok-f">matrix</span> config get
<span class="tok-f">matrix</span> config get sandboxMode
<span class="tok-f">matrix</span> config set sandboxMode TIER2_CONTAINER
<span class="tok-f">matrix</span> config set dailyBudgetUsd 25` })}
<p>In the desktop workbench, the same values are editable under <strong>Settings</strong>. Workspace governance is edited under <strong>Workspace → Permissions</strong>.</p>

<h2 id="models-and-context">Models &amp; context</h2>
${table(
  ['Key', 'Default', 'Range / values', 'Purpose'],
  [
    ['<code>defaultTemperature</code>', '<code>0.2</code>', '0 – 2', 'Sampling temperature for model calls.'],
    ['<code>maxOutputTokens</code>', '<code>0</code> (Auto)', '0 (Auto) or 256 – 131072', 'Maximum tokens per response (<code>high</code>/<code>max</code> thinking enforces a 16384 floor).'],
    ['<code>coldResumeMode</code>', '<code>compact</code>', '<code>compact</code> · <code>ask</code> · <code>full</code>', 'How idle conversations are resumed when reopened.'],
    ['<code>compactionModel</code>', '<code>null</code>', 'role model config', 'Optional model override used for context compaction.'],
    ['<code>thinkingVerbosity</code>', '<code>concise</code>', '<code>concise</code> · <code>verbose</code>', 'How much reasoning detail is surfaced.'],
    ['<code>contextWindowCapMode</code>', '<code>auto</code>', '<code>auto</code> · <code>full</code> · <code>custom</code>', 'How the context window is capped.'],
    ['<code>contextWindowCapTokens</code>', '<code>200000</code>', '16000 – 2000000', 'Cap used when mode is <code>custom</code>.'],
    ['<code>autoCompactTriggerPct</code>', '<code>78</code>', '50 – 95', 'Context usage that triggers auto-compaction.'],
    ['<code>anthropicCacheTtl</code>', '<code>5m</code>', '<code>5m</code> · <code>1h</code>', 'Anthropic prompt cache TTL.'],
    ['<code>openaiCacheRetention</code>', '<code>in_memory</code>', '<code>in_memory</code> · <code>24h</code>', 'OpenAI cache retention.'],
    ['<code>autoFallbackEnabled</code>', '<code>true</code>', 'boolean', 'Fall back when the primary model fails.'],
    ['<code>apiRetryEnabled</code>', '<code>true</code>', 'boolean', 'Retry transient provider errors.'],
    ['<code>apiMaxRetries</code>', '<code>2</code>', '0 – 10', 'Maximum retries per request.'],
    ['<code>nativeWebSearchEnabled</code>', '<code>false</code>', 'boolean', 'Allow provider-native web search.'],
  ]
)}

<h2 id="orchestration">Orchestration</h2>
${table(
  ['Key', 'Default', 'Purpose'],
  [
    ['<code>orchestration.orchestrator</code>', '<code>anthropic / claude-sonnet-4-5</code>', 'Orchestrator model and thinking level.'],
    ['<code>orchestration.subAgent</code>', '<code>gemini / gemini-2.5-flash</code>', 'Default sub-agent model.'],
    ['<code>orchestration.roleOverrides</code>', '<code>{}</code>', 'Per-role overrides for planner, coder and reviewer.'],
    ['<code>orchestration.maxSubAgentDepth</code>', '<code>1</code>', 'Delegation depth (0 – 3).'],
    ['<code>orchestration.maxSubAgentSteps</code>', '<code>50</code>', 'Step cap per sub-agent (1 – 250).'],
    ['<code>orchestration.defaultSwarmBudgetTokens</code>', '<code>null</code>', 'Token cap for swarms; <code>null</code> means no default cap.'],
    ['<code>defaultRoles.planner</code>', '<code>anthropic / claude-sonnet-4-5</code>', 'Planner role default.'],
    ['<code>defaultRoles.coder</code>', '<code>gemini / gemini-2.5-flash</code>', 'Coder role default.'],
    ['<code>defaultRoles.reviewer</code>', '<code>openai / gpt-4.1</code>', 'Reviewer role default.'],
  ]
)}

<h2 id="sandbox-and-checkpoints">Sandbox &amp; checkpoints</h2>
${table(
  ['Key', 'Default', 'Range / values', 'Purpose'],
  [
    ['<code>sandboxMode</code>', '<code>TIER1_KERNEL</code>', '<code>TIER1_KERNEL</code> · <code>TIER2_CONTAINER</code>', 'Execution boundary for tool calls.'],
    ['<code>sandboxContainerImage</code>', 'default image', 'container image ref', 'OCI image used when running Tier 2 container sandboxes.'],
    ['<code>maxAgentSteps</code>', '<code>50</code>', '0 – 500', 'Maximum steps per agent run.'],
    ['<code>approvedShellPrefixes</code>', 'See below', 'string[]', 'Shell command prefixes that may run without prompting.'],
    ['<code>preTurnCheckpointsEnabled</code>', '<code>true</code>', 'boolean', 'Create a checkpoint before each turn that may write.'],
    ['<code>checkpointRetentionCount</code>', '<code>50</code>', '0 – 1000', 'How many checkpoints to keep.'],
    ['<code>checkpointCleanupMode</code>', '<code>auto</code>', '<code>auto</code> · <code>manual</code>', 'Whether old checkpoints are pruned automatically.'],
    ['<code>worktreeAutoCleanup</code>', '<code>false</code>', 'boolean', 'Remove worktrees after merge.'],
    ['<code>zeroRetentionMode</code>', '<code>false</code>', 'boolean', 'Do not retain conversation content after the session.'],
  ]
)}
<p>The default <code>approvedShellPrefixes</code> list includes read-only git commands (<code>git status</code>, <code>git diff</code>, <code>git log</code>, …), GitHub CLI reads (<code>gh pr view</code>, <code>gh run list</code>, …), test and build runners (<code>npm test</code>, <code>npm run</code>, <code>pnpm test</code>, <code>vitest</code>, <code>jest</code>, <code>pytest</code>, <code>cargo test</code>, <code>go test</code>, …), type checkers and linters (<code>tsc</code>, <code>eslint</code>, <code>prettier --check</code>, <code>ruff check</code>), and basic inspection commands (<code>ls</code>, <code>cat</code>, <code>rg</code>, <code>grep</code>, <code>find</code>, …).</p>

<h2 id="quality-gates">Quality gates</h2>
${table(
  ['Key', 'Default', 'Range', 'Purpose'],
  [
    ['<code>threeStrikeEnabled</code>', '<code>true</code>', 'boolean', 'Stop repeating an approach after three failed attempts.'],
    ['<code>planRigidityEnabled</code>', '<code>true</code>', 'boolean', 'Keep execution aligned with the approved plan.'],
  ]
)}

<h2 id="hardware-guard">Hardware guard</h2>
${table(
  ['Key', 'Default', 'Range / values', 'Purpose'],
  [
    ['<code>maxVramThresholdPct</code>', '<code>85</code>', '10 – 100', 'VRAM usage that triggers the overflow action.'],
    ['<code>vramOverflowAction</code>', '<code>CLOUD_FLASH</code>', '<code>QUEUE</code> · <code>UNLOAD_IDLE</code> · <code>CLOUD_FLASH</code>', 'What to do when local VRAM is exhausted.'],
    ['<code>minGpuResidencyPct</code>', '<code>80</code>', '20 – 100', 'Minimum GPU residency before scheduling local work.'],
    ['<code>telemetryPollIntervalMs</code>', '<code>10000</code>', '1000 – 120000', 'How often hardware telemetry is sampled.'],
  ]
)}

<h2 id="budgets">Budgets &amp; FinOps</h2>
${table(
  ['Key', 'Default', 'Range', 'Purpose'],
  [
    ['<code>dailyBudgetUsd</code>', '<code>10</code>', '0 – 100000', 'Daily spend cap in US dollars.'],
    ['<code>monthlyBudgetUsd</code>', '<code>100</code>', '0 – 1000000', 'Monthly spend cap in US dollars.'],
    ['<code>budgetWarningPct</code>', '<code>80</code>', '10 – 100', 'Usage percentage that triggers a warning.'],
    ['<code>customPricingCatalog</code>', '<code>{}</code>', 'model pricing map', 'Override or add per-model pricing for metering.'],
  ]
)}
${callout('note', 'Budgets are enforced before dispatch. A turn whose estimated cost would exceed the cap is rejected with a budget error. Per-run caps can also be set with <code>--max-budget-usd</code>.')}

<h2 id="memory">Memory</h2>
${table(
  ['Key', 'Default', 'Values', 'Purpose'],
  [
    ['<code>memoryBackend</code>', '<code>builtin</code>', '<code>builtin</code> · <code>mcp</code> · <code>none</code>', 'Built-in SQLite graph, a bring-your-own MCP server, or disabled.'],
    ['<code>agMemoryAutoHydrate</code>', '<code>true</code>', 'boolean', 'Automatically load relevant memory at the start of a turn.'],
    ['<code>importedGraphMode</code>', '<code>forkable</code>', '<code>read-only</code> · <code>forkable</code>', 'Whether imported graphs can be forked and extended.'],
  ]
)}

<h2 id="ui">Interface</h2>
${table(
  ['Key', 'Default', 'Values', 'Purpose'],
  [
    ['<code>uiTheme</code>', '<code>graphite</code>', '<code>graphite</code> · <code>ink</code> · <code>contrast</code> · <code>dusk</code> · <code>mochi</code> · <code>system</code>', 'Workbench color theme.'],
    ['<code>uiDensity</code>', '<code>cozy</code>', '<code>compact</code> · <code>cozy</code> · <code>comfortable</code>', 'Spacing density.'],
    ['<code>glassIntensity</code>', '<code>high</code>', '<code>high</code> · <code>reduced</code> · <code>solid</code>', 'Translucency of glass surfaces.'],
    ['<code>fontSizePx</code>', '<code>13</code>', '11 – 18', 'Base UI font size.'],
    ['<code>composerSendKey</code>', '<code>ctrl-enter</code>', '<code>ctrl-enter</code> · <code>enter</code>', 'Keyboard shortcut that sends a message.'],
    ['<code>defaultStartView</code>', '<code>launchpad</code>', '<code>launchpad</code> · <code>dag</code>', 'View shown when a workspace opens.'],
    ['<code>defaultProjectsDir</code>', '<code>""</code> (empty)', 'path', 'Default directory for new projects.'],
    ['<code>localProxyEnabled</code>', '<code>true</code>', 'boolean', 'Enable the local model proxy.'],
    ['<code>localProxyPort</code>', '<code>11435</code>', '1024 – 65535', 'Port for the local proxy.'],
    ['<code>daemonProxyEnabled</code>', '<code>false</code>', 'boolean', 'Route daemon traffic through the proxy.'],
    ['<code>globalAutomationNoWorkspaceMode</code>', '<code>quick_chat</code>', '<code>quick_chat</code> · <code>require_workspace</code>', 'Where global automations run when no workspace is open.'],
    ['<code>updateCheckEnabled</code>', '<code>true</code>', 'boolean', 'Automatic 12h release-feed update check (zero telemetry).'],
    ['<code>browserSafety</code>', '<code>auto</code> / ephemeral', 'object', 'Browser engine preference, domain allowlist/blocklist, ephemeral sessions, and headless preview.'],
  ]
)}

<h2 id="shortcuts">Default shortcuts</h2>
${table(
  ['Action', 'Shortcut', 'Setting key'],
  [
    ['Launchpad', '<kbd>Ctrl</kbd> + <kbd>0</kbd>', '<code>shortcuts.launchpad</code>'],
    ['Chats', '<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>C</kbd>', '<code>shortcuts.chats</code>'],
    ['Conversation DAG', '<kbd>Ctrl</kbd> + <kbd>1</kbd>', '<code>shortcuts.dag</code>'],
    ['Provenance', '<kbd>Ctrl</kbd> + <kbd>2</kbd>', '<code>shortcuts.provenance</code>'],
    ['FinOps', '<kbd>Ctrl</kbd> + <kbd>3</kbd>', '<code>shortcuts.finops</code>'],
    ['Vault / Tools', '<kbd>Ctrl</kbd> + <kbd>4</kbd>', '<code>shortcuts.vault</code>'],
    ['Swarms', '<kbd>Ctrl</kbd> + <kbd>5</kbd>', '<code>shortcuts.swarms</code>'],
    ['Automations', '<kbd>Ctrl</kbd> + <kbd>6</kbd>', '<code>shortcuts.automations</code>'],
    ['Keys', '<kbd>Ctrl</kbd> + <kbd>7</kbd>', '<code>shortcuts.keys</code>'],
    ['Settings', '<kbd>Ctrl</kbd> + <kbd>,</kbd>', '<code>shortcuts.settings</code>'],
    ['Command palette', '<kbd>Ctrl</kbd> + <kbd>K</kbd>', '<code>shortcuts.palette</code>'],
    ['Toggle sidebar', '<kbd>Ctrl</kbd> + <kbd>B</kbd>', '<code>shortcuts.sidebar</code>'],
    ['Terminal dock', '<kbd>Ctrl</kbd> + <kbd>`</kbd>', '<code>shortcuts.terminal</code>'],
    ['Navigate back', '<kbd>Alt</kbd> + <kbd>Left</kbd>', '<code>shortcuts.navBack</code>'],
    ['Navigate forward', '<kbd>Alt</kbd> + <kbd>Right</kbd>', '<code>shortcuts.navForward</code>'],
  ]
)}

<h2 id="workspace-settings">Workspace settings file</h2>
<p><code>.matrix/workspace-settings.json</code> is committed with the project so a team shares the same governance. It is validated on load.</p>
${codeBlock({ title: '.matrix/workspace-settings.json', lang: 'json', code: `<span class="tok-p">{</span>
  <span class="tok-f">"version"</span><span class="tok-p">:</span> <span class="tok-n">1</span><span class="tok-p">,</span>
  <span class="tok-f">"preset"</span><span class="tok-p">:</span> <span class="tok-s">"supervised"</span><span class="tok-p">,</span>
  <span class="tok-f">"permissions"</span><span class="tok-p">:</span> <span class="tok-p">{</span>
    <span class="tok-f">"fileRead"</span><span class="tok-p">:</span> <span class="tok-s">"allow"</span><span class="tok-p">,</span>
    <span class="tok-f">"fileWrite"</span><span class="tok-p">:</span> <span class="tok-s">"ask"</span><span class="tok-p">,</span>
    <span class="tok-f">"terminalExec"</span><span class="tok-p">:</span> <span class="tok-s">"ask"</span><span class="tok-p">,</span>
    <span class="tok-f">"codeExec"</span><span class="tok-p">:</span> <span class="tok-s">"ask"</span><span class="tok-p">,</span>
    <span class="tok-f">"subAgentSpawn"</span><span class="tok-p">:</span> <span class="tok-s">"allow"</span>
  <span class="tok-p">},</span>
  <span class="tok-f">"folders"</span><span class="tok-p">:</span> <span class="tok-p">{</span>
    <span class="tok-f">"includedSubdirs"</span><span class="tok-p">:</span> <span class="tok-p">[]</span><span class="tok-p">,</span>
    <span class="tok-f">"excludedSubdirs"</span><span class="tok-p">:</span> <span class="tok-p">[</span><span class="tok-s">"dist"</span><span class="tok-p">,</span> <span class="tok-s">"node_modules"</span><span class="tok-p">]</span><span class="tok-p">,</span>
    <span class="tok-f">"externalFolders"</span><span class="tok-p">:</span> <span class="tok-p">[]</span>
  <span class="tok-p">},</span>
  <span class="tok-f">"disabledRules"</span><span class="tok-p">:</span> <span class="tok-p">[]</span><span class="tok-p">,</span>
  <span class="tok-f">"disabledSkills"</span><span class="tok-p">:</span> <span class="tok-p">[]</span><span class="tok-p">,</span>
  <span class="tok-f">"disabledMcpServers"</span><span class="tok-p">:</span> <span class="tok-p">[]</span><span class="tok-p">,</span>
  <span class="tok-f">"disabledMcpTools"</span><span class="tok-p">:</span> <span class="tok-p">[]</span><span class="tok-p">,</span>
  <span class="tok-f">"trustedWorkspaceMcpServers"</span><span class="tok-p">:</span> <span class="tok-p">[]</span>
<span class="tok-p">}</span>` })}
`,
  },
];
