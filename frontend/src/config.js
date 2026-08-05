// Base URL for the Flask backend.
// Set VITE_API_URL in a .env file (or your host's env settings) for deployment.
// Falls back to local dev if unset.
export const API_BASE_URL =
  import.meta.env.VITE_API_URL ?? "http://127.0.0.1:5000";
