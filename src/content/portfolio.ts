import type {
  ArchitecturalInvariant,
  ArchitectureMode,
  ModelPillar,
  ProjectEntry,
} from '../lib/atlas';

export const STUDIO_META = {
  brand: 'Ideolect',
  kicker: 'Independent systems studio',
  heroLineOne: 'Intelligence,',
  heroLineTwo: 'in formation.',
  heroDescription:
    'Four independent systems by Ideolect — spanning live security engineering, bidirectional cyber intelligence, the independent HMOS Model on its own weights, and attack-graph infrastructure defense.',
  systemsKicker: 'System index',
  systemsHeading: 'Selected systems',
  systemsNote:
    'Four independent instruments by Ideolect — each engineered around a single technical discipline and verified against real workloads.',
  visionKicker: 'Studio vision',
  visionHeading: 'Own weights, proven in the work.',
  visionParagraphs: [
    'Software, security, infrastructure defense, and formal reasoning are usually split across disconnected tools and brittle handoffs. Ideolect approaches them as one continuous discipline: PenSuite intercepts and proves live protocol behavior, Pencore exchanges cyber intelligence bidirectionally with every active trace, the HMOS Model carries formal reasoning across logic, algorithms, experiments, proofs, and complex engineering, and Securenetes maps infrastructure as an attack graph to cut every reachable path with verified, regression-locked fixes.',
    'Nothing is built as a thin wrapper or a sequential cascade of alerts. Every system by Ideolect is engineered to keep evidence legible, computation jointly learned across layers, and fixes verified before they ship — with our own weights, our own reasoning, and our own solutions.',
  ],
  visionColophon: 'Logic · Algorithms · Security · Attack Graphs · Complex engineering',
} as const;

