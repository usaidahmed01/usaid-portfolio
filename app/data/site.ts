export const site = {
  name: "Usaid Ahmed",
  title: "AI Engineer & Product Builder",
  email: "usaid423@gmail.com",
  location: "Karachi, Pakistan",
  github: "https://github.com/usaidahmed01",
  linkedin: "https://www.linkedin.com/in/usaid-ahmed-2127702b1/",
  description:
    "Usaid Ahmed builds and evaluates agentic AI, LLM applications, retrieval systems, and machine-learning products.",
};

export const services = [
  {
    slug: "ai-product-mvp-development",
    number: "01",
    title: "AI Product & MVP Development",
    short: "Move from an AI idea to a usable, testable product.",
    description:
      "End-to-end product work across discovery, model integration, APIs, interfaces, evaluation, and deployment-ready architecture.",
    outcomes: ["Product architecture", "Functional MVP", "Evaluation plan", "Technical roadmap"],
  },
  {
    slug: "agentic-workflows",
    number: "02",
    title: "Agentic Workflows & Automation",
    short: "Design controlled AI systems that do more than answer questions.",
    description:
      "Tool-connected agents, workflow orchestration, human approvals, task state, memory, permissions, and operational visibility.",
    outcomes: ["Workflow blueprint", "Agent prototype", "Approval design", "Tool integration plan"],
  },
  {
    slug: "rag-knowledge-systems",
    number: "03",
    title: "RAG & Knowledge Systems",
    short: "Turn scattered knowledge into grounded, useful answers.",
    description:
      "Retrieval pipelines, document ingestion, vector search, source-grounded responses, and usable conversational interfaces.",
    outcomes: ["Knowledge pipeline", "Retrieval strategy", "RAG application", "Quality evaluation"],
  },
  {
    slug: "machine-learning-systems",
    number: "04",
    title: "Machine Learning Systems",
    short: "Build prediction and classification workflows around real data.",
    description:
      "Data preparation, feature engineering, model training, evaluation, API ingestion, dashboards, and repeatable pipelines.",
    outcomes: ["Clean data pipeline", "Model baseline", "Evaluation report", "Decision dashboard"],
  },
  {
    slug: "computer-vision",
    number: "05",
    title: "Computer Vision Experiences",
    short: "Connect image intelligence to practical applications.",
    description:
      "Image classification, recognition, liveness, segmentation, model calibration, and full-stack visual AI experiences.",
    outcomes: ["Vision pipeline", "Model integration", "Safety thresholds", "Interactive experience"],
  },
  {
    slug: "full-stack-ai-integration",
    number: "06",
    title: "Full-Stack AI Integration",
    short: "Make the model usable through dependable product engineering.",
    description:
      "FastAPI and Node.js services, React and Next.js interfaces, databases, vector stores, CI/CD, and product integration.",
    outcomes: ["API layer", "Product interface", "Data integration", "Delivery pipeline"],
  },
];

export const engineeringMetrics = [
  {
    value: "0.933",
    label: "ROC-AUC",
    context: "Selected GBM classifier, 5-fold out-of-fold cross-validation",
  },
  {
    value: "47",
    label: "Automated checks",
    context: "Cross-phase validation across the clinical AI workflow",
  },
  {
    value: "4",
    label: "MRI sequences",
    context: "T1C, T1, T2, and FLAIR aligned before segmentation",
  },
  {
    value: "24·48·72h",
    label: "Forecast horizons",
    context: "PM2.5 forecasting windows in the AQI pipeline",
  },
];

