export type Experience = {
  id: string
  role: string
  org: string
  timeframe: string
  highlights: string[]
}

export const experiences: Experience[] = [

{
    id: "swif-swe",
    role: "Software Engineering Intern",
    org: "Swif.ai (YC S20)",
    timeframe: "Sept 2026 – Present",
    highlights:[
  "Own GRC, CLI, MCP, and agentic security surfaces as an intern, scope that previously took two people",
  "Migrated log indexing from S3 reads to ClickHouse, cutting query latency from 60+ seconds to ~63ms",
  "Built Claude/Anthropic Compliance API integration into the agentic security service (Go, gRPC) with token caching, periodic activity fetching, and 429 backoff",
  "Diagnosed and resolved a production OOMKill on a Kubernetes-hosted service with infrastructure engineering",
  "Shipped a UI consistency pass across the GRC compliance dashboard (React, Next.js, TypeScript, Shadcn) end to end to production",
  "Trusted with production fixes after a security incident, shipping in weekly sprints with founding and infrastructure engineers"
  ]
  },
  {
    id: "angeltrade-founding",
    role: "Founding Engineer",
    org: "AngelTrade",
    timeframe: "Aug 2026 – Present",
    highlights: [
      "Technical lead for AngelTrade, a real-time risk enforcement layer that stops futures traders from breaking their own rules and blowing up their accounts",
      "Architected the full monorepo: WXT Chrome extension, Next.js web app, shared TypeScript packages, and Supabase backend with migrations",
      "Built per-account rule sets and supervision: each trading account is monitored against its own rules, synced live from the web app to the extension",
      "Shipped extension releases up to 1.12.0, including platform account discovery, trading-period locks, and race-safe config saves",
      "Built the trade Journal with complete trade records, disconnect recovery, and PostHog product analytics",
      "Own architecture decisions, code review, release migrations, and production data backfills; direct a small engineering team and set the technical roadmap",
    ],
  },
  {
    id: "growme-lead-dev",
    role: "Lead Developer",
    org: "GrowME AI",
    timeframe: "May 2026 – Sept 2026",
    highlights: [
      "Leading end-to-end design and development of the GrowME MVP web application across five core modules",
      "Building the Student Onboarding & DNA Profiling module including multi-step questionnaire, profile dashboard, and completeness engine",
      "Developing the AI Recommendation Engine with student vectorisation, university corpus integration, cosine similarity matching, XGBoost admit probability scoring, and LLM-powered action plan generation",
      "Building the Counselor Dashboard with student roster, annotation tools, and progress monitoring",
      "Implementing authentication and user management with role-based access control",
      "Setting up cloud infrastructure on AWS (ECS, RDS PostgreSQL, S3) with CI/CD via GitHub Actions",
    ],
  },
  {
    id: "treehouse-rnd",
    role: "Research & Development Intern",
    org: "Tree House Ventures",
    timeframe: "Oct 2025 – Jan 2026",
    highlights: [
      "Built an AI-powered price intelligence platform using Python, FastAPI, and web automation, designed for scalable data ingestion",
      "Enabled near real-time market and competitor price tracking, supporting faster, data-driven pricing decisions",
      "Engineered backend workflows for scraping, normalization, and analysis across multiple e-commerce sources",
      "Collaborated with U.S.-based clients including Artha Wallet and Ory to tailor solutions to real-world business use cases",
    ],
  },
  {
    id: "growme-expansion",
    role: "Market Expansion & Admissions Research Associate",
    org: "GrowME.ai",
    timeframe: "April 2025 - Sept 2025",
    highlights: [
      "Supported Growme’s expansion from the US into the Canadian higher education market",
      "Researched and documented Canadian university admissions systems, including OUAC, program structures, and timelines",
      "Advised on key differences between US and Canadian application processes to localize student guidance",
      "Collaborated with a small team to translate admissions insights into actionable onboarding and advisory content"
    ]
  },
  {
    id: "oyss-director-tech",
    role: "Director of Technology",
    org: "Ontario Youth Sustainability Solutions (OYSS)",
    timeframe: "Mar 2024 – Sept 2025",
    highlights: [
      "Led development of the official OYSS website using React, TypeScript, and Tailwind CSS",
      "Built event pages, blogs, and a podcast hub with dynamic content",
      "Coordinated with cross-functional youth leadership teams",
    ],
  },
]