import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Cloud,
  Globe,
  Layers,
  MapPin,
  Server,
} from 'lucide-react';
import { INDUSTRY_ARTICLE } from '../../data/siteContent';

interface IndustryArticleSectionProps {
  onReadArticle: () => void;
}

export function IndustryArticleSection({
  onReadArticle,
}: IndustryArticleSectionProps) {
  return (
    <section className="py-20 bg-[#F7F9FC] border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#0B1220] text-white shadow-2xl border border-blue-500/20 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Visual Column: Interactive Cloud Architecture Card */}
          <div className="lg:col-span-5 relative p-7 sm:p-9 bg-gradient-to-br from-[#0B1220] via-[#14233D] to-[#1D3557] flex flex-col justify-between overflow-hidden">
            {/* Blueprint Grid Overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-20 bg-[linear-gradient(to_right,rgba(59,130,246,0.25)_1px,transparent_1px),linear-gradient(to_bottom,rgba(59,130,246,0.25)_1px,transparent_1px)] bg-[size:28px_28px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -right-16 w-64 h-64 rounded-full bg-[#3B82F6]/25 blur-3xl"
            />

            <div className="relative z-10 space-y-6">
              {/* Top Region Pill */}
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3B82F6]/20 border border-blue-400/30 text-xs font-semibold text-blue-200">
                  <Globe className="w-3.5 h-3.5 text-[#3B82F6]" aria-hidden="true" />
                  Cloud Infrastructure Milestone
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-300 bg-emerald-500/10 border border-emerald-400/20 px-2.5 py-1 rounded-md">
                  <MapPin className="w-3 h-3" aria-hidden="true" />
                  ap-south-2
                </span>
              </div>

              {/* Central AWS Cloud Hub */}
              <div className="rounded-2xl bg-[#0B1220]/80 border border-white/15 p-5 backdrop-blur-xs space-y-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-[#3B82F6] text-white flex items-center justify-center shadow-lg shadow-blue-500/30 shrink-0">
                    <Cloud className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-display text-lg font-extrabold text-white">
                      AWS Asia Pacific (Hyderabad)
                    </div>
                    <div className="text-xs text-blue-200">
                      Second AWS Infrastructure Region in India
                    </div>
                  </div>
                </div>

                {/* 3 Availability Zones Visualization */}
                <div className="grid grid-cols-3 gap-2.5 pt-2">
                  {['AZ-1', 'AZ-2', 'AZ-3'].map((az) => (
                    <div
                      key={az}
                      className="rounded-xl bg-[#14233D] border border-blue-400/20 p-2.5 text-center"
                    >
                      <Server
                        className="w-4 h-4 text-[#3B82F6] mx-auto mb-1"
                        aria-hidden="true"
                      />
                      <div className="font-mono text-[11px] font-bold text-white">
                        {az}
                      </div>
                      <div className="text-[10px] text-slate-400">Active</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Key Metric Callout */}
            <div className="relative z-10 mt-6 pt-5 border-t border-white/10 grid grid-cols-2 gap-4">
              <div>
                <div className="font-display text-xl sm:text-2xl font-extrabold text-white">
                  Rs 36,000 Cr
                </div>
                <div className="text-[11px] text-slate-300">
                  Planned investment by 2030
                </div>
              </div>
              <div>
                <div className="font-display text-xl sm:text-2xl font-extrabold text-[#3B82F6]">
                  3 AZs
                </div>
                <div className="text-[11px] text-slate-300">
                  High-availability zones
                </div>
              </div>
            </div>
          </div>

          {/* Right Editorial Column */}
          <div className="lg:col-span-7 bg-white text-[#172033] p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAF2FF] text-[#14233D] text-xs font-bold uppercase tracking-wider">
                <Layers className="w-3.5 h-3.5 text-[#3B82F6]" aria-hidden="true" />
                {INDUSTRY_ARTICLE.categoryLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold">
                <Calendar className="w-3.5 h-3.5 text-[#3B82F6]" aria-hidden="true" />
                {INDUSTRY_ARTICLE.publishedDate}
              </span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B1220] leading-tight">
              {INDUSTRY_ARTICLE.headline}
            </h2>

            <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
              {INDUSTRY_ARTICLE.excerpt}
            </p>

            <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onReadArticle}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0B1220] hover:bg-[#14233D] text-white text-sm font-bold shadow-sm transition-colors cursor-pointer"
              >
                Read Article
                <ArrowUpRight className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
              </button>

              <Link
                to="/courses/aws"
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl border border-[#3B82F6]/30 hover:bg-[#EAF2FF] text-[#14233D] text-sm font-bold transition-colors"
              >
                Explore AWS Training
                <ArrowRight className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
