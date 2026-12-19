import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';
import { testimonials } from '../../data/testimonials';
import { FiChevronLeft, FiChevronRight, FiStar } from 'react-icons/fi';

const StarRating = ({ rating }) => (
  <div className="flex gap-1 mb-3">
    {Array.from({ length: 5 }).map((_, i) => (
      <FiStar
        key={i}
        size={12}
        className={i < rating ? 'text-amber-400 fill-amber-400' : 'text-slate-200'}
        style={i < rating ? { fill: '#f59e0b', color: '#f59e0b' } : {}}
      />
    ))}
  </div>
);

const TestimonialCard = ({ testimonial }) => (
  <motion.div
    whileHover={{ y: -4 }}
    className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-card hover:shadow-card-hover h-full flex flex-col justify-between transition-all duration-300 relative group"
  >
    <div className="relative z-10">
      <StarRating rating={testimonial.rating} />

      <blockquote className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6 relative">
        <span className="absolute -top-3.5 -left-1.5 text-4xl text-blue-500/15 font-serif leading-none select-none">"</span>
        <span className="relative">{testimonial.quote}</span>
      </blockquote>
    </div>

    <div className="flex items-center gap-3 pt-4 border-t border-slate-100 relative z-10">
      <div className="w-9 h-9 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-[11px] font-mono font-bold text-slate-700 select-none flex-shrink-0">
        {testimonial.name
          .split(' ')
          .map((n) => n[0])
          .join('')
          .slice(0, 2)}
      </div>
      <div>
        <p className="text-slate-900 font-semibold text-xs sm:text-sm">{testimonial.name}</p>
        <p className="text-slate-500 text-[11px]">
          {testimonial.role} · {testimonial.company}
        </p>
      </div>
    </div>
  </motion.div>
);

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const autoRef = useRef(null);

  const total = testimonials.length;
  const next = useCallback(() => setCurrent((c) => (c + 1) % total), [total]);
  const prev = () => setCurrent((c) => (c - 1 + total) % total);

  useEffect(() => {
    if (!paused) {
      autoRef.current = setInterval(next, 5000);
    }
    return () => clearInterval(autoRef.current);
  }, [paused, current, next]);

  const getVisible = () => [current, (current + 1) % total, (current + 2) % total];

  return (
    <section id="testimonials" aria-label="Client testimonials and feedback" className="section-padding relative overflow-hidden">
      <div className="container-custom relative z-10">
        <SectionHeader
          label="Endorsements"
          title={<>Client <span className="gradient-text">Feedback</span></>}
          subtitle="Simple, authentic testimonials from people I've collaborated with on tools, projects, and guides."
        />

        <div
          className="relative max-w-5xl mx-auto"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
            {getVisible().map((idx, i) => (
              <motion.div
                key={`${idx}-${i}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className={i === 2 ? 'hidden lg:block' : i === 1 ? 'hidden md:block' : ''}
              >
                <TestimonialCard testimonial={testimonials[idx]} />
              </motion.div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              onClick={prev}
              className="w-9 h-9 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center text-slate-600 hover:text-accent hover:border-accent/40 transition-all duration-200"
              aria-label="Previous testimonial"
            >
              <FiChevronLeft size={16} />
            </motion.button>

            <div className="flex items-center gap-1.5">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className="transition-all duration-300"
                  aria-label={`Go to testimonial ${i + 1}`}
                >
                  <div
                    className={`rounded-full transition-all duration-300 ${
                      i === current
                        ? 'w-5 h-1.5 bg-accent'
                        : 'w-1.5 h-1.5 bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                </button>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              onClick={next}
              className="w-9 h-9 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center text-slate-600 hover:text-accent hover:border-accent/40 transition-all duration-200"
              aria-label="Next testimonial"
            >
              <FiChevronRight size={16} />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
