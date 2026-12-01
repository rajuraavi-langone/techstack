import { useId, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  Send,
  Users,
} from 'lucide-react';
import { CORPORATE_TRAINING } from '../../data/siteContent';
import { submitCorporateEnquiry } from '../../lib/api';

export function CorporateTrainingSection() {
  const formId = useId();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [requirement, setRequirement] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(':invalid');
      firstInvalid?.focus();
      form.reportValidity();
      return;
    }

    setSubmitting(true);
    setStatus(null);

    const res = await submitCorporateEnquiry({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      company_name: companyName.trim(),
      training_requirement: requirement.trim(),
    });

    setSubmitting(false);

    if (res.ok) {
      setStatus({ type: 'success', text: res.message });
      setName('');
      setEmail('');
      setPhone('');
      setCompanyName('');
      setRequirement('');
    } else {
      setStatus({ type: 'error', text: res.message });
    }
  };

  return (
    <section
      id="corporate-training"
      className="py-20 bg-[#0B1220] text-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#14233D] border border-blue-400/25 text-xs font-bold uppercase tracking-widest text-[#EAF2FF]">
              <Building2 className="w-3.5 h-3.5 text-[#3B82F6]" aria-hidden="true" />
              {CORPORATE_TRAINING.eyebrow}
            </span>

            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
              {CORPORATE_TRAINING.headline}
            </h2>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              {CORPORATE_TRAINING.description}
            </p>

            <div className="rounded-2xl bg-[#14233D]/80 border border-white/10 p-5 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#3B82F6]/20 text-[#3B82F6] flex items-center justify-center shrink-0">
                <Users className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-white">
                  Tailored to Your Team&apos;s Needs
                </h3>
                <p className="mt-1 text-sm text-slate-300">
                  Interactive virtual classrooms, hands-on architecture
                  sessions, and role-specific upskilling for engineering teams
                  and leaders.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Corporate Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white text-[#172033] p-6 sm:p-8 shadow-2xl">
              <h3 className="font-display text-xl font-bold text-[#0B1220] mb-1">
                Corporate Training Request
              </h3>
              <p className="text-sm text-slate-600 mb-6">
                Share your team&apos;s training goals and we will get back to you.
              </p>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor={`${formId}-name`}
                      className="block text-sm font-medium text-[#172033] mb-1.5"
                    >
                      Name <span className="text-red-600" aria-hidden="true">*</span>
                    </label>
                    <input
                      id={`${formId}-name`}
                      name="name"
                      type="text"
                      required
                      minLength={2}
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="form-control w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-[#172033]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`${formId}-email`}
                      className="block text-sm font-medium text-[#172033] mb-1.5"
                    >
                      Email <span className="text-red-600" aria-hidden="true">*</span>
                    </label>
                    <input
                      id={`${formId}-email`}
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="form-control w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-[#172033]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor={`${formId}-phone`}
                      className="block text-sm font-medium text-[#172033] mb-1.5"
                    >
                      Phone <span className="text-red-600" aria-hidden="true">*</span>
                    </label>
                    <input
                      id={`${formId}-phone`}
                      name="phone"
                      type="tel"
                      required
                      minLength={7}
                      autoComplete="tel"
                      inputMode="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 90528 16385"
                      className="form-control w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-[#172033]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`${formId}-company`}
                      className="block text-sm font-medium text-[#172033] mb-1.5"
                    >
                      Company name{' '}
                      <span className="text-red-600" aria-hidden="true">*</span>
                    </label>
                    <input
                      id={`${formId}-company`}
                      name="company_name"
                      type="text"
                      required
                      minLength={2}
                      autoComplete="organization"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Your organization"
                      className="form-control w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-[#172033]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor={`${formId}-req`}
                    className="block text-sm font-medium text-[#172033] mb-1.5"
                  >
                    Training requirement{' '}
                    <span className="text-red-600" aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id={`${formId}-req`}
                    name="training_requirement"
                    required
                    minLength={5}
                    rows={3}
                    value={requirement}
                    onChange={(e) => setRequirement(e.target.value)}
                    placeholder="Technologies (e.g. AWS, DevOps, Azure, Java, Python), team size, and goals..."
                    className="form-control w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-[#172033]"
                  />
                </div>

                {status && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`flex items-start gap-2.5 rounded-xl p-3.5 text-sm ${
                      status.type === 'success'
                        ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                        : 'bg-amber-50 text-amber-900 border border-amber-200'
                    }`}
                  >
                    {status.type === 'success' ? (
                      <CheckCircle2
                        className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    ) : (
                      <AlertCircle
                        className="w-5 h-5 text-amber-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    )}
                    <span>{status.text}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#3B82F6] hover:bg-blue-600 disabled:opacity-60 text-white font-semibold text-sm shadow-sm transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  {submitting ? 'Submitting...' : CORPORATE_TRAINING.ctaLabel}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
