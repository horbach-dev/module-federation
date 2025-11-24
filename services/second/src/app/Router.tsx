import { createBrowserRouter, Navigate } from "react-router-dom";
import { AboutPage } from "@/pages/AboutPage";

const routes = [
  {
    path: "/second",
    element: <AboutPage />,
  },
  {
    path: "*",
    element: <Navigate to="/" />,
  }
]

export const router = createBrowserRouter(routes);

export default routes;
