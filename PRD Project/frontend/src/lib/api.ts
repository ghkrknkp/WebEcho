// Base URL of the Render backend, e.g. https://webecho-backend.onrender.com
// Set VITE_API_URL as an environment variable in the Vercel project settings.
// Vite inlines this at build time, so it must be set BEFORE the build runs.
const API_BASE_URL = import.meta.env.VITE_API_URL || '';

if (!API_BASE_URL && import.meta.env.PROD) {
  // Fails loudly in production instead of silently hitting the wrong host.
  console.error(
    'VITE_API_URL is not set. API requests will fail. ' +
    'Set it in your Vercel project environment variables.'
  );
}

export function apiUrl(path: string): string {
  return `${API_BASE_URL}${path}`;
}
