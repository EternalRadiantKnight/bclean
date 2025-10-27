import { useStateContext } from "../contexts/ContextProvider";
import { Navigate, useLocation } from "react-router-dom";

export default function RequireUserType({ type, children }) {
  const { userType, token } = useStateContext();
  const location = useLocation();

  if (!token) return <Navigate to="/login" replace />;
  if (userType !== type) {
    const from = location.state?.from?.pathname || "/"
    return <Navigate to={from} replace />;
  }
  return children;
}