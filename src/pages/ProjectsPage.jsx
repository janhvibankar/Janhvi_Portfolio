import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  X,
  ArrowLeft,
  Sparkles,
  Filter,
  ArrowUpRight,
  ExternalLink,
  Star,
  Zap
} from 'lucide-react';
import { projectsData, projectCategories } from '../data/projects';
import { useSound } from '../context/SoundContext';

const ACCENTS = [
  { badge: 'badge-cobalt', border: 'var(--accent-cobalt)', bg: 'var(--accent-cobalt-subtle)', text: 'var(--accent-cobalt)' },
  { badge: 'badge-lime', border: 'var(--accent-lime-dark)', bg: 'var(--accent-lime-subtle)', text: 'var(--accent-lime-dark)' },
  { badge: 'badge-coral', border: 'var(--accent-coral)', bg: 'var(--accent-coral-subtle)', text: 'var(--accent-coral)' },
];

// Map original categories to new filter categories
const getFilterCategory = (originalCategory) => {
  switch (originalCategory) {
    case 'Full Stack':
      return 'Full-Stack Development';
    case 'Applied AI/ML':
      return 'AI/Machine Learning';
    case 'Mobile Apps':
      return 'iOS/Mobile Development';
    default:
      return 'Other';
  }
};

const NEW_FILTER_CATEGORIES = [
  'All',
  'Full-Stack Development',
  'AI/Machine Learning',
  'iOS/Mobile Development',
  'Other'
];

