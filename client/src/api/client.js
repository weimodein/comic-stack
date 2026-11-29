// Small fetch helpers. Same origin in dev (Vite proxies /api), so cookies just work.
async function get(path) {
  const res = await fetch(`/api${path}`, { credentials: 'same-origin' });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(body.error || 'Request failed'), { status: res.status });
  return body;
}

export const api = {
  comics: (params = {}) => {
    const qs = new URLSearchParams(Object.entries(params).filter(([, v]) => v)).toString();
    return get(`/comics${qs ? `?${qs}` : ''}`);
  },
  comic: (id) => get(`/comics/${id}`),
  genres: () => get('/genres'),
  categories: () => get('/categories'),
};
