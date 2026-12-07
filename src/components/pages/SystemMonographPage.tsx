import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { MODEL_PILLARS, PROJECTS } from '../../content/portfolio';
import { stepProjectIndex, type ProjectEntry } from '../../lib/atlas';
import { serializeRoute, type SiteRoute } from '../../lib/routes';
import { ArchitecturalMotif } from '../ArchitecturalMotif';
import {
  AttackGraphCutDiagram,
  SecurityExchangeDiagram,
  SevenLayerDiagram,
} from '../ArchitectureMonograph';

interface SystemMonographPageProps {
  readonly project: ProjectEntry;
  readonly onNavigate: (route: SiteRoute) => void;
}

const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const;

export function SystemMonographPage({
  project,
  onNavigate,
}: SystemMonographPageProps) {
  const [activeChapterIdx, setActiveChapterIdx] = useState<number>(0);

  useEffect(() => {
    setActiveChapterIdx(0);
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const targets = project.sections
      .map((_, idx) => document.getElementById(`chapter-${project.id}-${idx + 1}`))
      .filter((el): el is HTMLElement => el !== null);

    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) - Math.abs(b.boundingClientRect.top),
          );
        const topEntry = visible[0];
        if (!topEntry) return;
        const idxAttr = topEntry.target.getAttribute('data-chapter-index');
        if (idxAttr !== null) {
          setActiveChapterIdx(Number(idxAttr));
        }
      },
      { rootMargin: '-18% 0px -55% 0px', threshold: 0.1 },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [project.id, project.sections]);

  const handleJumpChapter = (chapterId: string, idx: number) => {
    setActiveChapterIdx(idx);
    const el = document.getElementById(chapterId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const currentIdx = PROJECTS.findIndex((item) => item.id === project.id);
  const prevProject =
    PROJECTS[stepProjectIndex(currentIdx, -1, PROJECTS.length)] ?? PROJECTS[0];
  const nextProject =
    PROJECTS[stepProjectIndex(currentIdx, 1, PROJECTS.length)] ?? PROJECTS[0];

  const handleNav = (
    event: React.MouseEvent<HTMLAnchorElement>,
    target: SiteRoute,
  ) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(target);
  };

  const diagramKicker =
    project.id === 'hmos-model'
      ? 'Cross-layer topology'
      : project.id === 'securenetes'
        ? 'Attack-graph minimum cut'
        : 'Coupled security architecture';

  const diagramHeading =
    project.id === 'hmos-model'
      ? 'Seven jointly learned layers exchanging intelligence in both directions.'
      : project.id === 'securenetes'
        ? 'Fewest verified fixes to cut every path from internet to critical assets.'
        : 'PenSuite and Pencore operate in one live bidirectional loop.';

  const diagramBody =
    project.id === 'hmos-model'
      ? 'Every layer shares formal constraints, counterexamples, and algorithmic hypotheses simultaneously—never a rigid one-way pipeline.'
      : project.id === 'securenetes'
        ? 'Securenetes maps real paths to secrets, cluster-admin, host nodes, and databases, verifies minimum-cut fixes before shipping, and locks regressions with a Kubernetes admission gate.'
        : 'Live protocol traces flow from PenSuite into Pencore, and surgical verification hypotheses return immediately—keeping observation, reachable sink, and demonstrated impact strictly separated.';

  return (
    <article className="bg-canvas">
      {/* System Monograph Split Hero */}
      <section className="paper-grain relative border-b border-line bg-surface">
        <div
          aria-hidden="true"
          style={{
            background: `radial-gradient(65% 80% at 86% 42%, ${project.accentTint}, transparent 74%)`,
          }}
          className="pointer-events-none absolute inset-0"
        />
        <div className="relative mx-auto grid w-full max-w-[1320px] grid-cols-1 items-stretch px-5 sm:px-8 xl:grid-cols-[1.05fr_0.95fr] xl:px-12">
          {/* Left Monograph Title & Lead */}
          <div className="flex flex-col justify-between py-12 sm:py-16 xl:border-r xl:border-line xl:py-18 xl:pr-12">
            <div>
              <a
                href={serializeRoute({ page: 'systems' })}
                onClick={(e) => handleNav(e, { page: 'systems' })}
                className="inline-flex min-h-[44px] items-center gap-2 font-mono text-[12px] text-ink-muted transition-colors duration-200 hover:text-ink"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>All systems</span>
              </a>

              <div
                style={{ color: project.accentHex }}
                className="mt-6 flex items-center gap-3 font-mono text-[12px] tracking-[0.09em]"
              >
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: project.accentHex }}
                  className="inline-block h-px w-6"
                />
                <span>{project.plateEyebrow}</span>
              </div>

              <h1 className="display-heading mt-4 text-balance text-[clamp(44px,5vw,76px)] leading-[1.02] font-medium tracking-[-0.034em] text-ink">
                {project.name}
              </h1>

              <p className="mt-5 max-w-[540px] text-[clamp(17px,1.25vw,20px)] leading-[1.6] text-ink-secondary">
                {project.lead}
              </p>
            </div>

            <div className="mt-10 border-t border-line pt-4 font-mono text-[12px] text-ink-muted">
              {project.principleLine}
            </div>
          </div>

          {/* Right Architectural Plate */}
          <div className="flex items-center border-t border-line py-8 xl:border-t-0 xl:py-12 xl:pl-10">
            <div className="folio-plate-shadow relative isolate flex min-h-[320px] w-full flex-col justify-between overflow-hidden rounded-[7px] border border-line-strong/75 bg-plinth p-6 ring-1 ring-inset ring-ink/[0.03] sm:min-h-[370px] sm:p-8 xl:min-h-[395px] xl:p-9">
              <motion.span
                key={`bar-${project.id}`}
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.65, ease: ARCHITECTURAL_EASE }}
                style={{ backgroundColor: project.accentHex }}
                className="pointer-events-none absolute top-0 right-0 left-0 z-20 h-[2.5px] origin-left"
              />

              <span
                aria-hidden="true"
                style={{ borderColor: project.accentHex }}
                className="pointer-events-none absolute top-3.5 left-3.5 z-20 h-3 w-3 border-t-[1.5px] border-l-[1.5px] opacity-75"
              />
              <span
                aria-hidden="true"
                style={{ borderColor: project.accentHex }}
                className="pointer-events-none absolute right-3.5 bottom-3.5 z-20 h-3 w-3 border-r-[1.5px] border-b-[1.5px] opacity-40"
              />

              <ArchitecturalMotif
                motifId={project.motifId}
                accentHex={project.accentHex}
                variant="hero"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-plinth/95 via-plinth/72 to-transparent"
              />

              <div className="relative z-10 flex items-center justify-between gap-4 font-mono text-[11.5px]">
                <span style={{ color: project.accentHex }}>{project.discipline}</span>
                <span className="text-ink-muted">{project.formLabel}</span>
              </div>

              <div className="relative z-10 my-7">
                <p className="display-heading max-w-[420px] text-balance text-[clamp(28px,3vw,42px)] leading-[1.08] font-medium tracking-[-0.028em] text-ink">
                  {project.plateHeadline}
                </p>
                <p className="mt-3 max-w-[400px] text-[15px] leading-[1.6] text-ink-secondary">
                  {project.plateSubline}
                </p>
              </div>

              <ul className="relative z-10 grid grid-cols-1 gap-3 border-t border-line/90 pt-5 sm:grid-cols-3">
                {project.platePoints.map((point, idx) => (
                  <li key={point} className="flex flex-col gap-1">
                    <span
                      style={{ color: project.accentHex }}
                      className="font-mono text-[10.5px] tabular-nums"
                    >
                      0{idx + 1}
                    </span>
                    <span className="text-[13px] leading-[1.35] font-medium text-ink">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Specification Ledger */}
      <section aria-label="System specification ledger" className="border-b border-line bg-canvas">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 xl:px-12">
          <dl className="grid grid-cols-1 divide-y divide-line sm:grid-cols-2 sm:divide-y-0 xl:grid-cols-4 xl:divide-x">
            {project.specs.map((spec, idx) => (
              <div
                key={spec.label}
                className={`py-6 sm:px-5 xl:py-7 ${
                  idx === 0 ? 'sm:pl-0 xl:pl-0' : ''
                } ${idx === project.specs.length - 1 ? 'xl:pr-0' : ''} ${
                  idx >= 2 ? 'sm:border-t sm:border-line xl:border-t-0' : ''
                } ${idx % 2 === 1 ? 'sm:border-l sm:border-line xl:border-l' : ''}`}
              >
                <dt className="font-mono text-[11px] tracking-[0.08em] text-ink-muted">
                  {spec.label}
                </dt>
                <dd className="mt-2 text-[14.5px] leading-[1.45] font-medium text-ink">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Asymmetric Long-Form Editorial Monograph Spread */}
      <section className="border-b border-line bg-surface py-14 sm:py-18 lg:py-22">
        <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-[0.34fr_0.66fr] lg:gap-14 xl:px-12">
          {/* Left Sticky Interactive Chapter Rail */}
          <div className="lg:sticky lg:top-[82px] lg:self-start">
            <div
              style={{ color: project.accentHex }}
              className="flex items-center gap-2.5 font-mono text-[11.5px] tracking-[0.09em]"
            >
              <span
                aria-hidden="true"
                style={{ backgroundColor: project.accentHex }}
                className="inline-block h-px w-5"
              />
              <span>Monograph</span>
            </div>
            <p className="mt-3 text-[15px] leading-[1.6] text-ink-secondary">
              {project.summary}
            </p>

            <nav
              aria-label="Monograph chapters"
              className="mt-7 border-t border-line pt-4"
            >
              <ol className="space-y-0.5 font-mono text-[12px]">
                {project.sections.map((section, idx) => {
                  const chapterId = `chapter-${project.id}-${idx + 1}`;
                  const isActive = activeChapterIdx === idx;
                  return (
                    <li key={section.heading}>
                      <button
                        type="button"
                        onClick={() => handleJumpChapter(chapterId, idx)}
                        aria-current={isActive ? 'location' : undefined}
                        className={`relative flex min-h-[44px] w-full cursor-pointer items-baseline gap-2.5 rounded-[4px] py-2 pr-2 pl-3 text-left transition-colors duration-200 ${
                          isActive
                            ? 'bg-canvas font-medium text-ink'
                            : 'text-ink-muted hover:bg-canvas/60 hover:text-ink'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          style={{
                            backgroundColor: isActive
                              ? project.accentHex
                              : 'transparent',
                          }}
                          className="pointer-events-none absolute top-2 bottom-2 left-0 w-[2px] rounded-full transition-colors duration-200"
                        />
                        <span
                          style={isActive ? { color: project.accentHex } : undefined}
                          className="shrink-0 tabular-nums"
                        >
                          0{idx + 1}
                        </span>
                        <span className="leading-[1.4]">{section.heading}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </nav>
          </div>

          {/* Right Reading Column (68ch Optimal Measure) */}
          <div className="max-w-[68ch] divide-y divide-line">
            {project.sections.map((section, idx) => {
              const chapterId = `chapter-${project.id}-${idx + 1}`;
              return (
                <motion.div
                  key={section.heading}
                  id={chapterId}
                  data-chapter-index={idx}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.52,
                    delay: idx * 0.06,
                    ease: ARCHITECTURAL_EASE,
                  }}
                  className={`scroll-mt-24 ${idx === 0 ? 'pb-9' : 'py-9'}`}
                >
                  <span
                    style={{ color: project.accentHex }}
                    className="font-mono text-[11.5px] tabular-nums"
                  >
                    0{idx + 1}
                  </span>
                  <h2 className="display-heading mt-2.5 text-[clamp(24px,2.2vw,30px)] leading-[1.18] font-medium tracking-[-0.024em] text-ink">
                    {section.heading}
                  </h2>
                  <p
                    className={`mt-3.5 text-[16px] leading-[1.76] text-ink-secondary ${
                      idx === 0
                        ? 'first-letter:float-left first-letter:mt-1 first-letter:mr-3 first-letter:font-serif first-letter:text-[52px] first-letter:leading-[0.82] first-letter:font-medium first-letter:text-ink'
                        : ''
                    }`}
                  >
                    {section.body}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Integrations & Defense Surface (Securenetes) */}
      {project.integrations && (
        <section className="border-b border-line bg-canvas py-14 sm:py-18">
          <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 xl:px-12">
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <div
                  style={{ color: project.accentHex }}
                  className="mb-2.5 flex items-center gap-2.5 font-mono text-[11.5px] tracking-[0.09em]"
                >
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: project.accentHex }}
                    className="inline-block h-px w-5"
                  />
                  <span>Platform &amp; workflow integrations</span>
                </div>
                <h2 className="display-heading text-[clamp(28px,2.8vw,40px)] leading-[1.12] font-medium tracking-[-0.026em] text-ink">
                  Integrations &amp; defense surface
                </h2>
              </div>
              <p className="max-w-[420px] text-[14.5px] leading-[1.6] text-ink-muted">
                Connects directly into clusters, pull requests, build pipelines, and package ecosystems without forcing a workflow rewrite.
              </p>
            </div>

            <div className="grid grid-cols-1 divide-y divide-line border-t border-b border-line md:grid-cols-2 md:divide-y-0 xl:grid-cols-3">
              {project.integrations.map((item, idx) => (
                <div
                  key={item.index}
                  className={`py-7 ${
                    idx % 2 === 1 ? 'md:border-l md:border-line md:pl-6' : 'md:pr-6'
                  } ${idx >= 2 ? 'md:border-t md:border-line' : ''} ${
                    idx % 3 === 0
                      ? 'xl:border-l-0 xl:pl-0 xl:pr-6'
                      : idx % 3 === 2
                        ? 'xl:border-l xl:border-line xl:pl-6 xl:pr-0'
                        : 'xl:border-l xl:border-line xl:px-6'
                  } ${idx >= 3 ? 'xl:border-t xl:border-line' : 'xl:border-t-0'}`}
                >
                  <span
                    style={{ color: project.accentHex }}
                    className="font-mono text-[11.5px] tabular-nums"
                  >
                    {item.index}
                  </span>
                  <h3 className="display-heading mt-2.5 text-[18px] leading-[1.25] font-semibold tracking-[-0.018em] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.62] text-ink-secondary">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contextual System Architecture Diagram */}
      <section className="border-b border-line bg-canvas">
        <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 items-stretch px-5 sm:px-8 xl:grid-cols-[1fr_0.95fr] xl:px-12">
          <div className="flex flex-col justify-center py-12 sm:py-16 xl:border-r xl:border-line xl:pr-12">
            <div
              style={{ color: project.accentHex }}
              className="flex items-center gap-2.5 font-mono text-[11.5px] tracking-[0.09em]"
            >
              <span
                aria-hidden="true"
                style={{ backgroundColor: project.accentHex }}
                className="inline-block h-px w-5"
              />
              <span>{diagramKicker}</span>
            </div>

            <h2 className="display-heading mt-4 max-w-[520px] text-balance text-[clamp(28px,2.8vw,40px)] leading-[1.12] font-medium tracking-[-0.026em] text-ink">
              {diagramHeading}
            </h2>

            <p className="mt-4 max-w-[520px] text-[15.5px] leading-[1.68] text-ink-secondary">
              {diagramBody}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={serializeRoute({ page: 'architecture' })}
                onClick={(e) => handleNav(e, { page: 'architecture' })}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[5px] border border-line-strong bg-surface px-4 py-2 text-[13.5px] font-medium text-ink transition-colors duration-200 hover:border-ink hover:bg-mist"
              >
                <span>Explore architecture</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              {(project.id === 'pensuite' || project.id === 'pencore') && (
                <a
                  href={serializeRoute({
                    page: 'system-detail',
                    projectId: project.id === 'pensuite' ? 'pencore' : 'pensuite',
                  })}
                  onClick={(e) =>
                    handleNav(e, {
                      page: 'system-detail',
                      projectId: project.id === 'pensuite' ? 'pencore' : 'pensuite',
                    })
                  }
                  className="inline-flex min-h-[44px] items-center gap-2 px-3 text-[13.5px] font-medium text-ink-secondary transition-colors duration-200 hover:text-ink"
                >
                  <span>
                    Inspect {project.id === 'pensuite' ? 'Pencore' : 'PenSuite'}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <div className="blueprint-grid flex min-h-[300px] items-center justify-center border-t border-line py-10 xl:border-t-0 xl:pl-10">
            {project.id === 'hmos-model' ? (
              <SevenLayerDiagram />
            ) : project.id === 'securenetes' ? (
              <AttackGraphCutDiagram />
            ) : (
              <SecurityExchangeDiagram />
            )}
          </div>
        </div>
      </section>

      {/* HMOS Model Four Pillars Strip when viewing HMOS Model */}
      {project.id === 'hmos-model' && (
        <section className="border-b border-line bg-surface">
          <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 xl:px-12">
            <div className="grid grid-cols-1 divide-y divide-line md:grid-cols-2 md:divide-y-0 xl:grid-cols-4 xl:divide-x">
              {MODEL_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.index}
                  className={`py-8 md:px-6 ${
                    idx === 0 ? 'md:pl-0 xl:pl-0' : ''
                  } ${idx === MODEL_PILLARS.length - 1 ? 'xl:pr-0' : ''} ${
                    idx >= 2 ? 'md:border-t md:border-line xl:border-t-0' : ''
                  } ${idx % 2 === 1 ? 'md:border-l md:border-line xl:border-l' : ''}`}
                >
                  <span className="font-mono text-[11.5px] tabular-nums text-violet">
                    {pillar.index}
                  </span>
                  <h3 className="display-heading mt-3 text-[18px] font-semibold tracking-[-0.02em] text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.5] font-medium text-ink-secondary">
                    {pillar.subtitle}
                  </p>
                  <p className="mt-3 text-[13.5px] leading-[1.6] text-ink-muted">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Editorial Previous / Next System Footer */}
      <nav
        aria-label="Adjacent systems"
        className="border-b border-line bg-mist"
      >
        <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 divide-y divide-line sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          <a
            href={serializeRoute({
              page: 'system-detail',
              projectId: prevProject.id,
            })}
            onClick={(e) =>
              handleNav(e, {
                page: 'system-detail',
                projectId: prevProject.id,
              })
            }
            className="group flex min-h-[120px] flex-col justify-between px-5 py-7 transition-colors duration-200 hover:bg-surface/70 sm:px-8 xl:px-12"
          >
            <span className="inline-flex items-center gap-2 font-mono text-[11.5px] text-ink-muted">
              <ArrowLeft
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1"
                aria-hidden="true"
              />
              <span>Previous system · {prevProject.index}</span>
            </span>
            <span className="display-heading mt-3 text-[24px] font-medium tracking-[-0.024em] text-ink">
              {prevProject.name}
            </span>
          </a>

          <a
            href={serializeRoute({
              page: 'system-detail',
              projectId: nextProject.id,
            })}
            onClick={(e) =>
              handleNav(e, {
                page: 'system-detail',
                projectId: nextProject.id,
              })
            }
            className="group flex min-h-[120px] flex-col items-end justify-between px-5 py-7 text-right transition-colors duration-200 hover:bg-surface/70 sm:px-8 xl:px-12"
          >
            <span className="inline-flex items-center gap-2 font-mono text-[11.5px] text-ink-muted">
              <span>Next system · {nextProject.index}</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
            <span className="display-heading mt-3 text-[24px] font-medium tracking-[-0.024em] text-ink">
              {nextProject.name}
            </span>
          </a>
        </div>
      </nav>
    </article>
  );
}
