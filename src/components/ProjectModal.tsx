"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { X, CheckCircle2, Zap, AlertTriangle, Lightbulb } from "lucide-react";
import Image from "next/image";
import type { Project } from "@/data/projects";

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    document.body.classList.add("modal-open");
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", handleEsc);
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[100] flex items-start justify-center bg-black/40 backdrop-blur-sm p-4 pt-[5vh] overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.97 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl mb-[5vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between p-6 pb-4 bg-white rounded-t-2xl border-b border-slate-100">
          <div>
            <span className="text-xs font-mono text-blue-600 font-semibold">
              PROJECT {project.number}
            </span>
            <h2 className="text-xl font-bold text-slate-900 mt-1">
              {project.title}
            </h2>
            <p className="text-sm text-slate-500 mt-0.5">
              {project.subtitle}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-100 transition-colors text-slate-400 hover:text-slate-600"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-8">
          <div className="flex flex-wrap gap-4 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-slate-400">기간</span>
              <span className="font-medium text-slate-700">{project.period}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-slate-400">팀</span>
              <span className="font-medium text-slate-700">{project.team}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-slate-400">역할</span>
              <span
                className={`font-medium px-2.5 py-0.5 rounded-full text-xs ${
                  project.roleBadge === "solo"
                    ? "bg-blue-50 text-blue-700"
                    : "bg-emerald-50 text-emerald-700"
                }`}
              >
                {project.role}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-red-50/60 border border-red-100/60">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle size={16} className="text-red-500" />
                <span className="text-sm font-semibold text-red-700">Problem</span>
              </div>
              <p className="text-sm text-red-900/80 leading-relaxed">
                {project.problem}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-blue-50/60 border border-blue-100/60">
              <div className="flex items-center gap-2 mb-2">
                <Lightbulb size={16} className="text-blue-500" />
                <span className="text-sm font-semibold text-blue-700">Solution</span>
              </div>
              <p className="text-sm text-blue-900/80 leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {project.architectureImage && (
            <div>
              <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-3">
                Architecture
              </h3>
              <div className="rounded-xl border border-slate-200 overflow-hidden bg-slate-50 p-2">
                <Image
                  src={project.architectureImage}
                  alt={`${project.title} architecture`}
                  width={800}
                  height={500}
                  className="w-full h-auto rounded-lg"
                />
              </div>
            </div>
          )}

          <div>
            <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-3">
              Tech Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 text-xs font-medium bg-slate-100 text-slate-700 rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-3">
              <Zap size={16} className="text-amber-500" />
              <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider">
                Key Highlights
              </h3>
            </div>
            <ul className="space-y-3">
              {project.highlights.map((item, i) => (
                <li
                  key={i}
                  className="flex gap-3 text-sm text-slate-600 leading-relaxed"
                >
                  <span className="text-blue-400 mt-0.5 shrink-0">▸</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle2 size={16} className="text-emerald-500" />
              <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider">
                Achievements
              </h3>
            </div>
            <ul className="space-y-2.5">
              {project.achievements.map((item, i) => (
                <li
                  key={i}
                  className="flex gap-3 text-sm text-slate-600 leading-relaxed"
                >
                  <span className="text-emerald-400 mt-0.5 shrink-0">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
