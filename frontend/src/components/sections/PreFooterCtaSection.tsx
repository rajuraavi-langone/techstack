import {
  Award,
  CheckCircle2,
  GraduationCap,
  Headphones,
  MonitorPlay,
  PhoneCall,
} from 'lucide-react';
import { BRAND } from '../../data/siteContent';

interface PreFooterCtaSectionProps {
  onOpenEnquiry: () => void;
}

export function PreFooterCtaSection({
  onOpenEnquiry,
}: PreFooterCtaSectionProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#14233D] via-[#1D4ED8] to-[#3B82F6] text-white">
      {/* Subtle Grid & Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-15 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:36px_36px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Side: Bold Headline + Copy + White Callback Button */}
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight leading-[1.12] text-white">
              Learn from Industry Experts.
              <span className="block text-[#EAF2FF] mt-1">
                Master Your Passion.
              </span>
            </h2>

            <p className="text-sm sm:text-base text-blue-100 max-w-xl leading-relaxed">
              We don&apos;t settle or let you settle for nothing less than the
              BEST. Join online classes with batches, real-time partner
              projects, 24/7 support, and interview assistance.
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenEnquiry}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-white hover:bg-[#EAF2FF] text-[#14233D] font-bold text-sm sm:text-base shadow-xl transition-all cursor-pointer"
              >
                <PhoneCall
                  className="w-4 h-4 text-[#3B82F6]"
                  aria-hidden="true"
                />
                Request a Callback
              </button>

              <a
                href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-white/95 hover:text-white underline underline-offset-4"
              >
                Call {BRAND.phone}
              </a>
            </div>
          </div>

          {/* Right Side: Authentic Institute Highlights Composition */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#0B1220]/85 backdrop-blur-md border border-white/20 p-6 shadow-2xl space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-white/10">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#3B82F6] text-white shrink-0">
                  <GraduationCap className="w-6 h-6" aria-hidden="true" />
                </span>
                <div>
                  <div className="font-display font-bold text-base text-white">
                    {BRAND.name}
                  </div>
                  <div className="text-xs text-blue-200">
                    3000+ Trained and 2000+ Got Better Jobs
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-xl bg-white/5 border border-white/10 p-3 flex items-center gap-2.5">
                  <MonitorPlay
                    className="w-4 h-4 text-[#3B82F6] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-medium text-slate-100">
                    Online classes with batches
                  </span>
                </div>

                <div className="rounded-xl bg-white/5 border border-white/10 p-3 flex items-center gap-2.5">
                  <Headphones
                    className="w-4 h-4 text-[#3B82F6] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-medium text-slate-100">
                    24/7 Live Support
                  </span>
                </div>

                <div className="rounded-xl bg-white/5 border border-white/10 p-3 flex items-center gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-emerald-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-medium text-slate-100">
                    Real time projects
                  </span>
                </div>

                <div className="rounded-xl bg-white/5 border border-white/10 p-3 flex items-center gap-2.5">
                  <Award
                    className="w-4 h-4 text-emerald-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-medium text-slate-100">
                    Interviews &amp; Job Support
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
