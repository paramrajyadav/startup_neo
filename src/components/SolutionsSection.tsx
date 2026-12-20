import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SOLUTIONS, type SolutionId } from '../data/solutionsData';
import { ResilientImage } from './ResilientImage';

interface SolutionsSectionProps {
  onOpenDetail: (id: SolutionId) => void;
  onViewAll: () => void;
}

export function SolutionsSection({
  onOpenDetail,
  onViewAll,
}: SolutionsSectionProps) {
  return (
    <section
      id="solutions"
      className="py-14 sm:py-20 lg:py-28 border-t border-[#E4E7EC] bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-14">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#1D4ED8] mb-3">
              Core capabilities
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#0F1419]">
              Four focused practices built for production traffic
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475467]">
              Deploy a single module alongside your existing tools or combine
              voice, sales, and document pipelines under one security boundary.
            </p>
          </div>

          <button
            type="button"
            onClick={onViewAll}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F1419] hover:text-[#1D4ED8] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Compare all solutions
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Asymmetric bento grid: row 1 (2 + 1), row 2 (1 + 2) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {SOLUTIONS.map((solution) => (
            <article
              key={solution.id}
              className={`group flex flex-col bg-[#FAFAFA] border border-[#E4E7EC] rounded-xl overflow-hidden transition-colors hover:border-[#D0D5DD] ${
                solution.wide ? 'lg:col-span-2' : 'lg:col-span-1'
              }`}
            >
              <div
                className={`overflow-hidden bg-[#F2F4F7] border-b border-[#E4E7EC] ${
                  solution.wide ? 'aspect-[16/10] sm:aspect-[16/8]' : 'aspect-[4/3]'
                }`}
              >
                <ResilientImage
                  src={solution.image}
                  alt={solution.imageAlt}
                  fallbackLabel={solution.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>

              <div className="flex flex-col flex-1 p-5 sm:p-8">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#667085] mb-3">
                  <span className="font-mono tabular-nums">{solution.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{solution.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{solution.metric}</span>
                </div>

                <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#0F1419]">
                  <button
                    type="button"
                    onClick={() => onOpenDetail(solution.id)}
                    className="text-left hover:text-[#1D4ED8] transition-colors cursor-pointer"
                  >
                    {solution.title}
                  </button>
                </h3>

                <p className="mt-3 text-[15px] leading-relaxed text-[#475467] max-w-2xl">
                  {solution.summary}
                </p>

                <ul
                  className={`mt-6 pt-5 border-t border-[#E4E7EC] grid gap-y-2.5 gap-x-6 text-sm text-[#475467] ${
                    solution.wide ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
                  }`}
                >
                  {solution.capabilities.map((cap) => (
                    <li key={cap} className="flex items-baseline gap-2.5">
                      <span
                        aria-hidden="true"
                        className="text-[#98A2B3] font-mono text-xs"
                      >
                        —
                      </span>
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-7">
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
          ))}
        </div>
      </div>
    </section>
  );
}