type CaseStudy = {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  accent: string;
  tags: string[];
  role: string;
  challenge: string;
  approach: string;
  proof: string;
  status: string;
  architecture: string[];
  decisions: { title: string; reason: string }[];
  proofPoints: string[];
  metrics: { value: string; label: string; detail: string }[];
  next: string;
  repo?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "agenthive",
    title: "AgentHive",
    eyebrow: "Founder venture · In development",
    summary:
      "Co-building a multi-tenant platform for creating AI agents, testing their behavior, and putting people in control of high-impact actions.",
    accent: "lime",
    tags: ["LangGraph", "Next.js", "FastAPI", "PostgreSQL"],
    role: "Co-Founder · AI architecture · Product execution",
    challenge:
      "Business teams lose time moving between email, CRM, calendars, documents, and approval chains. Simple chatbots cannot safely execute that work, while unrestricted agents create operational risk.",
    approach:
      "The natural-language Agent Builder in development turns a requirements questionnaire into a validated blueprint for the model, trigger, tools, memory, approvals, and tests. It uses registered nodes and tool actions rather than allowing arbitrary ones.",
    proof:
      "The controlled Sales Agent proof of concept can plan multi-step work, recall context, draft follow-ups, and generate reports across three sandboxed business tools. The agent lifecycle now includes scoped OAuth, mandatory sandbox safety scenarios, immutable releases with rollback, and approval pause/resume.",
    status: "Multi-tenant MVP in development",
    architecture: ["Next.js control plane", "FastAPI + Celery execution", "Scoped tools + sandbox tests", "Human approval + audit trail"],
    decisions: [
      { title: "Approval before action", reason: "High-impact actions pause with enough context for a person to review the proposed outcome." },
      { title: "Scoped memory", reason: "Context is limited by employee, workspace, and task instead of becoming an unrestricted shared history." },
      { title: "Reviewable releases", reason: "Mandatory safety scenarios run in a sandbox before versioned releases; rollback can return execution to a known version." },
    ],
    proofPoints: ["Five product controls: human approvals, permissions, scoped memory, budgets, and an audit trail.", "Signed internal requests, secret redaction, and explicit labels for untrusted memory, retrieval, and tool data protect the control and execution layers.", "Encrypted least-privilege OAuth is implemented in the agent lifecycle; the proof of concept uses sandboxed business tools."],
    metrics: [
      { value: "01", label: "Controlled POC", detail: "End-to-end sales-agent workflow" },
      { value: "03", label: "Simulated tools", detail: "Business actions tested safely" },
      { value: "05", label: "Control layers", detail: "Approval, permission, memory, budget, audit" },
    ],
    next:
      "The Agent Builder and the multi-tenant MVP are in development. The marketplace, human-verified long-term memory, credit-based billing, and Sales, Support, and HR pilots are roadmap items, not live customer deployments.",
  },
  {
    slug: "neuroglioma-ai",
    title: "NeuroGlioma AI",
    eyebrow: "Clinical AI research product · In development",
    summary:
      "Building a pre-biopsy MRI decision-support workflow for glioblastoma identification, segmentation, and quantification.",
    accent: "cyan",
    tags: ["Medical imaging", "MONAI", "FastAPI"],
    repo: "https://github.com/usaidahmed01/GBM-Tumor-Detection-System",
    role: "AI engineering · Backend · Product workflow",
    challenge:
      "MRI review involves complex, multi-sequence imaging data and demands careful uncertainty handling. A useful research system must go beyond a binary prediction and preserve traceability and clinical caution.",
    approach:
      "The system validates four MRI sequences from DICOM or NIfTI input. A fine-tuned EfficientNetV2-S classifier uses temperature scaling and three decision bands. A MONAI bundle segments whole tumor, tumor core, and enhancing tumor; volume checks use physical imaging geometry.",
    proof:
      "The calibrated 2D classifier was evaluated with 5-fold out-of-fold cross-validation. Test-time augmentation and embedding-based out-of-distribution detection can send unreliable predictions to an indeterminate result. Grad-CAM is available as a review aid. Segmentation and volume outputs are exposed through a FastAPI clinical-viewer backend.",
    status: "Research system in development",
    architecture: ["DICOM / NIfTI input", "Four-sequence quality gates", "Classification + segmentation", "Measurements + viewer backend"],
    decisions: [
      { title: "Separate evidence stages", reason: "Classification, segmentation, geometry, and reporting remain independently inspectable." },
      { title: "Calibrated safety bands", reason: "The workflow communicates uncertainty instead of turning every score into a diagnosis." },
      { title: "Physical-space checks", reason: "Volume measurements are verified against imaging geometry rather than raw pixel counts." },
    ],
    proofPoints: ["Classifier scores come from 5-fold out-of-fold cross-validation, not external clinical validation.", "Input gates check T1, T1C, T2, and FLAIR before inference.", "Cross-phase automated checks cover the clinical-viewer backend at the reported checkpoint."],
    metrics: [
      { value: "0.933", label: "ROC-AUC", detail: "5-fold out-of-fold evaluation" },
      { value: "0.953", label: "PR-AUC", detail: "5-fold out-of-fold evaluation" },
      { value: "47", label: "Automated checks", detail: "Cross-phase validation" },
      { value: "04", label: "MRI sequences", detail: "T1C · T1 · T2 · FLAIR" },
    ],
    next:
      "A research prototype for decision support, not a diagnostic tool. The classifier results do not establish clinical performance or readiness for use in patient care.",
  },
  {
    slug: "teachable-machine-ai",
    title: "Teachable Machine AI Platform",
    eyebrow: "Applied machine learning · No-code training",
    summary: "A no-code app for training a custom image classifier with uploaded photos or webcam samples, then testing and exporting the model.",
    accent: "teachable",
    tags: ["PyTorch", "scikit-learn", "FastAPI", "Streamlit"],
    repo: "https://github.com/usaidahmed01/Teachable-Machine-Ai",
    role: "End-to-end implementation · Model, API, and interface",
    challenge: "Someone who needs a custom image classifier should be able to define labels, add examples, and see what the model predicts without writing a training script.",
    approach: "A pretrained MobileNetV3-Small extracts image features. A Logistic Regression classifier learns the user’s classes from those features, while Streamlit guides dataset setup, training, and prediction.",
    proof: "Users can create classes, add samples by upload or webcam, train a classifier, test on new images with per-class confidence scores, and export the trained model. FastAPI serves the workflow and Docker Compose runs the frontend and backend together.",
    status: "Built · Public source code",
    architecture: ["Image uploads or webcam", "MobileNetV3-Small features", "Logistic Regression", "Predictions + model export"],
    decisions: [
      { title: "Reuse pretrained features", reason: "Train a lightweight classifier on top of existing features instead of training a vision backbone from scratch." },
      { title: "Make classes visible", reason: "Let users define their labels and collect examples per class before they train." },
      { title: "Show model confidence", reason: "Expose scores for each class so users can see when the model is less decisive." },
    ],
    proofPoints: ["Image upload and webcam capture are both supported.", "FastAPI handles training, prediction, and model export.", "Docker Compose brings up the Streamlit and API services together."],
    metrics: [
      { value: "02", label: "Input methods", detail: "Upload and webcam" },
      { value: "10", label: "FastAPI endpoints", detail: "Dataset, training, prediction, and export workflows" },
      { value: "02", label: "App services", detail: "Streamlit interface and FastAPI backend" },
    ],
    next: "Source and local setup instructions are public. Confidence scores are model outputs, not an accuracy guarantee, and the case study does not claim a hosted demo.",
  },
  {
    slug: "smartface-ai",
    title: "SmartFace AI",
    eyebrow: "Computer vision system · Academic team project",
    summary:
      "Engineered a safer facial-attendance workflow with recognition, head-movement checks, liveness analysis, and attendance rules.",
    accent: "violet",
    tags: ["Computer vision", "Liveness", "PostgreSQL"],
    role: "Project Lead · AI/ML · Backend integration",
    challenge:
      "A facial-attendance product must handle unknown faces, spoof attempts, uncertain recognition, repeated check-ins, and operational auditability. Returning a similarity score is not enough.",
    approach:
      "The team integrated SCRFD detection, ArcFace recognition, MediaPipe head movement, MiniFASNet liveness experiments, calibrated thresholds, unknown rejection, PostgreSQL, and explicit attendance rules.",
    proof:
      "The resulting system separates recognition from liveness diagnostics, documents model setup, exposes QA tools, and applies deterministic attendance logic around the model outputs.",
    status: "Completed academic team project",
    architecture: ["Camera input", "Face detection + recognition", "Movement + liveness gates", "Attendance rules + database"],
    decisions: [
      { title: "Unknown-face rejection", reason: "Low-confidence identity matches are rejected instead of forced into the closest enrolled identity." },
      { title: "Independent liveness signal", reason: "Recognition and anti-spoof checks remain separate so one score cannot hide the other." },
      { title: "Deterministic attendance rules", reason: "Business rules around check-in state are explicit and auditable outside the model." },
    ],
    proofPoints: ["Detection, recognition, movement, and liveness are separate safeguards", "QA utilities expose model setup and diagnostic signals", "PostgreSQL records deterministic attendance outcomes"],
    metrics: [
      { value: "04", label: "Vision safeguards", detail: "Detect · recognize · move · liveness" },
      { value: "02", label: "Decision gates", detail: "Identity and liveness remain separate" },
      { value: "01", label: "Audit trail", detail: "Deterministic attendance rules" },
    ],
    next:
      "Future refinement would focus on broader calibration data, monitoring, fairness evaluation, and controlled deployment conditions.",
  },
  {
    slug: "aqi-forecasting",
    title: "Karachi AQI Forecasting",
    eyebrow: "Data science internship · 10Pearls",
    summary:
      "Contributed to an end-to-end PM2.5 forecasting pipeline with live data ingestion, feature engineering, models, and stakeholder visualization.",
    accent: "orange",
    tags: ["Forecasting", "Data pipelines", "MLOps"],
    role: "Data science intern · Pipeline and dashboard contribution",
    challenge:
      "Air-quality forecasting depends on aligned, reliable environmental data and clear communication of predictions across multiple time horizons.",
    approach:
      "The pipeline used Open-Meteo and OpenAQ data, timestamp alignment, Parquet storage, engineered features, Ridge Regression, Random Forest, Gradient Boosting, and a Streamlit dashboard.",
    proof:
      "The system produced 24, 48, and 72-hour PM2.5 forecasting workflows and exposed model insights through a stakeholder-facing dashboard, with CI/CD and feature-store exposure.",
    status: "Completed data science internship project",
    architecture: ["Open-Meteo + OpenAQ", "Aligned Parquet dataset", "Features + model comparison", "Forecast dashboard"],
    decisions: [
      { title: "Aligned timestamps first", reason: "Weather and pollution signals are joined consistently before feature engineering and training." },
      { title: "Compare model families", reason: "Linear and tree-based baselines expose whether added complexity earns its place." },
      { title: "Multiple forecast horizons", reason: "24, 48, and 72-hour views support different planning decisions in one workflow." },
    ],
    proofPoints: ["Two live environmental data sources feed the pipeline", "Three model families were evaluated", "Forecasts are communicated through a stakeholder-facing Streamlit dashboard"],
    metrics: [
      { value: "03", label: "Forecast horizons", detail: "24 · 48 · 72 hours" },
      { value: "02", label: "Live data sources", detail: "Open-Meteo and OpenAQ" },
      { value: "03", label: "Model families", detail: "Ridge · Random Forest · Gradient Boosting" },
    ],
    next:
      "A production extension would strengthen monitoring, drift detection, alerting, scheduled retraining, and uncertainty communication.",
  },
];

