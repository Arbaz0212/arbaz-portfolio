export const profile = {
  name: "Allabakash Arbaz",
  firstName: "Allabakash",
  lastName: "Arbaz",
  nameMath: {
    first: "𝑨𝒍𝒍𝒂𝒃𝒂𝒌𝒂𝒔𝒉",
    last: "𝑨𝒓𝒃𝒂𝒛",
  },
  role: "GenAI & AI Agent Engineer",
  location: "Rayadurg, India",
  email: "arbazayaan26@gmail.com",
  phone: "+91 8074319887",
  github: "https://github.com/Arbaz0212",
  linkedin: "https://linkedin.com/in/allabakasharbaz",
  availability: "Open to GenAI & Backend roles — 2026",
  roles: [
    "Generative AI Engineer",
    "AI Agent Developer",
    "RAG Pipeline Architect",
    "Full-Stack AI Builder",
  ],
  summary: [
    "I'm a software engineer and ECE graduate from VTU (2026) who builds AI systems that leave the notebook and reach real users. My focus is Generative AI — LLM agents with tools, reasoning and guardrails, RAG pipelines over vector databases, and the FastAPI backends that make them production-ready.",
    "From a live full-stack AI SaaS platform to a real-time election-duty system used across 1,000+ police personnel in Ananthapuramu District, I care about the whole arc: architecture, APIs, deployment, and the small details that make software feel effortless.",
  ],
  facts: [
    { label: "Based in", value: "Rayadurg, India" },
    { label: "Education", value: "B.E. ECE · VTU 2026" },
    { label: "Focus", value: "GenAI · Agents · RAG" },
    { label: "Status", value: "Open to full-time" },
  ],
  stats: [
    { value: 5, prefix: "", suffix: "+", label: "AI products shipped to production" },
    { value: 500, prefix: "", suffix: "+", label: "Profiles monitored in AI Career Copilot" },
    { value: 1000, prefix: "", suffix: "+", label: "Police personnel monitored in production" },
    { value: 24, prefix: "Top ", suffix: "", label: "University-level chess · 2025" },
  ],
}

export const marqueeItems = [
  "Python",
  "LangChain",
  "FastAPI",
  "React",
  "RAG Pipelines",
  "Docker",
  "AWS",
  "ChromaDB",
  "FAISS",
  "PyTorch",
  "Kubernetes",
  "PostgreSQL",
  "Redis",
  "Kotlin",
  "REST APIs",
  "Ollama",
  "Hugging Face",
  "MCP",
]

export type SkillGroup = {
  title: string
  tagline: string
  icon: "agents" | "rag" | "backend" | "cloud" | "code" | "mobile" | "shield"
  gradient: string
  chips: string[]
  wide?: boolean
}

export const skillGroups: SkillGroup[] = [
  {
    title: "AI / GenAI & Agents",
    tagline: "Agentic workflows designed from prompt to production.",
    icon: "agents",
    gradient: "linear-gradient(135deg, #22d3ee, #6366f1)",
    chips: [
      "Generative AI",
      "LLMs",
      "AI Agents",
      "Multi-Agent Orchestration",
      "Tool Calling",
      "Prompt Engineering",
      "Guardrails",
      "LangChain",
      "PyTorch",
      "Hugging Face",
      "MCP",
    ],
  },
  {
    title: "RAG & Vector Search",
    tagline: "Retrieval that stays grounded, fast and accurate.",
    icon: "rag",
    gradient: "linear-gradient(135deg, #818cf8, #c084fc)",
    chips: [
      "RAG Pipelines",
      "FAISS",
      "ChromaDB",
      "Embeddings",
      "Semantic Search",
      "Document Chunking",
      "Tokenization",
    ],
  },
  {
    title: "Backend & APIs",
    tagline: "Modular services built for scale and security.",
    icon: "backend",
    gradient: "linear-gradient(135deg, #34d399, #22d3ee)",
    chips: [
      "FastAPI",
      "Flask",
      "Django",
      "DRF",
      "RESTful APIs",
      "Microservices",
      "OAuth",
      "JWT",
      "Celery",
      "Redis",
      "Node.js",
    ],
  },
  {
    title: "Cloud & DevOps",
    tagline: "Shipping with Docker, CI/CD and the cloud.",
    icon: "cloud",
    gradient: "linear-gradient(135deg, #38bdf8, #818cf8)",
    chips: ["Docker", "Kubernetes", "AWS", "Azure", "CI/CD", "Git/GitHub", "Render", "Vercel"],
  },
  {
    title: "Languages & Databases",
    tagline: "Polyglot by practice, pragmatic by choice.",
    icon: "code",
    gradient: "linear-gradient(135deg, #f472b6, #c084fc)",
    chips: ["Python", "JavaScript", "Kotlin", "SQL", "C++", "C", "PostgreSQL", "MongoDB"],
  },
  {
    title: "Frontend & Mobile",
    tagline: "Interfaces that make the AI feel effortless.",
    icon: "mobile",
    gradient: "linear-gradient(135deg, #fbbf24, #f472b6)",
    chips: ["React", "Android (Kotlin)", "Responsive UI", "REST Integration", "Vercel"],
  },
  {
    title: "Engineering Practices",
    tagline: "Strong fundamentals underneath every feature.",
    icon: "shield",
    gradient: "linear-gradient(135deg, #a78bfa, #67e8f9)",
    chips: [
      "SDLC",
      "Agile / Scrum",
      "Low-Level Design",
      "OOP",
      "DSA",
      "Unit Testing",
      "Code Review",
      "Debugging",
    ],
    wide: true,
  },
]

