export const projects = [
  {
    title: "Company RAG",
    slug: "company-rag",
    subtitle: "Enterprise AI Knowledge Assistant",
    description:
      "An enterprise-focused RAG platform that transforms internal company documents into a searchable AI knowledge base.",
    longDescription:
      "Company RAG combines document ingestion, chunking, vector embeddings, pgvector similarity search, source-aware answers, authentication, RBAC, cloud deployment, CI/CD and monitoring into one production-style AI system.",
    status: "Primary project",
    year: "2026",
    featured: true,
    image: "/projects/company-rag/dashboard.png",
    screenshots: [
      "/projects/company-rag/dashboard.png",
      "/projects/company-rag/chat.png",
      "/projects/company-rag/documents.png",
      "/projects/company-rag/grafana.png",
    ],
    technologies: [
      "React",
      "Vite",
      "FastAPI",
      "Python",
      "SQLAlchemy",
      "PostgreSQL",
      "pgvector",
      "OpenAI API",
      "Docker",
      "AWS EC2",
      "Nginx",
      "GitHub Actions",
      "Prometheus",
      "Grafana",
    ],
    tags: ["RAG", "Vector Search", "RBAC", "AWS", "CI/CD", "Monitoring"],
    highlights: [
      "PDF upload, ingestion, chunking and embeddings pipeline",
      "Vector similarity search with PostgreSQL and pgvector",
      "AI question answering with source-aware responses",
      "JWT authentication with ADMIN / MANAGER / USER roles",
      "Dockerized AWS deployment behind Nginx with SSL-ready reverse proxy",
      "GitHub Actions, Docker Hub, Prometheus and Grafana workflow",
    ],
    architecture: ["React", "Nginx", "FastAPI", "PostgreSQL + pgvector", "OpenAI"],
    githubUrl: "https://github.com/yigitsancar/company-rag-assistant",
    liveUrl: "", // TODO: add live demo URL if public
  },
  {
    title: "SecureBank",
    slug: "securebank",
    subtitle: "Full-stack banking and DevOps workflow demo",
    description:
      "A full-stack banking application used to practice production-style backend, deployment and DevOps workflows.",
    longDescription:
      "SecureBank is positioned as a software and infrastructure demonstration project, focused on authentication, backend APIs, containerization, AWS deployment, reverse proxy configuration and monitoring—not as a real financial service.",
    status: "DevOps demo",
    year: "2026",
    featured: false,
    image: "/projects/securebank/hero.png",
    technologies: [
      "Java",
      "Spring Boot",
      "React",
      "JWT",
      "Docker",
      "AWS EC2",
      "Nginx",
      "GitHub Actions",
      "Prometheus",
      "Grafana",
    ],
    tags: ["Spring Boot", "JWT", "Docker", "AWS", "Monitoring"],
    highlights: [
      "Backend API and authentication practice with Spring Boot",
      "Containerized deployment workflow",
      "Reverse proxy and monitoring-oriented infrastructure setup",
    ],
    githubUrl: "https://github.com/yigitsancar/securebank-devops-platform",
    liveUrl: "",
  },
  {
    title: "Containerized Application Infrastructure",
    slug: "containerized-application-infrastructure",
    subtitle: "Kubernetes and CI/CD infrastructure experimentation",
    description:
      "A DevOps-focused project exploring container orchestration, deployments, services, replicas, CI/CD and containerized databases.",
    longDescription:
      "Infrastructure experiments using Docker, Kubernetes, Minikube, Jenkins and PostgreSQL to understand how application services are packaged, deployed, scaled and connected in containerized environments.",
    status: "Infrastructure lab",
    year: "2026",
    featured: false,
    image: "",
    technologies: ["Docker", "Kubernetes", "Minikube", "Jenkins", "PostgreSQL"],
    tags: ["Kubernetes", "CI/CD", "PostgreSQL", "Orchestration"],
    highlights: [
      "Kubernetes deployments, services and replica concepts",
      "Containerized database and application service experiments",
      "CI/CD workflow exploration with Jenkins",
    ],
    githubUrl: "https://github.com/yigitsancar/securebank-k8s",
    liveUrl: "",
  },
];

export const featuredProject = projects.find((project) => project.featured);
export const secondaryProjects = projects.filter((project) => !project.featured);
