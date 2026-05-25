import { Navigate, useLocation } from "react-router";

export default function RequireAuth({ children }) {
  const location = useLocation();
  const isLoggedIn = localStorage.getItem("token") === "demo-token";

  // TODO: 如果未登入，導到 /login，並保存目前 location
  if (!isLoggedIn) {
    return (
      <Navigate
      
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  return children;
}