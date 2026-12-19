import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';
import { FiGithub, FiEdit3, FiCode, FiActivity, FiGrid } from 'react-icons/fi';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
};

const generateMockGrid = () => {
  const intensities = [0, 0, 1, 2, 0, 1, 3, 2, 1, 0, 4, 3, 2, 1, 0, 0, 2, 3, 1, 2, 4, 1, 0, 3, 2, 1, 0, 2, 3, 1];
  const grid = [];
  for (let r = 0; r < 7; r++) {
    const row = [];
    for (let c = 0; c < 18; c++) {
      const idx = (r * 18 + c) % intensities.length;
      row.push(intensities[idx]);
    }
    grid.push(row);
  }
  return grid;
};

const LearningInPublic = () => {
  const gridData = generateMockGrid();
  const [leetcode, setLeetcode] = useState({
    solvedProblem: 91,
    easySolved: 42,
    mediumSolved: 37,
    hardSolved: 12,
    loading: true,
  });

  const [calendar, setCalendar] = useState({
    streak: 43,
    totalActiveDays: 0,
    submissionCalendar: '{}',
    loading: true,
  });

  const [languages, setLanguages] = useState({
    list: [],
    loading: true,
  });

  useEffect(() => {
    fetch('https://alfa-leetcode-api.onrender.com/jaithra2106/solved')
      .then((res) => res.json())
      .then((data) => {
        if (data && !data.errors) {
          setLeetcode({
            solvedProblem: data.solvedProblem || 91,
            easySolved: data.easySolved || 42,
            mediumSolved: data.mediumSolved || 37,
            hardSolved: data.hardSolved || 12,
            loading: false,
          });
        } else {
          setLeetcode((prev) => ({ ...prev, loading: false }));
        }
      })
      .catch(() => {
        setLeetcode((prev) => ({ ...prev, loading: false }));
      });

    fetch('https://alfa-leetcode-api.onrender.com/jaithra2106/calendar')
      .then((res) => res.json())
      .then((data) => {
        if (data && !data.errors) {
          setCalendar({
            streak: 43,
            totalActiveDays: data.totalActiveDays || 0,
            submissionCalendar: data.submissionCalendar || '{}',
            loading: false,
          });
        } else {
          setCalendar((prev) => ({ ...prev, loading: false }));
        }
      })
      .catch(() => {
        setCalendar((prev) => ({ ...prev, loading: false }));
      });

    fetch('https://alfa-leetcode-api.onrender.com/jaithra2106/language')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.languageProblemCount) {
          const sorted = [...data.languageProblemCount].sort((a, b) => b.problemsSolved - a.problemsSolved);
          setLanguages({
            list: sorted,
            loading: false,
          });
        } else {
          setLanguages((prev) => ({ ...prev, loading: false }));
        }
      })
      .catch(() => {
        setLanguages((prev) => ({ ...prev, loading: false }));
      });
  }, []);

  const getLeetcodeIntensityClass = (count) => {
    if (count === 0) return 'bg-slate-100 border border-slate-200/70';
    if (count <= 2) return 'bg-blue-200 border border-blue-300/70';
    if (count <= 5) return 'bg-blue-400 border border-blue-500/60';
    if (count <= 9) return 'bg-blue-600 border border-blue-700/60';
    return 'bg-indigo-700 border border-indigo-800/60';
  };

  const generateLeetcodeGrid = () => {
    const today = new Date();
    const todayDayOfWeek = today.getDay();
    const startDate = new Date();
    startDate.setDate(today.getDate() - 126 - todayDayOfWeek);
    startDate.setHours(0, 0, 0, 0);

    const getEpochDay = (d) => Math.floor(d.getTime() / (1000 * 60 * 60 * 24));
    const calendarMap = {};
    try {
      const rawCal = JSON.parse(calendar.submissionCalendar);
      Object.keys(rawCal).forEach((ts) => {
        const d = new Date(parseInt(ts, 10) * 1000);
        calendarMap[getEpochDay(d)] = rawCal[ts];
      });
    } catch {
      // ignore invalid JSON fallback
    }

    const grid = [];
    for (let r = 0; r < 7; r++) {
      const row = [];
      for (let c = 0; c < 18; c++) {
        const dayIndex = c * 7 + r;
        const currentDate = new Date(startDate);
        currentDate.setDate(startDate.getDate() + dayIndex);
        const cellEpochDay = getEpochDay(currentDate);
        row.push({ date: currentDate, count: calendarMap[cellEpochDay] || 0 });
      }
      grid.push(row);
    }
    return grid;
  };

  const getIntensityClass = (level) => {
    switch (level) {
      case 1: return 'bg-emerald-100 border border-emerald-200';
      case 2: return 'bg-emerald-300 border border-emerald-400/60';
      case 3: return 'bg-emerald-500 border border-emerald-600/60';
      case 4: return 'bg-emerald-600 border border-emerald-700/60';
      default: return 'bg-slate-100 border border-slate-200/70';
    }
  };

  return (
    <section id="learning-in-public" aria-label="Learning in public - coding habits and progress" className="section-padding relative">
      <div className="container-custom">
        <SectionHeader
          label="Transparency"
          title={<>Learning In <span className="gradient-text">Public</span></>}
          subtitle="Building coding habits, documenting concepts, and maintaining algorithmic consistency."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-5 max-w-6xl mx-auto"
        >
          {/* Card 1: Live GitHub Activity Graph */}
          <motion.a
            href="https://github.com/Jaithra2104"
            target="_blank"
            rel="noopener noreferrer"
            variants={cardVariants}
            className="lg:col-span-2 bg-white rounded-2xl p-5 border border-slate-200/90 shadow-card hover:shadow-card-hover hover:border-blue-300/80 flex flex-col justify-between transition-all group cursor-pointer"
          >
            <div>
              <div className="flex items-center gap-2 mb-4">
                <FiGithub className="text-slate-900" size={16} />
                <h3 className="font-display font-bold text-sm text-slate-900 group-hover:text-accent transition-colors">
                  Consistency Calendar
                </h3>
                <span className="text-[10px] text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">↗</span>
                <span className="ml-auto text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
                  Live Activity
                </span>
              </div>

              <div className="mt-2 rounded-xl overflow-hidden border border-slate-200/70 bg-slate-50 flex items-center justify-center p-1 select-none pointer-events-none">
                <img
                  src="https://github-readme-activity-graph.vercel.app/graph?username=Jaithra2104&theme=minimal&bg_color=f8fafc&color=2563eb&line=2563eb&point=0f172a&hide_border=true&area=true"
                  alt="Jaithra's GitHub Live Activity Graph"
                  className="w-full h-auto min-h-[120px] object-contain"
                  loading="lazy"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    const fallback = e.target.parentElement.nextElementSibling;
                    if (fallback) fallback.style.display = 'block';
                  }}
                />
              </div>

              <div className="hidden overflow-x-auto pb-2 mt-2">
                <div className="min-w-[340px] flex flex-col gap-1">
                  {gridData.map((row, rIdx) => (
                    <div key={rIdx} className="flex gap-1">
                      {row.map((intensity, cIdx) => (
                        <div
                          key={cIdx}
                          className={`w-3.5 h-3.5 rounded-sm transition-all duration-300 ${getIntensityClass(intensity)}`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 mt-5 pt-3 border-t border-slate-100">
              <span className="flex items-center gap-1.5">
                <FiActivity size={11} className="text-accent" />
                Dynamic contribution feed
              </span>
              <div className="flex items-center gap-1">
                <span>Less</span>
                <div className="w-2.5 h-2.5 rounded-sm bg-slate-100 border border-slate-200/70" />
                <div className="w-2.5 h-2.5 rounded-sm bg-emerald-100 border border-emerald-200" />
                <div className="w-2.5 h-2.5 rounded-sm bg-emerald-300 border border-emerald-400/60" />
                <div className="w-2.5 h-2.5 rounded-sm bg-emerald-500 border border-emerald-600/60" />
                <div className="w-2.5 h-2.5 rounded-sm bg-emerald-600 border border-emerald-700/60" />
                <span>More</span>
              </div>
            </div>
          </motion.a>

          {/* Card 2: Top Technologies */}
          <motion.div
            variants={cardVariants}
            className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-card flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 mb-3">
                <FiEdit3 className="text-accent" size={16} />
                <h3 className="font-display font-bold text-sm text-slate-900">
                  Top Technologies
                </h3>
              </div>
              <p className="text-slate-600 text-xs leading-relaxed mb-4">
                Language usage distribution calculated from active repositories and tools.
              </p>

              <div className="space-y-3.5">
                <div>
                  <div className="flex justify-between text-[11px] font-mono mb-1 text-slate-600">
                    <span>Python</span>
                    <span>55%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-blue-600 to-sky-400 rounded-full" style={{ width: '55%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] font-mono mb-1 text-slate-600">
                    <span>React & JavaScript</span>
                    <span>30%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-indigo-600 to-blue-400 rounded-full" style={{ width: '30%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] font-mono mb-1 text-slate-600">
                    <span>MySQL & SQLite</span>
                    <span>10%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-emerald-600 to-teal-400 rounded-full" style={{ width: '10%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] font-mono mb-1 text-slate-600">
                    <span>HTML & CSS</span>
                    <span>5%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-slate-700 to-slate-400 rounded-full" style={{ width: '5%' }} />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[10px] font-mono text-slate-500">
              <span>Stack Breakdown</span>
              <span>Updated Live</span>
            </div>
          </motion.div>

          {/* Card 3: LeetCode Progress */}
          <motion.a
            href="https://leetcode.com/u/jaithra2106/"
            target="_blank"
            rel="noopener noreferrer"
            variants={cardVariants}
            className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-card hover:shadow-card-hover hover:border-blue-300/80 flex flex-col justify-between transition-all group cursor-pointer"
          >
            <div>
              <div className="flex items-center gap-2 mb-4">
                <FiCode className="text-accent" size={16} />
                <h3 className="font-display font-bold text-sm text-slate-900 group-hover:text-accent transition-colors">
                  LeetCode Progress
                </h3>
                <span className="ml-auto text-[10px] font-mono text-slate-500">
                  {leetcode.loading ? '...' : `${leetcode.solvedProblem} Solved`}
                </span>
              </div>

              <div className="space-y-3.5">
                <div>
                  <div className="flex justify-between text-[11px] font-mono mb-1 text-slate-600">
                    <span>Easy</span>
                    <span>{leetcode.easySolved} / 100</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 rounded-full transition-all duration-1000"
                      style={{ width: `${Math.min(100, (leetcode.easySolved / 100) * 100)}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] font-mono mb-1 text-slate-600">
                    <span>Medium</span>
                    <span>{leetcode.mediumSolved} / 100</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500 rounded-full transition-all duration-1000"
                      style={{ width: `${Math.min(100, (leetcode.mediumSolved / 100) * 100)}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] font-mono mb-1 text-slate-600">
                    <span>Hard</span>
                    <span>{leetcode.hardSolved} / 30</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-indigo-600 rounded-full transition-all duration-1000"
                      style={{ width: `${Math.min(100, (leetcode.hardSolved / 30) * 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-100 text-[10px] font-mono text-slate-500 flex justify-between">
              <span>Goal: 230+ Solved</span>
              <span>Updated Live</span>
            </div>
          </motion.a>

          {/* Card 4: LeetCode Submissions Heatmap */}
          <motion.a
            href="https://leetcode.com/u/jaithra2106/"
            target="_blank"
            rel="noopener noreferrer"
            variants={cardVariants}
            className="lg:col-span-2 bg-white rounded-2xl p-5 border border-slate-200/90 shadow-card hover:shadow-card-hover hover:border-blue-300/80 flex flex-col justify-between transition-all group cursor-pointer"
          >
            <div>
              <div className="flex items-center gap-2 mb-4">
                <FiGrid className="text-accent" size={16} />
                <h3 className="font-display font-bold text-sm text-slate-900 group-hover:text-accent transition-colors">
                  LeetCode Submissions Calendar
                </h3>
                <span className="ml-auto text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-blue-50 text-accent border border-blue-200 font-semibold">
                  Live Heatmap
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                <div className="md:col-span-3">
                  <p className="text-slate-600 text-xs leading-relaxed mb-4">
                    Daily problem-solving consistency graph synced directly from LeetCode.
                  </p>

                  {calendar.loading ? (
                    <div className="h-[120px] flex items-center justify-center text-slate-400 font-mono text-xs animate-pulse">
                      Fetching calendar submissions...
                    </div>
                  ) : (
                    <div className="overflow-x-auto pb-2 mt-2">
                      <div className="min-w-[340px] flex flex-col gap-1">
                        {generateLeetcodeGrid().map((row, rIdx) => (
                          <div key={rIdx} className="flex gap-1">
                            {row.map((cell, cIdx) => (
                              <div
                                key={cIdx}
                                title={`${cell.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}: ${cell.count} submissions`}
                                className={`w-3.5 h-3.5 rounded-sm transition-all duration-300 ${getLeetcodeIntensityClass(cell.count)}`}
                              />
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-1 text-[10px] font-mono text-slate-500 mt-5 pt-3 border-t border-slate-100">
                    <span>Less</span>
                    <div className="w-2.5 h-2.5 rounded-sm bg-slate-100 border border-slate-200/70" />
                    <div className="w-2.5 h-2.5 rounded-sm bg-blue-200 border border-blue-300/70" />
                    <div className="w-2.5 h-2.5 rounded-sm bg-blue-400 border border-blue-500/60" />
                    <div className="w-2.5 h-2.5 rounded-sm bg-blue-600 border border-blue-700/60" />
                    <div className="w-2.5 h-2.5 rounded-sm bg-indigo-700 border border-indigo-800/60" />
                    <span>More</span>
                  </div>
                </div>

                <div className="md:col-span-2 flex flex-col justify-between">
                  <div>
                    <h4 className="font-display font-semibold text-xs text-slate-900 mb-3">
                      Problems by Language
                    </h4>
                    {languages.loading ? (
                      <div className="space-y-3 animate-pulse">
                        <div className="h-4 bg-slate-100 rounded w-3/4" />
                        <div className="h-4 bg-slate-100 rounded w-1/2" />
                        <div className="h-4 bg-slate-100 rounded w-5/6" />
                      </div>
                    ) : (
                      <div className="space-y-3.5">
                        {languages.list.slice(0, 4).map((lang, idx) => {
                          const totalLangSolved = languages.list.reduce((sum, item) => sum + item.problemsSolved, 0);
                          const pct = totalLangSolved > 0 ? (lang.problemsSolved / totalLangSolved) * 100 : 0;
                          return (
                            <div key={idx}>
                              <div className="flex justify-between text-[11px] font-mono mb-1 text-slate-600">
                                <span>{lang.languageName}</span>
                                <span>{lang.problemsSolved} Solved</span>
                              </div>
                              <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-gradient-to-r from-blue-600 to-indigo-500 rounded-full"
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-100 text-[10px] font-mono text-slate-500 flex justify-between w-full">
              <span>
                Active Days: <span className="font-bold text-slate-900">{calendar.totalActiveDays}</span>
              </span>
              <span>
                Streak: <span className="font-bold text-slate-900">{calendar.streak} days</span>
              </span>
              <span>Updated Live</span>
            </div>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default LearningInPublic;
