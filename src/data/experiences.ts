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
  "Shipping a UI consistency pass across the GRC compliance dashboard (React, Next.js, TypeScript, Shadcn), taken end-to-end to production",
  "Migrating log indexing from S3 reads to ClickHouse, cutting query latency from 60+ seconds to ~63ms",
  "Building a Claude/Anthropic Compliance API integration into the agentic security service (Go, gRPC), including token caching, periodic activity fetching, and 429 rate-limit backoff handling",
  "Diagnosing and resolving a production OOMKill issue on a Kubernetes-hosted service in collaboration with infrastructure engineering",
  "Participating in code review and QA cycles via GitLab merge requests to maintain code quality and standards",
  "Collaborating cross-functionally with founding and infrastructure engineers to scope, implement, and ship features within weekly sprint cycles",
  "Contributing to technical documentation and presentation materials ahead of UI/UX design phases"
  ]
  },
  {
    id: "angeltrade-founding",
    role: "Founding Engineer",
    org: "AngelTrade",
    timeframe: "Aug 2026 – Present",
    highlights: [
      "Building a Chrome extension that enforces futures traders' own risk rules in real time across trading platforms",
      "Leading the technical build end to end: extension, backend, rule engine, and platform integrations",
      "Shipping weekly with a small team, owning architecture and production reliability",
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