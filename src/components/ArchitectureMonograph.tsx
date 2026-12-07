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

type PlaneFocus = 'intercept' | 'replay' | 'proof';

const PLANE_META: Record<
  PlaneFocus,
  { readonly label: string; readonly detail: string; readonly color: string }
> = {
  intercept: {
    label: '01 · Live protocol interception',
    detail:
      'Captures structured HTTP/TLS requests, headers, and session state directly from the wire without flat log noise.',
    color: '#047857',
  },
  replay: {
    label: '02 · Multi-role session replay',
    detail:
      'Replays targeted mutations across distinct identities side by side to isolate real authorization boundaries.',
    color: '#0F1110',
  },
  proof: {
    label: '03 · Minimal redacted proof',
    detail:
      'Reduces every confirmed finding to the smallest reproducible exchange with credentials automatically redacted.',
    color: '#047857',
  },
};

export function InterceptPlanesDiagram() {
  const [focus, setFocus] = useState<PlaneFocus>('intercept');
  const activeMeta = PLANE_META[focus];

  const planes: readonly {
    readonly id: PlaneFocus;
    readonly x: number;
    readonly label: string;
    readonly sub: string;
  }[] = [
    { id: 'intercept', x: 24, label: 'INTERCEPT', sub: 'Wire trace' },
    { id: 'replay', x: 138, label: 'REPLAY', sub: 'Role diff' },
    { id: 'proof', x: 252, label: 'PROOF', sub: 'Redacted' },
  ];

  return (
    <div className="flex w-full max-w-[420px] flex-col items-center">
      <svg
        viewBox="0 0 360 284"
        role="img"
        aria-label="Interactive architectural diagram of PenSuite protocol interception planes from live wire capture through multi-role replay to minimal redacted proof"
        className="h-auto w-full max-w-[360px]"
      >
        <line x1="18" y1="142" x2="342" y2="142" stroke="#E3E0D8" strokeWidth="1" />

        {/* Animated wire signal flowing through all three planes */}
        <path
          d="M 108 142 L 138 142 M 222 142 L 252 142"
          fill="none"
          stroke="#047857"
          strokeOpacity="0.45"
          strokeWidth="1.4"
        />
        <motion.path
          d="M 108 142 L 138 142 M 222 142 L 252 142"
          fill="none"
          stroke="#047857"
          strokeWidth="2.1"
          strokeDasharray="10 26"
          animate={{ strokeDashoffset: [36, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
        />

        {/* Three structured PenSuite planes */}
        {planes.map((plane, idx) => {
          const isSelected = focus === plane.id;
          return (
            <g
              key={plane.id}
              onMouseEnter={() => setFocus(plane.id)}
              onClick={() => setFocus(plane.id)}
              className="cursor-pointer"
            >
              <rect
                x={plane.x}
                y="84"
                width="84"
                height="116"
                rx="4"
                fill={isSelected ? '#ECFDF5' : '#FFFFFF'}
                stroke={isSelected ? '#047857' : '#C5C0B6'}
                strokeWidth={isSelected ? 1.75 : 1.1}
              />
              <line
                x1={plane.x + 12}
                y1="108"
                x2={plane.x + 72}
                y2="108"
                stroke="#047857"
                strokeOpacity={isSelected ? 0.65 : 0.28}
                strokeWidth="1.2"
              />
              <line
                x1={plane.x + 12}
                y1="124"
                x2={plane.x + (idx === 2 ? 56 : 66)}
                y2="124"
                stroke="#047857"
                strokeOpacity={isSelected ? 0.45 : 0.2}
                strokeWidth="1.2"
              />
              <line
                x1={plane.x + 12}
                y1="140"
                x2={plane.x + 72}
                y2="140"
                stroke="#047857"
                strokeOpacity={isSelected ? 0.65 : 0.28}
                strokeWidth="1.2"
              />
              <circle
                cx={plane.x + 42}
                cy="158"
                r={isSelected ? 4 : 3}
                fill={isSelected ? '#047857' : '#FFFFFF'}
                stroke="#047857"
                strokeWidth="1.4"
              />
              <text
                x={plane.x + 42}
                y="181"
                textAnchor="middle"
                fill={isSelected ? '#047857' : '#0F1110'}
                fontSize="9.5"
                fontFamily="'JetBrains Mono Variable', ui-monospace, monospace"
                letterSpacing="0.06em"
              >
                {plane.label}
              </text>
              <text
                x={plane.x + 42}
                y="218"
                textAnchor="middle"
                fill="#5F6360"
                fontSize="9"
                fontFamily="'JetBrains Mono Variable', ui-monospace, monospace"
              >
                {plane.sub}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Interactive Plane Inspector */}
      <div className="mt-2 w-full border-t border-line bg-surface/90 pt-3">
        <div className="grid grid-cols-3 gap-1">
          {(
            [
              ['intercept', '01 Intercept'],
              ['replay', '02 Replay'],
              ['proof', '03 Proof'],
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
                    ? 'bg-jade font-medium text-canvas'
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
    chokeY: 98,
    label: 'Secrets',
    fix: 'Minimum-cut heal · Least-privilege RBAC & secret mount lock',
  },
  {
    id: 'cluster-admin',
    y: 118,
    chokeY: 98,
    label: 'Cluster-Admin',
    fix: 'Minimum-cut heal · Token projection & ClusterRoleBinding cut',
  },
  {
    id: 'host-node',
    y: 178,
    chokeY: 202,
    label: 'Host Node',
    fix: 'Minimum-cut heal · Non-root securityContext & hostPath admission lock',
  },
  {
    id: 'database',
    y: 238,
    chokeY: 202,
    label: 'Database',
    fix: 'Minimum-cut heal · Egress NetworkPolicy & database exposure guard',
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
        viewBox="0 0 380 290"
        role="img"
        aria-label="Interactive architectural diagram of Securenetes mapping unbounded attack paths from the internet through a continuous self-healing minimum-cut admission lock"
        className="h-auto w-full max-w-[390px]"
      >
        <line x1="20" y1="150" x2="360" y2="150" stroke="#E3E0D8" strokeWidth="1" />

        {/* Unbounded ambient attack-graph harmonics representing infinite emerging paths */}
        <g fill="none" stroke={activeStroke}>
          <path
            d="M 82 138 C 110 112, 128 62, 166 56"
            strokeOpacity="0.16"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
          <path
            d="M 82 162 C 110 188, 128 238, 166 244"
            strokeOpacity="0.16"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
          <path
            d="M 82 145 C 122 136, 134 114, 166 98"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          <path
            d="M 82 155 C 122 164, 134 186, 166 202"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          <path
            d="M 82 150 C 122 150, 136 150, 166 150"
            strokeOpacity="0.24"
            strokeWidth="1.05"
          />
        </g>

        {/* Primary converging ingress flows into the minimum-cut healing plane */}
        <path
          d="M 82 150 C 118 150, 126 98, 166 98"
          fill="none"
          stroke={activeStroke}
          strokeOpacity="0.4"
          strokeWidth="1.35"
        />
        <path
          d="M 82 150 C 118 150, 126 202, 166 202"
          fill="none"
          stroke={activeStroke}
          strokeOpacity="0.4"
          strokeWidth="1.35"
        />
        <motion.path
          d="M 82 150 C 118 150, 126 98, 166 98"
          fill="none"
          stroke={activeStroke}
          strokeWidth="1.9"
          strokeDasharray="16 110"
          animate={{ strokeDashoffset: [126, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'linear' }}
        />
        <motion.path
          d="M 82 150 C 118 150, 126 150, 166 150"
          fill="none"
          stroke={activeStroke}
          strokeWidth="1.5"
          strokeDasharray="12 88"
          animate={{ strokeDashoffset: [100, 0] }}
          transition={{ duration: 2.2, delay: 0.3, repeat: Infinity, ease: 'linear' }}
        />
        <motion.path
          d="M 82 150 C 118 150, 126 202, 166 202"
          fill="none"
          stroke={activeStroke}
          strokeWidth="1.9"
          strokeDasharray="16 110"
          animate={{ strokeDashoffset: [126, 0] }}
          transition={{ duration: 2.6, delay: 0.65, repeat: Infinity, ease: 'linear' }}
        />

        {/* Downstream graph edges toward representative critical asset classes */}
        {ATTACK_TARGETS.map((target, idx) => {
          const d = `M 190 ${target.chokeY} C 216 ${target.chokeY}, 224 ${target.y}, 256 ${target.y}`;
          const isSelected = target.id === selectedTarget;
          return (
            <g key={target.id}>
              <path
                d={d}
                fill="none"
                stroke={cutLocked ? (isSelected ? '#144EB8' : '#C5C0B6') : '#C84316'}
                strokeOpacity={cutLocked ? (isSelected ? 0.58 : 0.72) : 0.52}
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
                    delay: idx * 0.22,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                />
              )}
            </g>
          );
        })}

        {/* Subtle continuation fan edges signaling unbounded asset graph beyond sample nodes */}
        <path
          d="M 190 98 C 216 98, 228 38, 256 36"
          fill="none"
          stroke={cutLocked ? '#C5C0B6' : '#C84316'}
          strokeOpacity={cutLocked ? 0.45 : 0.34}
          strokeWidth="1"
          strokeDasharray="2 4"
        />
        <path
          d="M 190 202 C 216 202, 228 262, 256 264"
          fill="none"
          stroke={cutLocked ? '#C5C0B6' : '#C84316'}
          strokeOpacity={cutLocked ? 0.45 : 0.34}
          strokeWidth="1"
          strokeDasharray="2 4"
        />

        {/* Vertical Continuous Self-Healing Minimum-Cut Plane */}
        <line
          x1="178"
          y1="30"
          x2="178"
          y2="270"
          stroke={cutLocked ? '#144EB8' : '#E3E0D8'}
          strokeWidth={cutLocked ? 1.65 : 1}
          strokeDasharray="5 4"
          className="transition-all duration-300"
        />

        {/* Continuous Self-Healing Feedback Loop on the Cut Plane */}
        {cutLocked && (
          <g>
            <path
              d="M 178 68 C 204 68, 204 232, 178 232 C 152 232, 152 68, 178 68 Z"
              fill="none"
              stroke="#144EB8"
              strokeOpacity="0.16"
              strokeWidth="1.2"
            />
            <motion.path
              d="M 178 68 C 204 68, 204 232, 178 232 C 152 232, 152 68, 178 68 Z"
              fill="none"
              stroke="#144EB8"
              strokeOpacity="0.78"
              strokeWidth="1.7"
              strokeDasharray="28 310"
              animate={{ strokeDashoffset: [338, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'linear' }}
            />
          </g>
        )}

        <text
          x="190"
          y="20"
          textAnchor="middle"
          fill={cutLocked ? '#144EB8' : '#C84316'}
          fontSize="9.5"
          fontFamily="'JetBrains Mono Variable', ui-monospace, monospace"
          letterSpacing="0.06em"
        >
          {cutLocked
            ? '∞ paths → 0 · Self-healing cut active'
            : '∞ unbounded paths · Drift unhealed'}
        </text>

        {/* Internet / Cluster Ingress Entry Node */}
        <rect
          x="16"
          y="124"
          width="66"
          height="52"
          rx="4"
          fill="#FFFFFF"
          stroke="#0F1110"
          strokeWidth="1.25"
        />
        <text
          x="49"
          y="147"
          textAnchor="middle"
          fill="#0F1110"
          fontSize="9.5"
          fontFamily="'JetBrains Mono Variable', ui-monospace, monospace"
        >
          Internet
        </text>
        <text
          x="49"
          y="162"
          textAnchor="middle"
          fill={activeStroke}
          fontSize="9.5"
          fontWeight="600"
          fontFamily="'JetBrains Mono Variable', ui-monospace, monospace"
        >
          ∞ paths
        </text>

        {/* Self-Healing Minimum-Cut Nodes */}
        {[98, 150, 202].map((cy, idx) => (
          <g key={cy}>
            <rect
              x="166"
              y={cy - (idx === 1 ? 10 : 12)}
              width="24"
              height={idx === 1 ? 20 : 24}
              rx="3"
              fill={cutLocked ? '#FFFFFF' : '#FFF4F0'}
              stroke={cutLocked ? '#144EB8' : '#C84316'}
              strokeWidth={idx === 1 ? 1.35 : 1.5}
            />
            {cutLocked ? (
              idx === 1 ? (
                <text
                  x="178"
                  y={cy + 3.5}
                  textAnchor="middle"
                  fill="#144EB8"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="'JetBrains Mono Variable', ui-monospace, monospace"
                >
                  ∞
                </text>
              ) : (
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
              )
            ) : (
              <circle cx="178" cy={cy} r="3" fill="#C84316" />
            )}
          </g>
        ))}

        {/* Interactive Representative Asset Class Nodes */}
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

        <text
          x="309"
          y="278"
          textAnchor="middle"
          fill="#5F6360"
          fontSize="8"
          fontFamily="'JetBrains Mono Variable', ui-monospace, monospace"
          letterSpacing="0.02em"
        >
          + all cluster workloads
        </text>
      </svg>

      {/* Interactive Self-Healing Cut / Unhealed Simulation Control */}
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
            <span>Self-heal &amp; lock (∞ → 0)</span>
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
            <span>Unhealed graph (∞)</span>
          </button>
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-2 px-1 font-mono text-[11px]">
          <span style={{ color: activeStroke }} className="font-medium">
            {activeTarget.label}
          </span>
          <span className="text-ink-muted">
            {cutLocked ? '0 reachable · Auto-healed' : '∞ paths open from ingress'}
          </span>
        </div>
        <p className="mt-1 px-1 text-[12.5px] leading-[1.5] text-ink-secondary">
          {cutLocked
            ? `${activeTarget.fix} — continuously self-healed, verified before shipping, and locked at admission.`
            : 'Unbounded attack paths continuously form as manifests and workloads drift until minimum-cut self-healing is engaged.'}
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
              ) : activeMode.id === 'intercept-planes' ? (
                <InterceptPlanesDiagram />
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
