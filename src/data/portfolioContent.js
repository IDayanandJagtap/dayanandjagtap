export const navLinks = [
    { link: "#home", name: "Home" },
    { link: "#experience", name: "Experience" },
    { link: "#case-studies", name: "Case studies" },
    { link: "#thinking", name: "Thinking" },
    { link: "#execution", name: "Execution" },
    { link: "#contact", name: "Contact" },
];

export const experience = [
    {
        company: "Viridium",
        location: "Pune, India",
        start: "2024-05",
        period: "May 2024 – Present",
        summary:
            "One of the early engineers on an AI product that analyses product compliance data. From the start I took work directly from the CTO (the document scraper, performance, Entra ID sign-in, the evaluation pipeline) and grew into owning the backend.",
        roles: [
            {
                title: "Software Engineer",
                period: "Nov 2024 – Present",
                bullets: [
                    "Designed and built a two-stage LLM analysis pipeline: one agent infers an item's likely composition, a second screens it against batches of regulatory lists in parallel. Results are cached by content hash, so each item's LLM cost is paid once and re-runs skip unchanged data.",
                    "Scoped where an LLM belongs in rule evaluation: the model handles only fuzzy, free-text conditions, while arithmetic, validity and roll-ups stay deterministic code and verdicts get human confirmation.",
                    "Own the evaluation engine that rolls results up a multi-level product hierarchy. Diagnosed v1 (a redelivery loop burning ~75% of worker time, 1 in 332 workflow runs completing) and designed v2: invalidation inside the writer's transaction, a lock-free dispatcher, race-free parent promotion gated by a concurrency test in CI, and a flag-gated rollout with a v1-vs-v2 diff harness.",
                    "Designed tenant routing and data isolation: per-customer databases, storage and key vaults behind shared services, with level-wise hierarchical configuration. Built Microsoft Entra ID authentication alongside the existing identity server, so both resolve to one customer-scoped, role-checked request context.",
                    "Led the migration of a live Flask service to a single fully async FastAPI service using the strangler-fig pattern, plus query and data-shape tuning: p95 latency 1 min 45 s → 8 s, p99 2 min 30 s → 41 s, largest hierarchy load ~2 min → under 6 s.",
                    "Ran the platform's Azure infrastructure on my own until a dedicated team took over: passwordless service-to-service auth with managed identities and short-lived tokens, private endpoints and network-level fixes, and CI/CD on self-hosted runners with no public network access. Worked with a customer's team to stand the platform up inside their own Azure.",
                    "Owned the security program ahead of penetration testing across the Python API, Java app and UI: runtime security testing and code scanning, SQL injection and CSRF fixes, security headers and CSP, path-traversal and file-source validation, hardened sessions, and a Java 11 → 17 upgrade. Later closed 76 of 78 dependency alerts.",
                    "Led a team of three engineers through a customer delivery: planned monthly workstreams and the interfaces between them, reviewed the team's designs and pull requests (about 700 reviews overall), and own the platform scaling roadmap (~5k → 100k+ products).",
                ],
                stack: [
                    "Python",
                    "async FastAPI",
                    "PostgreSQL + Alembic",
                    "Azure (AKS, Service Bus, Private Link)",
                    "CI/CD + code scanning",
                    "Redis",
                    "LangGraph",
                    "pytest",
                ],
            },
            {
                title: "Software Engineering Intern",
                period: "May 2024 – Oct 2024",
                bullets: [
                    "Designed a document-collection scraper and built it with three other interns; later extended it to more document types with verification, skip and retry logic, and made it a background async process so users never wait on screen.",
                    "Built the UI for an async-first document analysis system and helped design its backend triggers.",
                    "Supported experienced engineers on UI and backend tasks, then started owning features independently.",
                ],
                note: "Offered a full-time role after ~5 months, ahead of schedule, on performance.",
            },
        ],
        caseStudies: [
            "idempotent-ai-batch-pipeline",
            "incremental-workflow-orchestration",
            "multi-tenant-auth-spine",
            "tenant-aware-config-routing",
            "sync-to-async-migration",
            "passwordless-service-identity",
            "security-program-three-stacks",
            "confidence-rating-rollup",
        ],
    },
];

