import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaDownload, FaTimes, FaChartBar } from 'react-icons/fa';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Site',
      src: 'https://images.unsplash.com/photo-1557821552-17105176677c',
      desc: 'A full-fledged e-commerce website with cart, checkout and payment integration.',
      link: 'https://695b471521629239070c9674--lighthearted-daffodil-daec62.netlify.app/',
      repo: '#',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    },
    {
      id: 2,
      title: 'AI Career Roadmap',
      src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71',
      desc: 'AI-based career roadmap generator for personalized tech career paths.',
      link: 'https://6956397e02fc3d0d5bdbf194--sparkling-gnome-d42e79.netlify.app/',
      repo: '#',
      tech: ['React', 'AI', 'JavaScript'],
    },
    {
      id: 3,
      title: 'Resume Analyzer',
      src: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b',
      desc: 'Resume analysis tool to extract skills and provide career insights.',
      link: 'https://69764636eef6ca163dfc98b6--stirring-pika-65f6c6.netlify.app/',
      repo: '#',
      tech: ['React', 'JavaScript', 'PDF Parser'],
    },
    {
      id: 4,
      title: 'Retail Customer Behavior & Shopping Trends Analysis',
      src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f',
      desc: 'Analyzed retail customer behavior, purchasing trends, subscriptions, ratings, and age-wise revenue using interactive dashboards.',
      link: '#retail-analytics-demo',
      repo: 'https://github.com/karthikeyan129',
      tech: ['Power BI', 'DAX', 'Excel', 'Data Modeling'],
      isInternalDemo: true,
      highlights: [
        'Analyzed customer purchasing behavior, subscription impact, and product review ratings across segments.',
        'Built interactive Power BI visuals with DAX measures for demographic revenue distribution across age groups.',
        'Structured clean retail data models in Excel & Power BI to surface actionable business insights.',
      ],
    },
  ];

  return (
    <div name="projects" className="w-full bg-dark text-textPrimary py-20">
      <div className="max-w-screen-lg mx-auto p-4">

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-bold font-display border-b-2 border-neon inline-block text-white w-fit"
          >
            Projects
          </motion.h2>

          <a
            href="/resume.pdf"
            download="T_Karthikeyan_Resume.pdf"
            className="btn-outline inline-flex items-center w-fit"
          >
            Download CV
            <FaDownload className="ml-2" size={14} />
          </a>
        </div>

        <p className="py-6 text-textSecondary font-light">
          Check out some of my work
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {projects.map((project) => {
            const { id, src, title, desc, tech, link, repo, isInternalDemo } = project;
            return (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                transition={{ duration: 0.5, delay: Math.min(id * 0.08, 0.3) }}
                className="glass-card border border-white/5 rounded-xl overflow-hidden flex flex-col h-full group hover:shadow-[0_0_25px_rgba(0,255,136,0.12)]"
              >
                <div className="overflow-hidden h-48 w-full">
                  <img
                    src={src}
                    alt={title}
                    className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-neon transition-colors">
                    {title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4">{desc}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {tech.map((t, i) => (
                      <span
                        key={i}
                        className="text-xs px-2 py-1 border border-neon/30 text-neon/80 rounded"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3 mt-auto">
                    {isInternalDemo ? (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="btn-primary flex-1 justify-center"
                      >
                        Demo <FaChartBar size={14} className="ml-2" />
                      </button>
                    ) : (
                      <a href={link} target="_blank" rel="noreferrer" className="btn-primary flex-1 justify-center">
                        Demo <FaExternalLinkAlt size={12} className="ml-2" />
                      </a>
                    )}
                    <a href={repo} target="_blank" rel="noreferrer" className="btn-outline flex-1 justify-center">
                      Code <FaGithub size={14} className="ml-2" />
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {selectedProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedProject.title}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card border border-neon/30 rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <img
                  src={selectedProject.src}
                  alt={selectedProject.title}
                  className="h-56 w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="absolute top-3 right-3 bg-dark/80 hover:bg-dark text-white p-2 rounded-full border border-white/10"
                >
                  <FaTimes size={16} />
                </button>
              </div>

              <div className="p-6">
                <span className="text-xs font-mono text-neon tracking-widest uppercase">
                  Data Analytics Dashboard
                </span>
                <h3 className="text-2xl font-bold text-white mt-1 mb-3">
                  {selectedProject.title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  {selectedProject.desc}
                </p>

                {selectedProject.highlights && (
                  <ul className="space-y-2 mb-5 text-sm text-gray-400 list-disc list-inside">
                    {selectedProject.highlights.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                )}

                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedProject.tech.map((t, i) => (
                    <span
                      key={i}
                      className="text-xs px-2.5 py-1 border border-neon/30 text-neon/90 rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <a
                    href={selectedProject.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary flex-1 justify-center"
                  >
                    View on GitHub <FaGithub size={14} className="ml-2" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="btn-outline flex-1 justify-center"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Projects;