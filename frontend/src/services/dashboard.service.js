const API = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/+$/, "");

export async function getDashboardStats() {
  const res = await fetch(`${API}/dashboard`);
  let data = null;
  try {
    data = await res.json();
  } catch {
    /* no body */
  }
  if (!res.ok) throw new Error(data?.message || "Could not load dashboard statistics");
  return data;
}
