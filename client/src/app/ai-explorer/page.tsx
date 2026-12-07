"use client";

import * as React from "react";
import {
  Cpu,
  Layers,
  ArrowRight,
  Terminal,
  Activity,
  Copy,
  Check,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ArchitectureNode {
  id: string;
  title: string;
  category: string;
  latency: string;
  cost: string;
  description: string;
  tech: string;
  metrics: string[];
  codeSample: string;
  tradeOffs: string[];
}

const architectureNodes: ArchitectureNode[] = [
  {
    id: "guardrail",
    title: "1. Safety & Prompt Injection Guardrail",
    category: "Ingestion / Security",
    latency: "8ms",
    cost: "$0.00002 / req",
    description: "Evaluates raw user input using fast embedding distance and regex heuristics to intercept jailbreak attempts, PII leaks, and malicious system prompt overrides.",
    tech: "Llama-Guard-3 / NeMo Guardrails",
    metrics: ["99.8% Jailbreak Interception", "Zero LLM Call on Clean Input", "Sub-10ms Overhead"],
    codeSample: `# Guardrail verification rule
from nemo_guardrails import LLMRails, RailsConfig

config = RailsConfig.from_path("./guardrails_config")
rails = LLMRails(config)

res = await rails.generate_async(
    messages=[{"role": "user", "content": raw_query}]
)
if res.get("status") == "blocked":
    raise SecurityException("Jailbreak Detected")`,
    tradeOffs: [
      "Low latency overhead vs possible false positives on technical code queries.",
      "Requires automated heuristic updates as new jailbreak patterns emerge.",
    ],
  },
  {
    id: "cache",
    title: "2. Semantic Vector Cache (Redis)",
    category: "Cost & Latency Optimization",
    latency: "12ms (Hit)",
    cost: "$0.00 (Zero Token Fee)",
    description: "Calculates cosine similarity of incoming prompt against a high-speed Redis vector index. On high similarity (>0.94), returns cached output immediately bypassing costly LLM generation.",
    tech: "Redis VL / LangCache / Qdrant",
    metrics: ["88% Cache Hit Rate on FAQs", "12ms Response vs 1.2s LLM Call", "35% Cloud GPU Bill Reduction"],
    codeSample: `import redis
from redis.commands.search.query import Query

def query_semantic_cache(embedding, threshold=0.94):
    q = Query("*=>[KNN 1 @vector $vec AS score]")\\
        .return_fields("response", "score")\\
        .sort_by("score")\\
        .dialect(2)
    res = r.ft("cache_idx").search(q, {"vec": embedding.tobytes()})
    if res.docs and float(res.docs[0].score) <= (1.0 - threshold):
        return res.docs[0].response
    return None`,
    tradeOffs: [
      "High savings on static knowledge; risk of serving stale outputs if cache invalidation TTL is misconfigured.",
    ],
  },
  {
    id: "hybrid_rag",
    title: "3. Hybrid GraphRAG & Dense Retrieval",
    category: "Context Synthesis",
    latency: "45ms",
    cost: "$0.0001 / query",
    description: "Combines dense vector retrieval (Qdrant HNSW) with structured entity traversal (Neo4j Knowledge Graph) and BM25 lexical search. Re-ranks candidates via BGE-Reranker-Large.",
    tech: "Neo4j + Qdrant + BGE-Reranker",
    metrics: ["94.6% Retrieval Precision", "Sub-50ms Multi-Index Traverse", "Zero Hallucination Grounding"],
    codeSample: `async def hybrid_retrieve(query: str):
    dense_task = qdrant_client.search_async(
        collection="enterprise_docs",
        query_vector=get_embedding(query),
        limit=20
    )
    graph_task = neo4j_client.execute_read(
        fetch_entity_subgraph,
        extract_entities(query)
    )
    dense_hits, graph_nodes = await asyncio.gather(dense_task, graph_task)
    return reranker.rank(query, dense_hits + graph_nodes, top_k=5)`,
    tradeOffs: [
      "Extremely high factual accuracy; requires maintaining graph schema synchronization with document corpus.",
    ],
  },
  {
    id: "vllm_engine",
    title: "4. vLLM Tensor-Parallel Serving",
    category: "Inference Execution",
    latency: "280ms (TTFT)",
    cost: "$0.0018 / 1k tokens",
    description: "Serves quantized 70B parameter models using PagedAttention and continuous chunked prefill across an Nvidia 4x H100 GPU cluster. Streams tokens asynchronously over HTTP/2 SSE.",
    tech: "vLLM / TensorRT-LLM / Triton",
    metrics: ["14,200 tok/sec Cluster Throughput", "280ms Time-to-First-Token", "Zero Memory Waste with PagedAttn"],
    codeSample: `from vllm import AsyncLLMEngine, AsyncEngineArgs, SamplingParams

engine_args = AsyncEngineArgs(
    model="meta-llama/Llama-3.3-70B-Instruct",
    tensor_parallel_size=4,
    gpu_memory_utilization=0.92,
    enable_chunked_prefill=True
)
engine = AsyncLLMEngine.from_engine_args(engine_args)

sampling_params = SamplingParams(temperature=0.2, max_tokens=1024)
async for output in engine.generate(prompt, sampling_params, request_id):
    yield output.outputs[0].text`,
    tradeOffs: [
      "Massive throughput under heavy concurrency; requires dedicated GPU orchestration infrastructure.",
    ],
  },
  {
    id: "eval_loop",
    title: "5. Real-Time Hallucination Judge",
    category: "Evals & Observability",
    latency: "35ms",
    cost: "$0.00005 / check",
    description: "Asynchronous background evaluator that compares the generated model response against retrieved grounding facts using self-consistency tokens and LangSmith telemetry.",
    tech: "Ragas / TruLens / OpenTelemetry",
    metrics: ["99.4% Factual Alignment Check", "Zero Blocking Delay on User Stream", "Full Tracing Pipeline"],
    codeSample: `async def evaluate_faithfulness(query, context, response):
    score = await ragas_metric.faithfulness.ascore(
        question=query,
        contexts=context,
        answer=response
    )
    telemetry.record("rag_faithfulness", score)
    if score < 0.75:
        telemetry.alert_slack("Potential Hallucination Detected", query, response)`,
    tradeOffs: [
      "Provides production confidence and regression detection; adds background computation cost.",
    ],
  },
];

interface PromptPattern {
  id: string;
  name: string;
  description: string;
  tokens: number;
  latency: string;
  prompt: string;
  simulatedOutput: string;
}

const promptPatterns: PromptPattern[] = [
  {
    id: "chain-of-thought",
    name: "Zero-Shot Dynamic CoT",
    description: "Forces model to verbalize step-by-step intermediate reasoning paths before outputting final architectural decisions.",
    tokens: 340,
    latency: "410ms",
    prompt: `SYSTEM: You are a Principal Systems Architect at EduBroTech.
When presented with a latency requirement, deconstruct the network, serialization, vector lookup, and LLM prefill budgets before suggesting an implementation.

QUESTION: We need our RAG system to achieve end-to-end P99 response under 600ms on a 50M document corpus. Can we run a cross-encoder reranker?`,
    simulatedOutput: `ANALYSIS DECONSTRUCTION:
1. Budget Allocation:
   - Client Network Round-trip: ~80ms
   - Ingestion & Embedding Generation: ~35ms
   - Vector HNSW Lookup (50M vectors): ~45ms
   - LLM First Token (vLLM, chunked prefill): ~250ms
   - Token streaming buffer: ~80ms
   -----------------------------------------
   Total Reserved Overhead: ~490ms
   Remaining Latency Ceiling: 600ms - 490ms = 110ms

2. Reranker Feasibility:
   - Standard Cross-Encoder (e.g. bge-reranker-large) takes ~160ms for 50 candidates on CPU, or ~45ms on GPU (T4/L4).
   
3. VERDICT:
   Feasible ONLY IF GPU-accelerated with batch_size <= 25 and FP16 inference. On CPU, it will breach your 600ms P99 SLA. Suggest ColBERTv2 (late-interaction) as an alternative (~18ms).`,
  },
  {
    id: "graph-reasoning",
    name: "Graph-Augmented Entity Traversal",
    description: "Extracts multi-hop relationships from Neo4j knowledge graphs to resolve queries spanning multiple disparate documents.",
    tokens: 480,
    latency: "530ms",
    prompt: `MATCH (c:Company {name: 'EduBroTech'})-[:DEPLOYS]->(m:Model)
MATCH (m)-[:HOSTED_ON]->(h:Hardware)
MATCH (m)-[:QUANTIZED_WITH]->(q:QuantMethod)
RETURN c, m, h, q

How is EduBroTech running Llama-3.3-70B under low latency constraints?`,
    simulatedOutput: `Based on the system knowledge graph, EduBroTech runs Llama-3.3-70B using AWQ 4-bit quantization deployed on Nvidia H100 hardware, achieving high token throughput with minimal VRAM footprint.`,
  },
  {
    id: "structured-json",
    name: "Strict Grammar-Constrained JSON",
    description: "Forces deterministic JSON outputs adhering strictly to Pydantic schemas using Outlines/vLLM constrained decoding.",
    tokens: 280,
    latency: "320ms",
    prompt: `Output MUST conform to schema:
{
  "system_status": "OPTIMAL" | "DEGRADED" | "CRITICAL",
  "bottlenecks": string[],
  "p99_ms": number
}`,
    simulatedOutput: `{
  "system_status": "OPTIMAL",
  "bottlenecks": [
    "Qdrant HNSW vector segment compaction",
    "GPU memory fragmentation during high concurrency"
  ],
  "p99_ms": 42
}`,
  },
];

export default function AIExplorerPage() {
  const [activeTab, setActiveTab] = React.useState<"arch" | "patterns">("arch");
  const [selectedNodeId, setSelectedNodeId] = React.useState("guardrail");
  const [selectedPatternId, setSelectedPatternId] = React.useState("chain-of-thought");
  const [copied, setCopied] = React.useState(false);

  const activeNode = architectureNodes.find((n) => n.id === selectedNodeId) || architectureNodes[0];
  const activePattern = promptPatterns.find((p) => p.id === selectedPatternId) || promptPatterns[0];

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const explorerSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "EduBroTech AI Architecture Sandbox",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Web Browser",
    description:
      "Interactive enterprise AI architecture visualizer and prompt engineering sandbox.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(explorerSchema) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12">
        {/* Header */}
        <header className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="terracotta" className="px-3.5 py-1">
            FLAGSHIP AI SANDBOX
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-brand-cream-light tracking-tight">
            AI Architecture &amp; Prompt Sandbox
          </h1>
          <p className="text-base sm:text-lg text-brand-slate-300 leading-relaxed">
            Explore interactive enterprise LLM system designs, inspect real latency budgets, test multi-agent reasoning loops, and simulate production RAG pipelines.
          </p>

          {/* Tab Switcher */}
          <div className="pt-4 flex justify-center">
            <div
              role="tablist"
              aria-label="Sandbox modes"
              className="inline-flex p-1 bg-brand-slate-850 border border-brand-slate-700 rounded-2xl"
            >
              <button
                role="tab"
                aria-selected={activeTab === "arch"}
                onClick={() => setActiveTab("arch")}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-medium transition-all ${
                  activeTab === "arch"
                    ? "bg-brand-terracotta text-brand-cream-light font-semibold shadow-terracotta-glow"
                    : "text-brand-slate-400 hover:text-brand-cream"
                }`}
              >
                <Layers className="w-4 h-4 text-brand-cream" />
                LLM Architecture Visualizer
              </button>
              <button
                role="tab"
                aria-selected={activeTab === "patterns"}
                onClick={() => setActiveTab("patterns")}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-medium transition-all ${
                  activeTab === "patterns"
                    ? "bg-brand-amber text-brand-slate-950 font-bold shadow-sm"
                    : "text-brand-slate-400 hover:text-brand-cream"
                }`}
              >
                <Cpu className="w-4 h-4" />
                Prompt Pattern Sandbox
              </button>
            </div>
          </div>
        </header>

        {/* Tab 1: Architecture Visualizer */}
        {activeTab === "arch" && (
          <section aria-label="Architecture Visualizer" className="space-y-8 animate-in fade-in duration-300">
            {/* Step flow timeline */}
            <div className="p-4 rounded-2xl bg-brand-slate-850/80 border border-brand-slate-700 backdrop-blur-md shadow-glass">
              <p className="text-xs font-mono text-brand-slate-400 uppercase tracking-wider mb-3 px-2">
                Select Pipeline Stage to Inspect:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {architectureNodes.map((node, index) => {
                  const isSelected = node.id === selectedNodeId;
                  return (
                    <button
                      key={node.id}
                      onClick={() => setSelectedNodeId(node.id)}
                      className={`p-3.5 rounded-xl border text-left transition-all relative flex flex-col justify-between ${
                        isSelected
                          ? "border-brand-terracotta bg-brand-terracotta/15 shadow-terracotta-glow scale-[1.02]"
                          : "border-brand-slate-750 bg-brand-slate-900 hover:border-brand-slate-600 hover:bg-brand-slate-850"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-[10px] font-mono text-brand-slate-400">
                            STAGE 0{index + 1}
                          </span>
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-brand-slate-950 text-brand-cream">
                            {node.latency}
                          </span>
                        </div>
                        <h2 className="text-xs font-heading font-bold text-brand-cream-light line-clamp-1">
                          {node.title.replace(/^\d+\.\s*/, "")}
                        </h2>
                      </div>

                      <div className="mt-3 flex items-center justify-between text-[11px] font-mono text-brand-amber">
                        <span>{node.tech.split(" ")[0]}</span>
                        <ArrowRight className={`w-3 h-3 ${isSelected ? "text-brand-terracotta" : "text-brand-slate-500"}`} />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Node Inspector Detail Panel */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: Deep-dive explanation & metrics */}
              <article className="lg:col-span-7 space-y-6 rounded-2xl border border-brand-slate-700 bg-brand-slate-850/90 backdrop-blur-md p-6 sm:p-8 shadow-glass">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-slate-750 pb-4">
                  <div>
                    <span className="text-xs font-mono text-brand-amber uppercase tracking-wider font-semibold">
                      {activeNode.category}
                    </span>
                    <h2 className="text-2xl font-heading font-bold text-brand-cream-light mt-1">
                      {activeNode.title}
                    </h2>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-mono bg-brand-terracotta/15 text-brand-terracotta border border-brand-terracotta/30">
                      P95: {activeNode.latency}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-mono bg-brand-cream/15 text-brand-cream border border-brand-cream/30">
                      Est. {activeNode.cost}
                    </span>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-brand-slate-300 leading-relaxed">
                  {activeNode.description}
                </p>

                {/* Benchmarks / Metrics */}
                <div className="space-y-3">
                  <h3 className="text-xs font-mono uppercase text-brand-cream-light tracking-wider font-semibold">
                    Engineering Benchmarks &amp; Guarantees:
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {activeNode.metrics.map((m, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-brand-slate-900 border border-brand-slate-750 text-xs font-mono text-brand-cream-light flex items-center gap-2"
                      >
                        <Activity className="w-3.5 h-3.5 text-brand-terracotta shrink-0" />
                        <span>{m}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Architectural Trade-offs */}
                <div className="space-y-2 pt-2">
                  <h3 className="text-xs font-mono uppercase text-brand-cream-light tracking-wider font-semibold">
                    Production Trade-Offs &amp; Gotchas:
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-brand-slate-300 list-none p-0 m-0">
                    {activeNode.tradeOffs.map((tradeOff, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-brand-terracotta font-mono">•</span>
                        <span>{tradeOff}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>

              {/* Right: Code Sample implementation */}
              <aside className="lg:col-span-5 rounded-2xl border border-brand-slate-700 bg-brand-slate-900 p-5 shadow-glass space-y-4">
                <div className="flex items-center justify-between border-b border-brand-slate-750 pb-3">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-brand-terracotta" />
                    <span className="font-mono text-xs text-brand-cream-light font-medium">
                      implementation_snippet.py
                    </span>
                  </div>
                  <button
                    onClick={() => copyCode(activeNode.codeSample)}
                    className="flex items-center gap-1 text-xs font-mono text-brand-slate-300 hover:text-brand-cream px-2 py-1 rounded bg-brand-slate-850 border border-brand-slate-700 transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3 h-3 text-brand-terracotta" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        Copy Code
                      </>
                    )}
                  </button>
                </div>

                <pre className="p-4 rounded-xl bg-brand-slate-950/95 border border-brand-slate-800 text-xs font-mono text-brand-cream-light overflow-x-auto leading-relaxed">
                  <code>{activeNode.codeSample}</code>
                </pre>

                <div className="p-3 rounded-xl bg-brand-slate-850 border border-brand-slate-750 text-xs font-mono text-brand-slate-400 flex items-center justify-between">
                  <span>Production Stack:</span>
                  <span className="text-brand-amber font-semibold">{activeNode.tech}</span>
                </div>
              </aside>
            </div>
          </section>
        )}

        {/* Tab 2: Prompt Pattern Sandbox */}
        {activeTab === "patterns" && (
          <section aria-label="Prompt Pattern Sandbox" className="space-y-8 animate-in fade-in duration-300">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {promptPatterns.map((pat) => (
                <button
                  key={pat.id}
                  onClick={() => setSelectedPatternId(pat.id)}
                  className={`p-4 rounded-xl border text-left transition-all ${
                    pat.id === selectedPatternId
                      ? "border-brand-terracotta bg-brand-terracotta/15 shadow-terracotta-glow"
                      : "border-brand-slate-700 bg-brand-slate-850 hover:border-brand-slate-600"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-sm font-heading font-bold text-brand-cream-light">
                      {pat.name}
                    </h2>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-brand-slate-900 text-brand-amber border border-brand-slate-700">
                      {pat.tokens} tok
                    </span>
                  </div>
                  <p className="text-xs text-brand-slate-300 line-clamp-2">
                    {pat.description}
                  </p>
                </button>
              ))}
            </div>

            {/* Sandbox Interactive Area */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Input Prompt */}
              <article className="lg:col-span-6 space-y-3 rounded-2xl border border-brand-slate-700 bg-brand-slate-850 p-6 shadow-glass">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-mono uppercase text-brand-cream-light tracking-wider font-semibold flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-brand-terracotta" />
                    Engineered Prompt Template:
                  </h3>
                  <span className="text-xs font-mono text-brand-slate-400">
                    Tokens: ~{activePattern.tokens}
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-brand-slate-900 border border-brand-slate-750 font-mono text-xs text-brand-cream-light/90 whitespace-pre-wrap leading-relaxed max-h-[360px] overflow-y-auto">
                  {activePattern.prompt}
                </div>
              </article>

              {/* Simulated Generation Output */}
              <article className="lg:col-span-6 space-y-3 rounded-2xl border border-brand-amber/40 bg-brand-slate-850 p-6 shadow-glass">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-mono uppercase text-brand-amber tracking-wider font-semibold flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    Simulated Model Reasoning Stream:
                  </h3>
                  <span className="text-xs font-mono text-brand-cream">
                    Latency: {activePattern.latency}
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-brand-slate-900 border border-brand-amber/30 font-mono text-xs text-brand-cream whitespace-pre-wrap leading-relaxed max-h-[360px] overflow-y-auto">
                  {activePattern.simulatedOutput}
                </div>
              </article>
            </div>
          </section>
        )}
      </div>
    </>
  );
}
