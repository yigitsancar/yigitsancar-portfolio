export const blogPosts = {
  "en": [
    {
      "slug": "rag-company-rag",
      "title": "What is RAG, and how did I use it in Company RAG?",
      "excerpt": "A beginner-friendly but project-based explanation of retrieval, embeddings, pgvector and FastAPI working together so a language model can answer from private company documents.",
      "category": "AI / RAG",
      "date": "2026",
      "readTime": "8 min read",
      "relatedProject": "Company RAG",
      "tags": [
        "RAG",
        "Embeddings",
        "pgvector",
        "FastAPI"
      ],
      "sections": [
        {
          "heading": "What this technology means in general",
          "body": "RAG means Retrieval-Augmented Generation. In simple terms, the application first finds relevant information from a knowledge source and then gives that information to the language model before asking it to answer. This is different from asking the model to rely only on its general training knowledge. RAG is useful when the answer should depend on private, recent or domain-specific documents."
        },
        {
          "heading": "Where I used it",
          "body": "In Company RAG, users upload PDF documents and ask natural-language questions about them. The backend extracts the text, splits it into chunks, creates embeddings, stores them with pgvector and retrieves the most relevant chunks before calling the OpenAI API.",
          "bullets": [
            "Retrieve context before generation",
            "Store and compare embeddings",
            "Keep answers connected to sources"
          ]
        },
        {
          "heading": "What problem it solved",
          "body": "The problem was that a normal chatbot does not automatically know uploaded company files. RAG reduced the gap between a generic answer and an answer grounded in project documents."
        },
        {
          "heading": "How it connects to the project architecture",
          "body": "In the project, this technology was not a separate name added to the stack list. It had a place in the flow: receiving requests, storing data, deploying services, securing routes, preparing documents, monitoring runtime behavior or improving the user interface. Thinking about that place helped me explain the system more clearly."
        },
        {
          "heading": "What I learned",
          "body": "I learned that RAG quality is not only about the model. Chunk size, embedding quality, retrieval strategy, database design and prompt construction all affect the final answer."
        }
      ],
      "categoryGroup": "AI / RAG"
    },
    {
      "slug": "docker-projects",
      "title": "What problem did Docker solve in my projects?",
      "excerpt": "A practical explanation of containers, images and runtime consistency across local development and Linux server deployments.",
      "category": "Cloud / DevOps",
      "date": "2026",
      "readTime": "7 min read",
      "relatedProject": "Company RAG · SecureBank",
      "tags": [
        "Docker",
        "Containers",
        "Deployment",
        "Linux"
      ],
      "sections": [
        {
          "heading": "What this technology means in general",
          "body": "Docker packages an application with the runtime environment it needs. An image is the packaged template, and a container is a running instance of that image. For beginners, the key idea is consistency: instead of relying on everything installed manually on one machine, the project describes its own runtime more explicitly."
        },
        {
          "heading": "Where I used it",
          "body": "I used Docker around Company RAG and SecureBank to package backend services, connect them with databases and make deployment steps easier to repeat on a server.",
          "bullets": [
            "Image vs container",
            "Explicit runtime configuration",
            "Better local-server consistency"
          ]
        },
        {
          "heading": "What problem it solved",
          "body": "It reduced environment surprises. The question changed from “what did I install on this machine?” to “what does the Dockerfile or compose file define?”"
        },
        {
          "heading": "How it connects to the project architecture",
          "body": "In the project, this technology was not a separate name added to the stack list. It had a place in the flow: receiving requests, storing data, deploying services, securing routes, preparing documents, monitoring runtime behavior or improving the user interface. Thinking about that place helped me explain the system more clearly."
        },
        {
          "heading": "What I learned",
          "body": "Docker taught me that deployment includes ports, environment variables, volumes, networks and startup order, not only source code."
        }
      ],
      "categoryGroup": "Cloud / DevOps"
    },
    {
      "slug": "github-actions-deployment",
      "title": "Automating deployment with GitHub Actions",
      "excerpt": "How CI/CD turns checking, building and deploying a project into a repeatable workflow that lives inside the repository.",
      "category": "CI/CD",
      "date": "2026",
      "readTime": "7 min read",
      "relatedProject": "Portfolio · Company RAG",
      "tags": [
        "GitHub Actions",
        "CI/CD",
        "Build",
        "Deploy"
      ],
      "sections": [
        {
          "heading": "What this technology means in general",
          "body": "GitHub Actions is an automation platform built into GitHub. It runs workflows in response to repository events such as push or pull request. CI usually means checking whether the code still works; CD means taking verified code toward deployment. Together, they make delivery less dependent on manual memory."
        },
        {
          "heading": "Where I used it",
          "body": "This portfolio uses a GitHub Pages workflow that installs dependencies, runs lint, builds the Vite app and publishes the dist output. Backend projects can extend the same idea by building Docker images and restarting server services.",
          "bullets": [
            "Run checks automatically",
            "Build from source control",
            "Stop broken output before publishing"
          ]
        },
        {
          "heading": "What problem it solved",
          "body": "It made deployment visible. Instead of “I uploaded it somehow”, the project has a defined path from source code to public output."
        },
        {
          "heading": "How it connects to the project architecture",
          "body": "In the project, this technology was not a separate name added to the stack list. It had a place in the flow: receiving requests, storing data, deploying services, securing routes, preparing documents, monitoring runtime behavior or improving the user interface. Thinking about that place helped me explain the system more clearly."
        },
        {
          "heading": "What I learned",
          "body": "A workflow file is also documentation. If a clean CI machine can build the project, the setup is more trustworthy."
        }
      ],
      "categoryGroup": "Cloud / DevOps"
    },
    {
      "slug": "prometheus-grafana-monitoring",
      "title": "What does monitoring with Prometheus and Grafana mean?",
      "excerpt": "Why deployed applications need runtime signals, metrics and dashboards instead of only a one-time “it opens” check.",
      "category": "Observability",
      "date": "2026",
      "readTime": "7 min read",
      "relatedProject": "Company RAG · SecureBank",
      "tags": [
        "Prometheus",
        "Grafana",
        "Metrics",
        "Monitoring"
      ],
      "sections": [
        {
          "heading": "What this technology means in general",
          "body": "Monitoring means collecting information about a running system. Prometheus focuses on collecting metrics such as request counts, response times and service health. Grafana visualizes those metrics as dashboards. The goal is not decoration; it is making system behavior easier to inspect."
        },
        {
          "heading": "Where I used it",
          "body": "In Company RAG and SecureBank, monitoring supported the production-style story: deployed services should be observable, not only started once.",
          "bullets": [
            "Collect metrics",
            "Visualize dashboards",
            "Debug with runtime signals"
          ]
        },
        {
          "heading": "What problem it solved",
          "body": "Metrics help answer questions screenshots cannot: is the service up, are requests increasing, is memory stable, where should debugging begin?"
        },
        {
          "heading": "How it connects to the project architecture",
          "body": "In the project, this technology was not a separate name added to the stack list. It had a place in the flow: receiving requests, storing data, deploying services, securing routes, preparing documents, monitoring runtime behavior or improving the user interface. Thinking about that place helped me explain the system more clearly."
        },
        {
          "heading": "What I learned",
          "body": "I learned that operating a system is part of engineering. Feedback loops matter after deployment."
        }
      ],
      "categoryGroup": "Observability"
    },
    {
      "slug": "fastapi-rag-backend",
      "title": "What did FastAPI teach me while building a RAG backend?",
      "excerpt": "A beginner-friendly explanation of what FastAPI is, where I used it and what it helped me understand in real project work.",
      "category": "Backend",
      "date": "2026",
      "readTime": "6 min read",
      "relatedProject": "Company RAG",
      "tags": [
        "FastAPI",
        "Python",
        "REST API",
        "RAG"
      ],
      "sections": [
        {
          "heading": "What this technology means in general",
          "body": "FastAPI is a modern Python framework for building APIs. It uses Python type hints, request validation and automatic API documentation to make backend endpoints clearer."
        },
        {
          "heading": "Where I used it",
          "body": "Company RAG’de doküman yükleme, chat, kaynak yönetimi, authentication ve RAG akışını FastAPI endpoint’leri üzerinden yönettim.",
          "bullets": [
            "General concept",
            "Project usage",
            "What I learned"
          ]
        },
        {
          "heading": "What problem it solved",
          "body": "The main value was making the project more understandable and closer to real development practice. Instead of listing the technology as a badge, I can explain what responsibility it handled and why it mattered in the system."
        },
        {
          "heading": "How it connects to the project architecture",
          "body": "In the project, this technology was not a separate name added to the stack list. It had a place in the flow: receiving requests, storing data, deploying services, securing routes, preparing documents, monitoring runtime behavior or improving the user interface. Thinking about that place helped me explain the system more clearly."
        },
        {
          "heading": "What I learned",
          "body": "I learned to connect the tool to a real engineering decision: where it belongs in the architecture, what problem it solves and what trade-offs or limitations I should keep in mind."
        }
      ],
      "categoryGroup": "Backend & APIs"
    },
    {
      "slug": "postgresql-system-center",
      "title": "How did PostgreSQL become the center of my backend projects?",
      "excerpt": "A beginner-friendly explanation of what PostgreSQL is, where I used it and what it helped me understand in real project work.",
      "category": "Database",
      "date": "2026",
      "readTime": "6 min read",
      "relatedProject": "Company RAG · SecureBank",
      "tags": [
        "PostgreSQL",
        "SQL",
        "Database",
        "Backend"
      ],
      "sections": [
        {
          "heading": "What this technology means in general",
          "body": "PostgreSQL is a relational database that stores structured data in tables and lets applications query relationships reliably with SQL."
        },
        {
          "heading": "Where I used it",
          "body": "Company RAG’de kullanıcılar, dokümanlar, kaynaklar ve pgvector verileri; SecureBank’te kullanıcılar ve işlemler PostgreSQL üzerinde tutuldu.",
          "bullets": [
            "General concept",
            "Project usage",
            "What I learned"
          ]
        },
        {
          "heading": "What problem it solved",
          "body": "The main value was making the project more understandable and closer to real development practice. Instead of listing the technology as a badge, I can explain what responsibility it handled and why it mattered in the system."
        },
        {
          "heading": "How it connects to the project architecture",
          "body": "In the project, this technology was not a separate name added to the stack list. It had a place in the flow: receiving requests, storing data, deploying services, securing routes, preparing documents, monitoring runtime behavior or improving the user interface. Thinking about that place helped me explain the system more clearly."
        },
        {
          "heading": "What I learned",
          "body": "I learned to connect the tool to a real engineering decision: where it belongs in the architecture, what problem it solves and what trade-offs or limitations I should keep in mind."
        }
      ],
      "categoryGroup": "Data & Databases"
    },
    {
      "slug": "jwt-authentication-backend",
      "title": "What is JWT authentication, and why is frontend-only control not enough?",
      "excerpt": "A beginner-friendly explanation of what JWT is, where I used it and what it helped me understand in real project work.",
      "category": "Security",
      "date": "2026",
      "readTime": "6 min read",
      "relatedProject": "Company RAG · SecureBank",
      "tags": [
        "JWT",
        "Authentication",
        "Backend",
        "Security"
      ],
      "sections": [
        {
          "heading": "What this technology means in general",
          "body": "JWT is a signed token format used to carry identity information between client and backend after login. The backend verifies the token before protected actions."
        },
        {
          "heading": "Where I used it",
          "body": "Company RAG ve SecureBank’te kullanıcı girişinden sonra protected endpoint’lere token ile erişim mantığını kullandım.",
          "bullets": [
            "General concept",
            "Project usage",
            "What I learned"
          ]
        },
        {
          "heading": "What problem it solved",
          "body": "The main value was making the project more understandable and closer to real development practice. Instead of listing the technology as a badge, I can explain what responsibility it handled and why it mattered in the system."
        },
        {
          "heading": "How it connects to the project architecture",
          "body": "In the project, this technology was not a separate name added to the stack list. It had a place in the flow: receiving requests, storing data, deploying services, securing routes, preparing documents, monitoring runtime behavior or improving the user interface. Thinking about that place helped me explain the system more clearly."
        },
        {
          "heading": "What I learned",
          "body": "I learned to connect the tool to a real engineering decision: where it belongs in the architecture, what problem it solves and what trade-offs or limitations I should keep in mind."
        }
      ],
      "categoryGroup": "Security"
    },
    {
      "slug": "rbac-roles-permissions",
      "title": "What is RBAC, and why did I separate Admin, Manager and User roles?",
      "excerpt": "A beginner-friendly explanation of what RBAC is, where I used it and what it helped me understand in real project work.",
      "category": "Security",
      "date": "2026",
      "readTime": "6 min read",
      "relatedProject": "Company RAG",
      "tags": [
        "RBAC",
        "Roles",
        "Authorization",
        "Admin"
      ],
      "sections": [
        {
          "heading": "What this technology means in general",
          "body": "RBAC means Role-Based Access Control. Instead of letting every user do everything, the application maps permissions to roles."
        },
        {
          "heading": "Where I used it",
          "body": "Company RAG’de ADMIN, MANAGER ve USER rollerini ayırarak kullanıcı yönetimi, kaynak yönetimi ve normal kullanım sorumluluklarını farklılaştırdım.",
          "bullets": [
            "General concept",
            "Project usage",
            "What I learned"
          ]
        },
        {
          "heading": "What problem it solved",
          "body": "The main value was making the project more understandable and closer to real development practice. Instead of listing the technology as a badge, I can explain what responsibility it handled and why it mattered in the system."
        },
        {
          "heading": "How it connects to the project architecture",
          "body": "In the project, this technology was not a separate name added to the stack list. It had a place in the flow: receiving requests, storing data, deploying services, securing routes, preparing documents, monitoring runtime behavior or improving the user interface. Thinking about that place helped me explain the system more clearly."
        },
        {
          "heading": "What I learned",
          "body": "I learned to connect the tool to a real engineering decision: where it belongs in the architecture, what problem it solves and what trade-offs or limitations I should keep in mind."
        }
      ],
      "categoryGroup": "Security"
    },
    {
      "slug": "nginx-reverse-proxy",
      "title": "What did Nginx do as a reverse proxy in my deployments?",
      "excerpt": "A beginner-friendly explanation of what Nginx is, where I used it and what it helped me understand in real project work.",
      "category": "Cloud / DevOps",
      "date": "2026",
      "readTime": "6 min read",
      "relatedProject": "Company RAG · SecureBank",
      "tags": [
        "Nginx",
        "Reverse Proxy",
        "Deployment",
        "AWS EC2"
      ],
      "sections": [
        {
          "heading": "What this technology means in general",
          "body": "Nginx is a web server that can also act as a reverse proxy: it receives public traffic and forwards it to internal application services."
        },
        {
          "heading": "Where I used it",
          "body": "Deployment pratiğimde domain’den gelen istekleri frontend veya backend servislerine yönlendirmek ve public giriş noktasını sade tutmak için Nginx kullandım.",
          "bullets": [
            "General concept",
            "Project usage",
            "What I learned"
          ]
        },
        {
          "heading": "What problem it solved",
          "body": "The main value was making the project more understandable and closer to real development practice. Instead of listing the technology as a badge, I can explain what responsibility it handled and why it mattered in the system."
        },
        {
          "heading": "How it connects to the project architecture",
          "body": "In the project, this technology was not a separate name added to the stack list. It had a place in the flow: receiving requests, storing data, deploying services, securing routes, preparing documents, monitoring runtime behavior or improving the user interface. Thinking about that place helped me explain the system more clearly."
        },
        {
          "heading": "What I learned",
          "body": "I learned to connect the tool to a real engineering decision: where it belongs in the architecture, what problem it solves and what trade-offs or limitations I should keep in mind."
        }
      ],
      "categoryGroup": "Cloud / DevOps"
    },
    {
      "slug": "pgvector-vector-search",
      "title": "What is vector search, and what did pgvector add to my RAG project?",
      "excerpt": "A beginner-friendly explanation of what pgvector is, where I used it and what it helped me understand in real project work.",
      "category": "AI / Database",
      "date": "2026",
      "readTime": "6 min read",
      "relatedProject": "Company RAG · Local RAG",
      "tags": [
        "pgvector",
        "Vector Search",
        "Embeddings",
        "PostgreSQL"
      ],
      "sections": [
        {
          "heading": "What this technology means in general",
          "body": "Vector search compares the meaning of text by using embeddings, which are numeric representations of content. pgvector adds vector storage and similarity search to PostgreSQL."
        },
        {
          "heading": "Where I used it",
          "body": "Company RAG’de soru embedding’i ile doküman chunk embedding’lerini karşılaştırıp en alakalı parçaları RAG prompt’una taşımak için pgvector kullandım.",
          "bullets": [
            "General concept",
            "Project usage",
            "What I learned"
          ]
        },
        {
          "heading": "What problem it solved",
          "body": "The main value was making the project more understandable and closer to real development practice. Instead of listing the technology as a badge, I can explain what responsibility it handled and why it mattered in the system."
        },
        {
          "heading": "How it connects to the project architecture",
          "body": "In the project, this technology was not a separate name added to the stack list. It had a place in the flow: receiving requests, storing data, deploying services, securing routes, preparing documents, monitoring runtime behavior or improving the user interface. Thinking about that place helped me explain the system more clearly."
        },
        {
          "heading": "What I learned",
          "body": "I learned to connect the tool to a real engineering decision: where it belongs in the architecture, what problem it solves and what trade-offs or limitations I should keep in mind."
        }
      ],
      "categoryGroup": "AI / RAG"
    },
    {
      "slug": "aws-ec2-deployment",
      "title": "What did deploying on AWS EC2 teach me?",
      "excerpt": "A beginner-friendly explanation of what AWS EC2 is, where I used it and what it helped me understand in real project work.",
      "category": "Cloud / DevOps",
      "date": "2026",
      "readTime": "6 min read",
      "relatedProject": "Company RAG · SecureBank",
      "tags": [
        "AWS EC2",
        "Linux",
        "Deployment",
        "Nginx"
      ],
      "sections": [
        {
          "heading": "What this technology means in general",
          "body": "AWS EC2 provides virtual servers in the cloud. For a developer, it feels like managing a remote Linux machine where applications, Docker services and Nginx can run."
        },
        {
          "heading": "Where I used it",
          "body": "Company RAG ve SecureBank deployment hikâyelerinde EC2 tarzı sunucu operasyonları üzerinden SSH, port, firewall, environment variable ve servis yönetimi pratiği yaptım.",
          "bullets": [
            "General concept",
            "Project usage",
            "What I learned"
          ]
        },
        {
          "heading": "What problem it solved",
          "body": "The main value was making the project more understandable and closer to real development practice. Instead of listing the technology as a badge, I can explain what responsibility it handled and why it mattered in the system."
        },
        {
          "heading": "How it connects to the project architecture",
          "body": "In the project, this technology was not a separate name added to the stack list. It had a place in the flow: receiving requests, storing data, deploying services, securing routes, preparing documents, monitoring runtime behavior or improving the user interface. Thinking about that place helped me explain the system more clearly."
        },
        {
          "heading": "What I learned",
          "body": "I learned to connect the tool to a real engineering decision: where it belongs in the architecture, what problem it solves and what trade-offs or limitations I should keep in mind."
        }
      ],
      "categoryGroup": "Cloud / DevOps"
    },
    {
      "slug": "react-product-ui",
      "title": "How did React help me model product flows, not only screens?",
      "excerpt": "A beginner-friendly explanation of what React is, where I used it and what it helped me understand in real project work.",
      "category": "Frontend",
      "date": "2026",
      "readTime": "6 min read",
      "relatedProject": "Portfolio · Company RAG · SecureBank",
      "tags": [
        "React",
        "Components",
        "Frontend",
        "UI"
      ],
      "sections": [
        {
          "heading": "What this technology means in general",
          "body": "React is a JavaScript library for building user interfaces from components. Components help split a page into reusable, state-aware pieces."
        },
        {
          "heading": "Where I used it",
          "body": "Portföyde bölümleri ve dil duyarlı içeriği; Company RAG ve SecureBank’te login, dashboard, chat, listeleme ve admin ekranlarını React ile modelledim.",
          "bullets": [
            "General concept",
            "Project usage",
            "What I learned"
          ]
        },
        {
          "heading": "What problem it solved",
          "body": "The main value was making the project more understandable and closer to real development practice. Instead of listing the technology as a badge, I can explain what responsibility it handled and why it mattered in the system."
        },
        {
          "heading": "How it connects to the project architecture",
          "body": "In the project, this technology was not a separate name added to the stack list. It had a place in the flow: receiving requests, storing data, deploying services, securing routes, preparing documents, monitoring runtime behavior or improving the user interface. Thinking about that place helped me explain the system more clearly."
        },
        {
          "heading": "What I learned",
          "body": "I learned to connect the tool to a real engineering decision: where it belongs in the architecture, what problem it solves and what trade-offs or limitations I should keep in mind."
        }
      ],
      "categoryGroup": "Frontend & Web"
    },
    {
      "slug": "spring-boot-securebank",
      "title": "What did Spring Boot teach me while building SecureBank?",
      "excerpt": "A beginner-friendly explanation of what Spring Boot is, where I used it and what it helped me understand in real project work.",
      "category": "Backend",
      "date": "2026",
      "readTime": "6 min read",
      "relatedProject": "SecureBank",
      "tags": [
        "Spring Boot",
        "Java",
        "REST API",
        "PostgreSQL"
      ],
      "sections": [
        {
          "heading": "What this technology means in general",
          "body": "Spring Boot is a Java framework that helps build backend applications with structured layers such as controllers, services, repositories and configuration."
        },
        {
          "heading": "Where I used it",
          "body": "SecureBank’te controller-service-repository yapısı, JWT security, PostgreSQL persistence ve banking-style transaction endpoint’leri için Spring Boot kullandım.",
          "bullets": [
            "General concept",
            "Project usage",
            "What I learned"
          ]
        },
        {
          "heading": "What problem it solved",
          "body": "The main value was making the project more understandable and closer to real development practice. Instead of listing the technology as a badge, I can explain what responsibility it handled and why it mattered in the system."
        },
        {
          "heading": "How it connects to the project architecture",
          "body": "In the project, this technology was not a separate name added to the stack list. It had a place in the flow: receiving requests, storing data, deploying services, securing routes, preparing documents, monitoring runtime behavior or improving the user interface. Thinking about that place helped me explain the system more clearly."
        },
        {
          "heading": "What I learned",
          "body": "I learned to connect the tool to a real engineering decision: where it belongs in the architecture, what problem it solves and what trade-offs or limitations I should keep in mind."
        }
      ],
      "categoryGroup": "Backend & APIs"
    },
    {
      "slug": "openai-api-rag-context",
      "title": "How did I use the OpenAI API inside Company RAG?",
      "excerpt": "A beginner-friendly explanation of what OpenAI API is, where I used it and what it helped me understand in real project work.",
      "category": "AI / LLM",
      "date": "2026",
      "readTime": "6 min read",
      "relatedProject": "Company RAG",
      "tags": [
        "OpenAI API",
        "LLM",
        "Prompting",
        "RAG"
      ],
      "sections": [
        {
          "heading": "What this technology means in general",
          "body": "The OpenAI API lets an application send prompts to a language model and receive generated text. In a RAG system, the useful part is giving the model the right retrieved context."
        },
        {
          "heading": "Where I used it",
          "body": "Company RAG’de OpenAI API çağrısını retrieval’dan sonra yaptım: önce ilgili doküman parçaları bulundu, sonra bu bağlam ile cevap üretildi.",
          "bullets": [
            "General concept",
            "Project usage",
            "What I learned"
          ]
        },
        {
          "heading": "What problem it solved",
          "body": "The main value was making the project more understandable and closer to real development practice. Instead of listing the technology as a badge, I can explain what responsibility it handled and why it mattered in the system."
        },
        {
          "heading": "How it connects to the project architecture",
          "body": "In the project, this technology was not a separate name added to the stack list. It had a place in the flow: receiving requests, storing data, deploying services, securing routes, preparing documents, monitoring runtime behavior or improving the user interface. Thinking about that place helped me explain the system more clearly."
        },
        {
          "heading": "What I learned",
          "body": "I learned to connect the tool to a real engineering decision: where it belongs in the architecture, what problem it solves and what trade-offs or limitations I should keep in mind."
        }
      ],
      "categoryGroup": "AI / RAG"
    },
    {
      "slug": "docker-compose-multi-service",
      "title": "How did Docker Compose help me run multi-service projects?",
      "excerpt": "A beginner-friendly explanation of what Docker Compose is, where I used it and what it helped me understand in real project work.",
      "category": "Cloud / DevOps",
      "date": "2026",
      "readTime": "6 min read",
      "relatedProject": "Company RAG · SecureBank",
      "tags": [
        "Docker Compose",
        "Services",
        "PostgreSQL",
        "Nginx"
      ],
      "sections": [
        {
          "heading": "What this technology means in general",
          "body": "Docker Compose is a tool for defining multiple containers in one YAML file. It describes services, ports, volumes, networks and environment variables together."
        },
        {
          "heading": "Where I used it",
          "body": "Company RAG ve SecureBank’te backend, database, reverse proxy ve monitoring gibi parçaları tek sistem gibi düşünmek için Compose mantığından yararlandım.",
          "bullets": [
            "General concept",
            "Project usage",
            "What I learned"
          ]
        },
        {
          "heading": "What problem it solved",
          "body": "The main value was making the project more understandable and closer to real development practice. Instead of listing the technology as a badge, I can explain what responsibility it handled and why it mattered in the system."
        },
        {
          "heading": "How it connects to the project architecture",
          "body": "In the project, this technology was not a separate name added to the stack list. It had a place in the flow: receiving requests, storing data, deploying services, securing routes, preparing documents, monitoring runtime behavior or improving the user interface. Thinking about that place helped me explain the system more clearly."
        },
        {
          "heading": "What I learned",
          "body": "I learned to connect the tool to a real engineering decision: where it belongs in the architecture, what problem it solves and what trade-offs or limitations I should keep in mind."
        }
      ],
      "categoryGroup": "Cloud / DevOps"
    },
    {
      "slug": "ci-cd-general-flow",
      "title": "What is CI/CD, and why is writing code not the whole delivery process?",
      "excerpt": "A beginner-friendly explanation of what CI/CD is, where I used it and what it helped me understand in real project work.",
      "category": "CI/CD",
      "date": "2026",
      "readTime": "6 min read",
      "relatedProject": "Portfolio · Company RAG · SecureBank",
      "tags": [
        "CI/CD",
        "Automation",
        "Pipeline",
        "Deploy"
      ],
      "sections": [
        {
          "heading": "What this technology means in general",
          "body": "CI/CD is the practice of automatically checking, building and sometimes deploying software. It turns delivery into a repeatable pipeline instead of a set of manual steps."
        },
        {
          "heading": "Where I used it",
          "body": "Portföyde GitHub Pages yayınlama, backend projelerinde Docker image ve server update süreçleri bu mantıkla ilişkilendi.",
          "bullets": [
            "General concept",
            "Project usage",
            "What I learned"
          ]
        },
        {
          "heading": "What problem it solved",
          "body": "The main value was making the project more understandable and closer to real development practice. Instead of listing the technology as a badge, I can explain what responsibility it handled and why it mattered in the system."
        },
        {
          "heading": "How it connects to the project architecture",
          "body": "In the project, this technology was not a separate name added to the stack list. It had a place in the flow: receiving requests, storing data, deploying services, securing routes, preparing documents, monitoring runtime behavior or improving the user interface. Thinking about that place helped me explain the system more clearly."
        },
        {
          "heading": "What I learned",
          "body": "I learned to connect the tool to a real engineering decision: where it belongs in the architecture, what problem it solves and what trade-offs or limitations I should keep in mind."
        }
      ],
      "categoryGroup": "Cloud / DevOps"
    },
    {
      "slug": "linux-terminal-deployment",
      "title": "What did Linux terminal work teach me during deployment?",
      "excerpt": "A beginner-friendly explanation of what Linux is, where I used it and what it helped me understand in real project work.",
      "category": "Cloud / DevOps",
      "date": "2026",
      "readTime": "6 min read",
      "relatedProject": "Company RAG · SecureBank",
      "tags": [
        "Linux",
        "Ubuntu",
        "SSH",
        "Terminal"
      ],
      "sections": [
        {
          "heading": "What this technology means in general",
          "body": "Linux is the operating system behind many servers. Terminal usage means managing files, processes, logs, permissions, packages and services through commands instead of a graphical interface."
        },
        {
          "heading": "Where I used it",
          "body": "EC2 üzerinde SSH ile bağlanma, Docker servislerini kontrol etme, log okuma, portları inceleme ve Nginx yapılandırmasını anlamada Linux terminalini kullandım.",
          "bullets": [
            "General concept",
            "Project usage",
            "What I learned"
          ]
        },
        {
          "heading": "What problem it solved",
          "body": "The main value was making the project more understandable and closer to real development practice. Instead of listing the technology as a badge, I can explain what responsibility it handled and why it mattered in the system."
        },
        {
          "heading": "How it connects to the project architecture",
          "body": "In the project, this technology was not a separate name added to the stack list. It had a place in the flow: receiving requests, storing data, deploying services, securing routes, preparing documents, monitoring runtime behavior or improving the user interface. Thinking about that place helped me explain the system more clearly."
        },
        {
          "heading": "What I learned",
          "body": "I learned to connect the tool to a real engineering decision: where it belongs in the architecture, what problem it solves and what trade-offs or limitations I should keep in mind."
        }
      ],
      "categoryGroup": "Cloud / DevOps"
    },
    {
      "slug": "ssl-lets-encrypt-https",
      "title": "Why do HTTPS and Let’s Encrypt matter in deployment?",
      "excerpt": "A beginner-friendly explanation of what HTTPS is, where I used it and what it helped me understand in real project work.",
      "category": "Cloud / Security",
      "date": "2026",
      "readTime": "6 min read",
      "relatedProject": "Portfolio · Company RAG",
      "tags": [
        "HTTPS",
        "SSL",
        "Let’s Encrypt",
        "Nginx"
      ],
      "sections": [
        {
          "heading": "What this technology means in general",
          "body": "HTTPS encrypts traffic between the browser and the server. SSL/TLS certificates prove the domain identity and enable that encrypted connection. Let’s Encrypt provides free automated certificates."
        },
        {
          "heading": "Where I used it",
          "body": "Domain, Nginx ve public deployment konularında HTTPS’in yalnızca teknik detay değil, kullanıcı güveni ve production hazırlığı açısından önemli olduğunu gördüm.",
          "bullets": [
            "General concept",
            "Project usage",
            "What I learned"
          ]
        },
        {
          "heading": "What problem it solved",
          "body": "The main value was making the project more understandable and closer to real development practice. Instead of listing the technology as a badge, I can explain what responsibility it handled and why it mattered in the system."
        },
        {
          "heading": "How it connects to the project architecture",
          "body": "In the project, this technology was not a separate name added to the stack list. It had a place in the flow: receiving requests, storing data, deploying services, securing routes, preparing documents, monitoring runtime behavior or improving the user interface. Thinking about that place helped me explain the system more clearly."
        },
        {
          "heading": "What I learned",
          "body": "I learned to connect the tool to a real engineering decision: where it belongs in the architecture, what problem it solves and what trade-offs or limitations I should keep in mind."
        }
      ],
      "categoryGroup": "Cloud / DevOps"
    },
    {
      "slug": "rest-api-frontend-backend",
      "title": "What is a REST API, and how do frontend and backend communicate?",
      "excerpt": "A beginner-friendly explanation of what REST API is, where I used it and what it helped me understand in real project work.",
      "category": "Backend",
      "date": "2026",
      "readTime": "6 min read",
      "relatedProject": "Company RAG · SecureBank",
      "tags": [
        "REST API",
        "HTTP",
        "JSON",
        "Backend"
      ],
      "sections": [
        {
          "heading": "What this technology means in general",
          "body": "A REST API exposes backend functionality through HTTP endpoints. The frontend sends requests such as GET, POST, PUT or DELETE and receives structured data, usually JSON."
        },
        {
          "heading": "Where I used it",
          "body": "Company RAG’de doküman yükleme ve soru sorma; SecureBank’te login, para yatırma, çekme, transfer ve işlem listeleme gibi akışlar REST API mantığıyla çalıştı.",
          "bullets": [
            "General concept",
            "Project usage",
            "What I learned"
          ]
        },
        {
          "heading": "What problem it solved",
          "body": "The main value was making the project more understandable and closer to real development practice. Instead of listing the technology as a badge, I can explain what responsibility it handled and why it mattered in the system."
        },
        {
          "heading": "How it connects to the project architecture",
          "body": "In the project, this technology was not a separate name added to the stack list. It had a place in the flow: receiving requests, storing data, deploying services, securing routes, preparing documents, monitoring runtime behavior or improving the user interface. Thinking about that place helped me explain the system more clearly."
        },
        {
          "heading": "What I learned",
          "body": "I learned to connect the tool to a real engineering decision: where it belongs in the architecture, what problem it solves and what trade-offs or limitations I should keep in mind."
        }
      ],
      "categoryGroup": "Backend & APIs"
    },
    {
      "slug": "sqlalchemy-orm-backend",
      "title": "What is an ORM, and how can SQLAlchemy simplify backend work?",
      "excerpt": "A beginner-friendly explanation of what SQLAlchemy is, where I used it and what it helped me understand in real project work.",
      "category": "Database",
      "date": "2026",
      "readTime": "6 min read",
      "relatedProject": "Company RAG",
      "tags": [
        "SQLAlchemy",
        "ORM",
        "Python",
        "PostgreSQL"
      ],
      "sections": [
        {
          "heading": "What this technology means in general",
          "body": "An ORM maps database tables to code objects. Instead of writing every query as raw SQL, developers can model records and relationships in application code while still using a relational database."
        },
        {
          "heading": "Where I used it",
          "body": "Python backend tarafında PostgreSQL ile çalışırken model, query ve ilişki mantığını daha düzenli düşünmek için SQLAlchemy/ORM yaklaşımı faydalı oldu.",
          "bullets": [
            "General concept",
            "Project usage",
            "What I learned"
          ]
        },
        {
          "heading": "What problem it solved",
          "body": "The main value was making the project more understandable and closer to real development practice. Instead of listing the technology as a badge, I can explain what responsibility it handled and why it mattered in the system."
        },
        {
          "heading": "How it connects to the project architecture",
          "body": "In the project, this technology was not a separate name added to the stack list. It had a place in the flow: receiving requests, storing data, deploying services, securing routes, preparing documents, monitoring runtime behavior or improving the user interface. Thinking about that place helped me explain the system more clearly."
        },
        {
          "heading": "What I learned",
          "body": "I learned to connect the tool to a real engineering decision: where it belongs in the architecture, what problem it solves and what trade-offs or limitations I should keep in mind."
        }
      ],
      "categoryGroup": "Data & Databases"
    },
    {
      "slug": "database-migrations-schema",
      "title": "What are database migrations, and why should schema changes be tracked?",
      "excerpt": "A beginner-friendly explanation of what Migrations is, where I used it and what it helped me understand in real project work.",
      "category": "Database",
      "date": "2026",
      "readTime": "6 min read",
      "relatedProject": "Backend Projects",
      "tags": [
        "Migrations",
        "Schema",
        "Database",
        "Backend"
      ],
      "sections": [
        {
          "heading": "What this technology means in general",
          "body": "A migration is a controlled change to the database schema, such as creating a table or adding a column. It records how the database structure evolves over time."
        },
        {
          "heading": "Where I used it",
          "body": "Backend projelerinde kullanıcı, rol, doküman veya transaction gibi tablolar değiştikçe schema değişikliklerini rastgele değil takip edilebilir şekilde yönetmenin önemini gördüm.",
          "bullets": [
            "General concept",
            "Project usage",
            "What I learned"
          ]
        },
        {
          "heading": "What problem it solved",
          "body": "The main value was making the project more understandable and closer to real development practice. Instead of listing the technology as a badge, I can explain what responsibility it handled and why it mattered in the system."
        },
        {
          "heading": "How it connects to the project architecture",
          "body": "In the project, this technology was not a separate name added to the stack list. It had a place in the flow: receiving requests, storing data, deploying services, securing routes, preparing documents, monitoring runtime behavior or improving the user interface. Thinking about that place helped me explain the system more clearly."
        },
        {
          "heading": "What I learned",
          "body": "I learned to connect the tool to a real engineering decision: where it belongs in the architecture, what problem it solves and what trade-offs or limitations I should keep in mind."
        }
      ],
      "categoryGroup": "Data & Databases"
    },
    {
      "slug": "minio-object-storage-rag",
      "title": "How did MinIO help me understand object storage for document workflows?",
      "excerpt": "A beginner-friendly explanation of what MinIO is, where I used it and what it helped me understand in real project work.",
      "category": "Data / Storage",
      "date": "2026",
      "readTime": "6 min read",
      "relatedProject": "Local RAG Prototype",
      "tags": [
        "MinIO",
        "Object Storage",
        "S3",
        "RAG"
      ],
      "sections": [
        {
          "heading": "What this technology means in general",
          "body": "Object storage stores files as objects instead of rows in a relational table. It is useful for PDFs, images, backups and documents. MinIO provides an S3-compatible object storage experience locally."
        },
        {
          "heading": "Where I used it",
          "body": "Local RAG Prototype tarafında PDF/doküman yükleme senaryosunu düşünürken dosyanın kendisi ile veritabanındaki metadata’nın ayrı sorumluluklar olduğunu daha net gördüm.",
          "bullets": [
            "General concept",
            "Project usage",
            "What I learned"
          ]
        },
        {
          "heading": "What problem it solved",
          "body": "The main value was making the project more understandable and closer to real development practice. Instead of listing the technology as a badge, I can explain what responsibility it handled and why it mattered in the system."
        },
        {
          "heading": "How it connects to the project architecture",
          "body": "In the project, this technology was not a separate name added to the stack list. It had a place in the flow: receiving requests, storing data, deploying services, securing routes, preparing documents, monitoring runtime behavior or improving the user interface. Thinking about that place helped me explain the system more clearly."
        },
        {
          "heading": "What I learned",
          "body": "I learned to connect the tool to a real engineering decision: where it belongs in the architecture, what problem it solves and what trade-offs or limitations I should keep in mind."
        }
      ],
      "categoryGroup": "Data & Databases"
    },
    {
      "slug": "ollama-local-llm",
      "title": "What did Ollama teach me about running local language models?",
      "excerpt": "A beginner-friendly explanation of what Ollama is, where I used it and what it helped me understand in real project work.",
      "category": "AI / LLM",
      "date": "2026",
      "readTime": "6 min read",
      "relatedProject": "Local RAG Prototype",
      "tags": [
        "Ollama",
        "Local LLM",
        "RAG",
        "AI"
      ],
      "sections": [
        {
          "heading": "What this technology means in general",
          "body": "Ollama makes it easier to run language models locally. Instead of every experiment depending on a cloud API, a developer can test some model behavior on their own machine, depending on hardware limits."
        },
        {
          "heading": "Where I used it",
          "body": "Local RAG Prototype tarafında cloud API ile lokal model yaklaşımı arasındaki farkı anlamak için Ollama’yı öğrenme/deneme alanı olarak değerlendirdim.",
          "bullets": [
            "General concept",
            "Project usage",
            "What I learned"
          ]
        },
        {
          "heading": "What problem it solved",
          "body": "The main value was making the project more understandable and closer to real development practice. Instead of listing the technology as a badge, I can explain what responsibility it handled and why it mattered in the system."
        },
        {
          "heading": "How it connects to the project architecture",
          "body": "In the project, this technology was not a separate name added to the stack list. It had a place in the flow: receiving requests, storing data, deploying services, securing routes, preparing documents, monitoring runtime behavior or improving the user interface. Thinking about that place helped me explain the system more clearly."
        },
        {
          "heading": "What I learned",
          "body": "I learned to connect the tool to a real engineering decision: where it belongs in the architecture, what problem it solves and what trade-offs or limitations I should keep in mind."
        }
      ],
      "categoryGroup": "AI / RAG"
    },
    {
      "slug": "docling-document-parsing-rag",
      "title": "Why is document parsing important in RAG systems?",
      "excerpt": "A beginner-friendly explanation of what Docling is, where I used it and what it helped me understand in real project work.",
      "category": "AI / Data",
      "date": "2026",
      "readTime": "6 min read",
      "relatedProject": "Local RAG Prototype · Company RAG",
      "tags": [
        "Docling",
        "Document Parsing",
        "RAG",
        "PDF"
      ],
      "sections": [
        {
          "heading": "What this technology means in general",
          "body": "Document parsing means extracting usable text and structure from files such as PDFs. In RAG, this step is critical because retrieval can only work well if the stored text is clean and meaningful."
        },
        {
          "heading": "Where I used it",
          "body": "RAG projelerinde PDF yükleme akışını düşünürken Docling gibi araçların model çağrısından önceki veri hazırlama katmanında neden önemli olduğunu gördüm.",
          "bullets": [
            "General concept",
            "Project usage",
            "What I learned"
          ]
        },
        {
          "heading": "What problem it solved",
          "body": "The main value was making the project more understandable and closer to real development practice. Instead of listing the technology as a badge, I can explain what responsibility it handled and why it mattered in the system."
        },
        {
          "heading": "How it connects to the project architecture",
          "body": "In the project, this technology was not a separate name added to the stack list. It had a place in the flow: receiving requests, storing data, deploying services, securing routes, preparing documents, monitoring runtime behavior or improving the user interface. Thinking about that place helped me explain the system more clearly."
        },
        {
          "heading": "What I learned",
          "body": "I learned to connect the tool to a real engineering decision: where it belongs in the architecture, what problem it solves and what trade-offs or limitations I should keep in mind."
        }
      ],
      "categoryGroup": "AI / RAG"
    },
    {
      "slug": "kubernetes-minikube-learning",
      "title": "What did I start to understand by learning Kubernetes with Minikube?",
      "excerpt": "A beginner-friendly explanation of what Kubernetes is, where I used it and what it helped me understand in real project work.",
      "category": "Containers / Orchestration",
      "date": "2026",
      "readTime": "6 min read",
      "relatedProject": "Kubernetes Projects",
      "tags": [
        "Kubernetes",
        "Minikube",
        "Docker",
        "NodePort"
      ],
      "sections": [
        {
          "heading": "What this technology means in general",
          "body": "Kubernetes is a container orchestration platform. It helps run, scale and manage containers through concepts like pods, deployments and services. Minikube provides a local Kubernetes environment for learning."
        },
        {
          "heading": "Where I used it",
          "body": "Kubernetes/Minikube çalışmalarında Docker container’larının tek makinede çalışmasından daha ileri gidip deployment, replica ve service mantığını öğrenmeye başladım.",
          "bullets": [
            "General concept",
            "Project usage",
            "What I learned"
          ]
        },
        {
          "heading": "What problem it solved",
          "body": "The main value was making the project more understandable and closer to real development practice. Instead of listing the technology as a badge, I can explain what responsibility it handled and why it mattered in the system."
        },
        {
          "heading": "How it connects to the project architecture",
          "body": "In the project, this technology was not a separate name added to the stack list. It had a place in the flow: receiving requests, storing data, deploying services, securing routes, preparing documents, monitoring runtime behavior or improving the user interface. Thinking about that place helped me explain the system more clearly."
        },
        {
          "heading": "What I learned",
          "body": "I learned to connect the tool to a real engineering decision: where it belongs in the architecture, what problem it solves and what trade-offs or limitations I should keep in mind."
        }
      ],
      "categoryGroup": "Cloud / DevOps"
    },
    {
      "slug": "jenkins-ci-cd-learning",
      "title": "What did Jenkins teach me about CI/CD pipelines?",
      "excerpt": "A beginner-friendly explanation of what Jenkins is, where I used it and what it helped me understand in real project work.",
      "category": "CI/CD",
      "date": "2026",
      "readTime": "6 min read",
      "relatedProject": "Learning / DevOps",
      "tags": [
        "Jenkins",
        "Pipeline",
        "CI/CD",
        "Automation"
      ],
      "sections": [
        {
          "heading": "What this technology means in general",
          "body": "Jenkins is an automation server often used for CI/CD pipelines. It can run build, test and deployment steps, usually defined as jobs or pipeline scripts."
        },
        {
          "heading": "Where I used it",
          "body": "Jenkins’i öğrenirken GitHub Actions ile benzer hedefe hizmet ettiğini ama daha klasik/kurumsal CI/CD dünyasında önemli bir araç olduğunu gördüm.",
          "bullets": [
            "General concept",
            "Project usage",
            "What I learned"
          ]
        },
        {
          "heading": "What problem it solved",
          "body": "The main value was making the project more understandable and closer to real development practice. Instead of listing the technology as a badge, I can explain what responsibility it handled and why it mattered in the system."
        },
        {
          "heading": "How it connects to the project architecture",
          "body": "In the project, this technology was not a separate name added to the stack list. It had a place in the flow: receiving requests, storing data, deploying services, securing routes, preparing documents, monitoring runtime behavior or improving the user interface. Thinking about that place helped me explain the system more clearly."
        },
        {
          "heading": "What I learned",
          "body": "I learned to connect the tool to a real engineering decision: where it belongs in the architecture, what problem it solves and what trade-offs or limitations I should keep in mind."
        }
      ],
      "categoryGroup": "Cloud / DevOps"
    },
    {
      "slug": "vite-react-tooling",
      "title": "How does Vite make React development faster?",
      "excerpt": "A beginner-friendly explanation of what Vite is, where I used it and what it helped me understand in real project work.",
      "category": "Frontend",
      "date": "2026",
      "readTime": "6 min read",
      "relatedProject": "Portfolio · 1000A Website",
      "tags": [
        "Vite",
        "React",
        "Build",
        "Frontend"
      ],
      "sections": [
        {
          "heading": "What this technology means in general",
          "body": "Vite is a modern frontend build tool. It provides a fast development server and optimized production build, which makes React projects feel lighter during development."
        },
        {
          "heading": "Where I used it",
          "body": "Bu portföyde ve 1000A Business Website gibi frontend projelerinde React uygulamasını hızlı geliştirmek ve production build almak için Vite kullandım.",
          "bullets": [
            "General concept",
            "Project usage",
            "What I learned"
          ]
        },
        {
          "heading": "What problem it solved",
          "body": "The main value was making the project more understandable and closer to real development practice. Instead of listing the technology as a badge, I can explain what responsibility it handled and why it mattered in the system."
        },
        {
          "heading": "How it connects to the project architecture",
          "body": "In the project, this technology was not a separate name added to the stack list. It had a place in the flow: receiving requests, storing data, deploying services, securing routes, preparing documents, monitoring runtime behavior or improving the user interface. Thinking about that place helped me explain the system more clearly."
        },
        {
          "heading": "What I learned",
          "body": "I learned to connect the tool to a real engineering decision: where it belongs in the architecture, what problem it solves and what trade-offs or limitations I should keep in mind."
        }
      ],
      "categoryGroup": "Frontend & Web"
    },
    {
      "slug": "responsive-web-design",
      "title": "Why is responsive design more than shrinking a page?",
      "excerpt": "A beginner-friendly explanation of what Responsive Design is, where I used it and what it helped me understand in real project work.",
      "category": "Frontend",
      "date": "2026",
      "readTime": "6 min read",
      "relatedProject": "Portfolio · 1000A Website",
      "tags": [
        "Responsive Design",
        "CSS",
        "Mobile",
        "UI"
      ],
      "sections": [
        {
          "heading": "What this technology means in general",
          "body": "Responsive web design means designing interfaces that adapt to different screen sizes and input contexts. It is about layout, spacing, readability and content priority, not only making elements smaller."
        },
        {
          "heading": "Where I used it",
          "body": "Portföy ve 1000A Business Website gibi projelerde mobil, tablet ve desktop görünümü düşünerek grid, section spacing ve okunabilir kart yapıları üzerinde çalıştım.",
          "bullets": [
            "General concept",
            "Project usage",
            "What I learned"
          ]
        },
        {
          "heading": "What problem it solved",
          "body": "The main value was making the project more understandable and closer to real development practice. Instead of listing the technology as a badge, I can explain what responsibility it handled and why it mattered in the system."
        },
        {
          "heading": "How it connects to the project architecture",
          "body": "In the project, this technology was not a separate name added to the stack list. It had a place in the flow: receiving requests, storing data, deploying services, securing routes, preparing documents, monitoring runtime behavior or improving the user interface. Thinking about that place helped me explain the system more clearly."
        },
        {
          "heading": "What I learned",
          "body": "I learned to connect the tool to a real engineering decision: where it belongs in the architecture, what problem it solves and what trade-offs or limitations I should keep in mind."
        }
      ],
      "categoryGroup": "Frontend & Web"
    },
    {
      "slug": "aspnet-mvc-enterprise-maintenance",
      "title": "What did ASP.NET MVC teach me in enterprise application maintenance?",
      "excerpt": "A beginner-friendly explanation of what ASP.NET MVC is, where I used it and what it helped me understand in real project work.",
      "category": "Backend / Work Experience",
      "date": "2026",
      "readTime": "6 min read",
      "relatedProject": "İSTİB Projects",
      "tags": [
        "ASP.NET MVC",
        "C#",
        "Enterprise",
        "Maintenance"
      ],
      "sections": [
        {
          "heading": "What this technology means in general",
          "body": "ASP.NET MVC is a web framework in the .NET ecosystem that separates an application into models, views and controllers. It is common in many enterprise web applications."
        },
        {
          "heading": "Where I used it",
          "body": "İSTİB projelerinde mevcut kurumsal uygulamaları anlamak, küçük geliştirmeler yapmak ve var olan kod yapısına uyum sağlamak açısından ASP.NET MVC/C# deneyimi edindim.",
          "bullets": [
            "General concept",
            "Project usage",
            "What I learned"
          ]
        },
        {
          "heading": "What problem it solved",
          "body": "The main value was making the project more understandable and closer to real development practice. Instead of listing the technology as a badge, I can explain what responsibility it handled and why it mattered in the system."
        },
        {
          "heading": "How it connects to the project architecture",
          "body": "In the project, this technology was not a separate name added to the stack list. It had a place in the flow: receiving requests, storing data, deploying services, securing routes, preparing documents, monitoring runtime behavior or improving the user interface. Thinking about that place helped me explain the system more clearly."
        },
        {
          "heading": "What I learned",
          "body": "I learned to connect the tool to a real engineering decision: where it belongs in the architecture, what problem it solves and what trade-offs or limitations I should keep in mind."
        }
      ],
      "categoryGroup": "Backend & APIs"
    },
    {
      "slug": "pdfjs-digital-publication",
      "title": "How did PDF.js help with web-based digital publication workflows?",
      "excerpt": "A beginner-friendly explanation of what PDF.js is, where I used it and what it helped me understand in real project work.",
      "category": "Frontend / Documents",
      "date": "2026",
      "readTime": "6 min read",
      "relatedProject": "İSTİB PDF / Digital Publication",
      "tags": [
        "PDF.js",
        "JavaScript",
        "Digital Publication",
        "Web"
      ],
      "sections": [
        {
          "heading": "What this technology means in general",
          "body": "PDF.js is a JavaScript library for rendering PDF files in the browser. It allows a web application to show PDF pages without forcing the user to download and open a separate file."
        },
        {
          "heading": "Where I used it",
          "body": "İSTİB PDF / Digital Publication tarafında web üzerinden PDF görüntüleme ve dijital yayın deneyimi oluşturma konularında PDF.js ve JavaScript tabanlı akışlarla çalıştım.",
          "bullets": [
            "General concept",
            "Project usage",
            "What I learned"
          ]
        },
        {
          "heading": "What problem it solved",
          "body": "The main value was making the project more understandable and closer to real development practice. Instead of listing the technology as a badge, I can explain what responsibility it handled and why it mattered in the system."
        },
        {
          "heading": "How it connects to the project architecture",
          "body": "In the project, this technology was not a separate name added to the stack list. It had a place in the flow: receiving requests, storing data, deploying services, securing routes, preparing documents, monitoring runtime behavior or improving the user interface. Thinking about that place helped me explain the system more clearly."
        },
        {
          "heading": "What I learned",
          "body": "I learned to connect the tool to a real engineering decision: where it belongs in the architecture, what problem it solves and what trade-offs or limitations I should keep in mind."
        }
      ],
      "categoryGroup": "Frontend & Web"
    }
  ],
  "tr": [
    {
      "slug": "rag-company-rag",
      "title": "RAG nedir ve Company RAG projesinde nasıl kullandım?",
      "excerpt": "Bir dil modelinin özel şirket dokümanlarından cevap üretebilmesi için retrieval, embedding, pgvector ve FastAPI’nin nasıl birlikte çalıştığını giriş seviyesinde ve proje üzerinden anlatıyorum.",
      "category": "AI / RAG",
      "date": "2026",
      "readTime": "8 dk okuma",
      "relatedProject": "Company RAG",
      "tags": [
        "RAG",
        "Embeddings",
        "pgvector",
        "FastAPI"
      ],
      "sections": [
        {
          "heading": "Bu teknoloji genel olarak ne anlama geliyor?",
          "body": "RAG, Retrieval-Augmented Generation ifadesinin kısaltmasıdır. Basitçe anlatmak gerekirse uygulama önce bir bilgi kaynağından ilgili parçaları bulur, sonra bu parçaları cevap üretmeden önce dil modeline bağlam olarak verir. Bu, modele yalnızca genel eğitim bilgisine dayanarak cevap verdirmekten farklıdır. Cevabın özel, güncel veya belirli bir alana ait dokümanlara dayanması gerektiğinde RAG çok faydalıdır."
        },
        {
          "heading": "Ben nerede kullandım?",
          "body": "Company RAG’de kullanıcılar PDF dokümanları yüklüyor ve bu dokümanlar hakkında doğal dille soru soruyor. Backend metni çıkarıyor, küçük parçalara bölüyor, embedding üretiyor, pgvector ile saklıyor ve OpenAI API çağrısından önce en alakalı parçaları getiriyor.",
          "bullets": [
            "Cevaptan önce bağlam getir",
            "Embedding’leri sakla ve karşılaştır",
            "Cevapları kaynaklarla bağlantılı tut"
          ]
        },
        {
          "heading": "Hangi problemi çözdü?",
          "body": "Problem şuydu: normal bir chatbot yüklenen şirket dosyalarını kendiliğinden bilmez. RAG, genel bir cevap ile proje dokümanlarına dayanan kaynaklı cevap arasındaki farkı azaltmaya yardım etti."
        },
        {
          "heading": "Proje mimarisinde nereye oturdu?",
          "body": "Bu teknoloji projede sadece stack listesine eklenmiş ayrı bir isim değildi. Akış içinde belirli bir sorumluluğu vardı: istek almak, veri saklamak, servis deploy etmek, route’ları korumak, doküman hazırlamak, çalışan sistemi izlemek veya arayüzü iyileştirmek. Bu sorumluluğu düşünmek sistemi daha net anlatmama yardım etti."
        },
        {
          "heading": "Ne öğrendim?",
          "body": "RAG kalitesinin yalnızca modele bağlı olmadığını öğrendim. Chunk boyutu, embedding kalitesi, retrieval stratejisi, veritabanı tasarımı ve prompt yapısı son cevabı doğrudan etkiliyor."
        }
      ],
      "categoryGroup": "Yapay Zekâ / RAG"
    },
    {
      "slug": "docker-projects",
      "title": "Docker projelerimde hangi problemi çözdü?",
      "excerpt": "Container, image ve çalışma ortamı tutarlılığını; lokal geliştirme ve Linux sunucu deployment’ı üzerinden pratik şekilde anlatıyorum.",
      "category": "Bulut / DevOps",
      "date": "2026",
      "readTime": "7 dk okuma",
      "relatedProject": "Company RAG · SecureBank",
      "tags": [
        "Docker",
        "Containers",
        "Deployment",
        "Linux"
      ],
      "sections": [
        {
          "heading": "Bu teknoloji genel olarak ne anlama geliyor?",
          "body": "Docker, bir uygulamayı çalışması için ihtiyaç duyduğu ortamla birlikte paketler. Image paketlenmiş şablondur, container ise bu image’ın çalışan örneğidir. Giriş seviyesinde ana fikir tutarlılıktır: proje, tek bir makinede manuel kurulmuş şeylere güvenmek yerine kendi çalışma ortamını daha açık şekilde tarif eder."
        },
        {
          "heading": "Ben nerede kullandım?",
          "body": "Docker’ı Company RAG ve SecureBank çevresinde backend servislerini paketlemek, veritabanlarıyla bağlamak ve deployment adımlarını sunucuda daha tekrar edilebilir hale getirmek için kullandım.",
          "bullets": [
            "Image ve container farkı",
            "Açık çalışma ortamı tanımı",
            "Lokal-sunucu tutarlılığı"
          ]
        },
        {
          "heading": "Hangi problemi çözdü?",
          "body": "Ortam kaynaklı sürprizleri azalttı. Soru “bu makineye ne kurmuştum?” olmaktan çıkıp “Dockerfile veya compose dosyası ne tanımlıyor?” haline geldi."
        },
        {
          "heading": "Proje mimarisinde nereye oturdu?",
          "body": "Bu teknoloji projede sadece stack listesine eklenmiş ayrı bir isim değildi. Akış içinde belirli bir sorumluluğu vardı: istek almak, veri saklamak, servis deploy etmek, route’ları korumak, doküman hazırlamak, çalışan sistemi izlemek veya arayüzü iyileştirmek. Bu sorumluluğu düşünmek sistemi daha net anlatmama yardım etti."
        },
        {
          "heading": "Ne öğrendim?",
          "body": "Docker bana deployment’ın yalnızca kaynak koddan ibaret olmadığını; portlar, environment variable’lar, volume’ler, network’ler ve başlangıç sırası içerdiğini öğretti."
        }
      ],
      "categoryGroup": "Bulut / DevOps"
    },
    {
      "slug": "github-actions-deployment",
      "title": "GitHub Actions ile deployment sürecini otomatikleştirmek",
      "excerpt": "CI/CD’nin projeyi kontrol etme, build alma ve deploy etme adımlarını repository içinde yaşayan tekrar edilebilir bir akışa nasıl dönüştürdüğünü anlatıyorum.",
      "category": "CI/CD",
      "date": "2026",
      "readTime": "7 dk okuma",
      "relatedProject": "Portföy · Company RAG",
      "tags": [
        "GitHub Actions",
        "CI/CD",
        "Build",
        "Deploy"
      ],
      "sections": [
        {
          "heading": "Bu teknoloji genel olarak ne anlama geliyor?",
          "body": "GitHub Actions, GitHub içinde çalışan bir otomasyon platformudur. Push veya pull request gibi repository olaylarına göre workflow çalıştırır. CI genellikle kodun hâlâ sağlıklı olup olmadığını kontrol etmeyi, CD ise doğrulanmış kodu deploy sürecine taşımayı ifade eder. Birlikte kullanıldıklarında yayınlama sürecini manuel hafızaya daha az bağımlı hale getirirler."
        },
        {
          "heading": "Ben nerede kullandım?",
          "body": "Bu portföyde GitHub Pages workflow’u bağımlılıkları kuruyor, lint çalıştırıyor, Vite build alıyor ve dist çıktısını yayınlıyor. Backend projelerinde aynı fikir Docker image build etme ve sunucudaki servisleri güncelleme adımlarına kadar genişleyebilir.",
          "bullets": [
            "Kontrolleri otomatik çalıştır",
            "Kaynak kontrolden build al",
            "Bozuk çıktıyı yayınlamadan durdur"
          ]
        },
        {
          "heading": "Hangi problemi çözdü?",
          "body": "Deployment yolunu görünür hale getirdi. “Bir şekilde yükledim” demek yerine projenin kaynak koddan public çıktıya giden tanımlı bir yolu oldu."
        },
        {
          "heading": "Proje mimarisinde nereye oturdu?",
          "body": "Bu teknoloji projede sadece stack listesine eklenmiş ayrı bir isim değildi. Akış içinde belirli bir sorumluluğu vardı: istek almak, veri saklamak, servis deploy etmek, route’ları korumak, doküman hazırlamak, çalışan sistemi izlemek veya arayüzü iyileştirmek. Bu sorumluluğu düşünmek sistemi daha net anlatmama yardım etti."
        },
        {
          "heading": "Ne öğrendim?",
          "body": "Workflow dosyasının aynı zamanda dokümantasyon olduğunu öğrendim. Temiz bir CI ortamı projeyi build edebiliyorsa kurulum daha güvenilir hale gelir."
        }
      ],
      "categoryGroup": "Bulut / DevOps"
    },
    {
      "slug": "prometheus-grafana-monitoring",
      "title": "Prometheus ve Grafana ile uygulamayı izlemek ne demek?",
      "excerpt": "Deploy edilmiş uygulamaların yalnızca “açılıyor” kontrolüyle değil; runtime sinyalleri, metrikler ve dashboard’larla neden izlenmesi gerektiğini anlatıyorum.",
      "category": "Gözlemlenebilirlik",
      "date": "2026",
      "readTime": "7 dk okuma",
      "relatedProject": "Company RAG · SecureBank",
      "tags": [
        "Prometheus",
        "Grafana",
        "Metrics",
        "Monitoring"
      ],
      "sections": [
        {
          "heading": "Bu teknoloji genel olarak ne anlama geliyor?",
          "body": "Monitoring, çalışan bir sistem hakkında bilgi toplama pratiğidir. Prometheus request sayısı, response süresi ve servis sağlığı gibi metrikleri toplamaya odaklanır. Grafana ise bu metrikleri dashboard’lar halinde görselleştirir. Amaç süslemek değil, sistem davranışını daha kolay inceleyebilmektir."
        },
        {
          "heading": "Ben nerede kullandım?",
          "body": "Company RAG ve SecureBank’te monitoring, üretim tarzı hikâyeyi destekledi: deploy edilen servisler yalnızca bir kez başlatılmamalı, gözlemlenebilir de olmalı.",
          "bullets": [
            "Metrik topla",
            "Dashboard ile görselleştir",
            "Runtime sinyalleriyle debug et"
          ]
        },
        {
          "heading": "Hangi problemi çözdü?",
          "body": "Metrikler ekran görüntülerinin cevaplayamadığı sorulara yardım eder: servis ayakta mı, istekler artıyor mu, bellek kullanımı stabil mi, debug nereden başlamalı?"
        },
        {
          "heading": "Proje mimarisinde nereye oturdu?",
          "body": "Bu teknoloji projede sadece stack listesine eklenmiş ayrı bir isim değildi. Akış içinde belirli bir sorumluluğu vardı: istek almak, veri saklamak, servis deploy etmek, route’ları korumak, doküman hazırlamak, çalışan sistemi izlemek veya arayüzü iyileştirmek. Bu sorumluluğu düşünmek sistemi daha net anlatmama yardım etti."
        },
        {
          "heading": "Ne öğrendim?",
          "body": "Bir sistemi işletmenin de mühendisliğin parçası olduğunu öğrendim. Deployment sonrasında geri bildirim döngüleri önemlidir."
        }
      ],
      "categoryGroup": "Gözlemlenebilirlik"
    },
    {
      "slug": "fastapi-rag-backend",
      "title": "FastAPI ile RAG backend’i geliştirirken ne öğrendim?",
      "excerpt": "FastAPI teknolojisinin ne olduğunu, nerede kullandığımı ve gerçek proje pratiğinde bana ne öğrettiğini giriş seviyesinde anlatıyorum.",
      "category": "Backend",
      "date": "2026",
      "readTime": "6 dk okuma",
      "relatedProject": "Company RAG",
      "tags": [
        "FastAPI",
        "Python",
        "REST API",
        "RAG"
      ],
      "sections": [
        {
          "heading": "Bu teknoloji genel olarak ne anlama geliyor?",
          "body": "FastAPI, API geliştirmek için kullanılan modern bir Python framework’üdür. Python type hint’leri, request validation ve otomatik API dokümantasyonu ile backend endpoint’lerini daha anlaşılır hale getirir."
        },
        {
          "heading": "Ben nerede kullandım?",
          "body": "Company RAG’de doküman yükleme, chat, kaynak yönetimi, authentication ve RAG akışını FastAPI endpoint’leri üzerinden yönettim.",
          "bullets": [
            "Genel kavram",
            "Proje kullanımı",
            "Öğrendiğim nokta"
          ]
        },
        {
          "heading": "Hangi problemi çözdü?",
          "body": "Temel fayda, projeyi daha anlaşılır ve gerçek geliştirme pratiğine daha yakın hale getirmesiydi. Teknolojiyi sadece rozet gibi listelemek yerine, sistemde hangi sorumluluğu taşıdığını ve neden önemli olduğunu anlatabiliyorum."
        },
        {
          "heading": "Proje mimarisinde nereye oturdu?",
          "body": "Bu teknoloji projede sadece stack listesine eklenmiş ayrı bir isim değildi. Akış içinde belirli bir sorumluluğu vardı: istek almak, veri saklamak, servis deploy etmek, route’ları korumak, doküman hazırlamak, çalışan sistemi izlemek veya arayüzü iyileştirmek. Bu sorumluluğu düşünmek sistemi daha net anlatmama yardım etti."
        },
        {
          "heading": "Ne öğrendim?",
          "body": "Aracı gerçek bir mühendislik kararıyla ilişkilendirmeyi öğrendim: mimaride nereye ait olduğu, hangi problemi çözdüğü ve hangi sınırları veya trade-off’ları düşünmem gerektiği."
        }
      ],
      "categoryGroup": "Backend ve API"
    },
    {
      "slug": "postgresql-system-center",
      "title": "PostgreSQL backend projelerimin merkezine nasıl yerleşti?",
      "excerpt": "PostgreSQL teknolojisinin ne olduğunu, nerede kullandığımı ve gerçek proje pratiğinde bana ne öğrettiğini giriş seviyesinde anlatıyorum.",
      "category": "Veritabanı",
      "date": "2026",
      "readTime": "6 dk okuma",
      "relatedProject": "Company RAG · SecureBank",
      "tags": [
        "PostgreSQL",
        "SQL",
        "Database",
        "Backend"
      ],
      "sections": [
        {
          "heading": "Bu teknoloji genel olarak ne anlama geliyor?",
          "body": "PostgreSQL, yapılandırılmış verileri tablolarda saklayan ve uygulamaların bu verileri SQL ile güvenilir şekilde sorgulamasını sağlayan ilişkisel bir veritabanıdır."
        },
        {
          "heading": "Ben nerede kullandım?",
          "body": "Company RAG’de kullanıcılar, dokümanlar, kaynaklar ve pgvector verileri; SecureBank’te kullanıcılar ve işlemler PostgreSQL üzerinde tutuldu.",
          "bullets": [
            "Genel kavram",
            "Proje kullanımı",
            "Öğrendiğim nokta"
          ]
        },
        {
          "heading": "Hangi problemi çözdü?",
          "body": "Temel fayda, projeyi daha anlaşılır ve gerçek geliştirme pratiğine daha yakın hale getirmesiydi. Teknolojiyi sadece rozet gibi listelemek yerine, sistemde hangi sorumluluğu taşıdığını ve neden önemli olduğunu anlatabiliyorum."
        },
        {
          "heading": "Proje mimarisinde nereye oturdu?",
          "body": "Bu teknoloji projede sadece stack listesine eklenmiş ayrı bir isim değildi. Akış içinde belirli bir sorumluluğu vardı: istek almak, veri saklamak, servis deploy etmek, route’ları korumak, doküman hazırlamak, çalışan sistemi izlemek veya arayüzü iyileştirmek. Bu sorumluluğu düşünmek sistemi daha net anlatmama yardım etti."
        },
        {
          "heading": "Ne öğrendim?",
          "body": "Aracı gerçek bir mühendislik kararıyla ilişkilendirmeyi öğrendim: mimaride nereye ait olduğu, hangi problemi çözdüğü ve hangi sınırları veya trade-off’ları düşünmem gerektiği."
        }
      ],
      "categoryGroup": "Veri ve Veritabanı"
    },
    {
      "slug": "jwt-authentication-backend",
      "title": "JWT Authentication nedir ve neden sadece frontend kontrolü yeterli değildir?",
      "excerpt": "JWT teknolojisinin ne olduğunu, nerede kullandığımı ve gerçek proje pratiğinde bana ne öğrettiğini giriş seviyesinde anlatıyorum.",
      "category": "Güvenlik",
      "date": "2026",
      "readTime": "6 dk okuma",
      "relatedProject": "Company RAG · SecureBank",
      "tags": [
        "JWT",
        "Authentication",
        "Backend",
        "Security"
      ],
      "sections": [
        {
          "heading": "Bu teknoloji genel olarak ne anlama geliyor?",
          "body": "JWT, login sonrasında client ile backend arasında kimlik bilgisini taşımak için kullanılan imzalı token formatıdır. Backend korunan işlemlerden önce token’ı doğrular."
        },
        {
          "heading": "Ben nerede kullandım?",
          "body": "Company RAG ve SecureBank’te kullanıcı girişinden sonra protected endpoint’lere token ile erişim mantığını kullandım.",
          "bullets": [
            "Genel kavram",
            "Proje kullanımı",
            "Öğrendiğim nokta"
          ]
        },
        {
          "heading": "Hangi problemi çözdü?",
          "body": "Temel fayda, projeyi daha anlaşılır ve gerçek geliştirme pratiğine daha yakın hale getirmesiydi. Teknolojiyi sadece rozet gibi listelemek yerine, sistemde hangi sorumluluğu taşıdığını ve neden önemli olduğunu anlatabiliyorum."
        },
        {
          "heading": "Proje mimarisinde nereye oturdu?",
          "body": "Bu teknoloji projede sadece stack listesine eklenmiş ayrı bir isim değildi. Akış içinde belirli bir sorumluluğu vardı: istek almak, veri saklamak, servis deploy etmek, route’ları korumak, doküman hazırlamak, çalışan sistemi izlemek veya arayüzü iyileştirmek. Bu sorumluluğu düşünmek sistemi daha net anlatmama yardım etti."
        },
        {
          "heading": "Ne öğrendim?",
          "body": "Aracı gerçek bir mühendislik kararıyla ilişkilendirmeyi öğrendim: mimaride nereye ait olduğu, hangi problemi çözdüğü ve hangi sınırları veya trade-off’ları düşünmem gerektiği."
        }
      ],
      "categoryGroup": "Güvenlik"
    },
    {
      "slug": "rbac-roles-permissions",
      "title": "RBAC nedir ve Admin, Manager, User rollerini neden ayırdım?",
      "excerpt": "RBAC teknolojisinin ne olduğunu, nerede kullandığımı ve gerçek proje pratiğinde bana ne öğrettiğini giriş seviyesinde anlatıyorum.",
      "category": "Güvenlik",
      "date": "2026",
      "readTime": "6 dk okuma",
      "relatedProject": "Company RAG",
      "tags": [
        "RBAC",
        "Roles",
        "Authorization",
        "Admin"
      ],
      "sections": [
        {
          "heading": "Bu teknoloji genel olarak ne anlama geliyor?",
          "body": "RBAC, Role-Based Access Control anlamına gelir. Her kullanıcının her şeyi yapması yerine uygulama yetkileri rollere bağlar."
        },
        {
          "heading": "Ben nerede kullandım?",
          "body": "Company RAG’de ADMIN, MANAGER ve USER rollerini ayırarak kullanıcı yönetimi, kaynak yönetimi ve normal kullanım sorumluluklarını farklılaştırdım.",
          "bullets": [
            "Genel kavram",
            "Proje kullanımı",
            "Öğrendiğim nokta"
          ]
        },
        {
          "heading": "Hangi problemi çözdü?",
          "body": "Temel fayda, projeyi daha anlaşılır ve gerçek geliştirme pratiğine daha yakın hale getirmesiydi. Teknolojiyi sadece rozet gibi listelemek yerine, sistemde hangi sorumluluğu taşıdığını ve neden önemli olduğunu anlatabiliyorum."
        },
        {
          "heading": "Proje mimarisinde nereye oturdu?",
          "body": "Bu teknoloji projede sadece stack listesine eklenmiş ayrı bir isim değildi. Akış içinde belirli bir sorumluluğu vardı: istek almak, veri saklamak, servis deploy etmek, route’ları korumak, doküman hazırlamak, çalışan sistemi izlemek veya arayüzü iyileştirmek. Bu sorumluluğu düşünmek sistemi daha net anlatmama yardım etti."
        },
        {
          "heading": "Ne öğrendim?",
          "body": "Aracı gerçek bir mühendislik kararıyla ilişkilendirmeyi öğrendim: mimaride nereye ait olduğu, hangi problemi çözdüğü ve hangi sınırları veya trade-off’ları düşünmem gerektiği."
        }
      ],
      "categoryGroup": "Güvenlik"
    },
    {
      "slug": "nginx-reverse-proxy",
      "title": "Nginx reverse proxy olarak deployment’larda ne işe yaradı?",
      "excerpt": "Nginx teknolojisinin ne olduğunu, nerede kullandığımı ve gerçek proje pratiğinde bana ne öğrettiğini giriş seviyesinde anlatıyorum.",
      "category": "Bulut / DevOps",
      "date": "2026",
      "readTime": "6 dk okuma",
      "relatedProject": "Company RAG · SecureBank",
      "tags": [
        "Nginx",
        "Reverse Proxy",
        "Deployment",
        "AWS EC2"
      ],
      "sections": [
        {
          "heading": "Bu teknoloji genel olarak ne anlama geliyor?",
          "body": "Nginx, web server olarak çalışabilen ve aynı zamanda reverse proxy görevi görebilen bir araçtır: public trafiği alır ve internal uygulama servislerine yönlendirir."
        },
        {
          "heading": "Ben nerede kullandım?",
          "body": "Deployment pratiğimde domain’den gelen istekleri frontend veya backend servislerine yönlendirmek ve public giriş noktasını sade tutmak için Nginx kullandım.",
          "bullets": [
            "Genel kavram",
            "Proje kullanımı",
            "Öğrendiğim nokta"
          ]
        },
        {
          "heading": "Hangi problemi çözdü?",
          "body": "Temel fayda, projeyi daha anlaşılır ve gerçek geliştirme pratiğine daha yakın hale getirmesiydi. Teknolojiyi sadece rozet gibi listelemek yerine, sistemde hangi sorumluluğu taşıdığını ve neden önemli olduğunu anlatabiliyorum."
        },
        {
          "heading": "Proje mimarisinde nereye oturdu?",
          "body": "Bu teknoloji projede sadece stack listesine eklenmiş ayrı bir isim değildi. Akış içinde belirli bir sorumluluğu vardı: istek almak, veri saklamak, servis deploy etmek, route’ları korumak, doküman hazırlamak, çalışan sistemi izlemek veya arayüzü iyileştirmek. Bu sorumluluğu düşünmek sistemi daha net anlatmama yardım etti."
        },
        {
          "heading": "Ne öğrendim?",
          "body": "Aracı gerçek bir mühendislik kararıyla ilişkilendirmeyi öğrendim: mimaride nereye ait olduğu, hangi problemi çözdüğü ve hangi sınırları veya trade-off’ları düşünmem gerektiği."
        }
      ],
      "categoryGroup": "Bulut / DevOps"
    },
    {
      "slug": "pgvector-vector-search",
      "title": "Vector search nedir ve pgvector RAG projesine ne kattı?",
      "excerpt": "pgvector teknolojisinin ne olduğunu, nerede kullandığımı ve gerçek proje pratiğinde bana ne öğrettiğini giriş seviyesinde anlatıyorum.",
      "category": "AI / Veritabanı",
      "date": "2026",
      "readTime": "6 dk okuma",
      "relatedProject": "Company RAG · Local RAG",
      "tags": [
        "pgvector",
        "Vector Search",
        "Embeddings",
        "PostgreSQL"
      ],
      "sections": [
        {
          "heading": "Bu teknoloji genel olarak ne anlama geliyor?",
          "body": "Vector search, metnin anlamını embedding adı verilen sayısal temsiller üzerinden karşılaştırır. pgvector ise PostgreSQL’e vektör saklama ve benzerlik araması yeteneği ekler."
        },
        {
          "heading": "Ben nerede kullandım?",
          "body": "Company RAG’de soru embedding’i ile doküman chunk embedding’lerini karşılaştırıp en alakalı parçaları RAG prompt’una taşımak için pgvector kullandım.",
          "bullets": [
            "Genel kavram",
            "Proje kullanımı",
            "Öğrendiğim nokta"
          ]
        },
        {
          "heading": "Hangi problemi çözdü?",
          "body": "Temel fayda, projeyi daha anlaşılır ve gerçek geliştirme pratiğine daha yakın hale getirmesiydi. Teknolojiyi sadece rozet gibi listelemek yerine, sistemde hangi sorumluluğu taşıdığını ve neden önemli olduğunu anlatabiliyorum."
        },
        {
          "heading": "Proje mimarisinde nereye oturdu?",
          "body": "Bu teknoloji projede sadece stack listesine eklenmiş ayrı bir isim değildi. Akış içinde belirli bir sorumluluğu vardı: istek almak, veri saklamak, servis deploy etmek, route’ları korumak, doküman hazırlamak, çalışan sistemi izlemek veya arayüzü iyileştirmek. Bu sorumluluğu düşünmek sistemi daha net anlatmama yardım etti."
        },
        {
          "heading": "Ne öğrendim?",
          "body": "Aracı gerçek bir mühendislik kararıyla ilişkilendirmeyi öğrendim: mimaride nereye ait olduğu, hangi problemi çözdüğü ve hangi sınırları veya trade-off’ları düşünmem gerektiği."
        }
      ],
      "categoryGroup": "Yapay Zekâ / RAG"
    },
    {
      "slug": "aws-ec2-deployment",
      "title": "AWS EC2 üzerinde deployment yapmak bana ne öğretti?",
      "excerpt": "AWS EC2 teknolojisinin ne olduğunu, nerede kullandığımı ve gerçek proje pratiğinde bana ne öğrettiğini giriş seviyesinde anlatıyorum.",
      "category": "Bulut / DevOps",
      "date": "2026",
      "readTime": "6 dk okuma",
      "relatedProject": "Company RAG · SecureBank",
      "tags": [
        "AWS EC2",
        "Linux",
        "Deployment",
        "Nginx"
      ],
      "sections": [
        {
          "heading": "Bu teknoloji genel olarak ne anlama geliyor?",
          "body": "AWS EC2, cloud üzerinde sanal sunucular sağlar. Geliştirici açısından uygulamaların, Docker servislerinin ve Nginx’in çalıştığı uzak bir Linux makineyi yönetmek gibi düşünülebilir."
        },
        {
          "heading": "Ben nerede kullandım?",
          "body": "Company RAG ve SecureBank deployment hikâyelerinde EC2 tarzı sunucu operasyonları üzerinden SSH, port, firewall, environment variable ve servis yönetimi pratiği yaptım.",
          "bullets": [
            "Genel kavram",
            "Proje kullanımı",
            "Öğrendiğim nokta"
          ]
        },
        {
          "heading": "Hangi problemi çözdü?",
          "body": "Temel fayda, projeyi daha anlaşılır ve gerçek geliştirme pratiğine daha yakın hale getirmesiydi. Teknolojiyi sadece rozet gibi listelemek yerine, sistemde hangi sorumluluğu taşıdığını ve neden önemli olduğunu anlatabiliyorum."
        },
        {
          "heading": "Proje mimarisinde nereye oturdu?",
          "body": "Bu teknoloji projede sadece stack listesine eklenmiş ayrı bir isim değildi. Akış içinde belirli bir sorumluluğu vardı: istek almak, veri saklamak, servis deploy etmek, route’ları korumak, doküman hazırlamak, çalışan sistemi izlemek veya arayüzü iyileştirmek. Bu sorumluluğu düşünmek sistemi daha net anlatmama yardım etti."
        },
        {
          "heading": "Ne öğrendim?",
          "body": "Aracı gerçek bir mühendislik kararıyla ilişkilendirmeyi öğrendim: mimaride nereye ait olduğu, hangi problemi çözdüğü ve hangi sınırları veya trade-off’ları düşünmem gerektiği."
        }
      ],
      "categoryGroup": "Bulut / DevOps"
    },
    {
      "slug": "react-product-ui",
      "title": "React sadece ekran değil, ürün akışını modellememe nasıl yardım etti?",
      "excerpt": "React teknolojisinin ne olduğunu, nerede kullandığımı ve gerçek proje pratiğinde bana ne öğrettiğini giriş seviyesinde anlatıyorum.",
      "category": "Frontend",
      "date": "2026",
      "readTime": "6 dk okuma",
      "relatedProject": "Portföy · Company RAG · SecureBank",
      "tags": [
        "React",
        "Components",
        "Frontend",
        "UI"
      ],
      "sections": [
        {
          "heading": "Bu teknoloji genel olarak ne anlama geliyor?",
          "body": "React, arayüzleri component’lerden oluşturmak için kullanılan bir JavaScript kütüphanesidir. Component’ler sayfayı tekrar kullanılabilir ve state ile çalışabilen parçalara ayırmaya yardım eder."
        },
        {
          "heading": "Ben nerede kullandım?",
          "body": "Portföyde bölümleri ve dil duyarlı içeriği; Company RAG ve SecureBank’te login, dashboard, chat, listeleme ve admin ekranlarını React ile modelledim.",
          "bullets": [
            "Genel kavram",
            "Proje kullanımı",
            "Öğrendiğim nokta"
          ]
        },
        {
          "heading": "Hangi problemi çözdü?",
          "body": "Temel fayda, projeyi daha anlaşılır ve gerçek geliştirme pratiğine daha yakın hale getirmesiydi. Teknolojiyi sadece rozet gibi listelemek yerine, sistemde hangi sorumluluğu taşıdığını ve neden önemli olduğunu anlatabiliyorum."
        },
        {
          "heading": "Proje mimarisinde nereye oturdu?",
          "body": "Bu teknoloji projede sadece stack listesine eklenmiş ayrı bir isim değildi. Akış içinde belirli bir sorumluluğu vardı: istek almak, veri saklamak, servis deploy etmek, route’ları korumak, doküman hazırlamak, çalışan sistemi izlemek veya arayüzü iyileştirmek. Bu sorumluluğu düşünmek sistemi daha net anlatmama yardım etti."
        },
        {
          "heading": "Ne öğrendim?",
          "body": "Aracı gerçek bir mühendislik kararıyla ilişkilendirmeyi öğrendim: mimaride nereye ait olduğu, hangi problemi çözdüğü ve hangi sınırları veya trade-off’ları düşünmem gerektiği."
        }
      ],
      "categoryGroup": "Frontend ve Web"
    },
    {
      "slug": "spring-boot-securebank",
      "title": "Spring Boot SecureBank geliştirirken bana ne öğretti?",
      "excerpt": "Spring Boot teknolojisinin ne olduğunu, nerede kullandığımı ve gerçek proje pratiğinde bana ne öğrettiğini giriş seviyesinde anlatıyorum.",
      "category": "Backend",
      "date": "2026",
      "readTime": "6 dk okuma",
      "relatedProject": "SecureBank",
      "tags": [
        "Spring Boot",
        "Java",
        "REST API",
        "PostgreSQL"
      ],
      "sections": [
        {
          "heading": "Bu teknoloji genel olarak ne anlama geliyor?",
          "body": "Spring Boot, Java ile backend uygulamaları geliştirirken controller, service, repository ve configuration gibi katmanları düzenli kurmaya yardım eden bir framework’tür."
        },
        {
          "heading": "Ben nerede kullandım?",
          "body": "SecureBank’te controller-service-repository yapısı, JWT security, PostgreSQL persistence ve bankacılık tarzı işlem endpoint’leri için Spring Boot kullandım.",
          "bullets": [
            "Genel kavram",
            "Proje kullanımı",
            "Öğrendiğim nokta"
          ]
        },
        {
          "heading": "Hangi problemi çözdü?",
          "body": "Temel fayda, projeyi daha anlaşılır ve gerçek geliştirme pratiğine daha yakın hale getirmesiydi. Teknolojiyi sadece rozet gibi listelemek yerine, sistemde hangi sorumluluğu taşıdığını ve neden önemli olduğunu anlatabiliyorum."
        },
        {
          "heading": "Proje mimarisinde nereye oturdu?",
          "body": "Bu teknoloji projede sadece stack listesine eklenmiş ayrı bir isim değildi. Akış içinde belirli bir sorumluluğu vardı: istek almak, veri saklamak, servis deploy etmek, route’ları korumak, doküman hazırlamak, çalışan sistemi izlemek veya arayüzü iyileştirmek. Bu sorumluluğu düşünmek sistemi daha net anlatmama yardım etti."
        },
        {
          "heading": "Ne öğrendim?",
          "body": "Aracı gerçek bir mühendislik kararıyla ilişkilendirmeyi öğrendim: mimaride nereye ait olduğu, hangi problemi çözdüğü ve hangi sınırları veya trade-off’ları düşünmem gerektiği."
        }
      ],
      "categoryGroup": "Backend ve API"
    },
    {
      "slug": "openai-api-rag-context",
      "title": "OpenAI API’yi Company RAG içinde nasıl kullandım?",
      "excerpt": "OpenAI API teknolojisinin ne olduğunu, nerede kullandığımı ve gerçek proje pratiğinde bana ne öğrettiğini giriş seviyesinde anlatıyorum.",
      "category": "AI / LLM",
      "date": "2026",
      "readTime": "6 dk okuma",
      "relatedProject": "Company RAG",
      "tags": [
        "OpenAI API",
        "LLM",
        "Prompting",
        "RAG"
      ],
      "sections": [
        {
          "heading": "Bu teknoloji genel olarak ne anlama geliyor?",
          "body": "OpenAI API, bir uygulamanın dil modeline prompt göndermesini ve üretilen metni almasını sağlar. RAG sisteminde asıl değer, modele doğru getirilen bağlamı verebilmektir."
        },
        {
          "heading": "Ben nerede kullandım?",
          "body": "Company RAG’de OpenAI API çağrısını retrieval’dan sonra yaptım: önce ilgili doküman parçaları bulundu, sonra bu bağlam ile cevap üretildi.",
          "bullets": [
            "Genel kavram",
            "Proje kullanımı",
            "Öğrendiğim nokta"
          ]
        },
        {
          "heading": "Hangi problemi çözdü?",
          "body": "Temel fayda, projeyi daha anlaşılır ve gerçek geliştirme pratiğine daha yakın hale getirmesiydi. Teknolojiyi sadece rozet gibi listelemek yerine, sistemde hangi sorumluluğu taşıdığını ve neden önemli olduğunu anlatabiliyorum."
        },
        {
          "heading": "Proje mimarisinde nereye oturdu?",
          "body": "Bu teknoloji projede sadece stack listesine eklenmiş ayrı bir isim değildi. Akış içinde belirli bir sorumluluğu vardı: istek almak, veri saklamak, servis deploy etmek, route’ları korumak, doküman hazırlamak, çalışan sistemi izlemek veya arayüzü iyileştirmek. Bu sorumluluğu düşünmek sistemi daha net anlatmama yardım etti."
        },
        {
          "heading": "Ne öğrendim?",
          "body": "Aracı gerçek bir mühendislik kararıyla ilişkilendirmeyi öğrendim: mimaride nereye ait olduğu, hangi problemi çözdüğü ve hangi sınırları veya trade-off’ları düşünmem gerektiği."
        }
      ],
      "categoryGroup": "Yapay Zekâ / RAG"
    },
    {
      "slug": "docker-compose-multi-service",
      "title": "Docker Compose çok servisli projeleri çalıştırmama nasıl yardım etti?",
      "excerpt": "Docker Compose teknolojisinin ne olduğunu, nerede kullandığımı ve gerçek proje pratiğinde bana ne öğrettiğini giriş seviyesinde anlatıyorum.",
      "category": "Bulut / DevOps",
      "date": "2026",
      "readTime": "6 dk okuma",
      "relatedProject": "Company RAG · SecureBank",
      "tags": [
        "Docker Compose",
        "Services",
        "PostgreSQL",
        "Nginx"
      ],
      "sections": [
        {
          "heading": "Bu teknoloji genel olarak ne anlama geliyor?",
          "body": "Docker Compose, birden fazla container’ı tek bir YAML dosyasında tanımlamaya yarayan araçtır. Servisleri, portları, volume’leri, network’leri ve environment variable’ları birlikte tarif eder."
        },
        {
          "heading": "Ben nerede kullandım?",
          "body": "Company RAG ve SecureBank’te backend, database, reverse proxy ve monitoring gibi parçaları tek sistem gibi düşünmek için Compose mantığından yararlandım.",
          "bullets": [
            "Genel kavram",
            "Proje kullanımı",
            "Öğrendiğim nokta"
          ]
        },
        {
          "heading": "Hangi problemi çözdü?",
          "body": "Temel fayda, projeyi daha anlaşılır ve gerçek geliştirme pratiğine daha yakın hale getirmesiydi. Teknolojiyi sadece rozet gibi listelemek yerine, sistemde hangi sorumluluğu taşıdığını ve neden önemli olduğunu anlatabiliyorum."
        },
        {
          "heading": "Proje mimarisinde nereye oturdu?",
          "body": "Bu teknoloji projede sadece stack listesine eklenmiş ayrı bir isim değildi. Akış içinde belirli bir sorumluluğu vardı: istek almak, veri saklamak, servis deploy etmek, route’ları korumak, doküman hazırlamak, çalışan sistemi izlemek veya arayüzü iyileştirmek. Bu sorumluluğu düşünmek sistemi daha net anlatmama yardım etti."
        },
        {
          "heading": "Ne öğrendim?",
          "body": "Aracı gerçek bir mühendislik kararıyla ilişkilendirmeyi öğrendim: mimaride nereye ait olduğu, hangi problemi çözdüğü ve hangi sınırları veya trade-off’ları düşünmem gerektiği."
        }
      ],
      "categoryGroup": "Bulut / DevOps"
    },
    {
      "slug": "ci-cd-general-flow",
      "title": "CI/CD nedir ve neden sadece kod yazmak teslimatın tamamı değildir?",
      "excerpt": "CI/CD teknolojisinin ne olduğunu, nerede kullandığımı ve gerçek proje pratiğinde bana ne öğrettiğini giriş seviyesinde anlatıyorum.",
      "category": "CI/CD",
      "date": "2026",
      "readTime": "6 dk okuma",
      "relatedProject": "Portföy · Company RAG · SecureBank",
      "tags": [
        "CI/CD",
        "Automation",
        "Pipeline",
        "Deploy"
      ],
      "sections": [
        {
          "heading": "Bu teknoloji genel olarak ne anlama geliyor?",
          "body": "CI/CD, yazılımı otomatik olarak kontrol etme, build etme ve bazen deploy etme pratiğidir. Teslimat sürecini manuel adımlar yerine tekrar edilebilir bir pipeline’a dönüştürür."
        },
        {
          "heading": "Ben nerede kullandım?",
          "body": "Portföyde GitHub Pages yayınlama, backend projelerinde Docker image ve server update süreçleri bu mantıkla ilişkilendi.",
          "bullets": [
            "Genel kavram",
            "Proje kullanımı",
            "Öğrendiğim nokta"
          ]
        },
        {
          "heading": "Hangi problemi çözdü?",
          "body": "Temel fayda, projeyi daha anlaşılır ve gerçek geliştirme pratiğine daha yakın hale getirmesiydi. Teknolojiyi sadece rozet gibi listelemek yerine, sistemde hangi sorumluluğu taşıdığını ve neden önemli olduğunu anlatabiliyorum."
        },
        {
          "heading": "Proje mimarisinde nereye oturdu?",
          "body": "Bu teknoloji projede sadece stack listesine eklenmiş ayrı bir isim değildi. Akış içinde belirli bir sorumluluğu vardı: istek almak, veri saklamak, servis deploy etmek, route’ları korumak, doküman hazırlamak, çalışan sistemi izlemek veya arayüzü iyileştirmek. Bu sorumluluğu düşünmek sistemi daha net anlatmama yardım etti."
        },
        {
          "heading": "Ne öğrendim?",
          "body": "Aracı gerçek bir mühendislik kararıyla ilişkilendirmeyi öğrendim: mimaride nereye ait olduğu, hangi problemi çözdüğü ve hangi sınırları veya trade-off’ları düşünmem gerektiği."
        }
      ],
      "categoryGroup": "Bulut / DevOps"
    },
    {
      "slug": "linux-terminal-deployment",
      "title": "Linux terminali deployment sürecinde bana ne öğretti?",
      "excerpt": "Linux teknolojisinin ne olduğunu, nerede kullandığımı ve gerçek proje pratiğinde bana ne öğrettiğini giriş seviyesinde anlatıyorum.",
      "category": "Bulut / DevOps",
      "date": "2026",
      "readTime": "6 dk okuma",
      "relatedProject": "Company RAG · SecureBank",
      "tags": [
        "Linux",
        "Ubuntu",
        "SSH",
        "Terminal"
      ],
      "sections": [
        {
          "heading": "Bu teknoloji genel olarak ne anlama geliyor?",
          "body": "Linux birçok sunucunun arkasındaki işletim sistemidir. Terminal kullanımı; dosyaları, process’leri, logları, izinleri, paketleri ve servisleri grafik arayüz yerine komutlarla yönetmek anlamına gelir."
        },
        {
          "heading": "Ben nerede kullandım?",
          "body": "EC2 üzerinde SSH ile bağlanma, Docker servislerini kontrol etme, log okuma, portları inceleme ve Nginx yapılandırmasını anlamada Linux terminalini kullandım.",
          "bullets": [
            "Genel kavram",
            "Proje kullanımı",
            "Öğrendiğim nokta"
          ]
        },
        {
          "heading": "Hangi problemi çözdü?",
          "body": "Temel fayda, projeyi daha anlaşılır ve gerçek geliştirme pratiğine daha yakın hale getirmesiydi. Teknolojiyi sadece rozet gibi listelemek yerine, sistemde hangi sorumluluğu taşıdığını ve neden önemli olduğunu anlatabiliyorum."
        },
        {
          "heading": "Proje mimarisinde nereye oturdu?",
          "body": "Bu teknoloji projede sadece stack listesine eklenmiş ayrı bir isim değildi. Akış içinde belirli bir sorumluluğu vardı: istek almak, veri saklamak, servis deploy etmek, route’ları korumak, doküman hazırlamak, çalışan sistemi izlemek veya arayüzü iyileştirmek. Bu sorumluluğu düşünmek sistemi daha net anlatmama yardım etti."
        },
        {
          "heading": "Ne öğrendim?",
          "body": "Aracı gerçek bir mühendislik kararıyla ilişkilendirmeyi öğrendim: mimaride nereye ait olduğu, hangi problemi çözdüğü ve hangi sınırları veya trade-off’ları düşünmem gerektiği."
        }
      ],
      "categoryGroup": "Bulut / DevOps"
    },
    {
      "slug": "ssl-lets-encrypt-https",
      "title": "HTTPS ve Let’s Encrypt deployment sürecinde neden önemlidir?",
      "excerpt": "HTTPS teknolojisinin ne olduğunu, nerede kullandığımı ve gerçek proje pratiğinde bana ne öğrettiğini giriş seviyesinde anlatıyorum.",
      "category": "Bulut / Güvenlik",
      "date": "2026",
      "readTime": "6 dk okuma",
      "relatedProject": "Portföy · Company RAG",
      "tags": [
        "HTTPS",
        "SSL",
        "Let’s Encrypt",
        "Nginx"
      ],
      "sections": [
        {
          "heading": "Bu teknoloji genel olarak ne anlama geliyor?",
          "body": "HTTPS, tarayıcı ile sunucu arasındaki trafiği şifreler. SSL/TLS sertifikaları domain kimliğini doğrular ve bu şifreli bağlantıyı mümkün kılar. Let’s Encrypt ücretsiz ve otomatik sertifika sağlar."
        },
        {
          "heading": "Ben nerede kullandım?",
          "body": "Domain, Nginx ve public deployment konularında HTTPS’in yalnızca teknik detay değil, kullanıcı güveni ve production hazırlığı açısından önemli olduğunu gördüm.",
          "bullets": [
            "Genel kavram",
            "Proje kullanımı",
            "Öğrendiğim nokta"
          ]
        },
        {
          "heading": "Hangi problemi çözdü?",
          "body": "Temel fayda, projeyi daha anlaşılır ve gerçek geliştirme pratiğine daha yakın hale getirmesiydi. Teknolojiyi sadece rozet gibi listelemek yerine, sistemde hangi sorumluluğu taşıdığını ve neden önemli olduğunu anlatabiliyorum."
        },
        {
          "heading": "Proje mimarisinde nereye oturdu?",
          "body": "Bu teknoloji projede sadece stack listesine eklenmiş ayrı bir isim değildi. Akış içinde belirli bir sorumluluğu vardı: istek almak, veri saklamak, servis deploy etmek, route’ları korumak, doküman hazırlamak, çalışan sistemi izlemek veya arayüzü iyileştirmek. Bu sorumluluğu düşünmek sistemi daha net anlatmama yardım etti."
        },
        {
          "heading": "Ne öğrendim?",
          "body": "Aracı gerçek bir mühendislik kararıyla ilişkilendirmeyi öğrendim: mimaride nereye ait olduğu, hangi problemi çözdüğü ve hangi sınırları veya trade-off’ları düşünmem gerektiği."
        }
      ],
      "categoryGroup": "Bulut / DevOps"
    },
    {
      "slug": "rest-api-frontend-backend",
      "title": "REST API nedir ve frontend ile backend nasıl iletişim kurar?",
      "excerpt": "REST API teknolojisinin ne olduğunu, nerede kullandığımı ve gerçek proje pratiğinde bana ne öğrettiğini giriş seviyesinde anlatıyorum.",
      "category": "Backend",
      "date": "2026",
      "readTime": "6 dk okuma",
      "relatedProject": "Company RAG · SecureBank",
      "tags": [
        "REST API",
        "HTTP",
        "JSON",
        "Backend"
      ],
      "sections": [
        {
          "heading": "Bu teknoloji genel olarak ne anlama geliyor?",
          "body": "REST API, backend işlevlerini HTTP endpoint’leri üzerinden dışarı açar. Frontend GET, POST, PUT veya DELETE gibi istekler gönderir ve genellikle JSON formatında yapılandırılmış veri alır."
        },
        {
          "heading": "Ben nerede kullandım?",
          "body": "Company RAG’de doküman yükleme ve soru sorma; SecureBank’te login, para yatırma, çekme, transfer ve işlem listeleme gibi akışlar REST API mantığıyla çalıştı.",
          "bullets": [
            "Genel kavram",
            "Proje kullanımı",
            "Öğrendiğim nokta"
          ]
        },
        {
          "heading": "Hangi problemi çözdü?",
          "body": "Temel fayda, projeyi daha anlaşılır ve gerçek geliştirme pratiğine daha yakın hale getirmesiydi. Teknolojiyi sadece rozet gibi listelemek yerine, sistemde hangi sorumluluğu taşıdığını ve neden önemli olduğunu anlatabiliyorum."
        },
        {
          "heading": "Proje mimarisinde nereye oturdu?",
          "body": "Bu teknoloji projede sadece stack listesine eklenmiş ayrı bir isim değildi. Akış içinde belirli bir sorumluluğu vardı: istek almak, veri saklamak, servis deploy etmek, route’ları korumak, doküman hazırlamak, çalışan sistemi izlemek veya arayüzü iyileştirmek. Bu sorumluluğu düşünmek sistemi daha net anlatmama yardım etti."
        },
        {
          "heading": "Ne öğrendim?",
          "body": "Aracı gerçek bir mühendislik kararıyla ilişkilendirmeyi öğrendim: mimaride nereye ait olduğu, hangi problemi çözdüğü ve hangi sınırları veya trade-off’ları düşünmem gerektiği."
        }
      ],
      "categoryGroup": "Backend ve API"
    },
    {
      "slug": "sqlalchemy-orm-backend",
      "title": "ORM nedir ve SQLAlchemy backend geliştirmeyi nasıl kolaylaştırır?",
      "excerpt": "SQLAlchemy teknolojisinin ne olduğunu, nerede kullandığımı ve gerçek proje pratiğinde bana ne öğrettiğini giriş seviyesinde anlatıyorum.",
      "category": "Veritabanı",
      "date": "2026",
      "readTime": "6 dk okuma",
      "relatedProject": "Company RAG",
      "tags": [
        "SQLAlchemy",
        "ORM",
        "Python",
        "PostgreSQL"
      ],
      "sections": [
        {
          "heading": "Bu teknoloji genel olarak ne anlama geliyor?",
          "body": "ORM, veritabanı tablolarını kod içindeki nesnelerle eşleştiren yaklaşımdır. Her sorguyu ham SQL olarak yazmak yerine kayıtları ve ilişkileri uygulama kodunda modellemeye yardım eder."
        },
        {
          "heading": "Ben nerede kullandım?",
          "body": "Python backend tarafında PostgreSQL ile çalışırken model, query ve ilişki mantığını daha düzenli düşünmek için SQLAlchemy/ORM yaklaşımı faydalı oldu.",
          "bullets": [
            "Genel kavram",
            "Proje kullanımı",
            "Öğrendiğim nokta"
          ]
        },
        {
          "heading": "Hangi problemi çözdü?",
          "body": "Temel fayda, projeyi daha anlaşılır ve gerçek geliştirme pratiğine daha yakın hale getirmesiydi. Teknolojiyi sadece rozet gibi listelemek yerine, sistemde hangi sorumluluğu taşıdığını ve neden önemli olduğunu anlatabiliyorum."
        },
        {
          "heading": "Proje mimarisinde nereye oturdu?",
          "body": "Bu teknoloji projede sadece stack listesine eklenmiş ayrı bir isim değildi. Akış içinde belirli bir sorumluluğu vardı: istek almak, veri saklamak, servis deploy etmek, route’ları korumak, doküman hazırlamak, çalışan sistemi izlemek veya arayüzü iyileştirmek. Bu sorumluluğu düşünmek sistemi daha net anlatmama yardım etti."
        },
        {
          "heading": "Ne öğrendim?",
          "body": "Aracı gerçek bir mühendislik kararıyla ilişkilendirmeyi öğrendim: mimaride nereye ait olduğu, hangi problemi çözdüğü ve hangi sınırları veya trade-off’ları düşünmem gerektiği."
        }
      ],
      "categoryGroup": "Veri ve Veritabanı"
    },
    {
      "slug": "database-migrations-schema",
      "title": "Database migration nedir ve schema değişiklikleri neden takip edilmelidir?",
      "excerpt": "Migrations teknolojisinin ne olduğunu, nerede kullandığımı ve gerçek proje pratiğinde bana ne öğrettiğini giriş seviyesinde anlatıyorum.",
      "category": "Veritabanı",
      "date": "2026",
      "readTime": "6 dk okuma",
      "relatedProject": "Backend Projects",
      "tags": [
        "Migrations",
        "Schema",
        "Database",
        "Backend"
      ],
      "sections": [
        {
          "heading": "Bu teknoloji genel olarak ne anlama geliyor?",
          "body": "Migration, veritabanı şemasında yapılan kontrollü değişikliktir; örneğin tablo oluşturmak veya kolon eklemek. Veritabanı yapısının zaman içinde nasıl değiştiğini kayıt altına alır."
        },
        {
          "heading": "Ben nerede kullandım?",
          "body": "Backend projelerinde kullanıcı, rol, doküman veya transaction gibi tablolar değiştikçe schema değişikliklerini rastgele değil takip edilebilir şekilde yönetmenin önemini gördüm.",
          "bullets": [
            "Genel kavram",
            "Proje kullanımı",
            "Öğrendiğim nokta"
          ]
        },
        {
          "heading": "Hangi problemi çözdü?",
          "body": "Temel fayda, projeyi daha anlaşılır ve gerçek geliştirme pratiğine daha yakın hale getirmesiydi. Teknolojiyi sadece rozet gibi listelemek yerine, sistemde hangi sorumluluğu taşıdığını ve neden önemli olduğunu anlatabiliyorum."
        },
        {
          "heading": "Proje mimarisinde nereye oturdu?",
          "body": "Bu teknoloji projede sadece stack listesine eklenmiş ayrı bir isim değildi. Akış içinde belirli bir sorumluluğu vardı: istek almak, veri saklamak, servis deploy etmek, route’ları korumak, doküman hazırlamak, çalışan sistemi izlemek veya arayüzü iyileştirmek. Bu sorumluluğu düşünmek sistemi daha net anlatmama yardım etti."
        },
        {
          "heading": "Ne öğrendim?",
          "body": "Aracı gerçek bir mühendislik kararıyla ilişkilendirmeyi öğrendim: mimaride nereye ait olduğu, hangi problemi çözdüğü ve hangi sınırları veya trade-off’ları düşünmem gerektiği."
        }
      ],
      "categoryGroup": "Veri ve Veritabanı"
    },
    {
      "slug": "minio-object-storage-rag",
      "title": "MinIO doküman akışlarında object storage mantığını anlamama nasıl yardım etti?",
      "excerpt": "MinIO teknolojisinin ne olduğunu, nerede kullandığımı ve gerçek proje pratiğinde bana ne öğrettiğini giriş seviyesinde anlatıyorum.",
      "category": "Veri / Depolama",
      "date": "2026",
      "readTime": "6 dk okuma",
      "relatedProject": "Local RAG Prototype",
      "tags": [
        "MinIO",
        "Object Storage",
        "S3",
        "RAG"
      ],
      "sections": [
        {
          "heading": "Bu teknoloji genel olarak ne anlama geliyor?",
          "body": "Object storage, dosyaları ilişkisel tablodaki satırlar gibi değil nesneler olarak saklar. PDF, görsel, yedek ve dokümanlar için kullanışlıdır. MinIO lokal ortamda S3 uyumlu object storage deneyimi sağlar."
        },
        {
          "heading": "Ben nerede kullandım?",
          "body": "Local RAG Prototype tarafında PDF/doküman yükleme senaryosunu düşünürken dosyanın kendisi ile veritabanındaki metadata’nın ayrı sorumluluklar olduğunu daha net gördüm.",
          "bullets": [
            "Genel kavram",
            "Proje kullanımı",
            "Öğrendiğim nokta"
          ]
        },
        {
          "heading": "Hangi problemi çözdü?",
          "body": "Temel fayda, projeyi daha anlaşılır ve gerçek geliştirme pratiğine daha yakın hale getirmesiydi. Teknolojiyi sadece rozet gibi listelemek yerine, sistemde hangi sorumluluğu taşıdığını ve neden önemli olduğunu anlatabiliyorum."
        },
        {
          "heading": "Proje mimarisinde nereye oturdu?",
          "body": "Bu teknoloji projede sadece stack listesine eklenmiş ayrı bir isim değildi. Akış içinde belirli bir sorumluluğu vardı: istek almak, veri saklamak, servis deploy etmek, route’ları korumak, doküman hazırlamak, çalışan sistemi izlemek veya arayüzü iyileştirmek. Bu sorumluluğu düşünmek sistemi daha net anlatmama yardım etti."
        },
        {
          "heading": "Ne öğrendim?",
          "body": "Aracı gerçek bir mühendislik kararıyla ilişkilendirmeyi öğrendim: mimaride nereye ait olduğu, hangi problemi çözdüğü ve hangi sınırları veya trade-off’ları düşünmem gerektiği."
        }
      ],
      "categoryGroup": "Veri ve Veritabanı"
    },
    {
      "slug": "ollama-local-llm",
      "title": "Ollama lokal dil modellerini çalıştırma konusunda bana ne öğretti?",
      "excerpt": "Ollama teknolojisinin ne olduğunu, nerede kullandığımı ve gerçek proje pratiğinde bana ne öğrettiğini giriş seviyesinde anlatıyorum.",
      "category": "AI / LLM",
      "date": "2026",
      "readTime": "6 dk okuma",
      "relatedProject": "Local RAG Prototype",
      "tags": [
        "Ollama",
        "Local LLM",
        "RAG",
        "AI"
      ],
      "sections": [
        {
          "heading": "Bu teknoloji genel olarak ne anlama geliyor?",
          "body": "Ollama, dil modellerini lokal ortamda çalıştırmayı kolaylaştırır. Her denemenin cloud API’ye bağlı olması yerine geliştirici bazı model davranışlarını kendi makinesinde, donanım sınırları içinde test edebilir."
        },
        {
          "heading": "Ben nerede kullandım?",
          "body": "Local RAG Prototype tarafında cloud API ile lokal model yaklaşımı arasındaki farkı anlamak için Ollama’yı öğrenme/deneme alanı olarak değerlendirdim.",
          "bullets": [
            "Genel kavram",
            "Proje kullanımı",
            "Öğrendiğim nokta"
          ]
        },
        {
          "heading": "Hangi problemi çözdü?",
          "body": "Temel fayda, projeyi daha anlaşılır ve gerçek geliştirme pratiğine daha yakın hale getirmesiydi. Teknolojiyi sadece rozet gibi listelemek yerine, sistemde hangi sorumluluğu taşıdığını ve neden önemli olduğunu anlatabiliyorum."
        },
        {
          "heading": "Proje mimarisinde nereye oturdu?",
          "body": "Bu teknoloji projede sadece stack listesine eklenmiş ayrı bir isim değildi. Akış içinde belirli bir sorumluluğu vardı: istek almak, veri saklamak, servis deploy etmek, route’ları korumak, doküman hazırlamak, çalışan sistemi izlemek veya arayüzü iyileştirmek. Bu sorumluluğu düşünmek sistemi daha net anlatmama yardım etti."
        },
        {
          "heading": "Ne öğrendim?",
          "body": "Aracı gerçek bir mühendislik kararıyla ilişkilendirmeyi öğrendim: mimaride nereye ait olduğu, hangi problemi çözdüğü ve hangi sınırları veya trade-off’ları düşünmem gerektiği."
        }
      ],
      "categoryGroup": "Yapay Zekâ / RAG"
    },
    {
      "slug": "docling-document-parsing-rag",
      "title": "RAG sistemlerinde doküman ayrıştırma neden önemlidir?",
      "excerpt": "Docling teknolojisinin ne olduğunu, nerede kullandığımı ve gerçek proje pratiğinde bana ne öğrettiğini giriş seviyesinde anlatıyorum.",
      "category": "AI / Veri",
      "date": "2026",
      "readTime": "6 dk okuma",
      "relatedProject": "Local RAG Prototype · Company RAG",
      "tags": [
        "Docling",
        "Document Parsing",
        "RAG",
        "PDF"
      ],
      "sections": [
        {
          "heading": "Bu teknoloji genel olarak ne anlama geliyor?",
          "body": "Doküman ayrıştırma, PDF gibi dosyalardan kullanılabilir metin ve yapı çıkarmak anlamına gelir. RAG’de bu adım kritiktir çünkü retrieval yalnızca saklanan metin temiz ve anlamlıysa iyi çalışabilir."
        },
        {
          "heading": "Ben nerede kullandım?",
          "body": "RAG projelerinde PDF yükleme akışını düşünürken Docling gibi araçların model çağrısından önceki veri hazırlama katmanında neden önemli olduğunu gördüm.",
          "bullets": [
            "Genel kavram",
            "Proje kullanımı",
            "Öğrendiğim nokta"
          ]
        },
        {
          "heading": "Hangi problemi çözdü?",
          "body": "Temel fayda, projeyi daha anlaşılır ve gerçek geliştirme pratiğine daha yakın hale getirmesiydi. Teknolojiyi sadece rozet gibi listelemek yerine, sistemde hangi sorumluluğu taşıdığını ve neden önemli olduğunu anlatabiliyorum."
        },
        {
          "heading": "Proje mimarisinde nereye oturdu?",
          "body": "Bu teknoloji projede sadece stack listesine eklenmiş ayrı bir isim değildi. Akış içinde belirli bir sorumluluğu vardı: istek almak, veri saklamak, servis deploy etmek, route’ları korumak, doküman hazırlamak, çalışan sistemi izlemek veya arayüzü iyileştirmek. Bu sorumluluğu düşünmek sistemi daha net anlatmama yardım etti."
        },
        {
          "heading": "Ne öğrendim?",
          "body": "Aracı gerçek bir mühendislik kararıyla ilişkilendirmeyi öğrendim: mimaride nereye ait olduğu, hangi problemi çözdüğü ve hangi sınırları veya trade-off’ları düşünmem gerektiği."
        }
      ],
      "categoryGroup": "Yapay Zekâ / RAG"
    },
    {
      "slug": "kubernetes-minikube-learning",
      "title": "Kubernetes’i Minikube ile öğrenirken neyi anlamaya başladım?",
      "excerpt": "Kubernetes teknolojisinin ne olduğunu, nerede kullandığımı ve gerçek proje pratiğinde bana ne öğrettiğini giriş seviyesinde anlatıyorum.",
      "category": "Container / Orkestrasyon",
      "date": "2026",
      "readTime": "6 dk okuma",
      "relatedProject": "Kubernetes Projects",
      "tags": [
        "Kubernetes",
        "Minikube",
        "Docker",
        "NodePort"
      ],
      "sections": [
        {
          "heading": "Bu teknoloji genel olarak ne anlama geliyor?",
          "body": "Kubernetes, container orkestrasyonu için kullanılan bir platformdur. Pod, deployment ve service gibi kavramlarla container’ları çalıştırmaya, ölçeklemeye ve yönetmeye yardım eder. Minikube ise öğrenme için lokal Kubernetes ortamı sağlar."
        },
        {
          "heading": "Ben nerede kullandım?",
          "body": "Kubernetes/Minikube çalışmalarında Docker container’larının tek makinede çalışmasından daha ileri gidip deployment, replica ve service mantığını öğrenmeye başladım.",
          "bullets": [
            "Genel kavram",
            "Proje kullanımı",
            "Öğrendiğim nokta"
          ]
        },
        {
          "heading": "Hangi problemi çözdü?",
          "body": "Temel fayda, projeyi daha anlaşılır ve gerçek geliştirme pratiğine daha yakın hale getirmesiydi. Teknolojiyi sadece rozet gibi listelemek yerine, sistemde hangi sorumluluğu taşıdığını ve neden önemli olduğunu anlatabiliyorum."
        },
        {
          "heading": "Proje mimarisinde nereye oturdu?",
          "body": "Bu teknoloji projede sadece stack listesine eklenmiş ayrı bir isim değildi. Akış içinde belirli bir sorumluluğu vardı: istek almak, veri saklamak, servis deploy etmek, route’ları korumak, doküman hazırlamak, çalışan sistemi izlemek veya arayüzü iyileştirmek. Bu sorumluluğu düşünmek sistemi daha net anlatmama yardım etti."
        },
        {
          "heading": "Ne öğrendim?",
          "body": "Aracı gerçek bir mühendislik kararıyla ilişkilendirmeyi öğrendim: mimaride nereye ait olduğu, hangi problemi çözdüğü ve hangi sınırları veya trade-off’ları düşünmem gerektiği."
        }
      ],
      "categoryGroup": "Bulut / DevOps"
    },
    {
      "slug": "jenkins-ci-cd-learning",
      "title": "Jenkins CI/CD pipeline mantığı hakkında bana ne öğretti?",
      "excerpt": "Jenkins teknolojisinin ne olduğunu, nerede kullandığımı ve gerçek proje pratiğinde bana ne öğrettiğini giriş seviyesinde anlatıyorum.",
      "category": "CI/CD",
      "date": "2026",
      "readTime": "6 dk okuma",
      "relatedProject": "Learning / DevOps",
      "tags": [
        "Jenkins",
        "Pipeline",
        "CI/CD",
        "Automation"
      ],
      "sections": [
        {
          "heading": "Bu teknoloji genel olarak ne anlama geliyor?",
          "body": "Jenkins, CI/CD pipeline’ları için kullanılan bir otomasyon sunucusudur. Build, test ve deployment adımlarını job veya pipeline script’leri üzerinden çalıştırabilir."
        },
        {
          "heading": "Ben nerede kullandım?",
          "body": "Jenkins’i öğrenirken GitHub Actions ile benzer hedefe hizmet ettiğini ama daha klasik/kurumsal CI/CD dünyasında önemli bir araç olduğunu gördüm.",
          "bullets": [
            "Genel kavram",
            "Proje kullanımı",
            "Öğrendiğim nokta"
          ]
        },
        {
          "heading": "Hangi problemi çözdü?",
          "body": "Temel fayda, projeyi daha anlaşılır ve gerçek geliştirme pratiğine daha yakın hale getirmesiydi. Teknolojiyi sadece rozet gibi listelemek yerine, sistemde hangi sorumluluğu taşıdığını ve neden önemli olduğunu anlatabiliyorum."
        },
        {
          "heading": "Proje mimarisinde nereye oturdu?",
          "body": "Bu teknoloji projede sadece stack listesine eklenmiş ayrı bir isim değildi. Akış içinde belirli bir sorumluluğu vardı: istek almak, veri saklamak, servis deploy etmek, route’ları korumak, doküman hazırlamak, çalışan sistemi izlemek veya arayüzü iyileştirmek. Bu sorumluluğu düşünmek sistemi daha net anlatmama yardım etti."
        },
        {
          "heading": "Ne öğrendim?",
          "body": "Aracı gerçek bir mühendislik kararıyla ilişkilendirmeyi öğrendim: mimaride nereye ait olduğu, hangi problemi çözdüğü ve hangi sınırları veya trade-off’ları düşünmem gerektiği."
        }
      ],
      "categoryGroup": "Bulut / DevOps"
    },
    {
      "slug": "vite-react-tooling",
      "title": "Vite React geliştirme sürecini nasıl hızlandırır?",
      "excerpt": "Vite teknolojisinin ne olduğunu, nerede kullandığımı ve gerçek proje pratiğinde bana ne öğrettiğini giriş seviyesinde anlatıyorum.",
      "category": "Frontend",
      "date": "2026",
      "readTime": "6 dk okuma",
      "relatedProject": "Portföy · 1000A Website",
      "tags": [
        "Vite",
        "React",
        "Build",
        "Frontend"
      ],
      "sections": [
        {
          "heading": "Bu teknoloji genel olarak ne anlama geliyor?",
          "body": "Vite, modern bir frontend build aracıdır. Hızlı development server ve optimize production build sağlar; bu da React projelerinde geliştirme sürecini daha akıcı hale getirir."
        },
        {
          "heading": "Ben nerede kullandım?",
          "body": "Bu portföyde ve 1000A Business Website gibi frontend projelerinde React uygulamasını hızlı geliştirmek ve production build almak için Vite kullandım.",
          "bullets": [
            "Genel kavram",
            "Proje kullanımı",
            "Öğrendiğim nokta"
          ]
        },
        {
          "heading": "Hangi problemi çözdü?",
          "body": "Temel fayda, projeyi daha anlaşılır ve gerçek geliştirme pratiğine daha yakın hale getirmesiydi. Teknolojiyi sadece rozet gibi listelemek yerine, sistemde hangi sorumluluğu taşıdığını ve neden önemli olduğunu anlatabiliyorum."
        },
        {
          "heading": "Proje mimarisinde nereye oturdu?",
          "body": "Bu teknoloji projede sadece stack listesine eklenmiş ayrı bir isim değildi. Akış içinde belirli bir sorumluluğu vardı: istek almak, veri saklamak, servis deploy etmek, route’ları korumak, doküman hazırlamak, çalışan sistemi izlemek veya arayüzü iyileştirmek. Bu sorumluluğu düşünmek sistemi daha net anlatmama yardım etti."
        },
        {
          "heading": "Ne öğrendim?",
          "body": "Aracı gerçek bir mühendislik kararıyla ilişkilendirmeyi öğrendim: mimaride nereye ait olduğu, hangi problemi çözdüğü ve hangi sınırları veya trade-off’ları düşünmem gerektiği."
        }
      ],
      "categoryGroup": "Frontend ve Web"
    },
    {
      "slug": "responsive-web-design",
      "title": "Responsive design neden sadece sayfayı küçültmek değildir?",
      "excerpt": "Responsive Design teknolojisinin ne olduğunu, nerede kullandığımı ve gerçek proje pratiğinde bana ne öğrettiğini giriş seviyesinde anlatıyorum.",
      "category": "Frontend",
      "date": "2026",
      "readTime": "6 dk okuma",
      "relatedProject": "Portföy · 1000A Website",
      "tags": [
        "Responsive Design",
        "CSS",
        "Mobile",
        "UI"
      ],
      "sections": [
        {
          "heading": "Bu teknoloji genel olarak ne anlama geliyor?",
          "body": "Responsive web design, arayüzlerin farklı ekran boyutlarına ve kullanım bağlamlarına uyum sağlamasıdır. Sadece elementleri küçültmek değil; layout, boşluk, okunabilirlik ve içerik önceliğiyle ilgilidir."
        },
        {
          "heading": "Ben nerede kullandım?",
          "body": "Portföy ve 1000A Business Website gibi projelerde mobil, tablet ve desktop görünümü düşünerek grid, section spacing ve okunabilir kart yapıları üzerinde çalıştım.",
          "bullets": [
            "Genel kavram",
            "Proje kullanımı",
            "Öğrendiğim nokta"
          ]
        },
        {
          "heading": "Hangi problemi çözdü?",
          "body": "Temel fayda, projeyi daha anlaşılır ve gerçek geliştirme pratiğine daha yakın hale getirmesiydi. Teknolojiyi sadece rozet gibi listelemek yerine, sistemde hangi sorumluluğu taşıdığını ve neden önemli olduğunu anlatabiliyorum."
        },
        {
          "heading": "Proje mimarisinde nereye oturdu?",
          "body": "Bu teknoloji projede sadece stack listesine eklenmiş ayrı bir isim değildi. Akış içinde belirli bir sorumluluğu vardı: istek almak, veri saklamak, servis deploy etmek, route’ları korumak, doküman hazırlamak, çalışan sistemi izlemek veya arayüzü iyileştirmek. Bu sorumluluğu düşünmek sistemi daha net anlatmama yardım etti."
        },
        {
          "heading": "Ne öğrendim?",
          "body": "Aracı gerçek bir mühendislik kararıyla ilişkilendirmeyi öğrendim: mimaride nereye ait olduğu, hangi problemi çözdüğü ve hangi sınırları veya trade-off’ları düşünmem gerektiği."
        }
      ],
      "categoryGroup": "Frontend ve Web"
    },
    {
      "slug": "aspnet-mvc-enterprise-maintenance",
      "title": "ASP.NET MVC kurumsal uygulama bakımında bana ne öğretti?",
      "excerpt": "ASP.NET MVC teknolojisinin ne olduğunu, nerede kullandığımı ve gerçek proje pratiğinde bana ne öğrettiğini giriş seviyesinde anlatıyorum.",
      "category": "Backend / İş Deneyimi",
      "date": "2026",
      "readTime": "6 dk okuma",
      "relatedProject": "İSTİB Projects",
      "tags": [
        "ASP.NET MVC",
        "C#",
        "Enterprise",
        "Maintenance"
      ],
      "sections": [
        {
          "heading": "Bu teknoloji genel olarak ne anlama geliyor?",
          "body": "ASP.NET MVC, .NET ekosisteminde kullanılan ve uygulamayı model, view ve controller katmanlarına ayıran bir web framework’üdür. Birçok kurumsal web uygulamasında karşımıza çıkar."
        },
        {
          "heading": "Ben nerede kullandım?",
          "body": "İSTİB projelerinde mevcut kurumsal uygulamaları anlamak, küçük geliştirmeler yapmak ve var olan kod yapısına uyum sağlamak açısından ASP.NET MVC/C# deneyimi edindim.",
          "bullets": [
            "Genel kavram",
            "Proje kullanımı",
            "Öğrendiğim nokta"
          ]
        },
        {
          "heading": "Hangi problemi çözdü?",
          "body": "Temel fayda, projeyi daha anlaşılır ve gerçek geliştirme pratiğine daha yakın hale getirmesiydi. Teknolojiyi sadece rozet gibi listelemek yerine, sistemde hangi sorumluluğu taşıdığını ve neden önemli olduğunu anlatabiliyorum."
        },
        {
          "heading": "Proje mimarisinde nereye oturdu?",
          "body": "Bu teknoloji projede sadece stack listesine eklenmiş ayrı bir isim değildi. Akış içinde belirli bir sorumluluğu vardı: istek almak, veri saklamak, servis deploy etmek, route’ları korumak, doküman hazırlamak, çalışan sistemi izlemek veya arayüzü iyileştirmek. Bu sorumluluğu düşünmek sistemi daha net anlatmama yardım etti."
        },
        {
          "heading": "Ne öğrendim?",
          "body": "Aracı gerçek bir mühendislik kararıyla ilişkilendirmeyi öğrendim: mimaride nereye ait olduğu, hangi problemi çözdüğü ve hangi sınırları veya trade-off’ları düşünmem gerektiği."
        }
      ],
      "categoryGroup": "Backend ve API"
    },
    {
      "slug": "pdfjs-digital-publication",
      "title": "PDF.js web tabanlı dijital yayın akışlarında nasıl yardımcı oldu?",
      "excerpt": "PDF.js teknolojisinin ne olduğunu, nerede kullandığımı ve gerçek proje pratiğinde bana ne öğrettiğini giriş seviyesinde anlatıyorum.",
      "category": "Frontend / Doküman",
      "date": "2026",
      "readTime": "6 dk okuma",
      "relatedProject": "İSTİB PDF / Digital Publication",
      "tags": [
        "PDF.js",
        "JavaScript",
        "Digital Publication",
        "Web"
      ],
      "sections": [
        {
          "heading": "Bu teknoloji genel olarak ne anlama geliyor?",
          "body": "PDF.js, PDF dosyalarını tarayıcı içinde render etmeye yarayan bir JavaScript kütüphanesidir. Kullanıcının dosyayı indirip ayrı bir programda açmasına gerek kalmadan PDF sayfalarını web içinde göstermeyi sağlar."
        },
        {
          "heading": "Ben nerede kullandım?",
          "body": "İSTİB PDF / Digital Publication tarafında web üzerinden PDF görüntüleme ve dijital yayın deneyimi oluşturma konularında PDF.js ve JavaScript tabanlı akışlarla çalıştım.",
          "bullets": [
            "Genel kavram",
            "Proje kullanımı",
            "Öğrendiğim nokta"
          ]
        },
        {
          "heading": "Hangi problemi çözdü?",
          "body": "Temel fayda, projeyi daha anlaşılır ve gerçek geliştirme pratiğine daha yakın hale getirmesiydi. Teknolojiyi sadece rozet gibi listelemek yerine, sistemde hangi sorumluluğu taşıdığını ve neden önemli olduğunu anlatabiliyorum."
        },
        {
          "heading": "Proje mimarisinde nereye oturdu?",
          "body": "Bu teknoloji projede sadece stack listesine eklenmiş ayrı bir isim değildi. Akış içinde belirli bir sorumluluğu vardı: istek almak, veri saklamak, servis deploy etmek, route’ları korumak, doküman hazırlamak, çalışan sistemi izlemek veya arayüzü iyileştirmek. Bu sorumluluğu düşünmek sistemi daha net anlatmama yardım etti."
        },
        {
          "heading": "Ne öğrendim?",
          "body": "Aracı gerçek bir mühendislik kararıyla ilişkilendirmeyi öğrendim: mimaride nereye ait olduğu, hangi problemi çözdüğü ve hangi sınırları veya trade-off’ları düşünmem gerektiği."
        }
      ],
      "categoryGroup": "Frontend ve Web"
    }
  ]
};

export const getBlogPosts = (language) => blogPosts[language] || blogPosts.en;

export const getBlogPost = (language, slug) => getBlogPosts(language).find((post) => post.slug === slug);
