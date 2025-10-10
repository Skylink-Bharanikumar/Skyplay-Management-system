// setupInterceptors.js
import { api } from "../api/axios";

export const setupInterceptors = (getAccessToken, setAccessToken, setUser) => {
  api.interceptors.request.use((config) => {
    const token = getAccessToken();
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  });

  api.interceptors.response.use(
    (response) => response,
    async (error) => {
      const originalRequest = error.config;
      if (error.response?.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;
        try {
          const res = await api.post("/refresh");
          const bearerToken = res.headers["Authorization"];
          if (bearerToken) {
            const token = bearerToken.split(" ")[1];
            localStorage.setItem("token", token);
            setAccessToken(token);
            originalRequest.headers.Authorization = `Bearer ${token}`;
            return api(originalRequest);
          }
        } catch (err) {
          setUser(null);
          setAccessToken(null);
        }
      }
      return Promise.reject(error);
    }
  );
};