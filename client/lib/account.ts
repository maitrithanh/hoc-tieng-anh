export type Account = { id: number; name: string; email: string; avatar_url: string; language: string | null };

export type AccountMode = "login" | "register";

export const ACCOUNT_SESSION_CHANGED = "lentrinh:account-session-changed";

export class ApiRequestError extends Error {
  constructor(readonly status: number, message: string) {
    super(message);
  }
}

function apiOrigin() {
  const configured = process.env.NEXT_PUBLIC_API_URL;
  if (configured) return configured.replace(/\/$/, "");

  const { protocol, hostname } = window.location;
  return hostname === "localhost" || hostname === "127.0.0.1" ? `${protocol}//${hostname}:8000` : "";
}

export function accountAvatarUrl(url: string) {
  return url.startsWith("/api/avatars/") ? `${apiOrigin()}${url}` : url;
}

async function request(path: string, options?: RequestInit) {
  try {
    return await fetch(`${apiOrigin()}${path}`, {
      ...options,
      cache: "no-store",
      credentials: "include",
      headers: { Accept: "application/json", ...options?.headers },
    });
  } catch (error) {
    if (options?.signal?.aborted) throw error;
    throw new Error("Chưa kết nối được với máy chủ tài khoản. Hãy thử lại.");
  }
}

async function readData<T>(response: Response): Promise<T> {
  const payload = await response.json().catch(() => null);
  if (!response.ok || !payload || typeof payload !== "object" || !("data" in payload)) {
    const errors: Record<string, string[]> = payload?.errors ?? {};
    throw new ApiRequestError(response.status, Object.values(errors)[0]?.[0] ?? payload?.message ?? "Máy chủ chưa xử lý được yêu cầu. Hãy thử lại.");
  }
  return payload.data;
}

export async function apiGet<T>(path: string, signal?: AbortSignal): Promise<T> {
  return readData<T>(await request(path, { signal }));
}

export async function getAccount(signal: AbortSignal) {
  const response = await request("/api/auth/me", { signal });
  return response.status === 401 ? null : readData<Account>(response);
}

async function post(path: string, body?: BodyInit, json = false) {
  const csrf = await request("/sanctum/csrf-cookie");
  const cookie = document.cookie.split(";").map((part) => part.trim()).find((part) => part.startsWith("XSRF-TOKEN="));
  if (!csrf.ok || !cookie) throw new Error("Chưa khởi tạo được phiên tài khoản. Hãy thử lại.");

  return request(path, {
    method: "POST",
    body,
    headers: {
      "X-XSRF-TOKEN": decodeURIComponent(cookie.slice("XSRF-TOKEN=".length)),
      ...(json ? { "Content-Type": "application/json" } : {}),
    },
  });
}

export async function apiPost<T>(path: string, body: object): Promise<T> {
  return readData<T>(await post(path, JSON.stringify(body), true));
}

export async function authenticate(mode: AccountMode, body: FormData) {
  const account = await readData<Account>(await post(`/api/auth/${mode}`, body));
  window.dispatchEvent(new Event(ACCOUNT_SESSION_CHANGED));
  return account;
}

export async function logoutAccount() {
  const response = await post("/api/auth/logout");
  if (!response.ok && response.status !== 401) await readData(response);
  window.dispatchEvent(new Event(ACCOUNT_SESSION_CHANGED));
}

export const saveLanguage = (language: string) => apiPost<Account>("/api/auth/language", { language });
