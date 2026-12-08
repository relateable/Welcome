// Base HTTP client. Set EXPO_PUBLIC_API_URL in a .env file.
const BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? '';

export async function apiRequest<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...init?.headers },
  });
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`);
  }
  return res.json() as Promise<T>;
}
