import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{
      position: 'relative',
      zIndex: 2,
      borderTop: '1px solid rgba(168,85,247,0.15)',
      padding: '3rem 2rem',
      textAlign: 'center',
      background: 'rgba(10,6,18,0.8)',
    }}>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <Sparkles size={16} color="#f5c842" />
          <span style={{
            fontFamily: 'var(--font-display)',
            fontSize: '0.9rem',
            color: 'var(--gold)',
            textShadow: '0 0 15px rgba(245,200,66,0.4)',
          }}>
            Ali's Arcane Library
          </span>
          <Sparkles size={16} color="#f5c842" />
        </div>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontStyle: 'italic',
          color: 'var(--text-muted)',
          fontSize: '0.95rem',
        }}>
          "Every book is a door. Every page is a step. Every word is a world."
        </p>
        <p style={{
          marginTop: '1rem',
          color: 'var(--text-muted)',
          fontSize: '0.8rem',
          fontFamily: 'var(--font-heading)',
          letterSpacing: '0.05em',
        }}>
          © {new Date().getFullYear()} · Crafted with ancient magic
        </p>
      </motion.div>
    </footer>
  );
}
