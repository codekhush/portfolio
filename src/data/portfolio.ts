// All site content lives here. Components only read from this file.

export type Link = { label: string; href: string };

export type Stat = { icon: "dealers" | "speed" | "setup" | "years"; value: string; label: string };

export type ExperienceClient = {
  name: string;
  points: string[];
};

export type Experience = {
  company: string;
  role: string;
  location: string;
  period: string;
  clients?: ExperienceClient[];
  points?: string[];
  tags: string[];
};

export type Project = {
  title: string;
  description: string;
  highlights: string[];
  tags: string[];
  github?: string;
  demo?: string;
  workProject?: boolean; // shows "Work project" badge instead of GitHub
  featured?: boolean; // shown first, spans the full grid width
  hidden?: boolean; // keep upcoming projects here but hidden
};

export type SkillGroup = { name: string; items: string[] };

export type EducationItem = {
  title: string;
  issuer: string;
  period: string;
  note?: string;
};

export const site = {
  url: "https://khushal-khode.vercel.app",
  title: "Khushal Khode — AI Engineer (Python, LLM Agents, RAG)",
  description:
    "AI engineer building production LLM agents, RAG pipelines and Python services. Currently on Sandra AI (YC F24). Immediate joiner, Pune.",
};

export const profile = {
  name: "Khushal Khode",
  title: "AI Engineer · Python · LLM Agents · Data",
  summary:
    "I build AI products that run in production — LLM agents, RAG pipelines, and the Python services and data behind them. Currently building the AI voice agent behind Sandra AI (YC F24), used by 400+ car dealerships.",
  summaryHighlight: "Sandra AI (YC F24)", // phrase in the summary shown in brighter text
  status: "Open to roles · Immediate joiner · Pune, India",
  resume: "/Khushal-Khode-Resume.pdf",
  // Put a portrait in /public and set its path here (e.g. "/khushal.jpg"). Leave empty to show the monogram.
  photo: "",
  email: "khushalkhode002@gmail.com",
  phone: "+91 7387119578",
  github: "https://github.com/codekhush",
  linkedin: "https://www.linkedin.com/in/khushal-khode-bb4275304",
};

// "What I do" cards. icon: one of "agent" | "rag" | "backend" (see components/About.tsx).
export type Service = { icon: "agent" | "rag" | "backend"; title: string; text: string };

export const services: Service[] = [
  {
    icon: "agent",
    title: "LLM Agents",
    text: "Agents that read context, return structured outcomes and call tools to update real systems like CRMs and booking tools.",
  },
  {
    icon: "rag",
    title: "RAG Pipelines",
    text: "Retrieval over documents and SQL data with LangChain, embeddings and FAISS, with grounded answers and sources.",
  },
  {
    icon: "backend",
    title: "Python Backends & Data",
    text: "FastAPI services, PostgreSQL design and ETL pipelines, Dockerized and deployed on AWS.",
  },
];

export const about = {
  paragraphs: [
    "I'm a Python and AI engineer with 3+ years of experience taking ideas from prototype to production. Most of my recent work is on LLM applications: agents that call tools and update real systems, RAG pipelines, and the FastAPI services and PostgreSQL data layer around them.",
    "Before that I worked across classic machine learning and NLP — training and deploying scikit-learn models, fine-tuning BERT, and building data pipelines for clients. I like owning a problem end to end and care about the parts that make AI reliable: clear tool design, evals, retries and good APIs.",
  ],
  // icon: one of "dealers" | "speed" | "setup" | "years" (see components/Stats.tsx)
  stats: [
    { icon: "dealers", value: "400+", label: "Dealerships served by the agent platform" },
    { icon: "speed", value: "30%", label: "Faster APIs after a PostgreSQL redesign" },
    { icon: "setup", value: "<2 hrs", label: "New-developer setup, down from a day" },
    { icon: "years", value: "3+", label: "Years building with Python & AI" },
  ] satisfies Stat[],
};

