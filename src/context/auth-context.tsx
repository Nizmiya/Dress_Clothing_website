"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { User } from "@/lib/types";
import {
  USERS_KEY,
  SESSION_KEY,
  generateId,
  getItem,
  hashPassword,
  setItem,
  removeItem,
} from "@/lib/storage";

type AuthUser = Omit<User, "password">;

type AuthContextType = {
  user: AuthUser | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (
    name: string,
    email: string,
    password: string
  ) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const session = getItem<AuthUser | null>(SESSION_KEY, null);
    setUser(session);
    setIsLoading(false);
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const users = getItem<User[]>(USERS_KEY, []);
    const hashed = await hashPassword(password);
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === hashed
    );

    if (!found) {
      return { success: false, error: "Invalid email or password" };
    }

    const { password: _, ...authUser } = found;
    setUser(authUser);
    setItem(SESSION_KEY, authUser);
    return { success: true };
  }, []);

  const register = useCallback(
    async (name: string, email: string, password: string) => {
      const users = getItem<User[]>(USERS_KEY, []);

      if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
        return { success: false, error: "An account with this email already exists" };
      }

      if (password.length < 6) {
        return { success: false, error: "Password must be at least 6 characters" };
      }

      const hashed = await hashPassword(password);
      const newUser: User = {
        id: generateId(),
        name,
        email: email.toLowerCase(),
        password: hashed,
        createdAt: new Date().toISOString(),
      };

      users.push(newUser);
      setItem(USERS_KEY, users);

      const { password: _, ...authUser } = newUser;
      setUser(authUser);
      setItem(SESSION_KEY, authUser);
      return { success: true };
    },
    []
  );

  const logout = useCallback(() => {
    setUser(null);
    removeItem(SESSION_KEY);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
