export const skillGroups = [
  { title: "Backend", skills: ["Python", "FastAPI", "Java", "Spring Boot", "REST APIs", "JWT", "SQLAlchemy"] },
  { title: "AI", skills: ["RAG", "OpenAI API", "Embeddings", "Vector Search", "Vector Databases", "pgvector"] },
  { title: "Cloud & DevOps", skills: ["AWS", "Docker", "Docker Compose", "Kubernetes", "Nginx", "GitHub Actions", "Jenkins", "Prometheus", "Grafana"] },
  { title: "Database", skills: ["PostgreSQL", "SQL"] },
  { title: "Frontend", skills: ["React", "Vite", "JavaScript", "HTML", "CSS"] },
  { title: "Tools", skills: ["Git", "GitHub", "Linux"] },
];

export const currentlyUsing = ["React", "Vite", "CSS Variables", "Lucide Icons"];

export const buildCards = [
  {
    title: "AI Systems",
    icon: "BrainCircuit",
    description:
      "RAG applications, embeddings, vector search and LLM workflows that connect language models to real company knowledge.",
    concepts: ["Retrieval-Augmented Generation", "Embeddings", "Vector Search", "AI Workflows"],
  },
  {
    title: "Backend Systems",
    icon: "ServerCog",
    description:
      "APIs, authentication, RBAC, database-backed services and backend architecture designed around maintainable application flows.",
    concepts: ["REST APIs", "JWT", "RBAC", "Databases"],
  },
  {
    title: "Cloud & DevOps",
    icon: "CloudCog",
    description:
      "Containerized deployments, CI/CD pipelines, reverse proxies, cloud servers and monitoring for production-like environments.",
    concepts: ["Docker", "AWS", "Nginx", "CI/CD", "Monitoring"],
  },
];

export const currentBuild = {
  title: "Company RAG",
  summary:
    "A production-style company knowledge assistant combining document ingestion, vector search, role-based access and cloud deployment.",
  implemented: [
    "Document ingestion and PDF upload",
    "Chunking, embeddings and vector search",
    "JWT authentication and RBAC",
    "AWS deployment workflow",
    "CI/CD and containerized infrastructure",
    "Prometheus and Grafana monitoring setup",
  ],
  exploring: [
    "RAG evaluation and retrieval quality improvements",
    "Document lifecycle and source management",
    "Usage analytics and richer observability",
    "More advanced admin workflows",
  ],
};
