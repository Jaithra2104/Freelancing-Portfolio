import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';
import TiltedCard, { TiltedCardLayer } from '../ui/TiltedCard';
import { skills } from '../../data/skills';
import {
  FiMonitor,
  FiServer,
  FiTool,
  FiFeather,
  FiCpu,
  FiRefreshCw,
} from 'react-icons/fi';

const iconMap = {
  FiMonitor,
  FiServer,
  FiTool,
  FiFeather,
  FiCpu,
};

const categoryMeta = {
  Frontend: {
    focus: 'Responsive React 19 interfaces, fluid motion, and crisp design systems.',
    usedIn: 'Taskora UI · Portfolio Deck',
  },
  Backend: {
    focus: 'Modular Flask REST APIs, relational schemas, and clean business logic.',
    usedIn: 'Taskora API · Smart Rank',
  },
  'Tools & Automation': {
    focus: 'Repeatable n8n pipelines, Python scripting, BI dashboards, and CI deploys.',
    usedIn: 'Friday AI · Power BI',
  },
  'AI & Emerging Tech': {
    focus: 'Voice-driven automation, LLM API integration, desktop GUIs & quantum basics.',
    usedIn: 'Friday Assistant · Labs',
  },
};

const SkillCard = ({ category, icon, color, items, index }) => {
  const Icon = iconMap[icon] || FiMonitor;
  const meta = categoryMeta[category] || { focus: 'Practical day-to-day tooling.', usedIn: 'Production Builds' };
  const avg = Math.round(items.reduce((sum, it) => sum + it.level, 0) / Math.max(1, items.length));

  const frontContent = (
    <div className="w-full h-full bg-white relative">
      {/* Subtle tinted top wash */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-24 pointer-events-none"
        style={{ background: `linear-gradient(180deg, ${color}12 0%, transparent 100%)` }}
      />

      <TiltedCardLayer depth={14} className="p-6 flex flex-col justify-between">
        <div>
          {/* Category header */}
          <div className="flex items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${color}14`, border: `1px solid ${color}2a` }}
              >
                <Icon size={18} style={{ color }} />
              </div>
              <h3 className="font-display font-bold text-slate-900 text-base leading-snug truncate">
                {category}
              </h3>
            </div>
            <span
              className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full flex-shrink-0"
              style={{ background: `${color}12`, color }}
            >
              {items.length}
            </span>
          </div>

          {/* Skills list with animated progress bars */}
          <div className="space-y-3.5">
            {items.map(({ name, level }) => (
              <div key={name}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-slate-700 text-xs sm:text-[13px] font-medium">
                    {name}
                  </span>
                  <span className="text-slate-500 text-[11px] font-mono font-medium">
                    {level}%
                  </span>
                </div>
                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${level}%` }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.9, delay: 0.12 + index * 0.05, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full"
                    style={{ background: `linear-gradient(90deg, ${color}, ${color}bb)` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Minimal flip cue */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[10px] font-mono text-slate-400">
          <span>Avg {avg}% proficiency</span>
          <span className="inline-flex items-center gap-1" style={{ color }}>
            <FiRefreshCw size={10} />
            <span>Flip</span>
          </span>
        </div>
      </TiltedCardLayer>
    </div>
  );

  const backContent = (
    <div
      className="w-full h-full p-6 flex flex-col justify-between text-white relative overflow-hidden"
      style={{
        background: `linear-gradient(145deg, ${color} 0%, #0f172a 115%)`,
      }}
    >
      <div>
        <div className="flex items-center justify-between mb-5">
          <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center">
            <Icon size={18} className="text-white" />
          </div>
          <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-white/15 border border-white/20 text-white/95">
            {avg}% avg
          </span>
        </div>

        <h3 className="font-display font-bold text-xl leading-snug mb-2">
          {category}
        </h3>
        <p className="text-white/85 text-xs sm:text-sm leading-relaxed mb-5">
          {meta.focus}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {items.map(({ name }) => (
            <span
              key={name}
              className="px-2.5 py-1 rounded-full text-[10px] font-mono bg-white/15 border border-white/20 text-white"
            >
              {name}
            </span>
          ))}
        </div>
      </div>

      <div className="pt-3 border-t border-white/15 flex items-center justify-between text-[10px] font-mono text-white/80">
        <span className="truncate pr-2">{meta.usedIn}</span>
        <span className="inline-flex items-center gap-1 flex-shrink-0">
          <FiRefreshCw size={10} />
          <span>Back</span>
        </span>
      </div>
    </div>
  );

  return (
    <TiltedCard
      altText={`${category} skills card`}
      captionText={`Click to flip ${category}`}
      containerHeight="348px"
      containerWidth="100%"
      imageHeight="348px"
      imageWidth="100%"
      rotateAmplitude={10}
      scaleOnHover={1.03}
      showTooltip={false}
      glare={0.4}
      shadow={0.32}
      radius={20}
      perspective={950}
      smoothness={0.62}
      intro
      introDelay={index * 70}
      backContent={backContent}
      style={{
        '--tc-shadow-color': 'rgba(15, 23, 42, 0.18)',
        '--tc-rim-color': 'rgba(15, 23, 42, 0.08)',
        '--tc-rim-light': 'rgba(255, 255, 255, 0.9)',
      }}
    >
      {frontContent}
    </TiltedCard>
  );
};

const Skills = () => {
  return (
    <section
      id="skills"
      aria-label="Technical skills and technologies"
      className="section-padding relative"
    >
      <div className="max-w-[1320px] mx-auto px-6">
        <SectionHeader
          label="Toolkit"
          title={<>Skills & <span className="gradient-text">Technologies</span></>}
          subtitle="Move your cursor to tilt any card — click to flip and see how I apply each stack."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {skills.map((skill, i) => (
            <SkillCard key={skill.category} {...skill} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
