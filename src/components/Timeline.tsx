"use client";

import { Briefcase } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

interface TimelineEntry {
  company: string;
  department: string;
  position: string;
  period: string;
  current?: boolean;
  highlights: string[];
}

const entries: TimelineEntry[] = [
  {
    company: "IGAWorks (아이지에이웍스)",
    department: "IGAW 데이터팀",
    position: "팀원",
    period: "2026.01 ~ 현재",
    current: true,
    highlights: [
      "Claire AI Agent 고도화 개발 참여",
      "Claire 서비스 답변 검증기 파이프라인 설계 및 구현"
    ],
  },
  {
    company: "IGAWorks (아이지에이웍스)",
    department: "모바일인덱스 데이터사업부문 데이터개발팀",
    position: "팀원",
    period: "2024.11 ~ 2025.12",
    highlights: [
      "SCI Text2SQL AI Agent 서비스 설계 및 개발",
      "Atlas CDL 파이프라인 설계 및 구현 (AI 태깅 코어 패키지 단독 개발)",
      "SCI, MI 데이터 파이프라인 유지보수"
    ],
  },
  {
    company: "네이버웹툰 (NAVER WEBTOON)",
    department: "DataOps팀",
    position: "인턴",
    period: "2023.05 ~ 2023.11",
    highlights: [
      "W-Ads 광고 성과 데이터 ETL 파이프라인 개발 참여",
      "광고 성과 KPI 트래킹 대시보드 및 Data Mart 개발"
    ],
  },
];

export default function Timeline() {
  return (
    <section id="experience" className="py-24 bg-slate-50/70">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <p className="text-blue-600 font-semibold text-sm tracking-widest uppercase mb-3">
            Experience
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-4">
            경력
          </h2>
          <p className="text-slate-500 text-lg mb-14 max-w-2xl">
            데이터 분석에서 출발하여 데이터 엔지니어링, AI 에이전트 개발로 영역을 확장해 왔습니다.
          </p>
        </ScrollReveal>

        <div className="relative">
          <div className="absolute left-[19px] top-2 bottom-2 w-px bg-slate-200 md:left-1/2 md:-translate-x-px" />

          {entries.map((entry, i) => (
            <ScrollReveal key={i} delay={i * 0.12}>
              <div
                className={`relative flex flex-col md:flex-row gap-6 mb-12 last:mb-0 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 z-10">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                      entry.current
                        ? "bg-blue-600 border-blue-600 text-white"
                        : "bg-white border-slate-200 text-slate-400"
                    }`}
                  >
                    <Briefcase size={16} />
                  </div>
                </div>

                <div className="hidden md:block md:w-1/2" />

                <div
                  className={`ml-14 md:ml-0 md:w-1/2 ${
                    i % 2 === 0 ? "md:pl-10" : "md:pr-10"
                  }`}
                >
                  <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <h3 className="text-base font-bold text-slate-900">
                        {entry.company}
                      </h3>
                      {entry.current && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 bg-blue-50 text-blue-600 rounded-full uppercase">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-slate-500 mb-1">
                      {entry.department} · {entry.position}
                    </p>
                    <p className="text-xs text-slate-400 mb-3">
                      {entry.period}
                    </p>
                    <ul className="space-y-1.5">
                      {entry.highlights.map((h, j) => (
                        <li
                          key={j}
                          className="text-sm text-slate-600 flex gap-2"
                        >
                          <span className="text-blue-400 shrink-0">·</span>
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.3}>
          <div className="mt-16 text-center">
            <p className="text-sm text-slate-400">
              숙명여자대학교 · 통계학과 (1전공) + 컴퓨터과학부 (복수전공)
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
