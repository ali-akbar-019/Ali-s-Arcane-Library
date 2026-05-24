import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FlaskConical, X, Leaf } from 'lucide-react';
import { potions } from '../data/content';

const rarityColors = {
  Common: '#94a3b8',
  Rare: '#60a5fa',
  Epic: '#a855f7',
  Legendary: '#f5c842',
};

export default function Potions() {
  const [selected, setSelected] = useState(null);
  const [hovered, setHovered] = useState(null);

  return (
    <div style={{ position: 'relative', zIndex: 2, paddingTop: '100px', minHeight: '100vh' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', paddingTop: '2rem', marginBottom: '1rem' }}
        >
          <p className="section-title">The Potions Shelf</p>
          <p className="section-subtitle">Elixirs brewed under moonlight and starfire</p>
          <div className="divider"><span>⚗️</span></div>
        </motion.div>

        {/* Shelf display */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '1.5rem',
          paddingBottom: '6rem',
        }}>
          {potions.map((potion, i) => (
            <motion.div
              key={potion.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              onHoverStart={() => setHovered(potion.id)}
              onHoverEnd={() => setHovered(null)}
              onClick={() => setSelected(potion)}
              style={{
                background: 'rgba(21,13,42,0.9)',
                border: `1px solid ${potion.color}33`,
                borderRadius: '16px',
                padding: '2rem',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden',
                boxShadow: hovered === potion.id ? `0 20px 60px ${potion.color}33` : 'none',
                transition: 'box-shadow 0.3s ease',
              }}
            >
              {/* Liquid bubble animation bg */}
              <motion.div
                animate={hovered === potion.id
                  ? { scale: [1, 1.15, 1], opacity: [0.15, 0.3, 0.15] }
                  : { scale: 1, opacity: 0.08 }
                }
                transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                style={{
                  position: 'absolute',
                  bottom: '-40px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '200px',
                  height: '200px',
                  borderRadius: '50%',
                  background: `radial-gradient(circle, ${potion.color}, transparent 70%)`,
                  pointerEvents: 'none',
                }}
              />

              {/* Rarity badge */}
              <div style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                background: `${rarityColors[potion.rarity]}18`,
                border: `1px solid ${rarityColors[potion.rarity]}44`,
                borderRadius: '6px',
                padding: '0.15rem 0.6rem',
                fontSize: '0.7rem',
                fontFamily: 'var(--font-heading)',
                color: rarityColors[potion.rarity],
                letterSpacing: '0.08em',
              }}>
                {potion.rarity}
              </div>

              {/* Potion bottle visual */}
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                marginBottom: '1.25rem',
              }}>
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut', delay: i * 0.3 }}
                  style={{
                    width: '70px',
                    height: '90px',
                    borderRadius: potion.bottleShape === 'vial' ? '4px' : '50% 50% 45% 45% / 30% 30% 70% 70%',
                    background: `linear-gradient(180deg, ${potion.color}88 0%, ${potion.color} 100%)`,
                    boxShadow: `0 0 30px ${potion.glowColor}, inset 0 0 20px rgba(255,255,255,0.1)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.6rem',
                    position: 'relative',
                  }}
                >
                  {potion.icon}
                  {/* Shine effect */}
                  <div style={{
                    position: 'absolute',
                    top: '15%',
                    left: '18%',
                    width: '20%',
                    height: '35%',
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.25)',
                    transform: 'rotate(-20deg)',
                  }} />
                </motion.div>
              </div>

              <h3 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.05rem',
                color: 'var(--text-primary)',
                marginBottom: '0.75rem',
                textAlign: 'center',
              }}>
                {potion.name}
              </h3>

              <p style={{
                fontFamily: 'var(--font-body)',
                fontStyle: 'italic',
                fontSize: '0.9rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.6,
                textAlign: 'center',
              }}>
                {potion.effect}
              </p>

              <div style={{
                marginTop: '1.25rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.4rem',
                color: 'var(--text-muted)',
                fontSize: '0.78rem',
                fontFamily: 'var(--font-heading)',
                letterSpacing: '0.05em',
              }}>
                <Leaf size={12} />
                {potion.ingredients.length} ingredients · click to reveal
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
                maxWidth: '460px',
                width: '90%',
                boxShadow: `0 0 80px ${selected.glowColor}`,
              }}
            >
              <button
                onClick={() => setSelected(null)}
                style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
              >
                <X size={20} />
              </button>

              {/* Bottle in modal */}
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                  style={{
                    width: '80px',
                    height: '100px',
                    borderRadius: selected.bottleShape === 'vial' ? '4px' : '50% 50% 45% 45% / 30% 30% 70% 70%',
                    background: `linear-gradient(180deg, ${selected.color}88, ${selected.color})`,
                    boxShadow: `0 0 40px ${selected.glowColor}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '2rem',
                  }}
                >
                  {selected.icon}
                </motion.div>
              </div>

              <div style={{
                display: 'inline-block',
                background: `${rarityColors[selected.rarity]}18`,
                border: `1px solid ${rarityColors[selected.rarity]}44`,
                borderRadius: '6px',
                padding: '0.2rem 0.7rem',
                fontSize: '0.7rem',
                fontFamily: 'var(--font-heading)',
                color: rarityColors[selected.rarity],
                marginBottom: '1rem',
              }}>
                {selected.rarity}
              </div>

              <h2 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.4rem',
                color: 'var(--text-primary)',
                marginBottom: '0.75rem',
              }}>
                {selected.name}
              </h2>
              <p style={{
                fontFamily: 'var(--font-body)',
                fontStyle: 'italic',
                color: 'var(--text-secondary)',
                marginBottom: '1.5rem',
                lineHeight: 1.7,
              }}>
                {selected.effect}
              </p>

              <div style={{
                background: 'rgba(255,255,255,0.04)',
                borderRadius: '10px',
                padding: '1.25rem',
              }}>
                <p style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '0.8rem',
                  letterSpacing: '0.1em',
                  color: 'var(--text-muted)',
                  marginBottom: '0.75rem',
                }}>
                  INGREDIENTS
                </p>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  {selected.ingredients.map((ing, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      style={{
                        fontFamily: 'var(--font-body)',
                        color: 'var(--text-secondary)',
                        fontSize: '0.95rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                      }}
                    >
                      <span style={{ color: selected.color, fontSize: '0.7rem' }}>✦</span>
                      {ing}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
