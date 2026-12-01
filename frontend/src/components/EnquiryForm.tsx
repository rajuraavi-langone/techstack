import { useEffect, useId, useState, type FormEvent } from 'react';
import { CheckCircle2, AlertCircle, Send } from 'lucide-react';
import { ALL_COURSES } from '../data/siteContent';
import { submitCourseEnquiry } from '../lib/api';

interface EnquiryFormProps {
  defaultCourse?: string;
  compact?: boolean;
  onSuccess?: () => void;
}

export function EnquiryForm({
  defaultCourse = '',
  compact = false,
  onSuccess,
}: EnquiryFormProps) {
  const formId = useId();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [course, setCourse] = useState(defaultCourse);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    if (defaultCourse) {
      setCourse(defaultCourse);
    }
  }, [defaultCourse]);

  const markTouched = (field: string) =>
    setTouched((prev) => ({ ...prev, [field]: true }));

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (!form.checkValidity()) {
      setTouched({ name: true, email: true, phone: true, course: true });
      const firstInvalid = form.querySelector<HTMLElement>(':invalid');
      firstInvalid?.focus();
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
      message: message.trim(),
    });

    setSubmitting(false);

    if (res.ok) {
      setStatus({ type: 'success', text: res.message });
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
      setTouched({});
      onSuccess?.();
    } else {
      setStatus({ type: 'error', text: res.message });
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className={compact ? 'space-y-4' : 'grid grid-cols-1 sm:grid-cols-2 gap-4'}>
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
            onBlur={() => markTouched('name')}
            aria-invalid={touched.name && name.trim().length < 2 ? 'true' : 'false'}
            placeholder="Your full name"
            className="form-control w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-[#172033] placeholder:text-slate-400"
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
            onBlur={() => markTouched('email')}
            aria-invalid={
              touched.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
                ? 'true'
                : 'false'
            }
            placeholder="you@example.com"
            className="form-control w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-[#172033] placeholder:text-slate-400"
          />
        </div>
      </div>

      <div className={compact ? 'space-y-4' : 'grid grid-cols-1 sm:grid-cols-2 gap-4'}>
        <div>
          <label
            htmlFor={`${formId}-phone`}
            className="block text-sm font-medium text-[#172033] mb-1.5"
          >
            Phone number <span className="text-red-600" aria-hidden="true">*</span>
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
            onBlur={() => markTouched('phone')}
            aria-invalid={touched.phone && phone.trim().length < 7 ? 'true' : 'false'}
            placeholder="+91 90528 16385"
            className="form-control w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-[#172033] placeholder:text-slate-400"
          />
        </div>

        <div>
          <label
            htmlFor={`${formId}-course`}
            className="block text-sm font-medium text-[#172033] mb-1.5"
          >
            Course <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <select
            id={`${formId}-course`}
            name="course"
            required
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            onBlur={() => markTouched('course')}
            aria-invalid={touched.course && !course ? 'true' : 'false'}
            className="form-control w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-[#172033]"
          >
            <option value="">Select a course</option>
            {ALL_COURSES.map((c) => (
              <option key={c.slug} value={c.courseTitle}>
                {c.courseTitle}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor={`${formId}-message`}
          className="block text-sm font-medium text-[#172033] mb-1.5"
        >
          Message
        </label>
        <textarea
          id={`${formId}-message`}
          name="message"
          rows={compact ? 3 : 4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share your preferred batch timing or questions about the course..."
          className="form-control w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-[#172033] placeholder:text-slate-400 resize-y"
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
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
          ) : (
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
          )}
          <span>{status.text}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#3B82F6] hover:bg-blue-600 disabled:opacity-60 text-white font-semibold text-sm shadow-sm transition-all cursor-pointer"
      >
        <Send className="w-4 h-4" aria-hidden="true" />
        {submitting ? 'Submitting...' : 'Submit'}
      </button>
    </form>
  );
}
