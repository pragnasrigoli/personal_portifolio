import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Eye, FileText } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { ResumeModal } from '../components/ResumeModal';

export const ResumeSection = ({ portfolio }) => {
  const [previewOpen, setPreviewOpen] = useState(false);
  const resumeUrl = portfolio?.resumeUrl || '/resume.pdf';

  return (
    <section id="resume" className="relative bg-slate-100/70 py-24 dark:bg-[#090F1D]/60">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Curriculum Vitae"
          title="Resume & Qualifications"
          subtitle="Preview my resume directly in the browser or download a PDF copy."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="glass-card relative overflow-hidden rounded-3xl p-8 sm:p-10"
        >
          <div className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-indigo-600/15 blur-3xl dark:bg-indigo-600/20" />

          <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 text-cyan-600 ring-1 ring-indigo-500/30 dark:text-cyan-300">
                <FileText className="h-7 w-7" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {portfolio?.name || '[YOUR NAME]'} — Resume.pdf
                </h3>
                <p className="mt-1.5 max-w-xl text-sm text-slate-600 dark:text-slate-400">
                  Comprehensive summary of my technical skills, projects, education, experience,
                  achievements, and certifications.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setPreviewOpen(true)}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-cyan-500/60 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:text-white"
              >
                <Eye className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                Preview Resume
              </button>

              <a
                href={resumeUrl}
                download="G_Pragnasri_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:brightness-110"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      <ResumeModal
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        resumeUrl={resumeUrl}
        ownerName={portfolio?.name}
      />
    </section>
  );
};
