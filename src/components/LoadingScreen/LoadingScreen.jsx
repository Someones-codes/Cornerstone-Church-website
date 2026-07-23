import logo from '../../assets/images/logo.png'
import './LoadingScreen.css'

function LoadingScreen() {
  return (
    <div className="loading-screen">
      <img src={logo} alt="Cornerstone Church" className="loading-logo" />
    </div>
  )
}

export default LoadingScreen