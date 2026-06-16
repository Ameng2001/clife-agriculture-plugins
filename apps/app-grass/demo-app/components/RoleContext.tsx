"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { ROLES, DEFAULT_ROLE, type Role } from "@/lib/role";

type Ctx = { role: Role; setRole: (r: Role) => void };

const RoleCtx = createContext<Ctx>({ role: DEFAULT_ROLE, setRole: () => {} });

export function RoleProvider({ children }: { children: ReactNode }) {
  const [role, setRoleState] = useState<Role>(DEFAULT_ROLE);

  useEffect(() => {
    const saved = (typeof window !== "undefined" && localStorage.getItem("wencao.role")) as Role | null;
    if (saved && ROLES[saved]) setRoleState(saved);
  }, []);

  function setRole(r: Role) {
    setRoleState(r);
    if (typeof window !== "undefined") localStorage.setItem("wencao.role", r);
  }

  return <RoleCtx.Provider value={{ role, setRole }}>{children}</RoleCtx.Provider>;
}

export const useRole = () => useContext(RoleCtx);
