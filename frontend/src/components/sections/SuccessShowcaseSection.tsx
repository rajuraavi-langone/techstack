import { ArrowRight } from 'lucide-react';
import {
  ALL_COURSES,
  BRAND,
  STUDENT_TESTIMONIALS,
} from '../../data/siteContent';
import { TechIcon } from '../TechIcon';

interface SuccessShowcaseSectionProps {
  onOpenEnquiry: () => void;
}

const LEARNER_BUBBLES = [
  { ...STUDENT_TESTIMONIALS[3], size: 'w-20 h-20 text-base', pos: 'top-2 left-4' },
  { ...STUDENT_TESTIMONIALS[4], size: 'w-16 h-16 text-sm', pos: 'top-6 left-28' },
  { ...STUDENT_TESTIMONIALS[0], size: 'w-14 h-14 text-xs', pos: 'top-24 left-0' },
  { ...STUDENT_TESTIMONIALS[5], size: 'w-20 h-20 text-base', pos: 'top-24 left-16' },
  { ...STUDENT_TESTIMONIALS[6], size: 'w-16 h-16 text-sm', pos: 'top-28 left-40' },
  { ...STUDENT_TESTIMONIALS[1], size: 'w-16 h-16 text-sm', pos: 'bottom-6 left-6' },
  { ...STUDENT_TESTIMONIALS[2], size: 'w-14 h-14 text-xs', pos: 'bottom-2 left-28' },
];

const TECH_BUBBLES = [
  { course: ALL_COURSES[0], size: 'w-20 h-20', pos: 'top-2 right-6' },
  { course: ALL_COURSES[1], size: 'w-16 h-16', pos: 'top-8 right-28' },
  { course: ALL_COURSES[2], size: 'w-16 h-16', pos: 'top-24 right-0' },
  { course: ALL_COURSES[3], size: 'w-20 h-20', pos: 'top-24 right-20' },
  { course: ALL_COURSES[4], size: 'w-14 h-14', pos: 'top-28 right-44' },
  { course: ALL_COURSES[5], size: 'w-20 h-20', pos: 'bottom-4 right-8' },
  { course: ALL_COURSES[6], size: 'w-16 h-16', pos: 'bottom-2 right-32' },
];

export function SuccessShowcaseSection({
  onOpenEnquiry,
}: SuccessShowcaseSectionProps) {
  const scrollToTestimonials = () => {
    document
      .getElementById('testimonials')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0B1220] via-[#14233D] to-[#1D3557] text-white">
      {/* Top Electric-Blue Accent Strip */}
      <div className="bg-gradient-to-r from-[#14233D] via-[#3B82F6] to-[#2563EB] py-3 px-4 sm:px-6 lg:px-8 border-b border-white/15">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs sm:text-sm font-bold tracking-wide text-white text-center sm:text-left">
            {BRAND.trustIndicators[0]} • {BRAND.trustIndicators[1]}
          </p>
          <button
            type="button"
            onClick={onOpenEnquiry}
            className="px-4 py-1.5 rounded-lg bg-white hover:bg-[#EAF2FF] text-[#14233D] text-xs font-bold shadow-sm transition-colors cursor-pointer shrink-0"
          >
            Get Skilled Today
          </button>
        </div>
      </div>

      {/* Main 3-Zone Cluster Showcase */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Cluster: Authentic Learner Monogram Bubbles */}
          <div className="lg:col-span-3 relative h-64 hidden lg:block">
            {LEARNER_BUBBLES.map((student) => (
              <div
                key={student.id}
                title={`${student.name} — ${student.roleLabel}`}
                className={`absolute ${student.pos} ${student.size} rounded-full bg-gradient-to-br from-[#3B82F6] to-[#1D4ED8] border-2 border-white/80 shadow-xl flex flex-col items-center justify-center text-white font-display font-bold hover:scale-110 transition-transform cursor-default`}
              >
                <span>{student.initials}</span>
                <span className="text-[9px] font-medium text-blue-100 truncate max-w-[80%]">
                  {student.name.split(' ')[0]}
                </span>
              </div>
            ))}
          </div>

          {/* Center Focal Copy & CTAs */}
          <div className="lg:col-span-6 text-center space-y-5 px-2">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold uppercase tracking-widest text-[#EAF2FF]">
              Learner Impact
            </span>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight leading-[1.12] text-white">
              Learn more about the success stories of our learners
            </h2>

            <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
              {BRAND.trustIndicators[0]}. Discover how IT and non-IT
              professionals built strong fundamentals through live online
              batches and real-time projects.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={onOpenEnquiry}
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#3B82F6] hover:bg-blue-600 text-white font-bold text-sm shadow-lg shadow-blue-500/30 transition-all cursor-pointer"
              >
                Enquire Now
              </button>

              <button
                type="button"
                onClick={scrollToTestimonials}
                className="inline-flex items-center justify-center gap-1.5 px-6 py-3 rounded-full bg-transparent hover:bg-white/10 border border-[#3B82F6] text-blue-200 hover:text-white font-semibold text-sm transition-all cursor-pointer"
              >
                Read success stories
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Cluster: 7 Core Technology Bubbles */}
          <div className="lg:col-span-3 relative h-64 hidden lg:block">
            {TECH_BUBBLES.map(({ course, size, pos }) => (
              <div
                key={course.slug}
                title={course.courseTitle}
                className={`absolute ${pos} ${size} rounded-full bg-white border-2 border-[#EAF2FF] shadow-xl flex flex-col items-center justify-center text-[#14233D] hover:scale-110 transition-transform`}
              >
                <TechIcon
                  iconKey={course.iconKey}
                  className="w-6 h-6 text-[#3B82F6]"
                />
                <span className="mt-0.5 text-[10px] font-bold tracking-tight">
                  {course.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
