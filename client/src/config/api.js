const API_BASE_URL = (
  import.meta.env.VITE_API_URL ?? ""
).replace(/\/+$/, "");

export async function secureFetch(url, options = {}) {
  const method = (options.method || "GET").toUpperCase();

  const headers = new Headers(options.headers || {});

  if (!["GET", "HEAD", "OPTIONS"].includes(method)) {
    const csrfResponse = await fetch(
      `${API_BASE_URL}/api/auth/csrf`,
      {
        credentials: "include",
        cache: "no-store",
      }
    );

    if (!csrfResponse.ok) {
      throw new Error("Unable to retrieve security token.");
    }

    const csrf = await csrfResponse.json();

    headers.set(csrf.headerName, csrf.token);
  }

  return fetch(url, {
    ...options,
    method,
    headers,
    credentials: "include",
  });
}

export default API_BASE_URL;
