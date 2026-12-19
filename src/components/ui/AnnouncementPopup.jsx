import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiArrowRight, FiBell } from 'react-icons/fi';
import { announcements } from '../../data/announcements';

const AnnouncementPopup = ({ onOpen }) => {
  const [visible, setVisible] = useState(false);

  // Get the latest announcement (e.g. first pinned one, or just the very first one in the list)
  const latestAnnouncement = announcements.find((a) => a.isPinned) || announcements[0];

  useEffect(() => {
    // Check if user has already dismissed this announcement in the current session
    const isDismissed = sessionStorage.getItem(`announcement-dismissed-${latestAnnouncement?.id}`);
    
    if (!isDismissed && latestAnnouncement) {
      // Show the popup after a brief delay
      const timer = setTimeout(() => {
        setVisible(true);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [latestAnnouncement]);

  const handleDismiss = (e) => {
    e.stopPropagation(); // Prevent trigger navigation
    setVisible(false);
    sessionStorage.setItem(`announcement-dismissed-${latestAnnouncement?.id}`, 'true');
  };

  const handleAction = () => {
    setVisible(false);
    onOpen();
  };

  if (!latestAnnouncement) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 260, damping: 25 }}
          onClick={handleAction}
          className="fixed bottom-6 right-6 z-50 max-w-sm w-full mx-auto md:w-96 bg-[#141418]/95 backdrop-blur-xl rounded-2xl p-4 border border-indigo-500/30 hover:border-indigo-400/50 shadow-2xl cursor-pointer group select-none overflow-hidden"
        >
          {/* Subtle background glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-transparent pointer-events-none" />

          <div className="flex gap-3.5 relative z-10">
            {/* Icon Column */}
            <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-accent/10 border border-accent/25 flex items-center justify-center text-accent-light group-hover:scale-110 transition-transform duration-300">
              <FiBell size={16} className="animate-pulse" />
            </div>

            {/* Content Column */}
            <div className="flex-1 min-w-0 pr-4">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-bold text-accent-light uppercase tracking-wider">
                  New Announcement
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
              </div>
              <h4 className="font-display font-bold text-xs text-white truncate mb-1">
                {latestAnnouncement.title}
              </h4>
              <p className="text-[11px] text-text-secondary leading-normal line-clamp-2">
                {latestAnnouncement.description}
              </p>

              <div className="flex items-center gap-1 text-[11px] font-semibold text-accent-light mt-3 group-hover:translate-x-1 transition-transform duration-300">
                <span>View announcements</span>
                <FiArrowRight size={12} />
              </div>
            </div>

            {/* Close button */}
            <button
              onClick={handleDismiss}
              className="absolute -top-1 -right-1 p-1.5 rounded-lg text-text-muted hover:text-white hover:bg-white/[0.05] transition-all duration-200"
              aria-label="Dismiss announcement"
            >
              <FiX size={14} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AnnouncementPopup;
