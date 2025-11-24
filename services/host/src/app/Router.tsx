import { createBrowserRouter, Navigate } from "react-router-dom";
import { AppLayout } from "@/app/AppLayout";
// @ts-ignore
import firstServiceRoutes from 'first/Router'
// @ts-ignore
import secondServiceRoutes from 'second/Router'

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      ...firstServiceRoutes,
      ...secondServiceRoutes,
    ]
  },
  {
    path: "*",
    element: <Navigate to="/" />,
  }
]);
