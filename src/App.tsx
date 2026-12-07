import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { PROJECTS } from './content/portfolio';
import { resolveProjectById, stepProjectIndex, type ProjectEntry } from './lib/atlas';
import {
  getRouteMeta,
  parseRouteFromHash,
  serializeRoute,
  type SiteRoute,
} from './lib/routes';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { StudioSidebar } from './components/StudioSidebar';
import { PageUtilityBar } from './components/PageUtilityBar';
import { HeroAtlas } from './components/HeroAtlas';
import { ProjectIndex } from './components/ProjectIndex';
import { ArchitectureMonograph } from './components/ArchitectureMonograph';
import { StudioFooter, StudioVision } from './components/StudioVision';
import { SystemsDirectoryPage } from './components/pages/SystemsDirectoryPage';
import { SystemMonographPage } from './components/pages/SystemMonographPage';
import { ArchitecturePage } from './components/pages/ArchitecturePage';
import { PrinciplesPage } from './components/pages/PrinciplesPage';
import { VisionPage } from './components/pages/VisionPage';

function readInitialRoute(): SiteRoute {
  if (typeof window === 'undefined') return { page: 'overview' };
  return parseRouteFromHash(window.location.hash);
}

export default function App() {
  const [route, setRoute] = useState<SiteRoute>(readInitialRoute);
  // Default Atlas plate to Pencore (index 1)
  const [atlasIndex, setAtlasIndex] = useState<number>(1);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const routeKey = serializeRoute(route);
  useSmoothScroll(mobileMenuOpen, routeKey);

  // Sync browser back/forward and direct hash navigation
  useEffect(() => {
    const onHashChange = () => {
      const next = parseRouteFromHash(window.location.hash);
      setRoute(next);
      setMobileMenuOpen(false);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Keep document title synchronized with active page
  useEffect(() => {
    document.title = getRouteMeta(route).title;
  }, [route]);

  const navigate = useCallback((next: SiteRoute) => {
    const serialized = serializeRoute(next);
    if (typeof window !== 'undefined' && window.location.hash !== serialized) {
      window.location.hash = serialized;
    }
    setRoute(next);
    setMobileMenuOpen(false);
  }, []);

  const handleStepAtlas = useCallback((delta: number) => {
    setAtlasIndex((prev) => stepProjectIndex(prev, delta, PROJECTS.length));
  }, []);

  const handleSelectProject = useCallback(
    (project: ProjectEntry) => {
      const idx = PROJECTS.findIndex((item) => item.id === project.id);
      if (idx >= 0) {
        setAtlasIndex(idx);
      }
      navigate({ page: 'system-detail', projectId: project.id });
    },
    [navigate],
  );

  const activeMonograph =
    route.page === 'system-detail'
      ? (resolveProjectById(PROJECTS, route.projectId) ?? PROJECTS[0])
      : null;

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-dvh bg-canvas text-ink lg:flex">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-canvas"
        >
          Skip to main content
        </a>

        <StudioSidebar
          route={route}
          mobileOpen={mobileMenuOpen}
          onToggleMobile={setMobileMenuOpen}
          onNavigate={navigate}
        />

        <div className="flex min-w-0 flex-1 flex-col">
          <PageUtilityBar route={route} onNavigate={navigate} />

          <main id="main-content" className="flex-1">
            {route.page === 'overview' && (
              <>
                <HeroAtlas
                  activeIndex={atlasIndex}
                  onSelectIndex={setAtlasIndex}
                  onStep={handleStepAtlas}
                  onInspectProject={handleSelectProject}
                  onNavigate={navigate}
                />
                <ProjectIndex onSelectProject={handleSelectProject} />
                <ArchitectureMonograph />
                <StudioVision onNavigate={navigate} />
              </>
            )}

            {route.page === 'systems' && (
              <SystemsDirectoryPage
                onSelectProject={handleSelectProject}
                onNavigate={navigate}
              />
            )}

            {route.page === 'system-detail' && activeMonograph && (
              <SystemMonographPage
                project={activeMonograph}
                onNavigate={navigate}
              />
            )}

            {route.page === 'architecture' && (
              <ArchitecturePage onNavigate={navigate} />
            )}

            {route.page === 'principles' && (
              <PrinciplesPage onNavigate={navigate} />
            )}

            {route.page === 'vision' && <VisionPage onNavigate={navigate} />}
          </main>

          <StudioFooter onNavigate={navigate} />
        </div>
      </div>
    </MotionConfig>
  );
}