export const experience: Experience[] = [
  {
    company: "Atomic Loops",
    role: "Software Engineer, AI Applications",
    location: "Pune",
    period: "Apr 2025 – Present",
    clients: [
      {
        name: "Client: Sandra AI (Y Combinator F24) — LLM voice agent for car dealerships",
        points: [
          "Build the Python/FastAPI services behind an LLM voice agent handling calls for 400+ dealerships (VAPI, Pipecat, ElevenLabs).",
          "Designed the post-call agent workflow: the agent reads the transcript, returns a structured outcome and uses tool calls to create leads, log outcomes or book appointments in dealer CRM/DMS systems.",
          "Added retries, status tracking and tests for 8 critical workflows so failures never lose a lead.",
          "Redesigned PostgreSQL tables and indexes, cutting API response times by ~30%.",
        ],
      },
      {
        name: "Client: Takenaka (Japan) — construction part inspection",
        points: [
          "Integrated a defect-detection model into a mobile inspection workflow, linking flagged parts to stock records.",
        ],
      },
    ],
    tags: ["Python", "FastAPI", "LLMs", "AI Agents", "PostgreSQL", "Docker", "VAPI", "Pipecat"],
  },
  {
    company: "Visionary World Infotech",
    role: "AI / ML Engineer",
    location: "Pune",
    period: "Jul 2023 – Mar 2025",
    points: [
      "Built a RAG application over client documents and SQL data (LangChain, OpenAI embeddings, FAISS) with a tool-using agent that picks between document search and SQL.",
      "Fine-tuned a BERT text classifier (Hugging Face, PyTorch) and trained scikit-learn models with proper evaluation.",
      "Built Python/SQL ETL pipelines and served models as FastAPI APIs, Dockerized and deployed on AWS.",
    ],
    tags: ["RAG", "LangChain", "FAISS", "PyTorch", "scikit-learn", "FastAPI", "AWS"],
  },
];

// No projects shown yet. The Projects section and its nav link appear
// automatically once at least one project here is not `hidden`.
// Example:
// {
//   title: "DataLens — Document & SQL Q&A Agent",
//   description: "One endpoint that answers questions over PDFs and a SQL database.",
//   highlights: ["Agent with a vector-search tool and a SQL tool", "Cites sources; says \"I don't know\" instead of guessing"],
//   tags: ["Python", "LangChain", "OpenAI", "FAISS", "FastAPI"],
//   github: "https://github.com/codekhush/datalens",
//   demo: "",
//   featured: true,
// },
export const projects: Project[] = [];

export const skills: SkillGroup[] = [
  {
    name: "GenAI & Agents",
    items: [
      "LLMs", "AI agents", "Tool / function calling", "Structured outputs", "RAG", "Embeddings",
      "Prompt engineering", "LangChain", "LangGraph", "MCP", "OpenAI", "Anthropic",
    ],
  },
  {
    name: "Machine Learning",
    items: ["scikit-learn", "XGBoost", "PyTorch", "Hugging Face Transformers", "NLP", "Model evaluation"],
  },
  {
    name: "Backend & Data",
    items: ["Python", "FastAPI", "REST APIs", "Async Python", "SQL", "PostgreSQL", "MongoDB", "Pandas", "ETL pipelines"],
  },
  { name: "Frontend", items: ["React", "TypeScript", "JavaScript"] },
  { name: "Cloud & DevOps", items: ["Docker", "Git", "GitHub Actions", "CI/CD", "AWS", "Azure", "Linux"] },
  { name: "Voice AI", items: ["VAPI", "Pipecat", "ElevenLabs"] },
];

export const education: EducationItem[] = [
  { title: "B.Tech", issuer: "Government College of Engineering, Nagpur", period: "2019 – 2023", note: "CGPA 8.22/10" },
  { title: "Artificial Intelligence Job Simulation", issuer: "Cognizant (Forage)", period: "Apr 2024" },
  { title: "Data Analytics Essentials", issuer: "Cisco Networking Academy", period: "Apr 2024" },
  { title: "Full Stack Development (Back End, Node.js)", issuer: "Coding Ninjas", period: "Sep – Nov 2024", note: "Top Performer" },
  { title: "Full Stack Development (Front End)", issuer: "Coding Ninjas", period: "Jun – Jul 2024", note: "Top Performer" },
];

export const contact = {
  heading: "Let's build something.",
  line: "Open to AI Engineer, GenAI, ML and Python roles. Immediate joiner, open to relocation.",
};

// Helpers
export const visibleProjects = projects
  .filter((p) => !p.hidden)
  .sort((a, b) => Number(!!b.featured) - Number(!!a.featured));

export const navItems: Link[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  ...(visibleProjects.length ? [{ label: "Projects", href: "#projects" }] : []),
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];
