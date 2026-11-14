import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';
import { skills } from '../../data/skills';
import {
  FiMonitor,
  FiServer,
  FiDatabase,
  FiCpu,
  FiTool,
} from 'react-icons/fi';

const iconMap = {
  FiMonitor,
  FiServer,
  FiDatabase,
  FiCpu,
  FiTool,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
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

const SkillCard = ({ category, icon, description, skills: toolList }) => {
  const Icon = iconMap[icon] || FiTool;

  return (
    <motion.div
      variants={itemVariants}
      whileHover={{ y: -3 }}
      className="bg-[#f7f5ee] rounded-2xl p-5 sm:p-6 border border-stone-200/90 shadow-xs hover:border-accent/30 hover:shadow-card transition-all duration-300 flex flex-col justify-between group"
    >
      <div>
        {/* Category Header */}
        <div className="flex items-center gap-3 mb-3.5">
          <div className="w-10 h-10 rounded-full bg-white border border-stone-200/80 flex items-center justify-center text-accent shadow-xs group-hover:scale-105 transition-transform duration-200">
            <Icon size={17} />
          </div>
          <h3 className="font-display font-bold text-stone-900 text-base">
            {category}
          </h3>
        </div>

        {/* Domain Description */}
        <p className="text-stone-600 text-xs sm:text-sm leading-relaxed mb-5">
          {description}
        </p>
      </div>

      {/* Skills Badges Grid */}
      <div className="flex flex-wrap gap-1.5 pt-4 border-t border-stone-200/70">
        {toolList.map((tool) => (
          <span
            key={tool}
            className="px-2.5 py-1 rounded-full text-xs font-mono font-medium text-stone-700 bg-white border border-stone-200/80 shadow-2xs hover:border-accent/40 hover:text-accent transition-colors"
          >
            {tool}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

const Skills = () => {
  return (
    <section
      id="skills"
      aria-label="Technical skills and competencies"
      className="section-padding relative"
    >
      <div className="container-custom">
        <SectionHeader
          label="Toolkit"
          title={<>Skills & <span className="text-accent">Technologies</span></>}
          subtitle="The languages, frameworks, and tools I use to build real-world software — focused on practical execution and reliability."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
        >
          {skills.map((skill) => (
            <SkillCard key={skill.id} {...skill} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
