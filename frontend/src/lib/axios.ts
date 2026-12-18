import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";

const baseUrl = import.meta.env.VITE_API_BASE_URL;

if (!baseUrl) {
  throw new Error(`VITE_API_BASE_URL is missing in .env`);
}

export const api = axios.create({ baseURL: baseUrl, withCredentials: true });

type QueueItem = {
  resolve: () => void;
  reject: (error: unknown) => void;
};

let failedQueue: QueueItem[] = [];
let isRefreshing = false;

const processQueue = (error: unknown) => {
  failedQueue.forEach((item) => {
    if (error) {
      item.reject(error);
    } else {
      item.resolve();
    }
  });
  failedQueue = [];
};

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    // const refreshPath = originalRequest?.url === "/auth/refresh-token";
    const skipRefreshPath = [
      "/auth/refresh-token",
      "/login",
      "/register",
    ].includes(originalRequest?.url ?? "");

    if (
      error.response?.status === 401 &&
      !skipRefreshPath &&
      !originalRequest._retry
    ) {
      if (isRefreshing) {
        return new Promise<void>((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then(() => api(originalRequest));
      }

      isRefreshing = true;
      originalRequest._retry = true;

      try {
        await api.post("/auth/refresh-token");
        processQueue(null);
        return api(originalRequest);
      } catch (err) {
        processQueue(err);

        if (window.location.pathname.startsWith("/chat")) {
          window.location.href = "/login";
        }
        return Promise.reject(err);
      } finally {
        isRefreshing = false;
      }
    }
    return Promise.reject(error);
  },
);
