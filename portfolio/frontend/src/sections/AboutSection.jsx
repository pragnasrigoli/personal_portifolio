import { motion } from 'framer-motion';
import { Briefcase, Code, MapPin, Sparkles } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';

export const AboutSection = ({ portfolio }) => {
  const highlights = portfolio?.highlights?.length
    ? portfolio.highlights
    : [
        { label: 'Focus', value: 'Full Stack Web' },
        { label: 'Stack', value: 'MERN / SQL' },
        { label: 'Status', value: 'Available' },
        { label: 'Projects', value: '3+ Featured' },
      ];

  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Crafting Reliable Software End-to-End"
          subtitle="Combining clean frontend design, resilient backend architecture, and practical database modeling."
        />

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <div className="glass-card overflow-hidden rounded-3xl p-4">
              <img
                src={portfolio?.profileImage || '/images/profile-placeholder.svg'}
                onError={(e) => {
                  e.currentTarget.src = '/images/profile-placeholder.svg';
                }}
                alt="About profile"
                className="aspect-square w-full rounded-2xl object-cover object-top"
              />
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-slate-200 bg-slate-100/80 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                    Location
                  </div>
                  <p className="mt-1 truncate text-sm font-semibold text-slate-900 dark:text-white">
                    {portfolio?.location || '[YOUR LOCATION]'}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-100/80 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <Briefcase className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                    Availability
                  </div>
                  <p className="mt-1 truncate text-sm font-semibold text-slate-900 dark:text-white">
                    {portfolio?.availability || 'Open to Roles'}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="glass-card rounded-3xl p-6 sm:p-8">
              <div className="flex items-center gap-2 text-sm font-semibold text-indigo-600 dark:text-indigo-300">
                <Code className="h-4 w-4" />
                <span>Technical Background & Career Goals</span>
              </div>
              <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                {portfolio?.about || '[YOUR INTRODUCTION]'}
              </p>
              {portfolio?.summary && (
                <div className="mt-5 rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-4 text-sm text-slate-700 dark:text-slate-300">
                  <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
                    <Sparkles className="h-3.5 w-3.5" />
                    Personal Summary
                  </div>
                  {portfolio.summary}
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {highlights.map((item, idx) => (
                <motion.div
                  key={`${item.label}-${idx}`}
                  whileHover={{ y: -3 }}
                  className="glass-card rounded-2xl p-4 text-center"
                >
                  <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {item.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
