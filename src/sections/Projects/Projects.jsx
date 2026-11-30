import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Sparkles, LayoutGrid, Zap, Star } from 'lucide-react';
import { projectsData } from '../../data/projects';
import { SectionHeader } from '../../components/SectionHeader/SectionHeader';
import { useSound } from '../../context/SoundContext';

export const Projects = ({ onSelectProject, onExploreAll }) => {
  const { playSound } = useSound();

  // Only featured projects for homepage
  const featuredProjects = projectsData.filter(p => p.featured && !p.placeholder);

  return (
    <section id="projects" className="section-wrapper">
      <div className="site-container">
        <SectionHeader
          number="03"
          label="My Projects"
          title="Featured Engineering"
          serifWord="Works & Applications"
          subtitle="Real-world full-stack systems, computer vision, and AI applications."
        />

        {/* Compact 2-Column Grid - Only Featured Projects */}
        <div
          className="projects-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '1rem',
          }}
        >
          {featuredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: idx * 0.03 }}
              className="card-editorial"
              onClick={() => { playSound('click'); onSelectProject(project); }}
              onMouseEnter={() => playSound('hover')}
              style={{
                padding: '1rem',
                cursor: 'pointer',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-hairline)',
                backgroundColor: 'var(--bg-card)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
                height: '100%'
              }}
              whileHover={{ borderColor: 'var(--accent-lavender)', y: -2 }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="badge-tech" style={{ fontSize: '0.55rem', padding: '0.15rem 0.4rem' }}>{project.category}</span>
                <Sparkles size={10} className="text-accent-coral" />
              </div>

              <h3 style={{ fontSize: '0.95rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>{project.title}</h3>

              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.4, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {project.shortDescription}
              </p>

              <div style={{ marginTop: 'auto', display: 'flex', flexWrap: 'wrap', gap: '0.25rem', paddingTop: '0.5rem' }}>
                {project.technologies.slice(0, 3).map((t, ti) => (
                  <span key={ti} style={{ fontSize: '0.55rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{t}</span>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.25rem' }}>
                <span style={{ fontSize: '0.65rem', display: 'flex', alignItems: 'center', gap: '0.2rem', color: 'var(--accent-cobalt)', fontWeight: 600 }}>
                  View <ArrowUpRight size={10} />
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Placeholder notice if fewer than 4 featured */}
        {featuredProjects.length < 4 && (
          <div style={{ marginTop: '1rem' }}>
            {Array.from({ length: 4 - featuredProjects.length }).map((_, i) => (
              <motion.div
                key={`placeholder-${i}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: (featuredProjects.length + i) * 0.03 }}
                className="card-editorial"
                style={{
                  padding: '1rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px dashed var(--border-hairline)',
                  backgroundColor: 'var(--bg-card-subtle)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.5rem',
                  height: '100%',
                  opacity: 0.5
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="badge-tech" style={{ fontSize: '0.55rem', padding: '0.15rem 0.4rem', opacity: 0.5 }}>Placeholder</span>
                  <Star size={10} style={{ color: 'var(--text-muted)', opacity: 0.5 }} />
                </div>
                <h3 style={{ fontSize: '0.95rem', fontWeight: 700, margin: 0, color: 'var(--text-muted)' }}>Coming Soon</h3>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.4 }}>Future project showcase slot</p>
              </motion.div>
            ))}
          </div>
        )}

        {/* Explore All Button */}
        <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
          <button
            onClick={() => { playSound('click'); onExploreAll(); }}
            className="btn-primary"
            style={{ fontSize: '0.85rem', padding: '0.6rem 1.5rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <Zap size={16} />
            <span>Explore All Projects</span>
            <LayoutGrid size={16} />
          </button>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.75rem', fontFamily: 'var(--font-mono)' }}>
            {projectsData.filter(p => !p.placeholder).length} real projects & {projectsData.filter(p => p.placeholder).length} placeholders
          </p>
        </div>

        <style>{`
          @media (max-width: 900px) {
            .projects-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </section>
  );
};