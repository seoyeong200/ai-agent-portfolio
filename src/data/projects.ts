export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  period: string;
  team: string;
  role: string;
  roleBadge: "solo" | "team";
  summary: string;
  problem: string;
  solution: string;
  architectureImage: string;
  techStack: string[];
  previewTech: string[];
  highlights: string[];
  achievements: string[];
}

export const projects: Project[] = [
  {
    id: "sci-text2sql",
    number: "01",
    title: "SCI Text2SQL AI Agent",
    subtitle: "자연어 기반 데이터 접근 AI 에이전트",
    period: "2025.01 ~ 2025.06 (6개월)",
    team: "MI 부문 데이터팀 2명",
    role: "전체 설계 및 개발 단독 수행",
    roleBadge: "solo",
    summary:
      "비개발 직군의 실무자가 자연어로 데이터를 탐색할 수 있는 Text2SQL 에이전트. 기존 3~7일 소요되던 데이터 요청을 실시간으로 전환하고, 요청서 기반 분석 자동화까지 확장.",
    problem:
      "사내 데이터 요청이 전담팀을 거쳐 3~7일 소요 → 탐색적 분석이 불가능하고, 실무자의 사고 흐름이 끊기는 구조적 문제",
    solution:
      "LangGraph 기반 Text2SQL 에이전트를 설계하여 자연어 질의 → SQL 생성 → 결과 반환 파이프라인을 구축. 대화형(단일 Q&A)과 포맷형(요청서 파싱 → HIL 기반 분석 디자인 → 병렬 쿼리 생성 → Superset 대시보드 자동 생성)의 2모드 아키텍처로 확장.",
    architectureImage: "/images/sci_workflow.png",
    techStack: [
      "LangGraph",
      "LangChain",
      "Bedrock Sonnet 3.7",
      "Bedrock Haiku 3.7",
      "Bedrock Titan Embedding",
      "OpenSearch",
      "RAG (Hybrid Search)",
      "Chainlit",
      "Streamlit",
      "MCP Server",
      "CTAS",
      "Superset API",
      "boto3",
    ],
    previewTech: ["LangGraph", "RAG", "Bedrock", "MCP"],
    highlights: [
      "LangGraph 10회 반복 고도화: Base → Retrieve → 모듈화 → 질문 재구조화 → 실행시간 최적화 → 피드백 노드 → 의도 파악 고도화 → MCP 도입 → Prompt Manager",
      "3종 RAG 인덱스 구축 (question / sample_query / schema) + Hybrid Search (kNN)",
      "Human Feedback 시스템: check_history 노드에서 no_history / best_answer / no_best_answer 3가지 케이스 분기",
      "포맷형 자동화: 요청서 파싱(Google Sheet/xlsx/pdf) → JSON → HIL 기반 분석 디자인 → 병렬 쿼리 생성 → CTAS → Superset 대시보드 자동 생성",
      "MCP 서버로 Google Play Store에서 package_name 정확 매칭",
    ],
    achievements: [
      "데이터 접근 시간 3~7일 → 실시간 전환",
      "비개발 직군의 자연어 데이터 탐색 환경 구축",
      "부문 대표 발표 → 하반기 정식 프로젝트 에스컬레이션",
      "서비스 기획팀 상위기획안 작성 완료",
    ],
  },
  {
    id: "claire",
    number: "02",
    title: "Claire AI Agent",
    subtitle: "Data Analyst AI 에이전트 개발 참여 및 고도화",
    period: "2025.01 ~ 현재",
    team: "DFN 부문 데이터팀 4명",
    role: "개발 참여 및 고도화",
    roleBadge: "team",
    summary:
      "정식 서비스로 런칭된 Data Analyst AI 에이전트. 복잡한 질문을 분석·분해하여 병렬 처리하는 멀티스텝 워크플로우를 갖추고, 약 2,000건의 질문-답변 레코드를 운영 중.",
    problem:
      "복잡한 데이터 분석 질문에 대해 정확한 SQL을 생성하면서도, 질문의 모호성과 복잡성을 체계적으로 처리하는 워크플로우가 필요",
    solution:
      "ComplexQuestionWorkflow와 SimpleQuestionWorkflow의 2계층 구조로 질문 정제(refine) → 의도/모호성/복잡도 분석(analyze) → HITL → 질문 분할(split) → 병렬 SQL 생성 파이프라인 구현.",
    architectureImage: "/images/claire_workflow.png",
    techStack: [
      "LangGraph",
      "LangChain",
      "Bedrock Sonnet 4",
      "Bedrock Haiku 3.7",
      "LiteLLM",
      "Langfuse",
      "FastAPI",
      "AWS ECS",
      "OpenSearch",
      "MySQL",
      "Redshift",
      "Bedrock Titan Embedding",
    ],
    previewTech: ["LangGraph", "Langfuse", "FastAPI", "ECS"],
    highlights: [
      "ComplexQuestionWorkflow: get_context → RefineQuestion → AnalyzeQuestion (intent / ambiguity / complexity) → HITL → split_question → 병렬 SimpleQuestionWorkflow",
      "SimpleQuestionWorkflow: get_relevant_tables + get_relevant_sample_queries → generate_query → validate_query → handle_failure → execute_query",
      "GET_RELEVANT_TABLES에 OpenSearch 검색 + LLM Reranking 2단계 적용",
      "LiteLLM 프록시로 모델명 매핑 관리",
      "Langfuse 기반 트레이싱 및 모니터링 체계 구축",
    ],
    achievements: [
      "약 2,000건 질문-답변 레코드 운영",
      "SUCCESS 1,183건 / FAILURE 361건 등 체계적 응답 분류",
      "BASIC / ADVANCED 분석 모드 지원",
      "SCI 개발 경험을 기반으로 Claire 고도화 방향 기여",
    ],
  },
  {
    id: "claire-eval",
    number: "03",
    title: "Claire 답변 검증 파이프라인",
    subtitle: "다각도 평가 체계 기반 AI 에이전트 품질 개선",
    period: "2026.02 ~ 현재",
    team: "DFN 부문 데이터팀",
    role: "전체 설계 및 구현 단독 수행",
    roleBadge: "solo",
    summary:
      "AI 에이전트 답변 품질을 5가지 독립적 접근법으로 다각도 평가하여, 데이터 기반으로 고도화 방향을 정의하는 평가 시스템. 48페이지 분석 보고서와 19개 실험 리포트로 문서화.",
    problem:
      "FAILURE 중 56.5%가 split_question 노드에서 발생하지만, 체계적 품질 평가 없이는 정확한 병목 파악과 개선 방향 정의가 불가능",
    solution:
      "5가지 독립적 평가 접근법(LLM-as-a-Judge, Golden Set + Execution Accuracy, ML 예측 모델, DL 시퀀스 모델, 유저 행동 분석)을 설계하고 교차 검증하여 핵심 병목 노드를 데이터로 증명.",
    architectureImage: "",
    techStack: [
      "LLM-as-a-Judge",
      "Execution Accuracy",
      "Scikit-learn",
      "DistilBERT",
      "TF-IDF",
      "GradientBoosting",
      "LogisticRegression",
      "Stratified K-Fold CV",
      "Langfuse",
      "Confusion Matrix",
    ],
    previewTech: ["LLM-as-a-Judge", "ML/DL", "Evaluation"],
    highlights: [
      "Split Question LLM-as-a-Judge: 4가지 기준 (Coverage, Independence, Atomicity, Clarity), F1 ≈ 0.75 → 단일 judge의 비결정성 한계 발견 → 앙상블 방향 전환",
      "Golden Set + SQL Execution Accuracy: 6유형 층화 샘플링 78건, 실질 정확도 67.9%, P0 이슈(refine_question 왜곡) 발견",
      "ML 예측 모델 (2,436건, 5-fold CV): Feature Importance 1위 refine_edit_distance (27.6%) → Golden Set 발견과 교차 검증 일치",
      "DL 텍스트 시퀀스 모델: 컷포인트별 예측으로 SPLIT_QUESTION이 성패의 핵심 분기점임을 증명 (CP2→CP3 차이 없음)",
      "유저 행동 시그널: 비-SUCCESS 후 세션 포기 40.8%, 같은 의도 재시도 성공률 52.5%, 데이터 날조 1건 발견",
      "SUCCESS 답변 LLM-as-a-Judge: 3단계 독립 평가 (의도 부합성, 답변-결과 정합성, 쿼리 적절성) → False Positive 후보셋 추출",
    ],
    achievements: [
      "P0 이슈 발견: refine_question이 이전 대화 컨텍스트에 오염되어 질문 왜곡",
      "SPLIT_QUESTION이 성패 핵심 분기점임을 데이터로 증명",
      "SUCCESS 중 오답 28%가 만족 판정 → '오답 의심 플래깅' 전략 도출",
      "48페이지 분석 보고서 + 19개 실험 리포트 문서화",
      "5가지 독립 접근법의 교차 검증으로 발견 신뢰도 확보",
    ],
  },
  {
    id: "atlas-tagging",
    number: "04",
    title: "Atlas AI 태깅 코어 패키지",
    subtitle: "LLM 기반 자동 광고주/브랜드 태깅 시스템",
    period: "2025.07 ~ 2025.09 (약 10주)",
    team: "MI 부문 데이터팀",
    role: "코어 패키지 단독 개발",
    roleBadge: "solo",
    summary:
      "광고 데이터의 업종/광고주/브랜드를 LLM 기반으로 자동 태깅하는 시스템. 에이전트 자율 판단과 웹 스크래핑 기반 정보 증강을 결합하여 실패율을 29.76%에서 0.19%로 개선.",
    problem:
      "광고 데이터의 업종/광고주/브랜드 태깅이 수작업 기반으로, 실패율 29.76%에 태깅 일관성도 부족",
    solution:
      "LangGraph 7단계 워크플로우와 에이전트 자율 판단 로직을 결합하여 웹 스크래핑 → LLM 태깅 → RAG 동의어 매칭 → 검증까지 전 과정 자동화. 스크래핑 실패 시 웹 검색 폴백, confidence 레벨 기반 플래깅 등 에이전트가 상황에 맞게 경로를 자율 판단.",
    architectureImage: "/images/tagging_architecture.png",
    techStack: [
      "LangGraph",
      "Bedrock Claude Sonnet 4.5",
      "Playwright",
      "Selenium",
      "Undetected ChromeDriver",
      "OpenSearch (RAG)",
      "Langfuse",
      "Bedrock Batch",
      "Multi-threading",
    ],
    previewTech: ["LangGraph", "Web Scraping", "RAG", "Langfuse"],
    highlights: [
      "LangGraph 7단계 워크플로우: get_landing_url_content → paraphrase → handle_error → get_tagging_result → correct_industries → search_synonyms → process_new_adv_brand",
      "에이전트 자율 판단: 스크래핑 실패 시 웹 검색 폴백, confidence 레벨 플래깅 (HIGH/MID), 태깅 ERROR 시 data augmented 경로 분기",
      "웹 스크래핑 3종 다중화 (Playwright / Selenium / Undetected ChromeDriver), CDN 봇 탐지 우회, 성공률 ~90%",
      "RAG 동의어 사전: 기존 데이터 + LLM 증강 → OpenSearch 동의어 분석기 기반 표준명 통일",
      "업종 분류 체계 개편: 1,128 → 460개 소업종, 기획·ODL팀 베이스라인으로 채택",
      "프롬프트 A/B 테스트 565건으로 태깅 품질 최적화, 업종 코드 할루시네이션 보정",
    ],
    achievements: [
      "실패율 29.76% → 0.19% 개선",
      "전체 29,267건 태깅 완료",
      "Confidence HIGH 75% 달성",
      "업종 분류 체계 개편 (1,128 → 460개) 채택",
      "Langfuse 기반 검수 체계로 별도 백오피스 개발 불필요",
    ],
  },
];
