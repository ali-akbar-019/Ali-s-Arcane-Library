import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, BookOpen, X } from 'lucide-react';
import { grimoire } from '../data/content';

const rarityColors = {
  Common: '#94a3b8',
  Rare: '#60a5fa',
  Epic: '#a855f7',
  Legendary: '#f5c842',
  Forbidden: '#ef4444',
};

export default function Grimoire() {
  const [selected, setSelected] = useState(null);

  return (
    <div style={{ position: 'relative', zIndex: 2, paddingTop: '100px', minHeight: '100vh' }}>
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: '1rem', paddingTop: '2rem' }}
        >
          <p className="section-title">The Grimoire</p>
          <p className="section-subtitle">Ancient tomes of forbidden and arcane knowledge</p>
          <div className="divider"><span>📜</span></div>
        </motion.div>

        {/* Warning banner */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          style={{
            background: 'rgba(127,29,29,0.2)',
            border: '1px solid rgba(239,68,68,0.3)',
            borderRadius: '10px',
            padding: '1rem 1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            marginBottom: '3rem',
            maxWidth: '600px',
            margin: '0 auto 3rem',
          }}
        >
          <AlertTriangle size={18} color="#ef4444" />
          <p style={{
            fontFamily: 'var(--font-body)',
            fontStyle: 'italic',
            color: '#fca5a5',
            fontSize: '0.95rem',
          }}>
            The library takes no responsibility for any curses, hauntings, or existential dread
            resulting from reading the Forbidden texts.
          </p>
        </motion.div>

        {/* Books grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.5rem',
          paddingBottom: '6rem',
        }}>
          {grimoire.map((book, i) => (
            <motion.div
              key={book.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -8, boxShadow: `0 20px 60px ${book.color}44` }}
              onClick={() => setSelected(book)}
              style={{
                background: 'rgba(21,13,42,0.9)',
                border: `1px solid ${book.color}44`,
                borderRadius: '14px',
                padding: '2rem',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Glow bg */}
              <div style={{
                position: 'absolute',
                top: '-30px',
                right: '-30px',
                width: '120px',
                height: '120px',
                borderRadius: '50%',
                background: `radial-gradient(circle, ${book.color}22, transparent 70%)`,
                pointerEvents: 'none',
              }} />

              {book.warning && (
                <div style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  background: 'rgba(239,68,68,0.15)',
                  border: '1px solid rgba(239,68,68,0.4)',
                  borderRadius: '6px',
                  padding: '0.2rem 0.6rem',
                  fontSize: '0.7rem',
                  fontFamily: 'var(--font-heading)',
                  color: '#ef4444',
                  letterSpacing: '0.05em',
                }}>
                  ⚠ FORBIDDEN
                </div>
              )}

              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{book.icon}</div>

              <div style={{
                display: 'inline-block',
                background: `${rarityColors[book.rarity]}18`,
                border: `1px solid ${rarityColors[book.rarity]}44`,
                borderRadius: '6px',
                padding: '0.15rem 0.6rem',
                fontSize: '0.7rem',
                fontFamily: 'var(--font-heading)',
                color: rarityColors[book.rarity],
                letterSpacing: '0.08em',
                marginBottom: '0.75rem',
              }}>
                {book.rarity}
              </div>

              <h3 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.1rem',
                color: 'var(--text-primary)',
                marginBottom: '0.3rem',
              }}>
                {book.title}
              </h3>
              <p style={{
                fontFamily: 'var(--font-body)',
                fontStyle: 'italic',
                fontSize: '0.8rem',
                color: 'var(--text-muted)',
                marginBottom: '0.75rem',
              }}>
                {book.category}
              </p>
              <p style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.95rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.6,
              }}>
                {book.description}
              </p>

              <div style={{
                marginTop: '1.25rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: 'var(--text-muted)',
                fontSize: '0.8rem',
                fontFamily: 'var(--font-heading)',
                letterSpacing: '0.05em',
              }}>
                <BookOpen size={14} />
                {book.pages} pages
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              style={{
                position: 'fixed',
                inset: 0,
                background: 'rgba(0,0,0,0.75)',
                backdropFilter: 'blur(8px)',
                zIndex: 200,
              }}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 40 }}
              transition={{ type: 'spring', damping: 22, stiffness: 300 }}
              style={{
                position: 'fixed',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%,-50%)',
                zIndex: 201,
                background: 'linear-gradient(135deg, #150d2a, #0f0a1e)',
                border: `1px solid ${selected.color}55`,
                borderRadius: '18px',
                padding: '2.5rem',
                maxWidth: '480px',
                width: '90%',
                boxShadow: `0 0 80px ${selected.color}33`,
              }}
            >
              <button
                onClick={() => setSelected(null)}
                style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                }}
              >
                <X size={20} />
              </button>

              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{selected.icon}</div>
              <div style={{
                display: 'inline-block',
                background: `${rarityColors[selected.rarity]}18`,
                border: `1px solid ${rarityColors[selected.rarity]}55`,
                borderRadius: '6px',
                padding: '0.2rem 0.7rem',
                fontSize: '0.7rem',
                fontFamily: 'var(--font-heading)',
                color: rarityColors[selected.rarity],
                letterSpacing: '0.08em',
                marginBottom: '1rem',
              }}>
                {selected.rarity}
              </div>
              <h2 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.4rem',
                color: 'var(--text-primary)',
                marginBottom: '0.3rem',
              }}>
                {selected.title}
              </h2>
              <p style={{
                fontFamily: 'var(--font-body)',
                fontStyle: 'italic',
                color: 'var(--text-muted)',
                fontSize: '0.9rem',
                marginBottom: '1.25rem',
              }}>
                {selected.category} · {selected.pages} pages
              </p>
              <p style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-secondary)',
                lineHeight: 1.8,
                fontSize: '1rem',
              }}>
                {selected.description}
              </p>
              {selected.warning && (
                <div style={{
                  marginTop: '1.5rem',
                  background: 'rgba(127,29,29,0.2)',
                  border: '1px solid rgba(239,68,68,0.3)',
                  borderRadius: '8px',
                  padding: '0.75rem 1rem',
                  display: 'flex',
                  gap: '0.5rem',
                  alignItems: 'center',
                }}>
                  <AlertTriangle size={16} color="#ef4444" />
                  <p style={{
                    fontFamily: 'var(--font-body)',
                    fontStyle: 'italic',
                    color: '#fca5a5',
                    fontSize: '0.85rem',
                  }}>
                    Restricted access. Read at your own peril.
                  </p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
