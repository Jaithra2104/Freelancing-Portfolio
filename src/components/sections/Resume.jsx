import { useState, useEffect } from 'react';
import {
  FiDownload,
  FiEye,
  FiFileText,
  FiX,
  FiCheckCircle,
  FiExternalLink,
} from 'react-icons/fi';
import SectionHeader from '../ui/SectionHeader';

const RESUME_PATH = '/resume.pdf';
const DOWNLOAD_FILENAME = 'Jaithra_Addepalli_Resume.pdf';

const HIGHLIGHTS = [
  {
    label: 'Education',
    value: 'B.Tech CSE (AI & ML) · AVN Institute (2024–2027) · CGPA 8.3/10',
  },
  {
    label: 'Experience',
    value: 'AI & ML Intern (Edunet / IBM SkillsBuild) · AI & Green Tech Intern (Shell / AICTE)',
  },
  {
    label: 'Core Stack',
    value: 'Python, Flask, FastAPI, React, MySQL, PostgreSQL, Scikit-learn, Generative AI',
  },
];

export default function Resume() {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [pdfStatus, setPdfStatus] = useState('checking'); // 'checking' | 'available' | 'missing'

  useEffect(() => {
    if (!isPreviewOpen) return;
    let cancelled = false;
    setPdfStatus('checking');

    fetch(RESUME_PATH, { method: 'HEAD' })
      .then((resp) => {
        if (cancelled) return;
        const ct = resp.headers.get('content-type') || '';
        setPdfStatus(resp.ok && ct.includes('pdf') ? 'available' : 'missing');
      })
      .catch(() => {
        if (!cancelled) setPdfStatus('missing');
      });

    return () => {
      cancelled = true;
    };
  }, [isPreviewOpen]);

  return (
    <section
      id="resume"
      aria-label="Resume"
      className="py-20 sm:py-24 px-5 sm:px-8 max-w-5xl mx-auto"
    >
      <SectionHeader
        label="Curriculum Vitae"
        title={
          <>
            My <span className="gradient-text">Resume</span>
          </>
        }
        subtitle="Explore my technical skills, academic background, internships, and software development projects."
      />

      <div className="rounded-3xl bg-white border border-slate-200/90 shadow-card overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Column: Executive Summary & Primary Actions */}
        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-7">
          <div className="space-y-5">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200/80 flex items-center justify-center text-accent shrink-0">
                <FiFileText className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-mono font-semibold text-emerald-700 uppercase tracking-wider mb-1.5">
                  Recruiter-Ready PDF
                </span>
                <h3 className="font-display font-bold text-slate-900 text-xl sm:text-2xl leading-tight">
                  Jaithra Srivaatsava Addepalli
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Python Developer · AI/ML · Generative AI · NLP
                </p>
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-slate-100">
              {HIGHLIGHTS.map((item) => (
                <div key={item.label} className="flex items-start gap-2.5 text-xs sm:text-sm">
                  <FiCheckCircle
                    className="w-4 h-4 text-accent shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="font-semibold text-slate-900">{item.label}: </span>
                    <span className="text-slate-600">{item.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => setIsPreviewOpen(true)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 border border-slate-200 text-slate-900 text-xs sm:text-sm font-semibold px-5 py-3 transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <FiEye className="w-4 h-4" aria-hidden="true" />
              <span>Preview Resume</span>
            </button>

            <a
              href={RESUME_PATH}
              download={DOWNLOAD_FILENAME}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent hover:bg-accent-hover text-white text-xs sm:text-sm font-semibold px-5 py-3 transition-colors shadow-sm whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              <FiDownload className="w-4 h-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>
        </div>

        {/* Right Column: Clean Interactive Document Snapshot Card */}
        <div className="lg:col-span-5 bg-slate-50/90 border-t lg:border-t-0 lg:border-l border-slate-200/80 p-6 sm:p-8 flex items-center justify-center">
          <button
            type="button"
            onClick={() => setIsPreviewOpen(true)}
            aria-label="Open resume PDF preview"
            className="group w-full max-w-[290px] rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-card-hover hover:border-accent/40 transition-all duration-200 p-5 text-left space-y-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <div>
                <div className="font-display font-bold text-slate-900 text-xs">
                  JAITHRA SRIVAATSAVA ADDEPALLI
                </div>
                <div className="text-[10px] text-slate-500 font-mono">
                  Python Developer | AI/ML | Generative AI
                </div>
              </div>
              <FiExternalLink
                className="w-3.5 h-3.5 text-slate-400 group-hover:text-accent transition-colors"
                aria-hidden="true"
              />
            </div>

            <div className="space-y-2 text-[10px] text-slate-600">
              <div>
                <div className="font-mono font-semibold text-[9px] uppercase tracking-wider text-accent">
                  Education
                </div>
                <div className="text-slate-800 font-medium">
                  B.Tech CSE (AI &amp; ML) — CGPA 8.3
                </div>
              </div>

              <div>
                <div className="font-mono font-semibold text-[9px] uppercase tracking-wider text-accent">
                  Technical Skills
                </div>
                <div>Python · SQL · Flask · FastAPI · React · ML</div>
              </div>

              <div>
                <div className="font-mono font-semibold text-[9px] uppercase tracking-wider text-accent">
                  Projects &amp; Experience
                </div>
                <div>Friday AI · College Predictor · Salary Prediction</div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 text-[10px] font-medium text-accent flex items-center justify-between">
              <span>Click to open PDF viewer</span>
              <span>PDF</span>
            </div>
          </button>
        </div>
      </div>

      {/* Responsive PDF Preview Modal */}
      {isPreviewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Resume PDF Preview"
          className="fixed inset-0 z-[220] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setIsPreviewOpen(false)}
        >
          <div
            className="w-full max-w-4xl h-[84dvh] rounded-2xl bg-white border border-slate-200 shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 bg-slate-50">
              <span className="font-display font-semibold text-sm text-slate-900 truncate">
                {DOWNLOAD_FILENAME}
              </span>
              <div className="flex items-center gap-2 shrink-0">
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
                  className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-white transition-colors"
                >
                  <FiX className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-slate-100 flex items-center justify-center">
              {pdfStatus === 'checking' ? (
                <p className="text-xs font-mono text-slate-500">Checking resume PDF...</p>
              ) : pdfStatus === 'available' ? (
                <iframe
                  src={RESUME_PATH}
                  title="Jaithra Addepalli Resume"
                  className="w-full h-full border-0"
                />
              ) : (
                <div className="max-w-md text-center p-6 space-y-3">
                  <FiFileText className="w-10 h-10 text-slate-400 mx-auto" aria-hidden="true" />
                  <h4 className="font-display font-bold text-slate-900 text-base">
                    Resume PDF Not Uploaded Yet
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Place your PDF file at <code className="font-mono bg-slate-200 px-1.5 py-0.5 rounded">public/resume.pdf</code> to enable live preview and downloading.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
