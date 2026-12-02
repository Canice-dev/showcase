import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";
import { Navigate, Outlet } from "react-router-dom";

const isTokenValid = (token) => {
  if (!token) return false;
  try {
    const decoded = jwtDecode(token);
    const nowInSeconds = Date.now() / 1000;

    if (decoded?.exp && decoded.exp < nowInSeconds) {
      return false;
    }

    return decoded?.role == "admin ";
  } catch (error) {
    console.log("Failed to decode token", error);
    return false;
  }
};

export const AdminRoute = () => {
  const token = Cookies.get("token");

  if (!isTokenValid(token)) {
    return <Navigate to={"/login"} replace />;
  }
  return <Outlet />;
};
