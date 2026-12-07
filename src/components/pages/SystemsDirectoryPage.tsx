import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, STUDIO_META } from '../../content/portfolio';
import type { ProjectEntry } from '../../lib/atlas';
import { serializeRoute, type SiteRoute } from '../../lib/routes';
import { ProjectIndex } from '../ProjectIndex';

interface SystemsDirectoryPageProps {
  readonly onSelectProject: (project: ProjectEntry) => void;
  readonly onNavigate: (route: SiteRoute) => void;
}

export function SystemsDirectoryPage({
  onSelectProject,
  onNavigate,
}: SystemsDirectoryPageProps) {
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
      <section className="border-b border-line bg-surface py-12 sm:py-16">
        <div className="mx-auto flex w-full max-w-[1320px] flex-col justify-between gap-6 px-5 sm:px-8 lg:flex-row lg:items-end xl:px-12">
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
      </section>

      {/* Architectural Poster Grid */}
      <ProjectIndex onSelectProject={onSelectProject} showHeader={false} />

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
            <span className="font-mono text-[12px] text-ink-muted">
              04 independent instruments by Ideolect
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
                {PROJECTS.map((project) => (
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
