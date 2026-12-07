import axios from "axios";
import { AUTH_SESSION_EXPIRED_EVENT, getAccessToken } from "./authSession";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "",
});

api.interceptors.request.use(
  (config) => {
    const token = getAccessToken();

    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    const requestUrl = error.config?.url || "";
    const isLoginRequest = /(?:^|\/)auth\/login(?:[?#]|$)/.test(requestUrl);
    const authorization = error.config?.headers?.Authorization;
    const token = typeof authorization === "string" && authorization.startsWith("Bearer ")
      ? authorization.slice(7)
      : null;

    if (error.response?.status === 401 && !isLoginRequest && token) {
      window.dispatchEvent(new CustomEvent(AUTH_SESSION_EXPIRED_EVENT, { detail: token }));
    }
    return Promise.reject(error);
  }
);

export default api;
