import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiArrowLeft, FiDownload, FiExternalLink, FiCalendar, FiBookOpen } from 'react-icons/fi';
import { announcements } from '../../data/announcements';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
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
      {/* Subtle top indigo ambient wash */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full pointer-events-none opacity-15 blur-[120px] bg-indigo-500" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-white transition-colors duration-300 mb-8 px-4 py-2 rounded-lg bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] hover:border-white/[0.1]"
        >
          <FiArrowLeft size={16} />
          <span>Back to Portfolio</span>
        </motion.button>

        {/* Hero Section */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-muted border border-accent/25 text-xs font-semibold text-accent-light mb-4">
              <FiBookOpen size={13} />
              <span>Learning & Resources Hub</span>
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-none mb-4"
          >
            Announcements & <span className="gradient-text">Study Notes</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-text-secondary text-sm sm:text-base max-w-2xl mx-auto leading-relaxed"
          >
            Explore free certification courses, download PDF lecture notes, code repositories, and cheat sheets. New resources are uploaded regularly to support your learning journey.
          </motion.p>
        </div>

        {/* Filters and Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col md:flex-row gap-4 justify-between items-center mb-10 pb-6 border-b border-white/[0.06]"
        >
          {/* Categories */}
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-full transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-accent text-white shadow-glow'
                    : 'bg-[#141418] border border-white/[0.08] text-zinc-400 hover:text-zinc-100 hover:border-white/[0.16]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-80">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary">
              <FiSearch size={18} />
            </span>
            <input
              type="text"
              placeholder="Search courses, notes, tags..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/[0.03] border border-white/[0.06] rounded-xl pl-10 pr-4 py-2 text-sm text-white placeholder:text-text-muted focus:outline-none focus:border-accent/50 focus:bg-white/[0.05] transition-all duration-300"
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
                  exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                  className="bg-[#141418] rounded-2xl p-6 border border-white/[0.08] hover:border-indigo-500/40 hover:shadow-card-hover transition-all duration-300 relative overflow-hidden group flex flex-col justify-between"
                >
                  {/* Pinned background light highlight */}
                  {announcement.isPinned && (
                    <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-bl-full pointer-events-none" />
                  )}

                  <div>
                    {/* Header: Date + Badge */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-1.5 text-xs text-text-secondary">
                        <FiCalendar size={13} />
                        <span>{announcement.date}</span>
                      </div>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                          announcement.isPinned
                            ? 'bg-accent/15 border-accent/35 text-accent-light'
                            : 'bg-white/[0.03] border-white/[0.08] text-text-secondary'
                        }`}
                      >
                        {announcement.badge}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-display font-bold text-lg text-white mb-2 group-hover:text-accent-light transition-colors duration-300">
                      {announcement.title}
                    </h3>

                    {/* Description */}
                    <p className="text-text-secondary text-sm leading-relaxed mb-5">
                      {announcement.description}
                    </p>
                  </div>

                  <div>
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {announcement.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded bg-white/[0.02] border border-white/[0.04] text-[10px] font-mono text-text-secondary"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    {/* Action Button */}
                    <motion.a
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      href={announcement.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-semibold transition-all duration-300 bg-white/[0.04] border border-white/[0.08] hover:bg-accent hover:border-accent text-white"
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
                <div className="w-12 h-12 rounded-full bg-white/[0.02] border border-white/[0.06] flex items-center justify-center mx-auto mb-4 text-text-muted">
                  <FiBookOpen size={20} />
                </div>
                <h4 className="text-white font-display font-semibold mb-1">No announcements found</h4>
                <p className="text-text-secondary text-xs">Try searching for something else or changing the category filter.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default Announcements;
