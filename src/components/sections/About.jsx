import { motion } from 'framer-motion';
import { FiCheck, FiMapPin, FiBookOpen, FiCode, FiAward } from 'react-icons/fi';
import Lanyard from '../ui/Lanyard';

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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column — Interactive 3D Hanging Lanyard Photo Badge */}
          <div className="lg:col-span-5 w-full flex flex-col items-center justify-start relative">
            <div className="w-full h-[520px] sm:h-[600px] -mt-6 sm:-mt-12 relative">
              <Lanyard
                frontImage="/jaithra_portrait.jpg"
                backImage="/lanyard-back.svg"
                imageFit="cover"
                cardColor="#ffffff"
                orientation="portrait"
                finish="glossy"
                cornerRadius={0.3}
                size={0.58}
                anchor="center"
                strapLength={0.44}
                strapColor="#1e293b"
                strapWidth={0.68}
                metal="silver"
                gravity={1}
                damping={0.5}
                elasticity={0.5}
                breeze={0.5}
                interactive
                intro
              />
            </div>

            <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-slate-500 mt-1 select-none">
              Drag to swing · Click card to flip
            </p>
          </div>

          {/* Right Column — Narrative, Highlights, Quick Facts & Core Stack */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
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
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight mb-5">
              I build software that solves practical problems.
            </h2>

            {/* Narrative Story */}
            <div className="space-y-3.5 text-slate-600 text-sm sm:text-base leading-relaxed mb-7">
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
            <div className="space-y-2.5 mb-7">
              {highlights.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <FiCheck size={12} className="text-accent" />
                  </div>
                  <span className="text-slate-700 text-sm font-medium leading-relaxed">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Quick Facts Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-7">
              <div className="bg-white/90 rounded-xl p-3 border border-slate-200/80 shadow-sm">
                <div className="flex items-center gap-1.5 mb-1">
                  <FiMapPin size={12} className="text-accent" />
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-medium">Location</span>
                </div>
                <span className="text-xs font-semibold text-slate-800 block">Hyderabad, IN</span>
              </div>

              <div className="bg-white/90 rounded-xl p-3 border border-slate-200/80 shadow-sm">
                <div className="flex items-center gap-1.5 mb-1">
                  <FiBookOpen size={12} className="text-accent" />
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-medium">Education</span>
                </div>
                <span className="text-xs font-semibold text-slate-800 block">B.Tech CS / Eng</span>
              </div>

              <div className="bg-white/90 rounded-xl p-3 border border-slate-200/80 shadow-sm">
                <div className="flex items-center gap-1.5 mb-1">
                  <FiCode size={12} className="text-accent" />
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-medium">Focus</span>
                </div>
                <span className="text-xs font-semibold text-slate-800 block">Full Stack · APIs</span>
              </div>

              <div className="bg-emerald-50/85 rounded-xl p-3 border border-emerald-200/80 shadow-sm">
                <div className="flex items-center gap-1.5 mb-1">
                  <FiAward size={12} className="text-emerald-600" />
                  <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-700 font-medium">Status</span>
                </div>
                <span className="text-xs font-semibold text-emerald-700 block">Open for Work</span>
              </div>
            </div>

            {/* Core Tech Stack Badges */}
            <div>
              <p className="text-slate-500 font-mono text-[11px] uppercase tracking-wider font-semibold mb-3">
                Core Stack & Technologies
              </p>
              <div className="flex flex-wrap gap-2">
                {coreStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full text-xs font-mono font-medium text-slate-700 bg-white border border-slate-200/90 shadow-sm hover:border-accent/40 hover:text-accent transition-colors"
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
