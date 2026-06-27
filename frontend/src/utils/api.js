const BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `API xatosi: ${res.status}`);
  }
  return data;
}

function authHeaders() {
  const token = localStorage.getItem("uzmovie_token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export const api = {
  getFeatured: () => request("/movies/featured"),
  getNew: () => request("/movies/new"),
  getTop: () => request("/movies/top"),
  getMovies: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return request(`/movies?${q}`);
  },
  getMovie: (id) => request(`/movies/${id}`),
  search: (q) => request(`/search?q=${encodeURIComponent(q)}`),
  aiRecommend: (body) => request("/ai/recommend", { method: "POST", body: JSON.stringify(body) }),
  aiDescribe: (movieId) => request("/ai/describe", { method: "POST", body: JSON.stringify({ movieId }) }),

  register: (body) => request("/auth/register", { method: "POST", body: JSON.stringify(body) }),
  login: (body) => request("/auth/login", { method: "POST", body: JSON.stringify(body) }),
  me: () => request("/auth/me", { headers: authHeaders() }),
};
