import { createContext, useContext, useState, useEffect } from "react";
import { api } from "../api/axios";
import { setupInterceptors } from "./setupInterceptor";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(
    localStorage.getItem("token") || null
  );

  // 🔄 Setup interceptor to inject token
  useEffect(() => {
    setupInterceptors(
      () => localStorage.getItem("token"),
      setAccessToken,
      setUser
    );
  }, []);

  return (
    <AuthContext.Provider value={{ user, setAccessToken, accessToken }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
