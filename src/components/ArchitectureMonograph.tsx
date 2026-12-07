import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ShieldCheck, ShieldOff } from 'lucide-react';
import { ARCHITECTURE_MODES, MODEL_PILLARS } from '../content/portfolio';
import type { ArchitectureMode } from '../lib/atlas';

const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const;

const SEVEN_LAYERS = [
  {
    code: 'L1',
    radius: 28,
    angle: 0,
    title: 'Symbolic Kernel',
    note: 'Grounds invariants and formal premises at the nucleus.',
  },
  {
    code: 'L2',
    radius: 46,
    angle: 51,
    title: 'Structural Logic',
    note: 'Validates entailment steps across active hypotheses.',
  },
  {
    code: 'L3',
    radius: 64,
    angle: 103,
    title: 'Algorithmic State',
    note: 'Tests complexity bounds and data-structure invariants.',
  },
  {
    code: 'L4',
    radius: 82,
    angle: 154,
    title: 'Counterexample Search',
    note: 'Actively refutes brittle assumptions back into inner layers.',
  },
  {
    code: 'L5',
    radius: 100,
    angle: 206,
    title: 'Proof Verification',
    note: 'Checks deductive completeness before releasing an output.',
  },
  {
    code: 'L6',
    radius: 118,
    angle: 257,
    title: 'Adaptive Compute',
    note: 'Allocates kernel depth dynamically to problem difficulty.',
  },
  {
    code: 'L7',
    radius: 136,
    angle: 309,
    title: 'Cross-Layer Synthesis',
    note: 'Converges all seven layers simultaneously—never a one-way pipe.',
  },
] as const;

