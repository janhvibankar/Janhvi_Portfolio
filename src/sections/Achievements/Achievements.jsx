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
          className="achievements-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '1rem',
          }}
        >
          {achievementsData.map((ach, idx) => {
            return (
              <motion.div
                key={ach.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="card-editorial"
                style={{
                  padding: '1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-card)',
                  position: 'relative',
                  overflow: 'hidden',
                  height: '100%',
                }}
                whileHover={{ y: -4, borderColor: 'var(--accent-cobalt-border)', boxShadow: 'var(--shadow-cobalt)' }}
              >
                <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', height: '100%' }}>
                  {/* Badges row */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '0.75rem',
                      gap: '0.5rem',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span className="badge-tech badge-cobalt" style={{ fontSize: '0.62rem', padding: '0.2rem 0.6rem' }}>
                        <Award size={10} />
                        {ach.badgeText}
                      </span>
                    </div>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.62rem',
                        color: 'var(--accent-coral)',
                        fontWeight: 600,
                      }}
                    >
                      // {ach.year}
                    </span>
                  </div>

                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <div style={{ marginBottom: '0.75rem' }}>
                      <h3
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '1.05rem',
                          fontWeight: 800,
                          color: 'var(--text-primary)',
                          letterSpacing: '-0.01em',
                          marginBottom: '0.15rem',
                          lineHeight: 1.2,
                        }}
                      >
                        {ach.title}
                      </h3>
                      <div
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.65rem',
                          color: 'var(--text-muted)',
                          marginBottom: '0.35rem',
                          textTransform: 'uppercase',
                          letterSpacing: '0.02em'
                        }}
                      >
                        {ach.organization}
                      </div>
                      <p
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontStyle: 'normal',
                          fontSize: '0.82rem',
                          color: 'var(--color-accent)',
                          marginBottom: '0.6rem',
                          fontWeight: 500,
                        }}
                      >
                        {ach.subtitle}
                      </p>

                      <p
                        style={{
                          fontSize: '0.8rem',
                          lineHeight: 1.5,
                          color: 'var(--text-secondary)',
                          marginBottom: '0.75rem',
                        }}
                      >
                        {ach.description}
                      </p>

                      {/* Highlights - Compact layout */}
                      {ach.highlights && ach.highlights.length > 0 && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                          {ach.highlights.map((h, i) => (
                            <div
                              key={i}
                              style={{
                                display: 'flex',
                                gap: '0.4rem',
                                alignItems: 'flex-start',
                                fontSize: '0.74rem',
                                color: 'var(--text-secondary)',
                                lineHeight: 1.4,
                              }}
                            >
                              <CheckCircle2
                                size={11}
                                style={{ color: 'var(--accent-cobalt)', flexShrink: 0, marginTop: '2px' }}
                              />
                              <span>{h}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Actions / Metrics */}
                    <div style={{ marginTop: 'auto', paddingTop: '0.75rem', borderTop: '1px solid var(--border-hairline)' }}>
                      {ach.id === 'sih-2025-winner' && ach.relatedProjectId ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                          <button
                            onClick={handleCelebrate}
                            className="btn-lime touch-pad"
                            style={{ fontSize: '0.7rem', padding: '0.35rem 0.7rem' }}
                          >
                            <Sparkles size={11} />
                            <span>Celebrate</span>
                          </button>
                          <button
                            onClick={() => { playSound('click'); onSelectProjectById(ach.relatedProjectId); }}
                            className="btn-secondary touch-pad"
                            style={{ fontSize: '0.7rem', padding: '0.35rem 0.7rem' }}
                          >
                            <span>Inspect Project</span>
                            <ArrowUpRight size={11} />
                          </button>
                        </div>
                      ) : ach.metrics && (
                        <div
                          style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(3, 1fr)',
                            gap: '0.35rem',
                            padding: '0.5rem',
                            backgroundColor: 'var(--bg-card-subtle)',
                            borderRadius: 'var(--radius-sm)',
                            border: '1px solid var(--border-hairline)',
                          }}
                        >
                          {ach.metrics.map((m, mIdx) => (
                            <div key={mIdx} style={{ textAlign: 'center' }}>
                              <div
                                style={{
                                  fontFamily: 'var(--font-sans)',
                                  fontSize: '0.85rem',
                                  fontWeight: 700,
                                  color: 'var(--text-primary)',
                                }}
                              >
                                {m.value}
                              </div>
                              <div
                                style={{
                                  fontFamily: 'var(--font-mono)',
                                  fontSize: '0.72rem',
                                  color: 'var(--text-muted)',
                                  textTransform: 'uppercase',
                                  marginTop: '0.1rem',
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
          @media (max-width: 900px) {
            .achievements-grid {
              grid-template-columns: 1fr !important;
            }
          }
          @media (max-width: 640px) {
            .card-editorial {
              padding: 1rem !important;
            }
          }
        `}</style>
      </div>
    </section>
  );
};