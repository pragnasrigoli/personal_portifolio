import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Github, Layers, X } from 'lucide-react';

export const ProjectModal = ({ project, onClose }) => {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-5 right-5 rounded-xl border border-slate-200 bg-white p-2 text-slate-700 transition hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 dark:border-slate-800 dark:bg-slate-950">
              <img
                src={project.image || '/images/project-1.svg'}
                onError={(e) => {
                  e.currentTarget.src = '/images/project-1.svg';
                }}
                alt={project.title}
                className="h-56 w-full object-cover sm:h-64"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/15 px-3 py-1 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                <Layers className="h-3.5 w-3.5" />
                {project.category || 'Full Stack'}
              </span>
              {project.featured && (
                <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-700 dark:text-cyan-300">
                  Featured
                </span>
              )}
            </div>

            <h3 className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white">
              {project.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {project.longDescription || project.description}
            </p>

            <div className="mt-6">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Technologies Used
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {project.technologies?.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-200 bg-slate-100 px-3 py-1 font-mono text-xs text-cyan-700 dark:border-slate-700/80 dark:bg-slate-900/90 dark:text-cyan-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-indigo-500/60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:text-white"
                >
                  <Github className="h-4 w-4" />
                  GitHub Repository
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
                >
                  <ExternalLink className="h-4 w-4" />
                  Live Demo
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
