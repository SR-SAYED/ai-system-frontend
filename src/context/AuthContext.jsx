import { createContext, useContext, useState } from "react";
import { login } from "../api/auth";
import { logger } from "../utils/logger";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [role, setRole] = useState(localStorage.getItem("role"));

  const loginUser = async (email, password) => {
    const res = await login({ email, password });

    if (!res.token) return res;

    const payload = JSON.parse(atob(res.token.split(".")[1]));

    localStorage.setItem("token", res.token);
    localStorage.setItem("role", payload.role);

    setToken(res.token);
    setRole(payload.role);

    logger.info("LOGIN SUCCESS", payload);

    return res;
  };

  const logout = () => {
    localStorage.clear();
    setToken(null);
    setRole(null);
  };

  return (
    <AuthContext.Provider value={{ token, role, loginUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
