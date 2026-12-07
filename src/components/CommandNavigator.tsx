import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CornerDownLeft, Search, X } from 'lucide-react';
import { PROJECTS } from '../content/portfolio';
import { buildSearchIndex, filterSearchEntries, type SearchEntry } from '../lib/search';
import type { SiteRoute } from '../lib/routes';

interface CommandNavigatorProps {
  readonly open: boolean;
  readonly onClose: () => void;
  readonly onNavigate: (route: SiteRoute, sectionId?: string) => void;
}

const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const;

export function CommandNavigator({
  open,
  onClose,
  onNavigate,
}: CommandNavigatorProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const allEntries = useMemo(() => buildSearchIndex(PROJECTS), []);
  const results = useMemo(
    () => filterSearchEntries(allEntries, query),
    [allEntries, query],
  );

  useEffect(() => {
    if (!open) {
      setQuery('');
      setActiveIndex(0);
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const activeEl = listRef.current?.querySelector<HTMLElement>(
      `[data-result-index="${activeIndex}"]`,
    );
    activeEl?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, open]);

  const handleSelect = (entry: SearchEntry) => {
    onClose();
    onNavigate(entry.route, entry.sectionId);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
      return;
    }
    if (results.length === 0) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const chosen = results[activeIndex];
      if (chosen) handleSelect(chosen);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Architectural index navigator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
          onKeyDown={handleKeyDown}
          className="no-print fixed inset-0 z-50 flex items-start justify-center bg-ink/35 px-4 pt-[10vh] backdrop-blur-[5px] sm:px-6"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.985 }}
            transition={{ duration: 0.24, ease: ARCHITECTURAL_EASE }}
            className="w-full max-w-[640px] overflow-hidden rounded-[8px] border border-line-strong bg-surface shadow-[0_28px_80px_rgba(17,19,18,0.18)]"
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-3 border-b border-line px-4 sm:px-5">
              <Search className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                role="combobox"
                aria-expanded="true"
                aria-controls="command-navigator-list"
                aria-activedescendant={
                  results[activeIndex] ? `cmd-opt-${results[activeIndex].id}` : undefined
                }
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Jump to a system, chapter, or integration..."
                className="h-[56px] w-full bg-transparent text-[15px] text-ink placeholder:text-ink-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigator"
                className="grid h-[44px] w-[44px] shrink-0 cursor-pointer place-items-center rounded-[4px] text-ink-muted transition-colors duration-150 hover:bg-mist hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Results List */}
            <div
              id="command-navigator-list"
              ref={listRef}
              role="listbox"
              className="max-h-[min(56vh,420px)] overflow-y-auto p-2"
            >
              {results.length === 0 ? (
                <div className="px-4 py-10 text-center">
                  <p className="text-[14.5px] font-medium text-ink">
                    No matching system or monograph chapter.
                  </p>
                  <p className="mt-1 font-mono text-[12px] text-ink-muted">
                    Try &ldquo;PenSuite&rdquo;, &ldquo;HMOS&rdquo;, &ldquo;Securenetes&rdquo;, or &ldquo;Admission gate&rdquo;.
                  </p>
                </div>
              ) : (
                results.map((entry, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={entry.id}
                      id={`cmd-opt-${entry.id}`}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      data-result-index={idx}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => handleSelect(entry)}
                      className={`group relative flex min-h-[54px] w-full cursor-pointer items-center justify-between gap-4 rounded-[5px] px-3.5 py-2.5 text-left transition-colors duration-150 ${
                        isActive ? 'bg-canvas text-ink' : 'text-ink-secondary hover:bg-canvas/70'
                      }`}
                    >
                      {isActive && (
                        <span
                          aria-hidden="true"
                          style={{ backgroundColor: entry.accentHex }}
                          className="pointer-events-none absolute top-2 bottom-2 left-0 w-[2px] rounded-full"
                        />
                      )}

                      <div className="flex min-w-0 items-baseline gap-3">
                        <span
                          style={isActive ? { color: entry.accentHex } : undefined}
                          className="w-[38px] shrink-0 font-mono text-[11px] tabular-nums text-ink-muted"
                        >
                          {entry.indexLabel}
                        </span>
                        <div className="min-w-0">
                          <div className="truncate text-[14.5px] font-medium text-ink">
                            {entry.title}
                          </div>
                          <div className="truncate text-[12.5px] text-ink-muted">
                            {entry.subtitle}
                          </div>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2.5">
                        <span className="font-mono text-[10.5px] tracking-[0.06em] text-ink-muted">
                          {entry.category}
                        </span>
                        <ArrowRight
                          className={`h-3.5 w-3.5 transition-transform duration-150 ${
                            isActive
                              ? 'translate-x-0.5 text-ink'
                              : 'text-line-strong'
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Quiet Keyboard Legend Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-canvas px-4 py-2.5 font-mono text-[11px] text-ink-muted sm:px-5">
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <kbd className="rounded-[3px] border border-line-strong bg-surface px-1.5 py-0.5 text-[10px] text-ink">
                    ↑↓
                  </kbd>
                  <span>Navigate</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <kbd className="inline-flex items-center rounded-[3px] border border-line-strong bg-surface px-1.5 py-0.5 text-[10px] text-ink">
                    <CornerDownLeft className="h-2.5 w-2.5" aria-hidden="true" />
                  </kbd>
                  <span>Open</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <kbd className="rounded-[3px] border border-line-strong bg-surface px-1.5 py-0.5 text-[10px] text-ink">
                    Esc
                  </kbd>
                  <span>Close</span>
                </span>
              </div>
              <span className="tabular-nums">{results.length} entries</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
