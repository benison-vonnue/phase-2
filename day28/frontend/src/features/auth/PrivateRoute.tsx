import { AuthContext } from "../../context/AuthContext";
import { Navigate, Outlet } from "react-router";
import type { User } from "../../types/index.types";
import { useContext } from "react";

const PrivateRoute = ({ role }: { role: "USER" | "ADMIN" }) => {
  const auth = useContext(AuthContext);
  if (auth?.isLoading) return <div>Loading</div>;
  if (!auth?.user) return <Navigate to={"/login"} />;
  if ((auth.user as User).role !== role) return <Navigate to={"/404"} />;
  return <Outlet />;
};

export default PrivateRoute;
