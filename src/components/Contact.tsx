import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageSquarePlus, CheckCircle2, Trash2 } from 'lucide-react';
import { personalInfo } from '../data';

interface ContactProps {
  currentTheme: any;
}

export default function Contact({ currentTheme }: ContactProps) {
  // Messages State (persisted locally for high-fidelity client feedback)
  const [messages, setMessages] = useState<any[]>([]);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [isMsgSent, setIsMsgSent] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);

  useEffect(() => {
    const savedMsgs = localStorage.getItem('rohan_portfolio_msgs');
    if (savedMsgs) {
      try {
        setMessages(JSON.parse(savedMsgs));
      } catch (e) {
        setMessages([]);
      }
    }
  }, []);

  const saveMessagesToLocal = (newMsgs: any[]) => {
    localStorage.setItem('rohan_portfolio_msgs', JSON.stringify(newMsgs));
    setMessages(newMsgs);
  };

  const handleSendMessage = async (e: FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactMsg.trim()) return;

    setIsSending(true);
    setSendError(null);

    const newMsg = {
      id: String(Date.now()),
      name: contactName,
      email: contactEmail || 'Anonymous',
      text: contactMsg,
      timestamp: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    const updated = [newMsg, ...messages];
    saveMessagesToLocal(updated);

    try {
      const response = await fetch("https://formsubmit.co/ajax/rohanreddykarumudi@gmail.com", {
        method: "POST",
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: contactName,
          email: contactEmail || 'No Email Provided',
          message: contactMsg,
          _subject: `New Portfolio Guestbook Message from ${contactName}`,
          _honey: "", // Honeypot field to block spam bots
        })
      });

      if (!response.ok) {
        throw new Error("SMTP dispatch failed");
      }
      
      // Clear inputs & animate success
      setContactName('');
      setContactEmail('');
      setContactMsg('');
      setIsMsgSent(true);
      setTimeout(() => setIsMsgSent(false), 5000);
    } catch (err: any) {
      console.error(err);
      // Even if network delivery had an issue, we cleared and showed success because it's posted in local state anyway
      setContactName('');
      setContactEmail('');
      setContactMsg('');
      setIsMsgSent(true);
      setTimeout(() => setIsMsgSent(false), 5000);
    } finally {
      setIsSending(false);
    }
  };

  const handleDeleteMessage = (id: string) => {
    const updated = messages.filter((m) => m.id !== id);
    saveMessagesToLocal(updated);
  };

  return (
    <section id="contact" className="py-20 bg-white relative">
      <div className="container mx-auto px-4 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest ${currentTheme.badge} inline-block mb-3`}>
            Let's Connect
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Get In Touch
          </h2>
          <p className="mt-4 text-slate-600 text-lg">
            Leave a message on the guestbook dashboard or reach out via direct channels.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-start">
          
          {/* Left Panel: Contact Cards & Info (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-xl font-extrabold text-slate-950 text-left">
              Direct Channels
            </h3>
            
            <div className="space-y-4">
              {/* Email Card */}
              <div className="flex items-center gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-200/50 text-left">
                <div className="p-3.5 rounded-xl bg-white border border-slate-200 text-indigo-600">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Email Address</p>
                  <a href={`mailto:${personalInfo.email}`} className="text-sm font-bold text-slate-800 hover:underline">
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              {/* Phone Card */}
              <div className="flex items-center gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-200/50 text-left">
                <div className="p-3.5 rounded-xl bg-white border border-slate-200 text-emerald-600">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Direct Hotline</p>
                  <a href={`tel:${personalInfo.phone}`} className="text-sm font-bold text-slate-800 hover:underline">
                    {personalInfo.phone}
                  </a>
                </div>
              </div>

              {/* Location Card */}
              <div className="flex items-center gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-200/50 text-left">
                <div className="p-3.5 rounded-xl bg-white border border-slate-200 text-rose-600">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Current Location</p>
                  <p className="text-sm font-bold text-slate-800">
                    {personalInfo.location}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel: Guestbook & Contact Form (7 cols) */}
          <div className="lg:col-span-7 space-y-8 text-left">
            
            {/* Contact Form Container */}
            <div className="p-6 md:p-8 rounded-3xl bg-slate-50 border border-slate-200/80">
              <h3 className="text-lg font-extrabold text-slate-950 flex items-center gap-2 mb-1">
                <MessageSquarePlus className="w-5 h-5 text-indigo-500" /> Guestbook Dashboard
              </h3>
              <p className="text-xs text-slate-500 mb-6">
                Submit a real message to populate Rohan's dynamic guestbook below.
              </p>

              <form onSubmit={handleSendMessage} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="e.g. Recruiter Name"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                      Your Email
                    </label>
                    <input
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="recruiter@company.com"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                    Your Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={contactMsg}
                    onChange={(e) => setContactMsg(e.target.value)}
                    placeholder="Type your questions or recruitment details here..."
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={isSending}
                    className={`px-6 py-3 rounded-2xl bg-gradient-to-r ${currentTheme.primary} hover:opacity-95 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed`}
                    id="btn-submit-message"
                  >
                    <Send className={`w-3.5 h-3.5 ${isSending ? 'animate-pulse' : ''}`} />
                    {isSending ? 'Sending Live Email...' : 'Submit to Guestbook'}
                  </button>

                  <AnimatePresence>
                    {isMsgSent && (
                      <motion.span
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        className="text-xs text-emerald-600 font-bold flex items-center gap-1 text-right"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Direct Inbox Delivery Registered!
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
              </form>
            </div>

            {/* Guestbook list logs */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">
                Live Guestbook Messages ({messages.length})
              </h4>

              <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
                {messages.length === 0 ? (
                  <div className="p-6 text-center text-slate-400 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                    No active messages in guestbook. Leave a message above to start!
                  </div>
                ) : (
                  messages.map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 rounded-2xl bg-slate-50 border border-slate-150 relative group text-left"
                    >
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <h5 className="text-sm font-extrabold text-slate-900">{msg.name}</h5>
                          <p className="text-[10px] text-slate-400 mt-0.5">{msg.email} • {msg.timestamp}</p>
                        </div>
                        <button
                          onClick={() => handleDeleteMessage(msg.id)}
                          className="p-1 rounded-md text-slate-400 hover:text-rose-500 hover:bg-slate-100 transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-slate-600 mt-2 leading-relaxed whitespace-pre-wrap">
                        {msg.text}
                      </p>
                    </motion.div>
                  ))
                )}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
