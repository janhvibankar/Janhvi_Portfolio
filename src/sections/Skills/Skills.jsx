import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skillsData, marqueeTechnologies } from '../../data/skills';
import { SectionHeader } from '../../components/SectionHeader/SectionHeader';
import { Marquee } from '../../components/Marquee/Marquee';
import { useSound } from '../../context/SoundContext';
import { Cpu, Code2, Layout, Server, Database, Wrench, X, ChevronRight, Sparkles } from 'lucide-react';

const CATEGORY_META = {
  'Programming Languages': { Icon: Code2, accent: 'var(--accent-lavender)', subtle: 'var(--accent-lavender-subtle)' },
  'Frontend & Mobile': { Icon: Layout, accent: 'var(--accent-coral)', subtle: 'var(--accent-coral-subtle)' },
  'Backend & APIs': { Icon: Server, accent: 'var(--accent-lavender)', subtle: 'var(--accent-lavender-subtle)' },
  'AI/ML & Computer Vision': { Icon: Cpu, accent: 'var(--accent-coral)', subtle: 'var(--accent-coral-subtle)' },
  'Generative AI': { Icon: Sparkles, accent: 'var(--accent-lavender)', subtle: 'var(--accent-lavender-subtle)' },
  'Databases': { Icon: Database, accent: 'var(--accent-coral)', subtle: 'var(--accent-coral-subtle)' },
  'Tools': { Icon: Wrench, accent: 'var(--text-secondary)', subtle: 'var(--badge-bg)' },
  'Core Areas': { Icon: Server, accent: 'var(--accent-lime-dark)', subtle: 'var(--accent-lime-subtle)' },
};

