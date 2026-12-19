import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';
import { services } from '../../data/services';
import {
  FiCode, FiZap, FiLayout, FiBook, FiBarChart2, FiCpu, FiUsers, FiMonitor, FiCheck,
} from 'react-icons/fi';

const iconMap = {
  FiCode, FiZap, FiLayout, FiBook, FiBarChart2, FiCpu, FiUsers, FiMonitor,
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

const ServiceCard = ({ service }) => {
  const Icon = iconMap[service.icon] || FiCode;

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -5 }}
      className="relative bg-white rounded-2xl p-5 border border-slate-200/90 shadow-card hover:shadow-card-hover hover:border-blue-300/70 transition-all duration-300 group overflow-hidden flex flex-col justify-between"
    >
      <div>
        {/* Header Icon + Title */}
        <div className="flex items-center gap-3.5 mb-3.5">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-105"
            style={{ background: `${service.color}12`, border: `1px solid ${service.color}25` }}
          >
            <Icon size={18} style={{ color: service.color }} />
          </div>
          <h3 className="font-display font-bold text-sm text-slate-900 group-hover:text-accent transition-colors duration-200 leading-snug">
            {service.title}
          </h3>
        </div>

        {/* Description */}
        <p className="text-slate-600 text-xs leading-relaxed mb-4">
          {service.description}
        </p>

        {/* Key bullets */}
        <div className="flex flex-wrap gap-1.5">
          {service.highlights.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200/80 text-[10px] font-mono text-slate-600"
            >
              <FiCheck size={9} style={{ color: service.color }} />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Subtle bottom accent line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `linear-gradient(90deg, transparent, ${service.color}, transparent)` }}
      />
    </motion.div>
  );
};

const Services = ({ onNavigate }) => {
  const handleContact = () => {
    if (onNavigate) {
      onNavigate('#contact', { color: '#e0e6f5' });
      return;
    }
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" aria-label="Freelance services offered by Jaithra" className="section-padding relative">
      <div className="container-custom">
        <SectionHeader
          label="Services"
          title={<>Solutions I <span className="gradient-text">Deliver</span></>}
          subtitle="Clean, reliable full-stack engineering and automation services tailored to real goals."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
        >
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </motion.div>

        {/* Call to Action banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 rounded-3xl bg-white border border-slate-200/90 shadow-card p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div>
            <h3 className="font-display font-bold text-lg sm:text-xl text-slate-900 mb-1">
              Need a custom build?
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed max-w-xl">
              I collaborate with clients to construct automations, custom student final-year applications, and interactive web tools. Let's discuss your requirements.
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleContact}
            className="btn-primary text-xs sm:text-sm py-3 px-6 whitespace-nowrap"
          >
            Get in Touch
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
