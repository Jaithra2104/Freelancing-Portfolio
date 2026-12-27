import { useState } from 'react';
import { FiDownload, FiEye, FiFileText, FiX } from 'react-icons/fi';
import SectionHeader from '../ui/SectionHeader';

const RESUME_PATH = '/resume.pdf';
const DOWNLOAD_FILENAME = 'Jaithra_Addepalli_Resume.pdf';

export default function Resume() {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  return (
    <section
      id="resume"
      aria-label="Resume"
      className="py-20 sm:py-24 px-5 sm:px-8 max-w-4xl mx-auto"
    >
      <SectionHeader
        badge="Curriculum Vitae"
        title="My Resume"
        subtitle="Explore my technical skills, academic background, internships, and software development projects."
      />

      <div className="rounded-2xl bg-white border border-surface-border shadow-card p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0">
            <FiFileText className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-display font-bold text-slate-900 text-lg">
              Jaithra Addepalli — Resume
            </h3>
            <p className="text-xs sm:text-sm text-text-secondary mt-1 max-w-md leading-relaxed">
              Python &amp; Full Stack Developer · B.Tech CSE (AI &amp; ML)
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => setIsPreviewOpen(true)}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-xl bg-bg-secondary hover:bg-white border border-surface-border hover:border-accent/40 text-text-primary text-xs sm:text-sm font-medium px-4 py-2.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <FiEye className="w-4 h-4" aria-hidden="true" />
            Preview Resume
          </button>

          <a
            href={RESUME_PATH}
            download={DOWNLOAD_FILENAME}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-xl bg-accent hover:bg-accent-hover text-white text-xs sm:text-sm font-medium px-4 py-2.5 transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            <FiDownload className="w-4 h-4" aria-hidden="true" />
            Download Resume
          </a>
        </div>
      </div>

      {/* Responsive PDF Preview Modal */}
      {isPreviewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Resume PDF Preview"
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="w-full max-w-4xl h-[82dvh] rounded-2xl bg-white border border-surface-border shadow-capsule flex flex-col overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-surface-border bg-bg-secondary/60">
              <span className="font-display font-semibold text-sm text-text-primary">
                {DOWNLOAD_FILENAME}
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={RESUME_PATH}
                  download={DOWNLOAD_FILENAME}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-accent hover:bg-accent-hover text-white text-xs font-medium px-3 py-1.5 transition-colors"
                >
                  <FiDownload className="w-3.5 h-3.5" aria-hidden="true" />
                  Download
                </a>
                <button
                  type="button"
                  onClick={() => setIsPreviewOpen(false)}
                  aria-label="Close resume preview"
                  className="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-white transition-colors"
                >
                  <FiX className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-slate-100">
              <iframe
                src={RESUME_PATH}
                title="Jaithra Addepalli Resume"
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
