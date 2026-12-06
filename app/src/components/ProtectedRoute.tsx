import { type ReactNode } from "react";
import useAuth from "../zustand/auth";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const user = useAuth((s) => s.currentUser);
  const ispending = useAuth((s) => s.isPendingUser);

  if (!ispending && !user) {
    return <Navigate to={"/?status=noAuth"} />;
  }

  return children;
}
