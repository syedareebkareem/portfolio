"use client";

import React, { useState } from "react";
import { ArrowRight, ExternalLink, X, CheckCircle2 } from "lucide-react";
import { PROJECTS, ProjectItem } from "@/data/portfolio";
import { ProjectBannerIcon } from "./Icons";

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [showAllModal, setShowAllModal] = useState(false);

  return (
    <section
      id="projects"
      className="mx-auto max-w-[1140px] px-5 pt-12 pb-10 sm:px-8"
    >
      {/* Header row */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 text-[13.5px] font-semibold text-[#1D76D2]">
            <span className="inline-block h-[2px] w-5 rounded-full bg-[#1D76D2]" />
            <span>Featured Work</span>
          </div>
          <h2 className="mt-1 text-[30px] font-extrabold tracking-[-0.02em] text-[#111B2E] sm:text-[34px]">
            Projects
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setShowAllModal(true)}
          className="inline-flex cursor-pointer items-center gap-1.5 text-[14.5px] font-semibold text-[#1D76D2] transition-colors hover:text-[#124E96]"
        >
          <span>View All Projects</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* 3-card grid */}
      <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
        {PROJECTS.map((project) => (
          <article
            key={project.id}
            className="card-shadow hover:card-shadow-hover group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition-all duration-200 hover:-translate-y-0.5"
          >
            {/* Deep navy decorative header */}
            <div className="navy-card-gradient relative flex h-[132px] items-center justify-center overflow-hidden">
              <div
                className="pointer-events-none absolute -top-10 -right-10 h-44 w-44 rotate-12 rounded-3xl bg-white/[0.04]"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-16 -left-8 h-40 w-56 -rotate-12 rounded-full bg-[#3A84E8]/10"
                aria-hidden="true"
              />
              <div className="relative z-10 transition-transform duration-200 group-hover:scale-105">
                <ProjectBannerIcon type={project.icon} />
              </div>
            </div>

            {/* Card body */}
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-[19px] font-bold tracking-[-0.01em] text-[#131D30]">
                {project.title}
              </h3>

              <p className="mt-2 flex-1 text-[14px] leading-[1.6] text-[#4E5B71]">
                {project.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[#EBF3FD] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#2B68B0]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-5 pt-1">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-[13.5px] font-semibold text-[#1D76D2] transition-colors hover:text-[#114A8E]"
                >
                  <span>View Project</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Single project detail modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="navy-card-gradient relative flex items-center justify-between px-6 py-5 text-white">
              <div className="flex items-center gap-3">
                <ProjectBannerIcon type={selectedProject.icon} />
                <div>
                  <p className="text-xs font-semibold tracking-wider text-blue-200 uppercase">
                    Featured Project
                  </p>
                  <h3
                    id="project-modal-title"
                    className="text-xl font-bold text-white"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="rounded-full p-1.5 text-blue-100 hover:bg-white/10"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6">
              <p className="text-[14.5px] leading-relaxed text-slate-600">
                {selectedProject.longDescription}
              </p>

              <ul className="mt-4 space-y-2.5">
                {selectedProject.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[13.5px] text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D76D2]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[#EBF3FD] px-3 py-1 text-[12px] font-semibold text-[#2B68B0]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="cursor-pointer rounded-full px-4 py-2 text-[13.5px] font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Close
                </button>
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0E2448] px-5 py-2 text-[13.5px] font-semibold text-white hover:bg-[#16366B]"
                >
                  <span>Source on GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* All projects summary modal */}
      {showAllModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="all-projects-title"
          onClick={() => setShowAllModal(false)}
        >
          <div
            className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3
                  id="all-projects-title"
                  className="text-xl font-bold text-[#131D30]"
                >
                  All Featured Projects
                </h3>
                <p className="text-sm text-slate-500">
                  Select a project to inspect architecture & highlights
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAllModal(false)}
                className="rounded-full p-1.5 text-slate-500 hover:bg-slate-100"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              {PROJECTS.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => {
                    setShowAllModal(false);
                    setSelectedProject(project);
                  }}
                  className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-slate-200/80 p-4 text-left transition-colors hover:border-[#1D76D2]/40 hover:bg-[#F5F9FF]"
                >
                  <div>
                    <p className="font-bold text-[#131D30]">{project.title}</p>
                    <p className="mt-0.5 text-sm text-slate-600">
                      {project.description}
                    </p>
                  </div>
                  <ArrowRight className="ml-4 h-4 w-4 shrink-0 text-[#1D76D2]" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
