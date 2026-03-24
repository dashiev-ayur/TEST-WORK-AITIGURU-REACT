import {
  type AxiosError,
  type InternalAxiosRequestConfig,
} from "axios";
import { http } from "@/shared/api/httpClient";
import { getOrRefreshAccessToken } from "@/shared/api/tokenRefresh";
import {
  clearTokens,
  getAccessToken,
  getRefreshToken,
} from "@/shared/stores/authStore";

function isAuthPath(url?: string): boolean {
  if (!url) {
    return false;
  }
  return url.includes("/auth/login") || url.includes("/auth/refresh");
}

type RequestWithRetry = InternalAxiosRequestConfig & { _retry?: boolean };

http.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

http.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as RequestWithRetry | undefined;

    if (error.response?.status !== 401 || !originalRequest) {
      return Promise.reject(error);
    }

    if (isAuthPath(originalRequest.url)) {
      return Promise.reject(error);
    }

    if (originalRequest._retry) {
      return Promise.reject(error);
    }

    if (!getRefreshToken()) {
      clearTokens();
      return Promise.reject(error);
    }

    try {
      const token = await getOrRefreshAccessToken();
      originalRequest._retry = true;
      originalRequest.headers.Authorization = `Bearer ${token}`;
      return http.request(originalRequest);
    } catch (e) {
      return Promise.reject(e);
    }
  },
);

export { http, httpRaw } from "@/shared/api/httpClient";
