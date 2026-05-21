const API_BASE = "http://localhost:4000/api";

function authHeader() {
  const token = localStorage.getItem("menuminds_token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function fetchApi(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...authHeader(),
      ...(options.headers || {})
    }
  });
  if (!response.ok) throw new Error(`API error: ${response.status}`);
  return response.json();
}

export function postApi(path, body) {
  return fetchApi(path, { method: "POST", body: JSON.stringify(body) });
}

export function putApi(path, body) {
  return fetchApi(path, { method: "PUT", body: JSON.stringify(body) });
}

export function deleteApi(path) {
  return fetchApi(path, { method: "DELETE" });
}

export const api = {
  getPopularity: () => fetchApi("/popularity"),
  deleteOrder: (id) => deleteApi(`/orders/${id}`),
  deleteRecipe: (id) => deleteApi(`/recipes/${id}`),
  deleteMenuItem: (id) => deleteApi(`/menu/${id}`),
  updateMenuItem: (id, data) => putApi(`/menu/${id}`, data),
};
