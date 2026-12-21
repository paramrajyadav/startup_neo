import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SOLUTIONS, SOLUTION_DETAILS, type SolutionId, type SolutionItem } from '../data/solutionsData';
import { ResilientImage } from '../components/ResilientImage';
import type { Route } from '../utils/router';

interface SolutionsPageProps {
  onNavigate: (route: Route) => void;
}

type MobileSolutionsTab = SolutionId | 'compare';

const MOBILE_LABELS: Record<SolutionId, string> = {
  dubbing: 'Dubbing',
  'call-center': 'Call Center',
  'sales-agent': 'Sales',
  documents: 'Documents',
};

function SolutionRowCard({
  solution,
  reverse = false,
  onOpenDetail,
  onNavigate,
}: {
  solution: SolutionItem;
  reverse?: boolean;
  onOpenDetail: (id: SolutionId) => void;
  onNavigate: (route: Route) => void;
}) {
  const detail = SOLUTION_DETAILS[solution.id];
  return (
    <article className="grid grid-cols-1 lg:grid-cols-12 bg-white border border-[#E4E7EC] rounded-xl overflow-hidden items-stretch">
      <div className={`lg:col-span-6 bg-[#F2F4F7] ${reverse ? 'lg:order-2' : ''}`}>
        <ResilientImage
          src={solution.image}
          alt={solution.imageAlt}
          fallbackLabel={solution.title}
          className="w-full h-full aspect-[16/9] lg:aspect-auto lg:min-h-[380px] object-cover"
        />
      </div>

      <div
        className={`lg:col-span-6 p-5 sm:p-7 lg:p-10 flex flex-col justify-between ${
          reverse ? 'lg:order-1' : ''
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#667085] mb-3">
            <span className="font-mono tabular-nums">{solution.index}</span>
            <span aria-hidden="true">·</span>
            <span>{solution.category}</span>
            <span aria-hidden="true">·</span>
            <span>{detail.deploymentTime} rollout</span>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#0F1419]">
            {solution.title}
          </h2>

          <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#475467]">
            {detail.overview}
          </p>

          <div className="mt-5 pt-4 border-t border-[#E4E7EC] grid grid-cols-3 gap-3 sm:gap-4">
            {detail.stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-mono text-base sm:text-xl font-medium text-[#0F1419] tabular-nums leading-tight">
                  {stat.value}
                </p>
                <p className="text-[11px] sm:text-xs text-[#667085] mt-1 leading-snug">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <ul className="mt-5 pt-4 border-t border-[#E4E7EC] grid grid-cols-2 gap-y-2 gap-x-4 text-xs sm:text-sm text-[#475467]">
            {solution.capabilities.map((cap) => (
              <li key={cap} className="flex items-baseline gap-2">
                <span aria-hidden="true" className="text-[#98A2B3] font-mono text-xs shrink-0">
                  —
                </span>
                <span>{cap}</span>
              </li>
            ))}
          </ul>

          {solution.id === 'call-center' && (
            <div className="mt-4 pt-4 border-t border-[#E4E7EC] grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <p className="font-medium text-[#0F1419]">
                  02.A · Agent Training
                </p>
                <p className="text-[#667085] mt-0.5 leading-relaxed">
                  Roleplay call simulator for onboarding and objection coaching.
                </p>
              </div>
              <div>
                <p className="font-medium text-[#0F1419]">
                  02.B · Voice & SOP Assessment
                </p>
                <p className="text-[#667085] mt-0.5 leading-relaxed">
                  Automated QA auditing every call against SOPs and rules.
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-5">
          <button
            type="button"
            onClick={() => onOpenDetail(solution.id)}
            className="inline-flex items-center justify-center gap-1.5 px-5 py-3 sm:py-2.5 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            View full details
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() =>
              onNavigate({ page: 'contact', preselected: solution.id })
            }
            className="py-2 sm:py-0 text-sm font-medium text-[#0F1419] hover:text-[#1D4ED8] underline-offset-4 hover:underline transition-colors whitespace-nowrap cursor-pointer text-center"
          >
            Request scoping call
          </button>
        </div>
      </div>
    </article>
  );
}

export function SolutionsPage({ onNavigate }: SolutionsPageProps) {
  const [mobileTab, setMobileTab] = useState<MobileSolutionsTab>('dubbing');
  const openDetail = (id: SolutionId) =>
    onNavigate({ page: 'solution-detail', solutionId: id });
  const activeMobileSolution =
    SOLUTIONS.find((s) => s.id === mobileTab) ?? SOLUTIONS[0];

  return (
    <div className="bg-[#FAFAFA]">
      {/* Page header */}
      <section className="pt-8 pb-8 sm:pt-14 sm:pb-12 lg:pt-20 lg:pb-16 border-b border-[#E4E7EC] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <p className="text-sm font-medium text-[#1D4ED8] mb-2.5 sm:mb-3">
            Solutions overview
          </p>
          <h1 className="font-display font-bold tracking-[-0.03em] text-[#0F1419] leading-[1.08] text-[clamp(1.85rem,4vw,3.5rem)] max-w-3xl">
            Four applied AI practices built for real business workflows
          </h1>
          <p className="mt-4 sm:mt-5 text-[15px] sm:text-base lg:text-[17px] leading-[1.65] text-[#475467] max-w-2xl">
            Start with one focused problem—multilingual dubbing, live call
            triage, lead qualification, or invoice intake—and integrate it
            directly with the telephony, CRM, and ERP systems your team already
            runs.
          </p>

          {/* Mobile compact tabs (4 solutions + Compare table) */}
          <div
            role="tablist"
            aria-label="Browse solutions"
            className="mt-6 lg:hidden flex flex-wrap gap-1 p-1 bg-[#E4E7EC]/60 rounded-lg"
          >
            {SOLUTIONS.map((solution) => {
              const active = mobileTab === solution.id;
              return (
                <button
                  key={solution.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMobileTab(solution.id)}
                  className={`flex-1 min-w-[28%] px-2.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-white text-[#0F1419] shadow-xs'
                      : 'text-[#475467] hover:text-[#0F1419]'
                  }`}
                >
                  {MOBILE_LABELS[solution.id]}
                </button>
              );
            })}
            <button
              type="button"
              role="tab"
              aria-selected={mobileTab === 'compare'}
              onClick={() => setMobileTab('compare')}
              className={`flex-1 min-w-[28%] px-2.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                mobileTab === 'compare'
                  ? 'bg-white text-[#0F1419] shadow-xs'
                  : 'text-[#475467] hover:text-[#0F1419]'
              }`}
            >
              Compare
            </button>
          </div>
        </div>
      </section>

      {/* Mobile tabbed single view */}
      {mobileTab !== 'compare' && (
        <section className="py-6 sm:py-10 lg:hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <SolutionRowCard
              solution={activeMobileSolution}
              onOpenDetail={openDetail}
              onNavigate={onNavigate}
            />
          </div>
        </section>
      )}

      {/* Desktop detailed alternating solution list */}
      <section className="hidden lg:block py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-12">
          {SOLUTIONS.map((solution, idx) => (
            <SolutionRowCard
              key={solution.id}
              solution={solution}
              reverse={idx % 2 === 1}
              onOpenDetail={openDetail}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </section>

      {/* Side-by-side comparison matrix */}
      <section
        className={`py-8 sm:py-16 lg:py-24 border-t border-[#E4E7EC] bg-white ${
          mobileTab === 'compare' ? 'block' : 'hidden lg:block'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl mb-6 sm:mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#0F1419]">
              Deployment comparison
            </h2>
            <p className="mt-2 text-sm text-[#475467]">
              Typical rollout timelines, supported input channels, and usage
              pricing units across all four practices.
            </p>
            <p className="mt-2 text-xs text-[#667085] md:hidden">
              Swipe horizontally to compare all columns →
            </p>
          </div>

          <div className="overflow-x-auto border border-[#E4E7EC] rounded-xl">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-[#E4E7EC] bg-[#FAFAFA] text-xs font-medium text-[#667085]">
                  <th className="py-3.5 px-5">Practice</th>
                  <th className="py-3.5 px-5">Typical rollout</th>
                  <th className="py-3.5 px-5">Channels & formats</th>
                  <th className="py-3.5 px-5">Primary systems</th>
                  <th className="py-3.5 px-5">Billing unit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4E7EC] text-sm">
                {SOLUTIONS.map((solution) => {
                  const detail = SOLUTION_DETAILS[solution.id];
                  return (
                    <tr key={solution.id} className="hover:bg-[#FAFAFA]">
                      <td className="py-4 px-5 font-medium text-[#0F1419]">
                        <button
                          type="button"
                          onClick={() => openDetail(solution.id)}
                          className="hover:text-[#1D4ED8] underline-offset-4 hover:underline transition-colors cursor-pointer text-left"
                        >
                          {solution.title}
                        </button>
                      </td>
                      <td className="py-4 px-5 font-mono text-xs text-[#475467] tabular-nums">
                        {detail.deploymentTime}
                      </td>
                      <td className="py-4 px-5 text-[#475467]">
                        {detail.primaryChannels}
                      </td>
                      <td className="py-4 px-5 text-[#475467]">
                        {detail.erpCrmFit}
                      </td>
                      <td className="py-4 px-5 text-[#475467]">
                        {detail.billingModel}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
