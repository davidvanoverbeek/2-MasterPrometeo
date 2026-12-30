import {
  useCallback,
  useState,
  useEffect,
} from "react";

import { AuthContext } from "./auth";
import { getMe } from "../services/api";

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [user, setUser] = useState(null);

  const applyUserResponse = useCallback((res) => {
    if (res.error) {
      localStorage.removeItem("token");
      setToken("");
      setUser(null);
      return;
    }

    setUser(res);
  }, []);

  const loadUser = useCallback(async () => {
    if (!token) {
      return;
    }

    const res = await getMe(token);
    applyUserResponse(res);
  }, [token, applyUserResponse]);

  useEffect(() => {
    if (!token) {
      return;
    }

    let isCurrent = true;
    getMe(token).then((res) => {
      if (isCurrent) {
        applyUserResponse(res);
      }
    });

    return () => {
      isCurrent = false;
    };
  }, [token, applyUserResponse]);

  const login = useCallback((newToken, userData) => {
    localStorage.setItem("token", newToken);
    setToken(newToken);
    setUser(userData);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    setToken("");
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{ token, user, setUser, login, logout, loadUser }}>
      {children}
    </AuthContext.Provider>
  );
};
