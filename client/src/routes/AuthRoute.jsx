import { useContext } from "react";
import { Navigate } from "react-router";
import { AuthContext } from "../context/auth-context";

const AuthRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-slate-50 dark:bg-slate-950">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }


  if (user) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default AuthRoute;