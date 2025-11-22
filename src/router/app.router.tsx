import { createBrowserRouter, Navigate } from "react-router-dom";
import { BaseLayout } from "../layouts/BaseLayout";
import { Dashboard } from "../pages/Dashboard";
import { GenericPage } from "../pages/GenericPage";
import Profile from "../pages/Profile";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <BaseLayout />,
    children: [
      {
        path: "/",
        element: <Navigate to="/dashboard" replace />,
      },
      {
        path: "dashboard",
        element: <Dashboard />,
      },
      {
        path: "products",
        element: <GenericPage />,
      },
      {
        path: "products/*",
        element: <GenericPage />,
      },
      {
        path: "messages",
        element: <GenericPage />,
      },
      {
        path: "tables",
        element: <GenericPage />,
      },
      {
        path: "forms",
        element: <GenericPage />,
      },
      {
        path: "profile",
        element: <Profile />,
      },
      {
        path: "settings",
        element: <GenericPage />,
      },
      {
        path: "help",
        element: <GenericPage />,
      },
      {
        path: "*",
        element: <GenericPage />,
      },
    ],
  },
]);
