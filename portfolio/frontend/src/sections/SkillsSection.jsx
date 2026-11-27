import { motion } from 'framer-motion';
import {
  Atom,
  Braces,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Github,
  Globe,
  HardDrive,
  Layers,
  Palette,
  Send,
  Server,
  Terminal,
  Wrench,
} from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';

const CATEGORY_ICONS = {
  Frontend: Layers,
  Backend: Server,
  Database: Database,
  'Programming Languages': Code2,
  Tools: Wrench,
};

const SKILL_ICON_MAP = {
  html: { icon: FileCode2, accent: 'text-orange-500 dark:text-orange-400 bg-orange-500/10' },
  css: { icon: Palette, accent: 'text-sky-500 dark:text-sky-400 bg-sky-500/10' },
  javascript: { icon: Braces, accent: 'text-amber-500 dark:text-amber-400 bg-amber-500/10' },
  'react.js': { icon: Atom, accent: 'text-cyan-500 dark:text-cyan-400 bg-cyan-500/10' },
  'tailwind css': { icon: Layers, accent: 'text-teal-500 dark:text-teal-400 bg-teal-500/10' },
  'node.js': { icon: Server, accent: 'text-emerald-500 dark:text-emerald-400 bg-emerald-500/10' },
  'express.js': { icon: Terminal, accent: 'text-slate-600 dark:text-slate-300 bg-slate-500/10' },
  'rest apis': { icon: Globe, accent: 'text-indigo-500 dark:text-indigo-400 bg-indigo-500/10' },
  mongodb: { icon: Database, accent: 'text-green-500 dark:text-green-400 bg-green-500/10' },
  mysql: { icon: HardDrive, accent: 'text-blue-500 dark:text-blue-400 bg-blue-500/10' },
  postgresql: { icon: Database, accent: 'text-indigo-500 dark:text-indigo-400 bg-indigo-500/10' },
  python: { icon: Terminal, accent: 'text-yellow-500 dark:text-yellow-400 bg-yellow-500/10' },
  java: { icon: Cpu, accent: 'text-rose-500 dark:text-rose-400 bg-rose-500/10' },
  c: { icon: Code2, accent: 'text-blue-500 dark:text-blue-400 bg-blue-500/10' },
  'c++': { icon: Code2, accent: 'text-violet-500 dark:text-violet-400 bg-violet-500/10' },
  git: { icon: GitBranch, accent: 'text-orange-500 dark:text-orange-400 bg-orange-500/10' },
  github: { icon: Github, accent: 'text-slate-700 dark:text-slate-200 bg-slate-500/10' },
  'vs code': { icon: FileCode2, accent: 'text-sky-500 dark:text-sky-400 bg-sky-500/10' },
  postman: { icon: Send, accent: 'text-orange-500 dark:text-orange-400 bg-orange-500/10' },
};

const getSkillBadge = (skillName) => {
  const key = String(skillName || '').trim().toLowerCase();
  return (
    SKILL_ICON_MAP[key] || {
      icon: Code2,
      accent: 'text-indigo-500 dark:text-indigo-400 bg-indigo-500/10',
    }
  );
};

export const SkillsSection = ({ skills = [] }) => {
  return (
    <section id="skills" className="relative bg-slate-100/70 py-24 dark:bg-[#090F1D]/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools & Technologies"
          subtitle="Core technologies organized across frontend development, programming languages, and developer tools."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {skills.map((group, groupIdx) => {
            const CategoryIcon = CATEGORY_ICONS[group.category] || Code2;
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: groupIdx * 0.07 }}
                className="glass-card glass-card-hover rounded-3xl p-6"
              >
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 text-indigo-600 ring-1 ring-indigo-500/30 dark:text-indigo-300">
                    <CategoryIcon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {group.category}
                  </h3>
                </div>

                <div className="space-y-4">
                  {group.items?.map((skill) => {
                    const { icon: SkillIcon, accent } = getSkillBadge(skill.name);
                    return (
                      <div key={skill.name}>
                        <div className="mb-1.5 flex items-center justify-between text-sm">
                          <span className="flex items-center gap-2 font-medium text-slate-800 dark:text-slate-200">
                            <span
                              className={`flex h-6 w-6 items-center justify-center rounded-md ${accent}`}
                            >
                              <SkillIcon className="h-3.5 w-3.5" />
                            </span>
                            {skill.name}
                          </span>
                          <span className="font-mono text-xs text-cyan-700 dark:text-cyan-300">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800/90">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{
                              width: `${Math.min(100, Math.max(0, skill.level))}%`,
                            }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: 'easeOut' }}
                            className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-purple-500"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
