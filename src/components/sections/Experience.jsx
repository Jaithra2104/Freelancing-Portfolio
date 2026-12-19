import { useMemo, useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';
import ChapterRail from '../ui/ChapterRail';
import { experiences } from '../../data/experience';
import { academicEducation, certifications, activeResearch } from '../../data/education';
import {
  FiBriefcase,
  FiBookOpen,
  FiAward,
  FiCheck,
  FiArrowUpRight,
  FiChevronLeft,
  FiChevronRight,
  FiLayers,
  FiCode,
  FiCpu,
} from 'react-icons/fi';

const TRACK_META = {
  education: {
    label: 'Education',
    color: '#059669',
    bg: '#ecfdf5',
    border: '#a7f3d0',
    icon: FiBookOpen,
  },
  systems: {
    label: 'R&D & Systems',
    color: '#4f46e5',
    bg: '#eef2ff',
    border: '#c7d2fe',
    icon: FiCpu,
  },
  mentorship: {
    label: 'Mentorship',
    color: '#0284c7',
    bg: '#f0f9ff',
    border: '#bae6fd',
    icon: FiLayers,
  },
  freelance: {
    label: 'Freelance',
    color: '#2563eb',
    bg: '#eff6ff',
    border: '#bfdbfe',
    icon: FiBriefcase,
  },
  algorithms: {
    label: 'Algorithms',
    color: '#0d9488',
    bg: '#f0fdfa',
    border: '#99f6e4',
    icon: FiCode,
  },
  certification: {
    label: 'Certification',
    color: '#7c3aed',
    bg: '#f5f3ff',
    border: '#ddd6fe',
    icon: FiAward,
  },
};

const Experience = () => {
  // Unified chronological Journey Map combining Education, Freelance, Mentorship & Certifications
  const chapters = useMemo(
    () => [
      {
        id: 'edu',
        start: 0,
        title: academicEducation.degree,
        shortTitle: 'B.Tech CS',
        period: academicEducation.duration,
        track: 'education',
        organization: `${academicEducation.institution} · ${academicEducation.location}`,
        subtitle: academicEducation.field,
        description: academicEducation.description,
        highlights: academicEducation.coursework,
        highlightsLabel: 'Foundational Coursework',
        tags: ['Core CS', 'Algorithms', 'DBMS', 'OOP', 'OS'],
        link: null,
      },
      {
        id: 'exp-2',
        start: 20,
        title: experiences[1].role,
        shortTitle: 'AI & Systems',
        period: experiences[1].duration,
        track: 'systems',
        organization: experiences[1].organization,
        subtitle: experiences[1].type,
        description: experiences[1].description,
        highlights: experiences[1].highlights,
        highlightsLabel: 'Key Deliverables',
        tags: experiences[1].tech,
        link: null,
      },
      {
        id: 'exp-3',
        start: 40,
        title: experiences[2].role,
        shortTitle: 'Mentorship',
        period: experiences[2].duration,
        track: 'mentorship',
        organization: experiences[2].organization,
        subtitle: experiences[2].type,
        description: experiences[2].description,
        highlights: experiences[2].highlights,
        highlightsLabel: 'Impact & Teaching',
        tags: experiences[2].tech,
        link: null,
      },
      {
        id: 'exp-1',
        start: 60,
        title: experiences[0].role,
        shortTitle: 'Freelance',
        period: experiences[0].duration,
        track: 'freelance',
        organization: experiences[0].organization,
        subtitle: experiences[0].type,
        description: experiences[0].description,
        highlights: experiences[0].highlights,
        highlightsLabel: 'Client Delivery Highlights',
        tags: experiences[0].tech,
        link: null,
      },
      {
        id: 'cert-2',
        start: 80,
        title: certifications[1].title,
        shortTitle: 'LeetCode 90+',
        period: certifications[1].date,
        track: 'algorithms',
        organization: certifications[1].issuer,
        subtitle: certifications[1].badge,
        description: certifications[1].description,
        highlights: [
          'Arrays, Two Pointers & Hash Maps mastery',
          'Binary Search, Sliding Window & Tree traversals',
          'Active daily coding habit synced on Activity page',
        ],
        highlightsLabel: 'Problem-Solving Focus',
        tags: certifications[1].tags,
        link: { url: certifications[1].link, label: 'View LeetCode Profile' },
      },
      {
        id: 'cert-1',
        start: 100,
        title: certifications[0].title,
        shortTitle: 'Snowflake AI',
        period: certifications[0].date,
        track: 'certification',
        organization: certifications[0].issuer,
        subtitle: certifications[0].badge,
        description: certifications[0].description,
        highlights: [
          'Hands-on generative AI & agent development labs',
          'Cortex AI workflows & data engineering pipelines',
          'Verified completion credential',
        ],
        highlightsLabel: 'Certification Scope',
        tags: certifications[0].tags,
        link: { url: certifications[0].link, label: 'View Certificate' },
      },
    ],
    []
  );

  const TOTAL = 120;
  const [railValue, setRailValue] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const selectChapter = useCallback(
    (idx) => {
      const clamped = Math.max(0, Math.min(chapters.length - 1, idx));
      setActiveIndex(clamped);
      setRailValue(chapters[clamped].start);
    },
    [chapters]
  );

  const handleRailChange = useCallback(
    (val) => {
      setRailValue(val);
      const nextIdx = chapters.reduce((acc, c, i) => (c.start <= val ? i : acc), 0);
      if (nextIdx !== activeIndex) setActiveIndex(nextIdx);
    },
    [chapters, activeIndex]
  );

  const active = chapters[activeIndex];
  const meta = TRACK_META[active.track] || TRACK_META.freelance;
  const TrackIcon = meta.icon;

  return (
    <section
      id="experience"
      aria-label="Educational and freelancing journey map"
      className="section-padding relative"
    >
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeader
          label="Journey Map"
          title={<>Education & <span className="gradient-text">Freelancing Path</span></>}
          subtitle="Scrub or click any chapter on the rail below to explore my complete academic, freelancing, and certification timeline."
        />

        {/* Interactive ChapterRail Journey Scrubber */}
        <div className="mb-5 pt-4">
          <ChapterRail
            chapters={chapters}
            duration={TOTAL}
            value={railValue}
            onChange={handleRailChange}
            onChapterChange={(idx) => setActiveIndex(idx)}
            formatLabel={(chapter) => chapter.period || ''}
            accentColor={meta.color}
            surfaceColor="#ffffff"
            inkColor="#0f172a"
            height={9}
            gap={6}
            thumbSize={18}
            previewWidth={220}
            maxWidth="100%"
            showPreview
            showTime
            snap
            step={1}
            ariaLabel="Educational and freelancing journey timeline"
          />
        </div>

        {/* Clickable chapter selector pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-7">
          {chapters.map((chapter, idx) => {
            const cMeta = TRACK_META[chapter.track] || TRACK_META.freelance;
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => selectChapter(idx)}
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 border ${
                  isCurrent
                    ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                    : 'bg-white/90 text-slate-600 border-slate-200/90 hover:border-blue-300 hover:text-slate-900'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ background: isCurrent ? '#ffffff' : cMeta.color }}
                />
                <span>{chapter.shortTitle}</span>
                <span className={`font-mono text-[10px] ${isCurrent ? 'text-slate-300' : 'text-slate-400'}`}>
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Journey Chapter Detail Card */}
        <AnimatePresence mode="wait">
          <motion.article
            key={active.id}
            initial={{ opacity: 0, y: 14, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.99 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-card relative overflow-hidden"
          >
            {/* Subtle category-tinted top bar */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1.5"
              style={{ background: `linear-gradient(90deg, ${meta.color}, ${meta.color}55)` }}
            />

            {/* Header Row */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-5">
              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                  style={{ background: meta.bg, border: `1px solid ${meta.border}`, color: meta.color }}
                >
                  <TrackIcon size={22} />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span
                      className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider"
                      style={{ background: meta.bg, color: meta.color, border: `1px solid ${meta.border}` }}
                    >
                      {meta.label}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-slate-100 text-slate-700 border border-slate-200/80">
                      {active.period}
                    </span>
                    <span className="font-mono text-[10px] text-slate-400">
                      Chapter {String(activeIndex + 1).padStart(2, '0')} of {String(chapters.length).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-slate-900 text-xl sm:text-2xl leading-snug">
                    {active.title}
                  </h3>
                  <p className="text-slate-500 text-xs sm:text-sm font-medium mt-0.5">
                    {active.organization} · <span style={{ color: meta.color }} className="font-semibold">{active.subtitle}</span>
                  </p>
                </div>
              </div>

              {/* Prev / Next Controls */}
              <div className="flex items-center gap-2 self-end sm:self-start flex-shrink-0">
                <button
                  type="button"
                  onClick={() => selectChapter(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label="Previous chapter"
                  className="w-9 h-9 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-700 hover:text-accent hover:border-blue-300 disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
                >
                  <FiChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => selectChapter(activeIndex + 1)}
                  disabled={activeIndex === chapters.length - 1}
                  aria-label="Next chapter"
                  className="w-9 h-9 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-700 hover:text-accent hover:border-blue-300 disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
                >
                  <FiChevronRight size={16} />
                </button>
              </div>
            </div>

            {/* Narrative */}
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
              {active.description}
            </p>

            {/* Highlights / Coursework */}
            <div className="mb-6">
              <p className="font-mono text-[10px] uppercase tracking-wider font-bold text-slate-400 mb-3">
                {active.highlightsLabel}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {active.highlights.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 bg-slate-50/90 rounded-xl p-3 border border-slate-200/70"
                  >
                    <div
                      className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ background: meta.bg, border: `1px solid ${meta.border}` }}
                    >
                      <FiCheck size={10} style={{ color: meta.color }} />
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer: Tags + Optional Credential Link */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t border-slate-100">
              <div className="flex flex-wrap gap-1.5">
                {active.tags.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-full text-[11px] font-mono font-medium text-slate-700 bg-slate-100/90 border border-slate-200/80"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {active.link && (
                <a
                  href={active.link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-xs py-2 px-4 self-start sm:self-auto whitespace-nowrap"
                >
                  <span>{active.link.label}</span>
                  <FiArrowUpRight size={13} />
                </a>
              )}
            </div>
          </motion.article>
        </AnimatePresence>

        {/* Compact Active Technical Interests Strip */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-3">
          {activeResearch.map((item, i) => (
            <div
              key={i}
              className="bg-white/75 backdrop-blur-sm rounded-2xl p-4 border border-slate-200/80 text-xs"
            >
              <span className="font-display font-bold text-slate-900 block mb-1">
                {item.title}
              </span>
              <span className="text-slate-600 leading-relaxed">{item.description}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
