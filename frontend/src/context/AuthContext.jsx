/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import api from "../lib/axios.js";

const AuthContext = createContext(null);
const TOKEN_KEY = "ecomm-token";
const USER_KEY = "ecomm-user";

const readStoredValue = (key, fallback) => {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => window.localStorage.getItem(TOKEN_KEY) || "");
  const [user, setUser] = useState(() => readStoredValue(USER_KEY, null));

  useEffect(() => {
    if (token) {
      window.localStorage.setItem(TOKEN_KEY, token);
    } else {
      window.localStorage.removeItem(TOKEN_KEY);
    }
  }, [token]);

  useEffect(() => {
    if (user) {
      window.localStorage.setItem(USER_KEY, JSON.stringify(user));
    } else {
      window.localStorage.removeItem(USER_KEY);
    }
  }, [user]);

  const saveSession = useCallback(({ accessToken, user: nextUser }) => {
    setToken(accessToken);
    setUser(nextUser);
  }, []);

  const getErrorMessage = useCallback((error, fallback) => {
    return error?.response?.data?.message || fallback;
  }, []);

  const login = useCallback(async ({ email, password }) => {
    try {
      const response = await api.post("/users/login", { email, password });
      saveSession(response.data.data);
      toast.success(response.data.message || "Signed in successfully");

      return response.data.data;
    } catch (error) {
      toast.error(getErrorMessage(error, "Unable to sign in"));
      throw error;
    }
  }, [getErrorMessage, saveSession]);

  const adminLogin = useCallback(async ({ email, password }) => {
    try {
      const response = await api.post("/users/admin/login", { email, password });
      saveSession(response.data.data);
      toast.success(response.data.message || "Admin signed in successfully");

      return response.data.data;
    } catch (error) {
      toast.error(getErrorMessage(error, "Admin access required"));
      throw error;
    }
  }, [getErrorMessage, saveSession]);

  const register = useCallback(async ({ firstName, lastName, email, password }) => {
    try {
      const response = await api.post("/users/register", { firstName, lastName, email, password });
      saveSession(response.data.data);
      toast.success(response.data.message || "Account created successfully");

      return response.data.data;
    } catch (error) {
      toast.error(getErrorMessage(error, "Unable to create account"));
      throw error;
    }
  }, [getErrorMessage, saveSession]);

  const forgotPassword = async ({ email }) => {
    toast.success(`Password reset link prepared for ${email}`);
    return { email };
  };

  const logout = useCallback(async () => {
    if (token) {
      try {
        await api.post("/users/logout");
      } catch {
        // Local logout should still clear stale or expired sessions.
      }
    }

    setToken("");
    setUser(null);
    toast.success("Signed out");
  }, [token]);

  const value = useMemo(
    () => ({
      token,
      user,
      isAuthenticated: Boolean(token),
      isAdmin: user?.role === "admin",
      login,
      adminLogin,
      register,
      forgotPassword,
      logout,
    }),
    [adminLogin, login, logout, register, token, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}
