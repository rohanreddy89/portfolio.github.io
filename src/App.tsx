import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sparkles, Briefcase, Code2, Award, GraduationCap, Mail, Home } from 'lucide-react';
import { themeOptions, personalInfo } from './data';

// Component Imports
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Education from './components/Education';
import Contact from './components/Contact';

export default function App() {
  const [activeThemeId, setActiveThemeId] = useState('cosmic');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const currentTheme = themeOptions.find((t) => t.id === activeThemeId) || themeOptions[0];

  // Monitor scroll positioning to update active navigation links
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'experience', 'projects', 'skills', 'certifications', 'education', 'contact'];
      const scrollPos = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'projects', label: 'Projects', icon: Sparkles },
    { id: 'skills', label: 'Skills', icon: Code2 },
    { id: 'certifications', label: 'Certifications', icon: Award },
    { id: 'education', label: 'Education', icon: GraduationCap },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans transition-colors duration-500 selection:bg-indigo-500 selection:text-white">
      
      {/* HEADER NAVIGATION */}
      <header className="fixed top-0 inset-x-0 h-16 bg-white/80 backdrop-blur-md border-b border-slate-200/50 z-40 flex items-center transition-all">
        <div className="container mx-auto px-4 flex items-center justify-between">
          
          {/* Logo / Monogram */}
          <a href="#home" className="flex items-center gap-2 group cursor-pointer" id="logo-link">
            <div className={`w-9 h-9 rounded-xl bg-gradient-to-tr ${currentTheme.primary} flex items-center justify-center text-white font-extrabold text-sm shadow-md`}>
              R
            </div>
            <div className="text-left">
              <span className="block text-sm font-black text-slate-900 leading-none group-hover:text-indigo-600 transition-colors">
                ROHAN REDDY
              </span>
              <span className="block text-[9px] text-slate-400 font-mono font-bold tracking-widest mt-0.5">
                PORTFOLIO
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                    isActive
                      ? `bg-slate-900 text-white shadow-sm`
                      : 'text-slate-500 hover:text-slate-950 hover:bg-slate-100'
                  }`}
                  id={`nav-link-${link.id}`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right Header Side: Quick Contact Action */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="#contact"
              className={`px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r ${currentTheme.primary} shadow-sm hover:opacity-95 transition-all cursor-pointer`}
              id="header-cta-btn"
            >
              Hire Rohan
            </a>
          </div>

          {/* Mobile menu trigger button */}
          <div className="flex lg:hidden items-center gap-3">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 hover:text-slate-900 focus:outline-none cursor-pointer"
              aria-label="Toggle mobile menu"
              id="btn-mobile-menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </header>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-16 inset-x-0 bg-white border-b border-slate-200 shadow-xl z-30 lg:hidden overflow-hidden"
            id="mobile-drawer-container"
          >
            <div className="px-4 py-6 space-y-3">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all ${
                      isActive
                        ? `bg-slate-900 text-white`
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    {link.label}
                  </a>
                );
              })}
              
              <div className="pt-4 border-t border-slate-100 flex flex-col gap-2">
                <a
                  href="#contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`w-full py-3.5 rounded-2xl text-center text-sm font-bold text-white bg-gradient-to-r ${currentTheme.primary} shadow-md`}
                >
                  Quick Contact
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CORE PAGES MOUNTING */}
      <main>
        {/* Home / Hero Section */}
        <Hero
          currentTheme={currentTheme}
          onThemeChange={setActiveThemeId}
          themes={themeOptions}
        />

        {/* Experience Section */}
        <Experience currentTheme={currentTheme} />

        {/* Projects Section */}
        <Projects currentTheme={currentTheme} />

        {/* Skills Section */}
        <Skills currentTheme={currentTheme} />

        {/* Certifications Section */}
        <Certifications currentTheme={currentTheme} />

        {/* Education Section */}
        <Education currentTheme={currentTheme} />

        {/* Contact Section */}
        <Contact currentTheme={currentTheme} />
      </main>

      {/* PORTFOLIO FOOTER */}
      <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-900 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-600/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="container mx-auto px-4 relative z-10 space-y-12">
          
          {/* Top Row Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 text-left">
            
            {/* Branding Column */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-lg bg-gradient-to-tr ${currentTheme.primary} flex items-center justify-center text-white font-extrabold text-xs`}>
                  R
                </div>
                <span className="text-md font-black text-white tracking-wider">
                  KARUMUDI SAI ROHAN REDDY
                </span>
              </div>
              <p className="text-xs text-slate-500 max-w-sm leading-relaxed">
                Computer Science and Engineering student with internship expertise configuring real-time audio/video networks and designing advanced data dashboard matrices.
              </p>
            </div>

            {/* Quick Link Navigation */}
            <div className="md:col-span-3 space-y-3">
              <h4 className="text-xs font-black text-white uppercase tracking-widest">
                Navigation
              </h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <a href="#home" className="hover:text-white transition-colors">Home</a>
                <a href="#experience" className="hover:text-white transition-colors">Experience</a>
                <a href="#projects" className="hover:text-white transition-colors">Projects</a>
                <a href="#skills" className="hover:text-white transition-colors">Skills</a>
                <a href="#certifications" className="hover:text-white transition-colors">Credentials</a>
                <a href="#contact" className="hover:text-white transition-colors">Contact</a>
              </div>
            </div>

            {/* Social Anchor Column */}
            <div className="md:col-span-4 space-y-3">
              <h4 className="text-xs font-black text-white uppercase tracking-widest">
                Interactive Repositories
              </h4>
              <div className="flex flex-col gap-2 text-xs">
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-indigo-400 transition-colors flex items-center gap-1.5"
                >
                  🔗 LinkedIn Profile
                </a>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-pink-400 transition-colors flex items-center gap-1.5"
                >
                  💻 GitHub Projects
                </a>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="hover:text-emerald-400 transition-colors flex items-center gap-1.5"
                >
                  ✉️ {personalInfo.email}
                </a>
              </div>
            </div>

          </div>

          {/* Bottom copyright row */}
          <div className="border-t border-slate-900 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
            <p>© 2026 Karumudi Sai Rohan Reddy. Built with clean, colorful React components.</p>
            <p className="font-mono">Tadepalli, Andhra Pradesh • India</p>
          </div>

        </div>
      </footer>

    </div>
  );
}