export type TimelineItem = {
  kind: "experience" | "education"
  period: string
  title: string
  org: string
  meta?: string
  points?: string[]
  chips?: string[]
}

export const timeline: TimelineItem[] = [
  {
    kind: "experience",
    period: "Oct 2025 — Nov 2025",
    title: "Backend & Software Engineering — Virtual Experience Program",
    org: "Walmart Global Tech · Forage",
    meta: "Remote",
    points: [
      "Implemented Python execution pipelines for model loading, scheduling and runtime integration using modular, microservices-aligned design.",
      "Applied Agile/Scrum practices and defined tool plus workflow configurations to deliver maintainable solutions aligned with business requirements.",
    ],
    chips: ["Python", "Microservices", "Agile"],
  },
  {
    kind: "education",
    period: "Aug 2022 — Jun 2026",
    title: "B.E. — Electronics & Communication Engineering",
    org: "Visvesvaraya Technological University (VTU)",
    meta: "CGPA 7.6 / 10",
    points: [
      "Blending a strong ECE foundation with a self-driven GenAI engineering practice — agents, retrieval systems and backend architecture.",
    ],
    chips: ["Engineering", "GenAI focus"],
  },
  {
    kind: "education",
    period: "2019",
    title: "Pre-University — Science",
    org: "SRS PU College, Chitradurga",
    meta: "75%",
    chips: [],
  },
  {
    kind: "education",
    period: "Schooling",
    title: "SSLC",
    org: "St. Thomas English Medium High School",
    meta: "CGPA 9.0 / 10",
    chips: [],
  },
]

export type Project = {
  id: string
  index: string
  title: string
  subtitle: string
  tag: string
  year: string
  badge?: string
  link?: string
  description: string
  highlights: string[]
  stack: string[]
  visual: "kavach" | "copilot" | "agent"
}

export const projects: Project[] = [
  {
    id: "anantha-kavach",
    index: "01",
    title: "Anantha Kavach",
    subtitle: "Election Duty Management & Polling Booth Monitoring",
    tag: "Government deployment",
    year: "2026",
    badge: "Used by Ananthapuramu District Police",
    description:
      "A real-world command system for the Ananthapuramu District Police that automates election-duty deployment and live monitoring of 1,000+ personnel across every polling booth in the district.",
    highlights: [
      "Real-time GPS tracking and duty-status visibility, so command officers monitor movement and coverage from one centralized dashboard.",
      "Instant incident alerts and escalation via push notifications — replacing manual call-based reporting.",
      "Secure Kotlin app with role-based access and REST API integration built for field constables.",
    ],
    stack: ["Kotlin", "REST APIs", "Real-Time GPS", "Push Notifications", "RBAC"],
    visual: "kavach",
  },
  {
    id: "ai-career-copilot",
    index: "02",
    title: "AI Career Copilot",
    subtitle: "Full-Stack AI SaaS Platform",
    tag: "Live in production",
    year: "2026",
    badge: "Live on Vercel",
    link: "https://ai-career-copilot-alpha.vercel.app",
    description:
      "A production-grade AI career platform — a modular FastAPI backend, React frontend, and RAG-based semantic job matching across 500+ profiles, taken from requirement analysis to cloud deployment.",
    highlights: [
      "Vector-embedding job-matching engine with RAG-based semantic search over 500+ profiles.",
      "OTP, OAuth and JWT-secured access; Razorpay payments integrated through REST APIs.",
      "Automated CI/CD and deployments with GitHub, Render and Vercel.",
    ],
    stack: ["Python", "FastAPI", "React", "LangChain", "ChromaDB", "Docker"],
    visual: "copilot",
  },
  {
    id: "genai-support-agent",
    index: "03",
    title: "GenAI Support Agent",
    subtitle: "AI Agent & RAG Pipeline",
    tag: "Agentic AI",
    year: "2025",
    badge: "Local-first with Ollama",
    description:
      "An LLM agent built with LangChain and FAISS — prompts, tools, reasoning steps and guardrails engineered to control tool-calling workflows and response behavior.",
    highlights: [
      "Modular retrieval, generation and reasoning logic with tokenized document chunking and vector search.",
      "Unit-tested retrieval accuracy and debugged edge cases for reliable, grounded responses.",
    ],
    stack: ["Python", "LangChain", "FAISS", "Flask", "Ollama"],
    visual: "agent",
  },
]

export type Certification = {
  name: string
  issuer: string
  file: string
}

export const certifications: Certification[] = [
  {
    name: "Generative AI Professional",
    issuer: "Oracle",
    file: "/certificates/oracle-generative-ai.pdf",
  },
  {
    name: "Prompt Engineering",
    issuer: "IBM",
    file: "/certificates/ibm-prompt-engineering.pdf",
  },
  {
    name: "Machine Learning",
    issuer: "Simplilearn",
    file: "/certificates/simplilearn-machine-learning.pdf",
  },
  {
    name: "Gemini Certified Student",
    issuer: "Google",
    file: "/certificates/google-gemini-certified-student.pdf",
  },
  {
    name: "Data Science using AI",
    issuer: "KodNest",
    file: "/certificates/kodnest-data-science-using-ai.pdf",
  },
  {
    name: "Data Analytics",
    issuer: "Deloitte",
    file: "/certificates/deloitte-data-analytics.pdf",
  },
]

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
]
