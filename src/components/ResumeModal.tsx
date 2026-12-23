import React, { useEffect, useState } from 'react';
import { X, Printer, Copy, Check, FileText } from 'lucide-react';
import {
  PERSONAL_INFO,
  EDUCATION_LIST,
  TECHNICAL_SKILLS,
  WORK_EXPERIENCE,
  LEADERSHIP_ACTIVITIES,
  PROJECTS,
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyMarkdown = () => {
    const md = `# DYSON CASTILLO
Edinburg, TX • ${PERSONAL_INFO.phone} • ${PERSONAL_INFO.email}

## EDUCATION
${EDUCATION_LIST.map(
  (e) => `**${e.institution}** — ${e.location}
${e.degree} | ${e.timing}${e.honors ? `\n${e.honors}` : ''}`
).join('\n\n')}

## TECHNICAL SKILLS
- **Languages:** ${TECHNICAL_SKILLS.languages.join(', ')}
- **Developer Tools:** ${TECHNICAL_SKILLS.tools.join(', ')}
- **Productivity & Certifications:** ${TECHNICAL_SKILLS.certifications.join(', ')}

## TECHNICAL PROJECTS
### Personal Portfolio & Responsive Web Projects
HTML5, CSS3, Bootstrap, Git — Edinburg, TX
- Designed and deployed responsive web interfaces emphasizing clean visual hierarchy, semantic layout, and structured grid design.
- Implemented version control workflows using Git and GitHub for continuous tracking, commit integrity, and change management.

### Database & Application Development Concepts
Python, SQL, Relational Design — Academic Coursework
- Implemented relational schema models and performed structured data retrieval and querying exercises using SQL.
- Developed modular applications focusing on object-oriented programming, data structures, and maintainable software patterns.

## WORK EXPERIENCE
${WORK_EXPERIENCE.map(
  (w) => `### ${w.organization} — ${w.location}
${w.role} | ${w.period}
${w.responsibilities.map((r) => `- ${r}`).join('\n')}`
).join('\n\n')}

## COMMUNITY SERVICE & LEADERSHIP
${LEADERSHIP_ACTIVITIES.map((l) => `- **${l.organization}:** ${l.description}`).join('\n')}
`;
    navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-4xl bg-white text-slate-900 rounded-2xl shadow-2xl overflow-hidden flex flex-col my-auto max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Control Bar with dark earthy aesthetic */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-3.5 bg-[#171b18] text-[#e8ece9] border-b border-[#28322a]">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#8fb59a]" />
            <span className="font-semibold text-sm font-sans">Dyson Castillo · Resume</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyMarkdown}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#222a24] hover:bg-[#2c362e] text-[#c0ccc4] rounded-lg transition-colors border border-[#313c34]"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#8fb59a]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy MD'}</span>
            </button>
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold bg-[#c2654b] hover:bg-[#b05840] text-white rounded-lg transition-colors shadow-sm"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-stone-400 hover:text-white rounded-lg hover:bg-[#222a24] transition-colors ml-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Document Body */}
        <div className="p-8 sm:p-12 overflow-y-auto print:p-0 print:overflow-visible font-resume text-slate-900 space-y-6 bg-white">
          {/* Header */}
          <div className="text-center border-b border-slate-300 pb-4">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-wide text-slate-950 uppercase font-resume">
              {PERSONAL_INFO.name}
            </h1>
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-[13px] text-slate-600 mt-2 font-resume">
              <span>{PERSONAL_INFO.location}</span>
              <span>•</span>
              <span>{PERSONAL_INFO.phone}</span>
              <span>•</span>
              <a href={`mailto:${PERSONAL_INFO.email}`} className="text-slate-700 hover:text-blue-700 hover:underline">
                {PERSONAL_INFO.email}
              </a>
            </div>
          </div>

          {/* Education */}
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-900 pb-0.5 mb-3 font-resume">
              Education
            </h2>
            <div className="space-y-3">
              {EDUCATION_LIST.map((edu, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row sm:items-baseline justify-between text-xs sm:text-[13px]">
                  <div>
                    <span className="font-bold text-slate-950">{edu.institution}</span>
                    <span className="text-slate-600"> — {edu.location}</span>
                    <div className="text-slate-800 italic mt-0.5">{edu.degree}</div>
                    {edu.honors && <div className="text-slate-600 mt-0.5">{edu.honors}</div>}
                  </div>
                  <span className="text-slate-600 text-xs whitespace-nowrap mt-1 sm:mt-0 font-medium">
                    {edu.timing}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Skills */}
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-900 pb-0.5 mb-3 font-resume">
              Technical Skills
            </h2>
            <div className="space-y-1.5 text-xs sm:text-[13px] text-slate-800">
              <div>
                <strong className="font-semibold text-slate-950">Languages:</strong> {TECHNICAL_SKILLS.languages.join(', ')}
              </div>
              <div>
                <strong className="font-semibold text-slate-950">Developer Tools:</strong> {TECHNICAL_SKILLS.tools.join(', ')}
              </div>
              <div>
                <strong className="font-semibold text-slate-950">Productivity & Certifications:</strong> {TECHNICAL_SKILLS.certifications.join(', ')}
              </div>
            </div>
          </section>

          {/* Technical Projects */}
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-900 pb-0.5 mb-3 font-resume">
              Technical Projects
            </h2>
            <div className="space-y-4 text-xs sm:text-[13px]">
              {/* Project 1 */}
              <div>
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                  <div>
                    <span className="font-bold text-slate-950 text-sm">
                      Personal Portfolio & Responsive Web Projects
                    </span>
                  </div>
                  <span className="text-slate-600 text-xs">Edinburg, TX</span>
                </div>
                <div className="text-slate-600 text-xs italic mt-0.5">
                  HTML5, CSS3, Bootstrap, Git
                </div>
                <ul className="mt-2 space-y-1 text-slate-700 list-disc list-outside pl-4 leading-relaxed">
                  <li>
                    Designed and deployed responsive web interfaces emphasizing clean visual hierarchy, semantic layout, and structured grid design.
                  </li>
                  <li>
                    Implemented version control workflows using Git and GitHub for continuous tracking, commit integrity, and change management.
                  </li>
                </ul>
              </div>

              {/* Project 2 */}
              <div>
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                  <div>
                    <span className="font-bold text-slate-950 text-sm">
                      Database & Application Development Concepts
                    </span>
                  </div>
                  <span className="text-slate-600 text-xs">Academic Coursework</span>
                </div>
                <div className="text-slate-600 text-xs italic mt-0.5">
                  Python, SQL, Relational Design
                </div>
                <ul className="mt-2 space-y-1 text-slate-700 list-disc list-outside pl-4 leading-relaxed">
                  <li>
                    Implemented relational schema models and performed structured data retrieval and querying exercises using SQL.
                  </li>
                  <li>
                    Developed modular applications focusing on object-oriented programming, data structures, and maintainable software patterns.
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Work Experience */}
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-900 pb-0.5 mb-3 font-resume">
              Work Experience
            </h2>
            <div className="space-y-4 text-xs sm:text-[13px]">
              {WORK_EXPERIENCE.map((job, idx) => (
                <div key={idx}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                    <div>
                      <span className="font-bold text-slate-950">{job.organization}</span>
                      <span className="text-slate-600"> — {job.location}</span>
                    </div>
                    <span className="text-slate-600 text-xs mt-0.5 sm:mt-0 font-medium">
                      {job.period}
                    </span>
                  </div>
                  <div className="italic text-slate-800 text-xs mt-0.5">{job.role}</div>

                  <ul className="mt-2 space-y-1 text-slate-700 list-disc list-outside pl-4 leading-relaxed">
                    {job.responsibilities.map((resp, rIdx) => (
                      <li key={rIdx}>{resp}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Community Service & Leadership */}
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-900 pb-0.5 mb-3 font-resume">
              Community Service & Leadership
            </h2>
            <div className="space-y-1.5 text-xs sm:text-[13px] text-slate-800">
              {LEADERSHIP_ACTIVITIES.map((act, idx) => (
                <div key={idx}>
                  <strong className="font-semibold text-slate-950">{act.organization}:</strong> {act.description}
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 bg-[#f2ede4] border-t border-[#ded6c8] flex items-center justify-between text-xs text-[#525a54] font-resume">
          <span>Resume · Dyson Castillo</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 font-medium text-[#171b18] hover:text-[#c2654b] transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
