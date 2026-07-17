import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Linkedin, Github, ExternalLink, Sparkles, Clock } from 'lucide-react';
import { personalInfo } from '../data';

interface HeroProps {
  currentTheme: any;
  onThemeChange: (themeId: string) => void;
  themes: any[];
}

export default function Hero({ currentTheme, onThemeChange, themes }: HeroProps) {
  const [localTime, setLocalTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      try {
        const options: Intl.DateTimeFormatOptions = {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        };
        const formatter = new Intl.DateTimeFormat('en-US', options);
        setLocalTime(formatter.format(new Date()));
      } catch (e) {
        setLocalTime(new Date().toLocaleTimeString());
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative pt-24 pb-16 md:py-32 overflow-hidden flex items-center justify-center min-h-[90vh]">
      {/* Dynamic Background Blobs */}
      <div className="absolute top-1/4 -left-12 w-72 h-72 md:w-96 md:h-96 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse duration-[8s] transition-colors"
        style={{ backgroundColor: currentTheme.accentColor }} />
      <div className="absolute bottom-1/4 -right-12 w-72 h-72 md:w-96 md:h-96 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse duration-[12s] bg-cyan-300" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Card (Left 7 Columns) */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              {/* Active Tag */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/65 shadow-xs border border-slate-200/50 text-xs font-semibold text-slate-700 backdrop-blur-md">
                <span className="flex h-2.5 w-2.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                Fresher | Open to Work
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
                Hi, I'm <br />
                <span className={`bg-gradient-to-r ${currentTheme.primary} bg-clip-text text-transparent block md:inline`}>
                  {personalInfo.name}
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl font-semibold text-slate-700">
                {personalInfo.title}
              </p>
              
              <p className="text-slate-600 text-base md:text-lg max-w-xl leading-relaxed font-normal">
                {personalInfo.tagline}
              </p>
            </motion.div>

            {/* Quick Stats Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg"
            >
              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/60 border border-slate-100 shadow-xs backdrop-blur-md">
                <div className={`p-2.5 rounded-xl bg-gradient-to-br ${currentTheme.primary} text-white`}>
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Location</p>
                  <p className="text-sm font-semibold text-slate-800">Andhra Pradesh, India</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/60 border border-slate-100 shadow-xs backdrop-blur-md">
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-indigo-500 to-sky-500 text-white">
                  <Clock className="w-5 h-5 animate-spin" style={{ animationDuration: '40s' }} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Local Time (IST)</p>
                  <p className="text-sm font-mono font-semibold text-slate-800">{localTime || 'Loading...'}</p>
                </div>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4 items-center"
            >
              <a
                href="#projects"
                className={`px-6 py-3.5 rounded-2xl bg-gradient-to-r ${currentTheme.primary} hover:opacity-95 text-white font-semibold text-sm shadow-md transition-all hover:-translate-y-0.5 flex items-center gap-2 cursor-pointer`}
                id="btn-view-projects"
              >
                <Sparkles className="w-4 h-4" />
                Interactive Project Simulator
              </a>
              <a
                href="#contact"
                className="px-6 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-850 text-white font-semibold text-sm shadow-md transition-all hover:-translate-y-0.5 flex items-center gap-2 cursor-pointer"
                id="btn-connect"
              >
                Let's Collaborate
              </a>
            </motion.div>
          </div>

          {/* Large Interactive Visual (Right 5 Columns) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, type: 'spring' }}
              className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 flex items-center justify-center"
            >
              {/* Animated rings */}
              <div className="absolute inset-0 border border-dashed border-slate-300 rounded-full animate-spin" style={{ animationDuration: '30s' }} />
              <div className="absolute inset-4 border border-indigo-400/20 rounded-full animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }} />
              <div className="absolute inset-10 border border-pink-400/20 rounded-full animate-spin" style={{ animationDuration: '45s' }} />
              
              {/* Central Glowing Shield / Digital Initials Avatar */}
              <div className={`absolute inset-16 rounded-full bg-gradient-to-tr ${currentTheme.primary} p-[3px] shadow-2xl`}>
                <div className="w-full h-full rounded-full bg-slate-900 flex flex-col items-center justify-center text-center p-4">
                  <span className="text-xs font-bold text-sky-400 tracking-widest font-mono uppercase mb-1">
                    PORTFOLIO
                  </span>
                  <span className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-200 to-pink-100 tracking-wider">
                    KSR
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono tracking-wider mt-2 px-2 py-0.5 rounded-full bg-slate-800">
                    CSE Graduate
                  </span>
                </div>
              </div>

              {/* Floating Orbiting Feature Badges */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                className="absolute top-0 right-4 px-3 py-1.5 rounded-xl bg-white border border-slate-100 shadow-md flex items-center gap-1.5 text-xs font-semibold text-slate-800"
              >
                <span className="text-amber-500">⚡</span> MERN Developer
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut', delay: 1 }}
                className="absolute bottom-6 left-0 px-3 py-1.5 rounded-xl bg-white border border-slate-100 shadow-md flex items-center gap-1.5 text-xs font-semibold text-slate-800"
              >
                <span className="text-indigo-500">📊</span> Power BI Specialist
              </motion.div>

              <motion.div
                animate={{ x: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut', delay: 0.5 }}
                className="absolute top-1/2 left-[-16px] px-3 py-1.5 rounded-xl bg-white border border-slate-100 shadow-md flex items-center gap-1.5 text-xs font-semibold text-slate-800"
              >
                <span className="text-emerald-500">⚙️</span> Go / Spring Boot
              </motion.div>
            </motion.div>

            {/* In-Hero Theme Picker Controller (Vibrant / Clean Theme) */}
            <div className="mt-8 px-5 py-4 rounded-3xl bg-white/70 border border-slate-200/50 shadow-lg backdrop-blur-md text-center">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">
                🎨 Theme Explorer
              </p>
              <div className="flex gap-3 justify-center">
                {themes.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => onThemeChange(t.id)}
                    className={`px-3.5 py-2 rounded-2xl text-xs font-semibold transition-all duration-300 flex items-center gap-1.5 ${
                      currentTheme.id === t.id
                        ? `bg-slate-900 text-white shadow-md scale-105`
                        : `bg-slate-100 hover:bg-slate-200 text-slate-700`
                    }`}
                    id={`theme-btn-${t.id}`}
                  >
                    <span className={`w-3 h-3 rounded-full bg-gradient-to-r ${t.primary}`} />
                    {t.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
