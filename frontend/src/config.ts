const rawBackendUrl = import.meta.env.VITE_BACKEND_URL || "http://localhost:4000";

export const BACKEND_URL = rawBackendUrl.replace(/\/$/, "");
export const APP_BACKEND_URL = `${BACKEND_URL}/app`;
