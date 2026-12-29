import type { PortfolioData } from "./types";

/**
 * Single typed content source for the portfolio.
 *
 * IMPORTANT (Content Integrity Policy):
 * - Verified identity fields come from the existing repository (GitHub, LinkedIn,
 *   email, and BIT Raipur education). Street address and phone are intentionally omitted.
 * - Case studies and backend experience entries are explicitly flagged with
 *   `isPlaceholder: true` so the interactive architecture, drawer, and SVG schematics
 *   can be reviewed without inventing fake achievements, companies, or metrics.
 *   Replace those entries in Milestone 5 with your verified resume & projects.
 */
export const PORTFOLIO_DATA: PortfolioData = {
  profile: {
    name: "Harsh Dubey",
    role: "Backend & Systems Engineer",
    headline: "Designing reliable backend systems, data pipelines, and AI workflows.",
    subheadline:
      "Software engineer focused on Java, Spring Boot, distributed systems, relational & in-memory stores, event-driven messaging, and practical agentic applications.",
    focusLine: [
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "Oracle",
      "Redis",
      "Kafka",
      "System Design",
      "AI Agents",
    ],
    bio: "I build backend services where clarity of contracts, data integrity, and failure handling matter as much as throughput. This portfolio is structured as an engineering spec sheet—highlighting problem constraints, architecture schematics, and trade-offs instead of screenshot galleries.",
    location: "India",
    email: "harshdubey1011@gmail.com",
    resumeUrl: "",
    resumeDownloadName: "Harsh-Dubey-Resume.pdf",
    availabilityNote: "Open to backend & distributed systems roles",
    socials: [
      {
        id: "github",
        label: "GitHub",
        href: "https://github.com/HarshDubey1011",
        handle: "@HarshDubey1011",
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/harsh-dubey-4a671227b/",
        handle: "harsh-dubey-4a671227b",
      },
      {
        id: "email",
        label: "Email",
        href: "mailto:harshdubey1011@gmail.com",
        handle: "harshdubey1011@gmail.com",
      },
    ],
  },

  caseStudies: [
    {
      slug: "case-study-slot-01",
      index: "01",
      title: "Backend Service Case Study (Slot 01)",
      domain: "Distributed Backend · Placeholder",
      summary:
        "Replace this slot in Milestone 5 with your flagship Java / Spring Boot / Kafka or microservice project.",
      role: "To be specified",
      status: "Awaiting verified content",
      stack: ["Java", "Spring Boot", "Kafka", "PostgreSQL", "Redis"],
      isPlaceholder: true,
      problem:
        "Placeholder template demonstrating how a backend engineering problem statement will be framed—covering workload shape, latency/consistency requirements, and core constraints.",
      constraints: [
        "State real consistency or idempotency requirements here",
        "State real storage, throughput, or reliability constraints (no invented figures)",
        "State operational boundary or deployment context",
      ],
      nodes: [
        {
          id: "client",
          label: "API Client",
          sublabel: "REST / JSON",
          kind: "client",
          x: 10,
          y: 50,
          responsibility: "Issues requests with idempotency keys and handles retry backoff.",
          protocol: "HTTPS / REST",
          failureMode: "Client retries on timeout → server deduplicates by key.",
        },
        {
          id: "service",
          label: "Core Service",
          sublabel: "Spring Boot",
          kind: "service",
          x: 38,
          y: 50,
          responsibility: "Owns business rules, validation, and transactional state transitions.",
          protocol: "HTTP / JDBC",
          failureMode: "Graceful degradation with bounded timeouts and circuit breaking.",
        },
        {
          id: "db",
          label: "Primary DB",
          sublabel: "PostgreSQL",
          kind: "database",
          x: 68,
          y: 26,
          responsibility: "Source of truth for domain records and transactional outbox rows.",
          protocol: "SQL / Pool",
          failureMode: "Pool exhaustion prevented via query indexing and strict limits.",
        },
        {
          id: "cache",
          label: "Cache",
          sublabel: "Redis",
          kind: "cache",
          x: 68,
          y: 74,
          responsibility: "Read-through caching or rate-limit state with explicit TTL.",
          protocol: "RESP",
          failureMode: "Cache miss/outage falls back to DB with jittered TTL to avoid stampede.",
        },
        {
          id: "broker",
          label: "Event Bus",
          sublabel: "Kafka",
          kind: "queue",
          x: 90,
          y: 50,
          responsibility: "Decouples downstream async consumers via partitioned topics.",
          protocol: "Kafka Protocol",
          failureMode: "At-least-once delivery handled by idempotent consumers + DLQ.",
        },
      ],
      edges: [
        { from: "client", to: "service", label: "sync", kind: "sync" },
        { from: "service", to: "db", label: "tx write", kind: "data" },
        { from: "service", to: "cache", label: "read/ttl", kind: "data" },
        { from: "db", to: "broker", label: "outbox", kind: "async" },
      ],
      tradeOffs: [
        {
          decision: "Example: Event Publishing",
          chosen: "Transactional Outbox",
          alternative: "Dual-write to DB + Kafka",
          rationale: "Avoids lost events when DB commits succeed but broker publish fails.",
        },
        {
          decision: "Example: Read Path",
          chosen: "Cache-aside + short TTL",
          alternative: "Write-through cache",
          rationale: "Keeps write latency predictable and tolerates temporary cache unavailability.",
        },
      ],
      reliabilityNotes: [
        "Replace with real retry, timeout, idempotency, and observability details from the actual system.",
        "Document one concrete failure scenario you tested or encountered and how recovery works.",
      ],
      links: [],
    },
    {
      slug: "case-study-slot-02",
      index: "02",
      title: "AI Agent / Tooling Case Study (Slot 02)",
      domain: "AI Applications · Placeholder",
      summary:
        "Replace this slot in Milestone 5 with a real AI-powered application, RAG pipeline, or agentic workflow.",
      role: "To be specified",
      status: "Awaiting verified content",
      stack: ["AI Agents", "REST APIs", "PostgreSQL", "Redis"],
      isPlaceholder: true,
      problem:
        "Placeholder template showing how an AI-powered backend system will be presented—focusing on deterministic orchestration, tool boundaries, evaluation, and failure recovery.",
      constraints: [
        "Define real user task, latency budget, and acceptable failure modes",
        "Outline guardrails around tool permissions, rate limits, and validation",
        "Link directly to source code or runnable demo when available",
      ],
      nodes: [
        {
          id: "ui",
          label: "Caller",
          sublabel: "Web / CLI",
          kind: "client",
          x: 12,
          y: 50,
          responsibility: "Submits user intent and displays streamed or structured results.",
          protocol: "HTTPS / SSE",
          failureMode: "Handles partial streams and explicit retry actions.",
        },
        {
          id: "orchestrator",
          label: "Agent API",
          sublabel: "Orchestrator",
          kind: "ai",
          x: 42,
          y: 50,
          responsibility: "Enforces step budgets, schema validation, and tool dispatch rules.",
          protocol: "HTTP / JSON",
          failureMode: "Stops runaway loops via max-step guard and timeout caps.",
        },
        {
          id: "store",
          label: "State Store",
          sublabel: "PostgreSQL",
          kind: "database",
          x: 78,
          y: 28,
          responsibility: "Persists run logs, citations, and structured output records.",
          protocol: "SQL",
          failureMode: "Audit trail lets operators replay or inspect failed tool calls.",
        },
        {
          id: "tools",
          label: "Tool Boundary",
          sublabel: "Sandboxed APIs",
          kind: "gateway",
          x: 78,
          y: 72,
          responsibility: "Executes allowlisted actions with validated input schemas.",
          protocol: "HTTPS / RPC",
          failureMode: "Rejects malformed tool args before side effects execute.",
        },
      ],
      edges: [
        { from: "ui", to: "orchestrator", label: "request", kind: "sync" },
        { from: "orchestrator", to: "store", label: "persist", kind: "data" },
        { from: "orchestrator", to: "tools", label: "invoke", kind: "sync" },
      ],
      tradeOffs: [
        {
          decision: "Example: Output Reliability",
          chosen: "Schema-validated tool calls",
          alternative: "Unstructured free-text parsing",
          rationale: "Fails fast on invalid payloads instead of propagating corrupt state.",
        },
      ],
      reliabilityNotes: [
        "Replace with real evaluation approach, prompt/schema versioning, and error handling details.",
      ],
      links: [],
    },
    {
      slug: "case-study-slot-03",
      index: "03",
      title: "Data / Open-Source Case Study (Slot 03)",
      domain: "Databases & OSS · Placeholder",
      summary:
        "Replace this slot in Milestone 5 with a database modeling deep dive, performance fix, or notable open-source contribution.",
      role: "To be specified",
      status: "Awaiting verified content",
      stack: ["Oracle", "PostgreSQL", "System Design", "Open Source"],
      isPlaceholder: true,
      problem:
        "Placeholder template for a third case study highlighting storage modeling, query optimization, or upstream open-source engineering work.",
      constraints: [
        "Include real PR links, schema rationale, or benchmark methodology",
        "Keep every claim verifiable against public commits or documented work",
      ],
      nodes: [
        {
          id: "writer",
          label: "Write Path",
          sublabel: "Batch / API",
          kind: "service",
          x: 16,
          y: 50,
          responsibility: "Normalizes writes and enforces relational constraints.",
          protocol: "JDBC / SQL",
          failureMode: "Deadlocks retried safely with deterministic lock ordering.",
        },
        {
          id: "primary",
          label: "RDBMS",
          sublabel: "PostgreSQL / Oracle",
          kind: "database",
          x: 52,
          y: 50,
          responsibility: "Handles ACID transactions, indexing strategy, and query execution.",
          protocol: "SQL",
          failureMode: "Execution plans checked via EXPLAIN before schema rollout.",
        },
        {
          id: "reader",
          label: "Read Consumers",
          sublabel: "Reports / APIs",
          kind: "client",
          x: 86,
          y: 50,
          responsibility: "Reads indexed projections without blocking write transactions.",
          protocol: "REST / SQL",
          failureMode: "Query timeouts prevent runaway scans from starving connections.",
        },
      ],
      edges: [
        { from: "writer", to: "primary", label: "ACID tx", kind: "data" },
        { from: "primary", to: "reader", label: "indexed read", kind: "sync" },
      ],
      tradeOffs: [
        {
          decision: "Example: Schema Change",
          chosen: "Expand-and-contract migration",
          alternative: "In-place blocking ALTER",
          rationale: "Allows rolling deploys without breaking older application instances.",
        },
      ],
      reliabilityNotes: [
        "Replace with real indexing, locking, migration, or PR review notes.",
      ],
      links: [],
    },
  ],

  experience: [
    {
      id: "role-placeholder",
      organization: "Current / Recent Engineering Role (Pending Verification)",
      role: "Backend Software Engineer",
      period: "Update in Milestone 5",
      summary:
        "Experience details will be populated directly from your updated resume before release. No roles, employers, or metrics have been fabricated.",
      highlights: [
        "Will list verified backend services, APIs, databases, and ownership scope.",
      ],
      isPlaceholder: true,
    },
  ],

  education: [
    {
      id: "bit-raipur",
      institution: "Bhilai Institute of Technology Raipur",
      degree: "B.Tech in Computer Science and Engineering",
      period: "2020 – 2024",
      details:
        "Coursework covering data structures, database management systems (DBMS), compiler design, and computer networks.",
    },
  ],

  skillGroups: [
    {
      id: "languages-runtime",
      category: "Languages & Runtime",
      description: "Core backend programming ecosystem",
      items: ["Java", "SQL", "TypeScript"],
    },
    {
      id: "backend-distributed",
      category: "Backend & Distributed Systems",
      description: "Service design, contracts & async flows",
      items: ["Spring Boot", "REST APIs", "Microservices", "Kafka", "System Design"],
    },
    {
      id: "data-caching",
      category: "Data & Caching",
      description: "Relational storage & low-latency reads",
      items: ["PostgreSQL", "Oracle", "Redis", "Data Modeling"],
    },
    {
      id: "ai-open-source",
      category: "AI & Open Source",
      description: "Applied LLM workflows & collaboration",
      items: ["AI-Powered Applications", "AI Agents", "Git & Open Source"],
    },
  ],

  // Intentionally empty until verified OSS PRs, ADRs, or technical write-ups are supplied.
  notes: [],
};
