const env = {
  VITE_API_BASE_URL: import.meta.env.VITE_API_BASE_URL || "/api",
  VITE_APP_NAME: import.meta.env.VITE_APP_NAME || "HMTS",
  VITE_APP_VERSION: import.meta.env.VITE_APP_VERSION || "1.0.0",
} as const;

export default env;
