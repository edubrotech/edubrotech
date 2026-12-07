export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  type: string;
  metrics: string[];
  description: string;
  achievements: string[];
  techStack: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "Engineering Manager | Technical Lead",
    company: "Estaie Holdings Limited",
    period: "June 2025 – Present",
    location: "Remote",
    type: "Full-time",
    metrics: ["2M+ Concurrent Requests", "99.9% Uptime on GCP", "4 Payment Gateways Unified", "10-Channel OTA Integrations"],
    description: "Architected a modular, microservices-based PropTech and E-Commerce marketplace platform supporting B2B, B2C, Partner Portal, Payment Gateway, CRM, and Booking Engine on GCP.",
    achievements: [
      "Scaled estaie.com to handle 2M+ concurrent runtime requests with 99.9% uptime on GCP, orchestrating search, pricing, inventory, availability, booking, and payment workflows.",
      "Integrated 4 payment gateways end-to-end: Stripe (3D Secure, installments, refunds), PayPal (credit card & EMI), Tamara (BNPL for KSA/UAE), and Triple-A (crypto: BTC, ETH, USDT, USDC) with a unified orchestration layer.",
      "Designed and delivered 10-channel OTA manager integrations through a single unified interface with Hotelda data sync and 5-hotel dynamic runtime pricing at 99% accuracy via real-time scraper and daily feed pipeline.",
      "Implemented enterprise RBAC, secure OAuth 2.0/JWT authentication, dynamic pricing engine with smart discounting, tax control, failed payment recovery, and wallet integration.",
      "Established CI/CD pipelines, coding standards, and sprint planning — improving deployment frequency and team velocity while managing technical roadmaps and production go-live."
    ],
    techStack: [
      "Python", "FastAPI", "Django", "Node.js", "Next.js", "Kafka", "RabbitMQ", "Redis",
      "PostgreSQL", "BigQuery", "MongoDB", "GCP", "Docker", "Kubernetes", "LangChain",
      "LangGraph", "LlamaIndex", "Vector DBs", "OAuth 2.0", "DDD", "CQRS", "Saga Pattern"
    ]
  },
  {
    id: "exp-2",
    role: "Lead Developer / Team Lead",
    company: "InfoSec Ventures",
    period: "March 2020 – April 2025",
    location: "Delhi, India",
    type: "Full-time",
    metrics: ["10M+ Emails Processed / Day", "Team of 12 Engineers Led", "Zero Data Loss", "Enterprise Cybersecurity SaaS"],
    description: "Led architecture and full-stack development of enterprise cybersecurity SaaS platforms (Human Firewall & Email Remediator), managing a team of 12 engineers across high-throughput distributed systems.",
    achievements: [
      "Architected and scaled the Human Firewall (humanfirewall.io) SaaS platform, serving enterprise clients with phishing simulations, user risk scoring, and real-time threat reporting.",
      "Built high-throughput email processing pipelines (Kafka, Celery) processing 10M+ emails per day with idempotent consumers, distributed workers, monitoring, and zero data-loss architecture.",
      "Designed API-driven microservices handling phishing campaigns, email threat analysis, user behavior tracking, and incident reporting across millions of daily events.",
      "Engineered Email Remediator (emailremediator.com) SaaS from technical design through deployment with team of 4 engineers.",
      "Mentored 12 cross-functional engineers, drove architecture/code reviews, established CI/CD workflows, and built an engineering culture of quality, accountability, and reliability across AWS and on-prem."
    ],
    techStack: [
      "Python", "FastAPI", "Django", "PHP", "Laravel", "Node.js", "Next.js", "Vue.js",
      "Apache Kafka", "Celery", "RabbitMQ", "Redis", "PostgreSQL", "MongoDB", "AWS",
      "Docker", "Kubernetes", "Prometheus", "Grafana", "OpenTelemetry", "LangGraph"
    ]
  },
  {
    id: "exp-3",
    role: "Senior Software Developer",
    company: "Randstad Technology",
    period: "August 2019 – February 2020",
    location: "India",
    type: "Full-time",
    metrics: ["Legacy Codebase Modernization", "Developer Mentorship", "Production Deployments"],
    description: "Modernized legacy enterprise applications to modern architectural standards, improving performance, maintainability, and delivery reliability.",
    achievements: [
      "Modernized legacy codebases (PHP/Laravel) to current standards, significantly improving system performance and maintainability.",
      "Onboarded and mentored developers on coding standards, design patterns, and code review practices.",
      "Coordinated large-scale software deployments on AWS and diagnosed complex logic and performance bottlenecks in production systems."
    ],
    techStack: ["PHP", "Python", "R", "Laravel", "MySQL", "JavaScript", "Vue.js", "AWS", "REST APIs"]
  },
  {
    id: "exp-4",
    role: "Software Developer",
    company: "Fada Trading (P) Limited",
    period: "April 2017 – July 2019",
    location: "India",
    type: "Full-time",
    metrics: ["10M+ Products Catalogue", "500K+ Orders / Day", "B2B & B2C Platforms Scaled"],
    description: "Architected and scaled a high-volume E-Commerce platform managing millions of products and hundreds of thousands of daily transactions.",
    achievements: [
      "Architected and scaled a high-volume E-Commerce platform managing a catalogue of 10M+ products and processing 500K+ orders per day across B2B and B2C trading operations.",
      "Designed and implemented scalable product catalogue, inventory management, dynamic pricing, order lifecycle, checkout, and payment workflows to support high-volume transactional workloads.",
      "Built and maintained multiple B2B/B2C product modules end-to-end, integrating third-party REST APIs and payment gateways.",
      "Optimized application performance using MySQL indexing, query optimization, and Redis caching, slashing response latency."
    ],
    techStack: ["PHP", "Node.js", "Laravel", "MySQL", "JavaScript", "Redis", "REST APIs", "Order Management"]
  },
  {
    id: "exp-5",
    role: "Developer",
    company: "RKA Info-tech LLC",
    period: "March 2011 – February 2017",
    location: "India",
    type: "Full-time",
    metrics: ["6 Years Project Leadership", "Enterprise Portals Delivered", "Client Success"],
    description: "Led software development teams across multi-industry web applications, CMS-driven platforms, and client portals.",
    achievements: [
      "Led development teams across multiple enterprise client projects, setting sprint goals and delivering on time across 6 years.",
      "Built and maintained scalable web applications and CMS-driven portals for enterprise clients across diverse industries.",
      "Monitored team performance, provided technical coaching, and managed day-to-day client communications."
    ],
    techStack: ["PHP", "MySQL", "JavaScript", "HTML/CSS", "CMS Platforms", "System Integration"]
  }
];

