"use client";

import ScrollReveal from "./ScrollReveal";

interface SkillCategory {
  name: string;
  skills: string[];
}

const categories: SkillCategory[] = [
  {
    name: "LLM & AI Framework",
    skills: [
      "LangGraph",
      "LangChain",
      "Amazon Bedrock",
      "Claude (Sonnet / Haiku)",
      "Titan Embedding",
      "LiteLLM",
      "MCP",
      "Prompt Engineering",
    ],
  },
  {
    name: "RAG & Search",
    skills: [
      "OpenSearch",
      "kNN / Hybrid Search",
      "Vector Embedding",
      "TF-IDF",
      "Metadata Augmentation",
      "Synonym Dictionary",
    ],
  },
  {
    name: "Evaluation & Monitoring",
    skills: [
      "Langfuse",
      "LLM-as-a-Judge",
      "Execution Accuracy",
      "Scikit-learn",
      "DistilBERT",
      "Confusion Matrix",
      "A/B Testing",
    ],
  },
  {
    name: "Infrastructure & Data",
    skills: [
      "AWS (ECS, Redshift, S3)",
      "Airflow",
      "Docker",
      "MySQL",
      "CTAS / boto3",
      "Bedrock Batch",
    ],
  },
  {
    name: "Application & UI",
    skills: [
      "FastAPI",
      "Streamlit",
      "Chainlit",
      "Superset",
      "Python",
      "Git",
    ],
  },
  {
    name: "Web Scraping",
    skills: [
      "Playwright",
      "Selenium",
      "Undetected ChromeDriver",
    ],
  },
];

export default function TechStack() {
  return (
    <section id="skills" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <p className="text-blue-600 font-semibold text-sm tracking-widest uppercase mb-3">
            Skills
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-4">
            기술 스택
          </h2>
          <p className="text-slate-500 text-lg mb-14 max-w-2xl">
            AI 에이전트 개발에 필요한 기술들을 실 서비스에 적용한 경험이
            있습니다.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, i) => (
            <ScrollReveal key={category.name} delay={i * 0.08}>
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider">
                  {category.name}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-sm bg-slate-50 text-slate-600 rounded-lg border border-slate-100 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 transition-colors cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
