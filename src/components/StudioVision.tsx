import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ArrowUp } from 'lucide-react';
import { PROJECTS, STUDIO_META } from '../content/portfolio';
import { serializeRoute, type SiteRoute } from '../lib/routes';
import { BrandMark } from './StudioHeader';

interface StudioVisionProps {
  readonly onNavigate: (route: SiteRoute) => void;
}

interface StudioFooterProps {
  readonly onNavigate: (route: SiteRoute) => void;
}

const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const;

export function StudioVision({ onNavigate }: StudioVisionProps) {
  const visionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: visionRef,
    offset: ['start end', 'end start'],
  });
  const headingY = useTransform(scrollYProgress, [0, 1], [14, -14]);
  const copyY = useTransform(scrollYProgress, [0, 1], [24, -10]);

  const handleNav = (
    event: React.MouseEvent<HTMLAnchorElement>,
    target: SiteRoute,
  ) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(target);
  };

  return (
    <section
      ref={visionRef}
      id="vision"
      aria-labelledby="vision-heading"
      className="travertine-wash overflow-hidden border-b border-line bg-mist py-14 sm:py-18 lg:py-22"
    >
      <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 xl:px-12">
        <motion.div
          style={{ y: headingY }}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: ARCHITECTURAL_EASE }}
          className="flex flex-col justify-between will-change-transform"
        >
          <div>
            <div className="mb-4 flex items-center gap-3 font-mono text-[12px] tracking-[0.1em] text-bronze">
              <span aria-hidden="true" className="inline-block h-px w-6 bg-bronze" />
              <span>{STUDIO_META.visionKicker}</span>
            </div>
            <h2
              id="vision-heading"
              className="display-heading max-w-[520px] text-balance text-[clamp(34px,3.4vw,54px)] leading-[1.07] font-medium tracking-[-0.028em] text-ink"
            >
              Own weights,{' '}
              <em className="font-serif text-[1.06em] font-normal italic text-bronze">
                proven in the work.
              </em>
            </h2>
          </div>

          <div className="mt-8 lg:mt-12">
            <a
              href={serializeRoute({ page: 'vision' })}
              onClick={(e) => handleNav(e, { page: 'vision' })}
              className="inline-flex min-h-[44px] items-center gap-2 text-[14px] font-medium text-ink transition-opacity duration-200 hover:opacity-75"
            >
              <span>Read full manifesto</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <p className="mt-2 font-mono text-[12px] leading-[1.6] text-ink-muted">
              {STUDIO_META.visionColophon}
            </p>
          </div>
        </motion.div>

        <motion.div
          style={{ y: copyY }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.1, ease: ARCHITECTURAL_EASE }}
          className="max-w-[580px] text-[16px] leading-[1.7] text-ink-secondary will-change-transform"
        >
          {STUDIO_META.visionParagraphs.map((paragraph, idx) => (
            <p key={idx} className={idx > 0 ? 'mt-4' : undefined}>
              {paragraph}
            </p>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function StudioFooter({ onNavigate }: StudioFooterProps) {
  const handleNav = (
    event: React.MouseEvent<HTMLAnchorElement>,
    target: SiteRoute,
  ) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(target);
  };

  return (
    <footer className="no-print border-t border-line bg-canvas">
      <div className="mx-auto flex w-full max-w-[1320px] flex-col items-start justify-between gap-6 px-5 py-8 sm:flex-row sm:items-center sm:px-8 xl:px-12">
        <a
          href={serializeRoute({ page: 'overview' })}
          onClick={(e) => handleNav(e, { page: 'overview' })}
          aria-label="Ideolect overview"
          className="display-heading inline-flex min-h-[44px] shrink-0 items-center gap-2.5 text-[21px] font-semibold tracking-[-0.02em] text-ink transition-opacity duration-200 hover:opacity-80"
        >
          <BrandMark className="h-[22px] w-[20px] text-bronze" />
          <span>{STUDIO_META.brand}</span>
        </a>

        <nav
          aria-label="Systems directory footer"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] text-ink-muted"
        >
          {PROJECTS.map((project) => {
            const sysRoute: SiteRoute = {
              page: 'system-detail',
              projectId: project.id,
            };
            return (
              <a
                key={project.id}
                href={serializeRoute(sysRoute)}
                onClick={(e) => handleNav(e, sysRoute)}
                className="inline-flex min-h-[44px] items-center whitespace-nowrap transition-colors duration-200 hover:text-ink"
              >
                {project.name}
              </a>
            );
          })}
        </nav>

        <a
          href="#top"
          className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap text-[14px] text-ink-muted transition-colors duration-200 hover:text-ink"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
