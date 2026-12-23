import React, { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { Cpu, Wrench, ExternalLink, ChevronDown, ChevronUp, Play, Layers, Download } from 'lucide-react';
import { LogicGateSimulator } from './demos/LogicGateSimulator';
import { TransparentChassisSimulator } from './demos/TransparentChassisSimulator';
import { FightingGameShowcase } from './FightingGameShowcase';

type FilterCategory = 'All' | 'Academic Coursework' | 'Web Development' | 'Hardware Mod' | 'Game Development';

export const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All');
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);

  const filterTabs: { label: FilterCategory; count: number }[] = [
    { label: 'All', count: PROJECTS.length },
    {
      label: 'Academic Coursework',
      count: PROJECTS.filter((p) => p.category === 'Academic Coursework' || p.category === 'Coursework').length,
    },
    {
      label: 'Web Development',
      count: PROJECTS.filter((p) => p.category === 'Web Development').length,
    },
    {
      label: 'Hardware Mod',
      count: PROJECTS.filter((p) => p.category === 'Hardware Mod').length,
    },
    {
      label: 'Game Development',
      count: PROJECTS.filter((p) => p.category === 'Game Development').length,
    },
  ];

  const filteredProjects = selectedCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) => {
        if (selectedCategory === 'Academic Coursework') {
          return p.category === 'Academic Coursework' || p.category === 'Coursework';
        }
        return p.category === selectedCategory;
      });

  const getBadgeStyle = (category: Project['category']) => {
    switch (category) {
      case 'Academic Coursework':
      case 'Coursework':
        return 'bg-[#29202f] text-[#b69cd1] border-[#3e2e48]';
      case 'Web Development':
        return 'bg-[#1b2920] text-[#8fb59a] border-[#293d30]';
      case 'Hardware Mod':
        return 'bg-[#30281b] text-[#dbaf6c] border-[#4a3d28]';
      case 'Game Development':
        return 'bg-[#32201b] text-[#d47c65] border-[#4c2d25]';
      default:
        return 'bg-[#202522] text-[#c0ccc4] border-[#2f3833]';
    }
  };

  const toggleExpand = (projectId: string) => {
    setExpandedProjectId((prev) => (prev === projectId ? null : projectId));
  };

  return (
    <section id="projects" className="py-12 md:py-16 border-t border-[#262e28]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#8fb59a] mb-1.5">
              <span>Projects & Coursework</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#e8ece9] tracking-tight font-display">
              Projects
            </h2>
            <p className="text-[#9ea9a2] text-sm sm:text-base mt-1">
              Coursework, hardware builds, and personal projects.
            </p>
          </div>

          {/* Active project count note */}
          <div className="text-xs font-mono text-[#9ea9a2] flex items-center gap-2">
            <Layers className="w-3.5 h-3.5 text-[#8fb59a]" />
            <span>
              Showing {filteredProjects.length} of {PROJECTS.length} projects
            </span>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mb-8 flex flex-wrap items-center gap-2 p-1.5 bg-[#171d19] rounded-2xl border border-[#2b352e]">
          {filterTabs.map((tab) => {
            const isActive = selectedCategory === tab.label;
            return (
              <button
                key={tab.label}
                onClick={() => setSelectedCategory(tab.label)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-[#243028] text-[#8fb59a] border border-[#3e5243] font-semibold shadow-sm'
                    : 'text-[#9ea9a2] hover:text-[#e8ece9] hover:bg-[#1f2621]'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md ${
                    isActive
                      ? 'bg-[#1b251f] text-[#b4d6be]'
                      : 'bg-[#141715] text-[#717b75]'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => {
            const isExpanded = expandedProjectId === project.id;

            return (
              <div
                key={project.id}
                className={`bg-[#1b201d] rounded-2xl border transition-all duration-300 p-6 sm:p-7 flex flex-col justify-between shadow-sm group ${
                  isExpanded
                    ? 'border-[#8fb59a]/50 ring-1 ring-[#8fb59a]/30 md:col-span-2'
                    : 'border-[#2a342d] hover:border-[#3d4b42]'
                }`}
              >
                <div>
                  {/* Top Category Badge & Inline Demo Trigger */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`inline-block px-2.5 py-1 rounded-lg text-xs font-semibold border ${getBadgeStyle(
                        project.category
                      )}`}
                    >
                      {project.category}
                    </span>

                    {/* Inline Toggle Buttons */}
                    {project.id === 'fighting-game' && (
                      <div className="flex items-center gap-1.5">
                        <a
                          href="/game-java8.jar"
                          download="game-java8.jar"
                          className="text-xs font-mono px-2 py-1 rounded-lg text-[#8fb59a] hover:text-[#b4d6be] bg-[#1a251f] hover:bg-[#22322a] border border-[#2b3e32] flex items-center gap-1 transition-colors"
                          title="Download Java 8 JAR directly (117 KB)"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Download className="w-3 h-3" />
                          <span className="hidden sm:inline">JAR</span>
                        </a>
                        <button
                          onClick={() => toggleExpand(project.id)}
                          className={`text-xs font-mono px-2.5 py-1 rounded-lg flex items-center gap-1.5 transition-colors ${
                            isExpanded
                              ? 'bg-[#c2654b] text-white font-semibold'
                              : 'text-[#d47c65] hover:text-[#ebb0a2] bg-[#241c19] hover:bg-[#2d221e] border border-[#3e2822]'
                          }`}
                        >
                          <Play className="w-3 h-3 fill-current" />
                          <span>{isExpanded ? 'Hide Game' : 'Play / Demo (JAR & Video)'}</span>
                          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    )}

                    {project.id === 'digital-systems-labs' && (
                      <button
                        onClick={() => toggleExpand(project.id)}
                        className={`text-xs font-mono px-2.5 py-1 rounded-lg flex items-center gap-1.5 transition-colors ${
                          isExpanded
                            ? 'bg-[#5c8268] text-white font-semibold'
                            : 'text-[#8fb59a] hover:text-[#b4d6be] bg-[#1a251f] hover:bg-[#22322a] border border-[#2b3e32]'
                        }`}
                      >
                        <Cpu className="w-3.5 h-3.5" />
                        <span>{isExpanded ? 'Hide Circuit' : 'Test Circuit Simulator'}</span>
                        {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>
                    )}

                    {project.id === 'transparent-lcd-mod' && (
                      <button
                        onClick={() => toggleExpand(project.id)}
                        className={`text-xs font-mono px-2.5 py-1 rounded-lg flex items-center gap-1.5 transition-colors ${
                          isExpanded
                            ? 'bg-[#a37936] text-white font-semibold'
                            : 'text-[#dbaf6c] hover:text-[#f3caa0] bg-[#292218] hover:bg-[#342a1d] border border-[#443623]'
                        }`}
                      >
                        <Wrench className="w-3.5 h-3.5" />
                        <span>{isExpanded ? 'Hide Notes' : 'View Build Notes'}</span>
                        {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="text-lg sm:text-xl font-bold text-[#e8ece9] group-hover:text-[#d47c65] transition-colors font-display">
                    {project.title}
                  </h3>

                  {/* Subtitle if available */}
                  {project.skillsSubtitle && (
                    <div className="text-xs font-mono font-medium text-[#8fb59a] mt-1">
                      {project.skillsSubtitle}
                    </div>
                  )}

                  {/* Main Description */}
                  {project.id !== 'database-application-concepts' && (
                    <p className="text-sm text-[#c0ccc4] mt-2.5 leading-relaxed">
                      {project.description}
                    </p>
                  )}

                  {/* Bullet Points */}
                  {project.bulletPoints && project.bulletPoints.length > 0 && (
                    <ul className="mt-3 space-y-2 text-xs sm:text-sm text-[#c0ccc4] leading-relaxed list-disc list-outside pl-4">
                      {project.bulletPoints.map((point, idx) => (
                        <li key={idx} className="pl-1">
                          {point}
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Inline Expanded Demo / Video (Right here under the project without scrolling up!) */}
                  {isExpanded && (
                    <div className="mt-6 pt-6 border-t border-[#262e28] animate-in fade-in duration-300">
                      {project.id === 'fighting-game' && <FightingGameShowcase />}
                      {project.id === 'digital-systems-labs' && <LogicGateSimulator />}
                      {project.id === 'transparent-lcd-mod' && <TransparentChassisSimulator />}
                    </div>
                  )}
                </div>

                {/* Bottom Actions & Tags */}
                <div className="pt-5 mt-5 border-t border-[#262e28] flex flex-col gap-3">
                  {/* GitHub link button if project has repository */}
                  {project.githubUrl && (
                    <div className="flex items-center justify-between">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8fb59a] hover:text-[#b4d6be] transition-colors"
                      >
                        <span>View GitHub Repository</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-mono text-[#9ea9a2] bg-[#141715] border border-[#2a342d] px-2.5 py-1 rounded-lg"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
