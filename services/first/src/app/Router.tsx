import { createBrowserRouter, Navigate } from "react-router-dom";
import { MainPage } from "@/pages/MainPage";

const routes = [
  {
    path: "/first",
    element: <MainPage />,
  },
  {
    path: "*",
    element: <Navigate to="/" />,
  }
]

export const router = createBrowserRouter(routes);

export default routes;
