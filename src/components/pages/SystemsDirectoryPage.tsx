import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, STUDIO_META } from '../../content/portfolio';
import type { ProjectEntry } from '../../lib/atlas';
import { serializeRoute, type SiteRoute } from '../../lib/routes';
import { ProjectIndex } from '../ProjectIndex';

interface SystemsDirectoryPageProps {
  readonly onSelectProject: (project: ProjectEntry) => void;
  readonly onNavigate: (route: SiteRoute) => void;
}

type DisciplineFilter = 'all' | 'security' | 'reasoning';

const FILTER_TABS: readonly {
  readonly id: DisciplineFilter;
  readonly label: string;
  readonly count: string;
}[] = [
  { id: 'all', label: 'All instruments', count: '04' },
  { id: 'security', label: 'Security & infrastructure', count: '02' },
  { id: 'reasoning', label: 'Intelligence & reasoning', count: '02' },
];

export function SystemsDirectoryPage({
  onSelectProject,
  onNavigate,
}: SystemsDirectoryPageProps) {
  const [filter, setFilter] = useState<DisciplineFilter>('all');

  const visibleProjects = useMemo(() => {
    if (filter === 'all') return PROJECTS;
    if (filter === 'security') {
      return PROJECTS.filter(
        (p) => p.id === 'pensuite' || p.id === 'securenetes',
      );
    }
    return PROJECTS.filter(
      (p) => p.id === 'pencore' || p.id === 'hmos-model',
    );
  }, [filter]);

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
      {/* Page Title Masthead */}
      <section className="paper-grain border-b border-line bg-surface pt-12 sm:pt-16">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 xl:px-12">
          <div className="flex flex-col justify-between gap-6 pb-10 lg:flex-row lg:items-end">
            <div>
              <div className="mb-3 flex items-center gap-3 font-mono text-[12px] tracking-[0.1em] text-bronze">
                <span aria-hidden="true" className="inline-block h-px w-6 bg-bronze" />
                <span>{STUDIO_META.systemsKicker}</span>
              </div>
              <h1 className="display-heading text-balance text-[clamp(40px,4.5vw,66px)] leading-[1.04] font-medium tracking-[-0.032em] text-ink">
                {STUDIO_META.systemsHeading}
              </h1>
            </div>
            <p className="max-w-[440px] text-[15.5px] leading-[1.64] text-ink-secondary">
              {STUDIO_META.systemsNote}
            </p>
          </div>

          {/* Quiet Underline Discipline Filter Rail */}
          <div
            role="tablist"
            aria-label="Filter systems by discipline"
            className="no-scrollbar flex flex-nowrap items-center gap-6 overflow-x-auto border-t border-line pt-1 sm:gap-8"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setFilter(tab.id)}
                  className={`relative inline-flex min-h-[48px] shrink-0 cursor-pointer items-center gap-2 text-[13.5px] whitespace-nowrap transition-colors duration-200 ${
                    isSelected
                      ? 'font-medium text-ink'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="font-mono text-[11px] tabular-nums text-ink-muted">
                    {tab.count}
                  </span>
                  {isSelected && (
                    <motion.span
                      layoutId="systems-filter-rule"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute right-0 bottom-0 left-0 h-[2px] bg-ink"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Architectural Poster Grid */}
      <ProjectIndex
        onSelectProject={onSelectProject}
        showHeader={false}
        projects={visibleProjects}
      />

      {/* Architectural Comparison Matrix */}
      <section
        aria-labelledby="matrix-heading"
        className="border-b border-line bg-surface py-14 sm:py-18"
      >
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 xl:px-12">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 flex items-center gap-2.5 font-mono text-[11.5px] tracking-[0.09em] text-ink-muted">
                <span aria-hidden="true" className="inline-block h-px w-5 bg-line-strong" />
                <span>System ledger</span>
              </div>
              <h2
                id="matrix-heading"
                className="display-heading text-[clamp(26px,2.6vw,36px)] leading-[1.12] font-medium tracking-[-0.025em] text-ink"
              >
                Disciplines at a glance
              </h2>
            </div>
            <span className="font-mono text-[12px] tabular-nums text-ink-muted">
              0{visibleProjects.length} of 04 independent instruments by Ideolect
            </span>
          </div>

          <div className="overflow-x-auto border-t border-line">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-line font-mono text-[11px] tracking-[0.07em] text-ink-muted">
                  <th scope="col" className="py-4 pr-6 font-normal">
                    System
                  </th>
                  <th scope="col" className="px-4 py-4 font-normal">
                    Discipline
                  </th>
                  <th scope="col" className="px-4 py-4 font-normal">
                    Architecture
                  </th>
                  <th scope="col" className="px-4 py-4 font-normal">
                    Verification contract
                  </th>
                  <th scope="col" className="py-4 pl-4 text-right font-normal">
                    Monograph
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-[14.5px]">
                {visibleProjects.map((project) => (
                  <tr
                    key={project.id}
                    className="transition-colors duration-200 hover:bg-canvas/80"
                  >
                    <th scope="row" className="py-5 pr-6 font-medium text-ink">
                      <span className="inline-flex items-center gap-2.5">
                        <span
                          style={{ color: project.accentHex }}
                          className="font-mono text-[11.5px] tabular-nums"
                        >
                          {project.index}
                        </span>
                        <span>{project.name}</span>
                      </span>
                    </th>
                    <td className="px-4 py-5 text-ink-secondary">
                      {project.discipline}
                    </td>
                    <td className="px-4 py-5 text-ink-secondary">
                      {project.formLabel}
                    </td>
                    <td className="px-4 py-5 font-mono text-[12.5px] text-ink-muted">
                      {project.principleLine}
                    </td>
                    <td className="py-5 pl-4 text-right">
                      <a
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
                        className="inline-flex min-h-[44px] items-center gap-1 text-[13.5px] font-medium text-ink transition-opacity duration-200 hover:opacity-75"
                      >
                        <span>Inspect</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
