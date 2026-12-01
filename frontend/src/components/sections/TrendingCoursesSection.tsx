import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Code2,
  Globe,
  Headphones,
  MessageSquare,
  Users,
} from 'lucide-react';
import { TRENDING_COURSES, type CourseCategory } from '../../data/siteContent';
import { TechIcon } from '../TechIcon';

interface TrendingCoursesSectionProps {
  onOpenEnquiry: (courseName: string) => void;
}

const BANNER_STYLES: Record<CourseCategory['slug'], { bg: string; accent: string }> = {
  aws: {
    bg: 'from-[#F08C3A] to-[#E67422]',
    accent: 'from-[#F43F5E] to-[#FB7185]',
  },
  devops: {
    bg: 'from-[#3B82F6] to-[#2563EB]',
    accent: 'from-[#2563EB] to-[#3B82F6]',
  },
  java: {
    bg: 'from-[#9366CC] to-[#7C4DFF]',
    accent: 'from-[#EC4899] to-[#F97316]',
  },
  azure: {
    bg: 'from-[#38A3C7] to-[#0284C7]',
    accent: 'from-[#0284C7] to-[#38BDF8]',
  },
  'full-stack': {
    bg: 'from-[#EA7A36] to-[#DC5F1E]',
    accent: 'from-[#F43F5E] to-[#F97316]',
  },
  python: {
    bg: 'from-[#4CAEC2] to-[#2C8CA3]',
    accent: 'from-[#EC4899] to-[#F97316]',
  },
  abap: {
    bg: 'from-[#76A94B] to-[#588C32]',
    accent: 'from-[#EC4899] to-[#F97316]',
  },
};

export function TrendingCoursesSection({
  onOpenEnquiry,
}: TrendingCoursesSectionProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollCards = (direction: 'left' | 'right') => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const scrollAmount = Math.max(320, el.clientWidth * 0.75);
    el.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="trending-courses"
      className="relative py-20 bg-gradient-to-r from-[#0B1220] via-[#112445] to-[#0E595B] text-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header (10000 Coders Style) */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-sky-300 mb-2">
            Trending Course
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-white tracking-tight leading-tight">
            Widely Researched, Cherry Picked &amp; Industry Approved Courses
          </h2>
        </div>

        {/* Horizontal Carousel Wrapper with Navigation Arrows */}
        <div className="relative">
          <button
            type="button"
            onClick={() => scrollCards('left')}
            aria-label="Scroll courses left"
            className="hidden md:inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 text-white shadow-lg absolute -left-3 top-1/2 -translate-y-1/2 z-20 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => scrollCards('right')}
            aria-label="Scroll courses right"
            className="hidden md:inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 text-white shadow-lg absolute -right-3 top-1/2 -translate-y-1/2 z-20 transition-all cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" aria-hidden="true" />
          </button>

          <div
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {TRENDING_COURSES.map((course) => {
              const palette = BANNER_STYLES[course.slug] ?? BANNER_STYLES.aws;
              return (
                <article
                  key={course.slug}
                  className="snap-start shrink-0 w-[295px] sm:w-[310px] rounded-2xl bg-white text-[#172033] shadow-2xl overflow-hidden flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1.5"
                >
                  <div>
                    {/* Colored Tech Banner with Subtle Pattern + Centered White Icon */}
                    <div
                      className={`relative h-32 bg-gradient-to-br ${palette.bg} flex items-center justify-center overflow-hidden`}
                    >
                      {/* Subtle geometric pattern overlay */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_1px_1px,#ffffff_1.5px,transparent_0)] bg-[size:18px_18px]"
                      />
                      <div className="relative z-10 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/15 border border-white/30 backdrop-blur-xs text-white shadow-inner">
                        <TechIcon iconKey={course.iconKey} className="w-9 h-9" />
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-5">
                      <h3 className="font-display text-lg font-bold text-[#0B1220] leading-snug">
                        {course.courseTitle}
                      </h3>

                      <p className="mt-2 text-xs text-slate-600 leading-relaxed min-h-[2.75rem]">
                        {course.courseDescription}
                      </p>

                      {/* Clean Metadata Rows */}
                      <ul className="mt-4 space-y-2 text-xs text-slate-600">
                        <li className="flex items-center gap-2">
                          <Briefcase
                            className="w-3.5 h-3.5 text-slate-400 shrink-0"
                            aria-hidden="true"
                          />
                          <span>Trained by Industry Experts</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Code2
                            className="w-3.5 h-3.5 text-slate-400 shrink-0"
                            aria-hidden="true"
                          />
                          <span>Real Time Projects &amp; Interviews</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Headphones
                            className="w-3.5 h-3.5 text-slate-400 shrink-0"
                            aria-hidden="true"
                          />
                          <span>24/7 Support &amp; Job Assistance</span>
                        </li>
                      </ul>

                      {/* Soft Mode Badges */}
                      <div className="mt-4 flex flex-wrap gap-2">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-rose-50 text-slate-700 text-[11px] font-medium border border-rose-100">
                          <Globe className="w-3 h-3 text-rose-500" aria-hidden="true" />
                          Online Classes
                        </span>
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-blue-50 text-slate-700 text-[11px] font-medium border border-blue-100">
                          <Users className="w-3 h-3 text-[#3B82F6]" aria-hidden="true" />
                          Live Batches
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Two Full-Width Stacked Buttons (10000 Coders Style) */}
                  <div className="px-5 pb-5 pt-1 space-y-2.5">
                    <Link
                      to={`/courses/${course.slug}`}
                      className="w-full inline-flex items-center justify-center py-2.5 px-4 rounded-lg border border-slate-300 hover:border-[#0B1220] hover:bg-slate-50 text-xs font-bold tracking-wider uppercase text-slate-700 transition-colors"
                    >
                      Go to Program
                    </Link>

                    <button
                      type="button"
                      onClick={() => onOpenEnquiry(course.courseTitle)}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#3B82F6] hover:bg-blue-600 text-xs font-bold tracking-wider uppercase text-white shadow-sm transition-all cursor-pointer"
                    >
                      <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                      {course.curriculumAvailable ? 'Curriculum' : 'Enquire / Syllabus'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Bottom Doubt / Guidance Prompt */}
        <div className="mt-10 text-center space-y-4">
          <p className="text-base sm:text-lg font-medium text-white/95">
            Not sure which program to choose? Connect with our team and talk
            about your doubts!
          </p>
          <button
            type="button"
            onClick={() => onOpenEnquiry('')}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#3B82F6] hover:bg-blue-600 text-white font-bold text-sm shadow-lg shadow-blue-500/30 transition-all cursor-pointer"
          >
            Connect With Our Team
          </button>
        </div>
      </div>
    </section>
  );
}
