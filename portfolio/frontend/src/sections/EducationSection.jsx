import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';

export const EducationSection = ({ education = [] }) => {
  return (
    <section id="education" className="relative bg-slate-100/70 py-24 dark:bg-[#090F1D]/60">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Academic Background"
          title="Education Timeline"
          subtitle="Academic degrees, coursework, and milestones."
        />

        <div className="relative space-y-8 before:absolute before:top-2 before:bottom-2 before:left-5 before:w-0.5 before:bg-gradient-to-b before:from-indigo-500 before:via-cyan-500 before:to-transparent md:before:left-1/2 md:before:-translate-x-px">
          {education.map((item, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.div
                key={`${item.degree}-${idx}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`relative flex items-start gap-6 md:justify-between ${
                  isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline node */}
                <div className="z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-indigo-400/50 bg-white text-indigo-600 shadow-lg shadow-indigo-500/15 dark:bg-[#0B1120] dark:text-indigo-300 md:absolute md:left-1/2 md:-translate-x-1/2">
                  <GraduationCap className="h-5 w-5" />
                </div>

                <div className="glass-card glass-card-hover w-full rounded-3xl p-6 md:w-[calc(50%-2.5rem)]">
                  <span className="inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-xs font-semibold text-cyan-700 dark:text-cyan-300">
                    {item.year}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {item.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-indigo-600 dark:text-indigo-300">
                    {item.institution}
                  </p>
                  {item.description && (
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.description}
                    </p>
                  )}
                  {item.achievements?.length > 0 && (
                    <ul className="mt-4 space-y-1.5 border-t border-slate-200 pt-3 dark:border-slate-800">
                      {item.achievements.map((ach, achIdx) => (
                        <li
                          key={achIdx}
                          className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300"
                        >
                          <Award className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-600 dark:text-cyan-400" />
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
