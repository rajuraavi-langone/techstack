import { useState } from 'react';
import { PenLine, PhoneCall, Quote, Star } from 'lucide-react';
import {
  BRAND,
  REVIEW_CTA,
  STUDENT_TESTIMONIALS,
  type Testimonial,
} from '../../data/siteContent';
import { ModalDialog } from '../ModalDialog';

interface TestimonialsSectionProps {
  onOpenReview: () => void;
}

const CARD_THEMES = [
  'from-[#0B1220] via-[#14233D] to-[#1D4ED8]',
  'from-[#14233D] via-[#1E3A8A] to-[#2563EB]',
  'from-[#0F172A] via-[#172554] to-[#0284C7]',
  'from-[#0B1220] via-[#1E293B] to-[#3B82F6]',
  'from-[#172554] via-[#1D4ED8] to-[#0EA5E9]',
  'from-[#0B1220] via-[#14233D] to-[#0369A1]',
  'from-[#1E293B] via-[#14233D] to-[#2563EB]',
];

export function TestimonialsSection({ onOpenReview }: TestimonialsSectionProps) {
  const [selectedReview, setSelectedReview] = useState<Testimonial | null>(null);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="testimonials" className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#3B82F6] tracking-tight">
            What are our students saying?
          </h2>
          <p className="mt-2.5 text-sm sm:text-base font-semibold text-[#0B1220]">
            Student Voices: Candid Reviews on Institute Experience and
            Curriculum
          </p>
        </div>
      </div>

      {/* Continuous Auto-Scrolling Student Testimonials Marquee */}
      <div className="relative py-2">
        {/* Left & Right Edge Fade Masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-28 bg-gradient-to-r from-white to-transparent z-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-28 bg-gradient-to-l from-white to-transparent z-20"
        />

        <div className="flex w-max gap-6 animate-[marquee_42s_linear_infinite] hover:[animation-play-state:paused]">
          {[...STUDENT_TESTIMONIALS, ...STUDENT_TESTIMONIALS].map((item, idx) => {
            const gradient =
              CARD_THEMES[(idx % STUDENT_TESTIMONIALS.length) % CARD_THEMES.length];

            return (
              <button
                key={`${item.id}-${idx}`}
                type="button"
                onClick={() => setSelectedReview(item)}
                className={`group relative shrink-0 w-[320px] sm:w-[360px] text-left rounded-2xl bg-gradient-to-br ${gradient} text-white p-5 shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col justify-between min-h-[215px] cursor-pointer`}
              >
                {/* Subtle Grid Texture */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_1px_1px,#ffffff_1px,transparent_0)] bg-[size:16px_16px]"
                />

                {/* Top Row: Brand Pill + Course Tag */}
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-white/15 border border-white/20 text-[10px] font-bold tracking-wider uppercase text-[#EAF2FF]">
                    {BRAND.name}
                  </span>
                  {item.courseTag ? (
                    <span className="px-2.5 py-0.5 rounded-full bg-[#3B82F6] text-white text-[10px] font-bold">
                      {item.courseTag}
                    </span>
                  ) : (
                    <Quote
                      className="w-4 h-4 text-blue-200/70"
                      aria-hidden="true"
                    />
                  )}
                </div>

                {/* Middle: Bold Editorial Quote Preview */}
                <div className="relative z-10 my-4">
                  <p className="font-display text-sm sm:text-[15px] font-bold leading-snug text-white line-clamp-3">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                {/* Bottom: Student Monogram + Name + 5-Star Rating */}
                <div className="relative z-10 flex items-center justify-between gap-2 pt-3 border-t border-white/15">
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white text-[#0B1220] font-display font-extrabold text-[11px] shrink-0"
                    >
                      {item.initials}
                    </span>
                    <div>
                      <div className="font-display font-bold text-xs text-white">
                        {item.name}
                      </div>
                      <div className="text-[11px] text-blue-200">
                        {item.roleLabel}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="w-3 h-3 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Action Buttons Below Marquee */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={scrollToContact}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#3B82F6] hover:bg-blue-600 text-white font-bold text-sm shadow-lg shadow-blue-500/25 transition-all cursor-pointer"
          >
            <PhoneCall className="w-4 h-4" aria-hidden="true" />
            Request a Callback
          </button>

          <button
            type="button"
            onClick={onOpenReview}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-[#3B82F6]/40 hover:bg-[#EAF2FF] text-[#14233D] font-bold text-sm transition-colors cursor-pointer"
          >
            <PenLine className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
            Write a Review
          </button>
        </div>

        {/* Preserved Student Review CTA Banner */}
        <div className="mt-14 rounded-3xl bg-gradient-to-r from-[#0B1220] via-[#14233D] to-[#1D3557] text-white p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl border border-blue-500/20">
          <div className="max-w-2xl">
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold">
              {REVIEW_CTA.headline}
            </h3>
            <p className="mt-2 text-slate-300 text-sm sm:text-base leading-relaxed">
              {REVIEW_CTA.description}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenReview}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#3B82F6] hover:bg-blue-600 text-white font-bold text-sm shrink-0 shadow-lg shadow-blue-500/30 transition-all cursor-pointer"
          >
            <PenLine className="w-4 h-4" aria-hidden="true" />
            {REVIEW_CTA.buttonLabel}
          </button>
        </div>
      </div>

      {/* Full Review Reader Modal */}
      <ModalDialog
        open={Boolean(selectedReview)}
        onClose={() => setSelectedReview(null)}
        title={selectedReview ? selectedReview.name : ''}
        subtitle={selectedReview ? selectedReview.roleLabel : undefined}
      >
        {selectedReview && (
          <div className="space-y-4">
            <div className="flex items-center gap-1 text-amber-400" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, starIdx) => (
                <Star
                  key={starIdx}
                  className="w-4 h-4 fill-amber-400 text-amber-400"
                />
              ))}
            </div>
            <blockquote className="text-base text-slate-700 leading-relaxed">
              &ldquo;{selectedReview.quote}&rdquo;
            </blockquote>
          </div>
        )}
      </ModalDialog>
    </section>
  );
}
