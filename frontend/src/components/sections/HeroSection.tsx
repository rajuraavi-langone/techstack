import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Headphones,
  MessageCircleQuestion,
  MonitorPlay,
  PhoneCall,
  Send,
  Sparkles,
  Terminal,
  Users,
  Video,
} from 'lucide-react';
import { ALL_COURSES, BRAND } from '../../data/siteContent';
import { submitCourseEnquiry } from '../../lib/api';
import { TechIcon } from '../TechIcon';

interface HeroSectionProps {
  onOpenEnquiry: () => void;
}

const HERO_SLIDES = [
  {
    id: 'tech-stack',
    badge: `${BRAND.eyebrow} • ONLINE LIVE BATCHES`,
    titleLine1: 'Get Skilled.',
    titleHighlight: 'Master Your Passion.',
    description:
      'Widely researched, cherry picked and industry approved IT training programs designed with real-time projects, interviews, and job support.',
    primaryCta: 'Explore Courses',
  },
  {
    id: 'live-classes',
    badge: 'INTERACTIVE VIRTUAL CLASSROOMS',
    titleLine1: 'Online Classes',
    titleHighlight: 'With Live Batches.',
    description:
      'Collaborative web conferencing with screen sharing to conduct highly interactive live online teaching sessions — learn from anywhere.',
    primaryCta: 'Explore Courses',
  },
  {
    id: 'career-guidance',
    badge: 'FREE CAREER GUIDANCE & SUPPORT',
    titleLine1: '3000+ Trained &',
    titleHighlight: '2000+ Got Better Jobs.',
    description:
      'Our interview assistance helps you overcome your fears and walk into your next interview with confidence.',
    primaryCta: 'Explore Courses',
  },
  {
    id: 'live-projects',
    badge: 'HANDS-ON INDUSTRY EXPERIENCE',
    titleLine1: 'Real Time Projects',
    titleHighlight: 'With 24/7 Support.',
    description:
      'Take part in live project design supported by industry partners, backed by our 24/7 live support team.',
    primaryCta: 'Explore Courses',
  },
];

