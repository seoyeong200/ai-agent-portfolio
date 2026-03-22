"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import ProjectModal from "./ProjectModal";
import { projects, type Project } from "@/data/projects";

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 bg-slate-50/70">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <p className="text-blue-600 font-semibold text-sm tracking-widest uppercase mb-3">
            Projects
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-4">
            AI Agent 프로젝트
          </h2>
          <p className="text-slate-500 text-lg mb-14 max-w-2xl">
            LangGraph 기반 에이전트 설계부터 품질 평가 체계 구축까지,
            AI 에이전트 개발의 전 과정을 다룬 프로젝트들입니다.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ScrollReveal key={project.id} delay={i * 0.1}>
              <button
                onClick={() => setSelected(project)}
                className="group w-full text-left p-6 rounded-2xl bg-white border border-slate-200/80 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-50/50 transition-all duration-300 cursor-pointer"
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="text-xs font-mono text-blue-600 font-bold">
                    {project.number}
                  </span>
                  <span
                    className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                      project.roleBadge === "solo"
                        ? "bg-blue-50 text-blue-600"
                        : "bg-emerald-50 text-emerald-600"
                    }`}
                  >
                    {project.roleBadge === "solo" ? "단독 개발" : "팀 개발"}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-400 mb-3">
                  {project.period}
                </p>
                <p className="text-sm text-slate-500 leading-relaxed mb-5 line-clamp-3">
                  {project.summary}
                </p>

                <div className="flex items-end justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {project.previewTech.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-2.5 py-1 bg-slate-100 text-slate-600 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-1 text-xs font-medium text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity shrink-0 ml-3">
                    자세히 보기
                    <ArrowUpRight size={14} />
                  </div>
                </div>
              </button>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <ProjectModal
            project={selected}
            onClose={() => setSelected(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
