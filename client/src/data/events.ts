export type EventBadgeType = "Keynote" | "Workshop" | "Panel" | "Guest Lecture";

export interface SpeakingEvent {
  id: string;
  title: string;
  conference: string;
  type: EventBadgeType;
  date: string;
  location: string;
  attendees: string;
  description: string;
  topics: string[];
  link?: string;
  featured?: boolean;
}

export const speakingEvents: SpeakingEvent[] = [
  {
    id: "event-1",
    title: "Keynote: Scaling Microservices to 2M+ Runtime Concurrency on Cloud-Native GCP",
    conference: "Global Cloud Architecture Summit",
    type: "Keynote",
    date: "October 2025",
    location: "Virtual & Delhi, India",
    attendees: "2,200+ Engineers",
    description: "Deep dive into architecting Estaie's distributed PropTech marketplace: handling 2M+ concurrent queries, dynamic pricing synchronization, and zero-downtime canary rollouts on GCP.",
    topics: ["GCP", "Microservices", "FastAPI", "High Concurrency", "Redis Caching"],
    link: "https://youtube.com",
    featured: true
  },
  {
    id: "event-2",
    title: "Workshop: Building Zero-Loss Event Pipelines Processing 10M+ Daily Messages with Kafka",
    conference: "Distributed Systems & Streaming Con",
    type: "Workshop",
    date: "May 2025",
    location: "Bengaluru, India",
    attendees: "380+ Senior Engineers",
    description: "Hands-on engineering workshop dissecting idempotent consumer groups, Celery task distribution, partition keys, dead-letter queues, and real-time observability in high-volume cybersecurity applications.",
    topics: ["Apache Kafka", "Celery", "Event-Driven", "Python", "Observability"],
    link: "https://youtube.com",
    featured: true
  },
  {
    id: "event-3",
    title: "Panel: Multi-Gateway Payment Orchestration: Credit Cards, BNPL & Web3 Crypto",
    conference: "Fintech & E-Commerce Engineering Forum",
    type: "Panel",
    date: "December 2024",
    location: "Dubai, UAE (Virtual)",
    attendees: "1,500+ Viewers",
    description: "Executive architecture panel covering unified webhook ingestion, 3D Secure reconciliation with Stripe & PayPal, Tamara BNPL credit flows in MENA, and Triple-A multi-currency crypto settlement.",
    topics: ["Stripe", "PayPal", "Tamara BNPL", "Crypto Settlement", "Fintech"],
    link: "https://youtube.com",
    featured: false
  },
  {
    id: "event-4",
    title: "Guest Lecture: Enterprise Generative AI & Agentic Workflows with LangGraph",
    conference: "Tech Leadership Colloquium",
    type: "Guest Lecture",
    date: "August 2024",
    location: "Delhi, India",
    attendees: "400+ Tech Leads",
    description: "Architectural masterclass guiding engineering leaders through stateful multi-agent reasoning loops, semantic vector caching, and Amazon Bedrock integration for production enterprise applications.",
    topics: ["Agentic AI", "LangGraph", "Vector DBs", "Amazon Bedrock", "Prompt Caching"],
    link: "https://youtube.com",
    featured: false
  },
  {
    id: "event-5",
    title: "Workshop: Designing Resilient Microservices: Saga Pattern & Distributed Transactions",
    conference: "DevOps & Cloud Summit",
    type: "Workshop",
    date: "March 2024",
    location: "Pune, India",
    attendees: "500+ Engineers",
    description: "Step-by-step masterclass implementing Domain-Driven Design (DDD), CQRS, compensable transactions via the Saga pattern, and circuit breakers in high-volume order management systems.",
    topics: ["Saga Pattern", "CQRS", "Domain-Driven Design", "Microservices", "PostgreSQL"],
    link: "https://youtube.com",
    featured: false
  }
];
