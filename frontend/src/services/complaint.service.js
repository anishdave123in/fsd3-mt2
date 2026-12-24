const API = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/+$/, "");
const BASE = `${API}/complaints`;

async function request(url, options = {}) {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  let data = null;
  try {
    data = await res.json();
  } catch {
    /* no body */
  }
  if (!res.ok) {
    const detail = data?.errors?.length ? data.errors.join(", ") : data?.message;
    throw new Error(detail || `Request failed (${res.status})`);
  }
  return data;
}

export const getComplaints = ({ rollNumber = "", category = "", status = "" } = {}) => {
  const params = new URLSearchParams();
  if (rollNumber) params.set("rollNumber", rollNumber);
  if (category) params.set("category", category);
  if (status) params.set("status", status);
  const qs = params.toString();
  return request(qs ? `${BASE}?${qs}` : BASE);
};

export const getComplaintById = (id) => request(`${BASE}/${id}`);

export const createComplaint = (payload) =>
  request(BASE, { method: "POST", body: JSON.stringify(payload) });

export const updateComplaint = (id, payload) =>
  request(`${BASE}/${id}`, { method: "PUT", body: JSON.stringify(payload) });

export const deleteComplaint = (id) => request(`${BASE}/${id}`, { method: "DELETE" });
