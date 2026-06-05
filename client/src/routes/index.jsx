import { createBrowserRouter, Navigate } from "react-router";
import RootLayout from "../layouts/RootLayout";
import AuthLayout from "../layouts/AuthLayout"; // Import AuthLayout
import Login from "../features/auth/components/Login";
import Signup from "../features/auth/components/Signup";
import ProtectedRoute from "./ProtectedRoute";
import AuthRoute from "./AuthRoute"; // Import AuthRoute
import ProjectFeed from "../features/projects/components/ProjectFeed";
import ProjectUpload from "../features/projects/components/ProjectUpload";
import DeveloperProfile from "../features/profile/components/DeveloperProfile";
import ProjectDetail from "../features/projects/components/ProjectDetail";
import MyProjects from "../features/projects/components/MyProjects";

export const router = createBrowserRouter([
  // 1. PUBLIC & PROTECTED ROUTES (Root Ecosystem)
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <ProjectFeed /> 
      },
      {
        path: "profile/:id",
        element: <DeveloperProfile /> 
      },
      {
        path: "project/:id",
        element: <ProjectDetail /> 
      },
      {
        path: "upload",
        element: (
          <ProtectedRoute>
            <ProjectUpload />
          </ProtectedRoute>
        )
      },
      {
        path: "edit-project/:id",
        element: (
          <ProtectedRoute>
            <ProjectUpload />
          </ProtectedRoute>
        )
      },
      {
        path: "my-projects",
        element: (
          <ProtectedRoute>
            <MyProjects />
          </ProtectedRoute>
        )
      }
    ]
  },
  
  // 2. AUTHENTICATION ROUTES
  {
    element: (
      <AuthRoute>
        <AuthLayout />
      </AuthRoute>
    ),
    children: [
      {
        path: "/login",
        element: <Login />
      },
      {
        path: "/signup",
        element: <Signup />
      }
    ]
  },

  // Fallback redirect to /
  {
    path: "*",
    element: <Navigate to="/" replace />
  }
]);