export const education = {
  degree: "Bachelor of Engineering – Information Technology",
  institution: "The Rustamji Institute of Technology (RJIT), Gwalior",
  period: "2006 – 2010"
};

export const coreSkills = {
  languages: ["Python", "PHP", "Node.js", "JavaScript", "TypeScript"],
  frameworks: ["FastAPI", "Django", "Django REST Framework", "Express.js", "Nest.js", "Next.js", "React", "Vue.js", "Laravel"],
  databases: ["PostgreSQL", "MongoDB", "Redis", "Elasticsearch", "BigQuery", "OpenSearch", "MySQL", "SQLAlchemy"],
  cloudDevOps: ["GCP", "AWS", "Docker", "Kubernetes", "CI/CD Pipelines", "GitHub Actions", "Jenkins", "Nginx", "Prometheus", "Grafana", "OpenTelemetry"],
  architecture: ["Microservices", "Event-Driven Systems", "RESTful APIs", "GraphQL", "High-Availability", "DDD", "CQRS", "Saga Pattern", "Amazon Bedrock", "Distributed Caching"],
  messaging: ["Apache Kafka", "Celery", "RabbitMQ", "Google Pub/Sub"],
  aiWeb3: ["Generative AI (OpenAI, Gemini, Claude, Cursor)", "Agentic AI (LangChain, LangGraph, AutoGen)", "RAG (Vector DBs, Qdrant, Embeddings, Semantic Search)", "Blockchain (Smart Contracts, Web3.py)"],
  payments: ["Stripe (3DS)", "PayPal", "Tamara BNPL", "Triple-A Crypto (BTC, ETH, USDT, USDC)"]
};
