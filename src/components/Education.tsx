import { GraduationCap, Landmark, Calendar, Award } from 'lucide-react';
import { educationList } from '../data';

interface EducationProps {
  currentTheme: any;
}

export default function Education({ currentTheme }: EducationProps) {
  return (
    <section id="education" className="py-20 bg-slate-50/50 relative overflow-hidden">
      {/* Background grids */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20" />

      <div className="container mx-auto px-4 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest ${currentTheme.badge} inline-block mb-3`}>
            Academic Milestones
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Education Timeline
          </h2>
          <p className="mt-4 text-slate-600 text-lg">
            Solid foundations in computer systems, logical engineering, and analytical problem-solving.
          </p>
        </div>

        {/* Timeline List */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 gap-8 relative">
          
          {/* Vertical joining bar */}
          <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-0.5 bg-slate-200 hidden md:block" />

          {educationList.map((edu, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div
                key={edu.institution}
                className={`flex flex-col md:flex-row md:items-center relative ${
                  isEven ? 'md:flex-row-reverse' : ''
                }`}
              >
                
                {/* Visual Circle Marker */}
                <div className="absolute left-6 md:left-1/2 md:transform md:-translate-x-1/2 w-10 h-10 rounded-full bg-white border-2 border-slate-300 shadow-md flex items-center justify-center z-10">
                  <GraduationCap className={`w-5 h-5 ${currentTheme.accent}`} />
                </div>

                {/* Panel spacer columns */}
                <div className="w-full md:w-1/2 pl-14 md:pl-0 md:px-8">
                  <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-xs hover:shadow-md transition-all text-left space-y-3 relative overflow-hidden">
                    
                    {/* Corner badge overlay */}
                    <div className="absolute top-0 right-0 w-24 h-24 bg-slate-50/50 rounded-bl-full pointer-events-none flex items-start justify-end p-4">
                      <Award className="w-5 h-5 text-slate-300" />
                    </div>

                    <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wide text-indigo-600">
                      <Calendar className="w-3.5 h-3.5 shrink-0" /> {edu.period}
                    </span>

                    <h3 className="text-lg font-extrabold text-slate-900 leading-tight">
                      {edu.institution}
                    </h3>

                    <h4 className="text-sm font-semibold text-slate-700">
                      {edu.degree}
                    </h4>

                    {edu.details && (
                      <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                        {edu.details}
                      </p>
                    )}

                  </div>
                </div>

                {/* Dummy blank layout container on the opposite side to balance timeline */}
                <div className="w-full md:w-1/2 hidden md:block" />

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
