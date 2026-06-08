// src/utils/api.js
// All requests go to our Express backend — the TMDB token never touches the browser.

const BASE = import.meta.env.VITE_API_BASE_URL ?? "";

async function apiFetch(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, options);
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error ?? `Request failed: ${res.status}`);
  }
  return res.json();
}

export const api = {
  getTrendingMovies: () => apiFetch("/api/trending/movies"),
  getMovieDetails: (id) => apiFetch(`/api/movies/${id}`),
  getTvDetails: (id) => apiFetch(`/api/tv/${id}`),
  getPersonDetails: (id) => apiFetch(`/api/person/${id}`),
  search: (q) => apiFetch(`/api/search?q=${encodeURIComponent(q)}`),
};
