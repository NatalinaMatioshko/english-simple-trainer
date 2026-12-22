import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { Loader } from "../Loader";
import { useAuth } from "../../context/AuthContext";
import { resolvePathAccess } from "../../utils/lessonAccess";
import { StudentAccessNotice } from "./StudentAccessNotice";

export function AccessGate({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const { loading, access } = useAuth();

  if (loading) {
    return <Loader label="Перевіряю доступ…" />;
  }

  const decision = resolvePathAccess(pathname, access);
  if (decision.type === "redirect") {
    return <Navigate to={decision.to} replace />;
  }
  if (decision.type === "blocked") {
    return <StudentAccessNotice />;
  }
  return children;
}
