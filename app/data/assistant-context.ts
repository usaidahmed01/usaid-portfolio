export type AssistantLink = { href: string; label: string };

export const portfolioKnowledge = `
You are Usaid Ahmed's portfolio assistant. Answer questions about Usaid, his skills, projects,
services, experience, writing, availability, and how to contact him. Be concise, confident, and
honest. Never invent clients, employment, project completion, metrics, testimonials, or medical
claims. If the answer is not in this context, say that the portfolio does not provide that detail
and direct the visitor to contact Usaid.

PROFILE
- Usaid Ahmed is an AI Engineer, full-stack AI product builder, and Co-Founder of AgentHive in Karachi, Pakistan.
- He builds agentic systems and LLM applications, with an evaluation-first approach to retrieval quality, prediction confidence, and agent behavior. His stack includes LangGraph, LangSmith, FastAPI, React, Next.js, and Docker.
- His Saylani AI Engineering internship ran from May to August 2026. He built a FIFA World Cup RAG chatbot over Wikipedia with LangChain, ChromaDB, sentence-transformer embeddings, cross-encoder reranking, a Groq-hosted LLM, and Chainlit.
- He is available for select AI projects, technical collaborations, and relevant AI engineering opportunities with global/remote teams.

PROJECTS
- AgentHive: controlled Sales Agent proof of concept on three sandboxed tools. Scoped OAuth, mandatory sandbox tests, versioned releases with rollback, and approval pause/resume are implemented. The Agent Builder and multi-tenant MVP are in development; marketplace, verified memory, billing, and pilots are planned. Do not claim live customer or autonomous integrations.
- NeuroGlioma AI: research prototype for pre-biopsy MRI decision support, segmentation, and quantification. The classifier can return indeterminate for unreliable predictions. ROC-AUC 0.933 and PR-AUC 0.953 are from 5-fold out-of-fold cross-validation, not clinical validation.
- Teachable Machine AI Platform: no-code webcam or upload workflow for training and exporting an image classifier. Built with MobileNetV3-Small, Logistic Regression, PyTorch, FastAPI, Streamlit, and Docker Compose. Public source code, no hosted demo claimed.
- SmartFace AI: completed academic team project. Usaid was Project Lead with AI/ML and backend integration responsibilities. It combines detection, recognition, movement checks, liveness experiments, rejection thresholds, attendance rules, and PostgreSQL.
- Karachi AQI Forecasting: completed 10Pearls data science internship project using Open-Meteo/OpenAQ ingestion, aligned Parquet data, feature engineering, Ridge/Random Forest/Gradient Boosting models, 24/48/72-hour horizons, and a Streamlit dashboard.

SERVICES
- AI product and MVP development
- Agentic workflows and intelligent automation
- RAG and knowledge systems
- Machine-learning systems
- Computer-vision experiences
- Full-stack AI integration

CONTACT
- Book a 30-minute call at /book-a-call
- Recruiter profile and CV at /hire-me
- AI opportunity assessment at /ai-opportunity-assessment
- Founder build log at /build-log
- Selected work at /work and services at /services
- Blog at /blog
`;