export const Skills = () => {
  const { playSound } = useSound();
  const [selectedCategory, setSelectedCategory] = useState(null);

  const handleCategoryClick = (categoryGroup) => {
    playSound('click');
    setSelectedCategory(categoryGroup);
  };

  const closeModal = () => {
    playSound('click');
    setSelectedCategory(null);
  };

  return (
    <section id="skills" className="section-wrapper" style={{ paddingTop: '2rem' }}>
      <div className="site-container">
        <SectionHeader
          number="02"
          label="Technical Skills"
          title="Core Stack &"
          serifWord="Technical Repertoire"
          subtitle="Structured competencies across programming languages, full-stack frameworks, applied AI/ML, and core computer science fundamentals."
        />

        {/* Marquee Technology Strip */}
        <div style={{ marginBottom: '2.25rem' }}>
          <Marquee items={marqueeTechnologies} speed={28} />
        </div>

        {/* Compact Grid of Skill Categories */}
        <div
          className="skills-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '1rem',
          }}
        >
          {skillsData.map((group, idx) => {
            const meta = CATEGORY_META[group.category] || { Icon: Code2, accent: 'var(--accent-cobalt)', subtle: 'var(--accent-cobalt-subtle)' };
            const { Icon } = meta;
            const mainSkills = group.skills.slice(0, 4).map(s => s.name).join(', ');
            const remainingCount = group.skills.length > 4 ? group.skills.length - 4 : 0;

            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="card-editorial"
                role="button"
                tabIndex={0}
                aria-label={`View ${group.category} skills`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleCategoryClick(group);
                  }
                }}
                onClick={() => handleCategoryClick(group)}
                onMouseEnter={() => playSound('hover')}
                whileHover={{ y: -3, borderColor: meta.accent, boxShadow: 'var(--shadow-cobalt)' }}
                style={{
                  padding: '1.15rem 1.25rem',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  borderRadius: 'var(--radius-lg)',
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-hairline)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div>
                  {/* Category Header */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '0.5rem',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                      <div
                        style={{
                          width: '26px',
                          height: '26px',
                          borderRadius: '6px',
                          backgroundColor: meta.subtle,
                          color: meta.accent,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <Icon size={13} />
                      </div>
                      <h3
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '1.1rem',
                          fontWeight: 800,
                          color: 'var(--text-primary)',
                          letterSpacing: '-0.01em',
                          margin: 0,
                        }}
                      >
                        {group.category}
                      </h3>
                    </div>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.62rem',
                        color: 'var(--text-muted)',
                      }}
                    >
                      {group.skills.length} skills
                    </span>
                  </div>

                  {/* Concise List of Main Technologies */}
                  <p
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.74rem',
                      color: 'var(--text-secondary)',
                      margin: '0 0 0.75rem 0',
                      lineHeight: 1.4,
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {mainSkills}{remainingCount > 0 ? `, +${remainingCount} more` : ''}
                  </p>
                </div>

                {/* Bottom Action Hint */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingTop: '0.6rem',
                    borderTop: '1px solid var(--border-hairline)',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    color: meta.accent,
                  }}
                >
                  <span>View all skills</span>
                  <ChevronRight size={13} />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Category Detail Modal */}
        <AnimatePresence>
          {selectedCategory && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              style={{
                position: 'fixed',
                inset: 0,
                backgroundColor: 'rgba(5, 8, 22, 0.85)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                zIndex: 9999,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 'clamp(1rem, 3vw, 2rem)',
              }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 16 }}
                transition={{ type: 'spring', damping: 28, stiffness: 320 }}
                onClick={(e) => e.stopPropagation()}
                style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-hairline)',
                  borderRadius: 'var(--radius-xl)',
                  width: '100%',
                  maxWidth: '640px',
                  maxHeight: '85vh',
                  boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden',
                }}
              >
                {/* Modal Header */}
                <div
                  style={{
                    padding: '1.1rem 1.35rem',
                    borderBottom: '1px solid var(--border-hairline)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    backgroundColor: 'var(--bg-card-subtle)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
                    <div
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '8px',
                        backgroundColor: (CATEGORY_META[selectedCategory.category] || {}).subtle || 'var(--accent-cobalt-subtle)',
                        color: (CATEGORY_META[selectedCategory.category] || {}).accent || 'var(--accent-cobalt)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {React.createElement((CATEGORY_META[selectedCategory.category] || {}).Icon || Code2, { size: 16 })}
                    </div>
                    <div>
                      <h3
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '1.1rem',
                          fontWeight: 800,
                          color: 'var(--text-primary)',
                          margin: 0,
                        }}
                      >
                        {selectedCategory.category}
                      </h3>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0 }}>
                        {selectedCategory.description}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={closeModal}
                    className="btn-ghost icon-btn-lg"
                    aria-label="Close skills"
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      padding: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <X size={16} />
                  </button>
                </div>

                {/* Modal Body / Skills List */}
                <div
                  style={{
                    padding: '1.25rem 1.35rem',
                    overflowY: 'auto',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.85rem',
                  }}
                >
                  {selectedCategory.skills.map((skill, sIdx) => {
                    const meta = CATEGORY_META[selectedCategory.category] || { accent: 'var(--accent-cobalt)', subtle: 'var(--accent-cobalt-subtle)' };
                    return (
                      <div
                        key={sIdx}
                        style={{
                          padding: '0.85rem 1rem',
                          backgroundColor: 'var(--bg-card-subtle)',
                          borderRadius: 'var(--radius-md)',
                          border: '1px solid var(--border-hairline)',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.3rem',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <span
                            style={{
                              fontFamily: 'var(--font-sans)',
                              fontWeight: 700,
                              fontSize: '0.92rem',
                              color: 'var(--text-primary)',
                            }}
                          >
                            {skill.name}
                          </span>
                          <span
                            className="badge-tech"
                            style={{
                              fontSize: '0.62rem',
                              padding: '0.15rem 0.5rem',
                              backgroundColor: meta.subtle,
                              color: meta.accent,
                              borderColor: meta.accent,
                              fontWeight: 600,
                            }}
                          >
                            {skill.level}
                          </span>
                        </div>
                        <p
                          style={{
                            fontSize: '0.8rem',
                            lineHeight: 1.5,
                            color: 'var(--text-secondary)',
                            margin: 0,
                          }}
                        >
                          {skill.context}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Modal Footer */}
                <div
                  style={{
                    padding: '0.85rem 1.35rem',
                    borderTop: '1px solid var(--border-hairline)',
                    display: 'flex',
                    justifyContent: 'flex-end',
                    backgroundColor: 'var(--bg-card-subtle)',
                  }}
                >
                  <button
                    onClick={closeModal}
                    className="btn-primary"
                    style={{ fontSize: '0.78rem', padding: '0.45rem 1.1rem' }}
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .skills-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};
