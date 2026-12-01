import { Award, Briefcase, Headphones, Video } from 'lucide-react';
import { TRAINING_BENEFITS, type TrainingBenefit } from '../../data/siteContent';

function BenefitIcon({ iconKey }: { iconKey: TrainingBenefit['iconKey'] }) {
  switch (iconKey) {
    case 'briefcase':
      return <Briefcase className="w-6 h-6" aria-hidden="true" />;
    case 'video':
      return <Video className="w-6 h-6" aria-hidden="true" />;
    case 'headphones':
      return <Headphones className="w-6 h-6" aria-hidden="true" />;
    case 'award':
      return <Award className="w-6 h-6" aria-hidden="true" />;
  }
}

export function TrainingBenefitsSection() {
  return (
    <section className="py-20 bg-[#F7F9FC] border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#3B82F6] mb-2">
            Training Benefits
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1220] tracking-tight">
            Built Around Live Projects, Support &amp; Interview Readiness
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRAINING_BENEFITS.map((benefit) => (
            <div
              key={benefit.title}
              className="rounded-2xl bg-white border border-slate-200/90 p-6 shadow-xs hover:shadow-md hover:border-[#3B82F6]/40 transition-all duration-300 flex flex-col"
            >
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#EAF2FF] text-[#3B82F6] mb-5">
                <BenefitIcon iconKey={benefit.iconKey} />
              </span>
              <h3 className="font-display text-lg font-bold text-[#0B1220]">
                {benefit.title}
              </h3>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
