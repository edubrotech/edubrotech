import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Interactive AI Architecture Sandbox & Explorer",
  description:
    "Simulate production AI architectures in real-time. Explore Hybrid GraphRAG, vLLM inference orchestration, multi-agent evaluation, and token throughput benchmarks by EduBroTech.",
  alternates: {
    canonical: "/ai-explorer",
  },
  openGraph: {
    title: "Interactive AI Architecture Sandbox & Explorer | EduBroTech",
    description:
      "Interactive architectural explorer for enterprise LLM systems, graph retrieval pipelines, and latency benchmarks.",
    url: "https://edubrotech.com/ai-explorer",
  },
};

export default function AIExplorerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
