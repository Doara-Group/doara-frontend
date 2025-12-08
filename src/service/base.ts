import axios, { AxiosInstance, AxiosResponse, AxiosError, InternalAxiosRequestConfig } from "axios";

// Tạo axios instance
const http: AxiosInstance = axios.create({
  baseURL: process.env.VITE_API_URL || "http://172.16.3.103:8080/api/v1",
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request Interceptor
http.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Thêm token vào header nếu có (chỉ ở client-side)
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("access_token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }

    // Log request (chỉ trong development)
    if (process.env.NODE_ENV === "development") {
      console.log("Request:", {
        url: config.url,
        method: config.method,
        data: config.data,
      });
    }

    return config;
  },
  (error: AxiosError) => {
    console.error("Request Error:", error);
    return Promise.reject(error);
  }
);

// Response Interceptor
http.interceptors.response.use(
  (response: AxiosResponse) => {
    // Log response (chỉ trong development)
    if (process.env.NODE_ENV === "development") {
      console.log("Response:", {
        url: response.config.url,
        status: response.status,
        data: response.data,
      });
    }

    return response.data;
  },
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    // Xử lý lỗi 401 (Unauthorized) - chỉ ở client-side
    if (typeof window !== "undefined" && error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // Thử refresh token
        const refreshToken = localStorage.getItem("refresh_token");
        if (refreshToken) {
          const response = await axios.post(`${process.env.VITE_API_URL}/auth/refresh`, {
            refreshToken,
          });

          const { accessToken } = response.data;
          localStorage.setItem("access_token", accessToken);

          // Retry request với token mới
          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
          return http(originalRequest);
        }
      } catch (refreshError) {
        // Nếu refresh token thất bại, logout
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        window.location.href = "/login";
        return Promise.reject(refreshError);
      }
    }

    // Xử lý các lỗi khác
    const errorMessage = error.response?.data || error.message || "Có lỗi xảy ra";

    if (process.env.NODE_ENV === "development") {
      console.error("Response Error:", {
        url: error.config?.url,
        status: error.response?.status,
        message: errorMessage,
      });
    }

    return Promise.reject(error);
  }
);

export default http;
