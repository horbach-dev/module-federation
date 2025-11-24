import Image from './react.svg'
import './MainPage.css'

export default function MainPage() {
  return (
    <div className="main">
      <h1>Main Page of first service</h1>
      <img alt='logo' src={Image} />
    </div>
  )
}
