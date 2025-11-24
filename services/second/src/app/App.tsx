import './styles.css'
import { RouterProvider } from "react-router-dom";
import { router } from "@/app/Router";

export const App = () => {
  return (
    <RouterProvider router={router} />
  )
}
