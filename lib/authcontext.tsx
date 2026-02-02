"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";
import { dummyUsers } from "./dummyUser";
import { useRouter } from "next/navigation";
import { rolePermissions } from "./permission";
import { Permission } from "./permission";
/* =====================
   TYPES
===================== */

export type UserRole = "ADMIN" | "DDO" | "USER";



export interface AuthUser {
  name: string;
  designation: string;
  roles: UserRole[];
  permissions: Permission[]; // <- added permissions
}

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  login: (username: string, password: string) => void;
  logout: () => void;
}

/* =====================
   CONTEXT
===================== */

const AuthContext = createContext<AuthContextType | null>(null);

/* =====================
   PROVIDER
===================== */

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const router = useRouter();

  // Persist login (optional)
  useEffect(() => {
    const storedUser = localStorage.getItem("authUser");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (username: string, password: string) => {
    setLoading(true);

    const foundUser = dummyUsers.find(
      (u) => u.username === username && u.password === password
    );

    setTimeout(() => {
      if (foundUser) {
        // Compute permissions from roles
        const permissions = Array.from(
          new Set(foundUser.roles.flatMap((role) => rolePermissions[role]))
        );

        const loggedInUser: AuthUser = {
          name: foundUser.name,
          designation: foundUser.designation,
          roles: foundUser.roles,
          permissions, // <- assign permissions
        };
        setUser(loggedInUser);

        // Persist in localStorage
        localStorage.setItem("authUser", JSON.stringify(loggedInUser));
      } else {
        alert("Invalid credentials");
      }
      setLoading(false);
    }, 500);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("authUser");
    setTimeout(() => {
      router.push("/auth/signin");
    }, 0);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

/* =====================
   HOOK
===================== */

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
