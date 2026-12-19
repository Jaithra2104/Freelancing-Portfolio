import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiArrowRight, FiBell } from 'react-icons/fi';
import { announcements } from '../../data/announcements';

const AnnouncementPopup = ({ onOpen }) => {
  const [visible, setVisible] = useState(false);

  const latestAnnouncement = announcements.find((a) => a.isPinned) || announcements[0];

  useEffect(() => {
    const isDismissed = sessionStorage.getItem(`announcement-dismissed-${latestAnnouncement?.id}`);
    if (!isDismissed && latestAnnouncement) {
      const timer = setTimeout(() => {
        setVisible(true);
      }, 2200);
      return () => clearTimeout(timer);
    }
  }, [latestAnnouncement]);

  const handleDismiss = (e) => {
    e.stopPropagation();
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
          initial={{ opacity: 0, y: 40, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          onClick={handleAction}
          className="fixed bottom-6 right-6 z-50 max-w-sm w-[calc(100%-3rem)] md:w-96 bg-white/95 backdrop-blur-lg rounded-2xl p-4 border border-slate-200/90 hover:border-blue-300 shadow-capsule hover:shadow-card-hover cursor-pointer group select-none overflow-hidden"
        >
          <div className="flex gap-3.5 relative z-10">
            <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-accent group-hover:scale-105 transition-transform duration-200">
              <FiBell size={16} />
            </div>

            <div className="flex-1 min-w-0 pr-5">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-bold text-accent uppercase tracking-wider font-mono">
                  New Announcement
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              </div>
              <h4 className="font-display font-bold text-xs text-slate-900 truncate mb-1">
                {latestAnnouncement.title}
              </h4>
              <p className="text-[11px] text-slate-600 leading-normal line-clamp-2">
                {latestAnnouncement.description}
              </p>

              <div className="flex items-center gap-1 text-[11px] font-semibold text-accent mt-2.5 group-hover:translate-x-1 transition-transform duration-200">
                <span>View announcements</span>
                <FiArrowRight size={12} />
              </div>
            </div>

            <button
              onClick={handleDismiss}
              className="absolute -top-1 -right-1 p-1.5 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-colors"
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
