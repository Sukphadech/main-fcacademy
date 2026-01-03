"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type UserRole = "admin" | "user";
const ADMIN_PASSWORD = "1234"; // 🔐 เปลี่ยนตรงนี้ได้


type RoleContextType = {
  role: UserRole;
  toggleRole: () => void;
};

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export function RoleProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<UserRole>("user");

  useEffect(() => {
    const savedRole = localStorage.getItem("role") as UserRole | null;
    if (savedRole === "admin" || savedRole === "user") {
      setRole(savedRole);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("role", role);
  }, [role]);

  const loginAdmin = (password: string) => {
    if (password === ADMIN_PASSWORD) {
      setRole("admin");
      return true;
    }
    return false;
  };

  const logout = () => {
    setRole("user");
    localStorage.removeItem("role");
  };

  return (
    <RoleContext.Provider value={{ role, loginAdmin, logout }}>
      {children}
    </RoleContext.Provider>
  );
}


export function useRole() {
  const context = useContext(RoleContext);
  if (!context) {
    throw new Error("useRole must be used inside RoleProvider");
  }
  return context;
}


