import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { prophecies } from '../data/content';
import { Sparkles } from 'lucide-react';

const crystalBallReadings = [
  "The stars align in your favour tonight. Trust your instincts.",
  "A stranger holds a secret that will change everything.",
  "Look beneath the surface. What is hidden will soon be revealed.",
  "The moon whispers your name. Listen carefully after midnight.",
  "Your greatest power lies in patience. Do not rush the spell.",
  "Something you lost will find its way back to you.",
  "The path ahead is shadowed, but your light is enough.",
  "Beware of beautiful lies wrapped in golden words.",
];

export default function Prophecies() {
  const [revealed, setRevealed] = useState(null);
  const [isRevealing, setIsRevealing] = useState(false);

  const revealProphecy = () => {
    setIsRevealing(true);
    setRevealed(null);
    setTimeout(() => {
      const random = crystalBallReadings[Math.floor(Math.random() * crystalBallReadings.length)];
      setRevealed(random);
      setIsRevealing(false);
    }, 1800);
  };

  return (
    <div style={{ position: 'relative', zIndex: 2, paddingTop: '100px', minHeight: '100vh' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', paddingTop: '2rem', marginBottom: '1rem' }}
        >
          <p className="section-title">Prophecies & Whispers</p>
          <p className="section-subtitle">Words spoken from beyond the veil of time</p>
          <div className="divider"><span>🔮</span></div>
        </motion.div>

        {/* Crystal Ball section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          style={{
            textAlign: 'center',
            marginBottom: '5rem',
            padding: '3rem 2rem',
            background: 'rgba(21,13,42,0.7)',
            borderRadius: '20px',
            border: '1px solid rgba(168,85,247,0.2)',
            maxWidth: '600px',
            margin: '0 auto 5rem',
          }}
        >
          <p style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '0.85rem',
            letterSpacing: '0.2em',
            color: 'var(--text-muted)',
            marginBottom: '2rem',
            textTransform: 'uppercase',
          }}>
            Consult the Crystal Ball
          </p>

          {/* Crystal ball */}
          <motion.div
            onClick={revealProphecy}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            animate={isRevealing
              ? { boxShadow: ['0 0 30px rgba(168,85,247,0.4)', '0 0 80px rgba(168,85,247,0.8)', '0 0 30px rgba(168,85,247,0.4)'] }
              : { boxShadow: '0 0 30px rgba(168,85,247,0.3)' }
            }
            transition={isRevealing ? { duration: 0.8, repeat: 2 } : {}}
            style={{
              width: '150px',
              height: '150px',
              borderRadius: '50%',
              background: 'radial-gradient(ellipse at 35% 35%, rgba(192,132,252,0.6), rgba(107,63,160,0.4), rgba(10,6,18,0.9))',
              border: '2px solid rgba(168,85,247,0.4)',
              margin: '0 auto 2rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Shine */}
            <div style={{
              position: 'absolute',
              top: '15%',
              left: '20%',
              width: '25%',
              height: '25%',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.2)',
            }} />
            <AnimatePresence>
              {isRevealing && (
                <motion.div
                  initial={{ rotate: 0, opacity: 0.8 }}
                  animate={{ rotate: 360, opacity: [0.8, 0.3, 0.8] }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  style={{ fontSize: '3rem' }}
                >
                  🔮
                </motion.div>
              )}
              {!isRevealing && !revealed && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ fontSize: '3rem' }}>
                  🔮
                </motion.div>
              )}
              {!isRevealing && revealed && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{ fontSize: '2rem' }}
                >
                  ✨
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          <p style={{
            fontFamily: 'var(--font-body)',
            fontStyle: 'italic',
            color: 'var(--text-muted)',
            fontSize: '0.9rem',
            marginBottom: '1.5rem',
          }}>
            Click the orb to receive your prophecy
          </p>

          <AnimatePresence>
            {revealed && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.6 }}
                style={{
                  background: 'rgba(168,85,247,0.08)',
                  border: '1px solid rgba(168,85,247,0.3)',
                  borderRadius: '12px',
                  padding: '1.5rem',
                }}
              >
                <Sparkles size={16} color="#a855f7" style={{ marginBottom: '0.5rem' }} />
                <p style={{
                  fontFamily: 'var(--font-body)',
                  fontStyle: 'italic',
                  fontSize: '1.1rem',
                  color: 'var(--text-primary)',
                  lineHeight: 1.7,
                }}>
                  "{revealed}"
                </p>
              </motion.div>
            )}
            {isRevealing && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1, repeat: Infinity }}
                style={{
                  fontFamily: 'var(--font-body)',
                  fontStyle: 'italic',
                  color: 'var(--purple-light)',
                  fontSize: '1rem',
                }}
              >
                The orb is gazing into the void...
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Ancient prophecies list */}
        <div style={{ marginBottom: '1rem', textAlign: 'center' }}>
          <p style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '0.85rem',
            letterSpacing: '0.2em',
            color: 'var(--text-muted)',
            textTransform: 'uppercase',
            marginBottom: '3rem',
          }}>
            ✦ Ancient Inscriptions ✦
          </p>
        </div>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
          paddingBottom: '6rem',
          maxWidth: '750px',
          margin: '0 auto',
        }}>
          {prophecies.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              style={{
                background: 'rgba(21,13,42,0.8)',
                border: '1px solid rgba(168,85,247,0.15)',
                borderLeft: '3px solid rgba(245,200,66,0.5)',
                borderRadius: '12px',
                padding: '1.75rem 2rem',
                position: 'relative',
              }}
            >
              <span style={{
                position: 'absolute',
                top: '-0.75rem',
                left: '1.5rem',
                fontSize: '1.5rem',
              }}>
                {p.moon}
              </span>
              <p style={{
                fontFamily: 'var(--font-body)',
                fontStyle: 'italic',
                fontSize: '1.15rem',
                color: 'var(--text-primary)',
                lineHeight: 1.8,
                marginBottom: '1rem',
                marginTop: '0.5rem',
              }}>
                "{p.text}"
              </p>
              <p style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '0.75rem',
                letterSpacing: '0.08em',
                color: 'var(--text-muted)',
              }}>
                — {p.source}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
