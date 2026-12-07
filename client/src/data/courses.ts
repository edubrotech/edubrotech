export type CourseCategory = "System Design" | "GenAI & LLMs" | "Data Engineering" | "Cloud & DevOps" | "Architecture Guides";

export interface CourseItem {
  id: string;
  title: string;
  category: CourseCategory;
  platform: "Udemy" | "YouTube" | "Interactive PDF" | "GitHub";
  rating: number;
  studentsCount: string;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  badge?: string;
  description: string;
  keyTakeaways: string[];
  enrollUrl: string;
  resourcesUrl?: string;
  featured?: boolean;
}

export const courses: CourseItem[] = [
  {
    id: "course-1",
    title: "Microservices Architecture & Event-Driven Systems with Kafka & FastAPI",
    category: "System Design",
    platform: "Udemy",
    rating: 4.9,
    studentsCount: "48,000+",
    duration: "28.5 hrs",
    level: "Advanced",
    badge: "Bestseller",
    description: "Learn how to architect resilient, loosely-coupled microservices handling millions of events. Master Domain-Driven Design (DDD), CQRS, the Saga pattern, and zero data-loss Kafka consumers.",
    keyTakeaways: [
      "Event-Driven Architecture with Kafka & RabbitMQ",
      "Distributed Saga Pattern & Idempotent Transactions",
      "Async FastAPI & Celery background workers",
      "High-availability schema design with PostgreSQL & Redis"
    ],
    enrollUrl: "https://udemy.com",
    resourcesUrl: "https://github.com",
    featured: true
  },
  {
    id: "course-2",
    title: "Enterprise Agentic AI & Production RAG with LangGraph & Vector DBs",
    category: "GenAI & LLMs",
    platform: "Udemy",
    rating: 4.9,
    studentsCount: "36,000+",
    duration: "22.0 hrs",
    level: "Advanced",
    badge: "Hot & New",
    description: "Build stateful autonomous AI agents, multi-hop RAG pipelines, and hybrid search architectures using LangGraph, Qdrant vector databases, and Amazon Bedrock / OpenAI APIs.",
    keyTakeaways: [
      "Stateful agent loops with LangGraph and cyclic graphs",
      "Hybrid search: Dense Qdrant vectors + BM25 sparse retrieval",
      "Semantic vector caching in Redis to reduce API costs by 40%",
      "Guardrails, prompt injection defenses, and factual evaluation"
    ],
    enrollUrl: "https://udemy.com",
    resourcesUrl: "https://github.com",
    featured: true
  },
  {
    id: "course-3",
    title: "Multi-Gateway Payment Orchestration: Stripe, PayPal, Tamara BNPL & Crypto",
    category: "System Design",
    platform: "Udemy",
    rating: 4.8,
    studentsCount: "29,500+",
    duration: "16.5 hrs",
    level: "Advanced",
    badge: "Architect Pick",
    description: "Comprehensive blueprint for orchestrating credit cards (Stripe 3DS, PayPal), regional BNPL (Tamara in KSA/UAE), and cryptocurrency settlement (Triple-A BTC, ETH, USDT) with unified webhooks and reconciliation.",
    keyTakeaways: [
      "Unified payment abstraction layer with webhook idempotency",
      "3D Secure verification, partial refunds, and automatic retry",
      "Tamara BNPL checkout flow and credit limit validations",
      "Crypto payment address generation, confirmation, and settlement"
    ],
    enrollUrl: "https://udemy.com",
    resourcesUrl: "https://github.com",
    featured: true
  },
  {
    id: "course-4",
    title: "High-Concurrency Cloud Architecture: Scaling to 2M+ Requests on GCP & AWS",
    category: "Cloud & DevOps",
    platform: "YouTube",
    rating: 4.9,
    studentsCount: "210,000+ Views",
    duration: "7.5 hrs",
    level: "Intermediate",
    badge: "100% Free",
    description: "Real-world engineering teardown of building high-concurrency PropTech platforms (estaie.com) with 99.9% uptime using Kubernetes, Cloud Run, BigQuery, and distributed Redis caching.",
    keyTakeaways: [
      "P99 latency optimization under 2M+ concurrent queries",
      "Distributed cache invalidation strategies with Redis",
      "Kubernetes horizontal pod autoscaling and canary rollouts",
      "End-to-end distributed tracing with Prometheus & Grafana"
    ],
    enrollUrl: "https://youtube.com",
    resourcesUrl: "https://github.com",
    featured: false
  },
  {
    id: "course-5",
    title: "High-Throughput Email Pipelines: Processing 10M+ Messages Daily with Kafka",
    category: "Data Engineering",
    platform: "GitHub",
    rating: 4.9,
    studentsCount: "18,400+ Stars",
    duration: "Self-Paced",
    level: "Advanced",
    badge: "Open Source",
    description: "Production-grade reference implementation from the Human Firewall platform: Kafka topic partitioning, Celery worker concurrency, Dead-Letter Queues, and rate limiting with zero data loss.",
    keyTakeaways: [
      "Kafka consumer group tuning and partition assignment",
      "Celery prefetch limits, task acknowledgement, and retry policies",
      "Dead Letter Queue (DLQ) automated replay and alert routing",
      "Enterprise audit logging and compliance for cybersecurity SaaS"
    ],
    enrollUrl: "https://github.com",
    resourcesUrl: "https://github.com",
    featured: false
  },
  {
    id: "course-6",
    title: "Full-Stack System Design Cheat Sheet & Architecture Blueprints",
    category: "Architecture Guides",
    platform: "Interactive PDF",
    rating: 4.9,
    studentsCount: "55,000+ Downloads",
    duration: "65 Pages",
    level: "Intermediate",
    badge: "Free Guide",
    description: "Curated architectural cheat sheet covering microservices patterns, database sharding, caching tiers, OTA channel manager integrations, and payment state machines.",
    keyTakeaways: [
      "Database selection guide: PostgreSQL vs BigQuery vs MongoDB",
      "OTA channel sync architecture and dynamic hotel pricing algorithms",
      "RBAC schema designs and OAuth 2.0 / JWT security checklist",
      "Distributed transactions: Two-Phase Commit vs Saga Pattern"
    ],
    enrollUrl: "/resume.pdf",
    resourcesUrl: "/resume.pdf",
    featured: false
  }
];
