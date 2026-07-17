import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, CheckCircle2, Ticket, Search, Filter, Calendar, Tv, Users, Send, Check, MapPin } from 'lucide-react';
import { projects } from '../data';

interface ProjectsProps {
  currentTheme: any;
}

// Mock Data for Cultural Simulator
const culturalEvents = [
  { id: '1', title: 'Kathakali Classical Dance Festival', region: 'Kerala', category: 'Dance', fee: 'Free', date: 'Oct 12, 2026', image: '🎨' },
  { id: '2', title: 'Taj Mahal Architecture & History Tour', region: 'Uttar Pradesh', category: 'Heritage', fee: '₹200', date: 'Nov 05, 2026', image: '🏛️' },
  { id: '3', title: 'Spices of Malabar Gastronomy Workshop', region: 'Kerala', category: 'Culinary', fee: '₹350', date: 'Dec 18, 2026', image: '🌶️' },
  { id: '4', title: 'Holi Festival of Colors Virtual Gala', region: 'Pan-India', category: 'Festival', fee: 'Free', date: 'Mar 24, 2026', image: '🌸' },
];

export default function Projects({ currentTheme }: ProjectsProps) {
  const [selectedProject, setSelectedProject] = useState<string>(projects[0].id);
  const [activeTab, setActiveTab] = useState<'details' | 'simulation'>('details');

  // Cultural Simulator State
  const [culturalSearch, setCulturalSearch] = useState('');
  const [culturalFilter, setCulturalFilter] = useState('All');
  const [bookingEvent, setBookingEvent] = useState<any | null>(null);
  const [bookingName, setBookingName] = useState('');
  const [generatedTicket, setGeneratedTicket] = useState<any | null>(null);

  // Webinar Simulator State
  const [webinars, setWebinars] = useState<any[]>([
    { id: '1', title: 'Understanding WebRTC & LiveKit', host: 'Rohan Reddy', category: 'Backend', attendees: 142 },
    { id: '2', title: 'Spring Boot Security & JWT', host: 'Rohan Reddy', category: 'Security', attendees: 98 },
  ]);
  const [newWebinarTitle, setNewWebinarTitle] = useState('');
  const [newWebinarCategory, setNewWebinarCategory] = useState('Backend');
  const [activeWebinarRoom, setActiveWebinarRoom] = useState<any | null>(null);
  const [chatMessages, setChatMessages] = useState<any[]>([
    { user: 'Amit Sharma', text: 'Hi everyone! Excited to learn about WebRTC.' },
    { user: 'Sneha Patel', text: 'Does Spring Boot support LiveKit integrations?' },
  ]);
  const [chatInput, setChatInput] = useState('');

  // Handle Booking Ticket
  const handleBookTicket = (e: FormEvent) => {
    e.preventDefault();
    if (!bookingName.trim()) return;
    const ticketId = `KSR-CULT-${Math.floor(Math.random() * 90000) + 10000}`;
    setGeneratedTicket({
      id: ticketId,
      eventName: bookingEvent.title,
      region: bookingEvent.region,
      date: bookingEvent.date,
      attendee: bookingName,
    });
  };

  // Handle Add Webinar
  const handleAddWebinar = (e: FormEvent) => {
    e.preventDefault();
    if (!newWebinarTitle.trim()) return;
    const newW = {
      id: String(webinars.length + 1),
      title: newWebinarTitle,
      host: 'Rohan Reddy (You)',
      category: newWebinarCategory,
      text: '', // matching signature if needed
      attendees: Math.floor(Math.random() * 50) + 10,
    };
    setWebinars([...webinars, newW]);
    setNewWebinarTitle('');
  };

  // Handle Send Chat
  const handleSendChat = (e: FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const userMsg = { user: 'Guest User', text: chatInput };
    setChatMessages(prev => [...prev, userMsg]);
    setChatInput('');

    // Simulated Rohan reply after 1 sec
    setTimeout(() => {
      setChatMessages(prev => [
        ...prev,
        {
          user: 'Rohan Reddy (Speaker)',
          text: `Great question! We address that in the architecture design. Feel free to clone the code on GitHub!`
        }
      ]);
    }, 1200);
  };

  const filteredEvents = culturalEvents.filter(evt => {
    const matchesSearch = evt.title.toLowerCase().includes(culturalSearch.toLowerCase()) ||
                          evt.region.toLowerCase().includes(culturalSearch.toLowerCase());
    const matchesCategory = culturalFilter === 'All' || evt.category === culturalFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <section id="projects" className="py-20 bg-slate-50/50 relative overflow-hidden">
      {/* Mesh grid background details */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30" />

      <div className="container mx-auto px-4 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest ${currentTheme.badge} inline-block mb-3`}>
            Projects & Prototypes
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Academic & Full-Stack Innovations
          </h2>
          <p className="mt-4 text-slate-600 text-lg">
            Explore polished project cards alongside dynamic interactive simulators representing real full-stack architecture modules Rohan designed.
          </p>
        </div>

        {/* Project Selector Bar */}
        <div className="flex flex-wrap justify-center gap-4 mb-10 max-w-xl mx-auto">
          {projects.map((proj) => (
            <button
              key={proj.id}
              onClick={() => {
                setSelectedProject(proj.id);
                setActiveTab('details');
                setGeneratedTicket(null);
                setBookingEvent(null);
                setActiveWebinarRoom(null);
              }}
              className={`flex-1 min-w-[200px] px-6 py-4 rounded-2xl text-sm font-bold transition-all duration-300 ${
                selectedProject === proj.id
                  ? `bg-slate-900 text-white shadow-lg scale-[1.02]`
                  : `bg-white hover:bg-slate-100 text-slate-700 shadow-xs border border-slate-200/50`
              }`}
              id={`proj-btn-${proj.id}`}
            >
              {proj.title}
            </button>
          ))}
        </div>

        {/* Project Display Box */}
        <div className="max-w-5xl mx-auto">
          {projects.map((proj) => {
            if (proj.id !== selectedProject) return null;
            return (
              <motion.div
                key={proj.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="bg-white rounded-3xl border border-slate-200/80 shadow-xl overflow-hidden"
              >
                {/* Tabs selection: Details vs Simulation */}
                <div className="flex border-b border-slate-200 bg-slate-50/50">
                  <button
                    onClick={() => setActiveTab('details')}
                    className={`flex-1 py-4 text-sm font-bold flex items-center justify-center gap-2 border-b-2 transition-all ${
                      activeTab === 'details'
                        ? `border-slate-900 text-slate-950 bg-white`
                        : `border-transparent text-slate-500 hover:text-slate-800`
                    }`}
                  >
                    📝 Architectural Specifications
                  </button>
                  <button
                    onClick={() => setActiveTab('simulation')}
                    className={`flex-1 py-4 text-sm font-bold flex items-center justify-center gap-2 border-b-2 transition-all ${
                      activeTab === 'simulation'
                        ? `border-slate-900 text-slate-950 bg-white`
                        : `border-transparent text-slate-500 hover:text-slate-800`
                    }`}
                    id="btn-simulation-tab"
                  >
                    ⚡ Live Functional Simulator
                  </button>
                </div>

                {/* Content Box */}
                <div className="p-6 md:p-8">
                  {activeTab === 'details' ? (
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                      {/* Left: Info Text */}
                      <div className="md:col-span-7 space-y-6">
                        <div>
                          <p className="text-xs font-bold text-indigo-600 uppercase tracking-wider mb-1">
                            {proj.subtitle}
                          </p>
                          <h3 className="text-2xl font-extrabold text-slate-950">
                            {proj.title}
                          </h3>
                        </div>

                        <p className="text-slate-600 leading-relaxed text-base">
                          {proj.description}
                        </p>

                        <div className="space-y-3">
                          <h4 className="text-sm font-bold text-slate-850 uppercase tracking-wide">
                            Core Engineering Responsibilities
                          </h4>
                          <ul className="space-y-2.5">
                            {proj.bullets.map((bullet, index) => (
                              <li key={index} className="flex items-start gap-2.5 text-sm text-slate-600">
                                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Right: Technical Badges & UI Outline */}
                      <div className="md:col-span-5 flex flex-col justify-between space-y-6 bg-slate-50 p-6 rounded-2xl border border-slate-150">
                        <div className="space-y-4">
                          <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
                            Development Stack & Tools
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {proj.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 shadow-2xs"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="border-t border-slate-200 pt-6 space-y-4">
                          <p className="text-xs font-bold text-slate-500 uppercase">
                            SIMULATOR INFORMATION
                          </p>
                          <div className="p-4 rounded-xl bg-amber-50/40 border border-amber-200/50 text-xs text-amber-900 leading-relaxed space-y-2">
                            <span className="font-bold flex items-center gap-1.5 text-amber-800">
                              <Sparkles className="w-3.5 h-3.5" /> Interactive Playpen
                            </span>
                            To demonstrate Rohan's coding outcomes, we compiled interactive models of this project! Click the <strong>Live Functional Simulator</strong> tab to run the app directly in your browser.
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* SIMULATION SCREEN */
                    <div>
                      {/* Indian Cultural Platform Simulator */}
                      {proj.id === 'cultural-management' && (
                        <div className="space-y-8" id="cultural-simulator-container">
                          <div className="bg-slate-50 p-4 md:p-6 rounded-2xl border border-slate-200">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                              <div>
                                <h4 className="text-lg font-bold text-slate-900 flex items-center gap-1.5">
                                  <span>🏛️</span> Indian Cultural Catalog Search
                                </h4>
                                <p className="text-xs text-slate-500 mt-1">
                                  Filtering database schema matching catalog selections
                                </p>
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {['All', 'Heritage', 'Dance', 'Culinary', 'Festival'].map((cat) => (
                                  <button
                                    key={cat}
                                    onClick={() => setCulturalFilter(cat)}
                                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                                      culturalFilter === cat
                                        ? `bg-slate-900 text-white`
                                        : `bg-white hover:bg-slate-100 text-slate-700 border border-slate-200`
                                    }`}
                                  >
                                    {cat}
                                  </button>
                                ))}
                              </div>
                            </div>

                            {/* Search bar */}
                            <div className="relative mb-6">
                              <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                              <input
                                type="text"
                                value={culturalSearch}
                                onChange={(e) => setCulturalSearch(e.target.value)}
                                placeholder="Search by name or Indian state (e.g. Kerala, Holi)..."
                                className="w-full pl-10 pr-4 py-3 text-sm rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                              />
                            </div>

                            {/* Events List */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              {filteredEvents.map((evt) => (
                                <div
                                  key={evt.id}
                                  className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-2xs hover:shadow-xs transition-all flex justify-between items-center"
                                >
                                  <div className="flex items-center gap-3">
                                    <span className="text-3xl">{evt.image}</span>
                                    <div>
                                      <h5 className="text-sm font-bold text-slate-900">{evt.title}</h5>
                                      <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                                        <MapPin className="w-3 h-3 shrink-0" /> {evt.region} • <Calendar className="w-3 h-3 shrink-0" /> {evt.date}
                                      </p>
                                    </div>
                                  </div>
                                  <div className="text-right">
                                    <span className="block text-xs font-bold text-slate-800 mb-1.5">{evt.fee}</span>
                                    <button
                                      onClick={() => {
                                        setBookingEvent(evt);
                                        setGeneratedTicket(null);
                                      }}
                                      className={`px-3 py-1.5 rounded-lg text-[11px] font-bold text-white bg-indigo-600 hover:bg-indigo-700 transition-all cursor-pointer`}
                                    >
                                      Select
                                    </button>
                                  </div>
                                </div>
                              ))}
                              {filteredEvents.length === 0 && (
                                <p className="col-span-2 text-center text-slate-500 py-6 text-sm">
                                  No items found in cultural catalog. Try searching 'Kerala' or 'Heritage'.
                                </p>
                              )}
                            </div>
                          </div>

                          {/* Booking Area */}
                          <AnimatePresence>
                            {bookingEvent && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="border border-slate-200 rounded-2xl overflow-hidden bg-slate-50/50 p-6 space-y-6"
                              >
                                <div className="flex justify-between items-center border-b border-slate-200 pb-3">
                                  <h4 className="font-extrabold text-slate-900 text-sm">
                                    🎟️ Reservation Pass Generator: {bookingEvent.title}
                                  </h4>
                                  <button
                                    onClick={() => setBookingEvent(null)}
                                    className="text-xs font-bold text-slate-400 hover:text-slate-600"
                                  >
                                    Cancel
                                  </button>
                                </div>

                                {!generatedTicket ? (
                                  <form onSubmit={handleBookTicket} className="space-y-4 max-w-md">
                                    <div>
                                      <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                                        Attendee Full Name
                                      </label>
                                      <input
                                        type="text"
                                        required
                                        value={bookingName}
                                        onChange={(e) => setBookingName(e.target.value)}
                                        placeholder="Enter your name (e.g. John Doe)"
                                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                      />
                                    </div>
                                    <button
                                      type="submit"
                                      className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-xs cursor-pointer"
                                    >
                                      Generate Official Ticket
                                    </button>
                                  </form>
                                ) : (
                                  <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="max-w-md mx-auto rounded-2xl bg-slate-900 text-white p-5 border-2 border-indigo-500/30 shadow-2xl space-y-4 relative overflow-hidden"
                                  >
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/10 rounded-full blur-2xl" />
                                    
                                    <div className="flex justify-between items-start border-b border-white/10 pb-3">
                                      <div>
                                        <p className="text-[9px] font-extrabold tracking-widest text-indigo-400 uppercase">
                                          CULTURAL RESERVE PASS
                                        </p>
                                        <h5 className="font-extrabold text-sm mt-0.5">Indian Cultural Management</h5>
                                      </div>
                                      <Ticket className="w-6 h-6 text-indigo-400 shrink-0" />
                                    </div>

                                    <div className="space-y-3">
                                      <div>
                                        <p className="text-[10px] text-slate-400 font-medium">Event Name</p>
                                        <p className="text-xs font-bold text-white">{generatedTicket.eventName}</p>
                                      </div>

                                      <div className="grid grid-cols-2 gap-2">
                                        <div>
                                          <p className="text-[10px] text-slate-400 font-medium">State / Region</p>
                                          <p className="text-xs font-bold text-slate-200">{generatedTicket.region}</p>
                                        </div>
                                        <div>
                                          <p className="text-[10px] text-slate-400 font-medium">Official Date</p>
                                          <p className="text-xs font-bold text-slate-200">{generatedTicket.date}</p>
                                        </div>
                                      </div>

                                      <div className="border-t border-dashed border-white/10 pt-3 flex justify-between items-center">
                                        <div>
                                          <p className="text-[10px] text-slate-400 font-medium">Attendee</p>
                                          <p className="text-xs font-bold text-indigo-300">{generatedTicket.attendee}</p>
                                        </div>
                                        <div className="text-right">
                                          <p className="text-[9px] font-mono text-slate-500">ID: {generatedTicket.id}</p>
                                        </div>
                                      </div>
                                    </div>

                                    {/* Mock QR section */}
                                    <div className="pt-2 flex justify-center border-t border-white/5">
                                      <div className="p-1.5 bg-white rounded-lg">
                                        <div className="w-16 h-16 bg-slate-900 flex flex-wrap gap-[2.5px] p-[2px] overflow-hidden" style={{ width: '64px', height: '64px' }}>
                                          {Array.from({ length: 49 }).map((_, i) => (
                                            <div
                                              key={i}
                                              className={`w-1.5 h-1.5 rounded-2xs ${(i % 3 === 0 || i % 7 === 1) && i % 5 !== 0 ? 'bg-indigo-400' : 'bg-transparent'}`}
                                            />
                                          ))}
                                        </div>
                                      </div>
                                    </div>
                                  </motion.div>
                                )}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      )}

                      {/* Educational Webinar Platform Simulator */}
                      {proj.id === 'webinar-platform' && (
                        <div className="space-y-6" id="webinar-simulator-container">
                          {!activeWebinarRoom ? (
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                              {/* Left side: Webinars Scheduled List */}
                              <div className="md:col-span-7 bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-4">
                                <h4 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                                  <Tv className="w-4 h-4 text-emerald-500" /> Scheduled Webinars (Live Database Mock)
                                </h4>
                                <div className="space-y-3">
                                  {webinars.map((w) => (
                                    <div
                                      key={w.id}
                                      className="p-4 rounded-xl bg-white border border-slate-150 shadow-2xs hover:border-emerald-300 transition-all flex justify-between items-center"
                                    >
                                      <div>
                                        <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[10px] font-bold text-emerald-700">
                                          {w.category}
                                        </span>
                                        <h5 className="text-sm font-extrabold text-slate-900 mt-1.5">{w.title}</h5>
                                        <p className="text-xs text-slate-500 mt-0.5">Speaker: {w.host}</p>
                                      </div>
                                      <div className="text-right space-y-2">
                                        <span className="text-xs text-slate-500 flex items-center justify-end gap-1">
                                          <Users className="w-3.5 h-3.5 text-slate-400" /> {w.attendees}
                                        </span>
                                        <button
                                          onClick={() => {
                                            setActiveWebinarRoom(w);
                                            setChatMessages([
                                              { user: 'Sneha Patel', text: 'Does Spring Boot support custom LiveKit servers?' },
                                              { user: 'Amit Sharma', text: 'Yes, looking forward to the WebRTC overview.' },
                                            ]);
                                          }}
                                          className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white transition-all cursor-pointer"
                                        >
                                          Enter Studio
                                        </button>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              {/* Right side: Add Webinar Form */}
                              <div className="md:col-span-5 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                                <form onSubmit={handleAddWebinar} className="space-y-4">
                                  <h4 className="text-sm font-bold text-slate-800">
                                    📅 Schedule New Workshop
                                  </h4>

                                  <div>
                                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">
                                      Workshop Title
                                    </label>
                                    <input
                                      type="text"
                                      required
                                      value={newWebinarTitle}
                                      onChange={(e) => setNewWebinarTitle(e.target.value)}
                                      placeholder="e.g. Advanced Golang Concurrency"
                                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500 text-slate-800 font-semibold"
                                    />
                                  </div>

                                  <div>
                                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">
                                      Domain Category
                                    </label>
                                    <select
                                      value={newWebinarCategory}
                                      onChange={(e) => setNewWebinarCategory(e.target.value)}
                                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500 text-slate-700 font-semibold"
                                    >
                                      <option value="Backend">Backend & Systems</option>
                                      <option value="Security">Security & Cryptography</option>
                                      <option value="WebRTC">Real-time WebRTC</option>
                                      <option value="Data Analytics">Data Analytics</option>
                                    </select>
                                  </div>

                                  <button
                                    type="submit"
                                    className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-all cursor-pointer"
                                  >
                                    Register Workshop (Mock Post)
                                  </button>
                                </form>
                              </div>
                            </div>
                          ) : (
                            /* Live Room Mock */
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-slate-950 rounded-2xl p-4 border border-slate-800 text-white">
                              {/* Left: Video Simulator (7 cols) */}
                              <div className="md:col-span-7 flex flex-col justify-between bg-slate-900 rounded-xl p-4 min-h-[300px] border border-slate-800">
                                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                                  <span className="text-[10px] font-mono tracking-wider text-emerald-400 font-bold uppercase flex items-center gap-1">
                                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping shrink-0" />
                                    LIVE STUDIO FEED
                                  </span>
                                  <button
                                    onClick={() => setActiveWebinarRoom(null)}
                                    className="text-xs text-slate-400 hover:text-white"
                                  >
                                    Leave Studio
                                  </button>
                                </div>

                                {/* Slide Simulator Visual */}
                                <div className="my-6 text-center py-4 px-2">
                                  <div className="max-w-md mx-auto bg-slate-950 p-4 rounded-xl border border-white/10 space-y-3 shadow-inner">
                                    <span className="px-2 py-0.5 rounded-md bg-emerald-950 text-[9px] text-emerald-300 border border-emerald-800 font-mono">
                                      SLIDE #4 - system architecture
                                    </span>
                                    <h6 className="text-sm font-bold text-white">{activeWebinarRoom.title}</h6>
                                    <p className="text-[11px] text-slate-400">
                                      Connecting React UI clients to high-availability Java Spring and MySQL databases.
                                    </p>
                                    <div className="flex justify-center items-center gap-2 text-slate-500 font-mono text-[9px] pt-2">
                                      <span className="px-1.5 py-0.5 rounded bg-slate-900 text-indigo-300">React Client</span>
                                      <span>→</span>
                                      <span className="px-1.5 py-0.5 rounded bg-slate-900 text-amber-300">REST API</span>
                                      <span>→</span>
                                      <span className="px-1.5 py-0.5 rounded bg-slate-900 text-emerald-300">Spring Service</span>
                                    </div>
                                  </div>
                                </div>

                                <div className="flex justify-between items-center text-xs text-slate-400 border-t border-white/5 pt-2">
                                  <span>Host: <strong>{activeWebinarRoom.host}</strong></span>
                                  <span className="flex items-center gap-1 font-mono">
                                    <Users className="w-3.5 h-3.5 text-emerald-400" /> {activeWebinarRoom.attendees + chatMessages.length} connected
                                  </span>
                                </div>
                              </div>

                              {/* Right: Simulated Chat Room (5 cols) */}
                              <div className="md:col-span-5 flex flex-col justify-between bg-slate-900 rounded-xl p-4 border border-slate-800 max-h-[350px]">
                                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-widest border-b border-white/5 pb-2 mb-2">
                                  💬 Interactive Q&A Feed
                                </h4>

                                <div className="flex-1 overflow-y-auto space-y-3 pr-1 py-2 text-xs">
                                  {chatMessages.map((msg, idx) => (
                                    <div key={idx} className="space-y-0.5">
                                      <span className={`font-bold block ${
                                        msg.user.includes('Rohan') ? 'text-emerald-400' : 'text-slate-300'
                                      }`}>
                                        {msg.user}
                                      </span>
                                      <p className="text-slate-400 leading-normal">{msg.text}</p>
                                    </div>
                                  ))}
                                </div>

                                <form onSubmit={handleSendChat} className="flex gap-1.5 border-t border-white/5 pt-2.5">
                                  <input
                                    type="text"
                                    required
                                    value={chatInput}
                                    onChange={(e) => setChatInput(e.target.value)}
                                    placeholder="Ask speaker a question..."
                                    className="flex-1 bg-slate-950 text-xs px-3 py-2 rounded-lg border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                                  />
                                  <button
                                    type="submit"
                                    className="p-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer"
                                  >
                                    <Send className="w-3.5 h-3.5" />
                                  </button>
                                </form>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
