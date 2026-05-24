import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, BookOpen, FlaskConical, Star } from 'lucide-react';
import { featuredBooks } from '../data/content';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.15, ease: 'easeOut' },
  }),
};

export default function Home() {
  return (
    <div style={{ position: 'relative', zIndex: 2 }}>
      {/* Hero */}
      <section style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '8rem 2rem 4rem',
        position: 'relative',
      }}>
        {/* Background radial glow */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%,-50%)',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(107,63,160,0.2) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
          style={{ marginBottom: '1.5rem' }}
        >
          <span style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '0.85rem',
            letterSpacing: '0.3em',
            color: 'var(--text-muted)',
            textTransform: 'uppercase',
          }}>
            ✦ Welcome to ✦
          </span>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.2rem, 6vw, 5rem)',
            color: 'var(--gold)',
            lineHeight: 1.1,
            textShadow: '0 0 60px rgba(245,200,66,0.4), 0 0 120px rgba(245,200,66,0.1)',
            marginBottom: '0.5rem',
          }}
        >
          Ali's Arcane
        </motion.h1>
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1.5}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.2rem, 6vw, 5rem)',
            color: 'var(--purple-glow)',
            lineHeight: 1.1,
            textShadow: '0 0 60px rgba(192,132,252,0.4)',
            marginBottom: '2rem',
          }}
        >
          Library
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={2}
          style={{
            fontFamily: 'var(--font-body)',
            fontStyle: 'italic',
            fontSize: 'clamp(1.1rem, 2vw, 1.4rem)',
            color: 'var(--text-secondary)',
            maxWidth: '560px',
            marginBottom: '3rem',
            lineHeight: 1.8,
          }}
        >
          A collection of forbidden tomes, enchanted brews, and whispered prophecies.
          Enter only if your heart is brave enough.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={2.5}
          style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}
        >
          <Link to="/grimoire" style={{ textDecoration: 'none' }}>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(245,200,66,0.3)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                padding: '0.85rem 2rem',
                background: 'linear-gradient(135deg, rgba(245,200,66,0.15), rgba(245,200,66,0.05))',
                border: '1px solid rgba(245,200,66,0.4)',
                borderRadius: '8px',
                color: 'var(--gold)',
                fontFamily: 'var(--font-heading)',
                fontSize: '0.85rem',
                letterSpacing: '0.1em',
                cursor: 'pointer',
              }}
            >
              Enter the Grimoire
            </motion.button>
          </Link>
          <Link to="/potions" style={{ textDecoration: 'none' }}>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(168,85,247,0.3)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                padding: '0.85rem 2rem',
                background: 'linear-gradient(135deg, rgba(168,85,247,0.15), rgba(168,85,247,0.05))',
                border: '1px solid rgba(168,85,247,0.4)',
                borderRadius: '8px',
                color: 'var(--purple-glow)',
                fontFamily: 'var(--font-heading)',
                fontSize: '0.85rem',
                letterSpacing: '0.1em',
                cursor: 'pointer',
              }}
            >
              Browse Potions
            </motion.button>
          </Link>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          style={{ position: 'absolute', bottom: '3rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontFamily: 'var(--font-heading)', letterSpacing: '0.15em' }}
          >
            SCROLL
          </motion.div>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            style={{ width: '1px', height: '40px', background: 'linear-gradient(to bottom, var(--purple-mid), transparent)' }}
          />
        </motion.div>
      </section>

      {/* Quick nav cards */}
      <section style={{ padding: '4rem 2rem 6rem' }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="section-title">Explore the Library</p>
            <div className="divider"><span>✦</span></div>
          </motion.div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '1.5rem',
          }}>
            {[
              { to: '/grimoire', icon: BookOpen, title: 'The Grimoire', desc: 'Ancient spellbooks and forbidden knowledge', color: '#a855f7' },
              { to: '/potions', icon: FlaskConical, title: 'Potions Shelf', desc: 'Elixirs, brews, and alchemical wonders', color: '#4ade80' },
              { to: '/prophecies', icon: Star, title: 'Prophecies', desc: 'Whispers from beyond the veil', color: '#f5c842' },
              { to: '/about', icon: Sparkles, title: 'About the Witch', desc: 'The keeper of these arcane secrets', color: '#60a5fa' },
            ].map((card, i) => {
              const Icon = card.icon;
              return (
                <Link key={card.to} to={card.to} style={{ textDecoration: 'none' }}>
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: i * 0.1 }}
                    whileHover={{ y: -8, boxShadow: `0 20px 60px ${card.color}22` }}
                    viewport={{ once: true }}
                    style={{
                      background: 'rgba(21,13,42,0.8)',
                      border: `1px solid ${card.color}33`,
                      borderRadius: '12px',
                      padding: '2rem',
                      textAlign: 'center',
                      cursor: 'pointer',
                      transition: 'border-color 0.3s',
                    }}
                  >
                    <div style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: '50%',
                      background: `${card.color}18`,
                      border: `1px solid ${card.color}44`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 1.25rem',
                    }}>
                      <Icon size={24} color={card.color} />
                    </div>
                    <h3 style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1rem',
                      color: card.color,
                      marginBottom: '0.5rem',
                      letterSpacing: '0.05em',
                    }}>
                      {card.title}
                    </h3>
                    <p style={{
                      fontFamily: 'var(--font-body)',
                      fontStyle: 'italic',
                      color: 'var(--text-muted)',
                      fontSize: '0.95rem',
                    }}>
                      {card.desc}
                    </p>
                  </motion.div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Currently Reading */}
      <section style={{ padding: '2rem 2rem 8rem' }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <p className="section-title">Currently on the Shelf</p>
            <p className="section-subtitle">Books the library is whispering about</p>
            <div className="divider"><span>📖</span></div>
          </motion.div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem',
          }}>
            {featuredBooks.map((book, i) => (
              <motion.div
                key={book.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ scale: 1.04 }}
                viewport={{ once: true }}
                style={{
                  background: 'rgba(21,13,42,0.9)',
                  border: '1px solid rgba(168,85,247,0.2)',
                  borderRadius: '10px',
                  padding: '1.5rem',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>{book.emoji}</div>
                <h4 style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '0.95rem',
                  color: 'var(--text-primary)',
                  marginBottom: '0.4rem',
                }}>
                  {book.title}
                </h4>
                <span style={{
                  fontFamily: 'var(--font-body)',
                  fontStyle: 'italic',
                  fontSize: '0.8rem',
                  color: 'var(--purple-light)',
                }}>
                  {book.genre}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
