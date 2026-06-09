"use client";

const ACCESS_TOKEN_KEY = "admin_access_token";
const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

// ─── Token helpers ────────────────────────────────────────────────────────────

export function getAccessToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(ACCESS_TOKEN_KEY);
}

export function setAccessToken(token: string): void {
  localStorage.setItem(ACCESS_TOKEN_KEY, token);
}

export function clearAccessToken(): void {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
}

// ─── Token refresh ────────────────────────────────────────────────────────────

let refreshPromise: Promise<string | null> | null = null;

async function refreshAccessToken(): Promise<string | null> {
  if (refreshPromise) return refreshPromise;

  refreshPromise = (async () => {
    try {
      const res = await fetch(`${API_URL}/api/v1/auth/refresh`, {
        method: "POST",
        credentials: "include", // sends httpOnly refresh_token cookie
      });
      if (!res.ok) throw new Error("Refresh failed");
      const data: { access_token: string } = await res.json();
      setAccessToken(data.access_token);
      return data.access_token;
    } catch {
      clearAccessToken();
      window.location.href = "/admin/login";
      return null;
    } finally {
      refreshPromise = null;
    }
  })();

  return refreshPromise;
}

// ─── Core fetch wrapper ───────────────────────────────────────────────────────

interface FetchOptions extends RequestInit {
  params?: Record<string, string | number | boolean>;
}

async function adminFetch<T>(
  path: string,
  options: FetchOptions = {},
  retried = false
): Promise<T> {
  const { params, ...init } = options;

  let url = `${API_URL}${path}`;
  if (params) {
    const qs = new URLSearchParams(
      Object.entries(params).map(([k, v]) => [k, String(v)])
    );
    url += `?${qs.toString()}`;
  }

  const token = getAccessToken();

  const res = await fetch(url, {
    ...init,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...init.headers,
    },
  });

  if (res.status === 401 && !retried) {
    const newToken = await refreshAccessToken();
    if (newToken) return adminFetch<T>(path, options, true);
    throw new Error("Authentication required");
  }

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`API ${res.status}: ${body}`);
  }

  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

// ─── Public API ───────────────────────────────────────────────────────────────

export const adminApi = {
  get<T>(path: string, params?: Record<string, string | number | boolean>) {
    return adminFetch<T>(path, { method: "GET", params });
  },

  post<T>(path: string, body?: unknown) {
    return adminFetch<T>(path, {
      method: "POST",
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  },

  patch<T>(path: string, body?: unknown) {
    return adminFetch<T>(path, {
      method: "PATCH",
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  },

  delete<T = void>(path: string) {
    return adminFetch<T>(path, { method: "DELETE" });
  },

  async upload<T>(path: string, file: File, field = "file"): Promise<T> {
    const token = getAccessToken();
    const formData = new FormData();
    formData.append(field, file);

    const res = await fetch(`${API_URL}${path}`, {
      method: "POST",
      credentials: "include",
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: formData,
    });

    if (!res.ok) {
      const body = await res.text();
      throw new Error(`Upload ${res.status}: ${body}`);
    }
    return res.json() as Promise<T>;
  },
};

// ─── Auth helpers ─────────────────────────────────────────────────────────────

export async function adminLogin(email: string, password: string): Promise<void> {
  const data = await adminFetch<{ access_token: string }>("/api/v1/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  setAccessToken(data.access_token);
}

export async function adminLogout(): Promise<void> {
  try {
    await adminFetch("/api/v1/auth/logout", { method: "POST" });
  } finally {
    clearAccessToken();
    window.location.href = "/admin/login";
  }
}
