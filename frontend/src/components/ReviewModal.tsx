import { useId, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Star } from 'lucide-react';
import { ModalDialog } from './ModalDialog';
import { ALL_COURSES } from '../data/siteContent';
import { submitStudentReview } from '../lib/api';

interface ReviewModalProps {
  open: boolean;
  onClose: () => void;
}

export function ReviewModal({ open, onClose }: ReviewModalProps) {
  const formId = useId();
  const [name, setName] = useState('');
  const [course, setCourse] = useState(ALL_COURSES[0].courseTitle);
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    setSubmitting(true);
    setStatus(null);

    const res = await submitStudentReview({
      name: name.trim(),
      course,
      rating,
      review: review.trim(),
    });

    setSubmitting(false);

    if (res.ok) {
      setStatus({ type: 'success', text: res.message });
      setName('');
      setReview('');
      setRating(5);
    } else {
      setStatus({ type: 'error', text: res.message });
    }
  };

  return (
    <ModalDialog
      open={open}
      onClose={onClose}
      title="Write a Review"
      subtitle="Your reviews help our new students confirm their credibility to join us and learn skills to carve out their future."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label
            htmlFor={`${formId}-name`}
            className="block text-sm font-medium text-[#172033] mb-1.5"
          >
            Your Name <span className="text-red-600" aria-hidden="true">*</span>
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
            placeholder="e.g. Rupak Nayak"
            className="form-control w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-[#172033]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor={`${formId}-course`}
              className="block text-sm font-medium text-[#172033] mb-1.5"
            >
              Course Attended <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <select
              id={`${formId}-course`}
              name="course"
              required
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              className="form-control w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-[#172033]"
            >
              {ALL_COURSES.map((c) => (
                <option key={c.slug} value={c.courseTitle}>
                  {c.courseTitle}
                </option>
              ))}
            </select>
          </div>

          <div>
            <span className="block text-sm font-medium text-[#172033] mb-1.5">
              Rating
            </span>
            <div className="flex items-center gap-1.5 py-1.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  aria-label={`${star} out of 5 stars`}
                  className="p-1 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  <Star
                    className={`w-6 h-6 ${
                      star <= rating
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-slate-300'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <label
            htmlFor={`${formId}-review`}
            className="block text-sm font-medium text-[#172033] mb-1.5"
          >
            Your Review <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <textarea
            id={`${formId}-review`}
            name="review"
            required
            minLength={10}
            rows={4}
            value={review}
            onChange={(e) => setReview(e.target.value)}
            placeholder="Share your learning experience at StackSoul..."
            className="form-control w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-[#172033]"
          />
        </div>

        <p className="text-xs text-slate-500">
          Reviews are submitted to the StackSoul FastAPI endpoint (
          <code className="text-slate-700">/api/reviews</code>) when the backend
          service is running.
        </p>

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

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            Close
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="px-5 py-2.5 rounded-xl bg-[#3B82F6] hover:bg-blue-600 disabled:opacity-60 text-white text-sm font-semibold cursor-pointer"
          >
            {submitting ? 'Submitting...' : 'Submit Review'}
          </button>
        </div>
      </form>
    </ModalDialog>
  );
}
