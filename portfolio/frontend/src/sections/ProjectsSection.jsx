import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Eye, FolderGit2, Github, Search } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectModal } from '../components/ProjectModal';

export const ProjectsSection = ({ projects = [] }) => {
  const [selectedTech, setSelectedTech] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProject, setActiveProject] = useState(null);

  const technologies = useMemo(() => {
    const techSet = new Set();
    projects.forEach((p) => {
      p.technologies?.forEach((t) => techSet.add(t));
    });
    return ['All', ...Array.from(techSet)];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesTech =
        selectedTech === 'All' ||
        project.technologies?.some((t) => t.toLowerCase() === selectedTech.toLowerCase());

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        project.title?.toLowerCase().includes(q) ||
        project.description?.toLowerCase().includes(q) ||
        project.category?.toLowerCase().includes(q) ||
        project.technologies?.some((t) => t.toLowerCase().includes(q));

      return matchesTech && matchesSearch;
    });
  }, [projects, selectedTech, searchQuery]);

  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Work"
          title="My Projects"
          subtitle="Selected React and web engineering projects. Filter by technology or search by keyword."
        />

        {/* Search and Technology Filters */}
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects or technologies..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900/80 dark:text-white dark:placeholder-slate-500"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {technologies.map((tech) => (
              <button
                key={tech}
                type="button"
                onClick={() => setSelectedTech(tech)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  selectedTech === tech
                    ? 'bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-md shadow-indigo-500/20'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-indigo-500/40 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {tech}
              </button>
            ))}
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="glass-card rounded-3xl p-12 text-center">
            <FolderGit2 className="mx-auto h-10 w-10 text-slate-400 dark:text-slate-500" />
            <h3 className="mt-4 font-display text-lg font-semibold text-slate-900 dark:text-white">
              No matching projects found
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Try clearing your search query or selecting a different technology filter.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project._id || project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="glass-card glass-card-hover flex flex-col overflow-hidden rounded-3xl"
              >
                <div className="relative overflow-hidden border-b border-slate-200 bg-slate-900 dark:border-slate-800/80 dark:bg-slate-950">
                  <img
                    src={project.image || '/images/project-1.svg'}
                    onError={(e) => {
                      e.currentTarget.src = '/images/project-1.svg';
                    }}
                    alt={project.title}
                    className="h-48 w-full object-cover transition duration-500 hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full border border-slate-700/80 bg-slate-950/85 px-3 py-1 text-xs font-medium text-indigo-300 backdrop-blur-sm">
                    {project.category || 'Full Stack'}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies?.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-[11px] text-cyan-700 dark:border-slate-800 dark:bg-slate-900/90 dark:text-cyan-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 mt-auto flex items-center justify-between gap-2 border-t border-slate-200 pt-5 dark:border-slate-800/80">
                    <div className="flex items-center gap-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} GitHub`}
                          className="rounded-lg border border-slate-200 bg-slate-50 p-2 text-slate-700 transition hover:border-indigo-500/50 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:text-white"
                        >
                          <Github className="h-4 w-4" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} Live Demo`}
                          className="rounded-lg border border-slate-200 bg-slate-50 p-2 text-slate-700 transition hover:border-indigo-500/50 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:text-white"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-500/15 px-3.5 py-2 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-500/30 transition hover:bg-indigo-600 hover:text-white dark:text-indigo-300"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      View Details
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
};
