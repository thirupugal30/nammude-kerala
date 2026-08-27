import { createContext, useContext, useEffect, useState, type ReactNode, useCallback } from "react";
import { authApi } from "../services";
import { getApiErrorMessage } from "../services/apiClient";

export interface AuthUser {
  id: string;
  email: string;
  displayName: string;
  role: "citizen" | "volunteer" | "organization_staff" | "moderator" | "admin" | "partner_viewer";
  language: "en-IN" | "ml-IN";
  status: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, displayName: string, role?: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("nk_token");
    if (!token) {
      setLoading(false);
      return;
    }
    authApi
      .me()
      .then((data) => setUser(data.user))
      .catch(() => {
        localStorage.removeItem("nk_token");
      })
      .finally(() => setLoading(false));
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    setError(null);
    try {
      const data = await authApi.login({ email, password });
      localStorage.setItem("nk_token", data.token);
      setUser(data.user);
    } catch (err) {
      setError(getApiErrorMessage(err));
      throw err;
    }
  }, []);

  const register = useCallback(
    async (email: string, password: string, displayName: string, role?: string) => {
      setError(null);
      try {
        const data = await authApi.register({ email, password, displayName, role });
        localStorage.setItem("nk_token", data.token);
        setUser(data.user);
      } catch (err) {
        setError(getApiErrorMessage(err));
        throw err;
      }
    },
    []
  );

  const logout = useCallback(() => {
    localStorage.removeItem("nk_token");
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, error, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