export const education = [
    {
        degree: "MSc Computer Science",
        school: "MES AGC, Pune",
        period: "2024 – 2026",
    },
    {
        degree: "BSc Computer Science",
        school: "MES AGC, Pune",
        period: "2021 – 2024",
    },
];

export const heroHeadline = "Building systems that scale, fail gracefully, and stay understandable.";

export const heroMetrics = [
    {
        value: "−92% p95",
        label: "API latency after leading a live sync → async migration.",
    },
    {
        value: "2 min → 6 s",
        label: "Largest hierarchy load after query and data-shape tuning.",
    },
    {
        value: "1 LLM call",
        label: "Per item, ever. Cached by content hash; re-runs skip unchanged data.",
    },
];

export const luminaSteps = [
    "Understand the problem",
    "Analyze the system",
    "Design the tradeoff",
    "Execute with precision",
    "Test until the shape is clear",
];

export const thinkingSignals = [
    "Distributed systems",
    "Cloud architecture",
    "Platform engineering",
    "Database design",
    "Product direction",
    "System design",
    "Engineering culture",
];

export const howIThinkStatements = [
    "I slow down at the start so I can move fast later — I'd rather get the order of things right than rush in and untangle it afterwards.",
    "I say the tradeoffs out loud, even the awkward ones, so nothing turns into a nasty surprise three months down the line.",
    "I'll happily ship something small and solid over something big and shaky. I sleep better that way.",
];

export const systemFlow = [
    "Customer intent",
    "Interface behavior",
    "Backend contracts",
    "Infrastructure boundaries",
    "Data and tradeoffs",
];

export const operatingPrinciples = [
    {
        title: "Clarity before speed",
        description:
            "I'd rather spend an extra hour making something obvious than ship clever code that no one — including future me — can follow.",
    },
    {
        title: "Failure paths first",
        description:
            "I catch myself asking “what happens when this breaks?” before “does this work?”. Thinking about how things fail early has saved me more times than I can count.",
    },
    {
        title: "Systems, not features",
        description:
            "I can't help zooming out to the whole picture — the interface, the data, the edges between services. The interesting bugs almost always live in the seams.",
    },
];

export const executionPrinciples = [
    "Sequence before speed: define constraints, then implementation order.",
    "Design for rollback and observability from day one.",
    "Communicate tradeoffs early to avoid hidden system debt.",
];

export const executionAreas = [
    "Auth architecture",
    "Async pipelines",
    "Cloud networking",
    "Database evolution",
    "Security automation",
];

export const executionRoadmap = [
    "Software Engineer",
    "Systems Engineer",
    "Tech Lead",
    "CTO trajectory",
];

export const ctoTrajectory = [
    {
        stage: "Curious Mind",
        description:
            "Learning, exploring, and building raw engineering instincts. Understanding how things work, not just how to use them.",
        highlights: [],
        years: "Before 2024",
        current: false,
    },
    {
        stage: "Builder of Features",
        description:
            "Turning ideas into working systems. Owning end-to-end development from UI to backend.",
        highlights: [],
        years: "2024 – 2025",
        current: false,
    },
    {
        stage: "Systems Thinker",
        description:
            "Designing systems end to end and guiding a small team through delivery.",
        highlights: ["Scale", "Failure", "Clarity"],
        years: "2025 – Present",
        current: true,
    },
    {
        stage: "System Leader",
        description: "Not just solving problems, but defining direction.",
        highlights: ["Multiple systems", "Multiple engineers", "Long-term architecture"],
        years: "Next",
        current: false,
    },
    {
        stage: "CTO Mindset",
        description: "Thinking in terms of leverage, impact, and long-term value.",
        highlights: ["Product direction", "System design", "Engineering culture"],
        years: "Future",
        current: false,
    },
];

export const footerSignal = "To become great — that's what we strive for, isn't it?";