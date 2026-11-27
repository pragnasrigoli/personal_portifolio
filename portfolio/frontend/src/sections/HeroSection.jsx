import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail, Send, Sparkles } from 'lucide-react';
import { useTypewriter } from '../hooks/useTypewriter';

export const HeroSection = ({ portfolio }) => {
  const typedRole = useTypewriter(
    portfolio?.roles || ['First Year CSE Student', 'Programming Enthusiast', 'Web Developer']
  );

  const name = portfolio?.name || 'G.Pragnasri';
  const subtitle = portfolio?.headline || 'First Year CSE Student';
  const summary =
    portfolio?.summary ||
    "I'm a First Year CSE student passionate about technology, programming, and building modern, responsive web experiences.";
  const profileImage = portfolio?.profileImage || '/images/profile-placeholder.svg';
  const github = portfolio?.socialLinks?.github || 'https://github.com/pragnasrigoli';
  const linkedin = portfolio?.socialLinks?.linkedin || 'https://linkedin.com/in/your-username';
  const email = portfolio?.email || 'golipragnasri@gmail.com';

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-grid-pattern pt-24 pb-16"
    >
      {/* Ambient gradient glow orbs */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-indigo-600/15 blur-[130px] dark:bg-indigo-600/20" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-96 w-96 rounded-full bg-cyan-500/15 blur-[130px]" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-medium text-indigo-700 dark:text-indigo-300">
            <Sparkles className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
            <span>Welcome to my portfolio</span>
          </div>

          <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl xl:text-[4rem] xl:leading-[1.1]">
            Hi, I&apos;m{' '}
            <span className="gradient-text block sm:inline">{name}</span>
          </h1>

          <p className="mt-4 font-display text-xl font-semibold text-indigo-600 dark:text-indigo-300 sm:text-2xl">
            {subtitle}
          </p>

          <div className="mt-3 flex h-7 items-center font-mono text-sm text-cyan-700 dark:text-cyan-300 sm:text-base">
            <span className="mr-2 text-indigo-600 dark:text-indigo-400">&gt;</span>
            <span>{typedRole}</span>
            <span className="ml-1 inline-block h-4 w-0.5 animate-pulse bg-cyan-600 dark:bg-cyan-400" />
          </div>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
            {summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition hover:scale-[1.02] hover:brightness-110"
            >
              View My Projects
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/90 px-6 py-3.5 text-sm font-semibold text-slate-800 transition hover:scale-[1.02] hover:border-indigo-500/60 hover:bg-white dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:bg-slate-800/80 dark:hover:text-white"
            >
              <Send className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
              Contact Me
            </button>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Connect:
            </span>
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
              className="rounded-xl border border-slate-200 bg-white/90 p-2.5 text-slate-700 transition hover:border-indigo-500/60 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:text-white"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href={linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
              className="rounded-xl border border-slate-200 bg-white/90 p-2.5 text-slate-700 transition hover:border-indigo-500/60 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:text-white"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href={`mailto:${email}`}
              aria-label="Send Email"
              className="rounded-xl border border-slate-200 bg-white/90 p-2.5 text-slate-700 transition hover:border-indigo-500/60 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:text-white"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.15 }}
          className="flex justify-center lg:col-span-5"
        >
          <div className="relative">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-indigo-500 via-cyan-500 to-purple-500 opacity-35 blur-lg dark:opacity-50" />
            <div className="glass-card relative overflow-hidden rounded-3xl p-3">
              <img
                src={profileImage}
                onError={(e) => {
                  e.currentTarget.src = '/images/profile-placeholder.svg';
                }}
                alt={`${name} profile`}
                className="h-72 w-72 rounded-2xl object-cover object-top sm:h-80 sm:w-80"
              />
              <div className="mt-3 flex items-center justify-between rounded-xl bg-slate-100 px-4 py-2.5 text-xs text-slate-700 dark:bg-slate-950/70 dark:text-slate-300">
                <span className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                  First Year CSE
                </span>
                <span className="font-mono text-indigo-600 dark:text-indigo-300">
                  Tech &amp; Coding
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
