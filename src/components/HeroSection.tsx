import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE, OVERVIEW_METRICS } from '../data/solutionsData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onBookClick: () => void;
  onExploreClick: () => void;
}

export function HeroSection({ onBookClick, onExploreClick }: HeroSectionProps) {
  return (
    <section id="top" className="pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-20 lg:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Balanced 2-column hero split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-medium text-[#667085] mb-4 sm:mb-5">
              Voice Dubbing · Call Centers · Sales Agents · Document Tools
            </p>

            <h1 className="font-display font-bold tracking-[-0.03em] text-[#0F1419] leading-[1.08] text-[clamp(2rem,4.2vw,3.75rem)] max-w-xl">
              Practical AI systems for everyday business operations
            </h1>

            <p className="mt-5 sm:mt-6 text-[15px] sm:text-base lg:text-[17px] leading-[1.65] text-[#475467] max-w-xl">
              Illimite Pvt Ltd builds and deploys applied AI workflows that localize
              video in dozens of languages, answer live customer calls, qualify
              inbound and outbound sales leads, and extract structured data from
              contracts, invoices, and freight packets.
            </p>

            <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-6">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Schedule Discovery Call
              </button>

              <button
                type="button"
                onClick={onExploreClick}
                className="inline-flex items-center justify-center sm:justify-start gap-2 text-sm font-medium text-[#0F1419] hover:text-[#1D4ED8] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 cursor-pointer py-2.5 sm:py-2"
              >
                Explore interactive previews
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-7 sm:mt-10 text-xs text-[#667085]">
              SOC 2 Type II compliant · GDPR ready · Zero training data retention
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[220px] sm:min-h-[380px] lg:min-h-[460px] rounded-xl overflow-hidden border border-[#E4E7EC] bg-[#F2F4F7]">
              <ResilientImage
                src={HERO_IMAGE}
                alt="Illimite Pvt Ltd architectural studio workspace with natural daylight and audio workstation"
                fallbackLabel="Illimite Pvt Ltd Studio"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column summary row below hero split */}
        <div className="mt-10 sm:mt-14 pt-8 sm:pt-10 border-t border-[#E4E7EC] grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10">
          {OVERVIEW_METRICS.map((item) => (
            <div key={item.label}>
              <p className="font-mono text-2xl sm:text-3xl font-medium tracking-tight text-[#0F1419] tabular-nums">
                {item.value}
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#0F1419]">
                {item.label}
              </p>
              <p className="mt-0.5 text-xs text-[#667085]">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
