import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const links = ['How It Works', 'Features', 'Testimonials', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase().replace(/\s/g, '-'))?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass shadow-lg shadow-black/20' : 'bg-transparent'}`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center glow">
            <span className="font-display font-bold text-white text-sm">S</span>
          </div>
          <span className="font-display font-bold text-white text-xl tracking-tight">SoftSell</span>
        </button>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="text-muted hover:text-white text-sm font-body transition-colors duration-200"
            >
              {link}
            </button>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <button className="text-sm text-muted hover:text-white font-body transition-colors px-4 py-2">
            Sign In
          </button>
          <button
            onClick={() => scrollTo('Contact')}
            className="text-sm font-body font-medium bg-accent hover:bg-accent-light text-white px-4 py-2 rounded-lg transition-colors duration-200"
          >
            Get Started
          </button>
        </div>

        <button className="md:hidden text-muted hover:text-white" onClick={() => setMenuOpen(!menuOpen)}>
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-border px-6 py-4 flex flex-col gap-4"
          >
            {links.map((link) => (
              <button key={link} onClick={() => scrollTo(link)} className="text-left text-muted hover:text-white font-body text-sm py-1">
                {link}
              </button>
            ))}
            <button
              onClick={() => scrollTo('Contact')}
              className="mt-2 text-sm font-body font-medium bg-accent text-white px-4 py-2 rounded-lg"
            >
              Get Started
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
