// Small helper around fetch. In dev, Vite proxies /api -> http://localhost:8080 (Spring Boot)
// In production set VITE_API_URL (e.g. https://my-backend.onrender.com)
const BASE = import.meta.env.VITE_API_URL || "";

export const TOKEN_KEY = "shopsy_token";

async function request(path, options = {}) {
  const token = localStorage.getItem(TOKEN_KEY);
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;

  let res;
  try {
    res = await fetch(`${BASE}${path}`, { ...options, headers });
  } catch {
    throw new Error("Cannot reach the server. Is the Spring Boot backend running?");
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || `Request failed (${res.status})`);
  }
  return data;
}

// ---- Products & orders ----
export const getProducts = () => request("/api/products");

export const createOrder = (order) =>
  request("/api/orders", { method: "POST", body: JSON.stringify(order) });

// ---- Auth ----
// Both return: { token: "...", user: { id, name, email } }
export const registerUser = (body) =>
  request("/api/auth/register", { method: "POST", body: JSON.stringify(body) });

export const loginUser = (body) =>
  request("/api/auth/login", { method: "POST", body: JSON.stringify(body) });
