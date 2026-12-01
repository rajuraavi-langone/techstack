import {
  Award,
  Briefcase,
  GraduationCap,
  Monitor,
  Star,
  TrendingUp,
} from 'lucide-react';
import { TRAINING_BENEFITS, WHY_CHOOSE_ITEMS } from '../../data/siteContent';

const CARDS = [
  {
    title: WHY_CHOOSE_ITEMS[0].title, // Learn from the best
    description: WHY_CHOOSE_ITEMS[0].description,
    icon: GraduationCap,
    bgClass: 'from-[#0B1220] via-[#14233D] to-[#1E3A8A]',
    tag: 'Expert Trainers',
  },
  {
    title: WHY_CHOOSE_ITEMS[1].title, // Boost your career
    description: WHY_CHOOSE_ITEMS[1].description,
    icon: TrendingUp,
    bgClass: 'from-[#14233D] via-[#1E3A8A] to-[#2563EB]',
    tag: 'Career Upskilling',
  },
  {
    title: WHY_CHOOSE_ITEMS[2].title, // Go digital
    description: WHY_CHOOSE_ITEMS[2].description,
    icon: Monitor,
    bgClass: 'from-[#0F172A] via-[#14233D] to-[#0284C7]',
    tag: 'Online Batches',
  },
  {
    title: TRAINING_BENEFITS[0].title, // Live Projects With Partners
    description: TRAINING_BENEFITS[0].description,
    icon: Briefcase,
    bgClass: 'from-[#0B1220] via-[#172554] to-[#3B82F6]',
    tag: 'Hands-On Design',
  },
  {
    title: TRAINING_BENEFITS[3].title, // Job & Interview Assistance
    description: TRAINING_BENEFITS[3].description,
    icon: Award,
    bgClass: 'from-[#14233D] via-[#0F172A] to-[#1D4ED8]',
    tag: 'Interview Prep',
  },
];

export function WhyChooseSection() {
  return (
    <section
      id="why-choose"
      className="relative py-20 bg-white overflow-hidden"
    >
      {/* Subtle Blue Dotted Corner Accents */}
      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute top-14 left-10 w-16 h-16 opacity-35 bg-[radial-gradient(#3B82F6_2px,transparent_2px)] bg-[size:10px_10px]"
      />
      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute top-14 right-10 w-16 h-16 opacity-35 bg-[radial-gradient(#3B82F6_2px,transparent_2px)] bg-[size:10px_10px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Pill + Headline */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#EAF2FF] border border-[#3B82F6]/30 text-xs font-bold text-[#14233D] mb-4">
            <Star
              className="w-3.5 h-3.5 fill-[#3B82F6] text-[#3B82F6]"
              aria-hidden="true"
            />
            Why Choose StackSoul
          </span>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.5rem] font-extrabold text-[#0B1220] tracking-tight">
            Everything You Need to{' '}
            <span className="text-[#3B82F6] underline decoration-[#3B82F6] decoration-4 underline-offset-8">
              Succeed
            </span>
          </h2>
        </div>

        {/* 5 Tall Portrait Visual Cards (Navy & Electric Blue Palette) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.title}
                className={`group relative rounded-2xl overflow-hidden h-80 sm:h-[22rem] bg-gradient-to-b ${card.bgClass} text-white shadow-md hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between p-5 border border-[#3B82F6]/20`}
              >
                {/* Subtle Blueprint Pattern Overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-15 bg-[linear-gradient(to_right,#EAF2FF_1px,transparent_1px),linear-gradient(to_bottom,#EAF2FF_1px,transparent_1px)] bg-[size:24px_24px]"
                />

                {/* Top Badge & Floating Tech Icon */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/20 text-[11px] font-semibold text-[#EAF2FF]">
                    {card.tag}
                  </span>
                </div>

                <div className="relative z-10 flex items-center justify-center my-auto">
                  <div className="w-16 h-16 rounded-2xl bg-[#3B82F6]/20 border border-blue-300/30 backdrop-blur-xs flex items-center justify-center text-[#EAF2FF] shadow-lg group-hover:scale-110 group-hover:bg-[#3B82F6] transition-all duration-300">
                    <Icon className="w-8 h-8" aria-hidden="true" />
                  </div>
                </div>

                {/* Bottom Dark Scrim & Centered Copy */}
                <div className="relative z-10 text-center space-y-2 pt-4">
                  <h3 className="font-display text-lg font-bold text-white leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-xs text-slate-200/90 leading-relaxed line-clamp-4">
                    {card.description}
                  </p>
                  <div className="pt-2 flex justify-center">
                    <span className="w-8 h-1 rounded-full bg-[#3B82F6] group-hover:w-14 transition-all duration-300" />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
