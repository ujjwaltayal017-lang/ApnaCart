import axios from "axios";

const KEY = "apnacart_token";

export const setAuthToken = (token) => {
  try {
    if (token) localStorage.setItem(KEY, token);
  } catch { /* storage unavailable */ }
};

export const clearAuthToken = () => {
  try {
    localStorage.removeItem(KEY);
  } catch { /* storage unavailable */ }
};

// Send the token as a Bearer header too, so login keeps working even when the
// browser blocks third-party cookies (frontend and backend are on different domains).
axios.interceptors.request.use((config) => {
  try {
    const token = localStorage.getItem(KEY);
    if (token && !config.headers.Authorization) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch { /* storage unavailable */ }
  return config;
});
