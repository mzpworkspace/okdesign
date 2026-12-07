import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, STUDIO_META } from '../../content/portfolio';
import { serializeRoute, type SiteRoute } from '../../lib/routes';

interface VisionPageProps {
  readonly onNavigate: (route: SiteRoute) => void;
}

const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const;

export function VisionPage({ onNavigate }: VisionPageProps) {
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
      {/* Studio Manifesto Spread */}
      <section className="travertine-wash border-b border-line bg-mist py-14 sm:py-20">
        <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 xl:px-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: ARCHITECTURAL_EASE }}
            className="flex flex-col justify-between"
          >
            <div>
              <div className="mb-4 flex items-center gap-3 font-mono text-[12px] tracking-[0.1em] text-bronze">
                <span aria-hidden="true" className="inline-block h-px w-6 bg-bronze" />
                <span>{STUDIO_META.visionKicker}</span>
              </div>
              <h1 className="display-heading max-w-[520px] text-balance text-[clamp(38px,4.2vw,62px)] leading-[1.05] font-medium tracking-[-0.032em] text-ink">
                Own weights,{' '}
                <em className="font-serif font-normal italic text-bronze">
                  proven in the work.
                </em>
              </h1>
            </div>

            <p className="mt-10 border-t border-line-strong/60 pt-4 font-mono text-[12px] leading-[1.6] text-ink-muted">
              {STUDIO_META.visionColophon}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: ARCHITECTURAL_EASE }}
            className="max-w-[64ch] space-y-6 text-[17px] leading-[1.78] text-ink-secondary"
          >
            {STUDIO_META.visionParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? 'first-letter:float-left first-letter:mt-1 first-letter:mr-3 first-letter:font-serif first-letter:text-[54px] first-letter:leading-[0.82] first-letter:font-medium first-letter:text-ink'
                    : undefined
                }
              >
                {paragraph}
              </p>
            ))}

            <blockquote className="border-y border-line-strong/70 py-6 font-serif text-[27px] leading-[1.35] italic text-ink">
              Evidence remains legible, computation stays jointly learned across layers, and execution sits close to the silicon it runs on.
            </blockquote>
          </motion.div>
        </div>
      </section>

      {/* Continuum of Four Systems */}
      <section className="border-b border-line bg-surface py-14 sm:py-18">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 xl:px-12">
          <div className="mb-8 font-mono text-[12px] tracking-[0.09em] text-ink-muted">
            One continuous discipline across four systems
          </div>
          <div className="grid grid-cols-1 divide-y divide-line border-t border-line md:grid-cols-2 md:divide-y-0">
            {PROJECTS.map((project, idx) => (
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
                className={`group flex flex-col justify-between py-8 transition-colors duration-200 hover:bg-canvas/70 md:px-7 ${
                  idx % 2 === 0 ? 'md:pl-0' : 'md:border-l md:border-line md:pr-0'
                } ${idx >= 2 ? 'md:border-t md:border-line' : ''}`}
              >
                <div>
                  <span
                    style={{ color: project.accentHex }}
                    className="font-mono text-[11.5px] tabular-nums"
                  >
                    {project.index} · {project.discipline}
                  </span>
                  <h2 className="display-heading mt-3 text-[24px] font-medium tracking-[-0.024em] text-ink">
                    {project.name}
                  </h2>
                  <p className="mt-2.5 text-[14.5px] leading-[1.64] text-ink-secondary">
                    {project.summary}
                  </p>
                </div>
                <span className="mt-6 inline-flex min-h-[44px] items-center gap-1.5 text-[13.5px] font-medium text-ink">
                  <span>Read monograph</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