export const PROJECTS: readonly ProjectEntry[] = [
  {
    id: 'pensuite',
    index: '01',
    name: 'PenSuite',
    discipline: 'Security software',
    formLabel: 'Intercept planes',
    motifId: 'planes',
    accentHex: '#1F6B57',
    accentTint: 'rgba(31, 107, 87, 0.075)',
    plateEyebrow: '01 · Security Software',
    plateHeadline: 'Intercept. Replay. Prove.',
    plateSubline: 'Live protocol inspection and multi-role verification built for minimal, redacted proof.',
    platePoints: ['Live traffic interception', 'Multi-role session replay', 'Minimal redacted proof'],
    summary:
      'A precision security testing workbench for live traffic interception, multi-role replay, and minimal verifiable proof.',
    principleLine: 'Live interception · Redacted proof',
    lead: 'PenSuite is built for engineers who inspect applications from the wire up — turning opaque HTTP and session behavior into reproducible, auditable evidence.',
    specs: [
      { label: 'Discipline', value: 'Live security software workbench' },
      { label: 'Topology', value: 'Structured protocol interception planes' },
      { label: 'Evidence model', value: 'Minimal reproducible, redacted proof' },
      { label: 'Coupling', value: 'Live bidirectional link with Pencore' },
    ],
    sections: [
      {
        heading: 'Live interception without noise',
        body: 'Requests, responses, and role boundaries are captured as structured planes rather than flat logs. Investigators isolate authorization seams, replay mutations across identities, and compare state transitions side by side without leaving the primary flow.',
      },
      {
        heading: 'Minimal verifiable proof',
        body: 'Every finding is reduced to the smallest reproducible exchange required to confirm impact. Sensitive credentials and session tokens are automatically redacted before artifacts leave the workspace, keeping verification clean and defensible.',
      },
      {
        heading: 'Coupled to Pencore',
        body: 'Rather than exporting static scan dumps at the end of a test, PenSuite maintains a live bidirectional channel with Pencore — supplying real runtime context and receiving focused hypotheses as the target surface responds.',
      },
    ],
  },
  {
    id: 'pencore',
    index: '02',
    name: 'Pencore',
    discipline: 'Cybersecurity intelligence',
    formLabel: 'Bidirectional loop',
    motifId: 'exchange',
    accentHex: '#A85524',
    accentTint: 'rgba(168, 85, 36, 0.08)',
    plateEyebrow: '02 · Cybersecurity Intelligence',
    plateHeadline: 'Bidirectional Cyber Model.',
    plateSubline: 'Live two-way exchange with PenSuite separating observation, reachable sink, and demonstrated impact.',
    platePoints: ['Bidirectional intelligence exchange', 'Observation vs. reachable sink', 'Demonstrated, redacted impact'],
    summary:
      'A dedicated cyber model built on bidirectional intelligence exchange — separating observation, reachable sink, and demonstrated impact.',
    principleLine: 'Bidirectional exchange · Verified impact',
    lead: 'Pencore is a specialized cybersecurity intelligence model engineered to reason alongside live security instrumentation rather than operate as a one-way static scanner.',
    specs: [
      { label: 'Discipline', value: 'Dedicated cybersecurity intelligence model' },
      { label: 'Exchange mode', value: 'Bidirectional closed dialogue with PenSuite' },
      { label: 'Certainty strata', value: 'Observation · Reachable sink · Impact' },
      { label: 'Output contract', value: 'Bounded, redacted, verifiable record' },
    ],
    sections: [
      {
        heading: 'Bidirectional intelligence exchange',
        body: 'Conventional security automation pushes payloads forward in blind sequential sweeps. Pencore exchanges context in both directions with PenSuite: live responses reshape active hypotheses immediately, and refined hypotheses guide the next targeted check.',
      },
      {
        heading: 'Strict separation of certainty',
        body: 'Pencore enforces a disciplined boundary between three distinct tiers: raw surface observation, a confirmed reachable sink, and demonstrated impact. Teams never confuse a speculative signal for verified exposure.',
      },
      {
        heading: 'Redacted, accountable outputs',
        body: 'Every conclusion traces back to bounded, redacted evidence rather than unverified summaries — giving security and engineering teams a shared record they can validate and remediate immediately.',
      },
    ],
  },
  {
    id: 'hmos-model',
    index: '03',
    name: 'HMOS Model',
    discipline: 'Multi-model agent',
    formLabel: 'Seven-layer field',
    motifId: 'lattice',
    accentHex: '#5B4382',
    accentTint: 'rgba(91, 67, 130, 0.075)',
    plateEyebrow: '03 · Independent HMOS Model',
    plateHeadline: 'Unified Seven-Layer Brain.',
    plateSubline: 'Cross-layer computation for logic, algorithms, experiments, proofs, and complex engineering.',
    platePoints: ['Jointly learned seven-layer brain', 'Verified intelligence training', 'Own weights · Own reasoning'],
    summary:
      'An independent seven-layer reasoning architecture for logic, algorithms, experiments, proofs, and complex engineering.',
    principleLine: 'Unified seven-layer brain · Own weights',
    lead: 'The Independent HMOS Model is engineered for disciplined technical thought — uniting cross-layer computation, verified training, and silicon-native execution under one sovereign architecture.',
    specs: [
      { label: 'Architecture', value: 'Unified Seven-Layer Brain (cross-coupled)' },
      { label: 'Training discipline', value: 'Correct solutions, failure analysis, counterexamples' },
      { label: 'Compute layer', value: 'Silicon-native kernels & adaptive inference' },
      { label: 'Sovereignty', value: 'Own weights · Own reasoning · Own solutions' },
    ],
    sections: [
      {
        heading: 'Unified Seven-Layer Brain',
        body: 'Jointly learned intelligence and cross-layer computation driven by bidirectional intelligence exchange, not seven sequential processing stages. Representation, formal logic, algorithmic synthesis, and verification inform one another simultaneously.',
      },
      {
        heading: 'Verified Intelligence Training',
        body: 'Training is grounded in correct solutions, structured failure analysis, counterexamples, and iterative optimization — ensuring the model learns why an argument holds or breaks rather than imitating surface fluency.',
      },
      {
        heading: 'Silicon-Native Optimization',
        body: 'Adaptive reasoning depth, optimized kernels, and accelerated inference align the reasoning loop directly with underlying compute so complex proofs and engineering workloads run with disciplined efficiency.',
      },
      {
        heading: 'Independent HMOS Model',
        body: 'Own weights · Own reasoning · Own solutions. Built from first principles for logic, algorithms, experiments, proofs, and complex engineering without reliance on opaque external wrappers.',
      },
    ],
  },
  {
    id: 'securenetes',
    index: '04',
    name: 'Securenetes',
    discipline: 'Infrastructure defense',
    formLabel: 'Attack-graph cut',
    motifId: 'graph',
    accentHex: '#1E4E79',
    accentTint: 'rgba(30, 78, 121, 0.08)',
    plateEyebrow: '04 · Infrastructure Defense',
    plateHeadline: 'Map. Cut. Lock.',
    plateSubline: 'Maps infrastructure as an attack graph, selects the fewest choke-point fixes, verifies before shipping, and locks regressions.',
    platePoints: ['Minimum-cut choke-point fixes', '41 Kubernetes · 10 CI/CD rules', 'Verified fix & regression lock'],
    summary:
      'Maps infrastructure as an attack graph to find real paths to secrets, cluster-admin, nodes, or databases — cutting every path with verified, regression-locked fixes.',
    principleLine: 'Attack-graph minimum cut · Every finding leads with its solution',
    lead: 'Securenetes maps a company’s infrastructure as an attack graph, traces the real paths an attacker would take from the internet to secrets, cluster-admin, the node, or the database, and selects the fewest fixes that cut every path.',
    specs: [
      { label: 'Kubernetes rules', value: '41 rules · all 10 OWASP K8s Top 10 risks' },
      { label: 'CI/CD & packages', value: '10 CI/CD rules (9/10 OWASP) · JS, PHP, Python via OSV' },
      { label: 'Threat coverage', value: 'MITRE ATT&CK map of 133 public red-team tools' },
      { label: 'Enforcement', value: 'PR fix Action · FastAPI control plane · K8s admission gate' },
    ],
    sections: [
      {
        heading: 'Attack-graph minimum-cut fixes',
        body: 'Instead of burying engineering teams under flat lists of isolated misconfigurations, Securenetes models the entire cluster and pipeline as a directed attack graph. It identifies the exact minimum-cut choke points that sever every reachable path from the public internet to secrets, cluster-admin privileges, host nodes, or databases — so every finding leads directly with its solution.',
      },
      {
        heading: 'Verified before shipping, locked against regression',
        body: 'Auto-fixes are verified before they ever merge or deploy. Once a hole is closed, Securenetes engages a regression lock paired with a Kubernetes admission gate so the same exposure cannot quietly return in a future manifest or pull request.',
      },
      {
        heading: 'Built and tested in CI across cluster, pipeline, and dependencies',
        body: 'Working code tested in CI spans 41 Kubernetes rules covering all ten OWASP Kubernetes Top 10 risks (including database exposure), 10 CI/CD pipeline rules covering 9 of the 10 OWASP CI/CD Security Risks, dependency scanning for JavaScript, PHP, and Python against the OSV database, and MITRE ATT&CK mappings linking 133 public red-team tools to the exact defenses that stop them.',
      },
      {
        heading: 'PR-native delivery with an honest benchmark',
        body: 'A GitHub Action comments the verified fix directly on every pull request, backed by a FastAPI control plane and a Next.js dashboard. Benchmarks are published candidly: on the Kubernetes Goat lab, Securenetes currently catches 7 of 13 vulnerable scenarios fully and 4 partly, while explicitly publishing what it still misses.',
      },
    ],
    capabilities: [
      {
        index: '01',
        title: '41 Kubernetes security rules',
        detail: 'Covers all 10 OWASP Kubernetes Top 10 risks, including direct database exposure paths.',
      },
      {
        index: '02',
        title: '10 CI/CD pipeline rules',
        detail: 'Covers 9 of the 10 OWASP CI/CD Security Risks directly across build and release definitions.',
      },
      {
        index: '03',
        title: 'OSV dependency scanning',
        detail: 'Scans JavaScript, PHP, and Python dependency graphs against the Open Source Vulnerabilities database.',
      },
      {
        index: '04',
        title: 'Choke-point graph, auto-fix & admission gate',
        detail: 'Computes minimum-cut fixes, verifies before shipping, locks closed holes against regression, and enforces via a Kubernetes admission gate.',
      },
      {
        index: '05',
        title: '133 red-team tools mapped to MITRE ATT&CK',
        detail: 'Links 133 public offensive tools directly to the defensive controls and rules that stop them.',
      },
      {
        index: '06',
        title: 'GitHub Action, FastAPI control plane & Next.js UI',
        detail: 'Comments verified fixes directly on every pull request alongside a full control plane and operational interface.',
      },
    ],
    benchmarkNote: {
      suite: 'Kubernetes Goat Lab Benchmark',
      caughtFull: 7,
      caughtPartial: 4,
      total: 13,
      statement:
        'Measured honestly against the Kubernetes Goat vulnerable lab: catches 7 of 13 scenarios fully and 4 partly, with every remaining gap published openly.',
    },
  },
];

