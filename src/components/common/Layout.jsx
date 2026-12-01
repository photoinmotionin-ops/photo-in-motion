import './../../App.css'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import ContactModal from './ContactModal'
import EnquiryForm from './EnquiryForm'
import WhatsAppButton from './WhatsAppButton'
import FollowUsButton from './FollowUsButton'

const navigation = [
  { label: 'Home', link: '/' },
  { label: 'Our Story', link: '/story' },
  { label: 'Portfolio', link: '/portfolio' },
  { label: 'Services', link: '/services' },
  { label: 'Contact', link: '/contact' },
]

export default function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [contactModalOpen, setContactModalOpen] = useState(false)
  const [enquiryOpen, setEnquiryOpen] = useState(false)
  const [siteConfig, setSiteConfig] = useState(null)
  const location = useLocation()

  useEffect(() => {
    try {
      const cached = localStorage.getItem('site_content_cache')
      if (cached) setSiteConfig(JSON.parse(cached))
    } catch (_) {}

    fetch('/api/enquiry?action=get_content')
      .then(res => res.json())
      .then(data => {
        if (data) {
          const cfg = data.content || data.data || data
          setSiteConfig(cfg)
        }
      })
      .catch(() => {})
  }, [])

  // Close mobile menu when route changes
  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <ContactModal 
        isOpen={contactModalOpen} 
        onClose={() => setContactModalOpen(false)} 
        config={siteConfig} 
      />
      <EnquiryForm isOpen={enquiryOpen} onClose={() => setEnquiryOpen(false)} />
      
      {/* Floating Action Controls */}
      <WhatsAppButton config={siteConfig} />
      <FollowUsButton config={siteConfig} />

      {/* ===================== NAVBAR ===================== */}
      <motion.nav 
        className="navbar" 
        initial={{ y: -100, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }} 
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <div className="navbar-inner">
          
          {/* Logo */}
          <Link to="/" className="logo" onClick={() => setMenuOpen(false)}>
            PHOTO <span>IN</span> MOTION
          </Link>
          
          {/* Desktop Navigation Links */}
          <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
            {navigation.map((item) => (
              <Link 
                key={item.label} 
                to={item.link} 
                onClick={() => setMenuOpen(false)}
                style={{ 
                  color: location.pathname === item.link ? 'var(--gold)' : 'inherit' 
                }}
              >
                {item.label}
              </Link>
            ))}

            {/* ====== MOBILE ONLY: Let's Talk Button ====== */}
            <button
              className="mobile-lets-talk"
              onClick={() => {
                setMenuOpen(false)
                setContactModalOpen(true)
              }}
            >
              Let's Talk <ArrowUpRight size={16} />
            </button>
          </div>

          {/* Right Side Actions */}
          <div className="nav-actions">
            
            {/* Desktop Let's Talk Button */}
            <motion.button 
              onClick={() => setContactModalOpen(true)} 
              className="nav-cta desktop-only"
              whileHover={{ 
                scale: 1.05, 
                backgroundColor: 'var(--gold, #c6a46b)', 
                color: '#000',
                boxShadow: '0 0 20px rgba(198, 164, 107, 0.45)'
              }}
              whileTap={{ scale: 0.95 }}
            >
              Let's Talk <ArrowUpRight size={16} />
            </motion.button>

            {/* Mobile Hamburger */}
            <button 
              className="mobile-menu" 
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* PAGE CONTENT */}
      <main style={{ flex: 1, paddingTop: '100px' }}>
        {children}
      </main>

      {/* FOOTER */}
      <footer>
        <Link to="/" className="footer-logo">PHOTO IN MOTION</Link>
        <p>Every Frame. A Timeless Story.</p>
        <div className="footer-links">
          <Link to="/story">Our Story</Link>
          <Link to="/portfolio">Portfolio</Link>
          <Link to="/services">Services</Link>
          <button 
            onClick={() => setContactModalOpen(true)} 
            style={{ 
              background: 'none', 
              border: 'none', 
              color: 'inherit', 
              cursor: 'pointer', 
              fontSize: 'inherit' 
            }}
          >
            Contact
          </button>
        </div>
        <span>© {new Date().getFullYear()} Photo In Motion. All rights reserved.</span>
      </footer>
    </div>
  )
}