export function SevenLayerDiagram() {
  const [focusedIdx, setFocusedIdx] = useState<number>(3);
  const focused = SEVEN_LAYERS[focusedIdx] ?? SEVEN_LAYERS[3];

  return (
    <div className="flex w-full max-w-[420px] flex-col items-center">
      <svg
        viewBox="0 0 360 310"
        role="img"
        aria-label="Interactive architectural diagram of the Unified Seven-Layer Brain showing seven concentric cross-coupled layers exchanging intelligence bidirectionally"
        className="h-auto w-full max-w-[360px]"
      >
        {/* Subtle cross axes */}
        <line x1="180" y1="14" x2="180" y2="296" stroke="#E3E0D8" strokeWidth="1" />
        <line x1="34" y1="155" x2="326" y2="155" stroke="#E3E0D8" strokeWidth="1" />

        {/* Bidirectional cross-layer chords */}
        {SEVEN_LAYERS.map((layer, idx) => {
          const rad = (layer.angle * Math.PI) / 180;
          const x = 180 + Math.cos(rad) * layer.radius;
          const y = 155 + Math.sin(rad) * layer.radius;
          const isFocused = idx === focusedIdx;
          return (
            <motion.line
              key={`chord-${layer.code}`}
              x1="180"
              y1="155"
              x2={x}
              y2={y}
              stroke="#5B37D6"
              strokeOpacity={isFocused ? 0.88 : 0.22}
              strokeWidth={isFocused ? 1.6 : 1}
              strokeDasharray={isFocused ? undefined : '3 4'}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.7, delay: idx * 0.04, ease: ARCHITECTURAL_EASE }}
            />
          );
        })}

        {/* Seven jointly learned concentric rings */}
        {SEVEN_LAYERS.map((layer, idx) => {
          const isFocused = idx === focusedIdx;
          return (
            <circle
              key={`ring-${layer.code}`}
              cx="180"
              cy="155"
              r={layer.radius}
              fill="none"
              stroke={isFocused ? '#5B37D6' : idx === 6 || idx === 0 ? '#5B37D6' : '#C5C0B6'}
              strokeOpacity={isFocused ? 0.95 : idx === 6 ? 0.48 : 0.58}
              strokeWidth={isFocused ? 1.85 : 1}
              className="transition-all duration-300"
            />
          );
        })}

        {/* Bidirectional orbital traces */}
        <motion.circle
          cx="180"
          cy="155"
          r={focused.radius}
          fill="none"
          stroke="#5B37D6"
          strokeWidth="2.1"
          strokeDasharray="24 260"
          animate={{ rotate: 360 }}
          transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '180px 155px' }}
        />
        <motion.circle
          cx="180"
          cy="155"
          r="118"
          fill="none"
          stroke="#C84316"
          strokeWidth="1.25"
          strokeDasharray="18 360"
          animate={{ rotate: -360 }}
          transition={{ duration: 19, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '180px 155px' }}
        />

        {/* Interactive layer nodes */}
        {SEVEN_LAYERS.map((layer, idx) => {
          const rad = (layer.angle * Math.PI) / 180;
          const x = 180 + Math.cos(rad) * layer.radius;
          const y = 155 + Math.sin(rad) * layer.radius;
          const isFocused = idx === focusedIdx;
          return (
            <g
              key={`node-${layer.code}`}
              onMouseEnter={() => setFocusedIdx(idx)}
              onClick={() => setFocusedIdx(idx)}
              className="cursor-pointer"
            >
              <circle cx={x} cy={y} r="14" fill="transparent" />
              <circle
                cx={x}
                cy={y}
                r={isFocused ? 5.2 : 3.4}
                fill={isFocused ? '#5B37D6' : '#FFFFFF'}
                stroke="#5B37D6"
                strokeWidth="1.5"
                className="transition-all duration-200"
              />
            </g>
          );
        })}

        {/* Central unified nucleus */}
        <circle cx="180" cy="155" r="5.5" fill="#5B37D6" />
        <circle
          cx="180"
          cy="155"
          r="13"
          fill="none"
          stroke="#5B37D6"
          strokeOpacity="0.34"
          strokeWidth="1"
        />
      </svg>

      {/* Interactive Layer Selector Bar & Live Readout */}
      <div className="mt-2 w-full border-t border-line bg-surface/90 pt-3">
        <div
          role="tablist"
          aria-label="Inspect individual HMOS layer"
          className="grid grid-cols-7 gap-0.5"
        >
          {SEVEN_LAYERS.map((layer, idx) => {
            const isSelected = idx === focusedIdx;
            return (
              <button
                key={layer.code}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setFocusedIdx(idx)}
                className={`min-h-[44px] cursor-pointer rounded-[3px] font-mono text-[11px] tabular-nums transition-colors duration-150 ${
                  isSelected
                    ? 'bg-violet font-medium text-canvas'
                    : 'text-ink-muted hover:bg-mist hover:text-ink'
                }`}
              >
                {layer.code}
              </button>
            );
          })}
        </div>
        <div className="mt-2.5 flex items-baseline justify-between gap-3 px-1">
          <span className="font-mono text-[11px] font-medium text-violet">
            {focused.code} · {focused.title}
          </span>
        </div>
        <p className="mt-1 px-1 text-[12.5px] leading-[1.5] text-ink-secondary">
          {focused.note}
        </p>
      </div>
    </div>
  );
}

type ExchangeFocus = 'both' | 'trace' | 'hypothesis';

const EXCHANGE_META: Record<
  ExchangeFocus,
  { readonly label: string; readonly detail: string; readonly color: string }
> = {
  both: {
    label: 'Closed bidirectional loop',
    detail:
      'PenSuite and Pencore exchange live state and surgical hypotheses continuously while keeping observation, sink, and impact separate.',
    color: '#0F1110',
  },
  trace: {
    label: 'PenSuite → Pencore · Live trace & state',
    detail:
      'Exact HTTP/TLS sessions, multi-role state diffs, and observed boundaries stream directly into Pencore.',
    color: '#047857',
  },
  hypothesis: {
    label: 'Pencore → PenSuite · Targeted hypothesis',
    detail:
      'Pencore returns minimal, bounded verification checks so PenSuite proves real reachability without noisy fuzzing.',
    color: '#C84316',
  },
};

