import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase, Calendar, MapPin, Terminal, Cpu, TrendingUp, CheckCircle, ListTodo } from 'lucide-react';
import { experiences } from '../data';

interface ExperienceProps {
  currentTheme: any;
}

export default function Experience({ currentTheme }: ExperienceProps) {
  const [filterType, setFilterType] = useState<'all' | 'engineering' | 'analytics'>('all');
  const [consoleLog, setConsoleLog] = useState<string[]>([]);
  const [isConsoleRunning, setIsConsoleRunning] = useState(false);

  // Filter experiences
  const filteredExp = experiences.filter(
    (exp) => filterType === 'all' || exp.type === filterType
  );

  // LiveKit WebRTC console simulator trigger
  const runWebRTCSimulator = () => {
    if (isConsoleRunning) return;
    setIsConsoleRunning(true);
    setConsoleLog([]);

    const logs = [
      '⚡ [LiveKit] Initializing WebRTC mesh connection...',
      '📡 [Lanciere] Connecting Go daemon to server pool...',
      '🔗 [WebRTC] Handshaking SDP offers and ICE candidates...',
      '⚙️ [Go-Backend] Routing 5+ media threads on port 3000...',
      '📊 [LiveKit] Track subscribed: video_track_0 (active)',
      '✅ [Lanciere] Connection established! Latency: 42ms',
      '🤖 [Go-LiveKit] Routine check completed. All 5 servers operational!'
    ];

    logs.forEach((log, index) => {
      setTimeout(() => {
        setConsoleLog((prev) => [...prev, log]);
        if (index === logs.length - 1) {
          setIsConsoleRunning(false);
        }
      }, (index + 1) * 600);
    });
  };

  // Spark analytics pipeline simulator trigger
  const runAnalyticsSimulator = () => {
    if (isConsoleRunning) return;
    setIsConsoleRunning(true);
    setConsoleLog([]);

    const logs = [
      '📥 [Spark Foundation] Fetching payment gateway logs...',
      '🧹 [Excel-Clean] Removing duplicates and transaction nulls...',
      '🛡️ [Validator] Scanning for 20% mismatch variance...',
      '📈 [PowerBI-DAX] Computing dynamic streak aggregations...',
      '📊 [Render] Constructing interactive payment analytics dashboard...',
      '💎 [Insight] Flagged 6 duplicate transactions (payment success)',
      '✅ [Reporting] Data integrity verified. Gateway discrepancy reduced by 20%!'
    ];

    logs.forEach((log, index) => {
      setTimeout(() => {
        setConsoleLog((prev) => [...prev, log]);
        if (index === logs.length - 1) {
          setIsConsoleRunning(false);
        }
      }, (index + 1) * 600);
    });
  };

  return (
    <section id="experience" className="py-20 bg-white relative">
      <div className="container mx-auto px-4 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest ${currentTheme.badge} inline-block mb-3`}>
            Career Journey
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Professional Internships
          </h2>
          <p className="mt-4 text-slate-600 text-lg">
            Hands-on software engineering and analytics positions solving real enterprise challenges.
          </p>
        </div>

        {/* Filters and Simulator wrapper */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5.5xl mx-auto">
          
          {/* Left: Experiences List (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="flex gap-2.5 border-b border-slate-100 pb-4">
              <button
                onClick={() => setFilterType('all')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  filterType === 'all'
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200/50'
                }`}
              >
                All Internships
              </button>
              <button
                onClick={() => setFilterType('engineering')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  filterType === 'engineering'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200/50'
                }`}
              >
                Systems Engineering
              </button>
              <button
                onClick={() => setFilterType('analytics')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  filterType === 'analytics'
                    ? 'bg-amber-600 text-white'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200/50'
                }`}
              >
                Data Science & Analytics
              </button>
            </div>

            <div className="relative border-l-2 border-slate-200 pl-6 ml-4 space-y-12">
              <AnimatePresence mode="popLayout">
                {filteredExp.map((exp, idx) => (
                  <motion.div
                    key={exp.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3 }}
                    className="relative"
                  >
                    {/* Circle icon marker on the timeline */}
                    <div className={`absolute -left-[35px] top-1.5 w-[18px] h-[18px] rounded-full bg-white border-4 ${
                      exp.type === 'engineering' ? 'border-indigo-500' : 'border-amber-500'
                    }`} />

                    <div className="space-y-4">
                      {/* Header row */}
                      <div>
                        <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                          exp.type === 'engineering' ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}>
                          {exp.type === 'engineering' ? 'Lanciere Dev' : 'The Spark Foundation'}
                        </span>
                        
                        <h3 className="text-xl font-extrabold text-slate-900 mt-2">
                          {exp.role}
                        </h3>
                        
                        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500 mt-1">
                          <span className="flex items-center gap-1">
                            <Briefcase className="w-3.5 h-3.5" /> {exp.company}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" /> {exp.period}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5" /> {exp.location}
                          </span>
                        </div>
                      </div>

                      {/* Bullet list */}
                      <ul className="space-y-2 text-sm text-slate-600 leading-relaxed">
                        {exp.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2.5">
                            <CheckCircle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 text-xs font-semibold"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Right: Technical Task Sandbox & Console Output (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-3xl bg-slate-900 text-slate-100 border border-slate-800 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl" />
              
              <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-indigo-400" />
                  <span className="text-xs font-extrabold tracking-wider text-slate-300 uppercase">
                    Intern Tasks Simulator
                  </span>
                </div>
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                </div>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed mb-6">
                Trigger simulated console cycles of tasks Rohan completed during his internships: configuring low-latency WebRTC streams or cleaning financial gateway data.
              </p>

              {/* Console Trigger Buttons */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <button
                  onClick={runWebRTCSimulator}
                  disabled={isConsoleRunning}
                  className={`py-3 px-3 rounded-xl font-bold text-xs transition-all flex flex-col items-center justify-center gap-1.5 cursor-pointer ${
                    isConsoleRunning
                      ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                      : 'bg-indigo-600/20 hover:bg-indigo-600/35 text-indigo-300 border border-indigo-500/20'
                  }`}
                >
                  <Cpu className="w-4 h-4 shrink-0 text-indigo-400" />
                  <span>Go-WebRTC LiveKit</span>
                </button>
                
                <button
                  onClick={runAnalyticsSimulator}
                  disabled={isConsoleRunning}
                  className={`py-3 px-3 rounded-xl font-bold text-xs transition-all flex flex-col items-center justify-center gap-1.5 cursor-pointer ${
                    isConsoleRunning
                      ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                      : 'bg-amber-600/20 hover:bg-amber-600/35 text-amber-300 border border-amber-500/20'
                  }`}
                >
                  <TrendingUp className="w-4 h-4 shrink-0 text-amber-400" />
                  <span>Payment Analytics</span>
                </button>
              </div>

              {/* Console Output Screen */}
              <div className="bg-slate-950 rounded-2xl p-4 border border-slate-800/80 font-mono text-[10.5px] text-slate-300 h-56 overflow-y-auto space-y-1.5 shadow-inner">
                {consoleLog.length === 0 && (
                  <div className="h-full flex flex-col items-center justify-center text-center text-slate-600 py-6">
                    <ListTodo className="w-8 h-8 opacity-40 mb-2" />
                    <p>SYSTEM IDLE</p>
                    <p className="text-[9px] mt-1 text-slate-700">Click a button above to run simulated telemetry.</p>
                  </div>
                )}
                
                {consoleLog.map((log, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -5 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="leading-relaxed border-b border-white/[0.02] pb-1.5"
                  >
                    {log}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
