import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, FlaskConical, Sparkles, Star, User, Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Library', path: '/', icon: BookOpen },
  { label: 'Grimoire', path: '/grimoire', icon: BookOpen },
  { label: 'Potions', path: '/potions', icon: FlaskConical },
  { label: 'Prophecies', path: '/prophecies', icon: Star },
  { label: 'About', path: '/about', icon: User },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: '1rem 2rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: scrolled
            ? 'rgba(10,6,18,0.92)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(168,85,247,0.15)' : 'none',
          transition: 'all 0.4s ease',
        }}
      >
        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none' }}>
          <motion.div
            whileHover={{ scale: 1.05 }}
            style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}
          >
            <Sparkles size={20} color="#f5c842" />
            <span style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1rem',
              color: 'var(--gold)',
              textShadow: '0 0 20px rgba(245,200,66,0.5)',
              letterSpacing: '0.05em',
            }}>
              Ali's Arcane Library
            </span>
          </motion.div>
        </Link>

        {/* Desktop nav */}
        <div style={{ display: 'flex', gap: '0.25rem', alignItems: 'center' }}
          className="desktop-nav">
          {navLinks.map((link) => {
            const active = location.pathname === link.path;
            return (
              <Link key={link.path} to={link.path} style={{ textDecoration: 'none' }}>
                <motion.div
                  whileHover={{ y: -2 }}
                  style={{
                    padding: '0.4rem 1rem',
                    borderRadius: '8px',
                    fontFamily: 'var(--font-heading)',
                    fontSize: '0.8rem',
                    letterSpacing: '0.08em',
                    color: active ? 'var(--gold)' : 'var(--text-secondary)',
                    background: active ? 'rgba(245,200,66,0.08)' : 'transparent',
                    border: active ? '1px solid rgba(245,200,66,0.2)' : '1px solid transparent',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    textShadow: active ? '0 0 12px rgba(245,200,66,0.4)' : 'none',
                  }}
                >
                  {link.label}
                </motion.div>
              </Link>
            );
          })}
        </div>

        {/* Mobile menu button */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--gold)',
            display: 'none',
            cursor: 'pointer',
          }}
          className="mobile-menu-btn"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </motion.button>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'fixed',
              top: '70px',
              left: 0,
              right: 0,
              zIndex: 99,
              background: 'rgba(10,6,18,0.98)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(168,85,247,0.2)',
              padding: '1.5rem 2rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem',
            }}
          >
            {navLinks.map((link, i) => {
              const Icon = link.icon;
              const active = location.pathname === link.path;
              return (
                <Link key={link.path} to={link.path} style={{ textDecoration: 'none' }}>
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      padding: '0.75rem 1rem',
                      borderRadius: '8px',
                      color: active ? 'var(--gold)' : 'var(--text-secondary)',
                      background: active ? 'rgba(245,200,66,0.08)' : 'transparent',
                      fontFamily: 'var(--font-heading)',
                      fontSize: '0.9rem',
                      letterSpacing: '0.06em',
                    }}
                  >
                    <Icon size={16} />
                    {link.label}
                  </motion.div>
                </Link>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </>
  );
}
