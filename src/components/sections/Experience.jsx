import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';
import { experiences } from '../../data/experience';
import { academicEducation, certifications, activeResearch } from '../../data/education';
import {
  FiBriefcase,
  FiBookOpen,
  FiAward,
  FiCheck,
  FiArrowUpRight,
  FiLayers,
} from 'react-icons/fi';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

const Experience = () => {
  return (
    <section
      id="experience"
      aria-label="Professional experience and academic background"
      className="section-padding relative"
    >
      <div className="container-custom">
        <SectionHeader
          label="Journey"
          title={<>Experience & <span className="text-accent">Background</span></>}
          subtitle="A structured look at my practical development history, freelance client deliveries, academic education, and verified achievements."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
        >
          {/* ================= LEFT COLUMN: Work Experience (7 cols) ================= */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2.5 pb-2 border-b border-stone-200/80">
              <div className="w-8 h-8 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                <FiBriefcase size={15} />
              </div>
              <h3 className="font-display font-bold text-stone-900 text-lg">
                Work & Freelance Experience
              </h3>
            </div>

            <div className="space-y-5">
              {experiences.map((exp) => (
                <motion.div
                  key={exp.id}
                  variants={itemVariants}
                  className="bg-[#f7f5ee] rounded-2xl p-5 sm:p-6 border border-stone-200/90 shadow-xs hover:border-stone-300 transition-colors"
                >
                  {/* Card Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div>
                      <h4 className="font-display font-bold text-stone-900 text-base leading-snug">
                        {exp.role}
                      </h4>
                      <p className="text-stone-500 text-xs font-medium mt-0.5">
                        {exp.organization} · <span className="text-accent font-semibold">{exp.type}</span>
                      </p>
                    </div>
                    <span className="self-start sm:self-center px-3 py-1 rounded-full text-xs font-mono font-medium text-stone-700 bg-white border border-stone-200/80 shadow-2xs whitespace-nowrap">
                      {exp.duration}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-stone-600 text-sm leading-relaxed mb-4">
                    {exp.description}
                  </p>

                  {/* Highlights Bullet Points */}
                  <div className="space-y-2 mb-4">
                    {exp.highlights.map((item, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-stone-700 leading-relaxed">
                        <div className="w-4 h-4 rounded-full bg-white border border-stone-200/90 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <FiCheck size={10} className="text-accent" />
                        </div>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-3.5 border-t border-stone-200/70">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-0.5 rounded-md text-[11px] font-mono font-medium text-stone-700 bg-white border border-stone-200/70 shadow-2xs"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ================= RIGHT COLUMN: Education & Certifications (5 cols) ================= */}
          <div className="lg:col-span-5 space-y-6">
            {/* Education Header */}
            <div className="flex items-center gap-2.5 pb-2 border-b border-stone-200/80">
              <div className="w-8 h-8 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                <FiBookOpen size={15} />
              </div>
              <h3 className="font-display font-bold text-stone-900 text-lg">
                Academic Education
              </h3>
            </div>

            {/* Academic Education Card */}
            <motion.div
              variants={itemVariants}
              className="bg-[#f7f5ee] rounded-2xl p-5 sm:p-6 border border-stone-200/90 shadow-xs"
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <h4 className="font-display font-bold text-stone-900 text-base leading-snug">
                    {academicEducation.degree}
                  </h4>
                  <p className="text-accent text-xs font-mono font-semibold mt-0.5">
                    {academicEducation.field}
                  </p>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-medium text-stone-700 bg-white border border-stone-200/80 shadow-2xs whitespace-nowrap">
                  {academicEducation.duration}
                </span>
              </div>

              <p className="text-stone-500 text-xs mb-3 font-medium">
                {academicEducation.institution} · {academicEducation.location}
              </p>

              <p className="text-stone-600 text-xs sm:text-sm leading-relaxed mb-4">
                {academicEducation.description}
              </p>

              <div>
                <p className="text-stone-400 font-mono text-[10px] uppercase tracking-wider font-semibold mb-2">
                  Foundational Coursework
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {academicEducation.coursework.map((course) => (
                    <span
                      key={course}
                      className="px-2 py-0.5 rounded text-[11px] font-sans font-medium text-stone-700 bg-white border border-stone-200/70"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Verified Certifications */}
            <div className="pt-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
                  <FiAward size={14} />
                </div>
                <h4 className="font-display font-bold text-stone-900 text-base">
                  Verified Certifications & Milestones
                </h4>
              </div>

              <div className="space-y-3">
                {certifications.map((cert) => (
                  <motion.div
                    key={cert.id}
                    variants={itemVariants}
                    className="bg-white rounded-xl p-4 border border-stone-200/80 shadow-xs hover:border-accent/40 transition-colors group"
                  >
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start justify-between gap-3 group"
                    >
                      <div>
                        <h5 className="font-display font-bold text-stone-900 text-xs sm:text-sm group-hover:text-accent transition-colors leading-snug">
                          {cert.title}
                        </h5>
                        <p className="text-stone-500 text-[11px] mt-0.5">
                          {cert.issuer} · <span className="text-emerald-700 font-medium">{cert.badge}</span>
                        </p>
                      </div>
                      <div className="w-6 h-6 rounded-full bg-stone-50 border border-stone-200/80 flex items-center justify-center text-stone-400 group-hover:text-accent group-hover:bg-accent/5 transition-colors flex-shrink-0 mt-0.5">
                        <FiArrowUpRight size={13} />
                      </div>
                    </a>

                    <p className="text-stone-600 text-xs mt-2 leading-relaxed">
                      {cert.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Active Research & Interests Callout */}
            <motion.div
              variants={itemVariants}
              className="bg-stone-100/70 rounded-2xl p-4 sm:p-5 border border-stone-200/70"
            >
              <div className="flex items-center gap-2 mb-3">
                <FiLayers size={14} className="text-accent" />
                <h5 className="font-display font-bold text-stone-900 text-xs uppercase tracking-wider">
                  Active Technical Interests
                </h5>
              </div>
              <div className="space-y-2">
                {activeResearch.map((item, i) => (
                  <div key={i} className="text-xs">
                    <span className="font-semibold text-stone-800">{item.title}:</span>{' '}
                    <span className="text-stone-600">{item.description}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
