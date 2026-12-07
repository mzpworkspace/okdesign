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
    'Three independent systems by Ideolect — spanning live security engineering, the independent HMOS Model on its own weights, and attack-graph infrastructure defense.',
  systemsKicker: 'System index',
  systemsHeading: 'Selected systems',
  systemsNote:
    'Three independent instruments by Ideolect — each engineered around a single technical discipline and verified against real workloads.',
  visionKicker: 'Studio vision',
  visionHeading: 'Own weights, proven in the work.',
  visionParagraphs: [
    'Software, security, infrastructure defense, and formal reasoning are usually split across disconnected tools and brittle handoffs. Ideolect approaches them as one continuous discipline: PenSuite intercepts and proves live protocol behavior, the HMOS Model carries formal reasoning across logic, algorithms, experiments, proofs, and complex engineering, and Securenetes maps infrastructure as an attack graph to cut every reachable path with verified, regression-locked fixes.',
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
    accentHex: '#047857',
    accentTint: 'rgba(4, 120, 87, 0.14)',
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
      { label: 'Verification', value: 'Multi-role session replay & boundary diffing' },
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
        heading: 'Deterministic multi-role replay',
        body: 'Rather than exporting static scan dumps at the end of a test, PenSuite replays targeted protocol mutations across distinct user roles and session contexts — separating surface observations from confirmed authorization boundaries.',
      },
    ],
  },
  {
    id: 'hmos-model',
    index: '02',
    name: 'HMOS Model',
    discipline: 'Multi-model agent',
    formLabel: 'Seven-layer field',
    motifId: 'lattice',
    accentHex: '#5B37D6',
    accentTint: 'rgba(91, 55, 214, 0.13)',
    plateEyebrow: '02 · Independent HMOS Model',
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
    index: '03',
    name: 'Securenetes',
    discipline: 'Infrastructure defense',
    formLabel: 'Attack-graph cut',
    motifId: 'graph',
    accentHex: '#144EB8',
    accentTint: 'rgba(20, 78, 184, 0.14)',
    plateEyebrow: '03 · Infrastructure Defense',
    plateHeadline: 'Map. Cut. Heal.',
    plateSubline: 'Maps unbounded infrastructure attack paths as a live graph, self-heals at minimum-cut choke points, and locks regressions.',
    platePoints: ['Unbounded attack-graph cut', 'Continuous verified self-healing', 'Admission-gated regression lock'],
    summary:
      'Maps infrastructure as a live attack graph across unbounded paths to secrets, cluster-admin, nodes, or databases — continuously self-healing every path with verified, regression-locked fixes.',
    principleLine: 'Unbounded attack-graph cut · Continuous verified self-healing',
    lead: 'Securenetes maps a company’s infrastructure as a live attack graph across unbounded emerging paths from the internet to secrets, cluster-admin, host nodes, or databases — continuously self-healing every path at its minimum-cut choke points.',
    specs: [
      { label: 'Cluster & runtime', value: 'Kubernetes · OWASP K8s Top 10 & DB guards' },
      { label: 'Pipelines & packages', value: 'GitHub Actions · CI/CD · OSV (JS, PHP, Python)' },
      { label: 'Threat framework', value: 'MITRE ATT&CK offensive-to-defensive map' },
      { label: 'Control & enforcement', value: 'FastAPI control plane · Next.js UI · Admission gate' },
    ],
    sections: [
      {
        heading: 'Unbounded attack-graph minimum-cut healing',
        body: 'Real infrastructure never stops at a fixed handful of static misconfigurations — new attack paths emerge continuously as manifests, roles, and workloads evolve. Securenetes models clusters and pipelines as a live directed attack graph, computing minimum-cut choke points that sever and self-heal every reachable path from the public internet to secrets, cluster-admin privileges, host nodes, or databases — so every finding leads directly with its solution.',
      },
      {
        heading: 'Continuous self-healing & regression lock',
        body: 'Auto-healing fixes are verified before they ever merge or deploy. Once a hole is healed, Securenetes engages a regression lock backed by a Kubernetes admission gate so drift or future pull requests cannot reopen the path.',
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
    id: 'intercept-planes',
    label: 'PenSuite Intercept Planes',
    kicker: 'Protocol instrumentation',
    heading: 'Structured interception planes from live wire to minimal proof.',
    body: 'PenSuite captures live HTTP and session flows as structured planes, replays targeted mutations across roles to expose authorization seams, and exports minimal redacted proof without static scan noise.',
    footnote: 'Live interception · Multi-role replay · Minimal redacted proof',
  },
  {
    id: 'attack-graph',
    label: 'Securenetes Attack-Graph Cut',
    kicker: 'Unbounded cut & healing',
    heading: 'Continuously cut and heal unbounded attack paths with minimal verified fixes.',
    body: 'Real clusters generate unbounded attack paths as manifests and workloads shift. Securenetes models infrastructure as a live attack graph — computing minimum-cut choke points, verifying self-healing fixes before they ship, and locking regressions at Kubernetes admission.',
    footnote: '∞ attack-graph cut · Continuous self-healing · Admission gate · Regression lock',
  },
];

export const ARCHITECTURAL_INVARIANTS: readonly ArchitecturalInvariant[] = [
  {
    index: '01',
    title: 'Bidirectional over sequential',
    description:
      'Across all seven cross-coupled layers of the HMOS Model, feedback, counterexamples, and structural constraints flow in both directions so early assumptions are corrected before errors compound.',
    scope: 'HMOS Model · Seven-Layer Brain',
  },
  {
    index: '02',
    title: 'Verified fixes & minimal proof',
    description:
      'PenSuite reduces live security findings to minimal, redacted multi-role proof; Securenetes verifies every minimum-cut fix before it ships and locks regressions at Kubernetes admission.',
    scope: 'PenSuite · Securenetes',
  },
  {
    index: '03',
    title: 'First-principles sovereignty & transparent verification',
    description:
      'Every system is engineered from the wire, graph, and kernel upward — own weights, own reasoning, native workflow integrations, and open verification without marketing inflation.',
    scope: 'Ideolect studio standard',
  },
];
