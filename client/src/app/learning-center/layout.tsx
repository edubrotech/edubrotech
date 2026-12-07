import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI & System Design Learning Center",
  description:
    "Master enterprise AI, LLMs, LangGraph, and distributed system design. Production courses, downloadable architectural cheat sheets, and hands-on developer guides by EduBroTech.",
  alternates: {
    canonical: "/learning-center",
  },
  openGraph: {
    title: "AI & System Design Learning Center | EduBroTech",
    description:
      "Comprehensive curricula covering Generative AI, Retrieval Augmented Generation (RAG), Distributed Systems, and High-Throughput Model Serving.",
    url: "https://edubrotech.com/learning-center",
  },
};

export default function LearningCenterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
