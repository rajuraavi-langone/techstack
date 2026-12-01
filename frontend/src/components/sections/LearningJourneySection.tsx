import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  Headphones,
  MonitorPlay,
  PhoneCall,
  Sparkles,
  Users,
  Video,
} from 'lucide-react';
import { TRAINING_BENEFITS } from '../../data/siteContent';

interface LearningJourneySectionProps {
  onOpenEnquiry: () => void;
}

interface JourneyMilestone {
  id: string;
  title: string;
  badge: string;
  description: string;
  highlight: string;
  icon: typeof Video;
  iconColor: string;
  panelTitle: string;
  panelSubtitle: string;
  panelPoints: string[];
}

const MILESTONES: JourneyMilestone[] = [
  {
    id: 'classrooms',
    title: TRAINING_BENEFITS[1].title, // Virtual Online Classrooms
    badge: 'Live Sessions',
    description: TRAINING_BENEFITS[1].description,
    highlight: 'Online classes with batches',
    icon: Video,
    iconColor: 'text-amber-500',
    panelTitle: 'Interactive Live Web Conferencing',
    panelSubtitle: 'Screen sharing, architecture diagrams & real-time Q&A',
    panelPoints: [
      'Collaborative live online teaching sessions',
      'Rock-solid basics explained clearly with diagrams',
      'Weekday & weekend online batches',
    ],
  },
  {
    id: 'go-digital',
    title: 'Go Digital — Learn From Anywhere',
    badge: 'Flexible Access',
    description:
      'Don’t let your location disrupt your learning – learn by going digital.',
    highlight: '3000+ Trained and 2000+ Got Better Jobs',
    icon: MonitorPlay,
    iconColor: 'text-[#3B82F6]',
    panelTitle: 'Digital Learning Without Boundaries',
    panelSubtitle: 'Structured online batches for IT & non-IT learners',
    panelPoints: [
      'Learn from anywhere with live instructor guidance',
      'Widely researched & industry-approved curriculum',
      'Beginner-friendly pace with strong fundamentals',
    ],
  },
  {
    id: 'live-projects',
    title: TRAINING_BENEFITS[0].title, // Live Projects With Partners
    badge: 'Hands-On',
    description: TRAINING_BENEFITS[0].description,
    highlight: 'Real time projects, Interviews and Job Support',
    icon: Briefcase,
    iconColor: 'text-emerald-600',
    panelTitle: 'Industry Partner Project Design',
    panelSubtitle: 'Supported by business and community organizations',
    panelPoints: [
      'Take part in real-world project design',
      'Apply AWS, DevOps, Azure, Java, Python & Full Stack skills',
      'Build practical experience for technical discussions',
    ],
  },
  {
    id: 'support',
    title: TRAINING_BENEFITS[2].title, // 24/7 Support
    badge: 'Always Available',
    description: TRAINING_BENEFITS[2].description,
    highlight: 'Dedicated live doubt resolution',
    icon: Headphones,
    iconColor: 'text-rose-500',
    panelTitle: '24/7 Live Student Support Team',
    panelSubtitle: 'Going the extra mile for an easy learning experience',
    panelPoints: [
      'Continuous query resolution outside class hours',
      'Guidance on labs, setup, and assignments',
      'Supportive environment for career switchers',
    ],
  },
  {
    id: 'interviews',
    title: TRAINING_BENEFITS[3].title, // Job & Interview Assistance
    badge: 'Career Readiness',
    description: TRAINING_BENEFITS[3].description,
    highlight: 'Walk into your next interview with confidence',
    icon: Award,
    iconColor: 'text-indigo-600',
    panelTitle: 'Interview Assistance & Career Confidence',
    panelSubtitle: 'Overcome interview fears and prepare for your dream job',
    panelPoints: [
      'Focused interview preparation & guidance',
      'Real-time project storytelling for interviews',
      'Job support from experienced industry trainers',
    ],
  },
];

