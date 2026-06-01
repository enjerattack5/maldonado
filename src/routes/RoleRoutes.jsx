import { Navigate } from "react-router-dom";

export function RoleRoute({ children, role }) {
  const user = JSON.parse(localStorage.getItem("usuario"));

  if (!user) {
    return <Navigate to="/" />;  // ← cambiar /login por /
  }

  if (role && user.rol !== role) {
    return <Navigate to="/home" />;
  }

  return children;
}