export function SecurityExchangeDiagram() {
  const [focus, setFocus] = useState<ExchangeFocus>('both');
  const activeMeta = EXCHANGE_META[focus];
  const traceActive = focus === 'both' || focus === 'trace';
  const hypActive = focus === 'both' || focus === 'hypothesis';

  return (
    <div className="flex w-full max-w-[420px] flex-col items-center">
      <svg
        viewBox="0 0 360 284"
        role="img"
        aria-label="Interactive architectural diagram of bidirectional intelligence exchange between PenSuite and Pencore"
        className="h-auto w-full max-w-[360px]"
      >
        <line x1="28" y1="142" x2="332" y2="142" stroke="#E3E0D8" strokeWidth="1" />

        {/* Left architectural plane: PenSuite */}
        <g
          onMouseEnter={() => setFocus('trace')}
          onClick={() => setFocus((prev) => (prev === 'trace' ? 'both' : 'trace'))}
          className="cursor-pointer"
        >
          <rect
            x="30"
            y="90"
            width="96"
            height="104"
            rx="4"
            fill="#FFFFFF"
            stroke="#047857"
            strokeWidth={traceActive ? 1.6 : 1}
            strokeOpacity={traceActive ? 1 : 0.4}
          />
          <line x1="45" y1="120" x2="111" y2="120" stroke="#047857" strokeOpacity="0.35" strokeWidth="1" />
          <line x1="45" y1="136" x2="103" y2="136" stroke="#047857" strokeOpacity="0.25" strokeWidth="1" />
          <line x1="45" y1="152" x2="111" y2="152" stroke="#047857" strokeOpacity="0.35" strokeWidth="1" />
          <text
            x="78"
            y="176"
            textAnchor="middle"
            fill="#047857"
            fontSize="10"
            fontFamily="'JetBrains Mono Variable', ui-monospace, monospace"
            letterSpacing="0.06em"
          >
            PENSUITE
          </text>
        </g>

        {/* Right architectural knot: Pencore */}
        <g
          onMouseEnter={() => setFocus('hypothesis')}
          onClick={() =>
            setFocus((prev) => (prev === 'hypothesis' ? 'both' : 'hypothesis'))
          }
          className="cursor-pointer"
        >
          <rect
            x="234"
            y="90"
            width="96"
            height="104"
            rx="4"
            fill="#FFFFFF"
            stroke="#C84316"
            strokeWidth={hypActive ? 1.6 : 1}
            strokeOpacity={hypActive ? 1 : 0.4}
          />
          <circle cx="282" cy="132" r="20" fill="none" stroke="#C84316" strokeOpacity="0.45" strokeWidth="1.2" />
          <circle cx="282" cy="132" r="10" fill="none" stroke="#C84316" strokeWidth="1.2" />
          <text
            x="282"
            y="176"
            textAnchor="middle"
            fill="#C84316"
            fontSize="10"
            fontFamily="'JetBrains Mono Variable', ui-monospace, monospace"
            letterSpacing="0.06em"
          >
            PENCORE
          </text>
        </g>

        {/* Upper arc: PenSuite -> Pencore */}
        <path
          d="M 126 116 C 158 70, 202 70, 232 114"
          fill="none"
          stroke="#047857"
          strokeOpacity={traceActive ? 0.48 : 0.16}
          strokeWidth={traceActive ? 1.4 : 1}
        />
        <path
          d="M 225 110 L 233 115 L 231 106"
          fill="none"
          stroke="#047857"
          strokeOpacity={traceActive ? 1 : 0.25}
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {traceActive && (
          <motion.path
            d="M 126 116 C 158 70, 202 70, 232 114"
            fill="none"
            stroke="#047857"
            strokeWidth="2.1"
            strokeDasharray="18 140"
            animate={{ strokeDashoffset: [158, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
          />
        )}

        {/* Lower arc: Pencore -> PenSuite */}
        <path
          d="M 234 168 C 202 214, 158 214, 128 170"
          fill="none"
          stroke="#C84316"
          strokeOpacity={hypActive ? 0.48 : 0.16}
          strokeWidth={hypActive ? 1.4 : 1}
        />
        <path
          d="M 135 174 L 127 169 L 129 178"
          fill="none"
          stroke="#C84316"
          strokeOpacity={hypActive ? 1 : 0.25}
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {hypActive && (
          <motion.path
            d="M 234 168 C 202 214, 158 214, 128 170"
            fill="none"
            stroke="#C84316"
            strokeWidth="2.1"
            strokeDasharray="18 140"
            animate={{ strokeDashoffset: [158, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
          />
        )}

        {/* Center verification node */}
        <circle cx="180" cy="142" r="5" fill="#0F1110" />
        <text
          x="180"
          y="60"
          textAnchor="middle"
          fill="#047857"
          fillOpacity={traceActive ? 1 : 0.45}
          fontSize="9.5"
          fontFamily="'JetBrains Mono Variable', ui-monospace, monospace"
          letterSpacing="0.05em"
        >
          Live trace &amp; state
        </text>
        <text
          x="180"
          y="228"
          textAnchor="middle"
          fill="#C84316"
          fillOpacity={hypActive ? 1 : 0.45}
          fontSize="9.5"
          fontFamily="'JetBrains Mono Variable', ui-monospace, monospace"
          letterSpacing="0.05em"
        >
          Targeted hypothesis
        </text>
      </svg>

      {/* Interactive Loop Inspector */}
      <div className="mt-2 w-full border-t border-line bg-surface/90 pt-3">
        <div className="grid grid-cols-3 gap-1">
          {(
            [
              ['both', 'Full loop'],
              ['trace', 'Trace →'],
              ['hypothesis', '← Verify'],
            ] as const
          ).map(([key, label]) => {
            const isSelected = focus === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setFocus(key)}
                className={`min-h-[44px] cursor-pointer rounded-[3px] font-mono text-[11px] transition-colors duration-150 ${
                  isSelected
                    ? 'bg-ink font-medium text-canvas'
                    : 'text-ink-muted hover:bg-mist hover:text-ink'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
        <div
          style={{ color: activeMeta.color }}
          className="mt-2.5 px-1 font-mono text-[11px] font-medium"
        >
          {activeMeta.label}
        </div>
        <p className="mt-1 px-1 text-[12.5px] leading-[1.5] text-ink-secondary">
          {activeMeta.detail}
        </p>
      </div>
    </div>
  );
}

const ATTACK_TARGETS = [
  {
    id: 'secrets',
    y: 58,
    chokeY: 96,
    label: 'Secrets',
    fix: 'Choke 01 · Least-privilege RBAC & secret mount lock',
  },
  {
    id: 'cluster-admin',
    y: 118,
    chokeY: 96,
    label: 'Cluster-Admin',
    fix: 'Choke 01 · Token projection & ClusterRoleBinding cut',
  },
  {
    id: 'host-node',
    y: 178,
    chokeY: 204,
    label: 'Host Node',
    fix: 'Choke 02 · Non-root securityContext & hostPath admission lock',
  },
  {
    id: 'database',
    y: 238,
    chokeY: 204,
    label: 'Database',
    fix: 'Choke 02 · Egress NetworkPolicy & database exposure guard',
  },
] as const;

export function AttackGraphCutDiagram() {
  const [cutLocked, setCutLocked] = useState<boolean>(true);
  const [selectedTarget, setSelectedTarget] = useState<string>('secrets');

  const activeTarget =
    ATTACK_TARGETS.find((t) => t.id === selectedTarget) ?? ATTACK_TARGETS[0];

  const activeStroke = cutLocked ? '#144EB8' : '#C84316';

  return (
    <div className="flex w-full max-w-[430px] flex-col items-center">
      <svg
        viewBox="0 0 380 286"
        role="img"
        aria-label="Interactive architectural diagram of Securenetes mapping attack paths from the internet through minimum-cut choke points locked against regression"
        className="h-auto w-full max-w-[390px]"
      >
        <line x1="20" y1="150" x2="360" y2="150" stroke="#E3E0D8" strokeWidth="1" />

        {/* Attack paths from Internet entry to two choke points */}
        <path
          d="M 82 150 C 118 150, 126 96, 166 96"
          fill="none"
          stroke={activeStroke}
          strokeOpacity="0.38"
          strokeWidth="1.35"
        />
        <path
          d="M 82 150 C 118 150, 126 204, 166 204"
          fill="none"
          stroke={activeStroke}
          strokeOpacity="0.38"
          strokeWidth="1.35"
        />
        <motion.path
          d="M 82 150 C 118 150, 126 96, 166 96"
          fill="none"
          stroke={activeStroke}
          strokeWidth="1.9"
          strokeDasharray="16 110"
          animate={{ strokeDashoffset: [126, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'linear' }}
        />
        <motion.path
          d="M 82 150 C 118 150, 126 204, 166 204"
          fill="none"
          stroke={activeStroke}
          strokeWidth="1.9"
          strokeDasharray="16 110"
          animate={{ strokeDashoffset: [126, 0] }}
          transition={{ duration: 2.6, delay: 0.65, repeat: Infinity, ease: 'linear' }}
        />

        {/* Downstream paths to the 4 crown-jewel targets */}
        {ATTACK_TARGETS.map((target, idx) => {
          const d = `M 188 ${target.chokeY} C 216 ${target.chokeY}, 224 ${target.y}, 256 ${target.y}`;
          const isSelected = target.id === selectedTarget;
          return (
            <g key={target.id}>
              <path
                d={d}
                fill="none"
                stroke={cutLocked ? (isSelected ? '#144EB8' : '#C5C0B6') : '#C84316'}
                strokeOpacity={cutLocked ? (isSelected ? 0.58 : 0.78) : 0.52}
                strokeWidth={cutLocked ? 1.15 : 1.45}
                strokeDasharray={cutLocked ? '3 4' : undefined}
              />
              {!cutLocked && (
                <motion.path
                  d={d}
                  fill="none"
                  stroke="#C84316"
                  strokeWidth="2"
                  strokeDasharray="14 96"
                  animate={{ strokeDashoffset: [110, 0] }}
                  transition={{
                    duration: 2.1,
                    delay: idx * 0.25,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                />
              )}
            </g>
          );
        })}

        {/* Vertical Minimum-Cut Regression Lock Plane */}
        <line
          x1="186"
          y1="30"
          x2="186"
          y2="266"
          stroke={cutLocked ? '#144EB8' : '#E3E0D8'}
          strokeWidth={cutLocked ? 1.65 : 1}
          strokeDasharray="5 4"
          className="transition-all duration-300"
        />
        <text
          x="186"
          y="20"
          textAnchor="middle"
          fill={cutLocked ? '#144EB8' : '#C84316'}
          fontSize="9.5"
          fontFamily="'JetBrains Mono Variable', ui-monospace, monospace"
          letterSpacing="0.06em"
        >
          {cutLocked ? 'Minimum-cut choke lock (active)' : '4 unmitigated attack paths'}
        </text>

        {/* Internet Entry Node */}
        <rect
          x="16"
          y="126"
          width="66"
          height="48"
          rx="4"
          fill="#FFFFFF"
          stroke="#0F1110"
          strokeWidth="1.25"
        />
        <text
          x="49"
          y="154"
          textAnchor="middle"
          fill="#0F1110"
          fontSize="9.5"
          fontFamily="'JetBrains Mono Variable', ui-monospace, monospace"
        >
          Internet
        </text>

        {/* Two Verified Choke-Point Nodes */}
        {[96, 204].map((cy) => (
          <g key={cy}>
            <rect
              x="166"
              y={cy - 12}
              width="24"
              height="24"
              rx="3"
              fill={cutLocked ? '#FFFFFF' : '#FFF4F0'}
              stroke={cutLocked ? '#144EB8' : '#C84316'}
              strokeWidth="1.5"
            />
            {cutLocked ? (
              <>
                <line
                  x1="173"
                  y1={cy - 5}
                  x2="183"
                  y2={cy + 5}
                  stroke="#144EB8"
                  strokeWidth="1.5"
                />
                <line
                  x1="183"
                  y1={cy - 5}
                  x2="173"
                  y2={cy + 5}
                  stroke="#144EB8"
                  strokeWidth="1.5"
                />
              </>
            ) : (
              <circle cx="178" cy={cy} r="3.2" fill="#C84316" />
            )}
          </g>
        ))}

        {/* Interactive Target Nodes */}
        {ATTACK_TARGETS.map((target) => {
          const isSelected = target.id === selectedTarget;
          return (
            <g
              key={target.id}
              onMouseEnter={() => setSelectedTarget(target.id)}
              onClick={() => setSelectedTarget(target.id)}
              className="cursor-pointer"
            >
              <rect
                x="256"
                y={target.y - 16}
                width="106"
                height="32"
                rx="4"
                fill={
                  isSelected
                    ? cutLocked
                      ? '#EAF2FF'
                      : '#FFF0EA'
                    : '#FFFFFF'
                }
                stroke={cutLocked ? '#144EB8' : '#C84316'}
                strokeOpacity={isSelected ? 1 : 0.55}
                strokeWidth={isSelected ? 1.65 : 1.15}
              />
              <text
                x="309"
                y={target.y + 4}
                textAnchor="middle"
                fill="#0F1110"
                fontSize="9.5"
                fontFamily="'JetBrains Mono Variable', ui-monospace, monospace"
              >
                {target.label}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Interactive Cut / Uncut Simulation Control & Choke Readout */}
      <div className="mt-2 w-full border-t border-line bg-surface/90 pt-3">
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            aria-pressed={cutLocked}
            onClick={() => setCutLocked(true)}
            className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-[4px] border px-2.5 font-mono text-[11px] transition-colors duration-150 ${
              cutLocked
                ? 'border-cobalt bg-cobalt font-medium text-canvas'
                : 'border-line bg-canvas text-ink-muted hover:border-line-strong hover:text-ink'
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Cut &amp; lock (2 fixes)</span>
          </button>
          <button
            type="button"
            aria-pressed={!cutLocked}
            onClick={() => setCutLocked(false)}
            className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-[4px] border px-2.5 font-mono text-[11px] transition-colors duration-150 ${
              !cutLocked
                ? 'border-bronze bg-bronze font-medium text-canvas'
                : 'border-line bg-canvas text-ink-muted hover:border-line-strong hover:text-ink'
            }`}
          >
            <ShieldOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Before fix (4 paths)</span>
          </button>
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-2 px-1 font-mono text-[11px]">
          <span style={{ color: activeStroke }} className="font-medium">
            {activeTarget.label}
          </span>
          <span className="text-ink-muted">
            {cutLocked ? '0 paths reachable' : 'Exposed from Internet'}
          </span>
        </div>
        <p className="mt-1 px-1 text-[12.5px] leading-[1.5] text-ink-secondary">
          {cutLocked
            ? `${activeTarget.fix} — verified before shipping and locked by admission gate.`
            : `Reachable from public ingress via chained misconfigurations until minimum-cut fixes are applied.`}
        </p>
      </div>
    </div>
  );
}

interface ArchitectureMonographProps {
  readonly showPillars?: boolean;
  readonly headingLevel?: 'h1' | 'h2';
}

export function ArchitectureMonograph({
  showPillars = true,
  headingLevel = 'h2',
}: ArchitectureMonographProps) {
  const [activeModeId, setActiveModeId] = useState<ArchitectureMode['id']>('seven-layer');
  const activeMode =
    ARCHITECTURE_MODES.find((mode) => mode.id === activeModeId) ?? ARCHITECTURE_MODES[0];

  const HeadingTag = headingLevel;

  return (
    <section
      id="architecture"
      aria-labelledby="architecture-heading"
      className="border-b border-line bg-surface"
    >
      {/* Upper Spread: Bidirectional Architecture */}
      <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 items-stretch px-5 sm:px-8 xl:grid-cols-[1.08fr_0.92fr] xl:px-12">
        <div className="flex flex-col justify-between py-14 sm:py-18 xl:border-r xl:border-line xl:py-20 xl:pr-12">
          <div>
            <div className="mb-4 flex items-center gap-3 font-mono text-[12px] tracking-[0.1em] text-violet">
              <span aria-hidden="true" className="inline-block h-px w-6 bg-violet" />
              <span>Architectural discipline</span>
            </div>

            {/* Quiet Single-Row Editorial Mode Switcher */}
            <div
              role="tablist"
              aria-label="Architectural topology perspective"
              onKeyDown={(event) => {
                if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
                  event.preventDefault();
                  const idx = ARCHITECTURE_MODES.findIndex((m) => m.id === activeMode.id);
                  const delta = event.key === 'ArrowRight' ? 1 : -1;
                  const nextIdx =
                    (idx + delta + ARCHITECTURE_MODES.length) % ARCHITECTURE_MODES.length;
                  const next = ARCHITECTURE_MODES[nextIdx];
                  if (next) setActiveModeId(next.id);
                }
              }}
              className="no-scrollbar mb-8 flex flex-nowrap items-center gap-5 overflow-x-auto border-b border-line sm:gap-7"
            >
              {ARCHITECTURE_MODES.map((mode) => {
                const isSelected = mode.id === activeMode.id;
                return (
                  <button
                    key={mode.id}
                    id={`arch-tab-${mode.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls="arch-panel-content"
                    onClick={() => setActiveModeId(mode.id)}
                    className={`relative min-h-[44px] shrink-0 cursor-pointer pb-3 text-[13px] font-medium whitespace-nowrap transition-colors duration-200 sm:text-[14px] ${
                      isSelected ? 'text-ink' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    <span>{mode.label}</span>
                    {isSelected && (
                      <motion.span
                        layoutId="architecture-tab-rule"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute right-0 bottom-0 left-0 h-[2px] bg-ink"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div
              id="arch-panel-content"
              role="tabpanel"
              aria-labelledby={`arch-tab-${activeMode.id}`}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMode.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.36, ease: ARCHITECTURAL_EASE }}
                >
                  <HeadingTag
                    id="architecture-heading"
                    className="display-heading max-w-[620px] text-balance text-[clamp(30px,3.2vw,46px)] leading-[1.12] font-medium tracking-[-0.028em] text-ink"
                  >
                    {activeMode.heading}
                  </HeadingTag>
                  <p className="mt-5 max-w-[590px] text-[16px] leading-[1.68] text-ink-secondary">
                    {activeMode.body}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-10 border-t border-line pt-4 font-mono text-[12px] text-ink-muted">
            {activeMode.footnote}
          </div>
        </div>

        {/* Right Interactive Architectural Instrument Plinth */}
        <div className="blueprint-grid relative flex min-h-[420px] items-center justify-center border-t border-line py-12 xl:border-t-0 xl:py-14 xl:pl-10">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-5 left-5 font-mono text-[11px] tracking-[0.09em] text-ink-muted xl:left-10"
          >
            {activeMode.kicker}
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 right-5 font-mono text-[15px] text-line-strong"
          >
            +
          </span>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeMode.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.36, ease: ARCHITECTURAL_EASE }}
              className="flex w-full items-center justify-center px-3 pt-7 sm:px-5"
            >
              {activeMode.id === 'seven-layer' ? (
                <SevenLayerDiagram />
              ) : activeMode.id === 'exchange' ? (
                <SecurityExchangeDiagram />
              ) : (
                <AttackGraphCutDiagram />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Lower Spread: Independent HMOS Model — Four Foundational Pillars */}
      {showPillars && (
        <div id="principles" className="border-t border-line bg-canvas">
          <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 xl:px-12">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line py-4 font-mono text-[12px]">
              <div className="flex items-center gap-3 text-violet">
                <span aria-hidden="true" className="inline-block h-px w-5 bg-violet" />
                <span>Independent HMOS Model</span>
              </div>
              <span className="text-ink-muted">Four foundational principles</span>
            </div>

            <div className="grid grid-cols-1 divide-y divide-line md:grid-cols-2 md:divide-y-0 xl:grid-cols-4 xl:divide-x">
              {MODEL_PILLARS.map((pillar, idx) => (
                <motion.article
                  key={pillar.index}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.62,
                    delay: idx * 0.09,
                    ease: ARCHITECTURAL_EASE,
                  }}
                  className={`group relative flex flex-col justify-between py-9 transition-colors duration-300 hover:bg-surface/75 md:px-6 xl:py-11 ${
                    idx === 0 ? 'md:pl-0 xl:pl-0 xl:pr-6' : ''
                  } ${idx === MODEL_PILLARS.length - 1 ? 'xl:pr-0' : ''} ${
                    idx >= 2 ? 'md:border-t md:border-line xl:border-t-0' : ''
                  } ${idx % 2 === 1 ? 'md:border-l md:border-line xl:border-l' : ''}`}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[-1px] right-0 left-0 h-[1.5px] origin-left scale-x-0 bg-violet transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                  />
                  <div>
                    <span className="font-mono text-[12px] tabular-nums text-ink-muted transition-colors duration-300 group-hover:text-violet">
                      {pillar.index}
                    </span>
                    <h3 className="display-heading mt-4 text-[20px] leading-[1.22] font-semibold tracking-[-0.02em] text-ink">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.5] font-medium text-ink-secondary">
                      {pillar.subtitle}
                    </p>
                  </div>
                  <p className="mt-5 text-[14px] leading-[1.6] text-ink-muted">
                    {pillar.detail}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
