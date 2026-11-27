import { motion } from 'framer-motion';
import { Award, BadgeCheck, Briefcase, ExternalLink } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';

export const ExperienceSection = ({ experience = [], certifications = [] }) => {
  return (
    <section id="experience" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Credentials"
          title="Achievements & Certifications"
          subtitle="Internships, hackathons, workshops, achievements, and verified certifications."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Experience Column */}
          <div className="space-y-5 lg:col-span-7">
            <div className="flex items-center gap-2.5 text-sm font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
              <Briefcase className="h-4 w-4" />
              <span>Experience, Workshops & Achievements</span>
            </div>

            {experience.map((item, idx) => (
              <motion.div
                key={`${item.title}-${idx}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="glass-card glass-card-hover rounded-3xl p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-indigo-500/30 bg-indigo-500/15 px-3 py-1 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                    {item.type || 'Work'}
                  </span>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {item.period}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-cyan-700 dark:text-cyan-300">
                  {item.organization}
                </p>
                {item.description && (
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>
                )}
              </motion.div>
            ))}
          </div>

          {/* Certifications Column */}
          <div className="space-y-5 lg:col-span-5">
            <div className="flex items-center gap-2.5 text-sm font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
              <Award className="h-4 w-4" />
              <span>Certifications</span>
            </div>

            {certifications.map((cert, idx) => (
              <motion.div
                key={`${cert.title}-${idx}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="glass-card glass-card-hover rounded-3xl p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-700 ring-1 ring-cyan-500/30 dark:text-cyan-300">
                      <BadgeCheck className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                        {cert.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                        {cert.issuer} &middot; <span className="font-mono text-xs">{cert.year}</span>
                      </p>
                      {cert.description && (
                        <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          {cert.description}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 transition hover:text-cyan-600 dark:text-indigo-300 dark:hover:text-cyan-300"
                  >
                    View Credential
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
