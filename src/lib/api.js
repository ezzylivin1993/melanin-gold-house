// Thin client for the shop's own API (server/server.js). Same-origin, JSON in and out.
const TOKEN_KEY = "mgh-staff-token";

export const getToken = () => { try { return sessionStorage.getItem(TOKEN_KEY) || ""; } catch { return ""; } };
export const setToken = (t) => { try { t ? sessionStorage.setItem(TOKEN_KEY, t) : sessionStorage.removeItem(TOKEN_KEY); } catch { /* ignore */ } };

const url = (path) => import.meta.env.BASE_URL.replace(/\/$/, "") + path;

export async function api(path, { method = "GET", body, auth = false } = {}) {
  const headers = {};
  if (body !== undefined) headers["content-type"] = "application/json";
  if (auth && getToken()) headers.authorization = `Bearer ${getToken()}`;
  let res;
  try {
    res = await fetch(url(path), { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
  } catch {
    const e = new Error("network"); e.data = { error: "We couldn’t reach the server. Check your connection and try again." }; throw e;
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) { const e = new Error(data.error || `HTTP ${res.status}`); e.status = res.status; e.data = data; throw e; }
  return data;
}

export const postJson = (path, body) => api(path, { method: "POST", body });
