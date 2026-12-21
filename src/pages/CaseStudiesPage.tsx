import { useState, type KeyboardEvent } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { CASE_STUDIES_EXTENDED, type SolutionId } from '../data/solutionsData';
import type { Route } from '../utils/router';

interface CaseStudiesPageProps {
  onNavigate: (route: Route) => void;
}

type FilterOption = 'all' | SolutionId;

const FILTER_OPTIONS: { id: FilterOption; label: string }[] = [
  { id: 'all', label: 'All engagements' },
  { id: 'documents', label: 'Documents & Call Center' },
  { id: 'dubbing', label: 'Voice Dubbing' },
  { id: 'sales-agent', label: 'Sales Agents' },
];

export function CaseStudiesPage({ onNavigate }: CaseStudiesPageProps) {
  const [filter, setFilter] = useState<FilterOption>('all');
  const [expandedMetrics, setExpandedMetrics] = useState<Record<string, boolean>>({});

  const visibleStudies =
    filter === 'all'
      ? CASE_STUDIES_EXTENDED
      : CASE_STUDIES_EXTENDED.filter((item) => item.solutionId === filter);

  const toggleMetrics = (id: string) => {
    setExpandedMetrics((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleFilterKeyDown = (event: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    const nextIdx = (idx + delta + FILTER_OPTIONS.length) % FILTER_OPTIONS.length;
    const nextOpt = FILTER_OPTIONS[nextIdx];
    setFilter(nextOpt.id);
    document.getElementById(`cs-tab-${nextOpt.id}`)?.focus();
  };

  return (
    <div className="bg-[#FAFAFA]">
      <section className="pt-8 pb-8 sm:pt-14 sm:pb-12 lg:pt-20 lg:pb-16 border-b border-[#E4E7EC] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <p className="text-sm font-medium text-[#1D4ED8] mb-2.5 sm:mb-3">
            Case studies
          </p>
          <h1 className="font-display font-bold tracking-[-0.03em] text-[#0F1419] leading-[1.08] text-[clamp(1.85rem,4vw,3.5rem)] max-w-3xl">
            Documented outcomes across logistics, media, and distribution
          </h1>
          <p className="mt-4 sm:mt-5 text-[15px] sm:text-base lg:text-[17px] leading-[1.65] text-[#475467] max-w-2xl">
            Before-and-after measurements recorded during live production
            rollouts over 30 to 90 days.
          </p>

          {/* Mobile dropdown filter (saves vertical space) */}
          <div className="mt-6 sm:hidden">
            <label
              htmlFor="cs-mobile-filter"
              className="block text-xs font-medium text-[#667085] mb-1.5"
            >
              Filter engagement
            </label>
            <select
              id="cs-mobile-filter"
              value={filter}
              onChange={(e) => setFilter(e.target.value as FilterOption)}
              className="w-full px-3.5 py-2.5 text-base font-medium text-[#0F1419] bg-[#FAFAFA] border border-[#D0D5DD] rounded-lg"
            >
              {FILTER_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Desktop / tablet segmented tabs */}
          <div
            role="tablist"
            aria-label="Filter case studies"
            className="mt-7 sm:mt-8 hidden sm:inline-flex flex-wrap gap-1 p-1 bg-[#E4E7EC]/60 rounded-lg"
          >
            {FILTER_OPTIONS.map((opt, idx) => (
              <button
                key={opt.id}
                id={`cs-tab-${opt.id}`}
                type="button"
                role="tab"
                aria-selected={filter === opt.id}
                aria-controls="case-studies-panel"
                tabIndex={filter === opt.id ? 0 : -1}
                onClick={() => setFilter(opt.id)}
                onKeyDown={(e) => handleFilterKeyDown(e, idx)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors text-center leading-tight cursor-pointer ${
                  filter === opt.id
                    ? 'bg-white text-[#0F1419] shadow-xs'
                    : 'text-[#475467] hover:text-[#0F1419]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section
        id="case-studies-panel"
        role="tabpanel"
        aria-labelledby={`cs-tab-${filter}`}
        className="py-8 sm:py-16 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-6 sm:space-y-10">
          {visibleStudies.map((study) => {
            const metricsOpen = Boolean(expandedMetrics[study.id]);
            return (
              <article
                key={study.id}
                className="bg-white border border-[#E4E7EC] rounded-xl p-5 sm:p-7 lg:p-10"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12">
                  {/* Summary side */}
                  <div className="lg:col-span-5 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#667085] mb-3 sm:mb-4">
                        <span className="font-medium text-[#0F1419]">
                          {study.company}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{study.industry}</span>
                      </div>

                      <p className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#0F1419] tabular-nums">
                        {study.headlineMetric}
                      </p>
                      <p className="mt-1.5 sm:mt-2 text-sm font-medium text-[#1D4ED8]">
                        {study.timeframe}
                      </p>
                      <p className="mt-1.5 text-xs text-[#667085]">
                        {study.solutionUsed}
                      </p>
                    </div>

                    <div className="mt-5 sm:mt-8 pt-4 sm:pt-6 border-t border-[#E4E7EC]">
                      <p className="text-xs text-[#667085] mb-1">Systems connected</p>
                      <p className="text-sm text-[#0F1419]">{study.stack}</p>
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate({
                            page: 'solution-detail',
                            solutionId: study.solutionId,
                          })
                        }
                        className="mt-4 sm:mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#1D4ED8] hover:text-[#1E40AF] underline-offset-4 hover:underline transition-colors cursor-pointer"
                      >
                        Inspect this solution
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Narrative + collapsible before/after table */}
                  <div className="lg:col-span-7 flex flex-col justify-between gap-5 sm:gap-8">
                    <div className="space-y-3 sm:space-y-4 text-sm sm:text-[15px] leading-relaxed text-[#475467]">
                      <p>{study.challenge}</p>
                      <p>{study.outcome}</p>
                    </div>

                    <div>
                      <button
                        type="button"
                        aria-expanded={metricsOpen}
                        onClick={() => toggleMetrics(study.id)}
                        className="sm:hidden w-full flex items-center justify-between px-4 py-2.5 text-xs font-semibold text-[#0F1419] bg-[#FAFAFA] border border-[#E4E7EC] rounded-lg cursor-pointer"
                      >
                        <span>
                          {metricsOpen ? 'Hide' : 'View'} before & after metrics
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#667085] transition-transform duration-150 ${
                            metricsOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      <div
                        className={`overflow-x-auto border border-[#E4E7EC] rounded-lg mt-2 sm:mt-0 ${
                          metricsOpen ? 'block' : 'hidden sm:block'
                        }`}
                      >
                        <table className="w-full min-w-[420px] text-left border-collapse text-sm">
                          <thead>
                            <tr className="border-b border-[#E4E7EC] bg-[#FAFAFA] text-xs font-medium text-[#667085]">
                              <th className="py-2.5 px-4">Measured metric</th>
                              <th className="py-2.5 px-4">Before</th>
                              <th className="py-2.5 px-4">After rollout</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#E4E7EC]">
                            {study.beforeAfter.map((row) => (
                              <tr key={row.metric}>
                                <td className="py-3 px-4 text-[#0F1419] font-medium">
                                  {row.metric}
                                </td>
                                <td className="py-3 px-4 text-[#667085] font-mono text-xs tabular-nums">
                                  {row.before}
                                </td>
                                <td className="py-3 px-4 text-[#1D4ED8] font-mono text-xs font-medium tabular-nums">
                                  {row.after}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <blockquote className="pt-4 sm:pt-5 border-t border-[#E4E7EC]">
                      <p className="text-sm sm:text-base leading-relaxed text-[#0F1419]">
                        “{study.quote}”
                      </p>
                      <footer className="mt-2.5 text-xs text-[#667085]">
                        <span className="font-medium text-[#0F1419]">
                          {study.author}
                        </span>
                        <span aria-hidden="true"> · </span>
                        <span>{study.role}</span>
                      </footer>
                    </blockquote>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA band */}
      <section className="py-10 sm:py-16 border-t border-[#E4E7EC] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#0F1419]">
              Want to benchmark your own workflow?
            </h2>
            <p className="mt-1.5 text-sm text-[#475467]">
              Send anonymized sample packets or call recordings for a baseline
              accuracy readout.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'contact' })}
            className="w-full sm:w-auto px-6 py-3 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer text-center"
          >
            Schedule Discovery Call
          </button>
        </div>
      </section>
    </div>
  );
}
