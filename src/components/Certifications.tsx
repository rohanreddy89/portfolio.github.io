import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, Award, FileCheck2, ExternalLink, X, ShieldCheck } from 'lucide-react';
import { certifications } from '../data';

interface CertificationsProps {
  currentTheme: any;
}

export default function Certifications({ currentTheme }: CertificationsProps) {
  const [selectedCert, setSelectedCert] = useState<any | null>(null);

  return (
    <section id="certifications" className="py-20 bg-white relative">
      <div className="container mx-auto px-4 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest ${currentTheme.badge} inline-block mb-3`}>
            Professional Credentials
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Industry Certifications
          </h2>
          <p className="mt-4 text-slate-600 text-lg">
            Certified expertise in cloud systems, analytics integrations, and advanced artificial intelligence technologies.
          </p>
        </div>

        {/* Certifications Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {certifications.map((cert) => {
            return (
              <motion.div
                key={cert.id}
                whileHover={{ y: -6, scale: 1.01 }}
                onClick={() => setSelectedCert(cert)}
                className="relative p-6 rounded-3xl bg-slate-50 border border-slate-200/60 hover:border-slate-350 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between h-56 text-left"
              >
                {/* Branding Accent Top */}
                <div className="flex justify-between items-start">
                  <div className={`p-3 rounded-2xl bg-white border border-slate-200/50 shadow-2xs`}>
                    <Award className={`w-6 h-6 ${
                      cert.color === 'amber' ? 'text-amber-500' : cert.color === 'sky' ? 'text-sky-500' : 'text-indigo-500'
                    }`} />
                  </div>
                  <span className="text-[10px] font-extrabold tracking-wider text-slate-400 uppercase bg-slate-100 px-2 py-1 rounded-md">
                    Verified ID
                  </span>
                </div>

                {/* Info Center */}
                <div>
                  <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1">
                    {cert.issuer}
                  </p>
                  <h3 className="text-md font-extrabold text-slate-950 leading-snug">
                    {cert.title}
                  </h3>
                </div>

                {/* Footer details */}
                <div className="flex justify-between items-center border-t border-slate-200/50 pt-4 mt-2">
                  <span className="text-xs text-slate-500 font-medium">
                    Issued: {cert.date}
                  </span>
                  <span className="text-[11px] font-bold text-slate-700 flex items-center gap-1 hover:underline">
                    Inspect 🔍
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Certificate Modal Viewer */}
        <AnimatePresence>
          {selectedCert && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
              id="certificate-modal-overlay"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 md:p-10 max-w-2xl w-full relative overflow-hidden"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedCert(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-all cursor-pointer"
                  id="btn-close-cert-modal"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Certificate Border decoration */}
                <div className="absolute inset-4 border-2 border-dashed border-slate-200 rounded-2xl pointer-events-none" />

                {/* Certificate content */}
                <div className="text-center space-y-6 pt-4">
                  
                  {/* Stamp Seal Logo */}
                  <div className="flex justify-center">
                    <div className="w-16 h-16 rounded-full bg-amber-50 border border-amber-300 flex items-center justify-center text-amber-500 shadow-inner relative animate-pulse">
                      <FileCheck2 className="w-8 h-8" />
                      <div className="absolute inset-0.5 border border-dashed border-amber-200 rounded-full" />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <p className="text-[10px] font-extrabold tracking-widest text-slate-400 uppercase">
                      OFFICIAL CREDENTIAL VERIFICATION
                    </p>
                    <h4 className="text-2xl font-extrabold text-slate-900">
                      Certificate of Achievement
                    </h4>
                  </div>

                  <p className="text-sm text-slate-500 font-medium">
                    This is proudly presented and verified to certify that
                  </p>

                  <div>
                    <h3 className="text-3xl font-black text-slate-950 tracking-tight underline decoration-indigo-500 decoration-wavy decoration-2 underline-offset-8">
                      KARUMUDI SAI ROHAN REDDY
                    </h3>
                  </div>

                  <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
                    has successfully satisfied all rigorous syllabus thresholds and certification criteria issued by <strong>{selectedCert.issuer}</strong> to be designated as:
                  </p>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-150 max-w-md mx-auto">
                    <h5 className="text-sm font-black text-slate-900 uppercase tracking-wide">
                      {selectedCert.title}
                    </h5>
                  </div>

                  {/* Issuer and ID info */}
                  <div className="grid grid-cols-2 gap-4 max-w-md mx-auto border-t border-slate-100 pt-5 text-left text-xs font-medium text-slate-500">
                    <div>
                      <p className="text-[9px] font-bold uppercase text-slate-400">Verification ID</p>
                      <p className="font-mono text-slate-800 font-bold mt-0.5">{selectedCert.credentialId}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[9px] font-bold uppercase text-slate-400">Date Issued</p>
                      <p className="text-slate-800 font-bold mt-0.5">{selectedCert.date}</p>
                    </div>
                  </div>

                  <div className="pt-2 flex justify-center gap-1.5 items-center text-xs text-emerald-600 font-bold bg-emerald-50 max-w-fit mx-auto px-4 py-1.5 rounded-full border border-emerald-200">
                    <ShieldCheck className="w-4 h-4 shrink-0" /> Signed & Secured in Cloud Registry
                  </div>

                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
