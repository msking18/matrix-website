import { icon, codeBlock, callout, badge, table, tabs } from '../lib/layout.mjs';

export const docsReferenceA = [
  {
    slug: 'sdk',
    num: '12',
    group: 'Reference',
    title: 'TypeScript SDK',
    navTitle: 'TypeScript SDK',
    description: 'Use @matrix/sdk to drive Matrix from TypeScript: client setup, workspaces, turns, tasks, swarms, provenance, FinOps, MCP and events.',
    lede: 'The Matrix SDK is a typed TypeScript client for the local control plane. It wraps the HTTP API, streams events over SSE or WebSocket, and ships with full type definitions.',
    badges: ['implemented'],
    body: `
<h2 id="install">Install</h2>
${codeBlock({ title: 'terminal', lang: 'bash', code: `<span class="tok-f">npm</span> install @matrix/sdk` })}

<h2 id="connect">Connect to the control plane</h2>
<p>Create a client with the daemon URL and a token. In the desktop app, <code>MatrixClient.fromDaemonLock()</code> reads the running daemon’s connection details automatically.</p>
${codeBlock({ title: 'client.ts', lang: 'ts', code: `<span class="tok-k">import</span> { MatrixClient } <span class="tok-k">from</span> <span class="tok-s">'@matrix/sdk'</span>;

<span class="tok-k">const</span> client = <span class="tok-k">new</span> <span class="tok-f">MatrixClient</span>({
  baseUrl: <span class="tok-s">'http://127.0.0.1:4173'</span>,
  token: process.env.<span class="tok-f">MATRIX_TOKEN</span>,
});

<span class="tok-c">// or, inside the desktop app:</span>
<span class="tok-c">// const client = MatrixClient.fromDaemonLock();</span>` })}
<p>Create a scoped token for your integration with <code>matrix tokens create</code>. Grant only the scopes the integration needs.</p>

<h2 id="methods">Client methods</h2>
${table(
  ['Method', 'HTTP endpoint', 'Scope'],
  [
    ['<code>getHealth()</code>', '<code>GET /api/v1/health</code>', 'none'],
    ['<code>getOpenApiSpec()</code>', '<code>GET /api/v1/openapi.json</code>', 'none'],
    ['<code>listWorkspaces()</code>', '<code>GET /api/v1/workspaces</code>', '<code>workspaces:read</code>'],
    ['<code>listNodes(workspaceId)</code>', '<code>GET /api/v1/workspaces/:id/nodes</code>', '<code>turns:read</code>'],
    ['<code>createNode(workspaceId, input)</code>', '<code>POST /api/v1/workspaces/:id/nodes</code>', '<code>turns:write</code>'],
    ['<code>dispatchTurn(workspaceId, input)</code>', '<code>POST /api/v1/workspaces/:id/turns</code>', '<code>turns:write</code>'],
    ['<code>abortTurn(workspaceId, turnId)</code>', '<code>POST /api/v1/workspaces/:id/turns/:turnId/abort</code>', '<code>turns:write</code>'],
    ['<code>listTasks(workspaceId)</code>', '<code>GET /api/v1/workspaces/:id/tasks</code>', '<code>tasks:read</code>'],
    ['<code>setTasks(workspaceId, tasks)</code>', '<code>PUT /api/v1/workspaces/:id/tasks</code>', '<code>tasks:write</code>'],
    ['<code>updateTask(workspaceId, taskId, patch)</code>', '<code>PATCH /api/v1/workspaces/:id/tasks/:taskId</code>', '<code>tasks:write</code>'],
    ['<code>listSwarms(workspaceId)</code>', '<code>GET /api/v1/workspaces/:id/swarms</code>', '<code>swarms:read</code>'],
    ['<code>spawnSwarm(workspaceId, input)</code>', '<code>POST /api/v1/workspaces/:id/swarms</code>', '<code>swarms:write</code>'],
    ['<code>getSwarm(workspaceId, swarmId)</code>', '<code>GET /api/v1/workspaces/:id/swarms/:swarmId</code>', '<code>swarms:read</code>'],
    ['<code>abortSwarm(workspaceId, swarmId)</code>', '<code>POST /api/v1/workspaces/:id/swarms/:swarmId/abort</code>', '<code>swarms:write</code>'],
    ['<code>listApprovals(workspaceId)</code>', '<code>GET /api/v1/workspaces/:id/approvals</code>', '<code>turns:read</code>'],
    ['<code>resolveApproval(workspaceId, approvalId, decision)</code>', '<code>POST /api/v1/workspaces/:id/approvals/:approvalId/resolve</code>', '<code>approvals:resolve</code>'],
    ['<code>getFinOps(workspaceId)</code>', '<code>GET /api/v1/workspaces/:id/finops</code>', '<code>finops:read</code>'],
    ['<code>getHardware()</code>', '<code>GET /api/v1/hardware</code>', 'none'],
    ['<code>getProvenanceTreemap(workspaceId)</code>', '<code>GET /api/v1/workspaces/:id/provenance/treemap</code>', '<code>provenance:read</code>'],
    ['<code>getProvenanceBlame(workspaceId, file, range)</code>', '<code>GET /api/v1/workspaces/:id/provenance/blame</code>', '<code>provenance:read</code>'],
    ['<code>listMcpServers(workspaceId)</code>', '<code>GET /api/v1/workspaces/:id/mcp/servers</code>', '<code>mcp:invoke</code>'],
    ['<code>callMcpTool(workspaceId, serverId, toolName, args)</code>', '<code>POST /api/v1/workspaces/:id/mcp/servers/:serverId/tools/:toolName</code>', '<code>mcp:invoke</code>'],
    ['<code>callMatrixMcp(workspaceId, toolName, args)</code>', '<code>POST /api/v1/workspaces/:id/mcp/matrix/:toolName</code>', '<code>mcp:invoke</code>'],
    ['<code>listAutomations(workspaceId)</code>', '<code>GET /api/v1/workspaces/:id/automations</code>', '<code>automations:trigger</code>'],
    ['<code>runAutomation(workspaceId, workflowId, input?)</code>', '<code>POST /api/v1/workspaces/:id/automations/:workflowId/run</code>', '<code>automations:trigger</code>'],
    ['<code>listPlugins()</code> / <code>installPlugin(...)</code> / <code>enablePlugin(id)</code> / <code>disablePlugin(id)</code> / <code>uninstallPlugin(id)</code>', '<code>/api/v1/plugins*</code>', 'session'],
    ['<code>listTokens()</code> / <code>createToken(input)</code> / <code>revokeToken(id)</code>', '<code>/api/v1/tokens</code>', 'session'],
    ['<code>listWebhooks()</code> / <code>createWebhook(input)</code> / <code>deleteWebhook(id)</code>', '<code>/api/v1/webhooks</code>', 'session'],
  ]
)}

<h2 id="dispatch-a-turn">Dispatch a turn and follow events</h2>
${codeBlock({ title: 'run.ts', lang: 'ts', code: `<span class="tok-k">import</span> { MatrixClient } <span class="tok-k">from</span> <span class="tok-s">'@matrix/sdk'</span>;

<span class="tok-k">const</span> client = <span class="tok-k">new</span> <span class="tok-f">MatrixClient</span>({
  baseUrl: <span class="tok-s">'http://127.0.0.1:4173'</span>,
  token: process.env.<span class="tok-f">MATRIX_TOKEN</span>,
});

<span class="tok-k">const</span> [workspace] = <span class="tok-k">await</span> client.<span class="tok-f">listWorkspaces</span>();

<span class="tok-c">// subscribe to events for this workspace</span>
<span class="tok-k">const</span> controller = <span class="tok-k">new</span> <span class="tok-f">AbortController</span>();
<span class="tok-k">for await</span> (<span class="tok-k">const</span> event <span class="tok-k">of</span> client.<span class="tok-f">subscribeEventsSse</span>({
  workspaceId: workspace.id,
  topics: [<span class="tok-s">'turn'</span>, <span class="tok-s">'tool'</span>, <span class="tok-s">'approval'</span>],
  signal: controller.signal,
})) {
  console.<span class="tok-f">log</span>(event.topic, event.type, event.data);
}

<span class="tok-c">// dispatch a turn</span>
<span class="tok-k">const</span> turn = <span class="tok-k">await</span> client.<span class="tok-f">dispatchTurn</span>(workspace.id, {
  prompt: <span class="tok-s">'Add a search index to the docs site'</span>,
  agent: <span class="tok-s">'coder'</span>,
});` })}

<h2 id="events">Events</h2>
<p>Events are available over SSE and WebSocket at <code>/api/v1/events</code>. Both transports accept the same filters:</p>
${table(
  ['Option', 'Query parameter', 'Meaning'],
  [
    ['<code>topics</code>', '<code>topics=turn,tool,approval</code>', 'Comma-separated topics, or <code>*</code> for all.'],
    ['<code>workspaceId</code>', '<code>workspaceId=&lt;id&gt;</code>', 'Limit events to one workspace.'],
    ['<code>lastEventId</code>', 'Header <code>last-event-id</code>', 'Resume an SSE stream after a reconnect.'],
  ]
)}
${codeBlock({ title: 'events.ts', lang: 'ts', code: `<span class="tok-c">// SSE (async generator)</span>
<span class="tok-k">for await</span> (<span class="tok-k">const</span> event <span class="tok-k">of</span> client.<span class="tok-f">subscribeEventsSse</span>({ topics: [<span class="tok-s">'*'</span>] })) {
  <span class="tok-f">handle</span>(event);
}

<span class="tok-c">// WebSocket (callback)</span>
<span class="tok-k">const</span> ws = client.<span class="tok-f">connectEventsWs</span>(
  { workspaceId: workspace.id },
  (event) =&gt; console.<span class="tok-f">log</span>(event.topic, event.type),
);` })}

<h2 id="errors">Errors</h2>
<p>Failed requests throw <code>MatrixApiError</code>, which carries the HTTP status, a message and any structured error data returned by the API.</p>
${codeBlock({ title: 'errors.ts', lang: 'ts', code: `<span class="tok-k">import</span> { MatrixApiError } <span class="tok-k">from</span> <span class="tok-s">'@matrix/sdk'</span>;

<span class="tok-k">try</span> {
  <span class="tok-k">await</span> client.<span class="tok-f">dispatchTurn</span>(workspace.id, { prompt: <span class="tok-s">'…'</span> });
} <span class="tok-k">catch</span> (err) {
  <span class="tok-k">if</span> (err <span class="tok-k">instanceof</span> <span class="tok-f">MatrixApiError</span>) {
    console.<span class="tok-f">error</span>(err.status, err.message, err.data);
  }
}` })}
${table(
  ['Status', 'Meaning'],
  [
    ['<code>400</code>', 'Invalid request body or parameters.'],
    ['<code>401</code>', 'Missing or invalid token.'],
    ['<code>403</code>', 'Token lacks the required scope, or the workspace policy denies the action.'],
    ['<code>404</code>', 'Workspace, turn, task, swarm or approval not found.'],
    ['<code>409</code>', 'Conflict, such as a swarm in a conflicting state.'],
    ['<code>429</code>', 'Rate limited or budget exhausted.'],
  ]
)}
`,
  },
  {
    slug: 'api-reference',
    num: '13',
    group: 'Reference',
    title: 'API reference',
    navTitle: 'API reference',
    description: 'Matrix local HTTP API: base URL, authentication, scopes, endpoints, events and error format.',
    lede: 'The Matrix control plane exposes a local HTTP API under /api/v1. It is described by an OpenAPI 3.1 document and authenticated with session or scoped bearer tokens.',
    badges: ['implemented'],
    body: `
<h2 id="base-url">Base URL and discovery</h2>
${table(
  ['Item', 'Value'],
  [
    ['Base URL', '<code>http://127.0.0.1:4173</code> (loopback only)'],
    ['API prefix', '<code>/api/v1</code>'],
    ['OpenAPI document', '<code>GET /api/v1/openapi.json</code> (OpenAPI 3.1)'],
    ['Health check', '<code>GET /api/v1/health</code>'],
    ['Content type', '<code>application/json</code> for requests and responses'],
  ]
)}
${codeBlock({ title: 'terminal', lang: 'bash', code: `<span class="tok-f">curl</span> http://127.0.0.1:4173/api/v1/health
<span class="tok-f">curl</span> http://127.0.0.1:4173/api/v1/openapi.json` })}

<h2 id="authentication">Authentication</h2>
<p>Send a bearer token in the <code>Authorization</code> header. The desktop app uses a session token; integrations should use a scoped API token created with <code>matrix tokens create</code>.</p>
${codeBlock({ title: 'terminal', lang: 'bash', code: `<span class="tok-f">curl</span> http://127.0.0.1:4173/api/v1/workspaces \\
  -H <span class="tok-s">"Authorization: Bearer $MATRIX_TOKEN"</span>` })}
<p>Scoped tokens are stored as SHA-256 hashes and can be revoked at any time. A request that requires a scope the token does not hold returns <code>403</code>.</p>

<h2 id="endpoints">Endpoints</h2>
<h3 id="global">Global</h3>
${table(
  ['Method', 'Path', 'Purpose'],
  [
    ['GET', '<code>/api/v1/health</code>', 'Liveness and version information.'],
    ['GET', '<code>/api/v1/openapi.json</code>', 'OpenAPI 3.1 description of this API.'],
    ['GET', '<code>/api/v1/workspaces</code>', 'List registered workspaces.'],
    ['GET', '<code>/api/v1/hardware</code>', 'Current hardware telemetry snapshot.'],
    ['GET', '<code>/api/v1/events</code>', 'SSE event stream (also WebSocket upgrade).'],
  ]
)}
<h3 id="workspace-endpoints">Workspace-scoped</h3>
${table(
  ['Method', 'Path', 'Scope', 'Purpose'],
  [
    ['GET', '<code>/api/v1/workspaces/:id/nodes</code>', '<code>turns:read</code>', 'List conversation DAG nodes.'],
    ['POST', '<code>/api/v1/workspaces/:id/nodes</code>', '<code>turns:write</code>', 'Create a conversation node.'],
    ['POST', '<code>/api/v1/workspaces/:id/turns</code>', '<code>turns:write</code>', 'Dispatch a turn.'],
    ['POST', '<code>/api/v1/workspaces/:id/turns/:turnId/abort</code>', '<code>turns:write</code>', 'Abort a running turn.'],
    ['GET', '<code>/api/v1/workspaces/:id/tasks</code>', '<code>tasks:read</code>', 'List tasks.'],
    ['PUT', '<code>/api/v1/workspaces/:id/tasks</code>', '<code>tasks:write</code>', 'Replace the task list.'],
    ['PATCH', '<code>/api/v1/workspaces/:id/tasks/:taskId</code>', '<code>tasks:write</code>', 'Update one task.'],
    ['GET', '<code>/api/v1/workspaces/:id/swarms</code>', '<code>swarms:read</code>', 'List swarm sessions.'],
    ['POST', '<code>/api/v1/workspaces/:id/swarms</code>', '<code>swarms:write</code>', 'Spawn a swarm.'],
    ['GET', '<code>/api/v1/workspaces/:id/swarms/:swarmId</code>', '<code>swarms:read</code>', 'Get swarm status and workers.'],
    ['POST', '<code>/api/v1/workspaces/:id/swarms/:swarmId/abort</code>', '<code>swarms:write</code>', 'Abort a swarm.'],
    ['GET', '<code>/api/v1/workspaces/:id/approvals</code>', '<code>turns:read</code>', 'List pending approvals.'],
    ['POST', '<code>/api/v1/workspaces/:id/approvals/:approvalId/resolve</code>', '<code>approvals:resolve</code>', 'Approve or deny a pending operation.'],
    ['GET', '<code>/api/v1/workspaces/:id/finops</code>', '<code>finops:read</code>', 'Spend and budget summary.'],
    ['GET', '<code>/api/v1/workspaces/:id/provenance/treemap</code>', '<code>provenance:read</code>', 'Provenance aggregated by file.'],
    ['GET', '<code>/api/v1/workspaces/:id/provenance/blame</code>', '<code>provenance:read</code>', 'Line-level attribution for a file.'],
    ['GET', '<code>/api/v1/workspaces/:id/mcp/servers</code>', '<code>mcp:invoke</code>', 'List MCP servers and tools.'],
    ['POST', '<code>/api/v1/workspaces/:id/mcp/servers/:serverId/tools/:toolName</code>', '<code>mcp:invoke</code>', 'Invoke an MCP server tool.'],
    ['POST', '<code>/api/v1/workspaces/:id/mcp/matrix/:toolName</code>', '<code>mcp:invoke</code>', 'Invoke a built-in Matrix MCP tool.'],
    ['GET', '<code>/api/v1/workspaces/:id/automations</code>', '<code>automations:trigger</code>', 'List workspace automations.'],
    ['POST', '<code>/api/v1/workspaces/:id/automations/:workflowId/run</code>', '<code>automations:trigger</code>', 'Trigger an automation run.'],
  ]
)}
<h3 id="admin-endpoints">Tokens, webhooks and plugins</h3>
${table(
  ['Method', 'Path', 'Purpose'],
  [
    ['GET', '<code>/api/v1/tokens</code>', 'List API tokens (metadata only).'],
    ['POST', '<code>/api/v1/tokens</code>', 'Create a scoped token. The secret is returned once.'],
    ['DELETE', '<code>/api/v1/tokens/:id</code>', 'Revoke a token.'],
    ['GET', '<code>/api/v1/webhooks</code>', 'List webhook subscriptions.'],
    ['POST', '<code>/api/v1/webhooks</code>', 'Create a webhook subscription.'],
    ['POST', '<code>/api/v1/webhooks/:id/trigger</code>', 'Inbound webhook trigger (runs unattended, fail-closed sandbox).'],
    ['DELETE', '<code>/api/v1/webhooks/:id</code>', 'Delete a webhook subscription.'],
    ['GET', '<code>/api/v1/plugins</code>', 'List installed plugins.'],
    ['POST', '<code>/api/v1/plugins/install</code>', 'Install a plugin.'],
    ['POST', '<code>/api/v1/plugins/:id/enable</code>', 'Enable a plugin.'],
    ['POST', '<code>/api/v1/plugins/:id/disable</code>', 'Disable a plugin.'],
    ['DELETE', '<code>/api/v1/plugins/:id</code>', 'Uninstall a plugin.'],
  ]
)}

<h2 id="events">Events</h2>
<p><code>GET /api/v1/events</code> streams server-sent events. The same endpoint accepts a WebSocket upgrade. Filter with query parameters:</p>
${table(
  ['Parameter', 'Example', 'Meaning'],
  [
    ['<code>topics</code>', '<code>topics=turn,tool,approval</code>', 'Comma-separated topics, or <code>*</code> for all.'],
    ['<code>workspaceId</code>', '<code>workspaceId=ws_123</code>', 'Limit to one workspace.'],
  ]
)}
${codeBlock({ title: 'terminal', lang: 'bash', code: `<span class="tok-f">curl</span> -N http://127.0.0.1:4173/api/v1/events?topics=turn,tool \\
  -H <span class="tok-s">"Authorization: Bearer $MATRIX_TOKEN"</span>` })}
<p>Each SSE message has a <code>data:</code> line containing a JSON event. Reconnect with the <code>last-event-id</code> header to resume.</p>

<h2 id="errors">Errors</h2>
<p>Errors use standard HTTP status codes and a JSON body with a message and optional details.</p>
${codeBlock({ title: 'error response', lang: 'json', code: `<span class="tok-p">{</span>
  <span class="tok-f">"error"</span><span class="tok-p">:</span> <span class="tok-s">"forbidden"</span><span class="tok-p">,</span>
  <span class="tok-f">"message"</span><span class="tok-p">:</span> <span class="tok-s">"Token is missing required scope: turns:write"</span>
<span class="tok-p">}</span>` })}
${table(
  ['Status', 'Meaning'],
  [
    ['<code>400</code>', 'Malformed request or invalid parameters.'],
    ['<code>401</code>', 'Missing or invalid bearer token.'],
    ['<code>403</code>', 'Token lacks the required scope, or policy denies the operation.'],
    ['<code>404</code>', 'Resource not found.'],
    ['<code>409</code>', 'State conflict (for example, resolving an approval that is no longer pending).'],
    ['<code>429</code>', 'Rate limited or budget exhausted.'],
  ]
)}
${callout('note', 'The OpenAPI document at <code>/api/v1/openapi.json</code> is the source of truth for request and response schemas. Generate a typed client from it if you are not using <code>@matrix/sdk</code>.')}
`,
  },
];
