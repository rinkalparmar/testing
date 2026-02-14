import type { JSX } from "react";
import { Navigate } from "react-router-dom";

export default function PrivateRoute({ children }: { children: JSX.Element }) {
  const loggedInUser = localStorage.getItem("log-user");

  return loggedInUser ? children : <Navigate to="/login" replace />;
}
