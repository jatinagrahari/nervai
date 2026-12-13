import { Navigate, Outlet } from "react-router-dom";
import { useCurrentUser } from "../hooks/useCurrentUser";

export const ProtectedRoute = () => {
  const { isLoading, isError } = useCurrentUser();

  if (isLoading) {
    return <div className="">Loading ...</div>;
  }

  if (isError) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};