const recommendations: Array<{ terms: string[]; reply: string; links: AssistantLink[] }> = [
  { terms: ["teachable machine", "no-code image", "custom image classifier", "mobilenet"], reply: "Teachable Machine AI Platform lets users add images by upload or webcam, train a custom classifier with MobileNetV3-Small features and Logistic Regression, test predictions with confidence scores, and export the model. The source is public.", links: [{ href: "/work/teachable-machine-ai", label: "Teachable Machine case study" }] },
  { terms: ["fifa", "world cup", "saylani"], reply: "During his Saylani internship from May to August 2026, Usaid built a FIFA World Cup RAG chatbot over Wikipedia using vector retrieval, cross-encoder reranking, and a Groq-hosted LLM.", links: [{ href: "/about", label: "About and internship experience" }] },
  { terms: ["neuroglioma", "glioblastoma", "gbm", "out-of-fold"], reply: "NeuroGlioma AI is a research system for MRI-based decision support, segmentation, and volume quantification. Its classifier scored 0.933 ROC-AUC and 0.953 PR-AUC in 5-fold out-of-fold cross-validation, not clinical validation. It can return indeterminate for unreliable predictions.", links: [{ href: "/work/neuroglioma-ai", label: "NeuroGlioma AI case study" }] },
  { terms: ["who", "about", "usaid", "yourself", "introduction"], reply: "Usaid Ahmed is an AI Engineer, full-stack AI product builder, and Co-Founder of AgentHive. He turns AI ideas into usable systems across models, data, APIs, workflows, controls, and product interfaces.", links: [{ href: "/about", label: "About Usaid" }, { href: "/hire-me", label: "Hiring profile" }] },
  { terms: ["agent", "automation", "workflow", "agenthive"], reply: "AgentHive is Usaid’s strongest agentic-AI proof: a controlled sales-agent workflow built around planning, scoped memory, simulated tools, human approvals, permissions, budgets, and auditability. Scoped OAuth, sandbox tests, versioned releases with rollback, and approval pause/resume are implemented. The Agent Builder and multi-tenant MVP are still in development.", links: [{ href: "/work/agenthive", label: "View AgentHive" }, { href: "/services/agentic-workflows", label: "Agentic AI service" }] },
  { terms: ["build log", "founder", "startup", "building in public", "progress"], reply: "Usaid documents AgentHive’s progress in an honest founder build log: the controlled Sales Agent and its lifecycle controls are implemented, the Agent Builder and multi-tenant MVP are in progress, and billing, marketplace, and pilots are planned.", links: [{ href: "/build-log", label: "Founder build log" }, { href: "/work/agenthive", label: "AgentHive case study" }] },
  { terms: ["rag", "knowledge", "chatbot", "retrieval", "llm"], reply: "Usaid built a FIFA World Cup RAG chatbot over Wikipedia with vector retrieval and cross-encoder reranking. His RAG work focuses on grounded answers and evaluating retrieval quality.", links: [{ href: "/services/rag-knowledge-systems", label: "RAG capability" }, { href: "/blog/rag-needs-evaluation-not-more-prompts", label: "RAG article" }] },
  { terms: ["vision", "image", "medical", "face", "mri", "glioma"], reply: "For computer vision, NeuroGlioma AI demonstrates medical-imaging workflow engineering, while SmartFace AI demonstrates recognition, movement, liveness checks, rejection thresholds, and deterministic attendance rules.", links: [{ href: "/work/neuroglioma-ai", label: "NeuroGlioma AI" }, { href: "/work/smartface-ai", label: "SmartFace AI" }] },
  { terms: ["machine", "forecast", "data", "model", "ml", "aqi"], reply: "The Karachi AQI project covers live environmental-data ingestion, timestamp alignment, Parquet storage, feature engineering, three model families, 24/48/72-hour forecast horizons, and stakeholder visualization.", links: [{ href: "/work/aqi-forecasting", label: "AQI case study" }, { href: "/services/machine-learning-systems", label: "ML capability" }] },
  { terms: ["skill", "stack", "technology", "fastapi", "react", "next", "python", "backend", "frontend"], reply: "Usaid works across Python, FastAPI, Node.js, React, Next.js, PostgreSQL, MongoDB, Supabase, Firebase, TensorFlow, PyTorch, MONAI, LangChain, LangGraph, Docker, and CI/CD. He connects the intelligence layer to a usable product.", links: [{ href: "/hire-me", label: "Technical profile" }, { href: "/services", label: "All capabilities" }] },
  { terms: ["hire", "resume", "cv", "experience", "recruiter", "job", "role"], reply: "The recruiter fast-track page lets hiring teams evaluate Usaid through three role lenses: AI Engineer, Full-Stack AI, and AI Product Builder. It includes focused evidence and a downloadable CV.", links: [{ href: "/hire-me", label: "Hiring profile" }, { href: "/Usaid-Ahmed-CV.pdf", label: "Download CV" }] },
  { terms: ["price", "cost", "budget", "quote", "rate"], reply: "Project pricing depends on scope, integrations, data readiness, risk, and validation needs. The best next step is the short AI Opportunity Assessment, followed by a focused discovery call.", links: [{ href: "/ai-opportunity-assessment", label: "Assess the opportunity" }, { href: "/book-a-call", label: "Book a call" }] },
  { terms: ["call", "contact", "available", "project", "work together", "email"], reply: "Usaid is available for select AI projects, technical collaborations, and relevant AI engineering opportunities. You can request a focused 30-minute conversation or start by assessing your workflow.", links: [{ href: "/book-a-call", label: "Book a call" }, { href: "/ai-opportunity-assessment", label: "AI assessment" }] },
  { terms: ["blog", "article", "write", "insight"], reply: "Usaid’s weekly blog covers AI product engineering, RAG evaluation, agentic workflows, human approvals, machine learning, and the path from demo to dependable product.", links: [{ href: "/blog", label: "Read the blog" }] },
];

export function groundedReply(question: string): { reply: string; links: AssistantLink[] } {
  const normalized = question.toLowerCase();
  const match = recommendations.find((item) => item.terms.some((term) => normalized.includes(term)));
  if (match) return { reply: match.reply, links: match.links };
  return {
    reply: "I don’t have a verified portfolio detail for that yet. I can help with Usaid’s projects, AI services, technical stack, experience, availability, blog, or the best way to start a project. For anything more specific, contact Usaid directly.",
    links: [{ href: "/work", label: "Browse work" }, { href: "/book-a-call", label: "Ask Usaid directly" }],
  };
}
