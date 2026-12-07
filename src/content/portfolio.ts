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
    accentHex: '#146350',
    accentTint: 'rgba(20, 99, 80, 0.085)',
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
    accentHex: '#9C4A1A',
    accentTint: 'rgba(156, 74, 26, 0.085)',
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
    accentHex: '#4E347A',
    accentTint: 'rgba(78, 52, 122, 0.085)',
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
    accentHex: '#174470',
    accentTint: 'rgba(23, 68, 112, 0.09)',
    plateEyebrow: '04 · Infrastructure Defense',
    plateHeadline: 'Map. Cut. Lock.',
    plateSubline: 'Maps infrastructure as an attack graph, selects the fewest choke-point fixes, verifies before shipping, and locks regressions.',
    platePoints: ['Minimum-cut choke-point fixes', 'Pre-ship fix verification', 'Admission-gated regression lock'],
    summary:
      'Maps infrastructure as an attack graph to find real paths to secrets, cluster-admin, nodes, or databases — cutting every path with verified, regression-locked fixes.',
    principleLine: 'Attack-graph minimum cut · Every finding leads with its solution',
    lead: 'Securenetes maps a company’s infrastructure as an attack graph, traces the real paths an attacker would take from the internet to secrets, cluster-admin, the node, or the database, and selects the fewest fixes that cut every path.',
    specs: [
      { label: 'Cluster & runtime', value: 'Kubernetes · OWASP K8s Top 10 & DB guards' },
      { label: 'Pipelines & packages', value: 'GitHub Actions · CI/CD · OSV (JS, PHP, Python)' },
      { label: 'Threat framework', value: 'MITRE ATT&CK offensive-to-defensive map' },
      { label: 'Control & enforcement', value: 'FastAPI control plane · Next.js UI · Admission gate' },
    ],
    sections: [
      {
        heading: 'Attack-graph minimum-cut fixes',
        body: 'Instead of burying engineering teams under flat lists of isolated misconfigurations, Securenetes models clusters and pipelines as a directed attack graph. It identifies the minimum-cut choke points that sever every reachable path from the public internet to secrets, cluster-admin privileges, host nodes, or databases — so every finding leads directly with its solution.',
      },
      {
        heading: 'Verified before shipping, locked against regression',
        body: 'Auto-fixes are verified before they ever merge or deploy. Once a hole is closed, Securenetes engages a regression lock backed by a Kubernetes admission gate so the same exposure cannot quietly return in a future manifest or pull request.',
      },
      {
        heading: 'Cluster, pipeline, and dependency coverage',
        body: 'Defense spans Kubernetes manifests aligned to the OWASP Kubernetes Top 10 (including database exposure), CI/CD build pipelines aligned to OWASP CI/CD Security Risks, dependency scanning across JavaScript, PHP, and Python via the OSV database, and MITRE ATT&CK mappings connecting real-world offensive tooling to the exact controls that stop them.',
      },
      {
        heading: 'PR-native delivery & control plane',
        body: 'A GitHub Action comments verified fixes directly on every pull request so remediation happens inside normal engineering review. Behind it sits a programmable FastAPI control plane, a Next.js operational dashboard, and open lab benchmarking so coverage and limitations remain transparent as rules evolve.',
      },
    ],
    integrations: [
      {
        index: '01',
        title: 'Kubernetes & Admission Gate',
        detail: 'Protects clusters against OWASP Kubernetes Top 10 and database exposure paths, enforcing closed holes at admission.',
      },
      {
        index: '02',
        title: 'GitHub Action PR Flow',
        detail: 'Posts verified minimum-cut fixes directly on every pull request so issues are resolved before merge.',
      },
      {
        index: '03',
        title: 'CI/CD Pipeline Defense',
        detail: 'Guards build and release workflows across OWASP CI/CD Security Risks before artifacts reach production.',
      },
      {
        index: '04',
        title: 'OSV Dependency Scanning',
        detail: 'Continuously inspects JavaScript, PHP, and Python dependency graphs against the Open Source Vulnerabilities database.',
      },
      {
        index: '05',
        title: 'MITRE ATT&CK Defense Map',
        detail: 'Maps public red-team techniques and offensive tooling directly to the defensive controls that cut each path.',
      },
      {
        index: '06',
        title: 'FastAPI Control Plane & Next.js UI',
        detail: 'Provides an API-first FastAPI control plane and Next.js dashboard for attack-graph visibility and regression governance.',
      },
    ],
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
    footnote: 'Attack-graph cut · GitHub PR Action · Admission gate · Regression lock',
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
    title: 'First-principles sovereignty & transparent verification',
    description:
      'Every system is engineered from the wire, graph, and kernel upward — own weights, own reasoning, native workflow integrations, and open verification without marketing inflation.',
    scope: 'Ideolect studio standard',
  },
];
