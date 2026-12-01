import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
  Headphones,
  Video,
} from 'lucide-react';
import { ALL_COURSES, TRAINING_BENEFITS } from '../data/siteContent';
import { TechIcon } from '../components/TechIcon';
import { EnquiryForm } from '../components/EnquiryForm';

interface CourseDetailPageProps {
  onOpenEnquiry: (courseName?: string) => void;
}

export function CourseDetailPage({ onOpenEnquiry }: CourseDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const course = ALL_COURSES.find((c) => c.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [slug]);

  if (!course) {
    return (
      <main className="min-h-[70vh] pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
        <h1 className="font-display text-3xl font-bold text-[#0B1220]">
          Course Not Found
        </h1>
        <p className="mt-3 text-slate-600">
          The requested training program could not be found. Explore all
          available programs below.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#3B82F6] text-white font-semibold text-sm"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to Home
        </Link>
      </main>
    );
  }

  const otherCourses = ALL_COURSES.filter((c) => c.slug !== course.slug).slice(
    0,
    3,
  );

  return (
    <main className="bg-[#F7F9FC]">
      {/* Dark Navy Course Hero */}
      <section className="bg-gradient-to-br from-[#0B1220] via-[#0F1A2E] to-[#14233D] text-white pt-28 pb-16 lg:pt-36 lg:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-blue-200 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to All Courses
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold uppercase tracking-wider text-[#EAF2FF]">
                <TechIcon iconKey={course.iconKey} className="w-4 h-4 text-[#3B82F6]" />
                {course.shortTitle}
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
                {course.courseTitle}
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                {course.courseDescription}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                {course.deliveryModes.map((mode) => (
                  <span
                    key={mode}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#14233D] border border-blue-400/20 text-xs sm:text-sm text-blue-100"
                  >
                    <Clock className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
                    {mode}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#14233D]/90 border border-white/15 p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-white">
                  Program Highlights
                </h2>
                <ul className="space-y-3">
                  {course.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-200"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => onOpenEnquiry(course.courseTitle)}
                  className="w-full mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#3B82F6] hover:bg-blue-600 text-white font-semibold text-sm transition-colors cursor-pointer"
                >
                  Enquire for {course.name}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Course Enquiry */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Details */}
          <div className="lg:col-span-7 space-y-8">
            {/* Curriculum / Enquiry Notice */}
            <div className="rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-xs">
              <div className="flex items-start gap-4">
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#EAF2FF] text-[#3B82F6] shrink-0">
                  <FileText className="w-6 h-6" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-xl font-bold text-[#0B1220]">
                    Course Curriculum &amp; Batch Schedule
                  </h2>
                  <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                    Detailed module breakdowns and upcoming online batch
                    timings for <strong>{course.courseTitle}</strong> are shared
                    directly by our training coordinators to match your current
                    skill level and learning goals. Use the enquiry form to
                    request the curriculum and next batch schedule.
                  </p>
                </div>
              </div>
            </div>

            {/* Included Training Benefits */}
            <div className="rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-xs">
              <h2 className="font-display text-xl font-bold text-[#0B1220] mb-5">
                What&apos;s Included With Your Training
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {TRAINING_BENEFITS.map((b) => (
                  <div
                    key={b.title}
                    className="rounded-xl bg-[#F7F9FC] border border-slate-200/70 p-4"
                  >
                    <div className="flex items-center gap-2.5 mb-2">
                      {b.iconKey === 'video' ? (
                        <Video className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
                      ) : (
                        <Headphones className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
                      )}
                      <h3 className="font-display font-bold text-sm text-[#0B1220]">
                        {b.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {b.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white border border-slate-200/90 shadow-sm p-6 sm:p-8 sticky top-24">
              <h2 className="font-display text-xl font-bold text-[#0B1220] mb-1">
                Enquire About {course.name}
              </h2>
              <p className="text-sm text-slate-600 mb-5">
                Request batch schedules, fee details, or curriculum information.
              </p>
              <EnquiryForm defaultCourse={course.courseTitle} compact />
            </div>
          </div>
        </div>
      </section>

      {/* Other Courses */}
      <section className="py-14 border-t border-slate-200/80 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[#0B1220] mb-6">
            Explore Other Courses
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherCourses.map((other) => (
              <Link
                key={other.slug}
                to={`/courses/${other.slug}`}
                className="group rounded-2xl bg-[#F7F9FC] border border-slate-200/90 p-5 hover:bg-white hover:border-[#3B82F6]/50 hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#EAF2FF] text-[#3B82F6]">
                    <TechIcon iconKey={other.iconKey} className="w-5 h-5" />
                  </span>
                  <h3 className="font-display font-bold text-[#0B1220] group-hover:text-[#3B82F6] transition-colors">
                    {other.courseTitle}
                  </h3>
                </div>
                <p className="text-sm text-slate-600 line-clamp-2">
                  {other.courseDescription}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
