import { icon, callout, table, badge } from '../lib/layout.mjs';

export function comparePage() {
  const body = `
<section class="section section--tight">
  <div class="container">
    <div class="section-head">
      <span class="eyebrow">Compare</span>
      <h2>Where Matrix fits in your stack.</h2>
      <p>Agentic coding tools tend to solve one slice of the problem: a chat surface, a model proxy, a cost dashboard, or a fleet of wrappers. Matrix is the harness that connects them under one local runtime.</p>
    </div>
  </div>
</section>

<section class="section section--flush-top">
  <div class="container">
    <div class="reveal">
      ${table(
        ['Capability', 'Matrix', 'IDE agent', 'Model gateway', 'Fleet wrappers'],
        [
          ['Multi-provider routing', '<span class="yes">Yes — 14 adapters</span>', '<span class="partial">Usually 1–2</span>', '<span class="yes">Yes</span>', '<span class="partial">Varies</span>'],
          ['Conversation DAG &amp; branching', '<span class="yes">Yes</span>', '<span class="no">No</span>', '<span class="no">No</span>', '<span class="partial">Limited</span>'],
          ['Parallel sub-agents', '<span class="yes">Yes, scoped</span>', '<span class="partial">Task runners</span>', '<span class="no">No</span>', '<span class="yes">Yes</span>'],
          ['Swarm coordination &amp; conflict resolution', '<span class="yes">Yes</span>', '<span class="no">No</span>', '<span class="no">No</span>', '<span class="partial">Varies</span>'],
          ['Sandboxed execution tiers', '<span class="yes">Tier 1 + Tier 2</span>', '<span class="partial">Editor-scoped</span>', '<span class="no">No</span>', '<span class="partial">Varies</span>'],
          ['Approval policies', '<span class="yes">Shell · write · network</span>', '<span class="partial">Per-action prompts</span>', '<span class="no">No</span>', '<span class="partial">Varies</span>'],
          ['Per-line provenance in git', '<span class="yes">Yes — git notes</span>', '<span class="no">No</span>', '<span class="no">No</span>', '<span class="no">No</span>'],
          ['Persistent memory graph', '<span class="yes">Yes</span>', '<span class="partial">Session rules</span>', '<span class="no">No</span>', '<span class="partial">Varies</span>'],
          ['Dead-end tracking', '<span class="yes">Yes</span>', '<span class="no">No</span>', '<span class="no">No</span>', '<span class="no">No</span>'],
          ['Budget enforcement before dispatch', '<span class="yes">Workspace · agent · turn</span>', '<span class="no">No</span>', '<span class="partial">Account limits</span>', '<span class="partial">Varies</span>'],
          ['DLP scanning &amp; secret vault', '<span class="yes">Yes</span>', '<span class="no">No</span>', '<span class="partial">Varies</span>', '<span class="no">No</span>'],
          ['Scoped API tokens', '<span class="yes">18 scopes</span>', '<span class="no">No</span>', '<span class="partial">Keys only</span>', '<span class="partial">Varies</span>'],
          ['Append-only audit log', '<span class="yes">Yes</span>', '<span class="no">No</span>', '<span class="partial">Request logs</span>', '<span class="partial">Varies</span>'],
          ['Local-first, no telemetry', '<span class="yes">Yes</span>', '<span class="partial">Varies</span>', '<span class="partial">Cloud-hosted</span>', '<span class="partial">Varies</span>'],
          ['CLI, SDK &amp; OpenAPI', '<span class="yes">All three</span>', '<span class="partial">CLI sometimes</span>', '<span class="yes">API</span>', '<span class="partial">Varies</span>'],
          ['MCP &amp; plugin ecosystem', '<span class="yes">Yes, scoped</span>', '<span class="partial">Varies</span>', '<span class="no">No</span>', '<span class="partial">Varies</span>'],
        ],
        'compare-table'
      )}
    </div>
    <p class="muted" style="font-size:13px;margin-top:12px">Comparison reflects the categories of tools commonly used alongside Matrix. Capabilities vary by product and configuration; this table describes Matrix’s own surface, not a specific vendor.</p>
  </div>
</section>

<section class="section section-divider">
  <div class="container">
    <div class="section-head">
      <span class="eyebrow">Positioning</span>
      <h2>Complementary by design.</h2>
      <p>Matrix does not ask you to abandon your editor, your gateway or your model vendor. It sits between your workflow and your providers, and makes the whole run governable.</p>
    </div>
    <div class="bento">
      <article class="card span-2">
        <div class="card__icon">${icon('code')}</div>
        <h3>With your IDE</h3>
        <p>Keep editing where you work. Matrix handles multi-agent orchestration, memory and provenance; your editor remains the place you read and refine code.</p>
      </article>
      <article class="card span-2">
        <div class="card__icon">${icon('globe')}</div>
        <h3>With a model gateway</h3>
        <p>Already routing through OpenRouter or a corporate gateway? Point a Matrix provider adapter at it. You keep the gateway and gain the harness around it.</p>
      </article>
      <article class="card span-2">
        <div class="card__icon">${icon('terminal')}</div>
        <h3>With your existing CLI agents</h3>
        <p>Matrix’s own runtime is the primary path. Where you already rely on external agent CLIs, they can be driven as tools inside a governed Matrix workspace.</p>
      </article>
    </div>
  </div>
</section>

<section class="section section-divider">
  <div class="container">
    <div class="section-head">
      <span class="eyebrow">Honest boundaries</span>
      <h2>What Matrix is not.</h2>
    </div>
    <div class="bento">
      <article class="card span-3">
        <h3>Not a hosted cloud service</h3>
        <p>Matrix runs on your machine. There is no Matrix account, no hosted workspace and no telemetry pipeline. You bring provider keys; they stay in the OS keychain.</p>
      </article>
      <article class="card span-3">
        <h3>Not a model vendor</h3>
        <p>Matrix does not train or serve foundation models. It is the harness around them — which is exactly why it can stay neutral across providers.</p>
      </article>
      <article class="card span-3">
        <h3>Not a code review replacement</h3>
        <p>Provenance and reviewer agents make review faster and more accountable, but a human still owns the merge decision. Approval gates are there to keep it that way.</p>
      </article>
      <article class="card span-3">
        <h3>Not finished</h3>
        <p>Matrix is in late-stage development. This prototype documents what exists today; interfaces may change before a stable release.</p>
      </article>
    </div>
  </div>
</section>

<section class="section section-divider">
  <div class="container">
    <div class="cta-band">
      <h2>Evaluate it against your own workflow.</h2>
      <p>Install the CLI, point it at a repository, and compare the run — not the marketing.</p>
      <div class="btn-row">
        <a class="btn btn--primary btn--lg" href="docs/installation.html">Install Matrix ${icon('arrow')}</a>
        <a class="btn btn--secondary btn--lg" href="docs/workflows.html">See workflows</a>
      </div>
    </div>
  </div>
</section>
`;
  return {
    title: 'Compare',
    description: 'How Matrix compares with IDE agents, model gateways and fleet wrappers — and where it fits alongside the tools you already use.',
    active: 'compare',
    body,
  };
}
