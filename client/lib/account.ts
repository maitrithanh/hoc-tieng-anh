export type Account = { id: number; name: string; email: string; avatar_url: string };

export type AccountMode = "login" | "register";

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

async function readAccount(response: Response): Promise<Account> {
  const payload = await response.json().catch(() => null);
  if (!response.ok || !payload?.data) {
    const errors: Record<string, string[]> = payload?.errors ?? {};
    throw new Error(Object.values(errors)[0]?.[0] ?? payload?.message ?? "Máy chủ chưa xử lý được yêu cầu. Hãy thử lại.");
  }
  return payload.data;
}

export async function getAccount(signal: AbortSignal) {
  const response = await request("/api/auth/me", { signal });
  return response.status === 401 ? null : readAccount(response);
}

async function submitAccount(path: string, body?: FormData) {
  const csrf = await request("/sanctum/csrf-cookie");
  const cookie = document.cookie.split(";").map((part) => part.trim()).find((part) => part.startsWith("XSRF-TOKEN="));
  if (!csrf.ok || !cookie) throw new Error("Chưa khởi tạo được phiên tài khoản. Hãy thử lại.");

  return request(`/api/auth/${path}`, {
    method: "POST",
    body,
    headers: { "X-XSRF-TOKEN": decodeURIComponent(cookie.slice("XSRF-TOKEN=".length)) },
  });
}

export async function authenticate(mode: AccountMode, body: FormData) {
  return readAccount(await submitAccount(mode, body));
}

export async function logoutAccount() {
  const response = await submitAccount("logout");
  if (!response.ok && response.status !== 401) await readAccount(response);
}