export function HeroSection({ onOpenEnquiry }: HeroSectionProps) {
  const [slideIndex, setSlideIndex] = useState(0);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [course, setCourse] = useState(ALL_COURSES[0].courseTitle);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const scrollToCourses = () => {
    document
      .getElementById('trending-courses')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleQuickCallback = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    setSubmitting(true);
    setStatus(null);
    const res = await submitCourseEnquiry({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      course,
      message: 'Quick callback request from homepage hero',
    });
    setSubmitting(false);

    if (res.ok) {
      setStatus({ type: 'success', text: res.message });
      setName('');
      setPhone('');
      setEmail('');
    } else {
      setStatus({ type: 'error', text: res.message });
    }
  };

  const currentSlide = HERO_SLIDES[slideIndex];

  return (
    <section className="relative overflow-hidden bg-[#0B1220] text-white pt-28 pb-14 lg:pt-32 lg:pb-16">
      {/* Subtle Blueprint Grid + Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(59,130,246,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(59,130,246,0.07)_1px,transparent_1px)] bg-[size:44px_44px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[38rem] h-[38rem] rounded-full bg-[#3B82F6]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 w-[28rem] h-[28rem] rounded-full bg-indigo-500/15 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Auto-Advancing Multi-Slide Hero Carousel */}
          <div className="lg:col-span-7 space-y-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.35 }}
                className="space-y-5"
              >
                <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#14233D] border border-blue-400/30 text-xs font-bold tracking-widest uppercase text-[#EAF2FF] shadow-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                  </span>
                  {currentSlide.badge}
                </div>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight leading-[1.06] text-white">
                  {currentSlide.titleLine1}{' '}
                  <span className="bg-gradient-to-r from-[#3B82F6] via-sky-400 to-blue-300 bg-clip-text text-transparent block mt-1">
                    {currentSlide.titleHighlight}
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                  {currentSlide.description}
                </p>

                {/* Primary & Secondary CTAs */}
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="button"
                    onClick={scrollToCourses}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#3B82F6] hover:bg-blue-600 text-white font-bold text-sm sm:text-base shadow-lg shadow-blue-500/30 transition-all cursor-pointer"
                  >
                    {currentSlide.primaryCta}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={onOpenEnquiry}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm sm:text-base transition-all cursor-pointer"
                  >
                    <PhoneCall className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
                    Enquire Now
                  </button>
                </div>

                {/* Slide-Specific Dynamic Visual Strip (Changes One After Another) */}
                <div className="pt-2 min-h-[104px] flex items-center">
                  {slideIndex === 0 && (
                    <div className="flex flex-wrap items-center gap-2.5">
                      {ALL_COURSES.map((c) => (
                        <div
                          key={c.slug}
                          className="rounded-xl bg-white text-[#0B1220] px-3 py-2.5 shadow-lg flex items-center gap-2 border border-blue-100"
                        >
                          <span className="w-7 h-7 rounded-lg bg-[#EAF2FF] text-[#3B82F6] flex items-center justify-center">
                            <TechIcon iconKey={c.iconKey} className="w-4 h-4" />
                          </span>
                          <span className="font-display text-xs font-extrabold">
                            {c.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {slideIndex === 1 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-xl">
                      <div className="rounded-xl bg-[#14233D] border border-blue-400/25 p-3.5 flex items-center gap-3">
                        <span className="w-10 h-10 rounded-xl bg-[#3B82F6]/20 text-[#3B82F6] flex items-center justify-center shrink-0">
                          <Video className="w-5 h-5" aria-hidden="true" />
                        </span>
                        <div>
                          <div className="text-xs font-bold text-white">
                            Live Web Conferencing
                          </div>
                          <div className="text-[11px] text-slate-300">
                            Screen sharing &amp; interactive sessions
                          </div>
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#14233D] border border-blue-400/25 p-3.5 flex items-center gap-3">
                        <span className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                          <Terminal className="w-5 h-5" aria-hidden="true" />
                        </span>
                        <div>
                          <div className="text-xs font-bold text-white">
                            Diagrams &amp; Hands-On Labs
                          </div>
                          <div className="text-[11px] text-slate-300">
                            Weekday &amp; weekend batches
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {slideIndex === 2 && (
                    <div className="flex flex-wrap items-center gap-2.5">
                      {[
                        { text: 'Cloud & AWS?', color: 'bg-[#EAF2FF] text-[#14233D]' },
                        { text: 'DevOps Tools?', color: 'bg-[#3B82F6] text-white' },
                        { text: 'Non-IT to IT?', color: 'bg-emerald-500 text-white' },
                        { text: 'Interview Prep?', color: 'bg-white text-[#0B1220]' },
                      ].map((bubble) => (
                        <span
                          key={bubble.text}
                          className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl rounded-bl-xs font-display text-xs font-extrabold shadow-lg ${bubble.color}`}
                        >
                          <MessageCircleQuestion className="w-3.5 h-3.5" aria-hidden="true" />
                          {bubble.text}
                        </span>
                      ))}
                    </div>
                  )}

                  {slideIndex === 3 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-xl">
                      <div className="rounded-xl bg-[#14233D] border border-blue-400/25 p-3.5 flex items-center gap-3">
                        <span className="w-10 h-10 rounded-xl bg-[#3B82F6]/20 text-[#3B82F6] flex items-center justify-center shrink-0">
                          <Briefcase className="w-5 h-5" aria-hidden="true" />
                        </span>
                        <div>
                          <div className="text-xs font-bold text-white">
                            Live Partner Projects
                          </div>
                          <div className="text-[11px] text-slate-300">
                            Real-world project design experience
                          </div>
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#14233D] border border-blue-400/25 p-3.5 flex items-center gap-3">
                        <span className="w-10 h-10 rounded-xl bg-[#3B82F6]/20 text-[#3B82F6] flex items-center justify-center shrink-0">
                          <Headphones className="w-5 h-5" aria-hidden="true" />
                        </span>
                        <div>
                          <div className="text-xs font-bold text-white">
                            24/7 Live Support Team
                          </div>
                          <div className="text-[11px] text-slate-300">
                            Always available for your queries
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slide Controls & Pagination Dots */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous slide"
                  onClick={() =>
                    setSlideIndex(
                      (prev) =>
                        (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length,
                    )
                  }
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next slide"
                  onClick={() =>
                    setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length)
                  }
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === slideIndex}
                    aria-label={`Slide ${idx + 1}`}
                    onClick={() => setSlideIndex(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === slideIndex
                        ? 'w-7 bg-[#3B82F6]'
                        : 'w-2 bg-white/30 hover:bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Preserved Original Trust Statements */}
            <ul className="pt-3 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-white/10">
              {BRAND.trustIndicators.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs sm:text-sm text-slate-200"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="leading-snug font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Bootcamp-Style Quick Callback Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-white text-[#172033] p-6 sm:p-7 shadow-2xl border border-blue-100 relative">
              <div className="flex items-center justify-between gap-3 mb-4 pb-4 border-b border-slate-100">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#3B82F6]">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    Free Career Guidance
                  </span>
                  <h2 className="font-display text-xl font-extrabold text-[#0B1220] mt-0.5">
                    Request a Callback
                  </h2>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#EAF2FF] text-[#14233D] text-xs font-bold">
                  Live Batches
                </span>
              </div>

              <form onSubmit={handleQuickCallback} noValidate className="space-y-3.5">
                <div>
                  <label
                    htmlFor="hero-name"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="hero-name"
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="form-control w-full rounded-xl border border-slate-300 bg-[#F7F9FC] focus:bg-white px-3.5 py-2.5 text-sm text-[#172033]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="hero-phone"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Phone Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="hero-phone"
                      name="phone"
                      type="tel"
                      required
                      minLength={7}
                      autoComplete="tel"
                      inputMode="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 90528 16385"
                      className="form-control w-full rounded-xl border border-slate-300 bg-[#F7F9FC] focus:bg-white px-3.5 py-2.5 text-sm text-[#172033]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="hero-email"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Email Address <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="hero-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="form-control w-full rounded-xl border border-slate-300 bg-[#F7F9FC] focus:bg-white px-3.5 py-2.5 text-sm text-[#172033]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="hero-course"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Interested Course <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="hero-course"
                    name="course"
                    required
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    className="form-control w-full rounded-xl border border-slate-300 bg-[#F7F9FC] focus:bg-white px-3.5 py-2.5 text-sm text-[#172033]"
                  >
                    {ALL_COURSES.map((c) => (
                      <option key={c.slug} value={c.courseTitle}>
                        {c.courseTitle}
                      </option>
                    ))}
                  </select>
                </div>

                {status && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`flex items-start gap-2 rounded-xl p-3 text-xs ${
                      status.type === 'success'
                        ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                        : 'bg-amber-50 text-amber-900 border border-amber-200'
                    }`}
                  >
                    {status.type === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    )}
                    <span>{status.text}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#0B1220] hover:bg-[#14233D] disabled:opacity-60 text-white font-bold text-sm shadow-md transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
                  {submitting ? 'Sending Request...' : 'Request a Callback'}
                </button>
              </form>

              <p className="mt-3 text-center text-[11px] text-slate-500">
                Or call directly:{' '}
                <a
                  href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}
                  className="font-semibold text-[#3B82F6] hover:underline"
                >
                  {BRAND.phone}
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bootcamp Metrics Bar */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl bg-[#14233D]/90 border border-white/10 p-4 sm:p-5 flex items-center gap-4">
            <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#3B82F6]/20 text-[#3B82F6] shrink-0">
              <Users className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <div className="font-display text-2xl font-extrabold text-white">
                3000+
              </div>
              <div className="text-xs text-slate-300">Students Trained</div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#14233D]/90 border border-white/10 p-4 sm:p-5 flex items-center gap-4">
            <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-emerald-500/20 text-emerald-400 shrink-0">
              <Award className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <div className="font-display text-2xl font-extrabold text-white">
                2000+
              </div>
              <div className="text-xs text-slate-300">Got Better Jobs</div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#14233D]/90 border border-white/10 p-4 sm:p-5 flex items-center gap-4">
            <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#3B82F6]/20 text-[#3B82F6] shrink-0">
              <MonitorPlay className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <div className="font-display text-lg font-extrabold text-white">
                Live Batches
              </div>
              <div className="text-xs text-slate-300">Interactive Online Classes</div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#14233D]/90 border border-white/10 p-4 sm:p-5 flex items-center gap-4">
            <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#3B82F6]/20 text-[#3B82F6] shrink-0">
              <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <div className="font-display text-lg font-extrabold text-white">
                24/7 Support
              </div>
              <div className="text-xs text-slate-300">Projects &amp; Interview Help</div>
            </div>
          </div>
        </div>
      </div>

      {/* Auto-Scrolling Core Technologies Marquee Strip */}
      <div className="mt-10 border-t border-white/10 bg-[#14233D]/70 py-3.5 overflow-hidden">
        <div className="flex w-max animate-[marquee_28s_linear_infinite] hover:[animation-play-state:paused]">
          {[...ALL_COURSES, ...ALL_COURSES].map((c, idx) => (
            <div
              key={`${c.slug}-${idx}`}
              className="flex items-center gap-2.5 px-7 text-xs sm:text-sm font-semibold text-blue-100 whitespace-nowrap"
            >
              <TechIcon iconKey={c.iconKey} className="w-4 h-4 text-[#3B82F6]" />
              <span>{c.courseTitle}</span>
              <span className="text-blue-400/50 ml-4" aria-hidden="true">
                •
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
