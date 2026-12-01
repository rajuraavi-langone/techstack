import { Link } from 'react-router-dom';
import {
  Award,
  Briefcase,
  Building2,
  Cloud,
  Code2,
  Database,
  GitBranch,
  Headphones,
  Layers,
  MonitorPlay,
  Server,
  Terminal,
} from 'lucide-react';
import { BRAND } from '../../data/siteContent';

interface MarqueeItem {
  label: string;
  sublabel?: string;
  href: string;
  icon: typeof Cloud;
  tint: string;
}

const TECH_ROW: MarqueeItem[] = [
  { label: 'AWS', sublabel: 'Cloud Platform', href: '/courses/aws', icon: Cloud, tint: 'text-[#3B82F6] bg-[#EAF2FF]' },
  { label: 'Microsoft Azure', sublabel: 'Cloud Services', href: '/courses/azure', icon: Server, tint: 'text-sky-600 bg-sky-50' },
  { label: 'DevOps', sublabel: 'CI/CD & Automation', href: '/courses/devops', icon: GitBranch, tint: 'text-indigo-600 bg-indigo-50' },
  { label: 'Java', sublabel: 'Enterprise Backend', href: '/courses/java', icon: Code2, tint: 'text-purple-600 bg-purple-50' },
  { label: 'Python', sublabel: 'Scripting & Apps', href: '/courses/python', icon: Terminal, tint: 'text-[#2563EB] bg-[#EAF2FF]' },
  { label: 'Full Stack', sublabel: 'Web Engineering', href: '/courses/full-stack', icon: Layers, tint: 'text-[#14233D] bg-slate-100' },
  { label: 'SAP ABAP', sublabel: 'Enterprise ERP', href: '/courses/abap', icon: Database, tint: 'text-emerald-600 bg-emerald-50' },
];

const COMPANY_ROW_1 = [
  { name: 'Infosys', sector: 'IT Services & Cloud' },
  { name: 'TCS', sector: 'Enterprise Tech' },
  { name: 'Wipro', sector: 'Digital & Cloud' },
  { name: 'Cognizant', sector: 'Technology Solutions' },
  { name: 'HCLTech', sector: 'Engineering & Cloud' },
  { name: 'Accenture', sector: 'Cloud & DevOps' },
  { name: 'Capgemini', sector: 'Enterprise IT' },
  { name: 'Tech Mahindra', sector: 'Digital Transformation' },
  { name: 'IBM', sector: 'Hybrid Cloud & AI' },
];

const COMPANY_ROW_2 = [
  { name: 'Amazon Web Services', sector: 'Cloud Infrastructure' },
  { name: 'Microsoft', sector: 'Azure & Enterprise' },
  { name: 'Oracle', sector: 'Database & Cloud' },
  { name: 'SAP', sector: 'Enterprise Systems' },
  { name: 'Deloitte', sector: 'Tech Consulting' },
  { name: 'EPAM', sector: 'Software Engineering' },
  { name: 'ValueLabs', sector: 'Digital Product Tech' },
  { name: 'GlobalLogic', sector: 'Product Engineering' },
  { name: 'Cigniti', sector: 'Quality Engineering' },
];

const BENEFITS_ROW: MarqueeItem[] = [
  { label: 'Online Classes With Batches', href: '/#trending-courses', icon: MonitorPlay, tint: 'text-[#3B82F6] bg-[#EAF2FF]' },
  { label: 'Live Projects With Partners', href: '/#why-choose', icon: Briefcase, tint: 'text-emerald-600 bg-emerald-50' },
  { label: '24/7 Live Support', href: '/#contact', icon: Headphones, tint: 'text-[#2563EB] bg-[#EAF2FF]' },
  { label: 'Job & Interview Assistance', href: '/#why-choose', icon: Award, tint: 'text-indigo-600 bg-indigo-50' },
  { label: 'Corporate Training', href: '/#corporate-training', icon: Briefcase, tint: 'text-[#14233D] bg-slate-100' },
];

function TechMarqueeRow({ items }: { items: MarqueeItem[] }) {
  return (
    <div className="relative overflow-hidden py-1.5">
      <div className="flex w-max gap-4 hover:[animation-play-state:paused] animate-[marquee_32s_linear_infinite]">
        {[...items, ...items].map((item, idx) => {
          const Icon = item.icon;
          return (
            <Link
              key={`${item.label}-${idx}`}
              to={item.href}
              className="group shrink-0 inline-flex items-center gap-3 rounded-xl bg-white border border-slate-200/90 px-5 py-3 shadow-xs hover:shadow-md hover:border-[#3B82F6]/50 transition-all"
            >
              <span
                className={`inline-flex items-center justify-center w-9 h-9 rounded-lg shrink-0 ${item.tint}`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
              </span>
              <div className="whitespace-nowrap">
                <div className="font-display text-sm font-bold text-[#0B1220] group-hover:text-[#3B82F6] transition-colors">
                  {item.label}
                </div>
                {item.sublabel && (
                  <div className="text-[11px] text-slate-500">{item.sublabel}</div>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function CompanyMarqueeRow({
  companies,
  reverse = false,
}: {
  companies: { name: string; sector: string }[];
  reverse?: boolean;
}) {
  return (
    <div className="relative overflow-hidden py-1.5">
      <div
        className={`flex w-max gap-4 hover:[animation-play-state:paused] ${
          reverse
            ? 'animate-[marquee-reverse_36s_linear_infinite]'
            : 'animate-[marquee_34s_linear_infinite]'
        }`}
      >
        {[...companies, ...companies].map((company, idx) => (
          <div
            key={`${company.name}-${idx}`}
            className="shrink-0 inline-flex items-center gap-3 rounded-xl bg-white border border-slate-200/90 px-5 py-3 shadow-xs hover:border-[#3B82F6]/40 transition-colors"
          >
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#EAF2FF] text-[#14233D] shrink-0">
              <Building2 className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
            </span>
            <div className="whitespace-nowrap">
              <div className="font-display text-sm font-extrabold tracking-tight text-[#0B1220]">
                {company.name}
              </div>
              <div className="text-[10px] font-medium text-slate-500">
                {company.sector}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CourseExplorationSection() {
  return (
    <section
      id="course-exploration"
      className="py-16 bg-[#F7F9FC] border-b border-slate-200/80 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-10">
        <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#3B82F6] mb-2">
          Industry-Aligned Skill Building
        </span>
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0B1220] tracking-tight">
          <span className="text-[#3B82F6]">3000+ Trained</span> and{' '}
          <span className="text-[#3B82F6]">2000+ Got Better Jobs</span>
        </h2>
        <p className="mt-2.5 text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
          {BRAND.trustIndicators[1]} — build the cloud, DevOps, and software
          engineering skills sought across leading global technology employers.
        </p>
      </div>

      {/* Multi-Row Alternating Auto-Scrolling Marquee Wall */}
      <div className="relative space-y-2.5">
        {/* Left & Right Edge Fade Masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#F7F9FC] to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#F7F9FC] to-transparent z-10"
        />

        <TechMarqueeRow items={TECH_ROW} />
        <CompanyMarqueeRow companies={COMPANY_ROW_1} reverse />
        <CompanyMarqueeRow companies={COMPANY_ROW_2} />
        <TechMarqueeRow items={BENEFITS_ROW} />
      </div>
    </section>
  );
}
