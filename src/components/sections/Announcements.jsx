import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiArrowLeft, FiDownload, FiExternalLink, FiCalendar, FiBookOpen } from 'react-icons/fi';
import { announcements } from '../../data/announcements';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

const Announcements = ({ onBack }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Courses', 'Notes', 'Resources'];

  const filteredAnnouncements = announcements.filter((announcement) => {
    const matchesCategory = activeCategory === 'All' || announcement.category === activeCategory;
    const matchesSearch =
      announcement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      announcement.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      announcement.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen pt-28 pb-20 relative px-4 sm:px-6 lg:px-8" role="region" aria-label="Announcements and developer updates">
      <div className="max-w-5xl mx-auto relative z-10">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 font-medium transition-colors duration-200 mb-8 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm hover:border-blue-300"
        >
          <FiArrowLeft size={16} />
          <span>Back to Portfolio</span>
        </motion.button>

        {/* Hero Section */}
        <div className="text-center mb-12">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-accent mb-4">
              <FiBookOpen size={13} />
              <span>Learning & Resources Hub</span>
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="font-display font-extrabold text-3xl sm:text-5xl text-slate-900 tracking-tight leading-tight mb-4"
          >
            Announcements & <span className="gradient-text">Study Notes</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed"
          >
            Explore free certification courses, download PDF lecture notes, code repositories, and cheat sheets. New resources are uploaded regularly to support your learning journey.
          </motion.p>
        </div>

        {/* Filters and Search */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.24 }}
          className="flex flex-col md:flex-row gap-4 justify-between items-center mb-10 pb-6 border-b border-slate-200/80"
        >
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-full transition-all duration-200 ${
                  activeCategory === category
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:border-blue-300'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
              <FiSearch size={17} />
            </span>
            <input
              type="text"
              placeholder="Search courses, notes, tags..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-full pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-accent focus:ring-2 focus:ring-blue-500/15 shadow-sm transition-all"
            />
          </div>
        </motion.div>

        {/* Announcements Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredAnnouncements.length > 0 ? (
              filteredAnnouncements.map((announcement) => (
                <motion.div
                  layout
                  variants={cardVariants}
                  key={announcement.id}
                  exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
                  className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-card hover:shadow-card-hover hover:border-blue-300/80 transition-all duration-300 relative overflow-hidden group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-1.5 text-xs text-slate-500">
                        <FiCalendar size={13} />
                        <span>{announcement.date}</span>
                      </div>
                      <span
                        className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                          announcement.isPinned
                            ? 'bg-blue-50 border-blue-200 text-accent'
                            : 'bg-slate-100 border-slate-200 text-slate-600'
                        }`}
                      >
                        {announcement.badge}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-lg text-slate-900 mb-2 group-hover:text-accent transition-colors duration-200">
                      {announcement.title}
                    </h3>

                    <p className="text-slate-600 text-sm leading-relaxed mb-5">
                      {announcement.description}
                    </p>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {announcement.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-md bg-slate-100 border border-slate-200/80 text-[10px] font-mono text-slate-600"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <motion.a
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      href={announcement.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-semibold transition-all duration-200 bg-slate-900 hover:bg-accent text-white shadow-sm"
                    >
                      {announcement.category === 'Notes' || announcement.badge.includes('Download') ? (
                        <>
                          <FiDownload size={14} />
                          <span>Download PDF Notes</span>
                        </>
                      ) : (
                        <>
                          <span>Access Course</span>
                          <FiExternalLink size={14} />
                        </>
                      )}
                    </motion.a>
                  </div>
                </motion.div>
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full py-16 text-center"
              >
                <div className="w-12 h-12 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center mx-auto mb-4 text-slate-400">
                  <FiBookOpen size={20} />
                </div>
                <h4 className="text-slate-900 font-display font-semibold mb-1">No announcements found</h4>
                <p className="text-slate-500 text-xs">Try searching for something else or changing the category filter.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default Announcements;
