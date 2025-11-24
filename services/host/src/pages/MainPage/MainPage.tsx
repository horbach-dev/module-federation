import { Link } from "react-router-dom";
import Image from './react.svg'
import './MainPage.css'

export default function MainPage() {
  return (
    <div className="main">
      <h1>Main Page</h1>
      <img alt='logo' src={Image} />
      <Link to='/about'>
        to about page
      </Link>
    </div>
  )
}
