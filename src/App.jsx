import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import ScrollToTopButton from './components/ScrollToTopButton/ScrollToTopButton'
import LoadingScreen from './components/LoadingScreen/LoadingScreen'
import RouteScrollReset from './components/RouteScrollReset/RouteScrollReset'
import PageTransition from './components/PageTransition/PageTransition'
import Home from './pages/Home'
import About from './pages/About'
import Ministries from './pages/Ministries'
import Gallery from './pages/Gallery'
import NewHere from './pages/NewHere'
import Give from './pages/Give'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      // Skip scroll animations for people who asked their device to reduce motion
      disable: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    })

    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return <LoadingScreen />
  }

  return (
    <BrowserRouter>
      <RouteScrollReset />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <PageTransition>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/ministries" element={<Ministries />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/new-here" element={<NewHere />} />
            <Route path="/give" element={<Give />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </PageTransition>
      </main>
      <Footer />
      <ScrollToTopButton />
    </BrowserRouter>
  )
}

export default App
