"use client";

import { Workflow, Database, BarChart3, Cloud } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const competencies = [
  {
    icon: Workflow,
    title: "Agent Workflow Design",
    description:
      "LangGraph 기반 멀티스텝 워크플로우 설계, HITL 패턴 적용, 에이전트 자율 판단 로직 구현",
  },
  {
    icon: Database,
    title: "RAG & Knowledge Engineering",
    description:
      "하이브리드 검색, 메타데이터 증강, 동의어 사전 구축, OpenSearch 기반 다중 인덱스 설계",
  },
  {
    icon: BarChart3,
    title: "Evaluation & Quality",
    description:
      "LLM-as-a-Judge, ML/DL 기반 다각도 품질 평가, 정량적 데이터로 개선 방향 증명",
  },
  {
    icon: Cloud,
    title: "Production & Operations",
    description:
      "AWS 인프라 운영 (ECS, Bedrock, Redshift), Langfuse 모니터링, 배치 추론 최적화",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <p className="text-blue-600 font-semibold text-sm tracking-widest uppercase mb-3">
            About
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-6">
            AI 에이전트를 만드는 엔지니어
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed max-w-3xl mb-16">
            통계학과 컴퓨터과학을 기반으로, 데이터 파이프라인에서 AI 에이전트
            개발로 커리어를 확장해 왔습니다. Text2SQL, RAG, LLM 평가 등 AI
            에이전트의 핵심 기술을 실 서비스에 적용하며, 사용자에게 실질적
            가치를 전달하는 시스템을 설계하고 있습니다.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {competencies.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 0.1}>
              <div className="group p-6 rounded-2xl border border-slate-100 bg-white hover:border-blue-100 hover:shadow-lg hover:shadow-blue-50 transition-all duration-300">
                <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
                  <item.icon size={22} className="text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
