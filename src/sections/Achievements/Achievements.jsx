import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ArrowUpRight, Sparkles, CheckCircle2, Trophy, Star } from 'lucide-react';
import confetti from 'canvas-confetti';
import { achievementsData } from '../../data/achievements';
import { SectionHeader } from '../../components/SectionHeader/SectionHeader';
import { useSound } from '../../context/SoundContext';

export const Achievements = ({ onSelectProjectById }) => {
  const { playSound } = useSound();
  const [hovered, setHovered] = useState(null);

  const handleCelebrate = () => {
    playSound('success');
    confetti({
      particleCount: 110,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#818CF8', '#FF6B6B', '#D9F36A', '#0A1128', '#FAF8F5'],
    });
  };

  return (
    <section id="achievements" className="section-wrapper">
      <div className="site-container">
        <SectionHeader
          number="04"
          label="Achievements"
          title="Awards, Recognition &"
          serifWord="Academic Excellence"
          subtitle="National hackathon victories, international semi-finalist recognition, and sustained academic distinction."
        />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {achievementsData.map((ach, idx) => {
            const isWinner = ach.id === 'sih-2025-winner';
            return (
              <motion.div
                key={ach.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="card-editorial"
                style={{
                  padding: 'clamp(1.5rem, 3vw, 2rem)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  borderColor: isWinner ? 'var(--accent-lime-border)' : 'var(--border-hairline)',
                  backgroundColor: isWinner ? 'var(--accent-lime-subtle)' : 'var(--bg-card)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
                whileHover={{ y: -6, borderColor: isWinner ? 'var(--accent-lime-dark)' : 'var(--accent-cobalt-border)', boxShadow: isWinner ? 'var(--shadow-lime)' : 'var(--shadow-cobalt)' }}
              >
                {/* Winner accent glow for SIH */}
                {isWinner && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '-50px',
                      right: '-50px',
                      width: '220px',
                      height: '220px',
                      borderRadius: '50%',
                      background: 'radial-gradient(circle, var(--accent-lime-subtle) 0%, transparent 60%)',
                      pointerEvents: 'none',
                      filter: 'blur(35px)',
                    }}
                  />
                )}

                <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', height: '100%' }}>
                  {/* Badges row */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                      marginBottom: '1rem',
                      flexWrap: 'wrap',
                    }}
                  >
                    <span className={`badge-tech ${isWinner ? 'badge-lime' : 'badge-cobalt'}`} style={{ fontSize: '0.7rem', padding: '0.35rem 0.9rem' }}>
                      {isWinner ? <Trophy size={11} /> : <Award size={11} />}
                      {ach.badgeText}
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.7rem',
                        color: 'var(--text-muted)',
                      }}
                    >
                      {ach.organization}
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.7rem',
                        color: isWinner ? 'var(--accent-lime-dark)' : 'var(--accent-coral)',
                        fontWeight: 600,
                      }}
                    >
                      // {ach.year}
                    </span>
                  </div>

                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <h3
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: isWinner ? 'clamp(1.35rem, 2.8vw, 1.7rem)' : '1.15rem',
                          fontWeight: isWinner ? 800 : 700,
                          color: 'var(--text-primary)',
                          letterSpacing: isWinner ? '-0.025em' : '-0.015em',
                          marginBottom: '0.35rem',
                          lineHeight: isWinner ? 1.15 : 1.25,
                        }}
                      >
                        {ach.title}
                      </h3>
                      <p
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontStyle: 'italic',
                          fontSize: isWinner ? '1rem' : '0.88rem',
                          color: isWinner ? 'var(--accent-coral)' : 'var(--accent-cobalt)',
                          marginBottom: '0.85rem',
                          fontWeight: isWinner ? 500 : 400,
                        }}
                      >
                        {ach.subtitle}
                      </p>

                      <p
                        style={{
                          fontSize: '0.9rem',
                          lineHeight: 1.65,
                          color: 'var(--text-secondary)',
                          marginBottom: '1.25rem',
                        }}
                      >
                        {ach.description}
                      </p>

                      {/* Highlights */}
                      {ach.highlights && ach.highlights.length > 0 && (
                        <div>
                          <div
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.62rem',
                              textTransform: 'uppercase',
                              letterSpacing: '0.08em',
                              color: 'var(--text-muted)',
                              marginBottom: '0.6rem',
                            }}
                          >
                            // Key Highlights
                          </div>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            {ach.highlights.map((h, i) => (
                              <motion.div
                                key={i}
                                initial={{ opacity: 0, x: 8 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.06, duration: 0.35 }}
                                style={{
                                  display: 'flex',
                                  gap: '0.55rem',
                                  alignItems: 'flex-start',
                                  fontSize: '0.84rem',
                                  color: 'var(--text-secondary)',
                                  lineHeight: 1.5,
                                }}
                              >
                                <CheckCircle2
                                  size={13}
                                  style={{ color: isWinner ? 'var(--accent-lime-dark)' : 'var(--accent-cobalt)', flexShrink: 0, marginTop: '2px' }}
                                />
                                <span>{h}</span>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Actions / Metrics */}
                    <div style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid var(--border-hairline)' }}>
                      {isWinner && ach.relatedProjectId && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                          <button onClick={handleCelebrate} className="btn-lime" style={{ fontSize: '0.8rem' }}>
                            <Sparkles size={13} />
                            <span>Celebrate!</span>
                          </button>
                          <button
                            onClick={() => { playSound('click'); onSelectProjectById(ach.relatedProjectId); }}
                            className="btn-secondary"
                            style={{ fontSize: '0.8rem' }}
                          >
                            <span>Inspect Winning Architecture</span>
                            <ArrowUpRight size={12} />
                          </button>
                        </div>
                      )}

                      {ach.metrics && !isWinner && (
                        <div
                          style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(3, 1fr)',
                            gap: '0.5rem',
                            padding: '0.75rem',
                            backgroundColor: 'var(--bg-card-subtle)',
                            borderRadius: 'var(--radius-md)',
                            border: '1px solid var(--border-hairline)',
                          }}
                        >
                          {ach.metrics.map((m, mIdx) => (
                            <div key={mIdx} style={{ textAlign: 'center' }}>
                              <div
                                style={{
                                  fontFamily: 'var(--font-sans)',
                                  fontSize: '0.95rem',
                                  fontWeight: 700,
                                  color: 'var(--text-primary)',
                                  letterSpacing: '-0.01em',
                                }}
                              >
                                {m.value}
                              </div>
                              <div
                                style={{
                                  fontFamily: 'var(--font-mono)',
                                  fontSize: '0.58rem',
                                  color: 'var(--text-muted)',
                                  textTransform: 'uppercase',
                                  letterSpacing: '0.03em',
                                  marginTop: '0.15rem',
                                }}
                              >
                                {m.label}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <style>{`
          @media (max-width: 640px) {
            .card-editorial {
              padding: 1.25rem !important;
            }
          }
        `}</style>
      </div>
    </section>
  );
};