import { createContext, useContext, useState, useEffect } from "react";
import { api, privateApi } from "../api/axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(sessionStorage.getItem("token") || null);

  // 🔄 Setup interceptor to inject token
  useEffect(() => {
    const reqInterceptor = privateApi.interceptors.request.use(
      (config) => {
        if (accessToken) {
          config.headers["Authorization"] = `Bearer ${accessToken}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    const resInterceptor = privateApi.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;
        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;
          try {
            // try refres
            await api.post("/auth/refresh").then((res) => {
              var bearerToken = res.headers["Authorization"];
              if (bearerToken) {
                var token = bearerToken.split(" ")[1];
                setAccessToken(token);
                sessionStorage.setItem("token", token);
              }
              originalRequest.headers["Authorization"] = `Bearer ${token}`;
              return privateApi(originalRequest);
            });
          } catch (err) {
            setUser(null);
            setAccessToken(null);
          }
        }
        return Promise.reject(error);
      }
    );

    return () => {
      privateApi.interceptors.request.eject(reqInterceptor);
      privateApi.interceptors.response.eject(resInterceptor);
    };
  }, [accessToken]);

  const login = async (email, password) => {
    const res = await api.post("/auth/login", { email, password });
    setUser(res.data.user);
    setAccessToken(res.data.accessToken); // backend should send token
  };

  const logout = async () => {
    await api.post("/auth/logout");
    setUser(null);
    setAccessToken(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, login, logout, setAccessToken, accessToken }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
