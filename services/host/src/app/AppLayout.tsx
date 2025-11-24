import { Outlet, Link } from "react-router-dom";

export const AppLayout = () => {
  return (
    <div>
      Layout
      <div>
        <Link to='/first'>
          First service
        </Link>
        <Link to='/second'>
          Second service
        </Link>
      </div>
      <Outlet />
    </div>
  )
}
