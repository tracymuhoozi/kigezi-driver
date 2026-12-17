
export const API_URL = 'http://192.168.1.12:8000';

export const DEMO_OTP = '123456';

let authToken: string | null = null;

export function getAuthToken() {
  return authToken;
}

async function post<T>(path: string, body: unknown): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error("Can't reach the server. Check your Wi-Fi and try again.");
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(typeof data.detail === 'string' ? data.detail : 'Something went wrong. Please try again.');
  }
  return data as T;
}

export async function sendOtp(phone: string): Promise<void> {
  await post('/auth/request-otp', { phone });
}

export async function verifyOtp(
  phone: string,
  code: string,
  role: 'rider' | 'driver' = 'driver',
): Promise<{ phone: string }> {
  const data = await post<{ token: string; user: { phone: string } }>('/auth/verify-otp', {
    phone,
    code,
    role,
  });
  authToken = data.token;
  return { phone: data.user.phone };
}