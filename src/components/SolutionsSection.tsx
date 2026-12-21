import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SOLUTIONS, type SolutionId, type SolutionItem } from '../data/solutionsData';
import { ResilientImage } from './ResilientImage';

interface SolutionsSectionProps {
  onOpenDetail: (id: SolutionId) => void;
  onViewAll: () => void;
  selectedMobileId?: SolutionId;
  onSelectMobileId?: (id: SolutionId) => void;
}

const SHORT_LABELS: Record<SolutionId, string> = {
  dubbing: 'Dubbing',
  'call-center': 'Call Center',
  'sales-agent': 'Sales Agents',
  documents: 'Documents',
};

function SolutionCard({
  solution,
  onOpenDetail,
  compact = false,
}: {
  solution: SolutionItem;
  onOpenDetail: (id: SolutionId) => void;
  compact?: boolean;
}) {
  return (
    <article
      className={`group flex flex-col bg-[#FAFAFA] border border-[#E4E7EC] rounded-xl overflow-hidden transition-colors hover:border-[#D0D5DD] ${
        !compact && solution.wide ? 'lg:col-span-2' : 'lg:col-span-1'
      }`}
    >
      <div
        className={`overflow-hidden bg-[#F2F4F7] border-b border-[#E4E7EC] ${
          compact
            ? 'aspect-[16/9]'
            : solution.wide
              ? 'aspect-[16/10] sm:aspect-[16/8]'
              : 'aspect-[4/3]'
        }`}
      >
        <ResilientImage
          src={solution.image}
          alt={solution.imageAlt}
          fallbackLabel={solution.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>

      <div className="flex flex-col flex-1 p-4 sm:p-6 lg:p-8">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#667085] mb-2.5">
          <span className="font-mono tabular-nums">{solution.index}</span>
          <span aria-hidden="true">·</span>
          <span>{solution.category}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{solution.metric}</span>
        </div>

        <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#0F1419]">
          <button
            type="button"
            onClick={() => onOpenDetail(solution.id)}
            className="text-left hover:text-[#1D4ED8] transition-colors cursor-pointer"
          >
            {solution.title}
          </button>
        </h3>

        <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#475467] max-w-2xl">
          {solution.summary}
        </p>

        <ul
          className={`mt-4 pt-4 border-t border-[#E4E7EC] grid gap-y-2 gap-x-6 text-sm text-[#475467] ${
            !compact && solution.wide
              ? 'grid-cols-1 sm:grid-cols-2'
              : compact
                ? 'grid-cols-2 text-xs sm:text-sm'
                : 'grid-cols-1'
          }`}
        >
          {solution.capabilities.map((cap) => (
            <li key={cap} className="flex items-baseline gap-2">
              <span
                aria-hidden="true"
                className="text-[#98A2B3] font-mono text-xs shrink-0"
              >
                —
              </span>
              <span>{cap}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-5 sm:pt-7">
          <button
            type="button"
            onClick={() => onOpenDetail(solution.id)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1D4ED8] hover:text-[#1E40AF] underline-offset-4 hover:underline transition-colors whitespace-nowrap cursor-pointer"
          >
            View solution page
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

export function SolutionsSection({
  onOpenDetail,
  onViewAll,
  selectedMobileId,
  onSelectMobileId,
}: SolutionsSectionProps) {
  const [internalMobileId, setInternalMobileId] = useState<SolutionId>(SOLUTIONS[0].id);
  const mobileId = selectedMobileId ?? internalMobileId;
  const setMobileId = (id: SolutionId) => {
    setInternalMobileId(id);
    onSelectMobileId?.(id);
  };
  const activeMobileSolution =
    SOLUTIONS.find((s) => s.id === mobileId) ?? SOLUTIONS[0];

  return (
    <section
      id="solutions"
      className="py-8 sm:py-16 lg:py-28 border-t border-[#E4E7EC] bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 mb-5 sm:mb-10 lg:mb-14">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#1D4ED8] mb-2">
              Core capabilities
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-[-0.025em] text-[#0F1419]">
              Four focused practices built for production traffic
            </h2>
            <p className="hidden sm:block mt-4 text-base leading-relaxed text-[#475467]">
              Deploy a single module alongside your existing tools or combine
              voice, sales, and document pipelines under one security boundary.
            </p>
          </div>

          <button
            type="button"
            onClick={onViewAll}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F1419] hover:text-[#1D4ED8] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
          >
            Compare all solutions
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Mobile tabbed view (reduces vertical scroll) */}
        <div className="lg:hidden space-y-4">
          <div
            role="tablist"
            aria-label="Browse solutions"
            className="grid grid-cols-2 sm:grid-cols-4 gap-1 p-1 bg-[#E4E7EC]/60 rounded-lg"
          >
            {SOLUTIONS.map((solution) => {
              const active = solution.id === mobileId;
              return (
                <button
                  key={solution.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMobileId(solution.id)}
                  className={`px-2.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-white text-[#0F1419] shadow-xs'
                      : 'text-[#475467] hover:text-[#0F1419]'
                  }`}
                >
                  <span className="font-mono text-[10px] text-[#667085] mr-1">
                    {solution.index}
                  </span>
                  {SHORT_LABELS[solution.id]}
                </button>
              );
            })}
          </div>

          <SolutionCard
            solution={activeMobileSolution}
            onOpenDetail={onOpenDetail}
            compact
          />
        </div>

        {/* Desktop asymmetric bento grid: row 1 (2 + 1), row 2 (1 + 2) */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-6">
          {SOLUTIONS.map((solution) => (
            <SolutionCard
              key={solution.id}
              solution={solution}
              onOpenDetail={onOpenDetail}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
