import logo from '../../assets/images/logo.png'
import './LoadingScreen.css'

function LoadingScreen() {
  return (
    <div className="loading-screen" role="status" aria-label="Loading Cornerstone Church website">
      <img src={logo} alt="" className="loading-logo" width="80" height="80" />
    </div>
  )
}

export default LoadingScreen
