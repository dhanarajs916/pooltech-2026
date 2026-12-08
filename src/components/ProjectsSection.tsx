import { useState, useEffect } from 'react';
import { MapPin, X, ArrowRight, Droplets } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/pooltechData';
import Reveal from './Reveal';

interface ProjectsSectionProps {
  onRequestSimilar: (projectName: string) => void;
}

export default function ProjectsSection({ onRequestSimilar }: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [showSpecs, setShowSpecs] = useState(false);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section id="gallery" className="bg-white pt-6 pb-6 sm:pt-10 sm:pb-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <Reveal className="text-center max-w-2xl mx-auto">
          <h2 className="heading-who-we-are text-3xl sm:text-4xl tracking-tight text-balance inline-block">
            See The Amazing Work
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-800">
            Real Projects That Reflect Our Expertise, Quality, And Commitment To Excellence.
          </p>
        </Reveal>

        {/* Responsive 4-Column Capsule Showcase Grid */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 justify-items-center">
          {PROJECTS.map((project, idx) => (
            <Reveal
              key={project.id}
              delay={idx * 0.08}
              className="w-full max-w-[296px]"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                style={{
                  background: 'linear-gradient(180deg, #C5E6FF 0%, #FFFFFF 70.29%)',
                  borderRadius: '250px',
                }}
                className="group relative overflow-hidden w-full h-[495px] text-center flex flex-col items-center justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-xl cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008CE6]"
              >
                {/* Official Subtle Diagonal Texture Overlay */}
                <img
                  src="/assets/aistudio/amazing-work-cardbg_5e601ac7.png"
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
                />

                {/* Centered Title & Location with Even Padding */}
                <div className="relative z-10 w-full pt-12 pb-4 px-6 flex flex-col items-center justify-center text-center shrink-0 min-h-[150px]">
                  <h3 className="font-sans text-sm sm:text-[15px] font-bold uppercase tracking-wide text-slate-900 leading-snug text-balance">
                    {project.name}
                  </h3>
                  <p className="mt-1.5 text-sm font-normal text-slate-700">
                    {project.location}
                  </p>
                </div>

                {/* Vertical Oval Pool Photo Filled Both Sides & Bottom */}
                <div className="relative z-10 h-[345px] w-full rounded-t-[250px] overflow-hidden shrink-0">
                  {!imgErrors[project.id] ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setImgErrors((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className={`w-full h-full object-cover object-center transition-transform duration-300 ${
                        project.id === 'jabal-akhdar'
                          ? 'scale-[1.06] group-hover:scale-110'
                          : 'scale-[1.02] group-hover:scale-105'
                      }`}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-sky-500 to-sky-700 text-white p-6">
                      <Droplets className="w-8 h-8 mb-2 text-sky-100" aria-hidden="true" />
                      <span className="text-xs font-semibold">{project.name}</span>
                    </div>
                  )}
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        {/* Subtitle & Explore More Button */}
        <Reveal delay={0.12} className="mt-10 sm:mt-12 text-center">
          <p className="text-sm sm:text-base text-slate-800">
            Discover How Our Solutions Come Together Across Projects.
          </p>
          <button
            type="button"
            onClick={() => setShowSpecs((prev) => !prev)}
            aria-expanded={showSpecs}
            className="mt-4 inline-flex items-center justify-center px-7 py-2.5 rounded-lg border border-[#38A9F0] bg-white hover:bg-sky-50 text-[#008CE6] text-sm font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#008CE6]"
          >
            {showSpecs ? 'Hide Project Details' : 'Explore More'}
          </button>
        </Reveal>

        {/* Expanded Engineering Specifications Table */}
        {showSpecs && (
          <div className="mt-8 rounded-2xl border border-sky-100 bg-slate-50/70 overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-sky-100 bg-sky-50/80 text-slate-700 font-semibold">
                  <th className="py-3.5 px-5">Project</th>
                  <th className="py-3.5 px-5">Location</th>
                  <th className="py-3.5 px-5">System Type</th>
                  <th className="py-3.5 px-5">Filtration &amp; Hydraulics</th>
                  <th className="py-3.5 px-5 text-right">Year</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sky-100/80 text-slate-700">
                {PROJECTS.map((project) => (
                  <tr key={project.id} className="hover:bg-white transition-colors">
                    <td className="py-3.5 px-5 font-semibold text-slate-900">
                      {project.name}
                    </td>
                    <td className="py-3.5 px-5">{project.location}</td>
                    <td className="py-3.5 px-5">{project.category}</td>
                    <td className="py-3.5 px-5">{project.filtration}</td>
                    <td className="py-3.5 px-5 text-right tabular-nums font-medium">
                      {project.year}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid grid-cols-1 sm:grid-cols-12 items-stretch">
              <div className="sm:col-span-5 bg-sky-100 min-h-[220px]">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover scale-105"
                />
              </div>
              <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                        <span className="inline-flex items-center gap-1 text-[#008CE6]">
                          <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                          {selectedProject.location}
                        </span>
                        <span aria-hidden="true">/</span>
                        <span className="tabular-nums">{selectedProject.year}</span>
                      </div>
                      <h3
                        id="project-modal-title"
                        className="mt-1.5 font-display text-xl font-bold text-slate-900"
                      >
                        {selectedProject.name}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(null)}
                      aria-label="Close project details"
                      className="w-9 h-9 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 inline-flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <p className="mt-3 text-sm font-medium text-[#008CE6]">
                    {selectedProject.category}
                  </p>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {selectedProject.scope}
                  </p>
                  <div className="mt-4 pt-4 border-t border-slate-100">
                    <p className="text-xs font-semibold text-slate-900">
                      Filtration Architecture
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      {selectedProject.filtration}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const name = selectedProject.name;
                      setSelectedProject(null);
                      onRequestSimilar(name);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#008CE6] hover:bg-[#0076C4] text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Request Similar Pool</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
