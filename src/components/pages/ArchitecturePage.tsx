import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { ARCHITECTURAL_INVARIANTS, PROJECTS } from '../../content/portfolio';
import { serializeRoute, type SiteRoute } from '../../lib/routes';
import { ArchitectureMonograph } from '../ArchitectureMonograph';

interface ArchitecturePageProps {
  readonly onNavigate: (route: SiteRoute) => void;
}

const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const;

export function ArchitecturePage({ onNavigate }: ArchitecturePageProps) {
  const handleNav = (
    event: React.MouseEvent<HTMLAnchorElement>,
    target: SiteRoute,
  ) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(target);
  };

  return (
    <div className="bg-canvas">
      {/* Interactive Architecture Topology Spread (Promoted h1) */}
      <ArchitectureMonograph showPillars={false} headingLevel="h1" />

      {/* Three Architectural Invariants */}
      <section
        aria-labelledby="invariants-heading"
        className="border-b border-line bg-canvas py-14 sm:py-18"
      >
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 xl:px-12">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="mb-3 flex items-center gap-3 font-mono text-[12px] tracking-[0.1em] text-violet">
                <span aria-hidden="true" className="inline-block h-px w-6 bg-violet" />
                <span>Structural guarantees</span>
              </div>
              <h2
                id="invariants-heading"
                className="display-heading text-balance text-[clamp(30px,3vw,44px)] leading-[1.1] font-medium tracking-[-0.028em] text-ink"
              >
                Shared engineering invariants
              </h2>
            </div>
            <p className="max-w-[400px] text-[15px] leading-[1.6] text-ink-muted">
              Every Ideolect system adheres to the same structural standards across security instrumentation and formal reasoning.
            </p>
          </div>

          <div className="grid grid-cols-1 divide-y divide-line border-t border-line lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {ARCHITECTURAL_INVARIANTS.map((item, idx) => (
              <motion.article
                key={item.index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: ARCHITECTURAL_EASE,
                }}
                className={`flex flex-col justify-between py-8 lg:px-7 ${
                  idx === 0 ? 'lg:pl-0' : ''
                } ${idx === ARCHITECTURAL_INVARIANTS.length - 1 ? 'lg:pr-0' : ''}`}
              >
                <div>
                  <span className="font-mono text-[12px] tabular-nums text-violet">
                    {item.index}
                  </span>
                  <h3 className="display-heading mt-3 text-[22px] leading-[1.2] font-medium tracking-[-0.022em] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.66] text-ink-secondary">
                    {item.description}
                  </p>
                </div>
                <div className="mt-6 border-t border-line pt-3 font-mono text-[11.5px] text-ink-muted">
                  {item.scope}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Direct Monograph Entry Strip */}
      <section className="border-b border-line bg-surface py-12">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 xl:px-12">
          <div className="mb-5 font-mono text-[11.5px] tracking-[0.09em] text-ink-muted">
            Inspect system monographs
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {PROJECTS.map((project) => (
              <a
                key={project.id}
                href={serializeRoute({
                  page: 'system-detail',
                  projectId: project.id,
                })}
                onClick={(e) =>
                  handleNav(e, {
                    page: 'system-detail',
                    projectId: project.id,
                  })
                }
                className="group flex min-h-[92px] items-center justify-between rounded-[6px] border border-line bg-canvas px-5 py-4 transition-colors duration-200 hover:border-line-strong hover:bg-surface"
              >
                <div>
                  <span
                    style={{ color: project.accentHex }}
                    className="font-mono text-[11px] tabular-nums"
                  >
                    {project.index} · {project.discipline}
                  </span>
                  <span className="display-heading mt-1 block text-[20px] font-medium tracking-[-0.02em] text-ink">
                    {project.name}
                  </span>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
