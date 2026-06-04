import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import TopBar from './components/TopBar'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import ScrollToTop from './components/ScrollToTop'
import FreeTrialModal from './components/FreeTrialModal'

import Home from './pages/Home'
import CoursesPage from './pages/CoursesPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <Router>
      <div className="pattern-bg"></div>
      <div style={{ position: 'sticky', top: 0, zIndex: 100 }}>
        <TopBar />
        <Navbar openModal={() => setIsModalOpen(true)} />
      </div>
      
      <main style={{ minHeight: 'calc(100vh - 200px)' }}>
        <Routes>
          <Route path="/" element={<Home openModal={() => setIsModalOpen(true)} />} />
          <Route path="/courses" element={<CoursesPage openModal={() => setIsModalOpen(true)} />} />
          <Route path="/about" element={<AboutPage openModal={() => setIsModalOpen(true)} />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>

      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
      <FreeTrialModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </Router>
  )
}

export default App
