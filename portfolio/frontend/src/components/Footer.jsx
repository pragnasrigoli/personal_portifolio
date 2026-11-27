import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';

const QUICK_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];

export const Footer = ({ portfolio }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const name = portfolio?.name || '[YOUR NAME]';
  const email = portfolio?.email || '[YOUR EMAIL]';
  const github = portfolio?.socialLinks?.github || 'https://github.com/pragnasrigoli';
  const linkedin = portfolio?.socialLinks?.linkedin || 'https://linkedin.com/in/your-username';

  return (
    <footer className="border-t border-slate-200 bg-slate-100/80 py-12 dark:border-slate-800/80 dark:bg-[#050811]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="text-center md:text-left">
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">{name}</h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Built with React, Vite, Tailwind CSS &amp; Framer Motion.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {QUICK_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-slate-600 transition hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-xl border border-slate-200 bg-white p-2.5 text-slate-700 transition hover:border-indigo-500/60 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-xl border border-slate-200 bg-white p-2.5 text-slate-700 transition hover:border-indigo-500/60 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={email.includes('@') ? `mailto:${email}` : '#contact'}
              aria-label="Email"
              className="rounded-xl border border-slate-200 bg-white p-2.5 text-slate-700 transition hover:border-indigo-500/60 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-2 inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 px-3.5 py-2.5 text-xs font-semibold text-white shadow-md shadow-indigo-500/20 transition hover:brightness-110"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Top
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-6 text-center text-xs text-slate-500 dark:border-slate-800/70">
          &copy; {new Date().getFullYear()} {name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
