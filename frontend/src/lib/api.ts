const API_BASE = import.meta.env.VITE_API_BASE_URL ?? '';

export interface ApiResult {
  ok: boolean;
  message: string;
  offlineFallback?: boolean;
}

async function postJson<T extends object>(path: string, payload: T): Promise<ApiResult> {
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errBody = await res.json().catch(() => null);
      const detail =
        typeof errBody?.detail === 'string'
          ? errBody.detail
          : 'Please verify your details and try again.';
      return { ok: false, message: detail };
    }

    const data = await res.json();
    return {
      ok: true,
      message: data.message ?? 'Submitted successfully.',
    };
  } catch {
    return {
      ok: false,
      offlineFallback: true,
      message:
        'Backend API server is not reachable right now. Start the FastAPI server or configure VITE_API_BASE_URL to enable live submission.',
    };
  }
}

export function submitCourseEnquiry(payload: {
  name: string;
  email: string;
  phone: string;
  course: string;
  message: string;
}) {
  return postJson('/api/enquiries', payload);
}

export function submitCorporateEnquiry(payload: {
  name: string;
  email: string;
  phone: string;
  company_name: string;
  training_requirement: string;
}) {
  return postJson('/api/corporate-enquiries', payload);
}

export function submitStudentReview(payload: {
  name: string;
  course: string;
  rating: number;
  review: string;
}) {
  return postJson('/api/reviews', payload);
}
