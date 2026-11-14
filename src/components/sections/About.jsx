import { motion } from 'framer-motion';
import { FiCheck, FiMapPin, FiBookOpen, FiCode, FiAward } from 'react-icons/fi';

const highlights = [
  'Clean, production-ready Flask backends & React frontends',
  'Custom automation scripts & AI workflow pipelines',
  'Student & academic project mentorship with documented codebases',
  'Transparent communication with predictable delivery timelines',
];

const coreStack = [
  'Python',
  'Flask',
  'React',
  'JavaScript',
  'MySQL',
  'Tailwind CSS',
  'REST APIs',
  'n8n',
];

const About = () => {
  return (
    <section
      id="about"
      aria-label="About Jaithra Addepalli"
      className="section-padding relative"
    >
      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column — Developer Card with Quick Highlights (5 cols on lg) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 w-full max-w-md mx-auto lg:max-w-none"
          >
            <div className="bg-[#f7f5ee] rounded-3xl p-5 sm:p-6 border border-stone-200/90 shadow-sm">
              {/* Photo Frame */}
              <div className="relative rounded-2xl overflow-hidden border border-stone-200/80 shadow-xs aspect-[4/5] bg-stone-100 mb-5">
                <img
                  src="/jaithra_profile.jpg"
                  alt="Jaithra Addepalli — Python & Full Stack Developer professional photo"
                  width={380}
                  height={475}
                  decoding="async"
                  className="w-full h-full object-cover object-center pointer-events-none"
                  loading="lazy"
                />
              </div>

              {/* Identity Header */}
              <div className="flex items-center justify-between pb-4 border-b border-stone-200/80">
                <div>
                  <h3 className="font-display font-bold text-stone-900 text-base">
                    Jaithra Addepalli
                  </h3>
                  <p className="text-stone-500 text-xs font-medium">
                    Python & Full Stack Developer
                  </p>
                </div>
                <div className="w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center font-display font-bold text-xs shadow-xs">
                  <span>JA</span>
                </div>
              </div>

              {/* Quick Facts Grid */}
              <div className="grid grid-cols-2 gap-2.5 mt-4">
                <div className="bg-white rounded-xl p-3 border border-stone-200/70 shadow-xs">
                  <div className="flex items-center gap-1.5 text-stone-400 mb-1">
                    <FiMapPin size={12} className="text-accent" />
                    <span className="text-[10px] font-mono uppercase tracking-wider text-stone-500 font-medium">Location</span>
                  </div>
                  <span className="text-xs font-semibold text-stone-800 block">Hyderabad, IN</span>
                </div>

                <div className="bg-white rounded-xl p-3 border border-stone-200/70 shadow-xs">
                  <div className="flex items-center gap-1.5 text-stone-400 mb-1">
                    <FiBookOpen size={12} className="text-accent" />
                    <span className="text-[10px] font-mono uppercase tracking-wider text-stone-500 font-medium">Education</span>
                  </div>
                  <span className="text-xs font-semibold text-stone-800 block">B.Tech CS / Eng</span>
                </div>

                <div className="bg-white rounded-xl p-3 border border-stone-200/70 shadow-xs">
                  <div className="flex items-center gap-1.5 text-stone-400 mb-1">
                    <FiCode size={12} className="text-accent" />
                    <span className="text-[10px] font-mono uppercase tracking-wider text-stone-500 font-medium">Focus</span>
                  </div>
                  <span className="text-xs font-semibold text-stone-800 block">Full Stack · APIs</span>
                </div>

                <div className="bg-white rounded-xl p-3 border border-stone-200/70 shadow-xs">
                  <div className="flex items-center gap-1.5 text-stone-400 mb-1">
                    <FiAward size={12} className="text-accent" />
                    <span className="text-[10px] font-mono uppercase tracking-wider text-stone-500 font-medium">Status</span>
                  </div>
                  <span className="text-xs font-semibold text-emerald-700 block">Open for Work</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column — Narrative & Highlights (7 cols on lg) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            {/* Section Tag */}
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-5 h-px bg-accent" />
              <span className="text-accent font-mono text-xs uppercase tracking-widest font-semibold">
                About Me
              </span>
            </div>

            {/* Headline */}
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight leading-tight mb-6">
              I build software that solves practical problems.
            </h2>

            {/* Narrative Story */}
            <div className="space-y-4 text-stone-600 text-base leading-relaxed mb-8">
              <p>
                I'm Jaithra — a Python and full-stack developer who got into software engineering to build things that solve real-world problems. My early projects grew out of practical challenges, like creating a rank-based college admissions predictor for engineering students, which taught me the value of structured data modeling and thoughtful user experience.
              </p>
              <p>
                Today, I build clean REST APIs and backend services with Flask, dynamic web interfaces with React and Tailwind CSS, and automation systems powered by Python and n8n. Whether it's a productivity application or an automation tool, I prioritize clean architectural separation, speed, and reliability.
              </p>
              <p>
                I also believe strongly in knowledge sharing and peer learning. I frequently mentor students in Python fundamentals, data structures, and full-stack project development, helping others turn ideas into working applications.
              </p>
            </div>

            {/* Highlights Checklist */}
            <div className="space-y-3 mb-8">
              {highlights.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <FiCheck size={12} className="text-accent" />
                  </div>
                  <span className="text-stone-700 text-sm font-medium leading-relaxed">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Core Tech Stack Badges */}
            <div>
              <p className="text-stone-400 font-mono text-[11px] uppercase tracking-wider font-semibold mb-3">
                Core Stack & Technologies
              </p>
              <div className="flex flex-wrap gap-2">
                {coreStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full text-xs font-mono font-medium text-stone-700 bg-[#f7f5ee] border border-stone-200/90 shadow-2xs hover:border-accent/40 hover:text-accent transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
