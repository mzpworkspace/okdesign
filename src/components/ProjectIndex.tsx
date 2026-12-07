import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, STUDIO_META } from '../content/portfolio';
import type { ProjectEntry } from '../lib/atlas';
import { ArchitecturalMotif } from './ArchitecturalMotif';

interface ProjectIndexProps {
  readonly onSelectProject: (project: ProjectEntry) => void;
  readonly showHeader?: boolean;
  readonly projects?: readonly ProjectEntry[];
}

const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const;

export function ProjectIndex({
  onSelectProject,
  showHeader = true,
  projects = PROJECTS,
}: ProjectIndexProps) {
  return (
    <section
      id="systems"
      aria-labelledby={showHeader ? 'systems-heading' : undefined}
      aria-label={showHeader ? undefined : 'Selected systems'}
      className="border-b border-line bg-canvas py-14 sm:py-18 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 xl:px-12">
        {/* Section Editorial Header */}
        {showHeader && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: ARCHITECTURAL_EASE }}
            className="mb-10 flex flex-col items-start justify-between gap-5 md:mb-12 md:flex-row md:items-end"
          >
            <div>
              <div className="mb-3 flex items-center gap-3 font-mono text-[12px] tracking-[0.1em] text-bronze">
                <span aria-hidden="true" className="inline-block h-px w-6 bg-bronze" />
                <span>{STUDIO_META.systemsKicker}</span>
              </div>
              <h2
                id="systems-heading"
                className="display-heading text-balance text-[clamp(34px,3.4vw,52px)] leading-[1.08] font-medium tracking-[-0.028em] text-ink"
              >
                {STUDIO_META.systemsHeading}
              </h2>
            </div>

            <p className="max-w-[390px] text-[15px] leading-[1.6] text-ink-muted">
              {STUDIO_META.systemsNote}
            </p>
          </motion.div>
        )}

        {/* Balanced Architectural Poster Grid (3-column triptych for 3 systems, 2-col or single when filtered) */}
        <div
          className={`grid grid-cols-1 gap-5 lg:gap-6 ${
            projects.length === 1
              ? 'max-w-[540px]'
              : projects.length === 2
                ? 'md:grid-cols-2'
                : 'md:grid-cols-2 xl:grid-cols-3'
          }`}
        >
          {projects.map((project, index) => (
            <motion.button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              initial={showHeader ? { opacity: 0, y: 20 } : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: showHeader ? 0.56 : 0.3,
                delay: showHeader ? (index % 2) * 0.07 : 0,
                ease: ARCHITECTURAL_EASE,
              }}
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.99 }}
              className="folio-plate-shadow group relative flex cursor-pointer flex-col overflow-hidden rounded-[7px] border border-line bg-surface text-left ring-1 ring-inset ring-ink/[0.025] transition-[border-color,box-shadow] duration-300 hover:border-line-strong"
            >
              {/* Signature Principal Architect top color bar */}
              <span
                aria-hidden="true"
                style={{ backgroundColor: project.accentHex }}
                className="pointer-events-none absolute top-0 right-0 left-0 z-20 h-[2.5px] opacity-85 transition-opacity duration-300 group-hover:opacity-100"
              />

              {/* Typographic Architectural Poster Header */}
              <div
                style={{
                  backgroundImage: `radial-gradient(92% 88% at 88% 22%, ${project.accentTint}, transparent 76%)`,
                }}
                className="relative isolate flex min-h-[214px] w-full flex-col justify-between overflow-hidden border-b border-line bg-plinth p-6 sm:min-h-[232px] sm:p-7"
              >
                <ArchitecturalMotif
                  motifId={project.motifId}
                  accentHex={project.accentHex}
                  variant="card"
                />

                {/* Balanced directional scrim keeping headline razor-sharp while letting vibrant vector art shine */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-plinth/90 via-plinth/54 to-transparent"
                />

                {/* Diagonal architectural registration L-ticks */}
                <span
                  aria-hidden="true"
                  style={{ borderColor: project.accentHex }}
                  className="pointer-events-none absolute top-4 left-4 z-10 h-3 w-3 border-t-[1.5px] border-l-[1.5px] opacity-90 transition-all duration-300 group-hover:h-4 group-hover:w-4 group-hover:opacity-100"
                />
                <span
                  aria-hidden="true"
                  style={{ borderColor: project.accentHex }}
                  className="pointer-events-none absolute right-4 bottom-4 z-10 h-2.5 w-2.5 border-r-[1.5px] border-b-[1.5px] opacity-55 transition-all duration-300 group-hover:h-3.5 group-hover:w-3.5 group-hover:opacity-95"
                />

                <div className="relative z-10 flex items-center justify-between gap-3 pt-1">
                  <span
                    style={{ color: project.accentHex }}
                    className="font-mono text-[11.5px] tracking-[0.07em]"
                  >
                    {project.discipline}
                  </span>
                  <span className="font-mono text-[11px] tabular-nums text-ink-muted">
                    {project.index}
                  </span>
                </div>

                <div className="relative z-10 mt-6">
                  <span className="display-heading block text-balance text-[clamp(24px,2.1vw,30px)] leading-[1.1] font-medium tracking-[-0.025em] text-ink transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5">
                    {project.plateHeadline}
                  </span>
                  <span className="mt-2.5 block font-mono text-[11px] tracking-[0.04em] text-ink-muted">
                    {project.formLabel}
                  </span>
                </div>
              </div>

              {/* Lower Editorial Details Block */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <h3 className="display-heading text-[clamp(26px,2.2vw,33px)] leading-[1.12] font-medium tracking-[-0.024em] text-ink">
                    {project.name}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.64] text-ink-secondary">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-4">
                  <span className="font-mono text-[11.5px] text-ink-muted">
                    {project.principleLine}
                  </span>
                  <span
                    style={{ color: project.accentHex }}
                    className="inline-flex shrink-0 items-center gap-1 text-[13px] font-medium transition-transform duration-200 group-hover:translate-x-0.5"
                  >
                    <span>Monograph</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
