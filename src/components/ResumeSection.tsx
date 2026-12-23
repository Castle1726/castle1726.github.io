import React from 'react';
import {
  GraduationCap,
  Briefcase,
  Wrench,
  Award,
  FileText,
  Calendar,
  MapPin,
  FolderGit2,
} from 'lucide-react';
import {
  EDUCATION_LIST,
  TECHNICAL_SKILLS,
  WORK_EXPERIENCE,
  LEADERSHIP_ACTIVITIES,
  PERSONAL_INFO,
} from '../data/portfolioData';

interface ResumeSectionProps {
  onOpenModal: () => void;
}

export const ResumeSection: React.FC<ResumeSectionProps> = ({ onOpenModal }) => {
  return (
    <section id="resume" className="py-12 md:py-16 border-t border-[#262e28] font-resume">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#8fb59a] mb-1.5">
              <span>Resume</span>
              <span className="text-[#515c55]">·</span>
              <span>Edinburg, TX</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#e8ece9] tracking-tight">
              Resume & Background
            </h2>
            <p className="text-[#9ea9a2] text-sm sm:text-base mt-1">
              Education, work experience, skills, and volunteer work.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onOpenModal}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-[#c2654b] hover:bg-[#b05840] transition-colors shadow-sm"
            >
              <FileText className="w-4 h-4" />
              <span>Print / Save PDF</span>
            </button>
          </div>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Education & Technical Skills & Community Service */}
          <div className="lg:col-span-5 space-y-6">
            {/* Education Card */}
            <div className="bg-[#1b201d] rounded-2xl border border-[#2a342d] p-6 shadow-sm">
              <div className="flex items-center gap-2.5 pb-4 mb-4 border-b border-[#262e28]">
                <div className="p-2 rounded-lg bg-[#243028] text-[#8fb59a] border border-[#314236]">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-[#e8ece9]">Education</h3>
              </div>

              <div className="space-y-5">
                {EDUCATION_LIST.map((edu, idx) => (
                  <div key={idx} className="relative pl-4 border-l-2 border-[#5c8268]/60">
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold text-[#e8ece9]">{edu.institution}</span>
                      <span className="text-xs text-[#8fb59a] font-medium mt-0.5">{edu.timing}</span>
                      <span className="text-xs text-[#c0ccc4] mt-1">{edu.degree}</span>
                      {edu.honors && (
                        <span className="text-xs text-[#9ea9a2] mt-1 italic">
                          ★ {edu.honors}
                        </span>
                      )}
                      <span className="text-[11px] text-[#78857c] mt-0.5">{edu.location}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Skills Card */}
            <div className="bg-[#1b201d] rounded-2xl border border-[#2a342d] p-6 shadow-sm">
              <div className="flex items-center gap-2.5 pb-4 mb-4 border-b border-[#262e28]">
                <div className="p-2 rounded-lg bg-[#30211c] text-[#d47c65] border border-[#452d26]">
                  <Wrench className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-[#e8ece9]">Technical Skills</h3>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <span className="text-[#9ea9a2] font-semibold uppercase tracking-wider text-[11px] block mb-2">
                    Languages
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {TECHNICAL_SKILLS.languages.map((lang) => (
                      <span
                        key={lang}
                        className="px-2.5 py-1 rounded-lg bg-[#141715] text-[#e8ece9] border border-[#2a342d] text-xs font-medium"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-[#9ea9a2] font-semibold uppercase tracking-wider text-[11px] block mb-2">
                    Developer Tools
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {TECHNICAL_SKILLS.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-2.5 py-1 rounded-lg bg-[#141715] text-[#c0ccc4] border border-[#2a342d] text-xs font-medium"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-[#9ea9a2] font-semibold uppercase tracking-wider text-[11px] block mb-2">
                    Productivity & Certifications
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {TECHNICAL_SKILLS.certifications.map((cert) => (
                      <span
                        key={cert}
                        className="px-2.5 py-1 rounded-lg bg-[#243028] text-[#8fb59a] border border-[#314236] text-xs font-medium"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Community Service & Leadership Card */}
            <div className="bg-[#1b201d] rounded-2xl border border-[#2a342d] p-6 shadow-sm">
              <div className="flex items-center gap-2.5 pb-4 mb-4 border-b border-[#262e28]">
                <div className="p-2 rounded-lg bg-[#243028] text-[#8fb59a] border border-[#314236]">
                  <Award className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-[#e8ece9]">Community Service & Leadership</h3>
              </div>

              <div className="space-y-3 text-xs">
                {LEADERSHIP_ACTIVITIES.map((item, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-[#141715] border border-[#2a342d]">
                    <span className="font-semibold text-[#e8ece9] block mb-1">{item.organization}</span>
                    <span className="text-[#c0ccc4] leading-relaxed">{item.description}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Work Experience & Technical Projects */}
          <div className="lg:col-span-7 space-y-6">
            {/* Work Experience */}
            <div className="bg-[#1b201d] rounded-2xl border border-[#2a342d] p-6 sm:p-7 shadow-sm">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#262e28]">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-[#30211c] text-[#d47c65] border border-[#452d26]">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <h3 className="text-base font-bold text-[#e8ece9]">Work Experience</h3>
                </div>
                <span className="text-xs text-[#8fb59a] font-medium">Operations Staff</span>
              </div>

              <div className="space-y-7">
                {WORK_EXPERIENCE.map((exp, idx) => (
                  <div key={idx} className="relative pl-5 border-l-2 border-[#334238]">
                    <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-[#8fb59a]" />

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                      <div>
                        <h4 className="text-base font-semibold text-[#e8ece9]">{exp.organization}</h4>
                        <div className="text-sm font-medium text-[#d47c65] mt-0.5">
                          {exp.role}
                        </div>
                      </div>
                      <div className="flex flex-col sm:items-end text-xs text-[#9ea9a2]">
                        <span className="flex items-center gap-1 font-medium">
                          <Calendar className="w-3.5 h-3.5 text-[#78857c]" />
                          {exp.period}
                        </span>
                        <span className="flex items-center gap-1 text-[11px] text-[#78857c] mt-0.5">
                          <MapPin className="w-3 h-3 text-[#78857c]" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <ul className="mt-3 space-y-1.5 text-xs text-[#c0ccc4] leading-relaxed list-disc list-outside pl-4">
                      {exp.responsibilities.map((resp, rIdx) => (
                        <li key={rIdx}>{resp}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Projects Summary */}
            <div className="bg-[#1b201d] rounded-2xl border border-[#2a342d] p-6 sm:p-7 shadow-sm">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#262e28]">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-[#243028] text-[#8fb59a] border border-[#314236]">
                    <FolderGit2 className="w-4 h-4" />
                  </div>
                  <h3 className="text-base font-bold text-[#e8ece9]">Technical Projects</h3>
                </div>
              </div>

              <div className="space-y-6 text-xs">
                {/* Project 1 */}
                <div className="border-l-2 border-[#d47c65]/60 pl-4">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                    <span className="font-semibold text-sm text-[#e8ece9]">
                      Personal Portfolio & Responsive Web Projects
                    </span>
                    <span className="text-xs text-[#9ea9a2]">Edinburg, TX</span>
                  </div>
                  <div className="text-xs text-[#8fb59a] mt-0.5 italic">
                    HTML5, CSS3, Bootstrap, Git
                  </div>
                  <ul className="mt-2 space-y-1 text-[#c0ccc4] list-disc list-outside pl-4 leading-relaxed">
                    <li>
                      Designed and deployed responsive web interfaces emphasizing clean visual hierarchy, semantic layout, and structured grid design.
                    </li>
                    <li>
                      Implemented version control workflows using Git and GitHub for continuous tracking, commit integrity, and change management.
                    </li>
                  </ul>
                </div>

                {/* Project 2 */}
                <div className="border-l-2 border-[#5c8268]/60 pl-4">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                    <span className="font-semibold text-sm text-[#e8ece9]">
                      Database & Application Development Concepts
                    </span>
                    <span className="text-xs text-[#9ea9a2]">Academic Coursework</span>
                  </div>
                  <div className="text-xs text-[#8fb59a] mt-0.5 italic">
                    Python, SQL, Relational Design
                  </div>
                  <ul className="mt-2 space-y-1 text-[#c0ccc4] list-disc list-outside pl-4 leading-relaxed">
                    <li>
                      Implemented relational schema models and performed structured data retrieval and querying exercises using SQL.
                    </li>
                    <li>
                      Developed modular applications focusing on object-oriented programming, data structures, and maintainable software patterns.
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#262e28] flex items-center justify-between text-xs text-[#9ea9a2]">
                <span>Contact: {PERSONAL_INFO.email}</span>
                <button
                  onClick={onOpenModal}
                  className="text-[#d47c65] hover:text-[#ebb0a2] font-semibold transition-colors"
                >
                  View Full PDF Sheet →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
