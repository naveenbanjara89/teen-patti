import { createContext, useContext, useState, ReactNode } from "react";

interface AuthContextType {
  isAuthenticated: boolean;
  user: { name: string; email: string; role: string } | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return sessionStorage.getItem("tp_auth") === "true";
  });
  const [user, setUser] = useState<AuthContextType["user"]>(() => {
    const stored = sessionStorage.getItem("tp_user");
    return stored ? JSON.parse(stored) : null;
  });

  const login = (email: string, password: string) => {
    // Demo login - accepts any non-empty credentials
    if (email && password) {
      const u = { name: "Admin User", email, role: "Super Admin" };
      setIsAuthenticated(true);
      setUser(u);
      sessionStorage.setItem("tp_auth", "true");
      sessionStorage.setItem("tp_user", JSON.stringify(u));
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    sessionStorage.removeItem("tp_auth");
    sessionStorage.removeItem("tp_user");
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
