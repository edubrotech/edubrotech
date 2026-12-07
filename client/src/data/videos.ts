export interface VideoResource {
  id: string;
  youtubeId: string;
  title: string;
  description: string;
  duration: string;
  views: string;
  date: string;
  category: string;
  tags: string[];
  thumbnail?: string;
  resources: {
    label: string;
    url: string;
    type: "github" | "pdf" | "colab" | "docs";
  }[];
}

export const featuredVideos: VideoResource[] = [
  {
    id: "vid-1",
    youtubeId: "dQw4w9WgXcQ",
    title: "High-Concurrency PropTech: Scaling estaie.com to 2M+ Runtime Requests on GCP",
    description: "Deep dive into the architecture behind Estaie Holdings: orchestrating search, dynamic pricing, inventory, booking engines, and multi-channel OTA integrations at 99.9% uptime using FastAPI, Redis, and GCP Kubernetes.",
    duration: "38:40",
    views: "185,000",
    date: "1 month ago",
    category: "Cloud Architecture",
    tags: ["Microservices", "GCP", "FastAPI", "Redis", "PropTech"],
    resources: [
      { label: "Architecture Blueprint (PDF)", url: "/resume.pdf", type: "pdf" },
      { label: "FastAPI Async Template (GitHub)", url: "https://github.com", type: "github" },
      { label: "GCP Kubernetes Deployment Manifests", url: "https://github.com", type: "github" }
    ]
  },
  {
    id: "vid-2",
    youtubeId: "aircAruvnKk",
    title: "Zero-Loss Event Streaming: Processing 10M+ Daily Emails with Kafka & Celery",
    description: "Step-by-step architectural breakdown from InfoSec Ventures: building the high-throughput phishing simulation and threat detection pipeline for Human Firewall with idempotent consumers and zero message loss.",
    duration: "45:15",
    views: "240,000",
    date: "2 months ago",
    category: "Event-Driven Systems",
    tags: ["Kafka", "Celery", "Distributed Systems", "Cybersecurity"],
    resources: [
      { label: "Kafka Consumer Orchestration Code", url: "https://github.com", type: "github" },
      { label: "Dead-Letter Queue Pattern Guide", url: "/resume.pdf", type: "pdf" }
    ]
  },
  {
    id: "vid-3",
    youtubeId: "M576WGiDBdQ",
    title: "Multi-Gateway Payment Orchestration: Stripe, PayPal, Tamara BNPL & Crypto",
    description: "Architecting a unified payment gateway service: supporting card payments (Stripe 3DS), digital wallets (PayPal), regional BNPL (Tamara KSA/UAE), and cryptocurrency settlements (Triple-A BTC, ETH, USDT) with automated retry and reconciliation.",
    duration: "32:10",
    views: "142,000",
    date: "3 months ago",
    category: "Fintech & Payments",
    tags: ["Stripe", "BNPL", "Crypto", "Payment Gateway", "Tamara"],
    resources: [
      { label: "Payment State Machine Specification", url: "/resume.pdf", type: "pdf" },
      { label: "Multi-Gateway Webhook Handler Repo", url: "https://github.com", type: "github" }
    ]
  },
  {
    id: "vid-4",
    youtubeId: "9bZkp7q19f0",
    title: "Building Production Agentic AI & Hybrid RAG with LangGraph & Vector DBs",
    description: "Hands-on implementation of enterprise Agentic AI workflows: stateful reasoning loops, cyclical tool validation, dense vector indexing (Qdrant), and Amazon Bedrock / Claude integration for enterprise search.",
    duration: "41:50",
    views: "195,000",
    date: "4 months ago",
    category: "Generative AI",
    tags: ["LangGraph", "Agentic AI", "Vector DBs", "Qdrant", "Bedrock"],
    resources: [
      { label: "Agentic AI Starter Repository", url: "https://github.com", type: "github" },
      { label: "LangGraph State Graph Notebook", url: "https://colab.research.google.com", type: "colab" }
    ]
  }
];
