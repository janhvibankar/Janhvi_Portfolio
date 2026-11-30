import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ArrowUpRight, Sparkles, LayoutGrid } from 'lucide-react';
import { projectsData, projectCategories } from '../../data/projects';
import { SectionHeader } from '../../components/SectionHeader/SectionHeader';
import { ProjectSchematic } from '../../components/ProjectSchematic';
import { useSound } from '../../context/SoundContext';
import { MagneticButton } from '../../components/MagneticButton/MagneticButton';

export const Projects = ({ onSelectProject }) => {
  const { playSound } = useSound();
  const [activeCategory, setActiveCategory] = useState('All');
  const [showAllProjects, setShowAllProjects] = useState(false);

  const filteredProjects = activeCategory === 'All'
    ? projectsData
    : projectsData.filter(p => p.category === activeCategory);

  // Separate featured projects and other projects
  const featuredProjects = filteredProjects.filter(p => p.featured);
  const otherProjects = filteredProjects.filter(p => !p.featured);

  // Combine them, ensuring featured projects are always first
  const projectsToDisplay = showAllProjects ? [...featuredProjects, ...otherProjects] : featuredProjects;

  // Accent cycling for projects
  const ACCENTS = [
    { border: 'var(--accent-lavender-border)', badge: 'badge-lavender', glow: 'var(--shadow-cobalt)', text: 'var(--accent-lavender)' },
    { border: 'var(--accent-coral-border)', badge: 'badge-coral', glow: '0 12px 36px rgba(255,107,107,0.22)', text: 'var(--accent-coral)' },
    { border: 'var(--accent-lime-border)', badge: 'badge-lime', glow: 'var(--shadow-lime)', text: 'var(--accent-lime-dark)' },
    { border: 'var(--accent-lavender-border)', badge: 'badge-lavender', glow: 'var(--shadow-cobalt)', text: 'var(--accent-lavender)' },
  ];

  return (
    <section id="projects" className="section-wrapper">
      <div className="site-container">
        <SectionHeader
          number="03"
          label="My Projects"
          title="Featured Engineering"
          serifWord="Works & Applications"
          subtitle="Real-world full-stack systems, computer vision gesture recognition, and applied AI applications designed for real impact."
        />

        {/* Category Filter Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '2.75rem' }}>
          {projectCategories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => { playSound('click'); setActiveCategory(cat); }}
                className="badge-tech"
                style={{
                  padding: '0.45rem 1.15rem',
                  fontSize: '0.82rem',
                  fontWeight: isActive ? 700 : 500,
                  backgroundColor: isActive ? 'var(--accent-lavender-subtle)' : 'var(--badge-bg)',
                  borderColor: isActive ? 'var(--accent-lavender)' : 'var(--border-hairline)',
                  color: isActive ? 'var(--accent-lavender)' : 'var(--text-secondary)',
                  transition: 'all var(--transition-fast)',
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* ========================================================
            PROJECTS GRID
            ======================================================== */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2rem',
            marginBottom: '2rem',
          }}
          className="projects-grid"
        >
          {projectsToDisplay.map((project, idx) => {
            const accent = ACCENTS[idx % ACCENTS.length];
            return (
              <motion.article
                key={`project-${project.id}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="card-editorial project-card-compact"
                data-cursor="project"
                onClick={() => { playSound('click'); onSelectProject(project); }}
                style={{
                  padding: '1.5rem 1.75rem',
                  cursor: 'pointer',
                  borderRadius: 'var(--radius-xl)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                  alignItems: 'flex-start',
                  borderColor: accent.border,
                  position: 'relative',
                  overflow: 'hidden',
                  height: 'auto',
                }}
                whileHover={{
                  y: -6,
                  boxShadow: accent.glow,
                  borderColor: 'var(--accent-lavender-border)',
                }}
              >
                {/* Schematic Architectural Visual */}
                <div
                  style={{
                    borderRadius: 'var(--radius-lg)',
                    overflow: 'hidden',
                    border: '1.5px solid var(--border-hairline)',
                    backgroundColor: 'var(--code-bg)',
                    aspectRatio: '16/9',
                    width: '100%',
                    marginBottom: '0.75rem',
                  }}
                >
                  <ProjectSchematic id={project.id} />
                </div>

                {/* Text Content */}
                <div style={{ position: 'relative', zIndex: 1, flexGrow: 1, width: '100%' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.6rem', flexWrap: 'wrap' }}>
                    {project.featured && (
                      <span className={`badge-tech ${accent.badge}`} style={{ fontSize: '0.6rem', padding: '0.3rem 0.6rem' }}>
                        <Sparkles size={9} />
                        FEATURED
                      </span>
                    )}
                    <span className="badge-tech" style={{ fontSize: '0.65rem', padding: '0.3rem 0.6rem' }}>{project.category}</span>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.65rem',
                        color: project.status.includes('Completed') ? 'var(--accent-lime-dark)' : 'var(--accent-coral)',
                        fontWeight: 600,
                      }}
                    >
                      • {project.status}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '1.25rem',
                      fontWeight: 800,
                      color: 'var(--text-primary)',
                      letterSpacing: '-0.025em',
                      marginBottom: '0.3rem',
                      lineHeight: 1.2,
                    }}
                  >
                    {project.title}
                  </h3>

                  <p
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      color: 'var(--accent-coral)',
                      marginBottom: '0.6rem',
                      fontWeight: 500,
                    }}
                  >
                    {project.tagline}
                  </p>

                  <p
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.85rem',
                      lineHeight: 1.5,
                      color: 'var(--text-secondary)',
                      marginBottom: '0.8rem',
                      maxWidth: '100%',
                    }}
                  >
                    {project.shortDescription}
                  </p>

                  {/* Tech Tags */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginBottom: '1rem' }}>
                    {project.technologies.slice(0, 4).map((t, ti) => (
                      <span key={ti} className="badge-tech" style={{ fontSize: '0.65rem', padding: '0.3rem 0.6rem' }}>{t}</span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="badge-tech" style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>

                  {/* CTA Buttons */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginTop: 'auto' }}>
                    <span className="btn-primary" style={{ fontSize: '0.75rem', padding: '0.5rem 1rem' }}>
                      <span>View Details</span>
                      <ArrowUpRight size={12} />
                    </span>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="btn-secondary"
                        style={{ fontSize: '0.75rem', padding: '0.5rem 1rem' }}
                      >
                        <ExternalLink size={12} />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* See All Projects Button */}
        {!showAllProjects && otherProjects.length > 0 && (
          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <MagneticButton
              onClick={() => { playSound('click'); setShowAllProjects(true); }}
              className="btn-secondary"
              style={{ fontSize: '0.9rem', padding: '0.75rem 1.8rem' }}
            >
              <LayoutGrid size={16} />
              <span>See All Projects ({projectsData.length})</span>
            </MagneticButton>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 900px) {
          .projects-grid {
            grid-template-columns: 1fr !important;
          }
        }

        @media (min-width: 901px) {
          .projects-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
};