export const MODEL_PILLARS: readonly ModelPillar[] = [
  {
    index: '01',
    title: 'Unified Seven-Layer Brain',
    subtitle: 'Jointly learned intelligence and cross-layer computation',
    detail:
      'Built on bidirectional intelligence exchange across all seven layers simultaneously — never a rigid cascade of seven sequential processing stages.',
  },
  {
    index: '02',
    title: 'Verified Intelligence Training',
    subtitle: 'Correct solutions, failure analysis, counterexamples and optimization',
    detail:
      'Every reasoning trajectory is sharpened against formal checks, edge-case refutations, and repeatable optimization rather than unverified consensus.',
  },
  {
    index: '03',
    title: 'Silicon-Native Optimization',
    subtitle: 'Adaptive reasoning, optimized kernels and accelerated inference',
    detail:
      'Compute scales dynamically with problem complexity through custom execution kernels and hardware-aligned inference paths.',
  },
  {
    index: '04',
    title: 'Independent HMOS Model',
    subtitle: 'Own weights · Own reasoning · Own solutions',
    detail:
      'Architected end-to-end for logic, algorithms, experiments, proofs, and complex engineering with full sovereignty over every weight and decision.',
  },
];

export const ARCHITECTURE_MODES: readonly ArchitectureMode[] = [
  {
    id: 'seven-layer',
    label: 'Unified Seven-Layer Brain',
    kicker: 'Cross-layer topology',
    heading: 'Bidirectional intelligence exchange, not seven sequential stages.',
    body: 'Instead of passing tokens down a one-way assembly line where early errors compound unchecked, all seven layers exchange constraints, counterexamples, and structural hypotheses in both directions until logic, algorithms, and proofs converge.',
    footnote: 'Jointly learned intelligence · Cross-layer computation · Convergence by verification',
  },
  {
    id: 'exchange',
    label: 'PenSuite ↔ Pencore Loop',
    kicker: 'Security coupling',
    heading: 'Live instrumentation and cyber reasoning in closed dialogue.',
    body: 'PenSuite captures real protocol planes and multi-role state transitions; Pencore analyzes reachable paths and returns surgical verification hypotheses. Observation, reachable sink, and demonstrated impact remain strictly separated.',
    footnote: 'Live interception · Bidirectional context · Minimal redacted proof',
  },
  {
    id: 'attack-graph',
    label: 'Securenetes Attack-Graph Cut',
    kicker: 'Minimum-cut defense',
    heading: 'Cut every reachable attack path with the fewest verified fixes.',
    body: 'Securenetes models infrastructure from internet entry to secrets, cluster-admin, nodes, and databases as one attack graph — computing minimum-cut choke points, verifying fixes before they ship, and locking closed holes with a Kubernetes admission gate.',
    footnote: '41 K8s rules · 10 CI/CD rules · Verified auto-fix · Regression lock',
  },
];

export const ARCHITECTURAL_INVARIANTS: readonly ArchitecturalInvariant[] = [
  {
    index: '01',
    title: 'Bidirectional over sequential',
    description:
      'Whether coupling PenSuite with Pencore or coordinating all seven layers of the HMOS Model, feedback flows in both directions so early assumptions are corrected before errors compound.',
    scope: 'HMOS Model · PenSuite ↔ Pencore',
  },
  {
    index: '02',
    title: 'Verified fixes & separated evidence',
    description:
      'PenSuite and Pencore separate observation, reachable sink, and demonstrated impact; Securenetes verifies every minimum-cut fix before it ships and locks regressions at admission.',
    scope: 'PenSuite · Pencore · Securenetes',
  },
  {
    index: '03',
    title: 'First-principles sovereignty & honest benchmarks',
    description:
      'Every system is engineered from the wire, graph, and kernel upward — own weights, own reasoning, CI-tested controls, and candid benchmarks publishing both coverage and gaps.',
    scope: 'Ideolect studio standard',
  },
];