export function LearningJourneySection({
  onOpenEnquiry,
}: LearningJourneySectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % MILESTONES.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const active = MILESTONES[activeIndex];
  const ActiveIcon = active.icon;

  return (
    <section className="relative py-20 bg-[#F7F9FC] border-y border-slate-200/80 overflow-hidden">
      {/* Subtle woven/grid background texture matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 bg-[linear-gradient(to_right,rgba(148,163,184,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.12)_1px,transparent_1px)] bg-[size:28px_28px]"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight text-[#0B1220]">
            Your Journey At{' '}
            <span className="text-[#3B82F6]">StackSoul</span>
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            Interactive live online classes, real-time partner projects, 24/7
            support, and interview assistance — everything designed to help you
            master your passion.
          </p>
        </div>

        {/* 2-Column Split: Left Interactive Visual Card | Right Vertical Dotted Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Dynamic Interactive Preview Card */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-gradient-to-br from-[#0B1220] via-[#14233D] to-[#1B3155] text-white p-7 sm:p-8 shadow-2xl border border-blue-500/20 min-h-[360px] flex flex-col justify-between overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-blue-200">
                      <Sparkles className="w-3.5 h-3.5 text-[#3B82F6]" aria-hidden="true" />
                      Step 0{activeIndex + 1} • {active.badge}
                    </span>
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-[#3B82F6]/20 border border-blue-400/30 text-white">
                      <ActiveIcon className="w-5 h-5" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-extrabold text-white leading-snug">
                    {active.panelTitle}
                  </h3>
                  <p className="mt-1.5 text-sm text-blue-200/90">
                    {active.panelSubtitle}
                  </p>

                  <p className="mt-4 text-sm text-slate-300 leading-relaxed border-l-2 border-[#3B82F6] pl-3.5">
                    {active.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {active.panelPoints.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>

              <div className="mt-7 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5 font-medium text-blue-200">
                  <Users className="w-3.5 h-3.5 text-[#3B82F6]" aria-hidden="true" />
                  {active.highlight}
                </span>
                <span className="text-slate-400">
                  {activeIndex + 1} / {MILESTONES.length}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Vertical Dotted Stepper */}
          <div className="lg:col-span-6">
            <div className="relative pl-2">
              {MILESTONES.map((item, idx) => {
                const isActive = idx === activeIndex;
                const isCompletedOrActive = idx <= activeIndex;
                const Icon = item.icon;
                const isLast = idx === MILESTONES.length - 1;

                return (
                  <div key={item.id} className="relative flex items-start gap-4 pb-6 last:pb-0">
                    {/* Vertical Dashed Connector Line */}
                    {!isLast && (
                      <span
                        aria-hidden="true"
                        className={`absolute left-[13px] top-7 bottom-0 w-px border-l-2 border-dashed ${
                          idx < activeIndex
                            ? 'border-[#3B82F6]'
                            : 'border-slate-300'
                        }`}
                      />
                    )}

                    {/* Circular Chevron Node */}
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Select step ${idx + 1}: ${item.title}`}
                      aria-current={isActive ? 'step' : undefined}
                      className={`relative z-10 inline-flex items-center justify-center w-7 h-7 rounded-full shrink-0 mt-0.5 transition-all cursor-pointer ${
                        isCompletedOrActive
                          ? 'bg-[#3B82F6] text-white shadow-md shadow-blue-500/25 scale-105'
                          : 'bg-slate-200 text-slate-500 hover:bg-slate-300'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    </button>

                    {/* Milestone Label Button */}
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`text-left group flex-1 rounded-xl px-3.5 py-2 -mt-1.5 transition-all cursor-pointer ${
                        isActive
                          ? 'bg-white shadow-sm border border-slate-200/90'
                          : 'hover:bg-white/70'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon
                          className={`w-5 h-5 shrink-0 ${
                            isActive ? item.iconColor : 'text-slate-400 group-hover:text-slate-600'
                          }`}
                          aria-hidden="true"
                        />
                        <span
                          className={`font-display text-base sm:text-lg transition-colors ${
                            isActive
                              ? 'font-bold text-[#0B1220]'
                              : isCompletedOrActive
                                ? 'font-semibold text-slate-700'
                                : 'font-medium text-slate-500 group-hover:text-slate-700'
                          }`}
                        >
                          {item.title}
                        </span>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Centered Let's Connect CTA */}
        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={onOpenEnquiry}
            className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl bg-[#3B82F6] hover:bg-blue-600 text-white font-bold text-sm sm:text-base shadow-lg shadow-blue-500/25 transition-all cursor-pointer"
          >
            <PhoneCall className="w-4 h-4" aria-hidden="true" />
            Let&apos;s Connect
          </button>
        </div>
      </div>
    </section>
  );
}
