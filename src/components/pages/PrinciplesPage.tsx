import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { MODEL_PILLARS } from '../../content/portfolio';
import { serializeRoute, type SiteRoute } from '../../lib/routes';
import { SevenLayerDiagram } from '../ArchitectureMonograph';

interface PrinciplesPageProps {
  readonly onNavigate: (route: SiteRoute) => void;
}

const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const;

export function PrinciplesPage({ onNavigate }: PrinciplesPageProps) {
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
      {/* Masthead */}
      <section className="border-b border-line bg-surface">
        <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 items-stretch px-5 sm:px-8 xl:grid-cols-[1.15fr_0.85fr] xl:px-12">
          <div className="flex flex-col justify-between py-12 sm:py-16 xl:border-r xl:border-line xl:pr-12">
            <div>
              <div className="mb-3 flex items-center gap-3 font-mono text-[12px] tracking-[0.1em] text-violet">
                <span aria-hidden="true" className="inline-block h-px w-6 bg-violet" />
                <span>Independent HMOS Model</span>
              </div>
              <h1 className="display-heading max-w-[600px] text-balance text-[clamp(38px,4.2vw,60px)] leading-[1.06] font-medium tracking-[-0.032em] text-ink">
                Four foundational principles
              </h1>
              <p className="mt-5 max-w-[540px] text-[16.5px] leading-[1.68] text-ink-secondary">
                The architectural contract governing Ideolect&apos;s Independent HMOS Model—built for logic, algorithms, experiments, proofs, and complex engineering on its own weights.
              </p>
            </div>

            <div className="mt-8">
              <a
                href={serializeRoute({
                  page: 'system-detail',
                  projectId: 'hmos-model',
                })}
                onClick={(e) =>
                  handleNav(e, {
                    page: 'system-detail',
                    projectId: 'hmos-model',
                  })
                }
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[5px] border border-ink bg-ink px-5 py-2.5 text-[14px] font-medium text-canvas transition-opacity duration-200 hover:opacity-90"
              >
                <span>Inspect HMOS Model monograph</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="blueprint-grid flex min-h-[290px] items-center justify-center border-t border-line py-8 xl:border-t-0 xl:pl-10">
            <SevenLayerDiagram />
          </div>
        </div>
      </section>

      {/* Expanded 2x2 Editorial Monograph Grid */}
      <section className="border-b border-line bg-canvas">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 xl:px-12">
          <div className="grid grid-cols-1 divide-y divide-line md:grid-cols-2 md:divide-y-0">
            {MODEL_PILLARS.map((pillar, idx) => (
              <motion.article
                key={pillar.index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.58,
                  delay: idx * 0.08,
                  ease: ARCHITECTURAL_EASE,
                }}
                className={`group relative flex flex-col justify-between py-10 transition-colors duration-300 hover:bg-surface/80 md:px-8 lg:py-12 ${
                  idx % 2 === 0 ? 'md:pl-0' : 'md:border-l md:border-line md:pr-0'
                } ${idx >= 2 ? 'md:border-t md:border-line' : ''}`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[-1px] right-0 left-0 h-[1.5px] origin-left scale-x-0 bg-violet transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                />
                <div>
                  <span className="font-mono text-[12px] tabular-nums text-violet">
                    Principle {pillar.index}
                  </span>
                  <h2 className="display-heading mt-3 text-[clamp(24px,2.2vw,32px)] leading-[1.16] font-medium tracking-[-0.025em] text-ink">
                    {pillar.title}
                  </h2>
                  <p className="mt-3 text-[15.5px] leading-[1.55] font-medium text-ink-secondary">
                    {pillar.subtitle}
                  </p>
                </div>
                <p className="mt-6 max-w-[54ch] text-[15px] leading-[1.7] text-ink-muted">
                  {pillar.detail}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