export const ProjectsPage = ({ onBackToHome, onSelectProject }) => {
  const { playSound } = useSound();
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredId, setHoveredId] = useState(null);

  // Add filter category to each project
  const projectsWithFilterCategory = useMemo(() => {
    return projectsData.map(project => ({
      ...project,
      filterCategory: project.placeholder ? 'Other' : getFilterCategory(project.category)
    }));
  }, []);

  // Filtered projects
  const filteredProjects = useMemo(() => {
    return projectsWithFilterCategory.filter(project => {
      const matchesCategory = activeCategory === 'All' || project.filterCategory === activeCategory;
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch = !query ||
        project.title.toLowerCase().includes(query) ||
        project.tagline.toLowerCase().includes(query) ||
        project.shortDescription.toLowerCase().includes(query) ||
        project.technologies.some(t => t.toLowerCase().includes(query)) ||
        project.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery, projectsWithFilterCategory]);

  return (
    <div
      className="projects-page"
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--bg-primary)',
        color: 'var(--text-primary)',
        paddingTop: '6rem',
        paddingBottom: '8rem',
        position: 'relative'
      }}
    >
      <div className="site-container">
        {/* Navigation Bar / Return Link */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '3rem',
            flexWrap: 'wrap',
            gap: '1rem'
          }}
        >
          <button
            onClick={() => {
              playSound('click');
              onBackToHome();
            }}
            className="btn-ghost"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.86rem',
              padding: '0.55rem 1.1rem'
            }}
          >
            <ArrowLeft size={16} />
            <span>Return to Portfolio</span>
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span className="badge-tech badge-cobalt" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.78rem' }}>
              <Sparkles size={13} />
              <span>{projectsData.filter(p => !p.placeholder).length} Real Projects &nbsp;•&nbsp; {projectsData.filter(p => p.placeholder).length} Placeholders</span>
            </span>
          </div>
        </div>

        {/* Page Hero Header */}
        <div style={{ maxWidth: '840px', marginBottom: '3rem' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.76rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--accent-coral)',
              marginBottom: '0.85rem'
            }}
          >
            <Zap size={14} />
            <span>Engineering Portfolio</span>
          </div>

          <h1
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(2.2rem, 5vw, 3.8rem)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
              marginBottom: '1.25rem',
              color: 'var(--text-primary)'
            }}
          >
            All Projects <span className="text-serif" style={{ color: 'var(--accent-cobalt)', fontStyle: 'italic', fontWeight: 400 }}>Showcase</span>
          </h1>

          <p
            style={{
              fontSize: 'clamp(1rem, 1.3vw, 1.15rem)',
              lineHeight: 1.65,
              color: 'var(--text-secondary)',
              maxWidth: '680px'
            }}
          >
            Explore the complete collection of full-stack applications, AI/ML systems, and mobile experiences.
            Filter by category or search by technology to find relevant work.
          </p>
        </div>

        {/* Filter & Search Toolbar */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem',
            marginBottom: '3rem',
            padding: '1.5rem',
            backgroundColor: 'var(--bg-card-subtle)',
            borderRadius: 'var(--radius-xl)',
            border: '1px solid var(--border-hairline)'
          }}
        >
          {/* Search Input */}
          <div style={{ position: 'relative', width: '100%' }}>
            <Search
              size={18}
              style={{
                position: 'absolute',
                left: '1.1rem',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)',
                pointerEvents: 'none'
              }}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by project title, technology (React, Flutter, YOLO, FastAPI), or description..."
              style={{
                width: '100%',
                padding: '0.85rem 2.8rem 0.85rem 2.8rem',
                backgroundColor: 'var(--bg-primary)',
                border: '1px solid var(--border-hairline)',
                borderRadius: 'var(--radius-md)',
                color: 'var(--text-primary)',
                fontSize: '0.92rem',
                fontFamily: 'var(--font-sans)',
                outline: 'none',
                transition: 'border-color var(--transition-fast)'
              }}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                style={{
                  position: 'absolute',
                  right: '1rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                  display: 'flex'
                }}
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.5rem',
              alignItems: 'center'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.78rem', fontFamily: 'var(--font-mono)', marginRight: '0.5rem' }}>
              <Filter size={14} />
              <span>CATEGORY:</span>
            </div>
            {NEW_FILTER_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const count = category === 'All'
                ? projectsWithFilterCategory.length
                : projectsWithFilterCategory.filter(p => p.filterCategory === category).length;

              return (
                <button
                  key={category}
                  onClick={() => {
                    playSound('click');
                    setActiveCategory(category);
                  }}
                  className="badge-tech"
                  style={{
                    padding: '0.45rem 0.95rem',
                    fontSize: '0.8rem',
                    fontWeight: isActive ? 700 : 500,
                    backgroundColor: isActive ? 'var(--accent-cobalt-subtle)' : 'var(--bg-primary)',
                    borderColor: isActive ? 'var(--accent-cobalt)' : 'var(--border-hairline)',
                    color: isActive ? 'var(--accent-cobalt)' : 'var(--text-secondary)',
                    cursor: 'pointer',
                    transition: 'all var(--transition-fast)'
                  }}
                >
                  <span>{category}</span>
                  <span
                    style={{
                      marginLeft: '0.4rem',
                      opacity: 0.65,
                      fontSize: '0.72rem',
                      fontFamily: 'var(--font-mono)'
                    }}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Counter */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1.5rem',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.8rem',
            color: 'var(--text-muted)'
          }}
        >
          <span>Showing {filteredProjects.length} of {projectsData.length} projects</span>
          {activeCategory !== 'All' && (
            <span>Filtered by: <strong style={{ color: 'var(--accent-cobalt)' }}>{activeCategory}</strong></span>
          )}
        </div>

        {/* Project Cards Grid */}
        {filteredProjects.length > 0 ? (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: '1.5rem'
            }}
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => {
                const accent = ACCENTS[idx % ACCENTS.length];
                const isHovered = hoveredId === project.id;
                const isPlaceholder = project.placeholder === true;

                return (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35, delay: idx * 0.04 }}
                    className="card-editorial"
                    data-cursor="explore"
                    onClick={() => {
                      if (isPlaceholder) {
                        playSound('click');
                        return; // Don't open modal for placeholders
                      }
                      playSound('click');
                      onSelectProject(project);
                    }}
                    onMouseEnter={() => {
                      playSound('hover');
                      setHoveredId(project.id);
                    }}
                    onMouseLeave={() => setHoveredId(null)}
                    style={{
                      cursor: isPlaceholder ? 'not-allowed' : 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      overflow: 'hidden',
                      borderRadius: 'var(--radius-lg)',
                      borderColor: isHovered ? accent.border : 'var(--border-hairline)',
                      boxShadow: isHovered ? `0 16px 36px ${accent.bg}` : 'none',
                      transition: 'all var(--transition-normal)',
                      backgroundColor: 'var(--bg-card)',
                      opacity: isPlaceholder ? 0.6 : 1,
                      minHeight: 'auto'
                    }}
                  >
                    {/* Project Thumbnail / Visual */}
                    <div
                      style={{
                        position: 'relative',
                        height: '190px',
                        backgroundColor: isPlaceholder ? 'var(--bg-card-subtle)' : project.accentColor ? `${project.accentColor}15` : 'var(--bg-card-subtle)',
                        overflow: 'hidden',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderBottom: '1px solid var(--border-hairline)'
                      }}
                    >
                      {isPlaceholder ? (
                        <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                          <Star size={24} style={{ opacity: 0.4 }} />
                        </div>
                      ) : project.architecture && project.architecture.flow ? (
                        <div style={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '0.5rem',
                          padding: '1rem',
                          textAlign: 'center',
                          width: '100%'
                        }}>
                          <div style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.7rem',
                            fontWeight: 600,
                            color: project.accentColor || 'var(--accent-cobalt)',
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em'
                          }}>
                            {project.architecture.type}
                          </div>
                          <div style={{
                            display: 'flex',
                            flexWrap: 'nowrap',
                            justifyContent: 'center',
                            alignItems: 'center',
                            gap: '0.3rem',
                            maxWidth: '90%',
                            overflow: 'hidden'
                          }}>
                            {project.architecture.flow.slice(0, 3).map((step, i) => (
                              <React.Fragment key={i}>
                                <span style={{
                                  fontFamily: 'var(--font-mono)',
                                  fontSize: '0.58rem',
                                  color: 'var(--text-secondary)',
                                  backgroundColor: 'rgba(10, 17, 40, 0.6)',
                                  backdropFilter: 'blur(4px)',
                                  border: '1px solid var(--border-hairline)',
                                  borderRadius: 'var(--radius-sm)',
                                  padding: '0.15rem 0.4rem',
                                  whiteSpace: 'nowrap',
                                  overflow: 'hidden',
                                  textOverflow: 'ellipsis',
                                  maxWidth: '100px'
                                }}>
                                  {step}
                                </span>
                                {i < Math.min(project.architecture.flow.length, 3) - 1 && (
                                  <span style={{ color: 'var(--text-muted)', fontSize: '0.6rem' }}>→</span>
                                )}
                              </React.Fragment>
                            ))}
                            {project.architecture.flow.length > 3 && (
                              <span style={{ color: 'var(--text-muted)', fontSize: '0.58rem', fontFamily: 'var(--font-mono)' }}>+{project.architecture.flow.length - 3}</span>
                            )}
                          </div>
                        </div>
                      ) : (
                        <div style={{ textAlign: 'center', color: project.accentColor || 'var(--accent-cobalt)' }}>
                          <Zap size={32} style={{ opacity: 0.8 }} />
                        </div>
                      )}

                      {/* Top floating tags */}
                      <div
                        style={{
                          position: 'absolute',
                          top: '0.75rem',
                          left: '0.75rem',
                          right: '0.75rem',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          pointerEvents: 'none'
                        }}
                      >
                        <span className={`badge-tech ${accent.badge}`} style={{ fontSize: '0.7rem' }}>
                          {project.category}
                        </span>
                        {project.featured && !isPlaceholder && (
                          <span className="badge-tech badge-coral" style={{ fontSize: '0.65rem', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                            <Sparkles size={10} />
                            <span>Featured</span>
                          </span>
                        )}
                        {isPlaceholder && (
                          <span className="badge-tech" style={{ fontSize: '0.65rem', backgroundColor: 'var(--badge-bg)', color: 'var(--text-muted)', borderColor: 'var(--border-hairline)' }}>
                            Placeholder
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Card Content */}
                    <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          marginBottom: '0.5rem',
                          gap: '0.5rem'
                        }}
                      >
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.72rem',
                            color: accent.text,
                            fontWeight: 600,
                            letterSpacing: '0.04em'
                          }}
                        >
                          {project.filterCategory}
                        </span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--text-muted)', fontSize: '0.72rem', fontFamily: 'var(--font-mono)' }}>
                          <span style={{ opacity: 0.5 }}>{project.year}</span>
                        </div>
                      </div>

                      <h3
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '1.08rem',
                          fontWeight: 700,
                          color: isPlaceholder ? 'var(--text-muted)' : 'var(--text-primary)',
                          marginBottom: '0.6rem',
                          lineHeight: 1.35,
                          overflowWrap: 'break-word',
                          wordBreak: 'break-word'
                        }}
                      >
                        {project.title}
                        {project.featured && !isPlaceholder && (
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2rem', marginLeft: '0.5rem' }}>
                            <Sparkles size={12} style={{ color: 'var(--accent-coral)' }} />
                          </span>
                        )}
                      </h3>

                      <p
                        style={{
                          fontSize: '0.84rem',
                          lineHeight: 1.55,
                          color: isPlaceholder ? 'var(--text-muted)' : 'var(--text-secondary)',
                          marginBottom: '1rem',
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                          flex: 1
                        }}
                      >
                        {project.shortDescription}
                      </p>

                      {/* Tech Stack Preview */}
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '1rem' }}>
                        {project.technologies.slice(0, 5).map((tech, ti) => (
                          <span
                            key={ti}
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.62rem',
                              color: 'var(--text-muted)',
                              backgroundColor: 'var(--bg-card-subtle)',
                              border: '1px solid var(--border-hairline)',
                              borderRadius: 'var(--radius-sm)',
                              padding: '0.15rem 0.45rem'
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 5 && (
                          <span style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.62rem',
                            color: 'var(--text-muted)',
                            backgroundColor: 'var(--bg-card-subtle)',
                            border: '1px solid var(--border-hairline)',
                            borderRadius: 'var(--radius-sm)',
                            padding: '0.15rem 0.45rem'
                          }}>
                            +{project.technologies.length - 5} more
                          </span>
                        )}
                      </div>

                      {/* Card Bottom Meta */}
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          paddingTop: '0.85rem',
                          borderTop: '1px solid var(--border-hairline)',
                          marginTop: 'auto'
                        }}
                      >
                        {project.placeholder ? (
                          <span
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.68rem',
                              color: 'var(--text-muted)',
                            }}
                          >
                            Placeholder
                          </span>
                        ) : project.status !== 'Completed' ? (
                          <span
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.68rem',
                              color: 'var(--text-muted)',
                            }}
                          >
                            {project.status}
                          </span>
                        ) : project.id === 'bharatanatyam-learning-app' ? (
                          <span
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.68rem',
                              color: 'var(--accent-coral)',
                              fontWeight: 600
                            }}
                          >
                            SIH '25 Winner
                          </span>
                        ) : null}

                        {!isPlaceholder && (
                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.35rem',
                              fontFamily: 'var(--font-sans)',
                              fontSize: '0.82rem',
                              fontWeight: 700,
                              color: accent.text
                            }}
                          >
                            <span>View Details</span>
                            <ArrowUpRight size={13} />
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        ) : (
          /* Empty search state */
          <div
            style={{
              padding: '4rem 2rem',
              textAlign: 'center',
              backgroundColor: 'var(--bg-card-subtle)',
              borderRadius: 'var(--radius-xl)',
              border: '1px dashed var(--border-hairline)'
            }}
          >
            <Zap size={48} style={{ color: 'var(--text-muted)', margin: '0 auto 1rem', opacity: 0.5 }} />
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
              No projects match your query
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              No records found for "{searchQuery}" in category "{activeCategory}".
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('All');
              }}
              className="btn-primary"
              style={{ fontSize: '0.85rem' }}
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};