export const insights = [
  {
    slug: "why-ai-products-fail-after-the-demo",
    category: "AI Product Engineering",
    title: "Why AI products fail after the impressive demo",
    description:
      "The distance between a model response and a dependable product is filled with evaluation, state, permissions, failure handling, and UX.",
    date: "August 20, 2026",
    readingTime: "6 min read",
    intro:
      "A polished demo proves that a model can produce an interesting output. It does not prove that a product can be trusted with a repeated business workflow.",
    sections: [
      { heading: "A model output is not a workflow", paragraphs: ["Real work has inputs, owners, deadlines, permissions, exceptions, and consequences. The AI layer must live inside a system that knows what step it is on, what it may do, and what happens when something fails.", "A useful product therefore needs task state, validation, retries, evidence, and a clear way to escalate uncertainty to a person."] },
      { heading: "Trust is an interface decision", paragraphs: ["Users trust systems they can inspect. Show sources for retrieved knowledge, show planned actions before execution, and make approval requests explain the risk and expected outcome.", "The goal is not to make the AI look certain. The goal is to help the user make a better decision when the system is uncertain."] },
      { heading: "Build the control layer early", paragraphs: ["Logging, budgets, permission checks, evaluation, and human approvals should not be postponed until after the prototype. They shape the architecture and often determine whether the prototype can become a product at all."] },
    ],
  },
  {
    slug: "rag-needs-evaluation-not-more-prompts",
    category: "RAG & Knowledge Systems",
    title: "Your RAG system needs evaluation, not another prompt",
    description:
      "Grounded answers depend on the whole retrieval pipeline: documents, chunks, metadata, search, context assembly, and measurable quality.",
    date: "August 13, 2026",
    readingTime: "5 min read",
    intro:
      "When a RAG application gives a weak answer, changing the system prompt is tempting. Often, the real problem occurred before the model saw any context.",
    sections: [
      { heading: "Inspect retrieval before generation", paragraphs: ["Check whether the correct source entered the index, whether the chunk preserved the relevant idea, and whether search ranked it high enough to reach the model.", "Generation quality cannot recover information that retrieval never supplied."] },
      { heading: "Create a small evaluation set", paragraphs: ["A practical evaluation can begin with a few dozen representative questions, expected sources, and notes about what a satisfactory answer must contain. Run the same set whenever chunking, embeddings, prompts, or models change."] },
      { heading: "Make uncertainty visible", paragraphs: ["A grounded system should be able to say that the available sources do not support an answer. That boundary is a feature, especially when the user may act on the result."] },
    ],
  },
  {
    slug: "human-approval-is-product-design",
    category: "Agentic AI",
    title: "Human approval is product design, not a safety popup",
    description:
      "Good approval flows preserve momentum while making risky actions understandable, reversible, and accountable.",
    date: "August 6, 2026",
    readingTime: "7 min read",
    intro:
      "Adding an Approve button does not automatically put a human in control. The person needs enough context to understand what the agent wants to do and why.",
    sections: [
      { heading: "Approval needs evidence", paragraphs: ["Show the requested action, affected system, relevant data, policy or memory used, expected result, and risk level. Without evidence, the approver is only confirming the agent's confidence."] },
      { heading: "Offer more than approve or deny", paragraphs: ["Useful flows let a person ask for an explanation, edit the proposed action, or return the task with an instruction. This keeps the workflow moving without surrendering judgment."] },
      { heading: "Save the decision trail", paragraphs: ["The final record should connect the request, evidence, approver, decision, executed action, and outcome. That history supports debugging, accountability, and better future policies."] },
    ],
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((item) => item.slug === slug);
export const getService = (slug: string) => services.find((item) => item.slug === slug);
export const getInsight = (slug: string) => insights.find((item) => item.slug === slug);
