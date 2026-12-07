import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Search, X } from 'lucide-react';
import { PROJECTS, STUDIO_META } from '../content/portfolio';
import {
  getRouteMeta,
  isSameRoute,
  serializeRoute,
  type SiteRoute,
} from '../lib/routes';
import { BrandMark } from './StudioHeader';

interface StudioSidebarProps {
  readonly route: SiteRoute;
  readonly mobileOpen: boolean;
  readonly onToggleMobile: (open: boolean) => void;
  readonly onNavigate: (route: SiteRoute) => void;
  readonly onOpenSearch: () => void;
}

interface PrimaryNavItem {
  readonly label: string;
  readonly index: string;
  readonly route: SiteRoute;
}

const PRIMARY_NAV: readonly PrimaryNavItem[] = [
  { label: 'Overview', index: '00', route: { page: 'overview' } },
  { label: 'Systems', index: '01', route: { page: 'systems' } },
  { label: 'Architecture', index: '02', route: { page: 'architecture' } },
  { label: 'Principles', index: '03', route: { page: 'principles' } },
  { label: 'Vision', index: '04', route: { page: 'vision' } },
];

const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const;

function SidebarDirectory({
  route,
  onNavigate,
  onOpenSearch,
  layoutScope,
}: {
  readonly route: SiteRoute;
  readonly onNavigate: (next: SiteRoute) => void;
  readonly onOpenSearch: () => void;
  readonly layoutScope: 'desktop' | 'mobile';
}) {
  const meta = getRouteMeta(route);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    target: SiteRoute,
  ) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(target);
  };

  return (
    <div className="relative flex h-full flex-col justify-between">
      {/* Top Mineral Signature Rule synced to active route */}
      <span
        aria-hidden="true"
        style={{ backgroundColor: meta.accentHex }}
        className="pointer-events-none absolute top-0 right-0 left-0 h-[2px] opacity-85 transition-colors duration-300"
      />
      {/* Brand Lockup */}
      <div>
        <div className="border-b border-line px-6 py-5">
          <a
            href={serializeRoute({ page: 'overview' })}
            onClick={(e) => handleLinkClick(e, { page: 'overview' })}
            aria-label="Ideolect overview"
            className="display-heading inline-flex min-h-[44px] items-center gap-2.5 text-[23px] font-semibold tracking-[-0.02em] text-ink transition-opacity duration-200 hover:opacity-80"
          >
            <BrandMark className="h-[24px] w-[22px] shrink-0 text-bronze" />
            <span>{STUDIO_META.brand}</span>
          </a>
          <p className="mt-1 font-mono text-[11px] tracking-[0.06em] text-ink-muted">
            {STUDIO_META.kicker}
          </p>
        </div>

        {/* Quiet Index Quick-Jump Trigger */}
        <div className="border-b border-line px-4 py-3">
          <button
            type="button"
            onClick={onOpenSearch}
            className="flex min-h-[44px] w-full cursor-pointer items-center justify-between rounded-[4px] border border-line bg-canvas/80 px-3 text-[13px] text-ink-muted transition-colors duration-200 hover:border-line-strong hover:bg-canvas hover:text-ink"
          >
            <span className="inline-flex items-center gap-2">
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Quick jump</span>
            </span>
            <kbd className="rounded-[3px] border border-line bg-surface px-1.5 py-0.5 font-mono text-[10.5px] text-ink-muted">
              ⌘K
            </kbd>
          </button>
        </div>

        {/* Editorial Directory */}
        <nav aria-label="Site directory" className="px-4 py-5">
          <div className="mb-2.5 px-2.5 font-mono text-[11px] tracking-[0.09em] text-ink-muted">
            Directory
          </div>

          <ul className="space-y-0.5">
            {PRIMARY_NAV.map((item) => {
              const isActive = isSameRoute(route, item.route);
              const isSystemsParent =
                item.route.page === 'systems' && route.page === 'system-detail';

              return (
                <li key={item.label}>
                  <a
                    href={serializeRoute(item.route)}
                    onClick={(e) => handleLinkClick(e, item.route)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`group relative flex min-h-[44px] items-center justify-between rounded-[4px] px-3 text-[14px] transition-colors duration-200 ${
                      isActive || isSystemsParent
                        ? 'bg-canvas font-medium text-ink'
                        : 'text-ink-secondary hover:bg-canvas/70 hover:text-ink'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={`sidebar-active-rail-${layoutScope}`}
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        style={{ backgroundColor: meta.accentHex }}
                        className="pointer-events-none absolute top-2 bottom-2 left-0 w-[2px] rounded-full"
                      />
                    )}
                    <span className="whitespace-nowrap">{item.label}</span>
                    <span className="font-mono text-[11px] tabular-nums text-ink-muted">
                      {item.index}
                    </span>
                  </a>

                  {/* Nested Systems Index Tree */}
                  {item.route.page === 'systems' && (
                    <ul
                      aria-label="Systems monographs"
                      className="mt-1 mb-2 ml-3 space-y-0.5 border-l border-line pl-3"
                    >
                      {PROJECTS.map((project) => {
                        const sysRoute: SiteRoute = {
                          page: 'system-detail',
                          projectId: project.id,
                        };
                        const isSysActive = isSameRoute(route, sysRoute);

                        return (
                          <li key={project.id}>
                            <a
                              href={serializeRoute(sysRoute)}
                              onClick={(e) => handleLinkClick(e, sysRoute)}
                              aria-current={isSysActive ? 'page' : undefined}
                              className={`group relative flex min-h-[44px] items-center justify-between rounded-[4px] px-2.5 text-[13.5px] transition-colors duration-200 ${
                                isSysActive
                                  ? 'bg-canvas font-medium text-ink'
                                  : 'text-ink-muted hover:bg-canvas/70 hover:text-ink'
                              }`}
                            >
                              {isSysActive && (
                                <motion.span
                                  layoutId={`sidebar-active-rail-${layoutScope}`}
                                  transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                                  style={{ backgroundColor: project.accentHex }}
                                  className="pointer-events-none absolute top-2 bottom-2 left-0 w-[2px] rounded-full"
                                />
                              )}
                              <span className="flex min-w-0 items-center gap-2 whitespace-nowrap">
                                <span
                                  style={isSysActive ? { color: project.accentHex } : undefined}
                                  className="font-mono text-[11px] tabular-nums text-ink-muted transition-colors duration-200"
                                >
                                  {project.index}
                                </span>
                                <span className="truncate">{project.name}</span>
                              </span>
                              <span
                                aria-hidden="true"
                                style={{
                                  backgroundColor: project.accentHex,
                                  opacity: isSysActive ? 1 : 0.34,
                                }}
                                className={`h-[1.5px] shrink-0 transition-all duration-200 group-hover:opacity-90 ${
                                  isSysActive ? 'w-4' : 'w-2.5 group-hover:w-3.5'
                                }`}
                              />
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Quiet Editorial Colophon */}
      <div className="border-t border-line px-6 py-5">
        <div className="flex items-center justify-between font-mono text-[11px] tabular-nums text-ink-muted">
          <span>Index</span>
          <span className="text-ink-secondary">{meta.indexLabel}</span>
        </div>
        <p className="mt-2.5 text-[12px] leading-[1.55] text-ink-muted">
          Own weights · Own reasoning · Own solutions.
        </p>
      </div>
    </div>
  );
}

export function StudioSidebar({
  route,
  mobileOpen,
  onToggleMobile,
  onNavigate,
  onOpenSearch,
}: StudioSidebarProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const meta = getRouteMeta(route);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 40);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onToggleMobile(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen, onToggleMobile]);

  const handleMobileNavigate = (next: SiteRoute) => {
    onToggleMobile(false);
    onNavigate(next);
  };

  const handleMobileSearch = () => {
    onToggleMobile(false);
    onOpenSearch();
  };

  return (
    <>
      {/* Persistent Desktop Architectural Sidebar */}
      <aside
        aria-label="Primary studio navigation"
        className="no-print hidden lg:sticky lg:top-0 lg:flex lg:h-dvh lg:w-[258px] lg:shrink-0 lg:flex-col lg:overflow-y-auto lg:border-r lg:border-line lg:bg-surface"
      >
        <SidebarDirectory
          route={route}
          onNavigate={onNavigate}
          onOpenSearch={onOpenSearch}
          layoutScope="desktop"
        />
      </aside>

      {/* Compact Mobile & Tablet Top Bar (<= 8% viewport height) */}
      <header className="no-print sticky top-0 z-40 flex h-[64px] items-center justify-between border-b border-line bg-canvas/92 px-5 backdrop-blur-md sm:px-8 lg:hidden">
        <a
          href={serializeRoute({ page: 'overview' })}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            handleMobileNavigate({ page: 'overview' });
          }}
          aria-label="Ideolect home"
          className="display-heading inline-flex min-h-[44px] items-center gap-2.5 text-[22px] font-semibold tracking-[-0.02em] text-ink"
        >
          <BrandMark className="h-[23px] w-[21px] text-bronze" />
          <span>{STUDIO_META.brand}</span>
        </a>

        <div className="flex items-center gap-2">
          <span className="hidden font-mono text-[11.5px] text-ink-muted sm:inline">
            {meta.sectionLabel}
          </span>
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Open quick jump navigator"
            className="grid h-[44px] w-[44px] cursor-pointer place-items-center rounded-[4px] border border-line bg-surface text-ink transition-colors duration-200 hover:border-ink hover:bg-mist"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onToggleMobile(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="grid h-[44px] w-[44px] cursor-pointer place-items-center rounded-[4px] border border-line bg-surface text-ink transition-colors duration-200 hover:border-ink hover:bg-mist"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Slide-Over Architectural Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onClick={(event) => {
              if (event.target === event.currentTarget) onToggleMobile(false);
            }}
            className="no-print fixed inset-0 z-50 flex bg-ink/40 backdrop-blur-[4px] lg:hidden"
          >
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '0%' }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.32, ease: ARCHITECTURAL_EASE }}
              className="relative flex h-full w-[288px] max-w-[85vw] flex-col overflow-y-auto border-r border-line bg-surface shadow-[16px_0_48px_rgba(17,19,18,0.16)]"
            >
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => onToggleMobile(false)}
                aria-label="Close navigation menu"
                className="absolute top-4 right-4 z-10 grid h-[44px] w-[44px] cursor-pointer place-items-center rounded-[4px] border border-line bg-canvas text-ink transition-colors duration-200 hover:border-ink hover:bg-mist"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <SidebarDirectory
                route={route}
                onNavigate={handleMobileNavigate}
                onOpenSearch={handleMobileSearch}
                layoutScope="mobile"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
