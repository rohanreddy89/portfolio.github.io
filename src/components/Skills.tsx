import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Sparkles, Terminal, Code2, Database, ChevronRight, Play } from 'lucide-react';
import { skills } from '../data';

interface SkillsProps {
  currentTheme: any;
}

// Simulated Code Sandboxes
const codeSandboxes = {
  Java: {
    title: 'Object-Oriented Webinar Session Builder',
    lang: 'java',
    code: `public class WebinarManager {
    private final List<Webinar> activeSessions = new ArrayList<>();

    public synchronized void scheduleWebinar(Webinar session) {
        if (session == null || session.getStartTime() == null) {
            throw new IllegalArgumentException("Invalid session schedule parameters");
        }
        activeSessions.add(session);
        System.out.printf("Successfully registered webinar: %s (Host: %s)\\n", 
            session.getTitle(), session.getSpeakerName());
    }
}`,
    output: `[JVM Sandbox] Compiling WebinarManager.java...
[JVM Sandbox] Build successful!
[JVM Sandbox] Output: Successfully registered webinar: Understanding WebRTC (Host: Rohan Reddy)`
  },
  Golang: {
    title: 'Concurrent WebRTC Client Stream Multiplexer',
    lang: 'go',
    code: `package main

import "fmt"

func streamReceiver(clientId string, streamChan chan string) {
    for msg := range streamChan {
        fmt.Printf("[LiveKit-Server] Routing audio/video packet to user: %s -> Payload: %s\\n", 
            clientId, msg)
    }
}

func main() {
    ch := make(chan string, 10)
    go streamReceiver("Client-KSR-892", ch)
    ch <- "SDP_HANDSHAKE_OK"
}`,
    output: `[Go Sandbox] Compiling multiplexer.go...
[Go Sandbox] Running binary thread pool...
[Go Sandbox] Output: [LiveKit-Server] Routing audio/video packet to user: Client-KSR-892 -> Payload: SDP_HANDSHAKE_OK`
  },
  SQL: {
    title: 'Relational Database Schema Setup for Exhibitions',
    lang: 'sql',
    code: `CREATE TABLE IF NOT EXISTS cultural_exhibitions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    region VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    fee DECIMAL(10, 2) DEFAULT 0.00,
    INDEX idx_region_category (region, category)
);

SELECT * FROM cultural_exhibitions 
WHERE region = 'Kerala' AND category = 'Dance';`,
    output: `[MySQL Console] Executing query block...
[MySQL Console] Rows affected: 1
[MySQL Console] Returned: 
+----+------------------------------------+--------+----------+------+
| id | title                              | region | category | fee  |
+----+------------------------------------+--------+----------+------+
| 1  | Kathakali Classical Dance Festival | Kerala | Dance    | 0.00 |
+----+------------------------------------+--------+----------+------+`
  }
};

export default function Skills({ currentTheme }: SkillsProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'programming' | 'tools' | 'analytics' | 'core'>('all');
  const [selectedSkill, setSelectedSkill] = useState<any>(skills[0]);
  
  // Sandbox State
  const [activeSandboxLang, setActiveSandboxLang] = useState<'Java' | 'Golang' | 'SQL'>('Java');
  const [sandboxOutput, setSandboxOutput] = useState('');
  const [isRunningSandbox, setIsRunningSandbox] = useState(false);

  const filteredSkills = skills.filter((sk) => {
    const matchesSearch = sk.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          sk.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || sk.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const runSandboxCode = () => {
    if (isRunningSandbox) return;
    setIsRunningSandbox(true);
    setSandboxOutput('Loading compiler environment...');
    
    setTimeout(() => {
      setSandboxOutput(codeSandboxes[activeSandboxLang].output);
      setIsRunningSandbox(false);
    }, 1000);
  };

  return (
    <section id="skills" className="py-20 bg-slate-50/50 relative overflow-hidden">
      {/* Decorative details */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-indigo-200/10 mix-blend-multiply filter blur-3xl opacity-30" />
      
      <div className="container mx-auto px-4 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest ${currentTheme.badge} inline-block mb-3`}>
            Technical Expertise
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Skills Inventory
          </h2>
          <p className="mt-4 text-slate-600 text-lg">
            Interact with Rohan's skills database and filter technologies by category.
          </p>
        </div>

        {/* Skills Explorer Center Column */}
        <div className="max-w-4xl mx-auto space-y-6">
          
          {/* Search and Category Filter Card */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
            <div className="relative">
              <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter skills (e.g. React, Spring Boot, MySQL)..."
                className="w-full pl-10 pr-4 py-3 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium bg-slate-50/50"
              />
            </div>

            {/* Categorical Buttons */}
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'all', label: 'All Skills' },
                { id: 'programming', label: 'Languages' },
                { id: 'tools', label: 'Frameworks' },
                { id: 'analytics', label: 'Analytics' },
                { id: 'core', label: 'Core Skills' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id as any)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200/50'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* List of Skills */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[440px] overflow-y-auto pr-2 pb-2">
            <AnimatePresence mode="popLayout">
              {filteredSkills.map((sk) => (
                <motion.div
                  key={sk.name}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  onClick={() => setSelectedSkill(sk)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer text-left ${
                    selectedSkill?.name === sk.name
                      ? `bg-slate-900 text-white border-slate-900 shadow-md`
                      : `bg-white hover:bg-slate-50 border-slate-200`
                  }`}
                >
                  <div className="flex justify-between items-center mb-2.5">
                    <span className="text-sm font-extrabold">{sk.name}</span>
                    <span className={`text-xs font-mono font-bold ${
                      selectedSkill?.name === sk.name ? 'text-indigo-400' : 'text-slate-500'
                    }`}>
                      {sk.level}%
                    </span>
                  </div>

                  {/* Progress Bar Container */}
                  <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r transition-all duration-500 ${currentTheme.primary}`}
                      style={{ width: `${sk.level}%` }}
                    />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {filteredSkills.length === 0 && (
              <div className="col-span-2 text-center py-10 text-slate-400 bg-white rounded-2xl border border-slate-200">
                No matching skills found in inventory.
              </div>
            )}
          </div>

          {/* Selected Skill Detail Sub-Panel */}
          {selectedSkill && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={selectedSkill.name}
              className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3 text-left"
            >
              <div className="flex items-center gap-2">
                <span className="text-indigo-600 font-bold">💡</span>
                <h4 className="text-sm font-extrabold text-slate-900 uppercase tracking-wide">
                  Knowledge Detail: {selectedSkill.name}
                </h4>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                {selectedSkill.description}
              </p>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-150 text-[11px] text-slate-500 leading-relaxed">
                <strong className="text-slate-700">Project Use-Case:</strong> {selectedSkill.useCase}
              </div>
            </motion.div>
          )}

        </div>
      </div>
    </section>
  );
}
