import { motion, useScroll, useSpring } from 'motion/react';
import { PROJECTS } from '../content/portfolio';
import {
  getRouteMeta,
  isSameRoute,
  serializeRoute,
  type SiteRoute,
} from '../lib/routes';

interface PageUtilityBarProps {
  readonly route: SiteRoute;
  readonly onNavigate: (route: SiteRoute) => void;
}

export function PageUtilityBar({ route, onNavigate }: PageUtilityBarProps) {
  const meta = getRouteMeta(route);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  const handleNav = (
    event: React.MouseEvent<HTMLAnchorElement>,
    target: SiteRoute,
  ) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(target);
  };

  return (
    <div className="no-print sticky top-0 z-30 hidden h-[54px] items-center justify-between border-b border-line bg-canvas/90 px-8 backdrop-blur-md lg:flex xl:px-12">
      {/* Editorial Breadcrumb Trail */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-[12px]">
        {meta.breadcrumbs.map((crumb, idx) => {
          const isLast = idx === meta.breadcrumbs.length - 1;
          return (
            <div key={`${crumb.label}-${idx}`} className="inline-flex items-center gap-2">
              {crumb.route && !isLast ? (
                <a
                  href={serializeRoute(crumb.route)}
                  onClick={(e) => handleNav(e, crumb.route!)}
                  className="inline-flex min-h-[44px] items-center px-1 text-ink-muted transition-colors duration-200 hover:text-ink"
                >
                  {crumb.label}
                </a>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={isLast ? 'font-medium text-ink' : 'text-ink-muted'}
                >
                  {crumb.label}
                </span>
              )}
              {!isLast && (
                <span aria-hidden="true" className="text-line-strong">
                  /
                </span>
              )}
            </div>
          );
        })}
      </nav>

      {/* Quick System Monograph Links */}
      <div className="flex items-center gap-4 font-mono text-[12px]">
        {PROJECTS.map((project) => {
          const sysRoute: SiteRoute = {
            page: 'system-detail',
            projectId: project.id,
          };
          const isActive = isSameRoute(route, sysRoute);
          return (
            <a
              key={project.id}
              href={serializeRoute(sysRoute)}
              onClick={(e) => handleNav(e, sysRoute)}
              style={isActive ? { color: project.accentHex } : undefined}
              className={`nav-link-underline inline-flex min-h-[44px] items-center px-1 whitespace-nowrap transition-colors duration-200 ${
                isActive ? 'font-medium' : 'text-ink-muted hover:text-ink'
              }`}
            >
              {project.name}
            </a>
          );
        })}
      </div>

      {/* Hairline scroll-depth indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress, backgroundColor: meta.accentHex }}
        className="pointer-events-none absolute right-0 bottom-[-1px] left-0 h-[1.5px] origin-left opacity-80"
      />
    </div>
  );
}
