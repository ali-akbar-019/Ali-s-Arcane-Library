import { motion } from 'framer-motion';
import { Sparkles, BookOpen, FlaskConical, Star, Moon } from 'lucide-react';

const traits = [
  { icon: BookOpen, label: 'Collector of forbidden tomes', color: '#a855f7' },
  { icon: FlaskConical, label: 'Brewer of moonlit elixirs', color: '#4ade80' },
  { icon: Star, label: 'Reader of celestial signs', color: '#f5c842' },
  { icon: Moon, label: 'Keeper of ancient prophecies', color: '#60a5fa' },
];

const timeline = [
  { year: 'Year I', event: 'Discovered the first arcane text in a dusty attic corner.' },
  { year: 'Year III', event: 'Brewed the first successful potion under a blood moon.' },
  { year: 'Year VII', event: 'Founded the Arcane Library in a forgotten tower.' },
  { year: 'Year XII', event: 'Received the Prophecy of the Undying Pages.' },
  { year: 'Present', event: 'Still adding to the collection. The shelves are never full.' },
];

export default function About() {
  return (
    <div style={{ position: 'relative', zIndex: 2, paddingTop: '100px', minHeight: '100vh' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', paddingTop: '2rem', marginBottom: '1rem' }}
        >
          <p className="section-title">About the Witch</p>
          <p className="section-subtitle">The keeper of Ali's Arcane Library</p>
          <div className="divider"><span>🌙</span></div>
        </motion.div>

        {/* Hero card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          style={{
            maxWidth: '700px',
            margin: '0 auto 5rem',
            background: 'rgba(21,13,42,0.85)',
            border: '1px solid rgba(168,85,247,0.25)',
            borderRadius: '20px',
            padding: '3rem',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Background glow */}
          <div style={{
            position: 'absolute',
            top: '-50px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '300px',
            height: '300px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(107,63,160,0.2), transparent 70%)',
            pointerEvents: 'none',
          }} />

          {/* Avatar placeholder */}
          <motion.div
            animate={{ boxShadow: ['0 0 20px rgba(168,85,247,0.3)', '0 0 50px rgba(168,85,247,0.6)', '0 0 20px rgba(168,85,247,0.3)'] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              width: '120px',
              height: '120px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, rgba(107,63,160,0.5), rgba(10,6,18,0.9))',
              border: '2px solid rgba(168,85,247,0.4)',
              margin: '0 auto 1.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '3.5rem',
            }}
          >
            🧙‍♀️
          </motion.div>

          <h2 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.8rem',
            color: 'var(--gold)',
            marginBottom: '0.4rem',
            textShadow: '0 0 20px rgba(245,200,66,0.3)',
          }}>
            Ali
          </h2>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontStyle: 'italic',
            color: 'var(--purple-light)',
            marginBottom: '1.5rem',
            fontSize: '1rem',
          }}>
            Archivist · Alchemist · Keeper of Secrets
          </p>
          <p style={{
            fontFamily: 'var(--font-body)',
            color: 'var(--text-secondary)',
            lineHeight: 1.9,
            fontSize: '1.05rem',
          }}>
            Born under a moon that couldn't decide whether to wax or wane, Ali has spent years
            collecting books that most libraries refuse to shelve. The Arcane Library is part
            personal obsession, part public service — a sanctuary for those who believe that
            the best stories are the ones that leave a mark on your soul.
          </p>

          <div style={{
            marginTop: '2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
          }}>
            <Sparkles size={14} color="#f5c842" />
            <span style={{
              fontFamily: 'var(--font-body)',
              fontStyle: 'italic',
              color: 'var(--text-muted)',
              fontSize: '0.9rem',
            }}>
              "If a book doesn't haunt you slightly, was it really worth reading?"
            </span>
            <Sparkles size={14} color="#f5c842" />
          </div>
        </motion.div>

        {/* Traits */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '3rem' }}
        >
          <p style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '0.85rem',
            letterSpacing: '0.2em',
            color: 'var(--text-muted)',
            textTransform: 'uppercase',
          }}>
            ✦ Known For ✦
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1.25rem',
          maxWidth: '800px',
          margin: '0 auto 5rem',
        }}>
          {traits.map((trait, i) => {
            const Icon = trait.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                viewport={{ once: true }}
                style={{
                  background: 'rgba(21,13,42,0.7)',
                  border: `1px solid ${trait.color}33`,
                  borderRadius: '12px',
                  padding: '1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                }}
              >
                <div style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '50%',
                  background: `${trait.color}18`,
                  border: `1px solid ${trait.color}44`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <Icon size={20} color={trait.color} />
                </div>
                <p style={{
                  fontFamily: 'var(--font-body)',
                  fontStyle: 'italic',
                  color: 'var(--text-secondary)',
                  fontSize: '0.95rem',
                  lineHeight: 1.5,
                }}>
                  {trait.label}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '3rem' }}
        >
          <p style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '0.85rem',
            letterSpacing: '0.2em',
            color: 'var(--text-muted)',
            textTransform: 'uppercase',
          }}>
            ✦ The Chronicle ✦
          </p>
        </motion.div>

        <div style={{
          maxWidth: '600px',
          margin: '0 auto 6rem',
          position: 'relative',
        }}>
          {/* Timeline line */}
          <div style={{
            position: 'absolute',
            left: '20px',
            top: '0',
            bottom: '0',
            width: '1px',
            background: 'linear-gradient(to bottom, transparent, rgba(168,85,247,0.4), transparent)',
          }} />

          {timeline.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              style={{
                display: 'flex',
                gap: '1.5rem',
                alignItems: 'flex-start',
                marginBottom: '2rem',
                paddingLeft: '1rem',
              }}
            >
              {/* Dot */}
              <motion.div
                whileInView={{ scale: [0, 1.3, 1] }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                viewport={{ once: true }}
                style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  background: 'var(--purple-light)',
                  border: '2px solid rgba(168,85,247,0.4)',
                  boxShadow: '0 0 10px rgba(168,85,247,0.5)',
                  flexShrink: 0,
                  marginTop: '0.25rem',
                }}
              />
              <div>
                <span style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '0.78rem',
                  letterSpacing: '0.08em',
                  color: 'var(--gold)',
                  display: 'block',
                  marginBottom: '0.3rem',
                }}>
                  {item.year}
                </span>
                <p style={{
                  fontFamily: 'var(--font-body)',
                  fontStyle: 'italic',
                  color: 'var(--text-secondary)',
                  fontSize: '1rem',
                  lineHeight: 1.7,
                }}>
                  {item.event}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
