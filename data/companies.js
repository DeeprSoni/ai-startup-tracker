// AI Startup Intelligence & Investment Memo Pipeline — company data
// Source of truth: WorkNode (rec:01M1H63S3P8Z2TZ18P83T6W1HX and children).
// Update by appending dated entries to funding_history / disclosed_traction / qualitative_signal — never overwrite history.

window.COMPANIES = [
  {
    id: "harvey",
    name: "Harvey",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Legal",
    stage: "Growth (pre-IPO)",
    website: "https://harvey.ai",
    socials: { twitter: "https://x.com/harvey", linkedin: "https://linkedin.com/company/harvey-ai" },
    founding_team: "Winston Weinberg (co-founder/CEO); ex-lawyer background.",
    product_wedge: "Deep integration into legal workflow — contract analysis, compliance, due diligence, litigation support — serving 1,500+ customers incl. 50% of the Am Law 100 across 60+ countries.",
    funding_history: [
      { date: "2025-12", event: "Growth round", valuation: 8000, lead: "a16z" },
      { date: "2026-03", event: "$200M raised", valuation: 11000, lead: "GIC, Sequoia (co-led)" },
      { date: "2026-08", event: "In talks (not closed): ~$500M raise", valuation: 15500, lead: "unconfirmed" }
    ],
    disclosed_traction: [
      { date: "2025-08", metric: "ARR", value: "$100M" },
      { date: "2026-01", metric: "ARR", value: "$190M" },
      { date: "2026-06", metric: "ARR", value: "$300M" }
    ],
    qualitative_signal: [
      { date: "2026-08", note: "In talks for $500M round at $15.5B — 3rd valuation step-up in under a year." }
    ],
    thesis_fit: "High — regulated vertical, proprietary workflow data, autonomous execution not just copilot.",
    verdict: "watch",
    verdict_rationale: "Real, fast ARR growth (3x in under a year) proves product-market fit, but valuation is already very rich — better as a category bellwether to track than a ground-floor pick.",
    last_updated: "2026-09-02"
  },
  {
    id: "sierra",
    name: "Sierra",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Customer support / CX agents",
    stage: "Growth (pre-IPO)",
    website: "https://sierra.ai",
    socials: { twitter: null, linkedin: "https://linkedin.com/company/sierra" },
    founding_team: "Bret Taylor (ex-Salesforce co-CEO, OpenAI board chair) and Clay Bavor (ex-Google Labs lead) — co-founders.",
    product_wedge: "AI agents that take real action in customer experience (support, retail), not just chat — recently launched 'Ghostwriter,' an agent for building agents. 40%+ of Fortune 50 as customers.",
    funding_history: [
      { date: "2024-Q4", event: "$175M raised", valuation: 4500, lead: "unconfirmed" },
      { date: "2025-09", event: "$350M raised", valuation: null, lead: "unconfirmed" },
      { date: "2026-05", event: "$950M raised", valuation: 15800, lead: "Tiger Global, GV" }
    ],
    disclosed_traction: [
      { date: "2024-Q4", metric: "ARR milestone", value: "$100M ARR in 7 quarters — among fastest in enterprise software history" },
      { date: "2026-02", metric: "ARR", value: ">$150M" },
      { date: "2026-05", metric: "ARR", value: "~$200M (est.)" }
    ],
    qualitative_signal: [
      { date: "2026-05", note: "Launched Ghostwriter (agent-builds-agent) — signals platform ambitions beyond point CX tool." }
    ],
    thesis_fit: "High — owns full CX workflow end to end, autonomous action not assistive copilot, elite founding team.",
    verdict: "watch",
    verdict_rationale: "Fastest ARR ramp in the batch, but already a $15.8B company — track as a comp for earlier-stage CX-agent startups.",
    last_updated: "2026-09-02"
  },
  {
    id: "braintrust",
    name: "Braintrust",
    category: "agent-infrastructure",
    category_label: "Agent Infrastructure",
    subcategory: "Observability / evaluation",
    stage: "Series B",
    website: "https://braintrust.dev",
    socials: { twitter: "https://x.com/braintrust", linkedin: "https://linkedin.com/company/braintrust-data" },
    founding_team: "Not yet researched in depth — flag for next update.",
    product_wedge: "Eval-first observability: exhaustive tracing of every agent reasoning step, automated evaluation via built-in scorers + LLM-as-judge, built specifically for production quality monitoring.",
    funding_history: [
      { date: "2026-02-17", event: "$80M Series B", valuation: 800, lead: "ICONIQ", other_investors: "a16z, Greylock, Basecase Capital, Elad Gil" }
    ],
    disclosed_traction: [
      { date: "2026-02", metric: "named customers", value: "Notion, Stripe, Vercel, Dropbox, Replit, Coursera, Box, OpenAI, Cloudflare" }
    ],
    qualitative_signal: [
      { date: "2026", note: "Sub-category consolidating fast — 3 comps (Langfuse, Helicone, Galileo) acquired by ClickHouse/Mintlify/Cisco in 2026. Braintrust + Arize are the largest independent survivors." }
    ],
    thesis_fit: "High — solves a named production problem (eval/observability), strong logo list proving the problem is real.",
    verdict: "watch",
    verdict_rationale: "Earlier stage than Harvey/Sierra with real enterprise logos — more room to compound, but sub-category consolidation risk is real.",
    last_updated: "2026-09-02"
  },
  {
    id: "arize",
    name: "Arize AI",
    category: "agent-infrastructure",
    category_label: "Agent Infrastructure",
    subcategory: "Observability / evaluation",
    stage: "Series C",
    website: "https://arize.com",
    socials: { twitter: "https://x.com/arizeai", linkedin: "https://linkedin.com/company/arizeai" },
    founding_team: "Jason Lopatecki, founder; company founded 2020, Berkeley — predates the current agent wave.",
    product_wedge: "Longer-running ML observability company (since 2020) that expanded into agent-era evaluation — 'Ship Agents that Work' positioning.",
    funding_history: [
      { date: "2026", event: "$70M Series C", valuation: null, lead: "Adams Street Partners", other_investors: "M12 (Microsoft), Sinewave Ventures, OMERS Ventures, Datadog, PagerDuty, Industry Ventures, Archerman Capital" }
    ],
    disclosed_traction: [
      { date: "2026", metric: "total raised", value: "$131M across all rounds" }
    ],
    qualitative_signal: [
      { date: "2026", note: "Strategic investment FROM Datadog and PagerDuty — incumbents hedging rather than building competing product in-house." }
    ],
    thesis_fit: "High — longest operating history of the infra picks, strategic incumbent backing is a distinct positive signal.",
    verdict: "watch",
    verdict_rationale: "Oldest, most-funded independent player in agent observability with incumbent strategic backing.",
    last_updated: "2026-09-02"
  },
  {
    id: "taktile",
    name: "Taktile",
    category: "ai-native-fintech",
    category_label: "AI-native Fintech",
    subcategory: "Underwriting / decisioning infrastructure",
    stage: "Series C",
    website: "https://taktile.com",
    socials: { twitter: "https://x.com/taktile_org", linkedin: "https://linkedin.com/company/taktile1" },
    founding_team: "Maik Taro Wehmeyer and Maximilian Eber — both machine-learning engineers, co-founders. HQ New York, offices London and Berlin.",
    product_wedge: "Modular 'Agentic Decision Platform' combining AI agents, rules, context and human oversight for regulated financial decisions — approving customers, reimbursing claims, stopping fraud, underwriting business loans.",
    funding_history: [
      { date: "2026-06", event: "$110M Series C", valuation: null, lead: "Goldman Sachs Alternatives", other_investors: "Balderton Capital, Index Ventures, Tiger Global, Y Combinator, Dig Ventures" }
    ],
    disclosed_traction: [
      { date: "2026-06", metric: "total raised", value: "$184M" },
      { date: "2026-06", metric: "customers", value: "150+ banks and insurers" }
    ],
    qualitative_signal: [
      { date: "2025-2026", note: "Demand accelerating since 2025 as AI models became capable of automating high-stakes decisions previously reserved for human experts (company framing — verify independently over time)." }
    ],
    thesis_fit: "Very high — textbook fit: AI sits directly at the regulated decision point, not a chat layer bolted onto existing rails.",
    verdict: "watch",
    verdict_rationale: "Best thesis-fit of the batch on paper — closest to the exact wedge in theses.md. Deepest follow-up candidate for a first scored memo.",
    last_updated: "2026-09-02"
  },
  {
    id: "kestra",
    name: "Kestra",
    category: "agent-infrastructure",
    category_label: "Agent Infrastructure",
    subcategory: "Durable execution / orchestration",
    stage: "Series A",
    website: "https://kestra.io",
    socials: { twitter: "https://x.com/kestra_io", linkedin: "https://linkedin.com/company/kestra" },
    founding_team: "Emmanuel Darras (CEO) and Ludovic Dehon (CTO) — co-founders; founded 2021 in Paris, open-source-first.",
    product_wedge: "Open-source declarative orchestration control plane unifying data pipelines, AI/agentic workflows, and infrastructure automation on a distributed, event-driven execution engine — shipping native agentic orchestration in Kestra 2.0.",
    funding_history: [
      { date: "2026-03-31", event: "$25M Series A (€21M)", valuation: null, lead: "RTP Global", other_investors: "Alven, ISAI, Axeleo" }
    ],
    disclosed_traction: [
      { date: "2025", metric: "workflows executed", value: "2B+ workflows executed in 2025, up 20x YoY" },
      { date: "2026-03", metric: "enterprise revenue growth", value: "25x since seed round (~18 months prior)" },
      { date: "2026-03", metric: "named customers", value: "Apple, JPMorgan, Toyota, Crédit Agricole, BHP, Xiaomi, Bloomberg, SoftBank (company-disclosed)" }
    ],
    qualitative_signal: [
      { date: "2026-03", note: "Kestra 2.0 adds a new distributed execution engine plus native agentic orchestration — squarely the durable-execution sub-category theses.md flags as most likely to matter in 3 years." }
    ],
    thesis_fit: "High — durable execution/orchestration is the exact wedge theses.md names as the highest-funded, most durable agent-infra sub-category; open-source-core/paid-cloud distribution matches the stated winning motion pre-Series B.",
    verdict: "watch",
    verdict_rationale: "Real production usage (2B+ workflows, 25x enterprise revenue growth) at Series A — earlier and more accessible than category anchor Temporal ($5B valuation) with the same durable-execution wedge.",
    last_updated: "2026-09-02"
  },
  {
    id: "natural",
    name: "Natural",
    category: "ai-native-fintech",
    category_label: "AI-native Fintech",
    subcategory: "Agentic payments infrastructure",
    stage: "Series A",
    website: "https://www.natural.com",
    socials: { twitter: "https://x.com/naturalpay", linkedin: null },
    founding_team: "Kahlil Lalji (CEO), Eric Wang, and Walt Leung — co-founders; company launched August 2025.",
    product_wedge: "Full-stack payments infrastructure purpose-built for AI agents — agent wallets, FDIC-insured account vaults, card issuing, billing, and funds transfer behind one API with MCP access, explicitly positioned as a 'Stripe for AI agents.'",
    funding_history: [
      { date: "2025", event: "$9.8M Seed", valuation: null, lead: "unconfirmed" },
      { date: "2026-07-20", event: "$30M Series A", valuation: null, lead: "Forerunner Ventures (Kirsten Green)", other_investors: "Human Capital, Abstract, Bridge, Brex, Mercury, Privy, Vercel, Notion, Increase, Unit, Figure" }
    ],
    disclosed_traction: [
      { date: "2026-07", metric: "product surface", value: "13 products planned, 6 live (agent wallets, account vaults, payments to/from agents, funds transfers, marketplace tools) — no ARR or customer count disclosed" }
    ],
    qualitative_signal: [
      { date: "2026-07", note: "TechCrunch framed the raise as a direct challenge to Stripe in agentic payments; investor base stacked with fintech infra incumbents (Brex, Mercury, Unit) signals credibility with the rails it depends on." }
    ],
    thesis_fit: "High on paper — agentic payments is the specific sub-thread theses.md flags as newest and least crowded within AI-native fintech — but fit is thematic, not yet proven by disclosed usage.",
    verdict: "watch",
    verdict_rationale: "Textbook thematic fit and a strong investor syndicate, but zero disclosed revenue or usage metrics this early (company is ~1 year old) — a name to track into the next raise rather than a proven pick yet.",
    last_updated: "2026-09-02"
  },
  {
    id: "shepherd",
    name: "Shepherd",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Insurance (commercial construction / infrastructure)",
    stage: "Series B",
    website: "https://www.withshepherd.com",
    socials: { twitter: null, linkedin: "https://linkedin.com/company/withshepherd" },
    founding_team: "Founded 2021 as a tech-enabled managing general underwriter (MGU) for commercial construction casualty lines; individual founder names not yet independently confirmed — flag for follow-up.",
    product_wedge: "AI-native MGU for commercial construction/infrastructure casualty insurance (General Liability, Commercial Auto, Workers' Comp, Excess) — 24-hour submission-to-indication turnaround plus 'Shepherd Compliance,' AI-assisted vendor compliance review; roadmap targets 'supervised autonomy' where underwriters become portfolio orchestrators.",
    funding_history: [
      { date: "2023 (approx.)", event: "$13.5M Series A", valuation: null, lead: "unconfirmed" },
      { date: "2026-03-24", event: "$42M Series B", valuation: null, lead: "Intact Private Capital", other_investors: "Spark Capital, Costanoa Ventures" }
    ],
    disclosed_traction: [
      { date: "2026-03", metric: "revenue growth", value: "7x+ over trailing 24 months" },
      { date: "2026-03", metric: "scale", value: "$400B+ in project value insured across 1,500+ policies for 600+ customers" }
    ],
    qualitative_signal: [
      { date: "2026-03", note: "Explicitly underwriting the physical AI-infrastructure buildout (data centers, semiconductor facilities, energy assets) — a direct beneficiary of the AI capex cycle rather than just an AI-tooling vendor to it." }
    ],
    thesis_fit: "High — construction/infrastructure insurance is one of the 'open window' verticals theses.md flags for extra sourcing attention; owns the full underwriting workflow on proprietary construction-project data, not a copilot bolted onto legacy MGU software.",
    verdict: "watch",
    verdict_rationale: "Strong disclosed revenue growth (7x/24mo) and real scale ($400B insured) in an underhyped vertical theses.md specifically calls out — best-balanced pick of this week's batch between thesis fit and evidence.",
    last_updated: "2026-09-02"
  },
  {
    id: "build-inc",
    name: "Build",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Construction / real-estate development",
    stage: "Seed",
    website: "https://build.inc",
    socials: { twitter: null, linkedin: null },
    founding_team: "James Stirrat-Ellis (CEO, architect — ex-Changi Airport T5) and Ben McClusky (AI researcher) — co-founders; founded 2024, offices in New York and London.",
    product_wedge: "Multi-agent 'agentic real estate' platform automating early-stage infrastructure/real-estate development workflow — site sourcing, technical due diligence, power assessment, and initial structural design — drawing on 1,600+ data sources to evaluate planning, environmental, power, and political constraints in parallel; claims >95% reduction in due-diligence timelines.",
    funding_history: [
      { date: "2026-06-30", event: "$8.5M Seed (€7.4M)", valuation: null, lead: "Index Ventures", other_investors: "Pebblebed, Puzzle Ventures, Tiny.vc; angels incl. OpenAI CFO Sarah Friar, Blackstone CTO John Stecher" }
    ],
    disclosed_traction: [
      { date: "2026-06", metric: "deployments", value: "100+ projects across 15 countries for governments, Fortune 500 companies, and institutional real estate groups (company-disclosed; no ARR figure given)" }
    ],
    qualitative_signal: [
      { date: "2026-06", note: "Positioned directly against the AI-data-center/infrastructure buildout — automating the same site-selection/due-diligence bottleneck slowing data-center and energy-asset development." }
    ],
    thesis_fit: "Moderate-high — construction/infrastructure development is an explicit 'open window' vertical and the wedge (parallelized technical due diligence) is workflow-and-data-driven rather than a copilot bolt-on; but very early (single seed round, no disclosed revenue) and 'automate the whole development lifecycle' is a broad long-term claim relative to current product scope (due diligence only).",
    verdict: "revisit",
    verdict_rationale: "Right vertical and a real wedge, but seed-stage with no disclosed revenue, unconfirmed socials, and a founding story that's architect-turned-technologist rather than the domain-plus-AI-operator pattern theses.md flags as higher-fit — check back after a Series A with real usage data.",
    last_updated: "2026-09-02"
  },
  {
    id: "linqalpha",
    name: "LinqAlpha",
    category: "ai-native-fintech",
    category_label: "AI-native Fintech",
    subcategory: "Capital markets / investment research",
    stage: "Series A",
    website: "https://linqalpha.com",
    socials: { twitter: "https://x.com/LinqAlpha", linkedin: "https://linkedin.com/company/linqalpha" },
    founding_team: "Jacob Choi, Subeen Pang, Jin Kim, and Hojun Choi (Forbes 30 Under 30) — co-founders; team combines ex-Goldman Sachs analysts and MIT computer science PhDs. Founded 2022.",
    product_wedge: "Multi-agent AI platform ('Alpha Intelligence Layer') for institutional investment research — configurable agents for equities, macro, credit, and multi-asset research that extract and synthesize insight from unstructured filings/earnings-call data, tuned to each user's own investment framework.",
    funding_history: [
      { date: "2024", event: "~$6.6M Seed", valuation: null, lead: "unconfirmed" },
      { date: "2026-07-02", event: "$22M Series A", valuation: null, lead: "AVP", other_investors: "Atinum Investment, GFT Ventures; SBI, Samsung Securities, Mirae Asset, Shinhan, Hana" }
    ],
    disclosed_traction: [
      { date: "2026-07", metric: "customers", value: "70+ financial institutions incl. buy-side clients managing $5T+ in assets (Causeway Capital, Schonfeld Strategic Advisors named)" }
    ],
    qualitative_signal: [
      { date: "2026-07", note: "Investor syndicate leans heavily Asia (SBI, Samsung Securities, Mirae Asset, Shinhan, Hana) — expansion targets Singapore/Hong Kong next, a different growth path than the US-enterprise-led comps in this batch." }
    ],
    thesis_fit: "Low-moderate — real institutional traction (70+ FIs, $5T+ AUM among buy-side clients) but the product is assistive research/analysis, not execution at a regulated decision point (underwriting, risk, trade execution) that theses.md defines as the winning fintech wedge.",
    verdict: "revisit",
    verdict_rationale: "Good traction and pedigree, but doesn't cleanly fit either category as scored: assistive capital-markets analytics, not a regulated-decision-point product nor an autonomous-execution workflow owner — track it, but it's the weakest thesis match of this week's batch despite the strongest customer proof points.",
    last_updated: "2026-09-02"
  },
  {
    id: "zenity",
    name: "Zenity",
    category: "agent-infrastructure",
    category_label: "Agent Infrastructure",
    subcategory: "Security / governance (guardrails)",
    stage: "Series C",
    website: "https://zenity.io",
    socials: { twitter: "https://x.com/zenitysec", linkedin: "https://linkedin.com/company/zenitysec" },
    founding_team: "Ben Kliger (CEO) and Michael Bargury (CTO) — co-founders, both ex-Microsoft (Bargury was a senior architect in Microsoft's Cloud Security CTO office); founded 2020, Tel Aviv.",
    product_wedge: "Security/governance layer that inspects the intent behind an AI agent's action before it executes (not just prompt inspection or post-incident log analysis) — lets security teams approve, modify, or block agent actions dynamically across Copilot, ChatGPT Enterprise, Gemini, Claude, and Cursor.",
    funding_history: [
      { date: "2026-08-03", event: "$125M Series C", valuation: null, lead: "Norwest", other_investors: "SoftBank Vision Fund 2, Qumra Capital, Hitachi Ventures, LG Technology Ventures, Vertex Ventures, DTCP, Intel Capital" }
    ],
    disclosed_traction: [
      { date: "2026-08", metric: "total raised", value: "$185M across all rounds" }
    ],
    qualitative_signal: [
      { date: "2026-08", note: "Framed explicitly around securing 'the era of 1 billion AI agents' — positioning is that enterprises are moving agents from pilot to production and need a runtime guardrail layer, not just a compliance checkbox." }
    ],
    thesis_fit: "High — sits squarely in the gateways/guardrails sub-category theses.md names as one of the three real agent-infra gaps; strategic capital from SoftBank and Intel Capital signals the production-security problem is being taken seriously by incumbents, not just startups.",
    verdict: "watch",
    verdict_rationale: "Real enterprise urgency (agents moving from pilots to production) backed by a strong strategic syndicate and $185M total raised — the security/governance angle is a distinct wedge from the observability/eval names already tracked (Braintrust, Arize), worth following as a separate infra sub-category.",
    last_updated: "2026-09-02"
  },
  {
    id: "sail-research",
    name: "Sail Research",
    category: "agent-infrastructure",
    category_label: "Agent Infrastructure",
    subcategory: "Durable execution / long-horizon inference infrastructure",
    stage: "Seed + Series A (combined round)",
    website: "https://www.sailresearch.com",
    socials: { twitter: "https://x.com/sailresearchco", linkedin: "https://linkedin.com/company/sailresearch" },
    founding_team: "Neil Movva (CEO, ex-NVIDIA, Apple, Together AI) and Samir Menon (CTO, ex-Apple systems engineering) — co-founders.",
    product_wedge: "Infrastructure purpose-built for long-horizon agents that run for hours or days rather than single prompts: an inference stack optimized for throughput/cost on open models, plus 'Sailboxes' — sandbox environments built to run for days or weeks that only charge for time an agent is actively working, not idle time.",
    funding_history: [
      { date: "2026-06", event: "$80M combined Seed + Series A", valuation: 450, lead: "Sequoia (Seed), Kleiner Perkins (Series A)", other_investors: "Redpoint Ventures, Theory Ventures, Vine Ventures, CRV, A*, Abstract Ventures; angels John Hennessy (Alphabet chair), Lip-Bu Tan (Intel CEO), Tri Dao (Together AI Chief Scientist)" }
    ],
    disclosed_traction: [
      { date: "2026-06", metric: "benchmark", value: "90.72% accuracy on BrowseComp-Plus at up to 10x lower cost than leading alternatives (company-disclosed benchmark, not independently verified)" }
    ],
    qualitative_signal: [
      { date: "2026-06", note: "Explicit thesis that existing inference infra was built for short prompt-based interactions, not agents spending billions of tokens on a single long-running task — same durable-execution gap theses.md flags as the most likely agent-infra sub-category to matter in 3 years." }
    ],
    thesis_fit: "Very high — textbook 'systems software for a new runtime' framing theses.md calls the winning wedge, attacking durable execution/cost-control at the inference layer rather than the orchestration layer (different angle from Kestra, already tracked).",
    verdict: "watch",
    verdict_rationale: "Elite technical founding team and top-tier syndicate (Sequoia + Kleiner Perkins co-leading, notable technical angels) with a real benchmark claim, but pre-revenue/no disclosed customers yet — a name to track for proof of commercial traction at the next round rather than a proven pick today.",
    last_updated: "2026-09-02"
  },
  {
    id: "happyrobot",
    name: "HappyRobot",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Logistics / freight (voice agents)",
    stage: "Series C",
    website: "https://www.happyrobot.ai",
    socials: { twitter: "https://x.com/happyrobot_ai", linkedin: "https://linkedin.com/company/happyrobot" },
    founding_team: "Pablo Palafox (CEO), Javi Palafox, and Luis Paarup — co-founders; founded 2023 (YC S23), San Francisco.",
    product_wedge: "Voice-first AI agents that autonomously run freight-brokerage operations end to end — check calls, load updates, appointment scheduling, payment inquiries, and rate negotiation — live in production at 8 of the 10 largest US freight brokers, now expanding the same wedge into insurance, energy, telecom, and airlines.",
    funding_history: [
      { date: "2024-12", event: "$15.6M Series A", valuation: null, lead: "a16z", other_investors: "Y Combinator, Ryder Ventures" },
      { date: "2025-09", event: "$44M Series B", valuation: null, lead: "Base10", other_investors: "a16z, Y Combinator, Tokio Marine, WaVe-X, World Innovation Lab" },
      { date: "2026-08", event: "$150M Series C", valuation: 1200, lead: "Prysm Capital, Eurazeo (co-led)" }
    ],
    disclosed_traction: [
      { date: "2026-08", metric: "customers", value: "150+ enterprise customers incl. DHL, Uber, Kuehne+Nagel, Repsol; live at 8 of the 10 largest US freight brokers" }
    ],
    qualitative_signal: [
      { date: "2026-08", note: "$1.2B valuation reached ~20 months after Series A — unicorn status achieved faster than most of the batch already tracked; company framing is explicit about expanding beyond logistics into adjacent operational verticals." }
    ],
    thesis_fit: "High — genuine autonomous execution (agents negotiating rates and running dispatch calls, not assisting a human), owns a full operational workflow with real enterprise logos; logistics/freight isn't one of the vertical names theses.md calls out explicitly, but the call-heavy, document-heavy, high-volume operational profile matches the same pattern as the named 'open window' verticals.",
    verdict: "watch",
    verdict_rationale: "Strongest growth-velocity proof point sourced this week (unicorn in 20 months, real Fortune-500-scale logos) with genuine autonomous execution — but already priced at $1.2B, so best used as a comp/bellwether for earlier-stage operational-voice-agent startups rather than a ground-floor pick, same caveat as Harvey/Sierra.",
    last_updated: "2026-09-02"
  },
  {
    id: "further-ai",
    name: "FurtherAI",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Insurance (underwriting / claims / compliance)",
    stage: "Series A",
    website: "https://www.furtherai.com",
    socials: { twitter: "https://x.com/furtheraicom", linkedin: "https://linkedin.com/company/further-ai" },
    founding_team: "Aman Gour (CEO, ex-TurboHire co-founder, ex-Microsoft, IIT Bombay) and Sashank Gondala (CTO) — co-founders; founded 2023, San Francisco.",
    product_wedge: "AI workspace for insurance carriers/MGAs that automates submissions processing, underwriting audits, claims handling, and policy comparison across the workflow — not a single point tool — processing billions of dollars in premiums annually for named carrier customers.",
    funding_history: [
      { date: "2025-04", event: "$5M Seed", valuation: null, lead: "unconfirmed" },
      { date: "2025-10", event: "$25M Series A", valuation: null, lead: "a16z", other_investors: "Nexus Venture Partners, Y Combinator, Pioneer AI Fund, South Park Commons, ConvergeVC, Xceedance" }
    ],
    disclosed_traction: [
      { date: "2025-10", metric: "customers", value: "Accelerant, MSI, Leavitt Group named; processes billions of dollars in premiums annually across its customer base" },
      { date: "2025-10", metric: "efficiency", value: "Teams report roughly double productivity, a 15% improvement in submission-to-quote ratio, and proposals generated ~10x faster (company-disclosed)" }
    ],
    qualitative_signal: [
      { date: "2025-10", note: "Called one of the largest Series A rounds in insurance AI to date, closing just 6 months after seed — fast investor conviction from a16z on a $7T target market." }
    ],
    thesis_fit: "High — insurance is one of the vertical categories theses.md flags as having an 'open window'; product spans the full underwriting-to-claims workflow with named carrier customers and disclosed efficiency metrics, not a single-task copilot bolt-on.",
    verdict: "watch",
    verdict_rationale: "Real, dated efficiency metrics tied to named insurance-carrier customers plus a fast, large Series A from a16z — good balance of stage and evidence; insurance underwriting/claims automation is getting more crowded (Shepherd, already tracked, is adjacent on the MGU side), so worth distinguishing from Shepherd by carrier-workflow breadth rather than a single insurance line.",
    last_updated: "2026-09-02"
  },
  {
    id: "casca",
    name: "Casca",
    category: "ai-native-fintech",
    category_label: "AI-native Fintech",
    subcategory: "Lending / loan origination underwriting",
    stage: "Series A",
    website: "https://www.cascading.ai",
    socials: { twitter: "https://x.com/cascadingai", linkedin: "https://linkedin.com/company/cascading-ai" },
    founding_team: "Lukas Haffer (CEO) and Isaiah Williams — co-founders, Stanford-trained banking-IT/AI researchers; founded 2023 (YC S23), San Francisco.",
    product_wedge: "AI-native loan origination system used directly by FDIC-insured banks and fintech lenders to process business loan applications — an AI loan assistant communicates with applicants via email/SMS, reactivating churned leads and cutting manual underwriting-support effort, positioned as a replacement for legacy loan-origination software rather than a copilot layered on top of it.",
    funding_history: [
      { date: "2025-08", event: "$29M Series A", valuation: null, lead: "Canapi Ventures", other_investors: "Peterson Ventures" }
    ],
    disclosed_traction: [
      { date: "2025-08", metric: "total raised", value: "$33M across all rounds" },
      { date: "2025-08", metric: "customers", value: "FDIC-insured banks/fintechs incl. Bankwell Bank, Live Oak Bank, Huntington National Bank, Celtic Bank" },
      { date: "2025-08", metric: "efficiency", value: "Company-disclosed: 90% less manual effort and 300% higher conversion on business loan applications; reactivates up to 50% of churned leads" }
    ],
    qualitative_signal: [
      { date: "2025-08", note: "Lead investor Canapi Ventures is backed by 70+ financial institutions — a meaningful distribution/credibility signal for selling directly into regulated banks, similar in spirit to the strategic backing pattern seen with Arize (Datadog/PagerDuty)." }
    ],
    thesis_fit: "Very high — AI sits directly at a regulated decision point (business loan underwriting/origination) inside real FDIC-insured banks, the exact wedge theses.md defines as winning; founding team leans engineering/research rather than deep ex-banking-operator experience, a modest gap against the 'real fintech/regulatory operating experience' scoring cue.",
    verdict: "watch",
    verdict_rationale: "Closest fit in this week's batch to the core fintech thesis after Taktile — real bank customers at a regulated decision point, bank-affiliated lead investor — the founding team's engineering-over-banking background is the one soft spot worth watching into the next round.",
    last_updated: "2026-09-02"
  },
  {
    id: "trase",
    name: "Trase",
    category: "agent-infrastructure",
    category_label: "Agent Infrastructure",
    subcategory: "Orchestration / governance OS for regulated industries",
    stage: "Seed",
    website: "https://www.trase.ai",
    socials: { twitter: null, linkedin: null },
    founding_team: "Grant Verstandig (CEO, ex-Senior Advisor to the CEO at UnitedHealth Group; founder of venture studio Red Cell Partners, which incubated Trase) and Joe Laws (Chief Architect, ex-principal engineer at Reddit/Dropbox/Google, former US Army infantry officer) — co-founders. Leadership also includes President Baskar Sridharan and CTO Srirama Koneru, both former AWS Bedrock/SageMaker GMs. Socials unconfirmed — not guessing rather than listing an unverified handle.",
    product_wedge: "Agentic 'operating system' (Trase Origin OS, Trase Arena SDK, Trase Leagues agents) providing orchestration, governance, and security for AI agents across cloud, on-prem, and edge environments in high-stakes regulated industries — live at Duke Health's Division of Cardiology (automating fax triage and prescription refills) and reportedly with the US Navy.",
    funding_history: [
      { date: "2025-11", event: "Company launched, incubated inside venture studio Red Cell Partners", valuation: null, lead: "Red Cell Partners" },
      { date: "2026-06-25", event: "$107M Seed (total raised to date: $117.5M)", valuation: null, lead: "ARCH Venture Partners" }
    ],
    disclosed_traction: [
      { date: "2026-06", metric: "Duke Health cardiology deployment", value: "AI fax-triage routing 7.1x faster than manual processing, saving staff ~1,395 hours/month and unlocking $285,450 in annual staff capacity (company-disclosed)" },
      { date: "2026-06", metric: "use cases developed", value: "~200 AI use cases built to date (company-disclosed); early customers named as Duke Health and the US Navy" }
    ],
    qualitative_signal: [
      { date: "2026-06", note: "A $107M round labeled 'seed' is unusually large — signals investors treating regulated-industry agent infrastructure as a land-grab category. Emerged from a venture studio (Red Cell Partners) rather than an independent founding story, which is worth tracking for governance/incentive-alignment reasons as the company scales." }
    ],
    thesis_fit: "High — orchestration/governance/durable execution for agents is exactly the gap theses.md names as one of the three real agent-infra problems, and the Duke Health deployment provides real, dated, quantified production evidence rather than a demo.",
    verdict: "watch",
    verdict_rationale: "Rare combination at 'seed' stage: dated, quantified production traction (Duke Health) plus a technically credible leadership team (ex-AWS Bedrock/SageMaker GMs, ex-Google/Reddit engineer) and a top-tier lead investor (ARCH). Caveat: incubated inside a venture studio rather than built independently, and the outsized round size raises the question of whether narrative is ahead of proven traction — reassess at the next disclosed metric or round.",
    last_updated: "2026-09-02"
  },
  {
    id: "concentrate-ai",
    name: "Concentrate AI",
    category: "agent-infrastructure",
    category_label: "Agent Infrastructure",
    subcategory: "Gateway / proxy (LLM routing, spend & governance)",
    stage: "Pre-seed",
    website: "https://concentrate.ai",
    socials: { twitter: null, linkedin: null },
    founding_team: "Ari Jacoby (CEO) and Todd Lieberman — co-founders; this is their fifth company built together, following cybersecurity company Deduce (acquired by CHEQ), which was also backed by lead investor True Ventures. Founded 2025. Company socials unconfirmed — not guessing rather than listing an unverified handle (only personal founder profiles were found).",
    product_wedge: "Free LLM gateway giving unified API access, routing, and spend/governance across OpenAI, Anthropic, Google, xAI and others — SSO, RBAC, audit logging, sensitive-data guardrails, and zero data retention on by default at no cost; monetizes via at-cost token pass-through (no platform markup) plus a premium enterprise tier, explicitly targeting teams too small for a typical enterprise AI-governance sales cycle.",
    funding_history: [
      { date: "2026-06-10", event: "$5.1M Pre-seed", valuation: null, lead: "True Ventures, RRE Ventures (co-led)" }
    ],
    disclosed_traction: [
      { date: "2026-06", metric: "customers / usage", value: "No customer count, usage volume, or revenue disclosed at public launch" }
    ],
    qualitative_signal: [
      { date: "2026-06", note: "Repeat-founder pattern with a real prior exit (Deduce → CHEQ), same lead investor following them again — a credible signal even pre-revenue. Launching into an already-consolidating gateway sub-category: OpenRouter (raised $113M Series B, since reportedly being acquired by Stripe for $7B+) and LiteLLM are established incumbents." }
    ],
    thesis_fit: "Moderate-high — gateways/proxies is one of the three named agent-infra gaps in theses.md, but the free/at-cost pricing model is an unproven business and the sub-category is already crowded and consolidating around well-capitalized players.",
    verdict: "revisit",
    verdict_rationale: "Credible repeat founders and a clean thematic fit to the gateway sub-category, but pre-seed with zero disclosed usage and a monetization model (free product, at-cost tokens, no markup) that is unproven against far better-capitalized competitors (OpenRouter/Stripe, LiteLLM) — check back once the company discloses actual usage or revenue rather than scoring on thesis fit alone.",
    last_updated: "2026-09-02"
  },
  {
    id: "brickanta",
    name: "Brickanta",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Construction (pre-construction: bid analysis / cost estimation / procurement)",
    stage: "Seed",
    website: "https://brickanta.com",
    socials: { twitter: null, linkedin: "https://linkedin.com/company/brickanta" },
    founding_team: "Lucas Otterling (CEO) and Linus B. Fahlander — co-founders; both have built and applied AI in construction/industry since 2018 across roles at ABB, Fabege, Husqvarna, IKEA, and Konecranes. Stockholm-based, went through Y Combinator.",
    product_wedge: "AI-native operating system for construction's pre-build decisions — automates bid analysis, cost estimation, and procurement, the workflows that largely determine whether a project stays on budget or spirals into overruns; positioned as applying agentic AI to construction's 'messiest decisions.'",
    funding_history: [
      { date: "2026-01-27", event: "$8M Seed (€7.4M)", valuation: null, lead: "Northzone", other_investors: "Y Combinator; angels incl. founders of Lovable and Tandem Health, and individuals from OpenAI, Google, Meta, Airbnb, Klarna, Spotify, and Plangrid-Autodesk" }
    ],
    disclosed_traction: [
      { date: "2026-01", metric: "traction", value: "No ARR, customer count, or usage volume disclosed at raise" }
    ],
    qualitative_signal: [
      { date: "2026-01", note: "Round reported to have closed in under two weeks and was oversubscribed — fast investor conviction; some press coverage (Tech Funding News) flagged limited founding-team-diversity disclosure. Construction is explicitly named in theses.md as an 'open window' vertical worth extra sourcing attention." }
    ],
    thesis_fit: "Moderate — construction is one of the explicit 'open window' verticals theses.md flags, and the wedge (parallelizing bid analysis/cost estimation across proprietary project data) fits the workflow-ownership pattern the thesis rewards; but scope is narrower (pre-construction only, not the full build lifecycle) than the 'own the full workflow' ideal, and there is no disclosed revenue or usage yet.",
    verdict: "revisit",
    verdict_rationale: "Right vertical and a credible domain-operator founding team (both built AI/industry tooling inside large industrial companies since 2018), backed by a fast YC + Northzone seed — but zero disclosed revenue or customer traction this early. Same profile as Build (already tracked, also scored 'revisit') — worth comparing the two construction bets again once either discloses real usage.",
    last_updated: "2026-09-02"
  },
  {
    id: "alpaca",
    name: "Alpaca",
    category: "ai-native-fintech",
    category_label: "AI-native Fintech",
    subcategory: "Agent-first brokerage / trading infrastructure",
    stage: "Series D (growth)",
    website: "https://alpaca.markets",
    socials: { twitter: "https://x.com/AlpacaHQ", linkedin: "https://linkedin.com/company/alpacamarkets" },
    founding_team: "Yoshi Yokokawa (co-founder, co-CEO) and Hitoshi Harada (co-founder); Rohit Mulani serves as co-CEO alongside Yokokawa. Company went through YC (W19); founded 2015.",
    product_wedge: "Developer-first, API-based brokerage and prime-brokerage infrastructure — 'AWS of Finance' positioning — now expanding into agent-first and API-first brokerage for tokenized markets, explicitly built so AI agents (not just human traders) can open accounts, place trades, and manage portfolios programmatically across traditional and on-chain markets.",
    funding_history: [
      { date: "2025-04", event: "$52M Series C", valuation: null, lead: "unconfirmed" },
      { date: "2026-01-14", event: "$150M Series D", valuation: 1150, lead: "unconfirmed" },
      { date: "2026-07-16", event: "$135M raised (equity) to scale agent-first brokerage infrastructure; $435M total financing package incl. debt", valuation: null, lead: "Peak XV Partners", other_investors: "Elefund, Opera Tech Ventures (BNP Paribas), Unbound; debt from Payward (Kraken) and BMO" }
    ],
    disclosed_traction: [
      { date: "2026-07", metric: "usage growth", value: "Monthly active API users grew nearly 4x in the six months preceding the July 2026 raise (company-disclosed)" },
      { date: "2026-07", metric: "total raised", value: "$433M+ in equity across 13 rounds since 2015, plus new debt facilities" }
    ],
    qualitative_signal: [
      { date: "2026-07", note: "theses.md explicitly names Alpaca's agent-first brokerage raise as the proof point for the newest, least-crowded AI-native-fintech sub-thread (agentic payments/agent-first execution) — this entry logs that named example directly." }
    ],
    thesis_fit: "High — AI/agents sit directly at execution (trading, brokerage), a regulated decision point, and the agent-first framing is the least-crowded fintech sub-thread theses.md calls out for disproportionate sourcing attention.",
    verdict: "watch",
    verdict_rationale: "Real, fast-growing API usage (~4x MAU growth in 6 months) and a credible strategic syndicate (Peak XV, BNP Paribas' venture arm, Kraken debt financing) validate the agent-first brokerage thesis — but at a $1.15B+ valuation and 13 rounds since 2015, this is a bellwether/comp for earlier-stage agentic-trading infra, not a ground-floor pick, the same caveat as Harvey/Sierra/HappyRobot.",
    last_updated: "2026-09-02"
  },
  {
    id: "ralio",
    name: "Ralio",
    category: "ai-native-fintech",
    category_label: "AI-native Fintech",
    subcategory: "Agentic payments trust / guardrail infrastructure",
    stage: "Pre-seed",
    website: "https://www.ralio.co",
    socials: { twitter: null, linkedin: null },
    founding_team: "Ghali Bennani Laafiret (CEO, previously scaled revenue operations at fintech Alan and B2B software LumApps) and Leonardo Rosales (CTO, previously rebuilt payment infrastructure for Tier 1 banks at Form3) — co-founders; UK (London)-based, founded 2025.",
    product_wedge: "Rail-agnostic 'trust layer' sitting between AI agents and payment rails — verifies agent identity, enforces per-workflow spend rules and approvals, and produces a full audit trail tying every payment back to the agent, prompt, and policy that triggered it; connects to bank rails (FPS, BACS, SEPA), card networks (Visa, Mastercard, Amex), stablecoins (EURC, USDT, USDC), and its own Ralio Wallet for instant settlement.",
    funding_history: [
      { date: "2026-04-14", event: "$2.5M Pre-seed (oversubscribed 3x)", valuation: null, lead: "Sure Valley Ventures (SVV)", other_investors: "Seed X, Love Ventures, Plug and Play, rule30, Adeline Arts and Science, Endurance Ventures, Campus Fund, Antler (existing investor)" }
    ],
    disclosed_traction: [
      { date: "2026-04", metric: "traction", value: "No customer count, transaction volume, or revenue disclosed — raise reported roughly 3 months after founding" }
    ],
    qualitative_signal: [
      { date: "2026-04", note: "Press described this as Europe's largest agentic-payments raise to date at pre-seed — a thin superlative given how nascent the category is, but the founding-team pairing (fintech GTM operator + Tier-1-bank payments infra builder) is a credible combination for a regulated-rails product." }
    ],
    thesis_fit: "High on paper — agentic payments is the exact sub-thread theses.md flags as newest and least-crowded within AI-native fintech, and the wedge (guardrails/audit trail at the point of an agent initiating a payment) sits at a real compliance-relevant decision point rather than a chat layer — but this is thematic fit only, not yet proven by disclosed usage.",
    verdict: "revisit",
    verdict_rationale: "Strong thematic fit and a well-matched founding team, but three months old with no disclosed transaction volume or customers — too early to score 'watch' on narrative alone; track into the seed round for real usage evidence.",
    last_updated: "2026-09-02"
  },
  {
    id: "xbuild",
    name: "XBuild",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Construction (estimating / insurance restoration)",
    stage: "Series A",
    website: "https://x.build",
    socials: { twitter: "https://x.com/xbuildai", linkedin: null },
    founding_team: "Jahan Khanna and Rob Moran (both ex-Uber, ex-Postmates) and Sharuk Khanna (civil engineer) — co-founders.",
    product_wedge: "AI-native estimating platform for construction contractors — ingests measurement reports (EagleView, Hover, Roofr) and job-site photos to generate trade-specific, supplier-priced proposals (live pricing via ABC Supply integration) in under 15 minutes, with e-signature and embedded Stripe payments; launched 'Roofing Proposals' for residential roofing and insurance-restoration work, expanding next into concrete, landscaping, painting, windows/doors, glass/glazing, insulation, HVAC, and plumbing estimating.",
    funding_history: [
      { date: "2026-01-20", event: "$19M Series A", valuation: null, lead: "N47", other_investors: "Rackhouse Ventures, Andreessen Horowitz" }
    ],
    disclosed_traction: [
      { date: "2026-01", metric: "usage", value: "15,000+ projects run to completion representing ~$250M in construction project value in its first year; contractors saved 40,000+ hours on estimating (company-disclosed)" }
    ],
    qualitative_signal: [
      { date: "2026-01", note: "Positioned explicitly against legacy template-driven estimating software as the incumbent to replace, not a copilot layered on top of it; targets the insurance-restoration intersection of construction and insurance, a workflow that sits at the seam of two 'open window' verticals theses.md calls out." }
    ],
    thesis_fit: "High — construction is an explicit 'open window' vertical in theses.md, and the wedge (owning the estimating-to-proposal workflow with proprietary supplier-pricing integration, not a single-task copilot) fits the 'own an end-to-end workflow' pattern the thesis rewards; real, dated usage volume (not just a demo) strengthens the case.",
    verdict: "watch",
    verdict_rationale: "Real disclosed usage ($250M in project value, 15K+ completed projects) at Series A, a founding team with relevant operating pedigree (Uber/Postmates marketplace experience) plus domain expertise (civil engineer co-founder), and a credible investor syndicate (a16z, Rackhouse, N47) — best-balanced pick of this week's batch between thesis fit and evidence, similar in profile to Shepherd and FurtherAI already tracked.",
    last_updated: "2026-09-02"
  },
  {
    id: "bretton-ai",
    name: "Bretton AI",
    category: "ai-native-fintech",
    category_label: "AI-native Fintech",
    subcategory: "AML / KYC / fraud & compliance back-office",
    stage: "Series B",
    website: "https://www.bretton.com",
    socials: { twitter: null, linkedin: "https://www.linkedin.com/company/bretton-ai" },
    founding_team: "Will Lawrence (CEO) — previously led product for Facebook's anti-money-laundering platform and built compliance infrastructure at fintech Paxos; Alex Jin (CTO) — co-founders; founded 2023, San Francisco, as Greenlite AI, rebranded to Bretton AI in Feb 2026.",
    product_wedge: "AI-native operations platform for bank/fintech back offices — automates KYC/KYB reviews, AML and sanctions investigations, and ongoing transaction monitoring, plus 'Bretton AI Managed Services' pairing the software with human financial-crime expertise; used directly inside OCC/Fed/FDIC-regulated banks' compliance, risk, and fraud workflows rather than as an assistive chat layer.",
    funding_history: [
      { date: "2023 (approx.)", event: "Seed (as Greenlite AI)", valuation: null, lead: "unconfirmed", other_investors: "Y Combinator" },
      { date: "2025-05", event: "$15M Series A", valuation: null, lead: "unconfirmed" },
      { date: "2026-02-09", event: "$75M Series B; rebranded Greenlite AI → Bretton AI", valuation: null, lead: "Sapphire Ventures", other_investors: "Greylock, Thomson Reuters Ventures, Canvas Ventures, Y Combinator, TIAA Ventures (new)" }
    ],
    disclosed_traction: [
      { date: "2026-02", metric: "total raised", value: "$94.8M across all rounds (company/Tracxn-reported)" },
      { date: "2026-08-06", metric: "named customer", value: "MVB Bank selected Bretton AI to run its back-office operations as it scales its fintech business" },
      { date: "2026-02", metric: "customers", value: "Company-disclosed usage at Mercury, Ramp, and Betterment; no ARR figure disclosed" }
    ],
    qualitative_signal: [
      { date: "2026-07-08", note: "Launched AI-Native Managed Services and hired financial-crimes veteran Rick Shooman to lead the offering — signals a move from pure software toward a software-plus-expert-services model for compliance." }
    ],
    thesis_fit: "Very high — AI sits directly at a regulated decision point (AML/KYC/fraud/compliance investigations) inside actual FDIC/OCC/Fed-regulated banks, the exact wedge theses.md defines as winning; founding team has real, directly relevant fintech/regulatory operating experience (Meta AML product lead, Paxos compliance infra) rather than a generalist engineering background.",
    verdict: "watch",
    verdict_rationale: "Fast, credible funding trajectory (seed to $75M Series B in under 3 years) with a real named bank customer (MVB Bank) and a founding team whose prior operating experience maps directly onto the product — the clearest fintech thesis-fit sourced this week alongside Taktile and Casca, already tracked.",
    last_updated: "2026-09-02"
  },
  {
    id: "nava",
    name: "Nava",
    category: "agent-infrastructure",
    category_label: "Agent Infrastructure",
    subcategory: "Guardrails / verification & escrow for autonomous financial agents",
    stage: "Seed",
    website: "https://navalabs.ai",
    socials: { twitter: "https://x.com/navaai", linkedin: "https://www.linkedin.com/company/nava-ai-labs" },
    founding_team: "Co-founders include Krishnan and Brianna Montgomery, previously at EigenLayer; team includes research talent recruited from Carnegie Mellon. EigenLayer founder Sreeram Kannan is an investor/backer.",
    product_wedge: "'Arbiter' — an escrow-and-verification layer sitting between an AI agent and payment/execution rails: holds funds in escrow until a proposed transaction is verified against the user's stated intent (combining deterministic rules with semantic reasoning), then posts the reasoning on-chain as a public, agent-referenceable audit trail; the verification framework is peer-reviewed at NDSS 2026. Targets agents that trade, lend, stake, or manage treasury with real capital.",
    funding_history: [
      { date: "2026-04-14", event: "$8.3M Seed (emerged from stealth)", valuation: null, lead: "Polychain Capital, Archetype (co-led)", other_investors: "FalconX, Hack VC, Seed Club Ventures; angels incl. Sreeram Kannan (EigenLayer founder)" }
    ],
    disclosed_traction: [
      { date: "2026-04", metric: "traction", value: "No customer count, transaction volume, or revenue disclosed at seed emergence from stealth" }
    ],
    qualitative_signal: [
      { date: "2026-04", note: "Verification framework is peer-reviewed at NDSS 2026, a real academic security venue — a stronger technical-credibility signal than typical crypto-native launches; framing is explicitly crypto/on-chain (DeFi trading, staking, treasury) rather than traditional regulated banking rails." }
    ],
    thesis_fit: "Moderate — solves a named, concrete production failure mode (an agent's executed transaction diverging from stated intent) that theses.md rewards in agent infrastructure, with a credible EigenLayer-alumni founding team, but the wedge is crypto-native rather than the enterprise or traditional-regulated-finance surface most of this tracker's agent-infra and fintech picks assume, so it sits awkwardly between categories rather than squarely fitting either.",
    verdict: "revisit",
    verdict_rationale: "Real technical differentiation (peer-reviewed verification framework, credible team) and a clean 'named failure mode' wedge, but pre-revenue at $8.3M seed and built for crypto-native agents rather than the enterprise/regulated-finance surface most comparable picks target — track into the next round to see whether it expands toward traditional finance rails or stays crypto-only.",
    last_updated: "2026-09-02"
  },
  {
    id: "8090",
    name: "8090",
    category: "agent-infrastructure",
    category_label: "Agent Infrastructure",
    subcategory: "Horizontal agent-orchestrated software development (\"agent builder\")",
    stage: "Series A",
    website: "https://www.8090.ai",
    socials: { twitter: "https://x.com/8090_Factory", linkedin: "https://www.linkedin.com/company/8090solutions/" },
    founding_team: "Chamath Palihapitiya (CEO, ex-Facebook, founder of Social Capital) took the CEO seat around the Series A; company (8090 Solutions / 8090 Labs) has been operating roughly 18 months building 'Software Factory' per Palihapitiya's own public account.",
    product_wedge: "Software Factory: a governed control plane/SDLC platform where humans and AI agents jointly build and maintain enterprise software — business requirements captured in plain English, full audit trail and documentation-first knowledge graph, positioned as a controlled alternative to ungoverned 'vibe coding' agent tools; also powers 8090's own enterprise custom-software delivery business across healthcare, insurance, life sciences, manufacturing, and government.",
    funding_history: [
      { date: "2026-06-29", event: "$135M Series A", valuation: null, lead: "Salesforce Ventures", other_investors: "WNDR, Craft Ventures, TPB, LAUNCH; angels incl. Nikesh Arora, Adam D'Angelo, Thomas Laffont" }
    ],
    disclosed_traction: [
      { date: "2026", metric: "named work (company-disclosed)", value: "Analyzed 18M+ lines of legacy Medicare claims code; helped BISSELL automate parts-approval processing to a 99%+ automatic-approval rate. No ARR or customer-count figure disclosed." }
    ],
    qualitative_signal: [
      { date: "2025-07", note: "Palihapitiya publicly framed 2025 as a 'year of letdowns' for AI agents broadly, positioning Software Factory as a governed, no-hype alternative — but external commentary has called the pitch 'vague and quite ordinary' and noted the four-module platform may be more than most teams want to adopt at once." }
    ],
    thesis_fit: "Low — close to the exact pattern theses.md calls out as overhyped: a horizontal 'agents plus humans build software' platform competing on general capability and governance/audit-trail framing rather than solving one named, concrete production failure mode (durable execution, evaluation, cost/latency control) that the labs won't solve themselves; enterprise software development is also not one of the three tracked categories' core wedges.",
    verdict: "pass",
    verdict_rationale: "A large round and a well-known operator don't offset a weak thesis match: this reads as a generic 'build software with agents' platform — the pattern theses.md flags as overhyped and likely to get squeezed out as labs ship better agent SDKs directly — and even sympathetic coverage calls the pitch vague. Logged as a deliberate 'pass' rather than silently skipped, since it was a real, well-covered raise worth scoring honestly.",
    last_updated: "2026-09-02"
  },
  {
    id: "manifest-os",
    name: "Manifest OS",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Legal (AI-native law firm model)",
    stage: "Series A",
    website: "https://manifestos.com",
    socials: { twitter: null, linkedin: "https://www.linkedin.com/company/manifest-o-s" },
    founding_team: "Dan Mishin (Founder/CEO) — immigrant entrepreneur and prior venture-backed founder; his own experience navigating the U.S. immigration system (O-1 visa to citizenship) shaped the choice of business immigration as the first practice area.",
    product_wedge: "Rather than selling software to existing law firms, Manifest OS builds and operates AI-native law firms itself — operating under the 'Manifest Law' brand, starting with business immigration via Arizona's alternative business structure (ABS) program — with AI-assisted client communication, research, drafting, billing, and back office aimed at replacing the billable hour with fixed-fee/outcomes-based pricing.",
    funding_history: [
      { date: "2026-04-27", event: "$60M Series A", valuation: 750, lead: "Menlo Ventures", other_investors: "Kleiner Perkins, First Round Capital" }
    ],
    disclosed_traction: [
      { date: "2026-04", metric: "traction", value: "No client count, case volume, or revenue disclosed at raise; company describes itself as incubating its first law firm (immigration) at time of announcement" }
    ],
    qualitative_signal: [
      { date: "2026-04", note: "Structurally different wedge than typical 'legal AI' copilot tools: Manifest OS assumes the legal-liability and bar-admission complexity of actually operating law firms (via ABS structures) rather than selling software to existing ones — a differentiated but higher-risk model than a pure SaaS play." }
    ],
    thesis_fit: "Moderate — legal is explicitly flagged in theses.md as an already-crowded vertical (Harvey, already tracked, is a category leader) that needs a differentiated sub-niche or wedge to score well; Manifest OS's 'own-the-firm' structural model is a genuine differentiator from copilot-style legal AI, but is unproven at Series A with real added regulatory/liability complexity a pure software vendor wouldn't carry.",
    verdict: "revisit",
    verdict_rationale: "The business-model differentiation (operating AI-native law firms rather than selling to incumbents) is the kind of real structural wedge theses.md rewards, and the investor syndicate (Menlo, Kleiner, First Round) is credible — but crowded-vertical risk plus zero disclosed client/revenue traction and added regulatory complexity make this a name to revisit once Manifest Law reports real case volume, not a watch yet.",
    last_updated: "2026-09-02"
  },
  {
    id: "inrisk-labs",
    name: "InRisk Labs",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Insurance (parametric climate insurance / reinsurance underwriting)",
    stage: "Series A",
    website: "https://inrisklabs.com",
    socials: { twitter: null, linkedin: null },
    founding_team: "Aavrit Singhal, Siddesh Ramasubramanian (CEO), Shivakhumar R S, and Malay Kumar Poddar (CEO of subsidiary EarthRe) — co-founders; founded 2024, Ahmedabad, India. Company socials unconfirmed — not guessing rather than listing an unverified handle.",
    product_wedge: "AI-led parametric climate insurance and reinsurance platform — builds underwriting, actuarial, and catastrophe-modeling AI to design and price parametric products, then runs the backend (data, monitoring, claims triggering) for insurers and intermediaries; subsidiary EarthRe Insurance IFSC is the first incorporated reinsurer licensed at India's GIFT City IFSC.",
    funding_history: [
      { date: "2026-08-05", event: "$27M Series A", valuation: null, lead: "Bessemer Venture Partners, Northpoint Capital (co-led)" }
    ],
    disclosed_traction: [
      { date: "2026-08", metric: "regulatory milestone", value: "Subsidiary EarthRe Insurance IFSC Limited became the first incorporated reinsurer licensed by India's IFSCA at GIFT City — no ARR or policy-count figure disclosed" }
    ],
    qualitative_signal: [
      { date: "2026-08", note: "Funds earmarked to expand into natural catastrophe/climate risk plus marine cargo and motor insurance, and to meet regulatory capital requirements for scaling EarthRe — a genuine regulated-carrier build-out, not just a software layer." }
    ],
    thesis_fit: "High — insurance is one of the vertical SaaS 'open window' categories theses.md flags, and the wedge (proprietary underwriting/actuarial/cat-modeling AI feeding a licensed reinsurer, not a copilot sold to existing insurers) fits the 'own the workflow, own the data' pattern the thesis rewards; regulatory moat (first licensed reinsurer at GIFT City) is a real, hard-to-replicate barrier.",
    verdict: "watch",
    verdict_rationale: "Real regulatory moat (first licensed reinsurer at GIFT City) plus a credible top-tier lead investor (Bessemer) distinguish this from a typical insurtech SaaS pitch — climate/parametric insurance is a genuinely underserved, technically hard niche; no disclosed ARR or policy volume yet is the one gap to watch closing at the next round.",
    last_updated: "2026-09-02"
  },
  {
    id: "rezolv",
    name: "Rezolv",
    category: "ai-native-fintech",
    category_label: "AI-native Fintech",
    subcategory: "Lending / debt-collection infrastructure",
    stage: "Series A",
    website: "https://www.rezolv.com",
    socials: { twitter: null, linkedin: null },
    founding_team: "Karan Mehta and Sonali Jindal — co-founders; both previously founded Indian digital-lending platform Kissht together. Founded 2024, Mumbai, India. Company socials unconfirmed — not guessing rather than listing an unverified handle (only a personal founder LinkedIn profile was found).",
    product_wedge: "AI-native lending suite for banks and NBFCs spanning sales, risk, underwriting, and collections — AI voice agents call borrowers in 11 Indian languages, digital channels follow up, field-collection teams are auto-allocated, and supervisors see every interaction on one dashboard; positioned as embedded AI infrastructure for regulated lenders rather than a chat layer on top of existing loan-management software.",
    funding_history: [
      { date: "2025-01 (approx.)", event: "$3.5M Seed", valuation: null, lead: "3one4 Capital" },
      { date: "2026-08-18", event: "$12.5M Series A", valuation: null, lead: "Norwest", other_investors: "Vertex Ventures Southeast Asia and India, 3one4 Capital" }
    ],
    disclosed_traction: [
      { date: "2026-08", metric: "total raised", value: "$16M across all rounds" },
      { date: "2026-08", metric: "customers", value: "22+ banks/NBFCs incl. AU Small Finance Bank, ICICI Bank, Poonawalla Fincorp, Bajaj Auto Credit, Five-Star Business Finance" },
      { date: "2026-08", metric: "scale", value: "6.5M minutes of borrower conversations per month; pan-India collections across 12M+ loan accounts; company-disclosed 35% improvement in bounce/resolution rates" }
    ],
    qualitative_signal: [
      { date: "2026-08", note: "Repeat-founder pattern (both built Kissht together before Rezolv) selling directly into name-brand regulated lenders (ICICI Bank) — a credible distribution signal for a regulated-decision-point product." }
    ],
    thesis_fit: "High — AI sits directly inside the regulated lending workflow (risk, underwriting, collections) at real banks/NBFCs, the exact wedge theses.md defines as winning; disclosed usage (12M+ loan accounts, 22+ institutional customers) is real production scale, not a pilot.",
    verdict: "watch",
    verdict_rationale: "Credible repeat founders, real named bank customers, and disclosed production-scale usage (12M+ loan accounts) at Series A make this one of the stronger fintech thesis-fits sourced this year — collections/underwriting automation for regulated lenders is a genuine regulated-decision-point wedge, not a thin chat layer.",
    last_updated: "2026-09-02"
  },
  {
    id: "apate-ai",
    name: "Apate.AI",
    category: "ai-native-fintech",
    category_label: "AI-native Fintech",
    subcategory: "Fraud counter-intelligence / scam disruption",
    stage: "Seed",
    website: "https://www.apate.ai",
    socials: { twitter: null, linkedin: null },
    founding_team: "Prof. Dali Kaafar (CEO) and Peter Eckermann (Co-founder, Chief Product Officer) — co-founders; Sydney, Australia-based, reincorporated as a Delaware corporation effective 2026-08-25 ahead of US expansion. Company socials unconfirmed — not guessing rather than listing an unverified handle.",
    product_wedge: "Autonomous fraud counter-intelligence platform — deploys AI voice and text personas (~200,000 to date) that impersonate potential victims to infiltrate live scam operations, engaging fraudsters in conversations up to two hours long to extract impersonation methods, phishing links, and mule-account intelligence, which is fed back into customers' fraud-disruption processes in near real time rather than after losses occur.",
    funding_history: [
      { date: "2026-09-01", event: "$8.15M Seed (oversubscribed)", valuation: null, lead: "Lobby Capital", other_investors: "OIF Ventures, Investible, Concept Ventures, Baobab Ventures" }
    ],
    disclosed_traction: [
      { date: "2025 (six-week campaign, ending late 2025)", metric: "deployment with Australian telco TPG", value: "600,000 scam calls engaged in six weeks — equivalent to 500+ days of scammer time consumed and an estimated $13M in prevented losses (company-disclosed)" },
      { date: "2026-09", metric: "cumulative scale", value: "2.5M+ autonomous conversations with threat actors; 250,000+ pieces of intelligence generated; live with institutional clients including Commonwealth Bank of Australia" }
    ],
    qualitative_signal: [
      { date: "2026-08/09", note: "Reincorporated in Delaware and opening a London office next quarter, with a co-founder relocating to lead North American expansion — real signal of moving from an Australia-first pilot company toward global bank/telco distribution." }
    ],
    thesis_fit: "High — AI sits at a regulated, high-stakes decision point (active fraud disruption) inside a real bank (Commonwealth Bank of Australia) and a major telco, with disclosed, dated, quantified production usage rather than a demo; distinct wedge (active deception/counter-intelligence) from the passive AML/KYC monitoring pattern of Bretton AI, already tracked.",
    verdict: "watch",
    verdict_rationale: "Rare combination for a seed-stage fintech-adjacent company: real named regulated-institution customers (CBA), a large disclosed usage number (2.5M+ conversations) from actual production deployments, and a genuinely differentiated wedge (offensive counter-intelligence vs. passive monitoring) — the freshest, best-evidenced signal sourced this week.",
    last_updated: "2026-09-02"
  },
  {
    id: "arcade",
    name: "Arcade",
    category: "agent-infrastructure",
    category_label: "Agent Infrastructure",
    subcategory: "Authorization / identity & action governance",
    stage: "Series A",
    website: "https://www.arcade.dev",
    socials: { twitter: null, linkedin: null },
    founding_team: "Alex Salazar (CEO, ex-Okta VP, co-founder of Stormpath) and Sam Partee (CTO, ex-Principal AI Engineer at Redis) — co-founders; founded February 2024, San Francisco. Company socials unconfirmed — not guessing rather than listing an unverified handle.",
    product_wedge: "'Secure action layer' for production AI agents — authorization infrastructure that ensures an agent only gets the access its user has, only for the specific action being taken, plus hundreds of pre-built authenticated tools (Gmail, Slack, GitHub, Salesforce, etc.) and a full governance audit trail; authored the MCP authorization spec and runs agent actions in production across the Fortune 500.",
    funding_history: [
      { date: "2025-03", event: "$12M Seed", valuation: null, lead: "Laude Ventures", other_investors: "Flybridge Ventures, Hanabi Capital, Neotribe, Andy Rachleff" },
      { date: "2026-06-15", event: "$60M Series A", valuation: null, lead: "SYN Ventures", other_investors: "Morgan Stanley (strategic), Wipro (strategic)" }
    ],
    disclosed_traction: [
      { date: "2026-06", metric: "total raised", value: "$72M across all rounds; company states it runs agent actions in production across the Fortune 500 — no customer count or revenue figure disclosed" }
    ],
    qualitative_signal: [
      { date: "2026-06", note: "Authored the MCP authorization spec, positioning the company as setting a technical standard rather than just shipping a product — combined with strategic capital from Morgan Stanley and Wipro (both enterprise distribution/credibility signals), this looks like the identity/auth-layer counterpart to Zenity's intent-inspection guardrails, already tracked." }
    ],
    thesis_fit: "High — authorization/identity for agent actions is a concrete, named production failure mode theses.md rewards (agents need permissioned, auditable access to act, not just chat), attacking a different point in the guardrails stack than Zenity (real-time intent inspection) or Nava (escrow/verification) — genuine 'systems software for a new runtime' framing with a founding team that built infra standards before (Okta, Redis).",
    verdict: "watch",
    verdict_rationale: "Strong technical credibility (MCP auth spec authorship, ex-Okta/Redis founders) and a fast, large Series A with strategic enterprise backers (Morgan Stanley, Wipro) — differentiated enough from Zenity and Nava to track as a separate agent-infra guardrails sub-niche (authorization specifically) rather than a redundant pick; no disclosed revenue or customer count is the gap to watch.",
    last_updated: "2026-09-02"
  },
  {
    id: "patronus-ai",
    name: "Patronus AI",
    category: "agent-infrastructure",
    category_label: "Agent Infrastructure",
    subcategory: "Observability / evaluation (agent simulation & stress-testing)",
    stage: "Series B",
    website: "https://www.patronus.ai",
    socials: { twitter: null, linkedin: null },
    founding_team: "Anand Kannappan (CEO) and Rebecca Qian (CTO) — co-founders; met studying computer science together at the University of Chicago, later worked on responsible AI at Meta (Qian led responsible NLP research at Meta AI; Kannappan built explainable-ML frameworks at Meta Reality Labs). Founded September 2023, San Francisco. Company socials unconfirmed — not guessing rather than listing an unverified handle.",
    product_wedge: "AI evaluation and agent-simulation platform — moved from LLM-output scoring into 'Digital World Models,' simulated environments used to stress-test AI agents before production deployment, catching failure modes that static evals miss; works directly with a majority of frontier AI labs and hyperscalers, not just downstream enterprise app builders.",
    funding_history: [
      { date: "2023-09", event: "Launched out of stealth", valuation: null, lead: "unconfirmed" },
      { date: "2024 (approx.)", event: "$17M Series A", valuation: null, lead: "unconfirmed" },
      { date: "2026-06-25", event: "$50M Series B", valuation: null, lead: "Greenfield Partners", other_investors: "Notable Capital, Lightspeed Venture Partners, Datadog, Samsung, Factorial Capital, Gokul Rajaram" }
    ],
    disclosed_traction: [
      { date: "2026-06", metric: "total raised", value: "$70M across all rounds" },
      { date: "2026-06", metric: "revenue growth", value: "15x+ revenue growth over the trailing year (company-disclosed)" },
      { date: "2026-06", metric: "customers", value: "Works with the majority of leading frontier AI labs and hyperscalers (no specific names or ARR disclosed)" }
    ],
    qualitative_signal: [
      { date: "2026-06", note: "Strategic investment from Datadog again appears in this tracker's agent-infra observability names (also backed Arize) — a repeated signal that incumbent observability players are hedging via strategic checks rather than building competing agent-eval product in-house." }
    ],
    thesis_fit: "High — evaluation is one of the two sub-categories theses.md names as most likely to matter in three years; the simulation/'digital world' angle is a distinct technical wedge from trace-and-score tools like Braintrust and Arize, already tracked, and selling directly to frontier labs is a strong technical-credibility signal.",
    verdict: "watch",
    verdict_rationale: "Fastest disclosed growth metric of this week's batch (15x+ revenue in a year) plus direct relationships with frontier labs differentiate this from the trace/log-based eval tools already tracked (Braintrust, Arize) — the sub-category is real and theses.md flags it as durable, though this is now the third eval-adjacent name in this tracker, worth watching for consolidation risk same as the Braintrust/Arize pair.",
    last_updated: "2026-09-02"
  },
  {
    id: "portkey",
    name: "Portkey",
    category: "agent-infrastructure",
    category_label: "Agent Infrastructure",
    subcategory: "LLM gateway / control plane",
    stage: "Acquired (was Series A)",
    website: "https://portkey.ai",
    socials: { twitter: "https://x.com/PortkeyAI", linkedin: "https://www.linkedin.com/company/portkey-ai" },
    founding_team: "Rohit Agarwal and Ayush Garg — co-founders, former colleagues at Pepper Content. Founded January 2023.",
    product_wedge: "Unified AI gateway and control plane — routing across 1,600+ LLMs, observability, guardrails, governance, and prompt management for production AI systems; developer-led, open-source-adjacent distribution.",
    funding_history: [
      { date: "2023-08", event: "$3M Seed", valuation: null, lead: "Lightspeed" },
      { date: "2026-02", event: "$15M Series A", valuation: null, lead: "Elevation Capital", other_investors: "Lightspeed" },
      { date: "2026-04-30", event: "Acquisition announced — terms undisclosed", valuation: null, lead: "Palo Alto Networks" }
    ],
    disclosed_traction: [
      { date: "2026-02", metric: "platform scale", value: "500B+ LLM tokens routed/day, 125M requests/day, $500K+ in daily AI spend managed, 24,000+ organizations on platform" },
      { date: "2026-02", metric: "named customers", value: "Postman, Snorkel AI" }
    ],
    qualitative_signal: [
      { date: "2026-04-30", note: "Acquired by Palo Alto Networks to become the AI Gateway for Prisma AIRS, its AI security control plane — a live example of theses.md's predicted consolidation wave (infra players absorbed by platform/security vendors)." }
    ],
    thesis_fit: "High (at the time) — squarely the 'gateways/proxies' wedge theses.md names as one of the three real agent-infra problems, with real usage scale and developer-led distribution.",
    verdict: "pass",
    verdict_rationale: "Strong wedge and real usage at the point of its Series A, but the company was acquired by Palo Alto Networks in April 2026 and is no longer an independent investable target. Logged for what the acquisition itself signals — direct evidence of the consolidation theses.md flags as an 18-month risk for fragmented agent-infra sub-categories — not as an active pick.",
    last_updated: "2026-09-02"
  },
  {
    id: "tsuga",
    name: "Tsuga",
    category: "agent-infrastructure",
    category_label: "Agent Infrastructure",
    subcategory: "Observability / evaluation (bring-your-own-cloud)",
    stage: "Series A",
    website: "https://www.tsuga.com",
    socials: { twitter: null, linkedin: null },
    founding_team: "Gabriel-James Safar and Sébastien Deprez — co-founders, both ex-Datadog engineers whose prior startup was acquired by Datadog. Founded 2024, Paris. Company socials unconfirmed — not guessing rather than listing an unverified handle.",
    product_wedge: "'Bring-your-own-cloud' AI-native observability — deploys inside the customer's own cloud account (AWS, in under 2 hours via infrastructure-as-code) so logs, APM, infra monitoring, and AI agent traces never leave the customer's perimeter under customer-managed keys, addressing the data-residency/compliance concerns that block SaaS-hosted observability for sensitive agent traces.",
    funding_history: [
      { date: "2025-12", event: "$10M Seed", valuation: null, lead: "General Catalyst", other_investors: "Singular" },
      { date: "2026-06", event: "$35M Series A (total raised: $45M)", valuation: null, lead: "Singular", other_investors: "General Catalyst, DST Global Partners, Quantumlight, Picus Capital, Databricks Ventures" }
    ],
    disclosed_traction: [
      { date: "2026-06", metric: "named customers", value: "Black Forest Labs, Camunda, Le Monde, Buk" }
    ],
    qualitative_signal: [
      { date: "2026-06", note: "Founding team's prior company was acquired by Datadog — direct competitive-alumni signal in a sub-category (observability/eval) theses.md flags as already consolidating around Braintrust and Arize; BYOC deployment is the clearest technical differentiator from both." }
    ],
    thesis_fit: "Medium-high — solves a named, real problem (agent-trace observability) with a concrete architectural differentiator (BYOC/data residency), but the sub-category is already crowded in this tracker (Braintrust, Arize, Patronus AI all overlap partially) and named customers skew smaller than Braintrust's enterprise logo list.",
    verdict: "watch",
    verdict_rationale: "Credible ex-Datadog founding team, a fast follow-on Series A (six months after seed), and a real architectural differentiator (BYOC) rather than competing purely on UI polish — but this is now the fourth-plus observability/eval company in the tracker, so the bar for a first scored memo here is a disclosed customer count or revenue metric, not just a funding round.",
    last_updated: "2026-09-02"
  },
  {
    id: "corgi-insurance",
    name: "Corgi Insurance",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Insurance (full-stack AI-native carrier)",
    stage: "Series B1",
    website: "https://www.corgi.com",
    socials: { twitter: "https://x.com/corgi_insurance", linkedin: "https://www.linkedin.com/company/usecorgi" },
    founding_team: "Emily Yuan (CEO, ex-OpenAI product manager, Stanford dropout) and Nico Laqua — co-founders. Founded 2024, San Francisco; YC S24; ~250 employees.",
    product_wedge: "First AI-native, full-stack insurance carrier for startups — underwrites and issues policies directly (not a broker) across D&O, cyber, commercial general liability, and AI liability, coordinating underwriting, policy design, servicing, and claims in one AI-driven system. Received full regulatory approval to operate as a carrier in July 2025.",
    funding_history: [
      { date: "2024", event: "$500K Seed", valuation: null, lead: "unconfirmed" },
      { date: "2026-01", event: "$108M combined Seed + Series A", valuation: 630, lead: "unconfirmed (early backers include Y Combinator, Kindred Ventures, Contrary)" },
      { date: "2026-05-06", event: "$160M Series B", valuation: 1300, lead: "TCV" },
      { date: "2026-05-28", event: "$106M Series B1", valuation: 2600, lead: "TCV" },
      { date: "2026-07", event: "Series B extension — amount and investors undisclosed", valuation: 4000, lead: "unconfirmed" }
    ],
    disclosed_traction: [
      { date: "2026-05", metric: "premium / revenue", value: "~$40M since receiving full carrier license in July 2025 (reported by different outlets as both gross written premium and as ARR — precise basis not independently confirmed, flagged rather than picking one)" }
    ],
    qualitative_signal: [
      { date: "2026-05 to 2026-07", note: "Valuation went $630M to $1.3B to $2.6B to $4.0B in roughly six months — one of the fastest markups in this tracker, faster even than Harvey/Sierra, which is as much a signal of hot-market froth as of fundamentals." }
    ],
    thesis_fit: "Medium — owning the full regulated workflow as a licensed carrier (not software layered on someone else's risk capital) is a real moat and matches the theses.md wedge, but 'full-stack carrier' means Corgi is taking on insurance risk itself, not just selling AI software — a fundamentally different (and riskier) business model than the theses.md examples (Harvey, Sierra, Abridge) that sell AI software into an existing regulated workflow.",
    verdict: "revisit",
    verdict_rationale: "Genuinely novel wedge (AI-native carrier, not just AI-native underwriting software) and the fastest revenue-per-dollar-raised story of the batch, but taking on insurance risk directly is a materially different risk profile than the software-and-data-moat companies theses.md is built around, and the roughly six-month 6x valuation run makes entry price a real concern — revisit once loss-ratio/reserve data becomes available, which for an insurance carrier is the metric that actually matters.",
    last_updated: "2026-09-02"
  },
  {
    id: "sixfold",
    name: "Sixfold",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Insurance (underwriting automation for P&C carriers)",
    stage: "Series B",
    website: "https://www.sixfold.ai",
    socials: { twitter: "https://x.com/sixfoldai", linkedin: "https://www.linkedin.com/company/sixfold-ai" },
    founding_team: "Alex Schmelkin, Jane Tran, and Brian Moseley — co-founders. Schmelkin and Tran previously co-founded no-code platform Unqork together; Moseley brings 25+ years of technical/product leadership. Founded 2023.",
    product_wedge: "Autonomous AI underwriting agents that sit inside existing P&C and life & health insurers' workflows — processing submissions, extracting risk data, and generating underwriting recommendations against each insurer's own guidelines, with straight-through quote-and-bind capability launched June 2026 — sells AI software into the existing regulated workflow rather than taking on risk itself.",
    funding_history: [
      { date: "2024", event: "$15M Series A", valuation: null, lead: "Salesforce Ventures", other_investors: "Scale Venture Partners, Bessemer Venture Partners, Crystal Venture Partners" },
      { date: "2026-01", event: "$30M Series B (total raised: $51.5M)", valuation: null, lead: "Brewer Lane", other_investors: "Guidewire (strategic), Bessemer Venture Partners, Salesforce Ventures" }
    ],
    disclosed_traction: [
      { date: "2026-01", metric: "customers", value: "Insurers representing ~$265-270B in gross written premium, incl. Skyward Specialty, Zurich Insurance, Generali Global Corporate & Commercial, Guardian, Axis, New York Life" },
      { date: "2026-01", metric: "usage", value: "1M+ submissions processed across 40+ lines of business" }
    ],
    qualitative_signal: [
      { date: "2026-06", note: "Launched straight-through quote-and-bind underwriting agent — moving from assistive (augmenting an underwriter's review) to autonomous execution (agent completes the transaction), the exact frontier shift theses.md's 18-month view calls out." },
      { date: "2026-01", note: "Strategic investment from Guidewire (the dominant P&C core-systems vendor) alongside the Series B — an incumbent hedging/partnering rather than building competing product in-house, the same pattern as Datadog/PagerDuty backing Arize in this tracker." }
    ],
    thesis_fit: "High — proprietary access to real underwriting workflow and outcome data across a large, blue-chip carrier base is a moat a horizontal platform can't easily replicate, and the June 2026 quote-and-bind launch is concrete evidence of a shift from copilot to autonomous execution.",
    verdict: "watch",
    verdict_rationale: "Best-evidenced insurance-vertical pick sourced this week: a blue-chip carrier customer base representing real premium volume, a credible repeat-founder team (Unqork pedigree), and a strategic backer (Guidewire) that is the incumbent most threatened by this exact wedge — the kind of validation theses.md flags as a strong positive signal.",
    last_updated: "2026-09-02"
  },
  {
    id: "variance",
    name: "Variance",
    category: "ai-native-fintech",
    category_label: "AI-native Fintech",
    subcategory: "Fraud / risk / compliance investigation agents",
    stage: "Series A",
    website: "https://www.variance.com",
    socials: { twitter: "https://x.com/trustvariance", linkedin: null },
    founding_team: "Karine Mellata (CEO) and Michael Lin (CTO) — co-founders, both former Apple engineers. Founded 2022/2023, San Francisco; YC W23; ~12 employees as of March 2026. Company LinkedIn unconfirmed — not guessing rather than listing an unverified handle.",
    product_wedge: "Purpose-built AI agents that autonomously execute fraud, risk, and compliance investigations — KYC, KYB, AML, transaction monitoring, customer due diligence — for financial institutions and platforms, handling L1-L3 review tiers end to end with cited evidence and audit trails, rather than just flagging alerts for a human to close out.",
    funding_history: [
      { date: "2023 (approx.)", event: "Seed / pre-seed", valuation: null, lead: "Y Combinator" },
      { date: "2026-03-31", event: "$21.5M Series A (total raised: $26M)", valuation: null, lead: "Ten Eleven Ventures", other_investors: "645 Ventures, Okta Ventures, Urban Innovation Fund, Y Combinator" }
    ],
    disclosed_traction: [
      { date: "2026-03", metric: "processing scale", value: "70M+ context signals processed/day; ~300,000 automated enforcement actions executed across customer ecosystems (company-disclosed)" },
      { date: "2026-03", metric: "efficiency", value: "Agents collect ~90% of evidence per case; ~10x reduction in investigative cycle time (company-disclosed)" },
      { date: "2026-03", metric: "named customers", value: "GoFundMe; additional Fortune 500 customers referenced but not individually named" }
    ],
    qualitative_signal: [
      { date: "2026-03", note: "Came out of stealth alongside the Series A announcement (YC Founder Firesides interview) rather than building public presence pre-launch — limits independently verifiable history before the round." }
    ],
    thesis_fit: "High — AI sits directly at the regulated decision point (KYC/AML/fraud enforcement actions), not a chat layer over existing rails, and the ~300K automated-enforcement-actions figure is real usage evidence rather than a demo metric.",
    verdict: "watch",
    verdict_rationale: "Cleanest AI-native-fintech thesis fit sourced this week after Taktile — regulated decision point, disclosed automation-scale metrics, and a founding team YC backed for a second, larger round. Caveat: came out of stealth with the raise itself, so there's limited independent history to check the disclosed numbers against — revisit at the next disclosed metric.",
    last_updated: "2026-09-02"
  },
  {
    id: "rillet",
    name: "Rillet",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Finance / accounting back-office (AI-native ERP)",
    stage: "Series C",
    website: "https://www.rillet.com",
    socials: { twitter: null, linkedin: "https://www.linkedin.com/company/team-rillet" },
    founding_team: "Nicolas Kopp (CEO, former US CEO of N26) and Stelios Modes (CTO, formerly the technical architect behind N26's payment infrastructure) — co-founders. Founded 2021; product built with 50+ CPAs from the Big Four and operators from legacy ERP vendors.",
    product_wedge: "AI-native ERP where AI agents perform real accounting work directly inside a live general ledger alongside finance teams ('Accounting Superintelligence') — close, reconciliation, and reporting handled by agents operating on the same data, policies, controls, and audit trail as human accountants, built first for SaaS/subscription businesses.",
    funding_history: [
      { date: "2024-07-29", event: "$13.5M Seed", valuation: null, lead: "unconfirmed" },
      { date: "2025-05-28", event: "$25M Series A", valuation: null, lead: "Sequoia Capital" },
      { date: "2025-08-06", event: "$70M Series B", valuation: null, lead: "Andreessen Horowitz, ICONIQ (co-led)" },
      { date: "2026-08-19", event: "$100M Series C (total raised: $200M+)", valuation: 1000, lead: "ICONIQ", other_investors: "Sequoia, Andreessen Horowitz, Sequoia Global Equities, Bain Capital Ventures, Oak HC/FT, Battery Ventures, FirstMark, Scale Venture Partners, Creandum" }
    ],
    disclosed_traction: [
      { date: "2026-08", metric: "customers", value: "600+ customers, including publicly listed enterprises (company-disclosed; no named-logo list published)" },
      { date: "2026-08", metric: "ARR growth", value: "New ARR doubled in the trailing 3 months (company-disclosed rate, no absolute ARR figure given)" }
    ],
    qualitative_signal: [
      { date: "2026-08", note: "Reached $1B (unicorn) valuation roughly 2 years after emerging from stealth, and this was the company's 3rd fundraising round in ~14 months — fast, repeated investor conviction rather than a single outsized markup." }
    ],
    thesis_fit: "Medium-high — AI agents doing real, audited GL work (not a chat copilot) is genuine autonomous execution, and growth/fundraising pace is real evidence of product-market fit, but an AI-native ERP is closer to horizontal finance software than a single regulated vertical with proprietary outside-workflow data — a different flavor of moat than theses.md's core examples (Harvey, Sierra, Abridge).",
    verdict: "watch",
    verdict_rationale: "Best-evidenced pick this week on pure momentum — 3 rounds and a 3x-plus valuation step-up in about 14 months, 600+ paying customers, and a credible fintech-operator founding team (ex-N26). Thesis fit is real but not textbook: the moat is workflow ownership and trust/audit infrastructure rather than access to proprietary regulated data a horizontal player can't get, so watch as a strong operator rather than a lock on theses.md's tightest wedge.",
    last_updated: "2026-09-02"
  },
  {
    id: "exaforce",
    name: "Exaforce",
    category: "agent-infrastructure",
    category_label: "Agent Infrastructure",
    subcategory: "Security operations (agentic SOC — autonomous detection, triage, investigation, response)",
    stage: "Series B",
    website: "https://www.exaforce.com",
    socials: { twitter: "https://x.com/exaforceAI", linkedin: "https://www.linkedin.com/company/exaforce" },
    founding_team: "Ankur Singla (CEO) — founder of 3 prior companies including Volterra (acquired by F5), where he also ran security at scale protecting major banks and social networks; Jakub Pavlik and Devesh Mittal (Head of Engineering) — co-founders. Founded 2023, San Jose.",
    product_wedge: "Agentic SOC platform built around autonomous AI agents ('Exabots') that run the full security-operations lifecycle — detection, triage, investigation, and response — for cloud and SaaS environments, positioned around real-time reasoning fast enough to counter AI-powered attacks rather than just flagging alerts for a human analyst.",
    funding_history: [
      { date: "2025-04-17", event: "$75M Series A", valuation: null, lead: "Khosla Ventures, Mayfield, Thomvest Ventures, Touring Capital (co-led)" },
      { date: "2026-05-12", event: "$125M Series B (total raised: $200M)", valuation: 725, lead: "HarbourVest", other_investors: "Peak XV, Mayfield, Khosla Ventures, Seligman Ventures, AICONIC" }
    ],
    disclosed_traction: [
      { date: "2026-05", metric: "traction", value: "No customer count or ARR publicly disclosed — flagged explicitly rather than inferred from funding size" }
    ],
    qualitative_signal: [
      { date: "2026-05", note: "Series B closed almost exactly 1 year after Series A, at a valuation roughly 5x the round size before it — fast follow-on financing pace that implies real usage momentum even without disclosed ARR. Funds earmarked partly for go-to-market expansion into Japan and Europe." }
    ],
    thesis_fit: "High — solves a specific, named production failure mode (SOC alert fatigue and slow triage/response), founder has directly relevant operating history (ran security at scale at F5, founded and sold Volterra), matching theses.md's cue that high-fit teams 'have operated agents in production before.'",
    verdict: "watch",
    verdict_rationale: "Textbook agent-infrastructure thesis fit on paper — concrete failure mode, credible repeat security founder, and a fast, large Series B less than a year after Series A — but the one real gap is that no customer count, named logos, or ARR are publicly disclosed, so the traction case currently rests on funding pace and founder pedigree rather than independently verifiable usage; revisit once a customer number or revenue metric surfaces.",
    last_updated: "2026-09-02"
  },
  {
    id: "basis-theory",
    name: "Basis Theory",
    category: "ai-native-fintech",
    category_label: "AI-native Fintech",
    subcategory: "Agentic commerce — payments & identity infrastructure",
    stage: "Series B",
    website: "https://basistheory.com",
    socials: { twitter: "https://x.com/basistheory", linkedin: "https://www.linkedin.com/company/basis-theory" },
    founding_team: "Colin Luce, Brian Billingsley, and Ben Milne — fintech veterans; Milne previously founded payments company Dwolla. Founded 2020, Mill Valley, CA.",
    product_wedge: "Cloud-native, PCI-compliant payments vault and tokenization infrastructure, processor-agnostic by design, extended in 2026 into 'Agentic Payments' — an API that gives AI agents bounded, scoped authority to pay on a user's or business's behalf. Co-founded the Agentic Commerce Consortium (with Skyfire, Rye, Crossmint, Lithic, Channel3) to publish shared fraud and bot-detection standards for agent transactions.",
    funding_history: [
      { date: "2021-11-15", event: "$17M Series A", valuation: null, lead: "Bessemer Venture Partners, Kindred Capital, Conversion Capital, BoxGroup, Offline Ventures" },
      { date: "2025-10-16", event: "$33M Series B (total raised: ~$50M)", valuation: null, lead: "Costanoa Ventures", other_investors: "Stage 2 Capital, Moneta VC, Bessemer Venture Partners, Kindred Ventures, Box Group, Offline Ventures" }
    ],
    disclosed_traction: [
      { date: "2026 (summer)", metric: "processing scale", value: "Hundreds of millions of transactions processed cumulatively (company-disclosed, no precise date or figure given)" },
      { date: "2026 (summer)", metric: "named customers", value: "Pinterest, Melio, MoneyGram" },
      { date: "2026 (summer)", metric: "benchmark", value: "Web Elements v3 reported by the company to load/tokenize faster than Stripe, Adyen, VGS, and Braintree in its own benchmarks — not independently verified" }
    ],
    qualitative_signal: [
      { date: "2026 (summer)", note: "Launched 'Agentic Payments' API (successor to its earlier Agentic Commerce API) and co-founded the Agentic Commerce Consortium to set fraud/bot-detection standards across the agent-payments ecosystem — positions Basis Theory as an infrastructure standard-setter in agentic payments rather than just one vendor among many." }
    ],
    thesis_fit: "Medium-high — sits in the agentic-payments/agent-first-execution sub-thread theses.md flags as the newest and least-crowded in AI-native fintech, with real pre-existing enterprise customers and processing scale that de-risks the business versus a stealth pivot; softer fit on the 'AI at a regulated decision point' cue since Basis Theory is payments/identity infrastructure and tokenization rather than an AI system making underwriting, risk, or compliance decisions itself.",
    verdict: "watch",
    verdict_rationale: "An established, revenue-generating infrastructure company (not a stealth relaunch) with real blue-chip logos, credibly building the rails and standards for the agentic-payments sub-thread theses.md calls out for disproportionate attention. Caveat: the funding itself is ~11 months old, so what's actually new this week is the 2026 Agentic Payments API and consortium formation, not a fresh round — worth checking back at the next disclosed funding or transaction-volume figure.",
    last_updated: "2026-09-02"
  },
  {
    id: "optura",
    name: "Optura",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Healthcare (AI initiative deployment & ROI operating system)",
    stage: "Series A",
    website: "https://optura.ai",
    socials: { twitter: "https://x.com/OpturaAI", linkedin: "https://www.linkedin.com/company/optura-ai" },
    founding_team: "Andy Fanning (Co-founder/CEO) — formerly VP of AI & Automation at Cigna (credited by Cigna's CFO with over $500M in realized value) and previously led Gen AI globally at Evernorth. Other co-founder(s) not independently named in sources checked — flagged rather than guessed. Founded 2024, Nashville/Franklin, TN.",
    product_wedge: "'ROAI' (Return on AI Investment) platform for healthcare organizations: maps an org's fragmented data into a unified knowledge layer, scores and prioritizes candidate AI use cases, builds healthcare-specific AI agents from existing workflows/SOPs, simulates expected value before deployment, then deploys agents and tracks outcomes in real time — positioned as a healthcare 'AI operating system' rather than a single point-solution agent.",
    funding_history: [
      { date: "2026-05-14", event: "$17.5M Series A (total raised: $25M+)", valuation: null, lead: "Salesforce Ventures", other_investors: "Echo Health Ventures, Susa Ventures, Matrix Partners, HC9 Ventures" }
    ],
    disclosed_traction: [
      { date: "2026-05", metric: "platform scale", value: "$120M in tracked value across in-flight AI initiatives; 700% ROAI on in-flight projects; 250+ use cases identified; $2B in AI initiatives loaded on the platform (all company-disclosed and self-reported — no independent verification found)" },
      { date: "2026-05", metric: "named customers", value: "Independence Blue Cross, Prime Therapeutics, Ardent Health" }
    ],
    qualitative_signal: [
      { date: "2026-03", note: "Featured on the HLTH industry podcast discussing healthcare AI transformation — sustained press/analyst attention around and after the Series A." }
    ],
    thesis_fit: "Medium — healthcare is a regulated, data-rich vertical matching theses.md's core examples, and named payer/provider logos are a real signal, but the product reads closer to a horizontal 'identify AI use cases + build agents + track ROI' platform scoped to one vertical than a company that owns one specific end-to-end workflow the way Abridge owns ambient clinical notes — closer to the 'no-code agent builder' pattern theses.md flags as lower fit.",
    verdict: "revisit",
    verdict_rationale: "Real payer/provider customers and a credible operator-founder (ex-Cigna VP with a large realized-value track record) are genuine positives, but the headline traction metrics ($120M tracked value, 700% ROAI) are entirely self-reported with no independent corroboration, and the platform's breadth (use-case scoring + agent builder + ROI dashboard) is architecturally closer to tooling than to owning a single defensible workflow — revisit once a customer discloses outcome data independently or Optura narrows to one wedge.",
    last_updated: "2026-09-02"
  },
  {
    id: "vapi",
    name: "Vapi",
    category: "agent-infrastructure",
    category_label: "Agent Infrastructure",
    subcategory: "Voice agent infrastructure (telephony runtime for production voice agents)",
    stage: "Series B",
    website: "https://vapi.ai",
    socials: { twitter: "https://x.com/Vapi_AI", linkedin: "https://www.linkedin.com/company/vapi-ai" },
    founding_team: "Jordan Dearsley (CEO) and Nikhil Gupta (CTO) — met at the University of Waterloo, previously built a profitable YC-backed productivity app (Superpowered) together before pivoting from an AI-therapist side project into voice infrastructure. San Francisco; sources vary on exact founding year (2020 per some listings, YC W21 batch per others) — flagged rather than picking one.",
    product_wedge: "Low-latency runtime/infrastructure for building and running production voice AI agents at scale — telephony integration, orchestration, and reliability handled as infrastructure rather than a chat-wrapper product — distributed developer-first (1M+ developers, 2.7M+ agents built on the platform) with enterprise logos won via head-to-head competitive bake-offs.",
    funding_history: [
      { date: "2024-12-12", event: "$20M Series A", valuation: null, lead: "Bessemer Venture Partners", other_investors: "Abstract Ventures, AI Grant, Y Combinator, Saga Ventures, Michael Ovitz" },
      { date: "2026-05-12", event: "$50M Series B (total raised: $72M)", valuation: 500, lead: "Peak XV", other_investors: "M12 (Microsoft), Kleiner Perkins, Bessemer Venture Partners" }
    ],
    disclosed_traction: [
      { date: "2026-05", metric: "usage", value: "1B+ cumulative calls handled on the platform" },
      { date: "2026-05", metric: "ARR growth", value: "Enterprise ARR grew 10x since the prior round (company-disclosed rate, no absolute ARR figure given)" },
      { date: "2026-05", metric: "named customers", value: "Amazon Ring (selected over 40 competing platforms), Kavak, Instawork, New York Life, Cherry, Intuit" }
    ],
    qualitative_signal: [
      { date: "2026-05", note: "Amazon Ring selected Vapi's platform over 40 competing vendors in a head-to-head evaluation — a strong competitive-bake-off signal in an increasingly crowded voice-AI infrastructure field." }
    ],
    thesis_fit: "High — solves a concrete production-reliability problem (low-latency, high-uptime voice infrastructure at scale) that foundation model labs don't productize themselves, developer-first distribution matches theses.md's preferred pre-Series-B go-to-market for this layer, and 1B+ calls plus a documented win over 40 rivals is real, hard-to-fake usage evidence rather than a demo metric.",
    verdict: "watch",
    verdict_rationale: "Clearest 'boring systems software for a new runtime' pick this week — real usage at scale (1B+ calls), a competitive win against 40 rivals for a marquee logo (Amazon Ring), and the developer-led distribution model theses.md explicitly favors at this stage. Main open question is durability of the lead: the Ring bake-off implies at least 40 funded competitors in voice-agent infra, so this is a crowded field even if Vapi is currently winning it.",
    last_updated: "2026-09-02"
  },
  {
    id: "model-ml",
    name: "Model ML",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Financial services back-office (dealmaking workflow / document automation)",
    stage: "Series A",
    website: "https://modelml.com",
    socials: { twitter: null, linkedin: "https://linkedin.com/company/model-ml" },
    founding_team: "Chaz Englander (CEO) and Arnie Englander (CTO) — brothers, both two-time Y Combinator alumni; Chaz previously founded Fat Llama (acquired by Hygglo), Arnie founded Fancy (acquired by GoPuff). Founded 2023, London/New York.",
    product_wedge: "Model-agnostic 'agentic operating system' — AI Modules that automate client-ready Word/PowerPoint/Excel outputs for investment banking, private equity, credit, consulting, and asset management — routing tasks to the best underlying model while enforcing enterprise governance, data privacy, and auditability; targets the document-production grind underpinning dealmaking rather than bolting a chat layer onto existing tools.",
    funding_history: [
      { date: "2025-05", event: "Seed round", valuation: null, lead: "LocalGlobe" },
      { date: "2025-11", event: "$75M Series A", valuation: null, lead: "FT Partners", other_investors: "Y Combinator, QED Investors, 13Books, Latitude, LocalGlobe" },
      { date: "2026-08-11", event: "Strategic investment (undisclosed amount) via HSBC Asset Management's flagship venture strategy", valuation: null, lead: "HSBC Asset Management" }
    ],
    disclosed_traction: [
      { date: "2026-07-09", metric: "ARR/usage growth", value: "ARR doubled and 47,000+ seats added across major clients (banks, consulting firms, asset managers); 3x increase in daily per-user activity over the trailing 12 weeks (company-disclosed, no absolute ARR figure given)" },
      { date: "2026-08", metric: "customers", value: "Deloitte and PwC named as clients; total raised to date reported at $100M+ across seed, Series A, and the HSBC AM strategic investment" }
    ],
    qualitative_signal: [
      { date: "2026-08-11", note: "HSBC Asset Management took an equity stake via its flagship venture strategy — a strategic financial-institution investor validating the product from inside the target customer base, a similar pattern to Arize (Datadog/PagerDuty) and Casca (Canapi Ventures) already tracked." }
    ],
    thesis_fit: "Moderate-high — owns a real financial-services back-office workflow (document production for dealmaking/advisory) with named blue-chip clients and a credible repeat-founder team, matching the 'financial services back-office' vertical theses.md names; but the wedge (formatted document generation) is closer to workflow automation/document assembly than autonomous execution of the underlying financial decision itself, a modest gap against the 'software that does, not assists' scoring cue.",
    verdict: "watch",
    verdict_rationale: "Real, fast-growing usage (ARR doubled, 47K+ seats added) at named top-tier clients, a credible repeat-founder team, and a strategic HSBC AM investment validating the product from within a target customer base — best-evidenced vertical SaaS pick of this week's batch, though the wedge is closer to document-workflow automation than full autonomous decision execution.",
    last_updated: "2026-09-02"
  },
  {
    id: "neno",
    name: "Neno",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "SME accounting / tax / financial back-office (Europe)",
    stage: "Seed",
    website: "https://www.neno.co",
    socials: { twitter: null, linkedin: null },
    founding_team: "Nick Knuppe (founder); team includes former founders, fintech operators, and chartered accountants from Mollie, Adyen, Remote, Plaid, Deloitte, BDO, and EY. Founded 2026, Amsterdam. Company socials unconfirmed — not guessing rather than listing an unverified handle.",
    product_wedge: "AI-native back-office workspace for European SMEs built around a real-time agentic general ledger — pulls data from business bank accounts, corporate cards, bill payments, and receivables to automate reconciliation and VAT preparation, folding accounting, tax, payroll, and business banking into one platform rather than bolting AI onto legacy accounting software.",
    funding_history: [
      { date: "2026-08-25", event: "€6.6M Seed", valuation: null, lead: "AlleyCorp", other_investors: "Motive Partners, Firstminute Capital; angels from Mollie, Coinbase, PayPal, Hugging Face" }
    ],
    disclosed_traction: [
      { date: "2026-08", metric: "customers", value: "Almost 200 customers in the Netherlands since launching in Q1 2026 (company-disclosed; no ARR figure given)" }
    ],
    qualitative_signal: [
      { date: "2026-08-25", note: "Launched only in Q1 2026 and already raising to expand across Europe off a single seed round — founding team's fintech-operator pedigree (Mollie, Adyen, Deloitte, EY alumni) is a strong domain-expertise signal for a compliance-heavy back-office product." }
    ],
    thesis_fit: "Moderate — fits the 'financial services back-office' vertical pattern already validated by Rillet (tracked), and VAT/tax compliance automation touches a genuine regulatory decision point; but the product is closer to bookkeeping/workflow automation for SMEs than the 'own an end-to-end regulated workflow' pattern in larger enterprises that theses.md rewards most highly, and the company is barely six months past launch.",
    verdict: "revisit",
    verdict_rationale: "Credible fintech-operator founding team and real early customer traction (~200 customers in under a year) for a genuine back-office pain point, but pre-seed-adjacent stage with no disclosed revenue and a still-unproven multi-country expansion thesis — track into the next funding round for evidence expansion beyond the Netherlands is working.",
    last_updated: "2026-09-02"
  },
  {
    id: "arga-labs",
    name: "Arga Labs",
    category: "agent-infrastructure",
    category_label: "Agent Infrastructure",
    subcategory: "Agent training / testing sandboxes (digital twins)",
    stage: "Seed",
    website: "https://www.argalabs.com",
    socials: { twitter: null, linkedin: "https://linkedin.com/company/arga-labs" },
    founding_team: "Phillip Li (ex-Amazon engineer) and Akira Tong (ex-Goldman Sachs and Stripe engineer) — co-founders; Y Combinator alum, San Francisco.",
    product_wedge: "High-fidelity 'digital twin' sandbox environments that let enterprises train and test AI agents against realistic clones of the third-party services they depend on (e.g., Stripe, Slack) — full program clones with permission systems and webhooks intact, not stateless mock API endpoints — so agents can fail safely in a sandbox instead of in production.",
    funding_history: [
      { date: "2026-08-26", event: "$10M Seed", valuation: null, lead: "General Catalyst", other_investors: "Box Group, Emergence, Gradient, SV Angel; earlier backers Y Combinator, Comma Capital, Scribble Ventures" }
    ],
    disclosed_traction: [
      { date: "2026-08", metric: "customers / usage", value: "No customer count, usage volume, or revenue disclosed at seed announcement" }
    ],
    qualitative_signal: [
      { date: "2026-08-26", note: "TechCrunch coverage frames the wedge as solving a concrete production-reliability gap — agents trained/tested against realistic full-fidelity clones of dependencies rather than thin API mocks — targeting mid-to-large engineering teams building coding agents or deploying autonomous workflows." }
    ],
    thesis_fit: "High — training/testing infrastructure for agents is a genuine, named production gap (agents failing against unrealistic mocks) that foundation model labs won't solve themselves, matching theses.md's 'systems software for a new runtime' framing; founding team has real production engineering pedigree (Amazon, Goldman Sachs, Stripe) rather than a pure research background.",
    verdict: "watch",
    verdict_rationale: "Clear, differentiated wedge not yet covered by any agent-infra company already tracked (observability, gateway, and durable-execution names are logged, but nothing addressing pre-production training/testing) plus a credible engineering-pedigree founding team and a strong lead investor — but zero disclosed customers or usage this early, so track for proof of production adoption at the next round.",
    last_updated: "2026-09-02"
  },
  {
    id: "aisa",
    name: "AIsa",
    category: "ai-native-fintech",
    category_label: "AI-native Fintech",
    subcategory: "Agentic payments / machine-to-machine billing infrastructure",
    stage: "Seed",
    website: "https://aisa.one",
    socials: { twitter: "https://x.com/AIsaOneHQ", linkedin: null },
    founding_team: "Founded by a builder publicly referred to only as \"Jordan\" — track record includes building a payments company and co-founding UXUY, a multi-chain wallet serving 5M+ users. Founded 2025, San Francisco. Full founder name/title unconfirmed — flag for follow-up rather than guessing.",
    product_wedge: "Transaction network purpose-built for AI agents to autonomously discover, access, and pay for models, APIs, real-time data, SaaS tools, and compute through a single programmable interface with usage-based billing — a machine-to-machine payments/billing layer for agent-to-infrastructure spend, distinct from the agent-to-merchant payment plays (Natural, Ralio, already tracked).",
    funding_history: [
      { date: "2026-07-02", event: "$6.5M Seed", valuation: null, lead: "Alibaba Group, Tribe Capital (co-led)", other_investors: "Draper Associates, Sumitomo Corporation, Saison Capital" }
    ],
    disclosed_traction: [
      { date: "2026-06", metric: "registered agents", value: "50,000+ agents registered without paid marketing; registered-agent growth of 150x between February and June 2026 (company-disclosed; no revenue or paying-customer count given)" }
    ],
    qualitative_signal: [
      { date: "2026-07-02", note: "Strategic backing from Alibaba Group is a notable non-US distribution signal; company frames itself as building the machine-to-machine equivalent of a card network for agent commerce, a distinct sub-niche from the agent-to-merchant payments plays already tracked." }
    ],
    thesis_fit: "Moderate — agentic payments is the exact newest, least-crowded fintech sub-thread theses.md flags for extra attention, but AIsa's actual product (agents paying for models/APIs/compute) reads closer to an agent-infrastructure billing/metering layer than a fintech product sitting at a regulated decision point (underwriting/risk/execution/compliance) — real growth in registered agents, but zero disclosed revenue and a thin public record on the founding team.",
    verdict: "revisit",
    verdict_rationale: "Fast registered-agent growth and notable strategic backing (Alibaba) are real signals, but the company sits awkwardly between categories (more agent-infra billing than fintech decisioning), has no disclosed revenue, and the founding team's public track record is thin — track into the next round once revenue or paying-customer figures are disclosed and the category fit is clearer.",
    last_updated: "2026-09-02"
  },
  {
    id: "respan",
    name: "Respan",
    category: "agent-infrastructure",
    category_label: "Agent Infrastructure",
    subcategory: "Observability / evaluation / gateway (converged control plane)",
    stage: "Seed",
    website: "https://www.respan.ai",
    socials: { twitter: "https://x.com/RespanAI", linkedin: null },
    founding_team: "Raymond Huang, Andy Li, and Hendrix Liu — co-founders; Y Combinator W24 batch; company rebranded from Keywords AI to Respan in 2026.",
    product_wedge: "Unified 'self-driving' control plane converging three previously separate agent-infra wedges — production observability/tracing, automated plus human-in-the-loop evaluation, and an adaptive AI gateway — into one product, aiming to automatically surface and help fix agent failures rather than just log them.",
    funding_history: [
      { date: "2026-03-18", event: "$5M Seed", valuation: null, lead: "Gradient", other_investors: "Y Combinator, Hat-Trick Capital, XIAOXIAO FUND, Antigravity Capital, Alpen Capital" }
    ],
    disclosed_traction: [
      { date: "2026-03", metric: "usage", value: "Trusted by 100+ AI startups and enterprise teams; processes 1B+ logs and 2T+ tokens/month; supports 6.5M+ end users (company-disclosed)" }
    ],
    qualitative_signal: [
      { date: "2026-03-18", note: "Rebrand from Keywords AI to Respan coincided with repositioning from a pure LLM gateway/DevOps tool to a converged observability+eval+gateway 'self-driving' platform — a direct response to the sub-category consolidation theses.md flags (3 comparable eval tools already acquired in 2026)." }
    ],
    thesis_fit: "Moderate — solves named production problems (observability, eval, gateway) with real usage volume for a seed-stage company, but the sub-category is the most crowded and fastest-consolidating in agent infra (Braintrust, Arize, Patronus AI, Tsuga already tracked on eval; Portkey, Concentrate AI on gateway) and the $5M round is tiny relative to well-capitalized incumbents.",
    verdict: "revisit",
    verdict_rationale: "Genuine usage scale (1B+ logs/month, 6.5M+ end users) is impressive for a $5M seed, and the converged obs+eval+gateway wedge is a real differentiation attempt, but it's entering an already-crowded, consolidating sub-category against far better-capitalized names already tracked — worth checking back once it either raises a larger round or discloses enterprise logo wins that distinguish it from Braintrust/Arize/Portkey.",
    last_updated: "2026-09-02"
  },
  {
    id: "poetic",
    name: "Poetic",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Financial services & insurance back-office (regulated process automation)",
    stage: "Series A",
    website: "https://poetic.com",
    socials: { twitter: "https://x.com/PoeticHQ", linkedin: "https://www.linkedin.com/company/poetic-systems-llc" },
    founding_team: "Markie Wagner (founder/CEO) — Thiel Foundation fellow, ex-Waymo/Google machine-learning researcher, CS degrees from USC and Stanford; previously founded AI consultancy Delphi Labs. Company originally launched under the name Forge before rebranding to Poetic. San Francisco.",
    product_wedge: "Deterministic-plus-AI hybrid automation for complex, multi-hour enterprise processes (fraud investigations, KYC, insurance underwriting, financial compliance) — a proprietary programming language runs fixed deterministic code when the business environment is unchanged and falls back to AI only when conditions shift, claiming 99%+ accuracy at roughly one-tenth the token cost of typical agent frameworks.",
    funding_history: [
      { date: "2026-06-10", event: "$50M Series A (emerged from stealth)", valuation: 500, lead: "Kleiner Perkins", other_investors: "Founders Fund, OpenAI, First Harmonic, Genius Ventures" }
    ],
    disclosed_traction: [
      { date: "2025", metric: "run rate", value: "Reached an eight-figure run rate and became profitable in 2025 with a team of four, per Kleiner Perkins' investment memo (exact figure and month not disclosed)" },
      { date: "2026-06", metric: "named customers", value: "AIG, SoFi, Chime, and an unnamed top-tier bank; Chime deployment handling 500,000+ disputes, SoFi fraud auto-decisioning at 99% quality, 100% KYC process adherence cited for the unnamed bank (all company-disclosed)" }
    ],
    qualitative_signal: [
      { date: "2026-06-10", note: "OpenAI took a strategic stake alongside Kleiner Perkins and Founders Fund — a foundation-model lab investing in a company whose core pitch is using far fewer tokens than typical agent frameworks, an unusual alignment worth watching." }
    ],
    thesis_fit: "High — sits directly inside regulated financial/insurance back-office processes (fraud, KYC, underwriting, compliance) with named blue-chip customers and disclosed profitability at a tiny headcount, matching theses.md's 'software that does, not assists' and proprietary-outcome-data scoring cues; the deterministic/AI hybrid architecture is also a genuine technical differentiator rather than a thin LLM wrapper.",
    verdict: "watch",
    verdict_rationale: "Rare combination for this stage: real named enterprise customers in regulated finance/insurance (AIG, SoFi, Chime), disclosed profitability at just four people pre-raise, and a technically differentiated architecture credible enough that OpenAI itself took a stake. Main open question is durability of the token-efficiency moat as foundation models get cheaper.",
    last_updated: "2026-09-02"
  },
  {
    id: "owner",
    name: "Owner",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Local business / restaurant operations (AI-native SMB software)",
    stage: "Series D",
    website: "https://www.owner.com",
    socials: { twitter: "https://x.com/owner", linkedin: "https://www.linkedin.com/company/owner-com" },
    founding_team: "Adam Guild (CEO) and Dean Bloembergen (CTO) — co-founders; Guild started the company in 2018 as Placepull before rebranding to Owner in 2021 (Forbes 30 Under 30, 2021). Palo Alto, California.",
    product_wedge: "AI-native, all-in-one operating platform for independent restaurants — website/app creation, commission-free online ordering, CRM, loyalty, and AI-driven marketing automation — replacing a fragmented stack of legacy point solutions with AI agents that run marketing and guest engagement autonomously rather than just assisting an owner.",
    funding_history: [
      { date: "2025-05", event: "$120M Series C", valuation: 1000, lead: "Meritech Capital, Headline (co-led)" },
      { date: "2026-08-28", event: "$240M Series D", valuation: 2300, lead: "Goldman Sachs Alternatives", other_investors: "Meritech, Redpoint, Benchmark (Jack Altman)" }
    ],
    disclosed_traction: [
      { date: "2025", metric: "revenue (third-party estimate)", value: "~$81M ARR per a Getlatka estimate — not a company-confirmed figure; company's own previously disclosed revenue history was $3M (2021) → $6M (2022) → $16M (2023) → $20M (2024)" },
      { date: "2026-08", metric: "footprint", value: "Company states its AI now powers more U.S. restaurant locations than Domino's or Taco Bell (company-disclosed claim; no absolute location count given)" }
    ],
    qualitative_signal: [
      { date: "2026-08-28", note: "Valuation more than doubled (from $1B to $2.3B) in about 15 months, and the company is explicitly expanding its positioning from restaurants toward an 'AI-native platform for every local business.'" }
    ],
    thesis_fit: "Moderate-high — owns a full workflow (marketing, ordering, guest engagement) for a genuinely underserved SMB vertical and is pushing toward broader 'every local business' ambitions, but the wedge is closer to marketing/ops automation than a regulated high-stakes decision point, and precise ARR is not company-confirmed (only a third-party estimate).",
    verdict: "watch",
    verdict_rationale: "Real scale and a rare valuation double-up in ~15 months are hard to ignore, but this is already a $2.3B company — track as a bellwether for AI-native SMB vertical software the way Harvey/Sierra are tracked for their categories, not a ground-floor pick.",
    last_updated: "2026-09-02"
  },
  {
    id: "pace",
    name: "Pace",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Insurance back-office operations (agentic process outsourcing)",
    stage: "Series B",
    website: "https://withpace.com",
    socials: { twitter: "https://x.com/pacecom", linkedin: "https://www.linkedin.com/company/pace-com" },
    founding_team: "Jamie Cuffe (CEO/co-founder) — grew up around Lloyd's of London through his father's career before returning to insurance after time in tech; team of insurers, technologists, and AI researchers. Founded 2024, New York City; ~28 people as of the Series B.",
    product_wedge: "'Agentic process outsourcer' for insurance carriers, brokers, and MGAs — AI agents navigate carriers' own internal applications, reason across documents, and place phone calls to execute submission intake, policy servicing, claims handling, and data entry end-to-end, positioned as an AI replacement for traditional insurance BPO rather than a copilot layered on existing systems.",
    funding_history: [
      { date: "2026-01-28", event: "$10M Series A", valuation: null, lead: "Sequoia Capital" },
      { date: "2026-05-27", event: "$46M Series B", valuation: 375, lead: "Thrive Capital, Sequoia Capital (co-led)", other_investors: "Emergence Capital, Pruven Capital" }
    ],
    disclosed_traction: [
      { date: "2026-05", metric: "workflows completed", value: "250,000+ insurance workflows completed autonomously since launch (company-disclosed)" },
      { date: "2026-05", metric: "named customers", value: "Prudential Financial, WTW, The Mutual Group, Newfront, Ryze Claim Solutions" },
      { date: "2026-05", metric: "efficiency", value: "Cut claim cycle times ~30% at Ryze Claim Solutions (company-disclosed)" }
    ],
    qualitative_signal: [
      { date: "2026-05-28", note: "CEO Jamie Cuffe told The Insurer that AI agents are 'unlocking products and markets carriers couldn't previously serve' — framing the pitch as market expansion rather than pure cost-cutting, though this is founder framing rather than independently verified." }
    ],
    thesis_fit: "High — squarely in the insurance-back-office 'open window' theses.md flags for extra sourcing attention, with blue-chip named customers (Prudential, WTW) and a quantified efficiency result (30% faster claims cycles) rather than a demo metric; a distinct sub-niche (back-office BPO replacement) from the underwriting-risk-selection companies already tracked (Sixfold, InRisk Labs, Corgi Insurance).",
    verdict: "watch",
    verdict_rationale: "Best-evidenced insurance pick sourced this week — named Fortune-500-adjacent customers, a real quantified efficiency number, and two funding rounds in under six months signaling strong investor conviction (Sequoia doubling down alongside Thrive). Worth flagging that this is now the fifth insurance-adjacent company tracked, so any future memo should differentiate carefully by sub-niche (back-office ops, not underwriting).",
    last_updated: "2026-09-02"
  },
  {
    id: "aiuc",
    name: "AIUC",
    category: "ai-native-fintech",
    category_label: "AI-native Fintech",
    subcategory: "AI-agent risk underwriting / liability insurance-as-a-service",
    stage: "Seed",
    website: "https://aiuc.com",
    socials: { twitter: "https://x.com/aiunderwriting", linkedin: null },
    founding_team: "Rune Kvist (CEO/co-founder) — first product/go-to-market hire at Anthropic, sits on the board of the Center for AI Safety; Rajiv Dattani (co-founder) — former McKinsey insurance partner; Brandon Wang (co-founder) — former Thiel Fellow. San Francisco; founded 2025.",
    product_wedge: "Underwrites the regulated decision point of AI-agent deployment risk itself: a proprietary audit standard (AIUC-1) scores an enterprise's AI-agent security/reliability posture, and liability-insurance pricing is tied directly to the audit outcome — safer, better-audited AI deployments get better terms — functioning as an insurance/certification layer for the AI-agent economy rather than an AI product built for an existing industry.",
    funding_history: [
      { date: "2025-07-24", event: "$15M Seed (described by the company as the largest seed round in insurance-industry history)", valuation: null, lead: "NFDG (Nat Friedman)", other_investors: "Emergence Capital, Terrain; angels incl. Ben Mann (Anthropic co-founder)" }
    ],
    disclosed_traction: [
      { date: "2026-05-15", metric: "underwriting capacity", value: "Secured Beazley as its first insurance-paper (risk capacity) partner for an AI-agent liability product" },
      { date: "2026", metric: "named customer", value: "ElevenLabs became the first company to secure AI-agent liability insurance under the AIUC-1 standard (joint company/ElevenLabs announcement; no premium or coverage amount disclosed)" }
    ],
    qualitative_signal: [
      { date: "2026-05-15", note: "Landing Beazley — a top-tier Lloyd's-market specialty insurer — as risk-capacity partner is a meaningful regulatory/industry-credibility signal for a category (AI-agent liability) that barely existed a year earlier." }
    ],
    thesis_fit: "Moderate — genuinely sits at a regulated decision point (underwriting AI-agent liability risk) with real compliance sophistication as the moat, matching theses.md's fintech scoring cues on paper; but it is a novel meta-category (insurance for AI risk, not AI used to run an existing regulated fintech workflow) that sits awkwardly across theses.md's three categories rather than cleanly inside any one of them, and scale (premium volume, policy count) is not yet disclosed.",
    verdict: "revisit",
    verdict_rationale: "Credible team (ex-Anthropic, ex-McKinsey insurance) and a real regulatory-market signal (Beazley capacity, ElevenLabs as first bound policy), but still seed-stage with no disclosed premium volume, and the business model — insuring AI risk rather than using AI to underwrite a traditional risk — is enough of a category-fit stretch to track rather than call a clean 'watch' yet.",
    last_updated: "2026-09-02"
  },
  {
    id: "multiplier-ai",
    name: "Multiplier",
    category: "ai-native-fintech",
    category_label: "AI-native Fintech",
    subcategory: "Capital markets / investment operations (agent harness for asset managers)",
    stage: "Seed",
    website: "https://www.multiplier.ai",
    socials: { twitter: null, linkedin: null },
    founding_team: "Ian McInnis (CEO) — former investor at Bridgewater Associates; Ryan Winkler (COO) — previously at StepStone Group; Ben Finch (CTO/President) — former founding researcher at Sentient Labs. Co-founders met running a student-run hedge fund at Princeton. Company socials unconfirmed — not guessing rather than listing an unverified handle.",
    product_wedge: "Deploys a common 'agent harness' substrate inside each customer's own systems (rather than a standalone hosted SaaS app) and builds firm-specific AI agents on top of it, incorporating a fund's proprietary research frameworks, internal information, and investment processes — spanning the investment workflow from idea generation through post-trade review for fundamental equity hedge funds and asset managers.",
    funding_history: [
      { date: "2026-08-26", event: "$6M Seed", valuation: null, lead: "Lux Capital", other_investors: "Y Combinator, GoAhead Ventures, Rebel Fund, General Advance, Unpopular Ventures, Amino Capital; angels incl. Bridgewater co-CIOs Greg Jensen and Karen Karniol-Tambour, Fortress Investment Group Chairman Pete Briger, DeepMind CSO Jasjeet Sekhon" }
    ],
    disclosed_traction: [
      { date: "2026-08", metric: "customers", value: "No customer count or AUM figure disclosed at seed announcement; Mercator Partners named as a customer" }
    ],
    qualitative_signal: [
      { date: "2026-08-26", note: "Investor list is unusually stacked with sitting operators/executives from Bridgewater, Fortress, DeepMind, and Polygon rather than pure financial LPs — a credibility signal for the deploy-inside-the-client's-own-systems technical approach, though it remains a $6M seed with no disclosed revenue." }
    ],
    thesis_fit: "Moderate — sits inside a real regulated-adjacent decision workflow (investment research and execution for asset managers) with a differentiated deploy-inside-your-stack technical approach rather than a hosted chat wrapper, but at seed stage with zero disclosed customers or AUM it's unproven, and 'agent harness for hedge funds' is closer to LinqAlpha's assistive-research wedge (already tracked, scored revisit) than a full regulated-decision-point product like Taktile.",
    verdict: "revisit",
    verdict_rationale: "Strong founder/investor pedigree and a genuinely different technical approach (in-house deployment vs. hosted SaaS), but a $6M seed with no disclosed traction and a positioning that overlaps with LinqAlpha (already scored revisit for a similar reason) — track into the next round rather than call watch on pedigree alone.",
    last_updated: "2026-09-02"
  },
  {
    id: "temporal",
    name: "Temporal",
    category: "agent-infrastructure",
    category_label: "Agent Infrastructure",
    subcategory: "Durable execution / orchestration",
    stage: "Series D",
    website: "https://temporal.io",
    socials: { twitter: "https://x.com/temporalio", linkedin: "https://www.linkedin.com/company/temporal-technologies" },
    founding_team: "Maxim Fateev (CEO) and Samar Abbas (CTO), co-founders — both spent ~20 years in distributed systems at AWS, Microsoft and Uber; Fateev led development of what became Amazon SQS, and the pair co-created Amazon Simple Workflow Service before founding Temporal in 2019 as an open-source durable-execution engine.",
    product_wedge: "Open-source durable execution system that keeps long-running, stateful workflows (and now agent runs) fault-tolerant across retries, failures and human-in-the-loop pauses — the exact 'durable state across long-running agent workflows' wedge theses.md names as the highest-conviction agent-infra sub-category; production users include Datadog, Netflix, Indeed, Snap, Remitly and Yum! Brands.",
    funding_history: [
      { date: "2026-02-17", event: "$300M Series D", valuation: 5000, lead: "a16z", other_investors: "Lightspeed Venture Partners, Sapphire Ventures, Sequoia Capital, Index Ventures, Tiger Global, GIC, Madrona, Amplify Partners" }
    ],
    disclosed_traction: [
      { date: "2026-02", metric: "revenue growth", value: "380%+ YoY revenue growth" },
      { date: "2026-02", metric: "usage", value: "350% YoY increase in weekly active usage; installs exceed 20M/month; 9.1 trillion lifetime action executions on Temporal Cloud" }
    ],
    qualitative_signal: [
      { date: "2026-02", note: "Unveiled 'serverless durable execution' at its Replay 2026 conference, explicitly reframing the product around agentic AI reliability rather than generic microservices orchestration." }
    ],
    thesis_fit: "High — durable execution is the sub-category theses.md names as most likely to matter in 3 years, and Temporal is the category-defining, decade-hardened incumbent now explicitly repositioning around agent workloads.",
    verdict: "watch",
    verdict_rationale: "The clearest real-world validation of the durable-execution wedge — 380%+ YoY revenue growth and 20M+ monthly installs prove the problem is real and Temporal already owns it — but at a $5B valuation with elite distribution already built, it's a bellwether to track (like Harvey/Sierra) rather than a ground-floor pick.",
    last_updated: "2026-09-02"
  },
  {
    id: "wonderful",
    name: "Wonderful",
    category: "agent-infrastructure",
    category_label: "Agent Infrastructure",
    subcategory: "Horizontal enterprise agent deployment platform",
    stage: "Series B",
    website: "https://www.wonderful.ai",
    socials: { twitter: null, linkedin: "https://www.linkedin.com/company/wonderful-ai" },
    founding_team: "Bar Winkler (CEO) — co-founded Approve.com (acquired by Tipalti), financial-automation background; Roey Lalazar (CTO) — co-founded Kaps, AI language-localization background. Founded Amsterdam, emerged from stealth mid-2025.",
    product_wedge: "Combines a multi-model AI platform with locally embedded, forward-deployed teams to help large enterprises stand up production AI agents across customer, employee and back-office workflows in 30+ countries — a breadth/localization-first go-to-market rather than a named technical wedge.",
    funding_history: [
      { date: "2025-Q3", event: "$34M Seed (emerged from stealth)", valuation: null, lead: "Index Ventures" },
      { date: "2025-11", event: "$100M Series A", valuation: null, lead: "Index Ventures" },
      { date: "2026-03-12", event: "$150M Series B", valuation: 2000, lead: "Insight Partners", other_investors: "Index Ventures, IVP, Bessemer Venture Partners, Vine Ventures" }
    ],
    disclosed_traction: [
      { date: "2026-03", metric: "footprint", value: "Live in 30+ countries; scaling headcount from 350 to ~900 by year-end 2026" },
      { date: "2026-03", metric: "total raised", value: "$286M across Seed/Series A/B in under a year from stealth" }
    ],
    qualitative_signal: [
      { date: "2026-03", note: "Announced a partnership with McKinsey & Company and QuantumBlack pairing Wonderful's platform with McKinsey's transformation consulting and forward-deployed engineers — a services-led distribution motion, not developer-led adoption." }
    ],
    thesis_fit: "Low — a horizontal 'multi-model AI platform + local deployment teams' story with no named production failure mode solved; growth narrative is headcount/geography expansion and a McKinsey consulting partnership, not a durable-state, evaluation, or cost-control wedge.",
    verdict: "pass",
    verdict_rationale: "Real capital and fast scaling, but this matches theses.md's explicit 'what's overhyped' pattern almost exactly — a broad enterprise AI-agent platform competing on deployment breadth and consulting-style delivery rather than solving one gnarly production problem; logged mainly as a marker of how much capital a well-marketed horizontal platform can still raise in this market.",
    last_updated: "2026-09-02"
  },
  {
    id: "axle",
    name: "Axle",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Insurance (AI-native clearinghouse / verification infra)",
    stage: "Series A",
    website: "https://www.axle.insure",
    socials: { twitter: null, linkedin: null },
    founding_team: "Cameron Duncan (CEO), Armaan Sikand (COO) and Nihar Parikh (CTO) — Emory University friends who encountered fragmented insurance-verification systems while working on automotive/mortgage products at Deloitte Digital and Cox Automotive (Duncan was later Head of Product at Clutch, acquired by Cox Automotive). Team includes a former founding Plaid growth lead and former heads of risk/insurance at DoorDash and Sixt.",
    product_wedge: "AI-native clearinghouse that programmatically connects insurance carriers to the businesses that need to verify or act on coverage (auto dealers, rental companies, mortgage and auto lenders, employers) — replacing manual, fragmented insurance-verification workflows with automated clearing, described as making insurance 'programmable.'",
    funding_history: [
      { date: "2026-08-13", event: "$17.5M Series A", valuation: null, lead: "Base10 Partners", other_investors: "Y Combinator, Gradient, Stage 2 Capital; angels incl. Cover Genius founders and early Plaid team members" }
    ],
    disclosed_traction: [
      { date: "2026-08", metric: "annual coverage cleared", value: "$100B+ cleared annually across 4,000+ customers incl. Fortune 500 logos Rocket Mortgage, Avis, Experian and Sonic Automotive" },
      { date: "2026-08", metric: "growth", value: "Tripled automated workflows in the trailing 6 months; workflows sped up 20x vs. manual process, recovering 'hundreds of millions' in losses for customers (exact figure not disclosed)" }
    ],
    qualitative_signal: [
      { date: "2026-08", note: "Plans to expand from its initial 5 insurance markets to 50+ segments (home, motor, renters, commercial, specialty)." }
    ],
    thesis_fit: "High — an AI-native clearinghouse sitting inside a fragmented, data-locked insurance-verification workflow that a horizontal platform can't easily replicate; real evidence of autonomous execution (automated clearing, loss recovery, 20x workflow speedup) at meaningful scale with blue-chip Fortune 500 logos.",
    verdict: "watch",
    verdict_rationale: "Best-evidenced pick this batch — $100B+ in coverage cleared annually and a Fortune 500 customer roster is real, dated, verifiable traction at Series A, in an insurance-infrastructure niche theses.md specifically flags as an 'open window' relative to already-crowded legal and healthcare.",
    last_updated: "2026-09-02"
  },
  {
    id: "assort-health",
    name: "Assort Health",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Healthcare (patient-access / call-center voice agents)",
    stage: "Series C",
    website: "https://www.assorthealth.com",
    socials: { twitter: "https://x.com/assort_health", linkedin: "https://www.linkedin.com/company/assorthealth" },
    founding_team: "Jonathan Wang and Jeffery Liu, co-founders; company founded 2023, based in San Francisco.",
    product_wedge: "Specialty-specific voice AI agents that automate the patient-access call center — scheduling, triage, prescription refills, billing/payment collection — for practices spanning orthopedics, cardiology and immunology, built on a proprietary clinical-interaction dataset rather than a generic voice-agent shell.",
    funding_history: [
      { date: "2025-09-30", event: "$76M Series B", valuation: null, lead: "Lightspeed Venture Partners", other_investors: "Felicis, First Round Capital, Chemistry, A*, Liquid2, Quiet Capital" },
      { date: "2026-06-24", event: "$120M Series C", valuation: 1200, lead: "Menlo Ventures", other_investors: "Lightspeed, Felicis, First Round Capital, Chemistry, Tau Ventures, Quiet Capital; angel Joe Montana" }
    ],
    disclosed_traction: [
      { date: "2026-06", metric: "proprietary dataset", value: "190M patient interactions, 62,000 care protocols, 1.6M decision pathways" },
      { date: "2026-06", metric: "deployment scale", value: "Assort Activate (outbound agent) deployed across 1,000+ provider sites" }
    ],
    qualitative_signal: [
      { date: "2026", note: "Named to CB Insights' 2026 AI 100 list of most innovative AI startups." }
    ],
    thesis_fit: "High — a proprietary specialty-specific clinical-interaction dataset (190M interactions) is a real data moat, and the agents take autonomous action (booking, triage, outbound calls) rather than just assisting a human — on-thesis for 'software that does, not software that assists.'",
    verdict: "watch",
    verdict_rationale: "Reached unicorn status in under 3 years with real deployment scale (1,000+ provider sites) and a genuine proprietary-data moat, but healthcare is explicitly flagged in theses.md as an already-crowded, richly-valued vertical — track as a comp for the patient-access/call-center niche rather than an underexplored find.",
    last_updated: "2026-09-02"
  },
  {
    id: "nekuda",
    name: "Nekuda",
    category: "ai-native-fintech",
    category_label: "AI-native Fintech",
    subcategory: "Agentic payments (agent identity + payment credentials/mandates)",
    stage: "Seed",
    website: "https://nekuda.ai",
    socials: { twitter: null, linkedin: "https://www.linkedin.com/in/ayal-karmi-%F0%9F%94%B5-13403829/" },
    founding_team: "Ayal Karmi, CEO & co-founder — background in statistics and cross-border payments at the Central Bank of Israel; previously co-founded an agricultural computer-vision startup and later worked at Solidus Labs (crypto market-surveillance/compliance).",
    product_wedge: "Payments SDK — Secure Agent Wallet plus 'Agentic Mandates' — that lets AI agents hold payment credentials and execute autonomous online transactions on a user's or business's behalf with an auditable authorization trail; a launch partner for Visa Intelligent Commerce.",
    funding_history: [
      { date: "2025-05-14", event: "$5M Seed", valuation: null, lead: "Madrona", other_investors: "Amex Ventures, Visa Ventures" }
    ],
    disclosed_traction: [
      { date: "2026-09", metric: "usage", value: "No transaction volume, revenue, or customer count publicly disclosed as of this update" }
    ],
    qualitative_signal: [
      { date: "2025-05", note: "Launch partner for Visa Intelligent Commerce — strategic backing from both Visa Ventures and Amex Ventures is a stronger regulated-network validation signal than a typical seed round." }
    ],
    thesis_fit: "Moderate — sits at a real regulated decision point (payment authorization/execution) with credible strategic backing from Visa Ventures and Amex Ventures, on the least-crowded fintech sub-thread theses.md calls out for extra attention; but pre-disclosed-revenue, and the sub-thread already has several comps logged (Natural, Ralio, AIsa, Basis Theory).",
    verdict: "revisit",
    verdict_rationale: "Genuinely good strategic signal — Visa and Amex corporate VCs backing an agentic-payments infra startup is a stronger tell than a typical seed round — but there's no disclosed transaction volume or customer count to underwrite a 'watch,' and the tracker already carries four other agentic-payments plays; revisit once usage numbers surface.",
    last_updated: "2026-09-02"
  },
  {
    id: "reserv",
    name: "Reserv",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Insurance (claims / AI-native TPA)",
    stage: "Series C",
    website: "https://www.reserv.com",
    socials: { twitter: null, linkedin: "https://www.linkedin.com/company/reserv-ai" },
    founding_team: "CJ Przybyl (CEO) — previously scaled claims-tech company Snapsheet — and Martha Dreiling (COO) — prior operating roles at OnDeck, Attune, Rhino, and BCG financial-services strategy — co-founded the company in 2022.",
    product_wedge: "AI-native third-party administrator (TPA) for property & casualty insurance claims — full claims handling and adjudication built around AI models from the ground up rather than a SaaS layer bolted onto legacy adjusters — serving ~200 insurers, MGAs, corporate captives and brokers across North America, the UK and EU.",
    funding_history: [
      { date: "2022-07-26", event: "$8M Seed", valuation: null, lead: "Altai Ventures, Bain Capital Ventures" },
      { date: "2025-06-04", event: "$25M Series B", valuation: null, lead: "Flourish Ventures", other_investors: "Bain Capital Ventures, Altai Ventures, Accenture Ventures" },
      { date: "2025-09-18", event: "Series B extended to $41M total", valuation: null, lead: "QBE Ventures" },
      { date: "2026-05-04", event: "$125M Series C", valuation: null, lead: "KKR", other_investors: "Bain Capital Ventures, Flourish Ventures, select strategic partners/clients" }
    ],
    disclosed_traction: [
      { date: "2026-05", metric: "ARR", value: "$100M" },
      { date: "2026-05", metric: "claims volume", value: "500,000 annual complex claims processed, more than doubling capacity year over year; plan to scale to 30M within 4 years" },
      { date: "2026-05", metric: "customers", value: "~200 insurers, corporate captives, MGAs and brokers" }
    ],
    qualitative_signal: [
      { date: "2026-05", note: "One of the largest nine-figure P&C insurtech financings globally since the sector's 2021 funding peak; KKR-led round signals late-stage/growth-investor conviction, not just venture." }
    ],
    thesis_fit: "High — sits inside a regulated, data-rich vertical (P&C claims handling) where compliance and claims-outcome data are the moat; genuine autonomous execution (claims adjudication, not just an assistive copilot) with $100M ARR and a founding team (Snapsheet, OnDeck/Attune/Rhino) that has actually operated in this workflow before.",
    verdict: "watch",
    verdict_rationale: "Real, fast-scaling ARR ($100M, claims volume doubling annually) plus a KKR-led $125M Series C is exactly the 'speed to meaningful ARR' signal theses.md treats as proof of product-market fit in vertical SaaS; insurance claims is a less crowded niche than legal/healthcare, so this is a strong pick even though it's already growth-stage.",
    last_updated: "2026-09-02"
  },
  {
    id: "bunkerhill-health",
    name: "Bunkerhill Health",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Healthcare (health-system AI agent operating layer)",
    stage: "Series B",
    website: "https://www.bunkerhillhealth.com",
    socials: { twitter: "https://x.com/joinBunkerhill", linkedin: "https://www.linkedin.com/company/bunkerhill-health" },
    founding_team: "David Eng and Nishith Khandwala, co-founders; company grew out of a Stanford project using existing radiology scans to surface cardiac risk. Founded 2018, San Francisco.",
    product_wedge: "Carebricks — a platform that lets health systems build and run clinical, operational and administrative AI agents themselves, on top of Bunkerhill's library of FDA-cleared algorithms — positioned as an 'operating layer' for healthcare AI rather than a single-purpose point tool.",
    funding_history: [
      { date: "2026-07-16", event: "$25M Series B", valuation: null, lead: "Khosla Ventures", other_investors: "Sequoia Capital, Felicis, Optum Ventures, Y Combinator" }
    ],
    disclosed_traction: [
      { date: "2026-07", metric: "total funding", value: "$55M raised to date (seed + Series A + Series B; seed/A split not disclosed)" },
      { date: "2026-07", metric: "revenue growth", value: "20x revenue growth over the trailing year" },
      { date: "2026-07", metric: "customers", value: "15 health systems live incl. Cleveland Clinic, Mayo Clinic and Intermountain Health; 9 FDA-cleared algorithms; signed 12+ health systems in the past year" }
    ],
    qualitative_signal: [
      { date: "2026", note: "Cited by Sequoia Capital as an example of 'AI's killer app' in healthcare." }
    ],
    thesis_fit: "High — proprietary access to health-system clinical/operational workflows (not just a chat layer), disclosed 20x revenue growth and blue-chip health-system logos, and a platform model (build-your-own clinical agents on FDA-cleared building blocks) that owns more of the workflow over time rather than a single narrow task.",
    verdict: "watch",
    verdict_rationale: "20x trailing-year revenue growth plus marquee health-system customers (Cleveland Clinic, Mayo, Intermountain) and 9 FDA clearances is unusually well-evidenced for a Series B — real regulatory and data moat, and the strongest healthcare pick sourced this week.",
    last_updated: "2026-09-02"
  },
  {
    id: "sardine",
    name: "Sardine",
    category: "ai-native-fintech",
    category_label: "AI-native Fintech",
    subcategory: "Fraud prevention / compliance / credit underwriting",
    stage: "Series C",
    website: "https://www.sardine.ai",
    socials: { twitter: "https://x.com/sardine", linkedin: "https://www.linkedin.com/company/sardineai" },
    founding_team: "Soups Ranjan (CEO) — ex-Head of Risk at Coinbase, ex-Head of Financial Crime at Revolut — co-founded with Aditya Goel and Zahid Shaikh in 2020; deep fintech/regulatory operating experience across all three founders.",
    product_wedge: "AI risk platform combining device intelligence, behavioral biometrics and machine learning to make real-time fraud, compliance (KYC/AML) and credit-underwriting decisions for banks and fintechs — sits directly at the regulated decision point rather than a support/chat layer.",
    funding_history: [
      { date: "2022-09-20", event: "$51.5M Series B", valuation: null, lead: "Andreessen Horowitz Growth Fund" },
      { date: "2025-02-11", event: "$70M Series C", valuation: null, lead: "Activant Capital", other_investors: "a16z, Nyca Partners, Google Ventures, Geodesic Capital, Cross Creek Capital, Moody's Analytics, Experian Ventures, NAventures" },
      { date: "2026-05-21", event: "$25M Series C extension", valuation: 660, lead: "National Bank of Canada" }
    ],
    disclosed_traction: [
      { date: "2026-05", metric: "total funding", value: "$170M raised to date" },
      { date: "2026-05", metric: "customers", value: "250+ enterprise customers across 70+ countries" }
    ],
    qualitative_signal: [
      { date: "2026-05", note: "National Bank of Canada is rolling out Sardine's device intelligence and real-time risk scoring across retail, commercial and wealth operations after a live platform evaluation showed improved fraud detection and fewer false positives — a real bank production deployment, not a pilot announcement." }
    ],
    thesis_fit: "High — AI sits directly at the regulated decision point (fraud, KYC/AML, credit risk) rather than a chat UI; founding team has genuine fintech/regulatory operating experience (Coinbase, Revolut risk leadership); proprietary device-intelligence/behavioral data most banks can't replicate in-house.",
    verdict: "watch",
    verdict_rationale: "Not a brand-new startup, but the May 2026 National Bank of Canada production rollout is a fresh, verifiable, regulated-institution deployment that validates the core AI-native-fintech thesis cue (a real bank betting its fraud/risk stack on it) — logged now on the strength of that dated signal rather than the company's age.",
    last_updated: "2026-09-02"
  },
  {
    id: "rockrose-risk",
    name: "RockRose Risk",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Insurance (wildfire risk mitigation & brokerage)",
    stage: "Series A",
    website: "https://www.rockroserisk.com",
    socials: { twitter: null, linkedin: "https://www.linkedin.com/company/rockrose-risk" },
    founding_team: "Andrew Engler, founder & CEO — 20 years in catastrophe risk and insurance; company founded ~2023, based in San Francisco.",
    product_wedge: "Technology-enabled wildfire-insurance brokerage that scores wildfire risk with ML models over satellite/weather/imagery data plus 'Rosebud,' a purpose-built lidar/camera assessment rover for ground-level property inspection — then ties verified mitigation work to lower insurance costs; expanding via acquisition (tree-trimming, roofing) into a vertically integrated risk manager.",
    funding_history: [
      { date: "2026-03-16", event: "$9M Seed", valuation: null, lead: "unconfirmed" },
      { date: "2026-08-19", event: "$12.5M Series A", valuation: null, lead: "Crosslink Capital, Congruent Ventures (co-led)", other_investors: "Nuveen" }
    ],
    disclosed_traction: [
      { date: "2026-08", metric: "pricing outcome", value: "Average 21% reduction in policy prices for commercial property owners using its mitigation-first model" },
      { date: "2026-08", metric: "markets", value: "Live in California, Colorado and Nevada" }
    ],
    qualitative_signal: [
      { date: "2026-07", note: "Launched Rosebud, a lidar/camera-equipped assessment rover, to capture ground-level property conditions satellite imagery and ZIP-code models miss." },
      { date: "2026-08", note: "Company states human experts remain in the loop for high-impact insurance decisions rather than leaving coverage calls entirely to the model." }
    ],
    thesis_fit: "Moderate — real proprietary data (physical rover inspections + ML risk scoring) in a regulated, underserved niche (wildfire property insurance), but the model keeps humans in the loop for high-impact decisions rather than autonomous execution, and the growth strategy (acquiring tree-trimming/roofing firms) is pulling the business toward a services roll-up as much as an AI-native software company.",
    verdict: "revisit",
    verdict_rationale: "Genuinely differentiated data collection (the Rosebud rover) and a real, measured pricing outcome (21% average reduction) are promising, but the company explicitly keeps AI as a decision-support input rather than the autonomous executor, and its next phase leans into acquiring physical-services businesses — worth rechecking once it's clearer whether the wedge stays software-led or becomes primarily a brokerage/services roll-up.",
    last_updated: "2026-09-02"
  },
  {
    id: "xpander",
    name: "Xpander",
    category: "agent-infrastructure",
    category_label: "Agent Infrastructure",
    subcategory: "Enterprise agent governance / agent-builder platform",
    stage: "Seed",
    website: "https://xpander.ai",
    socials: { twitter: "https://x.com/xpander_ai", linkedin: "https://www.linkedin.com/company/xpander-ai" },
    founding_team: "David Twizer, Moriel Pahima and Ran Sheinberg — former AWS engineers — founded the company in 2024; based in Tel Aviv.",
    product_wedge: "A 'universal agent harness' that lets enterprises build, run, secure and govern AI agents as portable workloads across any cloud, model or framework, keeping execution inside the customer's own environment; ships 'Omni,' a flagship enterprise agent, and a governance layer positioned as 'a personal AI agent for every employee.'",
    funding_history: [
      { date: "2026-08-17", event: "$7.5M Seed", valuation: null, lead: "Pico Venture Partners", other_investors: "Emerge Ventures, Samsung Next, SeedIL" }
    ],
    disclosed_traction: [
      { date: "2026-08", metric: "usage/customers", value: "No ARR or customer count publicly disclosed" },
      { date: "2026-08", metric: "benchmark", value: "Self-reported: Omni agent scored 90.9% on the GAIA benchmark; Agent Graph System reported a 98% success rate on multi-step tasks vs. 24% for traditional methods in internal testing" }
    ],
    qualitative_signal: [
      { date: "2026-08", note: "Positions itself as a horizontal, vendor-neutral 'AI enablement platform' and 'personal AI agent for every employee,' rather than around one named production failure mode." }
    ],
    thesis_fit: "Low-to-moderate — real underlying engineering (portable agent runtime, credible benchmark results) but the go-to-market framing is exactly the horizontal 'agent builder' / 'agent for every employee' pattern theses.md calls out as overhyped and likely to get squeezed out by labs shipping better agent SDKs directly, rather than solving one specific, named production reliability problem.",
    verdict: "pass",
    verdict_rationale: "Credible team (ex-AWS) and a real technical benchmark, but the positioning is squarely the generic horizontal agent-builder pattern the thesis explicitly flags as low-fit and due for consolidation — no disclosed customers or ARR yet to argue otherwise, so this is a pass rather than a ground-floor pick.",
    last_updated: "2026-09-02"
  },
  {
    id: "onyx-security",
    name: "Onyx Security",
    category: "agent-infrastructure",
    category_label: "Agent Infrastructure",
    subcategory: "Security / governance (guardrails)",
    stage: "Series B",
    website: "https://www.onyx.security",
    socials: { twitter: null, linkedin: "https://linkedin.com/company/onyx-security" },
    founding_team: "Maxim Bar Kogan (CEO, ex-IDF Unit 8200 cyber intelligence, ex-VP Product & Engineering at Mixtiles) and Gil Elbaz (Chief AI Officer, ex-AI architect at NVIDIA) — co-founders; founded 2024, Israel.",
    product_wedge: "Secure AI control plane that discovers every AI agent across SaaS, cloud, endpoints and internal infrastructure, monitors each step of an agent's reasoning in real time, and lets security teams approve, modify, or block agent actions before they execute — not just post-incident log review; integrated directly with Anthropic (Jun 2026) to help secure enterprise Claude/agent adoption.",
    funding_history: [
      { date: "2026-03-11", event: "$40M launch funding ($5M Seed + $35M Series A)", valuation: null, lead: "Cyberstarts (Seed), Conviction (Series A)" },
      { date: "2026-07-29", event: "$113M Series B", valuation: 640, lead: "Bessemer Venture Partners", other_investors: "Cyberstarts, TCV, Conviction, FirstMark, Vintage Investment Partners, QuantumLight, G Squared" }
    ],
    disclosed_traction: [
      { date: "2026-07", metric: "revenue growth", value: "4x revenue growth in the 4 months since stealth launch (company-disclosed)" },
      { date: "2026-07", metric: "scale", value: "1.1M+ AI agents secured and 66M+ AI agent sessions inspected in real time across enterprise customers (company-disclosed)" },
      { date: "2026-07", metric: "customers", value: "Dozens of Fortune 500 companies across banking, technology, insurance, and energy (named count not disclosed)" }
    ],
    qualitative_signal: [
      { date: "2026-06", note: "Anthropic announced a direct integration with Onyx to help secure enterprise Claude/agent adoption — a credibility signal from a foundation-model lab, similar in spirit to the strategic-backing pattern already seen with Arize (Datadog/PagerDuty) and Casca (Canapi)." }
    ],
    thesis_fit: "High — sits squarely in the gateways/guardrails sub-category theses.md names as one of the three real agent-infra gaps; real operational scale metrics (1.1M+ agents secured, 66M+ sessions inspected) and a foundation-model-lab integration are concrete production evidence, not a demo.",
    verdict: "watch",
    verdict_rationale: "Fastest revenue growth signal of any infra company logged to date (4x in 4 months) backed by a top-tier lead (Bessemer) and validated by an Anthropic integration — but this is now the second security/governance guardrail company tracked after Zenity, so the two are direct competitors in a sub-category that could consolidate the way observability/eval already has (Langfuse/Helicone/Galileo acquired in 2026); worth comparing head-to-head at the next disclosed round.",
    last_updated: "2026-09-02"
  },
  {
    id: "interloom",
    name: "Interloom",
    category: "agent-infrastructure",
    category_label: "Agent Infrastructure",
    subcategory: "Memory / knowledge layer for AI agents",
    stage: "Seed",
    website: "https://interloom.com",
    socials: { twitter: "https://x.com/interloom", linkedin: null },
    founding_team: "Fabian Jakobi (Founder/CEO) — repeat founder, previously founded Boxplot (sold to Hyperscience in 2021); founded 2024, Munich/Berlin, Germany.",
    product_wedge: "Captures an enterprise's tacit operational knowledge — support emails, service tickets, call transcripts, work orders — into a continuously updated 'context graph' that becomes permanent, reusable memory for AI agents, addressing the fact that an estimated 70% of operational decisions are never written down.",
    funding_history: [
      { date: "2026-03-23", event: "$16.5M Seed (€14.2M)", valuation: null, lead: "DN Capital", other_investors: "Bek Ventures, Air Street Capital (existing investor)" }
    ],
    disclosed_traction: [
      { date: "2026-03", metric: "customers", value: "Named enterprise customers Zurich Insurance and Fiege (logistics), processing millions of operational cases (company-disclosed)" }
    ],
    qualitative_signal: [
      { date: "2026", note: "Independent market analysis flags agent-memory systems as a thin standalone category — ~3.4% of agent-infra deals but only ~0.6% of category capital as of mid-2026 — because memory is increasingly treated as a feature labs ship natively rather than a durable independent business; worth weighing against Interloom's real named-customer traction." }
    ],
    thesis_fit: "Moderate-high — memory/context is one of the fragmented sub-categories theses.md names as part of the durable-execution/production-reliability gap, and named enterprise customers processing real volume is genuine evidence rather than a demo; but the memory sub-category specifically is flagged by market data as financially thin standalone, a real headwind theses.md's 18-month consolidation view would predict.",
    verdict: "revisit",
    verdict_rationale: "Real named customers (Zurich Insurance, Fiege) processing production volume at seed stage is a genuinely good sign, and the founder has a proven prior exit — but the memory-layer sub-category is the weakest-funded slice of agent infrastructure and the most exposed to foundation labs shipping native memory, so this is a name to check back on once a Series A proves the standalone business rather than score as a confident watch today.",
    last_updated: "2026-09-02"
  },
  {
    id: "spektr",
    name: "Spektr",
    category: "ai-native-fintech",
    category_label: "AI-native Fintech",
    subcategory: "Compliance / KYC-KYB decisioning",
    stage: "Series A",
    website: "https://www.spektr.com",
    socials: { twitter: null, linkedin: "https://linkedin.com/company/getspektr" },
    founding_team: "Mikkel Skarnager, Jan-Erik Wagner, Jeremy Joly, and Ciprian Florescu — co-founders; Skarnager and Florescu previously founded digital-onboarding startup HelloFlow (2020), sold to Trulioo for $50M+ within two years. Founded 2023, Copenhagen, Denmark.",
    product_wedge: "Configurable AI agents that automate manual KYC/KYB compliance review for banks and fintechs — researching companies, verifying business activity, interpreting source documents, and generating structured risk rationales — replacing hours of analyst work with minutes of automated investigation, positioned as a replacement for manual compliance workflow rather than a copilot layered on top of it.",
    funding_history: [
      { date: "2026-04-16", event: "$20M Series A", valuation: null, lead: "New Enterprise Associates (NEA)", other_investors: "Northzone, Seedcamp, PSV Tech (existing investors)" }
    ],
    disclosed_traction: [
      { date: "2026-04", metric: "total raised", value: "$26M across all rounds" },
      { date: "2026-04", metric: "customers", value: "Live named customers: Pleo, Santander Leasing, Mercuryo, Phantom, Monta" }
    ],
    qualitative_signal: [
      { date: "2026-04", note: "Repeat-founder pattern with a real prior fintech exit (HelloFlow → Trulioo) — the same credible-repeat-founder signal already noted favorably for Concentrate AI and Rezolv in this tracker." }
    ],
    thesis_fit: "Very high — AI agents sit directly at a regulated compliance decision point (KYC/KYB review and risk rationale generation) inside real banks and fintechs, the exact wedge theses.md defines as winning; founding team combines real fintech/regulatory operating experience with a proven prior exit, matching the thesis's highest-fit scoring cue directly.",
    verdict: "watch",
    verdict_rationale: "Cleanest fintech thesis-fit sourced this cycle alongside Taktile/Casca: named bank and fintech customers, a regulated decision point as the actual product (not a chat layer), and repeat founders with a real prior exit in adjacent compliance tooling — a strong follow-up candidate for a first scored memo in this category.",
    last_updated: "2026-09-02"
  },
  {
    id: "nomic",
    name: "Nomic",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Construction / AEC (code compliance & document intelligence)",
    stage: "Series A (+ 2026 strategic investment)",
    website: "https://www.nomic.ai",
    socials: { twitter: "https://x.com/nomic_ai", linkedin: null },
    founding_team: "Brandon Duderstadt and Andriy Mulyar — co-founders, founded 2021 in New York; originally built open-source AI tooling (GPT4All, Nomic Atlas/Embed) before repositioning the company entirely around AEC-vertical AI starting in 2024.",
    product_wedge: "Domain-specific AI platform for architecture, engineering, and construction firms that grounds agents in a firm's own drawings, specs, and 380+ building codes/standards to automate code-compliance checking, QA/QC review, RFI management, and submittal review — claims up to 80% faster code-compliance checks and up to 12x faster submittal/spec review.",
    funding_history: [
      { date: "2023-07-13", event: "$17M Series A", valuation: 100, lead: "Coatue", other_investors: "Contrary Capital, Betaworks Ventures, SV Angel, Story Ventures, Factorial Capital" },
      { date: "2026-07-29", event: "Strategic investment (amount undisclosed) from Arcadis, entering a long-term commercial partnership", valuation: null, lead: "Arcadis" }
    ],
    disclosed_traction: [
      { date: "2026-07", metric: "pilot scale", value: "6-month pilot across ~150 Arcadis engineers, multiple disciplines/sectors/countries, testing Nomic's agents on drawing review, code compliance, submittal review, RFI research, and BIM coordination, ahead of Arcadis's strategic investment" }
    ],
    qualitative_signal: [
      { date: "2026-07", note: "A real strategic-pivot story: the company built its technical foundation in open-source embeddings/local LLMs (GPT4All has 33,000+ GitHub stars) before repositioning entirely around AEC-vertical AI; Arcadis — a top global AEC engineering firm — chose to invest strategically after a real multi-discipline pilot rather than simply license the product, a stronger validation signal than a VC-only round." }
    ],
    thesis_fit: "High — construction/AEC is an explicit 'open window' vertical theses.md calls out for extra sourcing attention, and the wedge (grounding agents in a firm's own project documents plus codified industry standards) fits the proprietary-data/workflow-ownership pattern the thesis rewards; the Arcadis strategic investment following a real pilot is closer to 'autonomous execution proof' than a typical seed-stage logo mention.",
    verdict: "watch",
    verdict_rationale: "The Arcadis investment is meaningfully different from a typical venture round — it followed a real 6-month, 150-engineer pilot and came from an actual AEC operator, not just a VC — which is rare, credible production validation; the open question is that the company's only disclosed priced round (Series A) predates the AEC pivot by about three years, so a fresh disclosed raise at current scale would sharpen this considerably.",
    last_updated: "2026-09-02"
  },
  {
    id: "earlytrade",
    name: "Earlytrade",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Construction (subcontractor payments / working-capital marketplace layering in agentic AI)",
    stage: "Growth (multiple rounds since 2019)",
    website: "https://earlytrade.com",
    socials: { twitter: "https://x.com/earlytrade", linkedin: "https://linkedin.com/company/earlytrade" },
    founding_team: "Guy Saxelby (CEO, previously scaled digital challenger bank Monese and The Exchange Lab, acquired by WPP) and Piers Symons (COO, ex-ASX data-analytics strategy lead) — co-founders; founded 2018, Australia, expanding into the US since 2024.",
    product_wedge: "Two-sided working-capital marketplace connecting general contractors and subcontractors for early/dynamic payment of invoices — now layering agentic AI on top of that existing marketplace to automate payment-timing and supply-chain-financing decisions, rather than being built AI-native from inception.",
    funding_history: [
      { date: "2019", event: "~$6M early funding round", valuation: null, lead: "unconfirmed" },
      { date: "2022", event: "~$8.9M Series A", valuation: null, lead: "unconfirmed" },
      { date: "2026-06-09", event: "~$10M growth round (round name unconfirmed) to fund US expansion and build agentic AI into the marketplace", valuation: null, lead: "S3 Ventures, Brick & Mortar Ventures (co-led)" }
    ],
    disclosed_traction: [
      { date: "2026-06", metric: "total raised", value: "~$25M across all rounds since 2019" },
      { date: "2026-06", metric: "scale", value: "211,000+ subcontractors in network; $3B+ in early payments facilitated globally; 7x revenue growth since entering the US market in 2024 (company-disclosed)" }
    ],
    qualitative_signal: [
      { date: "2026-06", note: "Investor commentary (S3 Ventures) framed the appeal as Earlytrade already having a live two-sided marketplace for agents to act inside — but the agentic-AI capability itself is newly announced and not yet shipped or measured; today's real, verified traction is the pre-AI payments marketplace, not an AI-native product." }
    ],
    thesis_fit: "Low-moderate — construction is an explicit 'open window' vertical and the underlying marketplace scale is real and well-verified, but the AI layer is a recent addition to an 8-year-old, non-AI-native payments business rather than a ground-up AI-native wedge — closer to the 'feature-level AI bolt-on to existing software' pattern theses.md flags as overhyped for vertical SaaS than to a company that owns its workflow via AI from day one.",
    verdict: "revisit",
    verdict_rationale: "The most verifiably large-scale traction sourced this week (211K+ subcontractors, $3B+ facilitated, 7x US revenue growth) — but it's traction from the pre-AI marketplace business, and the agentic-AI angle that makes this relevant to the thesis is unshipped and unmeasured; revisit once Earlytrade discloses actual agent usage or outcomes rather than scoring the announcement itself as thesis fit.",
    last_updated: "2026-09-02"
  },
  {
    id: "daytona",
    name: "Daytona",
    category: "agent-infrastructure",
    category_label: "Agent Infrastructure",
    subcategory: "Durable execution / agent-native compute sandboxes",
    stage: "Series A",
    website: "https://www.daytona.io",
    socials: { twitter: "https://x.com/daytonaio", linkedin: "https://linkedin.com/company/daytonaio" },
    founding_team: "Ivan Burazin (CEO), Vedran Jukic (CTO), and Goran Draganić (Chief Architect) — co-founders; Burazin previously founded Codeanywhere and was Chief Developer Experience Officer at Infobip. Founded 2023, pivoted from self-hosted dev-environment tooling to agent-native compute infrastructure.",
    product_wedge: "Stateful, composable 'computers' for AI agents — isolated sandboxes (dedicated kernel, filesystem, network stack) that spin up in under 90ms and can be paused, snapshotted, and forked into parallel execution branches, letting agents preserve state across failures and explore multiple paths. Positions itself as the compute/runtime layer, distinct from orchestration or eval tooling.",
    funding_history: [
      { date: "2023-11", event: "$2M pre-seed", valuation: null, lead: "unconfirmed" },
      { date: "2024-06", event: "$5M seed", valuation: null, lead: "Upfront Ventures" },
      { date: "2026-04", event: "$24M Series A", valuation: null, lead: "FirstMark Capital", other_investors: "Pace Capital, Upfront Ventures, E2VC, Darkmode; strategic investment from Datadog and Figma Ventures" }
    ],
    disclosed_traction: [
      { date: "2026-04", metric: "forward revenue run-rate", value: "$1M reached within ~3 months of launching the current product; doubled roughly 6 weeks later (company-disclosed, exact dates not published)" }
    ],
    qualitative_signal: [
      { date: "2026-04", note: "Named customers span early-stage YC startups to Fortune 100s, including LangChain, Turing, Writer, and SambaNova; Datadog and Figma Ventures joined as strategic investors alongside the Series A." }
    ],
    thesis_fit: "High — solves a concrete production problem (stateful, isolated compute for agent execution) that foundation model labs are unlikely to own themselves; open-source-adjacent, developer-led distribution matches the go-to-market theses.md flags as the winning pattern pre-Series B.",
    verdict: "watch",
    verdict_rationale: "Fast, usage-driven revenue growth (self-reported doubling within weeks) plus credible infra-focused strategic backers (Datadog, Figma) support the durable-execution/compute sub-thesis theses.md flags as one of the two agent-infra sub-categories most likely to matter in 3 years. Figures are still small and self-reported — recheck once a disclosed ARR number exists.",
    last_updated: "2026-09-02"
  },
  {
    id: "crosby",
    name: "Crosby",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Legal (AI-native law firm / services-as-software)",
    stage: "Series B",
    website: "https://crosby.ai",
    socials: { twitter: "https://x.com/crosbylegal", linkedin: null },
    founding_team: "Ryan Daniels (CEO) — Stanford JD, ex-Cooley associate, ex-Bain EIR, ex-A.Team General Counsel — and John Sarihan (CTO) — ex-Ramp product leader, Penn M&T. Co-founded 2024.",
    product_wedge: "Operates as an actual two-entity law firm (Crosby Legal PLLC for the legal work, Crosby Legal Inc. for the AI technology) rather than selling software to lawyers — AI drafts and negotiates MSAs/DPAs/NDAs with licensed lawyers in the loop, reviewing a new contract in under an hour. A 'services-as-software' model that replaces outside-counsel spend directly rather than assisting it.",
    funding_history: [
      { date: "2024", event: "$5.8M seed", valuation: null, lead: "Sequoia Capital" },
      { date: "2026-04", event: "$60M Series B", valuation: 400, lead: "Lux Capital, Index Ventures (co-led)", other_investors: "Sequoia Capital, 01 Advisors, Bain Capital Ventures, Elad Gil (angel)" }
    ],
    disclosed_traction: [
      { date: "2025-06", metric: "total negotiated contract volume", value: "$30M" },
      { date: "2026-04", metric: "total negotiated contract volume", value: "$1B" }
    ],
    qualitative_signal: [
      { date: "2026-03", note: "Named customers include Cursor; press framing positions Crosby as 'ditching the billable hour,' distinguishing it from both traditional law firms and copilot-style legal-AI tools." }
    ],
    thesis_fit: "High — legal is an explicitly 'crowded but real' vertical per theses.md; Crosby differentiates by owning the full workflow (delivering the actual legal work product, not just a review tool), which is the wedge theses.md identifies as the one that wins.",
    verdict: "watch",
    verdict_rationale: "Negotiated contract volume grew from $30M to $1B in under a year, and the two-entity law-firm structure is a genuine model innovation rather than a feature bolt-on. Legal is already crowded and richly valued (Harvey is logged here too), so this is a differentiated sub-niche bet rather than a first-mover pick.",
    last_updated: "2026-09-02"
  },
  {
    id: "ivo",
    name: "Ivo",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Legal (contract review / contract intelligence tool)",
    stage: "Series B",
    website: "https://www.ivo.ai",
    socials: { twitter: "https://x.com/heyivoai", linkedin: "https://linkedin.com/company/ivoai" },
    founding_team: "Min-Kyu Jung (CEO/founder) — former corporate lawyer in New Zealand who taught himself to code and built the first version of the product himself. Founded 2021 (originally as 'Latch'), relocated HQ to San Francisco in 2023.",
    product_wedge: "AI-powered contract review and redlining delivered as a Word add-in for in-house legal teams — compares each deal against a company's prior negotiated agreements and auto-detects relationships across a contract library (amendments, restatements, supersessions) without manual tagging. An assistive tool embedded in the legal team's existing workflow, not a replacement for outside counsel.",
    funding_history: [
      { date: "2026-01", event: "$55M Series B", valuation: null, lead: "Blackbird (existing investor)", other_investors: "Costanoa Ventures, Uncork Capital, Fika Ventures, GD1, Icehouse Ventures" }
    ],
    disclosed_traction: [
      { date: "2026-01", metric: "ARR growth since last round", value: "+500%" },
      { date: "2026-01", metric: "customer count growth since last round", value: "+134%" },
      { date: "2026-01", metric: "Fortune 500 adoption growth since last round", value: "+250%" },
      { date: "2026-01", metric: "named customers", value: "Uber, Shopify, Atlassian, Reddit, Canva (hundreds of organizations total)" }
    ],
    qualitative_signal: [
      { date: "2026-01", note: "~60 employees at time of raise; plans to more than triple headcount by year-end." }
    ],
    thesis_fit: "Low-moderate — strong growth, but the product assists lawyers within the existing in-house-counsel workflow rather than owning and executing it end to end; theses.md explicitly flags point solutions like this as prone to commoditization once a platform player (or a full-service competitor like Crosby, also sourced this week) adds the same feature.",
    verdict: "revisit",
    verdict_rationale: "Growth metrics are genuinely strong (500% ARR growth, blue-chip logos including Uber and Canva), but thesis-fit is weaker than category peers Harvey and Crosby — Ivo assists lawyers rather than replacing the work product, the exact pattern theses.md warns gets squeezed by broader platforms over time. Worth rechecking if it expands beyond contract review into fuller workflow ownership.",
    last_updated: "2026-09-02"
  },
  {
    id: "catena-labs",
    name: "Catena Labs",
    category: "ai-native-fintech",
    category_label: "AI-native Fintech",
    subcategory: "Agentic payments / AI-native banking infrastructure",
    stage: "Series A",
    website: "https://catena.com",
    socials: { twitter: "https://x.com/catena_labs", linkedin: "https://linkedin.com/company/catenalabs" },
    founding_team: "Sean Neville (CEO) — co-founder and former co-CEO of Circle, co-created the USDC stablecoin — and Matt Venables (CTO), also a Circle alum. Boston-based; founded 2025.",
    product_wedge: "Building what it describes as the first fully regulated AI-native financial institution — banking rails purpose-built for AI agents to hold funds, make payments, and transact autonomously. Has filed with the U.S. OCC for a national trust bank charter, making the regulatory path itself part of the moat rather than a retrofit onto legacy rails.",
    funding_history: [
      { date: "2025-05", event: "$18M seed", valuation: null, lead: "a16z crypto" },
      { date: "2026-05-20", event: "$30M Series A", valuation: null, lead: "Acrew Capital, a16z crypto (co-led)", other_investors: "Breyer Capital, General Catalyst, QED Investors" }
    ],
    disclosed_traction: [
      { date: "2026-05", metric: "regulatory milestone", value: "Filed application with the OCC for a national trust bank charter in New York (not yet approved as of this writing)" }
    ],
    qualitative_signal: [
      { date: "2026-05", note: "No disclosed revenue, transaction volume, or customer count — company is pre-launch, building regulatory and banking infrastructure ahead of shipping a product." }
    ],
    thesis_fit: "High on paper — agentic payments / agent-first banking is the least-crowded fintech sub-thread theses.md flags as deserving disproportionate sourcing attention, and a real bank-charter filing is a genuine regulatory moat rather than a chat layer over existing rails. Founding team has rare direct experience building regulated financial infrastructure at scale (USDC/Circle).",
    verdict: "watch",
    verdict_rationale: "Best-pedigreed team and most structurally serious regulatory bet sourced this week in the agentic-payments sub-thread theses.md calls out as underweighted — but there is zero disclosed usage or revenue yet, and the bank charter is filed, not granted. Track the charter process and any post-launch traction closely rather than treating this as proven.",
    last_updated: "2026-09-02"
  },
  {
    id: "saris",
    name: "Saris",
    category: "ai-native-fintech",
    category_label: "AI-native Fintech",
    subcategory: "Bank / credit-union back-office & lending workflow automation",
    stage: "Series A",
    website: "https://saris.ai",
    socials: { twitter: null, linkedin: null },
    founding_team: "Danial Jameel (CEO), Alice Dinu, and James Dang — repeat founders who previously built Oohlala Mobile together.",
    product_wedge: "AI agents trained on a specific bank or credit union's existing systems and workflows that execute back-office lending tasks (consumer, mortgage, commercial) autonomously under human supervision, rather than a generic chatbot or copilot. Go-to-market leans on deep integrations with core banking/lending platforms (Fiserv, Encompass, MeridianLink).",
    funding_history: [
      { date: "2026-05-28", event: "$28.8M Series A", valuation: null, lead: "8VC", other_investors: "Audacious Ventures, Homebrew, Btech Consortium, Service Ventures" }
    ],
    disclosed_traction: [
      { date: "2026-05", metric: "lending task automation", value: "up to 70% of consumer/mortgage/commercial lending back-office tasks automated (customer-reported)" },
      { date: "2026-05", metric: "cost reduction", value: "up to 35% operational cost reduction at early bank/credit-union customers" },
      { date: "2026-05", metric: "output growth", value: "more than doubled lending output without adding headcount at early customers" }
    ],
    qualitative_signal: [
      { date: "2026-05", note: "Funding earmarked for deeper integrations with Fiserv, Encompass, and MeridianLink — a distribution-via-core-platform strategy typical of bank back-office vendors." }
    ],
    thesis_fit: "Medium-high — touches a regulated lending workflow at real banks/credit unions with credible customer-reported efficiency numbers, though it reads closer to back-office workflow automation (like Rillet/Poetic, logged as vertical SaaS) than to a company that owns the underwriting/credit decision itself, which is the sharper fintech wedge in theses.md.",
    verdict: "watch",
    verdict_rationale: "Concrete, named efficiency metrics (70% task automation, 35% cost reduction, doubled output) at real regulated financial institutions are exactly the kind of proof point theses.md wants, and the 8VC-led round plus integration-partner strategy (Fiserv, Encompass, MeridianLink) suggest a credible distribution plan. Categorized as fintech given its direct role in lending workflow, but the boundary with vertical-SaaS back-office tooling is genuinely blurry — revisit how autonomous vs. assistive the actual lending decisions are as more detail emerges.",
    last_updated: "2026-09-02"
  },
  {
    id: "structured-ai",
    name: "Structured AI",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Construction / AEC — QA/QC document intelligence",
    stage: "Seed",
    website: "https://getstructured.ai",
    socials: { twitter: null, linkedin: "https://www.linkedin.com/company/getstructured-ai" },
    founding_team: "Raymond Zhao (CEO) — left Goldman Sachs to found the company, Oxford Maths & Stats background; Rahul Thayil (CTO) — previously built Orion, an AI threat-intelligence platform. YC F25 batch.",
    product_wedge: "Proprietary computer-vision/OCR agents that read building codes, standards, and drawings to run QA/QC checks on MEP (mechanical/electrical/plumbing) coordination documents inside the tools engineers already use (Revit, Word, Excel, SharePoint) — targeting construction, a vertical theses.md flags as an 'open window' relative to crowded legal/healthcare.",
    funding_history: [
      { date: "2025 (approx.)", event: "Pre-seed", valuation: null, lead: "unconfirmed", other_investors: "~$1M raised" },
      { date: "2026-06-11", event: "$4.2M Seed", valuation: null, lead: "FCVC", other_investors: "Y Combinator, 20VC, Cherry Ventures, Zero Prime Ventures, Transpose Platform, Sequoia Scout Fund" }
    ],
    disclosed_traction: [
      { date: "2026-06", metric: "case-study result", value: "400+ MEP coordination issues detected in a single 1,000-page drawing set before reaching the jobsite (Syska Hennessy Group case study)" }
    ],
    qualitative_signal: [
      { date: "2026-06", note: "4-year co-development partnership with Syska Hennessy Group (MEP engineering firm) gave the startup direct access to real engineering workflows pre-launch — a credibility template for slow-to-adopt verticals." }
    ],
    thesis_fit: "Medium-high — proprietary computer-vision access to a specific document workflow (MEP QA/QC) in an underexplored, non-crowded vertical (construction), with a real multi-year design partner; but total funding is still only $5M and no ARR or customer count beyond the one named partner is disclosed.",
    verdict: "revisit",
    verdict_rationale: "Same pattern as Build and Brickanta logged earlier: right vertical (construction, an 'open window' per thesis), credible technical wedge and an unusually deep (4-year) design partnership, but still pre-revenue-disclosure at a $4.2M seed with a single named customer — too early to score watch until a paying-customer count or ARR shows up.",
    last_updated: "2026-09-02"
  },
  {
    id: "witnessai",
    name: "WitnessAI",
    category: "agent-infrastructure",
    category_label: "Agent Infrastructure",
    subcategory: "Security / governance (guardrails)",
    stage: "Series B",
    website: "https://witness.ai",
    socials: { twitter: null, linkedin: "https://www.linkedin.com/company/witnessai" },
    founding_team: "Rick Caccia (CEO, co-founder) — ex-Palo Alto Networks, Google, ArcSight, Symantec; co-founded with Gil Spencer and Roger Thornton in 2023.",
    product_wedge: "Single control plane ('Agentic Control') that intercepts traffic between users/agents and LLMs to discover, monitor, govern, and restrict agent behavior at runtime — blocking prompt injection, data leakage, and policy violations across an enterprise's AI estate, not just a single model or app.",
    funding_history: [
      { date: "2024 (approx.)", event: "Seed/launch funding", valuation: null, lead: "unconfirmed", other_investors: "$27.5M raised at launch" },
      { date: "2026-01-13", event: "$58M raised (Series B)", valuation: null, lead: "Sound Ventures", other_investors: "Fin Capital, Qualcomm Ventures, Samsung Ventures, Forgepoint Capital Partners" }
    ],
    disclosed_traction: [
      { date: "2026-01", metric: "ARR growth", value: "500%+ ARR growth in the trailing 12 months" },
      { date: "2026-01", metric: "headcount growth", value: "5x headcount growth in the trailing 12 months" }
    ],
    qualitative_signal: [
      { date: "2026-01", note: "Customers described as among the largest publicly-held enterprises across financial services, utilities, automakers, airlines, retailers, and telcos (names not disclosed)." }
    ],
    thesis_fit: "High — solves a named, concrete production failure mode (ungoverned agent/LLM traffic) with runtime enforcement, not just dashboards; strong disclosed ARR growth and enterprise-scale customer profile.",
    verdict: "watch",
    verdict_rationale: "500%+ ARR growth and a credible enterprise customer base back up a real production problem, but this is now the third agent-guardrails company logged (after Zenity and Onyx Security) — worth tracking as a comp set for how this specific sub-category consolidates rather than assuming all three survive independently.",
    last_updated: "2026-09-02"
  },
  {
    id: "hadrius",
    name: "Hadrius",
    category: "ai-native-fintech",
    category_label: "AI-native Fintech",
    subcategory: "Compliance / regulatory decisioning (financial services)",
    stage: "Series A",
    website: "https://hadrius.com",
    socials: { twitter: "https://x.com/hadriuscomply", linkedin: "https://www.linkedin.com/company/hadrius" },
    founding_team: "Thomas Stewart (CEO, co-founder), Allen Calderwood (CTO, co-founder), Som Mohapatra (COO, co-founder) — YC W23 batch.",
    product_wedge: "AI-native compliance system of record for broker-dealers and RIAs — consolidates marketing review, communications/trade surveillance, and code-of-ethics monitoring into one AI-driven workflow that flags and clears violations directly, rather than a dashboard that assists a human reviewer.",
    funding_history: [
      { date: "2023 (approx.)", event: "Seed (YC W23)", valuation: null, lead: "unconfirmed" },
      { date: "2026-07-16", event: "$27M raised (seed + Series A combined, per company); Series A tranche reported at $22M", valuation: null, lead: "CRV", other_investors: "Y Combinator, Pathlight Ventures, founders of Altruist, Jump AI, FINNY" }
    ],
    disclosed_traction: [
      { date: "2026-07", metric: "customers", value: "500+ financial institutions and investment firms run compliance programs on Hadrius" },
      { date: "2026-07", metric: "false-positive reduction", value: "95% reduction in compliance false positives (customer-reported)" },
      { date: "2026-07", metric: "manual work reduction", value: "70% reduction in manual compliance work; 20+ hours/week saved" }
    ],
    qualitative_signal: [
      { date: "2026-07", note: "Positioning shift from point compliance tool to 'AI-native system of record' for the full compliance lifecycle — a platform ambition beyond the original marketing-review wedge." }
    ],
    thesis_fit: "High — AI sits directly at a regulated decision point (compliance surveillance and clearance) at real broker-dealers/RIAs, not a chat layer; disclosed customer count (500+) and efficiency metrics are dated and concrete.",
    verdict: "watch",
    verdict_rationale: "Clearest fintech thesis-fit sourced this week alongside Saris — real regulated-decision-point automation, a large disclosed customer base for its stage, and dated, specific efficiency claims (95% false-positive reduction, 70% manual-work reduction) rather than vague marketing language.",
    last_updated: "2026-09-02"
  },
  {
    id: "runable",
    name: "Runable",
    category: "agent-infrastructure",
    category_label: "Agent Infrastructure",
    subcategory: "Horizontal agent platform (SMB software + growth operations)",
    stage: "Series A",
    website: "https://runable.com",
    socials: { twitter: null, linkedin: null },
    founding_team: "Umesh Kumar (CEO) and Saksham Sarda (co-founder) — started in 2025 as a browser-automation/web-scraping infra company before pivoting to the current product; Bengaluru-based, ~15-person team.",
    product_wedge: "Single AI agent that both builds software (websites, apps, internal tools, decks) for small businesses and runs growth operations on top of it — ad campaigns across Meta/Google/LinkedIn/TikTok, SEO/AEO, social content, cold outreach — aimed at two-person SMB teams (agencies, consultancies, service businesses).",
    funding_history: [
      { date: "2026-08-26", event: "$21M Series A", valuation: 65, lead: "Susquehanna Venture Capital, Nexus Venture Partners (co-led)", other_investors: "Together Fund, Array VC" }
    ],
    disclosed_traction: [
      { date: "2026-08", metric: "ARR", value: "$2M ARR within 3 weeks of launch (company-reported)" },
      { date: "2026-08", metric: "users", value: "1.5M registered users, mostly 2-person SMB teams across the US, UK, Japan, and Brazil" }
    ],
    qualitative_signal: [
      { date: "2026-08", note: "Explicitly competing against Anthropic, OpenAI, Cursor, Lovable, and Replit in an increasingly crowded generic AI-builder space." }
    ],
    thesis_fit: "Low — this is exactly the 'generic agent builder, no opinion on a specific failure mode' pattern theses.md flags as overhyped: horizontal, not solving one named production problem, competing on breadth and UI polish against much better-capitalized labs and coding platforms.",
    verdict: "pass",
    verdict_rationale: "Real early revenue and user numbers, but the product is a horizontal 'do everything for my small business' agent rather than infrastructure solving a specific durable-execution/eval/gateway problem — the same overhyped pattern already passed on with 8090 and Wonderful, and it's entering a field with far deeper-pocketed competitors (Anthropic, OpenAI, Lovable, Replit).",
    last_updated: "2026-09-02"
  },
  {
    id: "alan",
    name: "Alan",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Healthcare / health insurance (full-stack AI-native carrier)",
    stage: "Growth (Series G)",
    website: "https://alan.com",
    socials: { twitter: null, linkedin: "https://www.linkedin.com/company/alan-france" },
    founding_team: "Jean-Charles Samuelian-Werve (CEO, co-founder) — previously co-founded Expliseat (aircraft seating) and was an early co-founder involved with Mistral AI; company founded 2016. LinkedIn for Samuelian-Werve unconfirmed (multiple mismatched profiles found in search).",
    product_wedge: "Full-stack European health insurer ('prevention insurance') combining health coverage, care navigation, and an AI-powered health assistant in one platform, positioned to keep members healthy rather than only pay claims after the fact — takes on insurance risk directly rather than selling software to incumbent insurers.",
    funding_history: [
      { date: "2026-06-25", event: "€480M raised (~$550M), Series G", valuation: 6300, lead: "Prosus", other_investors: "Teachers' Venture Growth, Index Ventures, Dara Holdings" }
    ],
    disclosed_traction: [
      { date: "2026-Q1", metric: "ARR", value: "€800M+ ARR, +53% YoY" },
      { date: "2026-Q1", metric: "members", value: "1.1M+ members across France, Spain, Belgium, Canada; 37,000+ business customers; profitable in France" }
    ],
    qualitative_signal: [
      { date: "2026-06", note: "Framing shift from 'health insurer' to 'prevention insurance' / AI health assistant platform as the core growth narrative for the new raise." }
    ],
    thesis_fit: "Low-medium — the AI health assistant and prevention-navigation layer is a real product surface, but Alan is fundamentally a licensed insurance carrier bearing risk directly (like Corgi Insurance, logged earlier as a weaker fintech-thesis fit for the same reason) rather than an AI-native software vendor with a technical moat; disclosed materials emphasize the insurance/prevention business model far more than any specific AI-native architecture advantage over incumbents.",
    verdict: "pass",
    verdict_rationale: "Alan is an important comp to track as Europe's health-insurance-AI bellwether (€6.3B valuation, €800M+ ARR, profitable), but at this scale and with 'AI-native' reading more like a feature layer on a decade-old insurance business than the from-inception architecture edge theses.md is looking for, it doesn't fit the tracker's ground-floor/thesis-fit mandate — logging it mainly as a scale/valuation reference point, not a pick.",
    last_updated: "2026-09-02"
  },
  {
    id: "cambio",
    name: "Cambio",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Commercial real estate (capital planning / compliance / retrofit strategy)",
    stage: "Series A",
    website: "https://cambio.ai",
    socials: { twitter: null, linkedin: "https://linkedin.com/company/cambioai" },
    founding_team: "Leia de Guzman (co-founder, ex-Oxford Properties Group and OMERS) and Stephanie Grayson (co-founder, ex-KKR) — both institutional CRE operators who met while completing masters degrees at Stanford; founded 2022.",
    product_wedge: "AI-native commercial real estate operations platform that ingests unstructured building documents plus utility/performance data and uses agentic AI to generate priority-ranked, investment-grade capital planning, compliance, and retrofit recommendations — compressing work that took months into minutes for institutional owners and asset managers.",
    funding_history: [
      { date: "2026-01-22", event: "$18M Series A", valuation: 100, lead: "Maverick Ventures", other_investors: "Y Combinator, Adverb Ventures, Peterson Ventures; angels from Procore, OpenAI, Anthropic, Vanta, Vercel, ServiceNow, Notion, Amplitude" }
    ],
    disclosed_traction: [
      { date: "2026-01", metric: "customers", value: "Principal Real Estate, Nuveen Real Estate, BGO, LaSalle Investment Management, Oxford Properties Group, Madison International Realty, Beacon Capital Partners; deployed in 35+ countries during stealth" },
      { date: "2026-01", metric: "disclosed outcome", value: "Nuveen identified $9.2M in energy cost savings across its affordable housing portfolio using Cambio (company-disclosed)" }
    ],
    qualitative_signal: [
      { date: "2026-01", note: "Founders are institutional CRE operators (ex-Oxford Properties/OMERS, ex-KKR) rather than pure technologists — the domain-operator-plus-AI founding pattern theses.md flags as higher-fit; angel investors include operators from Procore, OpenAI, and Anthropic." }
    ],
    thesis_fit: "High — owns the capital-planning/compliance workflow on proprietary building performance data for institutional CRE owners, with a real dated customer outcome ($9.2M in disclosed energy savings for Nuveen) rather than a demo; real estate/CRE sits adjacent to the construction/infrastructure 'open window' verticals theses.md calls out for extra sourcing attention.",
    verdict: "watch",
    verdict_rationale: "Rare combination at Series A: named blue-chip institutional customers, a concrete dated dollar outcome, and a domain-operator founding team (ex-Oxford Properties, ex-KKR) rather than pure technologists — best-evidenced pick in this week's batch.",
    last_updated: "2026-09-02"
  },
  {
    id: "lio",
    name: "Lio",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Procurement / enterprise purchasing operations",
    stage: "Series A",
    website: "https://lio.ai",
    socials: { twitter: null, linkedin: "https://linkedin.com/company/lio-ai" },
    founding_team: "Vladimir Keil (CEO, repeat founder — two prior startups including AI company Gabriel, which partnered with Germany's federal police) with co-founders Lukas Heinzmann, Matty Driesnack, and David Köthnig; team includes engineers with Silicon Valley and SAP backgrounds. Formerly branded askLio; founded 2023.",
    product_wedge: "Multi-agent 'AI procurement workforce' that runs the full purchase-request lifecycle end to end for enterprises — vendor research, quote analysis, negotiation, approvals, vendor onboarding, and order placement directly into ERP/contract systems — rather than assisting a human procurement team on a single step.",
    funding_history: [
      { date: "2026-03-05", event: "$30M Series A (total raised to date: $33M)", valuation: null, lead: "Andreessen Horowitz (a16z)", other_investors: "SV Angels, Harry Stebbings, Y Combinator" }
    ],
    disclosed_traction: [
      { date: "2026-03", metric: "customers", value: "Dozens of Global 2000/Fortune 500 companies incl. Munich Re, Brose, Novozymes, Walmart, Schaeffler; manages billions of dollars in enterprise spend" },
      { date: "2026-03", metric: "efficiency (company-disclosed)", value: "95% adoption rate, 85% reduction in manual work, 10% incremental savings, 100% customer retention; one global industrial manufacturer automated 75% of outsourced procurement work in 6 months" }
    ],
    qualitative_signal: [
      { date: "2026-03", note: "Market framing emphasizes that enterprises spend ~$180B/year on procurement labor vs. ~$10B on procurement software — a labor-replacement thesis, not a software-upsell one." }
    ],
    thesis_fit: "Moderate-high — owns the full purchase-to-order workflow with genuine autonomous execution (not a copilot) and real named Fortune 500 customers, fitting the pattern theses.md rewards; but procurement isn't one of the vertical names theses.md explicitly flags as an 'open window,' and the round's efficiency statistics (95%/85%/100%) are company-disclosed superlatives that read like fundraising marketing rather than audited metrics.",
    verdict: "watch",
    verdict_rationale: "Named Fortune 500/Global 2000 customers, a credible a16z-led round, and real full-workflow autonomous execution support a watch — but the cluster of round-number efficiency claims is unverified and worth discounting until independently corroborated.",
    last_updated: "2026-09-02"
  },
  {
    id: "baseten",
    name: "Baseten",
    category: "agent-infrastructure",
    category_label: "Agent Infrastructure",
    subcategory: "Inference / cost-latency infrastructure",
    stage: "Series F",
    website: "https://baseten.co",
    socials: { twitter: "https://x.com/basetenco", linkedin: "https://linkedin.com/company/baseten" },
    founding_team: "Tuhin Srivastava (CEO), Amir Haghighat (CTO), Phil Howes (Chief Scientist), and Pankaj Gupta — co-founders; founded 2019 to address the difficulty of deploying and scaling ML systems in production.",
    product_wedge: "Proprietary inference stack and infrastructure for deploying and serving AI models (including agent workloads) at production scale — global availability, 99.99% uptime, and cost/latency optimization across open and proprietary models — positioned as the contested infrastructure layer between model labs and applications as usage shifts from training to serving.",
    funding_history: [
      { date: "2026-01-20", event: "$300M Series E", valuation: 5000, lead: "IVP, CapitalG (co-led)", other_investors: "01A, Altimeter, Battery Ventures, BOND, BoxGroup, Blackbird Ventures, Conviction, Greylock, NVIDIA" },
      { date: "2026-06-22", event: "$1.5B Series F", valuation: 13000, lead: "Altimeter Capital, Conviction, Spark Capital (co-led)", other_investors: "Sands Capital, Wellington Management (co-led)" }
    ],
    disclosed_traction: [
      { date: "2026-03", metric: "annualized revenue run rate", value: "~$600M, 20x YoY revenue growth" },
      { date: "2026-06", metric: "usage", value: "1B+ inference calls/day; inference volume grew 40x YoY" }
    ],
    qualitative_signal: [
      { date: "2026-06", note: "Two mega-rounds in 5 months ($300M Series E in Jan, $1.5B Series F in Jun) — valuation roughly 2.6x in that window; explicitly framed around inference becoming 'AI's most contested infrastructure layer' as enterprises move from training to production serving." }
    ],
    thesis_fit: "High — squarely the 'cost/latency control at scale' wedge theses.md names as one of the real agent-infra gaps the foundation labs won't solve themselves, backed by real, large-scale, dated usage (1B+ daily inference calls, 20x YoY revenue growth); more horizontal ML-serving infra than an agent-only durable-execution play, a modest gap against the thesis's 'systems software for a new runtime' framing.",
    verdict: "watch",
    verdict_rationale: "Real, audited-scale usage and revenue growth prove the cost/latency-control problem is genuine and large — but at a $13B valuation and Series F, this is a bellwether/comp for the inference-infra layer (same caveat as Temporal in durable execution), not a ground-floor pick.",
    last_updated: "2026-09-02"
  },
  {
    id: "arca",
    name: "Arca",
    category: "ai-native-fintech",
    category_label: "AI-native Fintech",
    subcategory: "Wealth management / advisory",
    stage: "Series A",
    website: "https://arcawealth.ai",
    socials: { twitter: null, linkedin: "https://linkedin.com/company/arcafinance" },
    founding_team: "Rron Rexha (founder/CEO) — immigrant from Kosovo, ex-product leader at Plaid, Google, and Cadre, master's in engineering from Penn; founded 2025, Bethesda, MD. Team includes hires from Stripe, Ramp, Plaid, Rippling, and Glean.",
    product_wedge: "AI-native RIA platform that pairs every client with a human financial advisor plus a coordinated set of AI agents monitoring emails, calls, documents, market activity, and news across investment management, retirement, tax, estate, equity comp, and business-exit planning — automating back-office and repetitive work rather than replacing the advisor.",
    funding_history: [
      { date: "2025 (approx.)", event: "$15.5M Seed", valuation: null, lead: "Venrock" },
      { date: "2026-06-24", event: "$48.5M Series A (total raised: $64M)", valuation: null, lead: "General Catalyst", other_investors: "Index Ventures, Venrock" }
    ],
    disclosed_traction: [
      { date: "2026-06", metric: "AUM", value: "$1B+ in client assets, 28 employees" }
    ],
    qualitative_signal: [
      { date: "2026-06", note: "Trade press coverage (RIABiz) reports Arca's $1B+ in assets came primarily through acquiring existing RIA books (seeded via Granite Bay Wealth Management, then acquired ~$682M Sandbox Financial Partners) rather than organic AI-driven client growth, and quotes an anonymous industry source stating there is 'little to no organically AI-generated AUM yet' — a material counterpoint to the AI-native growth narrative in the raise announcement." }
    ],
    thesis_fit: "Moderate — real disclosed AUM and a credible team/board, but this is advisor-augmentation (AI assists a human advisor on back-office work) rather than AI executing at a regulated decision point (underwriting, risk, trade execution) that theses.md defines as the winning fintech wedge; independent reporting also questions how much of the AUM and growth is genuinely AI-driven versus acquired via RIA rollups.",
    verdict: "revisit",
    verdict_rationale: "Strong team and real scale ($1B+ AUM), but the 'AI-native' framing is contested by trade press reporting that most growth came from acquisitions rather than organic AI-driven traction, and the product is assistive rather than decision-execution — same weaker-fit pattern already flagged for LinqAlpha; revisit once organic, AI-attributable growth is disclosed separately from rollup AUM.",
    last_updated: "2026-09-02"
  },
  {
    id: "grace-investment-machine",
    name: "Grace Investment Machine",
    category: "ai-native-fintech",
    category_label: "AI-native Fintech",
    subcategory: "Agentic trading / proprietary asset management",
    stage: "Series A",
    website: "https://graceim.ai",
    socials: { twitter: null, linkedin: "https://linkedin.com/company/grace-investment-machine" },
    founding_team: "Jiahao Xu (CEO, ex-investor at Neumann Advisors and Wuyuan Capital, 10+ years in primary/secondary capital markets) and Qi Liu (co-founder, assistant professor of computer science at the University of Hong Kong, Oxford CS PhD, ex-DeepMind and Meta AI researcher); founded July 2025, Beijing/Shanghai.",
    product_wedge: "Multi-agent 'CogAlpha' architecture — a seven-layer agent system that generates, tests, and refines investment hypotheses from market data — moving from research/backtesting into live deployment of AI-driven trading strategies across multiple asset classes ('Agentic Investing Lab' positioning).",
    funding_history: [
      { date: "2025-07", event: "Company founded with initial backing", valuation: null, lead: "5Y Capital, SAIF Partners, Wuyuan Capital" },
      { date: "2026-06", event: "Angel round", valuation: null, lead: "SAIF Partners" },
      { date: "2026-07-09", event: "$20M Series A (total raised to date: $30M+ across 3 rounds in first year)", valuation: null, lead: "Hony Capital + unnamed US venture firm (co-led)", other_investors: "IDG Capital, Monolith Capital (repeat)" }
    ],
    disclosed_traction: [
      { date: "2026-07", metric: "traction", value: "No AUM, performance track record, or regulatory registration disclosed; company states it is moving from research into 'live validation' of AI-driven strategies (company-disclosed, not independently verified). Research on its CogAlpha architecture was accepted at ACL 2026." }
    ],
    qualitative_signal: [
      { date: "2026-07", note: "Company appears to be building and running its own proprietary AI-driven trading strategies rather than selling execution/brokerage infrastructure to other regulated institutions — a structurally different business than infra plays like Alpaca." }
    ],
    thesis_fit: "Low — theses.md's winning fintech wedge is AI embedded at a regulated decision point inside infrastructure other institutions integrate (per Taktile, Casca, Alpaca); GIM instead reads as a proprietary trading/asset-management operation running its own strategies, closer to a quant fund than an infrastructure vendor, with no disclosed AUM, returns, or regulatory status to evaluate the underlying claims.",
    verdict: "pass",
    verdict_rationale: "Fast repeat fundraising (3 rounds in its first year) and a research-credible co-founder (ex-DeepMind/Meta AI, Oxford PhD) are real signals, but this is structurally a proprietary trading shop rather than the fintech software/infrastructure category theses.md is scoring, and zero disclosed AUM, returns, or regulatory registration makes the 'live execution' claims unverifiable — logged for visibility into the agentic-trading space, not as a pick.",
    last_updated: "2026-09-02"
  },
  {
    id: "air-security",
    name: "AIR",
    category: "agent-infrastructure",
    category_label: "Agent Infrastructure",
    subcategory: "Security / governance (agent software-supply-chain vetting)",
    stage: "Seed",
    website: "https://www.air.security",
    socials: { twitter: null, linkedin: null },
    founding_team: "Yair Saban (CEO) and Niv Hoffman (CTO), both veterans of Israel's Unit 8200 intelligence corps; founded February 2026. Ryan Knisley, former CISO of Disney and Costco, joined as Chief Strategy Officer.",
    product_wedge: "Discovers AI agents running inside a company, continuously vets the skills/tools/MCP servers those agents pull in against a whitelist, and blocks agent interactions with sources that fail security review — closer to software-supply-chain scanning (SCA/SBOM) applied to agent skills than to general runtime guardrails/DLP.",
    funding_history: [
      { date: "2026-06", event: "Seed 1: $10M", valuation: null, lead: "Sequoia Capital" },
      { date: "2026-09-01", event: "Seed 2: $40M (total seed: $50M, publicly announced)", valuation: null, lead: "Greenoaks Capital", other_investors: "Swish, Netz, and angels incl. Cognition president Zach Frankel, Wiz co-founder Yinon Costica, Eon co-founder Ofir Ehrlich, Anne Neuberger, Clay co-founder Varun Anand" }
    ],
    disclosed_traction: [
      { date: "2026-09", metric: "customers", value: "20+ customers, ~25% large enterprise, strongest demand in financial services and pharma" },
      { date: "2026-09", metric: "research finding", value: "Found 17,800+ public AI agent add-ons relying on untrusted external instruction sources; company reports filtering ~27% of discovered skills/add-ons as unsafe" }
    ],
    qualitative_signal: [
      { date: "2026-09-01", note: "Emerged from stealth with $50M seed and a named enterprise-security hire (ex-Disney/Costco CISO) — six months old at announcement." }
    ],
    thesis_fit: "High — solves a specific, named production failure mode (unvetted third-party agent skills/MCP servers as a supply-chain attack surface) distinct from the broader runtime-governance framing of Zenity/Onyx Security/WitnessAI already logged; elite security-founder background and real early enterprise usage support that the problem is concrete, not hypothetical.",
    verdict: "watch",
    verdict_rationale: "Freshest and most technically differentiated entrant in the growing agent-security cluster — a distinct supply-chain-vetting wedge rather than a fourth generic guardrails product — backed by top-tier investors and a credible security pedigree; worth tracking alongside Zenity/Onyx/WitnessAI as the sub-category's newest and narrowest-scoped player.",
    last_updated: "2026-09-07"
  },
  {
    id: "rebar",
    name: "Rebar",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Construction (HVAC/electrical/plumbing estimating & quoting)",
    stage: "Series A",
    website: "https://www.withrebar.ai",
    socials: { twitter: null, linkedin: null },
    founding_team: "Evan Brown (CEO/co-founder) — 5+ years as an HVAC estimator and sales engineer at Johnson Barrow/DMG Corp before founding; Andrew Schwartz (co-founder). Founded October 2024, New York.",
    product_wedge: "Proprietary computer-vision models read construction blueprints and spec books, automatically identify/categorize/count HVAC (and electrical/plumbing) equipment, and generate a bill of materials plus a quote 60-70% faster than manual estimating — owns the bid/quote step of the commercial HVAC-supplier workflow.",
    funding_history: [
      { date: "2026-03", event: "$14M Series A", valuation: null, lead: "Prudence", other_investors: "Zero Infinity Partners, Founder Collective, Villain Capital, Optimist Ventures" }
    ],
    disclosed_traction: [
      { date: "2026-03", metric: "customers", value: "40 clients (7 of whom are also investors)" },
      { date: "2026-03", metric: "ARR growth", value: "Doubled annual recurring revenue in the first six weeks of 2026" },
      { date: "2026-03", metric: "win-rate signal", value: "Early customer conversations suggest proposal win rates could rise ~2-3x vs. a historical 5-10% baseline (company-reported, not yet independently verified)" }
    ],
    qualitative_signal: [
      { date: "2026-03", note: "Founder is a 5-year HVAC-estimator domain operator building the exact founder profile theses.md flags as the strongest indicator for this vertical." }
    ],
    thesis_fit: "High — construction is one of theses.md's named 'open window' verticals; Rebar owns a concrete, data-rich workflow step (blueprint-to-quote) with proprietary computer-vision extraction as the moat, a domain-operator founding team, and fast disclosed ARR growth plus a customer base that includes its own investors.",
    verdict: "watch",
    verdict_rationale: "Best-evidenced pick sourced this week — real doubled ARR, a genuine domain-expert founder, and paying customers who also chose to invest — in a vertical theses.md specifically calls out as underexplored relative to legal/healthcare/customer support.",
    last_updated: "2026-09-07"
  },
  {
    id: "kita",
    name: "Kita",
    category: "ai-native-fintech",
    category_label: "AI-native Fintech",
    subcategory: "Credit underwriting (emerging-markets / informal-income borrowers)",
    stage: "Seed",
    website: "https://www.kita.ai",
    socials: { twitter: null, linkedin: "https://linkedin.com/company/kitaai" },
    founding_team: "Carmel Limcaoco (Manila-born repeat founder, ex-Apple product) and Rhea Malhotra (co-founder) — met before Stanford; founded 2025, San Francisco. First AI startup built specifically for the Philippines accepted into Y Combinator (Winter 2026 batch).",
    product_wedge: "AI-native underwriting stack that turns messy, informal borrower documentation (photos, scans, screenshots of payslips, e-wallet records, invoices) into decision-ready credit-risk files for lenders — targeting underbanked borrowers with real but informal income that traditional bureau-based credit models miss, with human oversight retained for final credit decisions.",
    funding_history: [
      { date: "2026-08-19", event: "$4.5M Seed", valuation: null, lead: "BoxGroup", other_investors: "Y Combinator, Golden Gate Ventures, BEENEXT, Kaya Founders, U.S. News Digital Ventures, Apex Star Capital (Xiaomi co-founder Lin Bin's family office); strategic angels Shivani Siroya (founder, Tala) and Lisa Gokongwei-Cheng" }
    ],
    disclosed_traction: [
      { date: "2026-08", metric: "loan volume processed", value: "$130M+ across lenders in the Philippines, Indonesia, Mexico, and the US in the five months before the seed round" }
    ],
    qualitative_signal: [
      { date: "2026-08-19", note: "Personal angel investment from Shivani Siroya, founder of Tala (a decade-long incumbent in emerging-market alternative credit scoring) — a credible domain-expert validation signal." }
    ],
    thesis_fit: "High — AI sits directly at the regulated underwriting decision, targets a data problem (informal-income documentation) that incumbent bureau-based models structurally can't solve, and has real dated loan-volume traction plus a strategic angel who is a category veteran; a distinct emerging-market/informal-income niche from Taktile's and Casca's more traditional bank-underwriting focus.",
    verdict: "watch",
    verdict_rationale: "Cleanest regulated-decision-point fintech fit sourced this week — concrete, dated loan-volume traction ($130M in 5 months) and a rare credible strategic angel (Tala's founder) back up the underwriting-at-the-decision-point thesis; still seed-stage and pre-scale, but the earliest-stage 'watch' in the batch with real numbers behind it.",
    last_updated: "2026-09-07"
  },
  {
    id: "naive",
    name: "Naïve",
    category: "agent-infrastructure",
    category_label: "Agent Infrastructure",
    subcategory: "Horizontal agent platform (autonomous-company infrastructure)",
    stage: "Series A",
    website: "https://usenaive.ai",
    socials: { twitter: "https://x.com/usenaive", linkedin: "https://linkedin.com/company/usenaive" },
    founding_team: "Sean Dorje (CEO) and Dennis Zax — both 20-year-old UC Berkeley dropouts who have worked together since age 14.",
    product_wedge: "Packages payments, email, phone numbers, cloud infrastructure, storage, and LLC incorporation behind a single API so AI agents (invoked from tools like Cursor, Claude Code, or Codex) can autonomously set up and operate a business, each with its own bank account, credentials, and compute.",
    funding_history: [
      { date: "2026-08", event: "$28.5M Series A (total raised: ~$32M)", valuation: null, lead: "Nexus Venture Partners", other_investors: "Y Combinator, Liquid 2 Ventures, Zetta Venture Partners, angels Gokul Rajaram, JD Sherman (ex-HubSpot COO), Tim Zheng (Apollo.io co-founder)" }
    ],
    disclosed_traction: [
      { date: "2026-08", metric: "customers", value: "30,000+ developer customers within months of launch" },
      { date: "2026-08", metric: "ARR growth", value: "Scaled annual run-rate revenue 10x to the low-double-digit millions over six months (company-reported)" }
    ],
    qualitative_signal: [
      { date: "2026-09", note: "An independent investigation (not-so-naive.vercel.app) alleges Naive's product is an unattributed fork of Paperclip, a 41K-GitHub-star open-source agent-orchestration project under an MIT license — citing 71+ leftover 'paperclip' strings/paths in Naive's production JS bundle and no attribution anywhere on Naive's site, ToS, or YC listing. Not yet independently confirmed by major press; treated here as an allegation, not an established fact." }
    ],
    thesis_fit: "Low — this is the horizontal 'build-your-own-agent'/'agent builder with no opinion on a specific failure mode' pattern theses.md explicitly names as overhyped, the same pattern already flagged for 8090, Wonderful, and Runable; real revenue growth doesn't change that it's breadth-first infra rather than a solved, named production problem.",
    verdict: "pass",
    verdict_rationale: "Genuine ARR growth and customer count don't offset a weak thesis fit that matches a pattern already passed on three times this year, and an unresolved (if unverified-by-major-press) allegation that the core product is an unattributed fork of an open-source project is a real integrity red flag on top of that — logged for visibility, not as a pick.",
    last_updated: "2026-09-07"
  },
  {
    id: "gimlet-labs",
    name: "Gimlet Labs",
    category: "agent-infrastructure",
    category_label: "Agent Infrastructure",
    subcategory: "Inference infrastructure / cost-latency control",
    stage: "Series B",
    website: "https://gimletlabs.ai",
    socials: { twitter: "https://x.com/gimletlabs", linkedin: "https://linkedin.com/company/gimletlabs" },
    founding_team: "Zain Asgar (co-founder/CEO) — PhD Stanford EE (GPU energy modeling), ex-Google AI (work became Google Lens), founded Pixie Labs (Kubernetes-native observability, acquired by New Relic in 2020); co-founders Michelle Nguyen, Omid Azizi, Natalie Serrino, James Bartlett. Spun out of a Stanford research project; founded 2023, San Francisco.",
    product_wedge: "Multi-silicon inference software that disaggregates AI models so each phase of inference runs on the most appropriate chip (NVIDIA, AMD, Intel, Arm, Cerebras, d-Matrix), cutting latency and cost for agentic workloads — offered as a managed cloud (Gimlet Cloud) or self-hosted in customer environments.",
    funding_history: [
      { date: "2026-03", event: "$80M Series A", valuation: null, lead: "unconfirmed" },
      { date: "2026-09-04", event: "$300M Series B", valuation: 3000, lead: "a16z", other_investors: "Arm, M12 (Microsoft), Sapphire Ventures, Menlo Ventures, Factory" }
    ],
    disclosed_traction: [
      { date: "2026-03", metric: "customer growth", value: "Tripled customer base; added one of the top-3 frontier labs and one of the top-3 hyperscalers as customers (company-reported)" },
      { date: "2026-09", metric: "contracted revenue", value: "\"Billions of dollars\" in contracted revenue for Gimlet Cloud (company-reported, unaudited); scaling to hundreds of megawatts of managed heterogeneous infrastructure" }
    ],
    qualitative_signal: [
      { date: "2026-09-04", note: "$300M Series B at a $3B valuation just six months after an $80M Series A — one of the fastest valuation step-ups in the agent-infra category this year." }
    ],
    thesis_fit: "High — solves a concrete, named production problem (inference cost/latency across heterogeneous silicon for agentic workloads) rather than a generic wrapper; founding team has deep systems pedigree (Pixie Labs exit, Google AI).",
    verdict: "watch",
    verdict_rationale: "Genuinely differentiated technical wedge (multi-silicon disaggregated inference) with credible hyperscaler/frontier-lab traction and an elite systems team, but the valuation has already stepped up 3-4x in six months to $3B — enters the tracker as a late-stage-adjacent comp to Baseten (also inference infra, already logged) rather than a ground-floor pick.",
    last_updated: "2026-09-14"
  },
  {
    id: "norm-ai",
    name: "Norm Ai",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Legal / regulatory compliance",
    stage: "Series C",
    website: "https://norm.ai",
    socials: { twitter: "https://x.com/normativeai", linkedin: "https://linkedin.com/company/normative-ai" },
    founding_team: "John Nay (founder/CEO) — AI-and-law researcher with Stanford affiliation, ex-adjunct professor at NYU teaching generative AI to law students; previously CEO of Brooklyn Artificial Intelligence (AI-powered investment software, acquired by Nuveen). Founded Norm Ai in 2022/2023, New York City.",
    product_wedge: "'Agentic law' platform — Regulatory AI Agents that interpret regulatory rules, monitor compliance in real time, and govern how other AI systems operate, sold to Chief Compliance Officers; also runs Norm Law, an AI-native law firm where the company's own agents (supervised by human attorneys) deliver outcome-priced legal services instead of billing hourly. Flagship compliance agent for Microsoft 365 Copilot launched May 2026.",
    funding_history: [
      { date: "2024", event: "$11.1M raised (stealth-exit round)", valuation: null, lead: "unconfirmed" },
      { date: "2026-07-07", event: "$120M Series C", valuation: 1200, lead: "Khosla Ventures", other_investors: "Blackstone, Bain Capital Ventures, Coatue, Vanguard, New York Life, TIAA, Fenwick LLP" }
    ],
    disclosed_traction: [
      { date: "2026-07", metric: "total raised", value: "$267M+ since founding (under 3 years)" },
      { date: "2026-05", metric: "product launch", value: "Compliance agent built for Microsoft 365 Copilot" }
    ],
    qualitative_signal: [
      { date: "2026-07-07", note: "Hit unicorn valuation ($1.2B) in under 3 years; investor list includes major regulated-industry LPs (New York Life, TIAA, Blackstone) — a signal of institutional buy-in from the exact regulated customer base it targets." }
    ],
    thesis_fit: "High — AI sits directly at a regulated decision point (compliance monitoring/governance), with autonomous execution (agents draft and file, supervised rather than merely assistive) and a proprietary-data moat forming via Norm Law's own case outcomes.",
    verdict: "watch",
    verdict_rationale: "Real differentiation from the broader legal-AI pack — compliance officers, not just legal ops, are the buyer — plus blue-chip regulated-industry backers, but this is now the 4th legal-adjacent company in the tracker (after Harvey, Crosby, Ivo); track as the compliance-specific sub-niche pick, not a second bet on generic legal AI.",
    last_updated: "2026-09-14"
  },
  {
    id: "adonis",
    name: "Adonis",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Healthcare — revenue cycle management",
    stage: "Series C",
    website: "https://adonis.io",
    socials: { twitter: "https://x.com/adonisrcm", linkedin: "https://linkedin.com/company/adonis-technologies" },
    founding_team: "Akash Magoon (co-founder/CEO) and Aman Magoon (co-founder/CPO) — brothers; both previously co-founded Nayya (AI platform for insurance personalization), and Akash also worked at Enigma and Cedar. Founded Adonis in 2022 after their prior company gave them insight into how health insurers evaluate claims.",
    product_wedge: "AI-powered orchestration platform combining intelligence tools and AI agents to proactively identify revenue-cycle problems, recommend actions, and autonomously move healthcare claims toward resolution — not just flag denials after the fact.",
    funding_history: [
      { date: "2022-10", event: "$5.6M Seed", valuation: null, lead: "unconfirmed" },
      { date: "2023-05", event: "$17.3M Series A", valuation: null, lead: "General Catalyst" },
      { date: "2024-06", event: "$31M Series B", valuation: null, lead: "Point72 Private Investments", other_investors: "Kin Ventures, General Catalyst, Bling Capital, Max Ventures" },
      { date: "2026-03", event: "$40M Series C (total raised: $95M+)", valuation: null, lead: "Quadrille Capital", other_investors: "General Catalyst, Bling Capital" }
    ],
    disclosed_traction: [
      { date: "2026-03", metric: "revenue growth", value: "More than 4x revenue growth in 2025" },
      { date: "2026-03", metric: "net revenue retention", value: ">130%" },
      { date: "2026-03", metric: "customers", value: "Mount Sinai Health System, Baptist Health South Florida, AdventHealth, ApolloMD" }
    ],
    qualitative_signal: [
      { date: "2026-03", note: "Fourth priced round in under 4 years (seed through Series C), each led by a different investor — steady up-round cadence rather than one outsized speculative raise." }
    ],
    thesis_fit: "High — proprietary claims/payer data and workflow access a horizontal platform can't easily replicate, evidence of autonomous execution (agents move claims to resolution, not just assistive flagging), and fast, disclosed revenue growth with named blue-chip health-system customers.",
    verdict: "watch",
    verdict_rationale: "Best-evidenced pick this batch on dated, named-customer traction (4x revenue growth, >130% NRR, Mount Sinai/AdventHealth), and RCM/denial-management is a distinct sub-niche from the clinical/patient-access vertical-SaaS healthcare picks already logged (Bunkerhill Health, Assort Health) — real workflow ownership, not a copilot bolt-on.",
    last_updated: "2026-09-14"
  },
  {
    id: "flagright",
    name: "Flagright",
    category: "ai-native-fintech",
    category_label: "AI-native Fintech",
    subcategory: "AML / financial-crime compliance",
    stage: "Series A",
    website: "https://flagright.com",
    socials: { twitter: "https://x.com/FlagrightHQ", linkedin: "https://linkedin.com/company/flagright" },
    founding_team: "Baran Ozkan (co-founder/CEO) and a co-founder referred to publicly only as \"Madhu\" (surname unconfirmed) — Y Combinator-backed.",
    product_wedge: "'AI operating system for financial crime compliance' — unifies transaction monitoring, watchlist screening, dynamic risk scoring, case management, AI forensics, and audit-ready governance workflows into one explainable-AI platform with sub-second APIs.",
    funding_history: [
      { date: "2026-06-17", event: "$12.5M Series A", valuation: null, lead: "Infinity Ventures", other_investors: "Sella, Frontline, Y Combinator" }
    ],
    disclosed_traction: [
      { date: "2026-06", metric: "customers", value: "100+ financial institutions across 30+ countries" },
      { date: "2026-06", metric: "false-positive reduction", value: "Up to 93% fewer false positives (customer-reported)" },
      { date: "2026-06", metric: "compliance cost reduction", value: "Up to 80% lower compliance costs (customer-reported)" }
    ],
    qualitative_signal: [
      { date: "2026-06", note: "Lead investor Infinity Ventures' partners previously led strategic investments/acquisitions at PayPal (Plaid, Venmo, Braintree deals) — relevant domain-specific backing, though a small fund relative to Flagright's larger-name peers' investors." }
    ],
    thesis_fit: "Moderate — AI sits at a regulated decision point (transaction monitoring/screening/case management), not a thin chat layer, but the sub-niche (AML/KYC/fraud compliance) is now the single most crowded corner of the fintech list, and no disclosed differentiation separates it technically from better-funded peers already logged.",
    verdict: "revisit",
    verdict_rationale: "Real, dated traction (100+ FIs, disclosed false-positive and cost reductions) and a credible payments-focused lead investor, but this is the 6th AML/fraud/compliance-adjacent fintech company logged (after Hadrius, Spektr, Variance, Sardine, Bretton AI) at a comparatively small $12.5M Series A with no disclosed wedge distinguishing it from those peers — revisit if a future round shows a differentiated angle or materially faster growth, rather than treating it as a fresh thesis-fit bet today.",
    last_updated: "2026-09-14"
  },
  {
    id: "coval",
    name: "Coval",
    category: "agent-infrastructure",
    category_label: "Agent Infrastructure",
    subcategory: "Observability / evaluation (voice & chat agent simulation testing)",
    stage: "Series A",
    website: "https://coval.ai",
    socials: { twitter: null, linkedin: null },
    founding_team: "Brooke Hopkins (Founder/CEO) — built evaluation infrastructure at Waymo (Alphabet's self-driving unit), running millions of simulated miles per code change before founding Coval. Company launched via YC S24 (2024). Socials unconfirmed — search results returned two differing X handles for the company; not guessing which is current.",
    product_wedge: "Applies autonomous-vehicle-grade simulation and stress-testing methodology (modeled on Waymo's self-driving test process) to voice and chat AI agents — running tens of millions of simulated tests across accents, interruptions, and background noise to catch production failure modes before and after launch.",
    funding_history: [
      { date: "2024", event: "YC S24 + early funding", valuation: null, lead: "Y Combinator" },
      { date: "2026-06-24", event: "$28M Series A", valuation: null, lead: "Norwest", other_investors: "Base10 Partners, Twilio Ventures, Y Combinator" }
    ],
    disclosed_traction: [
      { date: "2026-06", metric: "traction", value: "No ARR or customer count disclosed; company states its platform runs 'tens of millions of simulated tests' per engagement (methodology claim, not a revenue figure)" }
    ],
    qualitative_signal: [
      { date: "2026-06", note: "Covered as part of the broader $7B+ Q1 2026 voice-AI funding wave; founder's direct AV-safety-testing pedigree (Waymo) is a distinctive, operator-credible signal for a production-reliability wedge." }
    ],
    thesis_fit: "High — solves a specific, named production failure mode (voice/chat agents breaking on real-world edge cases: accents, interruptions, noise) with a founder who has directly relevant large-scale simulation/safety-testing experience, exactly the profile theses.md calls out as high-fit for agent infrastructure.",
    verdict: "watch",
    verdict_rationale: "Distinctive wedge (AV-grade simulation testing applied to voice/chat agents) with a rare, directly-relevant founder background and a credible Series A syndicate — total funding and disclosed usage are still thin, but the production-reliability angle is exactly the kind of 'boring systems software' theses.md flags as durable.",
    last_updated: "2026-09-21"
  },
  {
    id: "geordie-ai",
    name: "Geordie AI",
    category: "agent-infrastructure",
    category_label: "Agent Infrastructure",
    subcategory: "Security / governance (agent permissions, posture, compliance)",
    stage: "Series A",
    website: "https://geordie.ai",
    socials: { twitter: null, linkedin: "https://linkedin.com/company/geordie-ai" },
    founding_team: "Henry Comfort (CEO), Benji Weber (CTO, ex-Senior Director of Engineering at Snyk), and Hanah-Marie Darley (Chief AI and Product Officer, ex-Director of Security and AI Strategy at Darktrace) — co-founders; founded April 2025, London.",
    product_wedge: "Discovers and continuously inventories AI agents' activity, tool access, permissions, and system reach across cloud, code, and endpoint — giving enterprises governance and compliance visibility into agent behavior before and during production, a distinct wedge from intent-inspection-at-execution players like Zenity (already tracked).",
    funding_history: [
      { date: "2025", event: "$6.5M Seed", valuation: null, lead: "Ten Eleven Ventures, General Catalyst (co-led)" },
      { date: "2026-05-28", event: "$30M Series A", valuation: 180, lead: "Balderton Capital", other_investors: "Crosspoint Capital, General Catalyst, Ten Eleven Ventures" }
    ],
    disclosed_traction: [
      { date: "2026-05", metric: "ARR growth", value: "1,300% ARR growth in the first five months of 2026 (percentage only — no absolute ARR figure disclosed)" }
    ],
    qualitative_signal: [
      { date: "2026-03", note: "Won the RSAC 2026 Innovation Sandbox contest, a closely watched, competitive cybersecurity industry recognition." },
      { date: "2026-05", note: "Reported as the largest Series A for a European cybersecurity startup to date." }
    ],
    thesis_fit: "High — sits in the gateways/guardrails sub-category theses.md names as one of the three real agent-infra gaps, with operator-credible founders (ex-Snyk, ex-Darktrace) and a named, concrete problem (ungoverned agent permissions/access sprawl).",
    verdict: "watch",
    verdict_rationale: "RSAC Innovation Sandbox win plus a large, fast-growing (1,300% ARR growth, though no absolute figure) Series A from a credible security-focused syndicate — a distinct governance/permissions wedge from Zenity's intent-inspection approach, worth tracking as a second name in the agent-security sub-category.",
    last_updated: "2026-09-21"
  },
  {
    id: "accend",
    name: "Accend",
    category: "ai-native-fintech",
    category_label: "AI-native Fintech",
    subcategory: "Commercial credit underwriting infrastructure",
    stage: "Seed",
    website: "https://withaccend.com",
    socials: { twitter: null, linkedin: "https://linkedin.com/company/withaccend" },
    founding_team: "Pranjal Daga (CEO) — ex-Product lead for AI/Risk at Brex, earlier built Cisco Innovation Labs from 1 to 35 people; Yutong Pei — ex-Engineering Manager on Brex's Fraud Risk team, prior fraud/security engineering at IoTeX, Uber, Amazon; Joseph Tianshi Zhou — ex-CFO of a mobile-gaming startup that scaled to $50M ARR. Co-founders; company went through YC (S23).",
    product_wedge: "AI agents that convert financial documents into structured financial models and credit insights directly inside existing bank/fintech credit-underwriting workflows for commercial and CRE lenders — embeds at the underwriting decision point itself, differentiated by founders' direct fraud/risk/underwriting operating experience at Brex.",
    funding_history: [
      { date: "2023", event: "YC S23 + early funding", valuation: null, lead: "Y Combinator" },
      { date: "2026", event: "$3.2M Seed", valuation: null, lead: "Y Combinator, Adverb Ventures, General Catalyst, 645 Ventures (co-participants)", other_investors: "angels from Brex, Stripe, Carta" }
    ],
    disclosed_traction: [
      { date: "2026", metric: "efficiency", value: "Customers report an 80% reduction in application/credit-document processing time (company-disclosed; no ARR figure given)" },
      { date: "2026", metric: "customers", value: "Named customers/logos referenced: Corpay, Brex, Rippling, Rho, Column, Settle" }
    ],
    qualitative_signal: [
      { date: "2025", note: "Demoed at FinovateSpring 2025. Crunchbase lists $10M total raised across 3 rounds; only the $3.2M seed round terms are independently confirmed in press — remaining breakdown unconfirmed." }
    ],
    thesis_fit: "High — AI sits directly at a regulated decision point (commercial/CRE credit underwriting) inside real bank/fintech workflows, the exact wedge theses.md defines as winning; founding team has real fintech risk/underwriting operating experience (Brex), matching the thesis's highest-fit scoring cue.",
    verdict: "watch",
    verdict_rationale: "Founding team's direct Brex risk/fraud operating background and named enterprise customers (Corpay, Rippling, Rho) are the strongest fit signals; funding is still small/early (seed-stage, no disclosed ARR) so this is a name to track into the next round rather than a proven pick yet.",
    last_updated: "2026-09-21"
  },
  {
    id: "fyld",
    name: "Fyld",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Construction / infrastructure field operations",
    stage: "Series B",
    website: "https://fyld.ai",
    socials: { twitter: "https://x.com/fyld_ai", linkedin: "https://uk.linkedin.com/company/fyldai" },
    founding_team: "Shelley Copsey (CEO) — prior leadership roles at CSIRO and PwC, co-founded PwC's Innovation and Disruption team, ~2 decades across infrastructure/operations/data; Anish Patel (COO); Karl Simons (Chief Futurist) — co-founders; company founded 2020.",
    product_wedge: "Turns short frontline-worker videos from construction and utility job sites into structured, actionable safety/quality/delivery-risk data using AI — a proprietary video-based data-capture layer for field crews, differentiated from generic project-management or estimating tools (e.g. XBuild, already tracked).",
    funding_history: [
      { date: "2023-Q4", event: "£12M round", valuation: null, lead: "Ontario Teachers' Pension Plan" },
      { date: "2026-02-17", event: "$41M Series B (£32M)", valuation: null, lead: "Energy Impact Partners", other_investors: "Partech (Growth Impact Fund)" }
    ],
    disclosed_traction: [
      { date: "2026-02", metric: "revenue growth", value: "82% year-over-year growth" },
      { date: "2026-02", metric: "scale", value: "50+ customers and 35,000+ users; named US customers incl. Kiewit Corporation, Quanta Services, Emery Sapp & Sons, Sulzer; >40% of total revenue expected from the US by end of 2026 (company-disclosed)" }
    ],
    qualitative_signal: [
      { date: "2026-02", note: "Featured in Construction Dive's contech funding roundup ('6 contech firms raise $126M') — construction/infrastructure field ops is a distinct sub-niche from the pre-build/estimating names already tracked (Build, Brickanta, XBuild)." }
    ],
    thesis_fit: "High — construction/infrastructure is an explicit 'open window' vertical in theses.md; owns a proprietary video-based data layer across the field-operations workflow (not a copilot bolt-on), with real disclosed revenue growth and named enterprise logos.",
    verdict: "watch",
    verdict_rationale: "Real disclosed growth (82% YoY) and named blue-chip infrastructure customers (Kiewit, Quanta Services) at Series B, with a founding team carrying genuine infrastructure/operations pedigree — best-evidenced construction pick in the tracker alongside XBuild, but attacks a different part of the workflow (frontline field ops vs. pre-build estimating).",
    last_updated: "2026-09-21"
  },
  {
    id: "liberate",
    name: "Liberate",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Insurance (voice-first claims / servicing back-office)",
    stage: "Series B",
    website: "https://liberate.ai",
    socials: { twitter: null, linkedin: "https://linkedin.com/company/liberate-inc" },
    founding_team: "Amrish Singh (CEO) — ~4 years at Metromile (car insurance, now part of Lemonade) across back-office operations and technology; Ryan Eldridge (VP Engineering) — also ex-Metromile; Jason St. Pierre (CPO) — previously at Twitter, Google, and Verily (Alphabet). Co-founders.",
    product_wedge: "Reasoning AI agents (not scripted IVR bots) that execute real insurance back-office work end-to-end across voice, email, SMS, and digital channels — claims filing, servicing, sales — differentiated by depth of task completion and founders' direct insurance-carrier operating experience.",
    funding_history: [
      { date: "2025-10-15", event: "$50M Series B", valuation: 300, lead: "Battery Ventures", other_investors: "Canapi Ventures, Redpoint Ventures, Eclipse, Commerce Ventures" }
    ],
    disclosed_traction: [
      { date: "2025-10", metric: "qualitative claim", value: "Company states its voice AI agent cut hurricane-claim response time from 30 hours to 30 seconds (qualitative claim, not an aggregate ARR or customer-count figure disclosed)" }
    ],
    qualitative_signal: [
      { date: "2025-10", note: "Battery Ventures GP Marcus Ryu — co-founder and former CEO of Guidewire Software, the dominant P&C insurance core-systems vendor — joined the board, a credible strategic signal from deep insurance-industry expertise." }
    ],
    thesis_fit: "Moderate-high — genuine autonomous execution (agents completing full claims/servicing tasks, not assisting a human) in a regulated vertical with an operator-credible founding team, but insurance is now one of the more crowded verticals in this tracker (Shepherd, FurtherAI, Sixfold, Corgi Insurance, InRisk Labs already logged) and no absolute ARR or customer-count figure has been disclosed.",
    verdict: "revisit",
    verdict_rationale: "Real funding ($50M Series B, $300M valuation) and a strategically important board addition (ex-Guidewire CEO) are genuine positives, but the round is now nearly a year old with no fresh disclosed traction since, and insurance back-office automation is the most crowded single sub-vertical already in this tracker — worth revisiting once it discloses a harder usage/ARR metric rather than adding as a 6th insurance 'watch' on funding alone.",
    last_updated: "2026-09-21"
  },
  {
    id: "straiker",
    name: "Straiker",
    category: "agent-infrastructure",
    category_label: "Agent Infrastructure",
    subcategory: "Security/governance (agentic-workforce runtime protection)",
    stage: "Series A",
    website: "https://straiker.ai",
    socials: { twitter: "https://x.com/straikerai", linkedin: "https://linkedin.com/company/straiker" },
    founding_team: "Ankur Shah (CEO) — ex-SVP/GM of Prisma Cloud at Palo Alto Networks (grew it into a leading CNAPP), prior roles at RedLock, CipherCloud, Symantec; Sreenath Kurupati (CTO) — VP of AI/Data Science/Security Research at Akamai, founder/CEO of Cyberfend (fraud detection, acquired by Akamai), 15+ years at Intel before that. Company founded 2024.",
    product_wedge: "Agentic-AI security platform spanning agent discovery, pre-deployment adversarial/red-team testing, and runtime protection (an 'Agentic Kill Switch') targeting named failure modes — the raise announcement cites 36% of successful attacks on coding agents resulting in remote code execution and 91% of attacks on productivity agents leading to silent data exfiltration.",
    funding_history: [
      { date: "2026-06-29", event: "$64M Series A", valuation: null, lead: "Marathon Management Partners, Citi Ventures, Illuminate Financial, Workday Ventures", other_investors: "Bain Capital Ventures, Lightspeed (follow-on); total raised $85M" }
    ],
    disclosed_traction: [
      { date: "2026-06", metric: "revenue growth", value: "Run-rate revenue grew more than 15x in under a year since 2025 launch (no absolute dollar figure disclosed); used by 'frontier AI labs and Fortune 500 enterprises' (no customer count disclosed)" }
    ],
    qualitative_signal: [
      { date: "2026-06", note: "NVIDIA Inception member, OpenAI 'Select Partner,' OWASP GenAI Security contributor, SOC2/ISO 27001 certified, selected for TechCrunch Startup Battlefield 200 (2026)." }
    ],
    thesis_fit: "High — solves a specific, named production failure mode (agent RCE and silent data exfiltration) via pre-deploy testing plus runtime kill-switch, with repeat security-infra operators (Prisma Cloud, Cyberfend) rather than first-time 'AI wrapper' founders, and traction framed as disclosed revenue growth rather than vanity metrics.",
    verdict: "watch",
    verdict_rationale: "Credible operator pedigree, a specific named failure mode, and a strong investor syndicate (Workday Ventures, Citi Ventures, plus NVIDIA/OpenAI partner status) make this a legitimate agent-security pick; the caveat is that '15x run-rate growth' cites no base number so could be inflating off a tiny base, and the guardrails/security sub-category is now crowded and richly funded (Zenity, WitnessAI, Onyx Security, AIR already logged) — watch for differentiation rather than treat as a lock.",
    last_updated: "2026-09-28"
  },
  {
    id: "hush-security",
    name: "Hush Security",
    category: "agent-infrastructure",
    category_label: "Agent Infrastructure",
    subcategory: "Security/governance (non-human/agent identity & access)",
    stage: "Series A",
    website: "https://hush.security",
    socials: { twitter: null, linkedin: "https://linkedin.com/company/hush-security" },
    founding_team: "Micha Rave (CEO), Shmulik Ladkani (CTO), Alon Horowitz (VP R&D), Chen Nisnkorn (Chief Customer Officer) — the team previously founded Meta Networks, a network-security company acquired by Proofpoint in 2019. Company founded 2024.",
    product_wedge: "Governs non-human/machine identities and AI agents by eliminating standing credentials — agents get scoped, just-in-time access instead of persistent secrets, with every action logged and revocable; targets a named failure mode the company states affects 96% of organizations running agents on governance models not built for them (credential/standing-access sprawl).",
    funding_history: [
      { date: "2025", event: "$11M seed", valuation: null, lead: "Battery Ventures, YL Ventures" },
      { date: "2026-07-28", event: "$30M Series A", valuation: null, lead: "Battery Ventures, YL Ventures", other_investors: "Akamai Technologies (strategic investor); total raised $41M" }
    ],
    disclosed_traction: [
      { date: "2026-07", metric: "customers", value: "Named customer Kyndryl (world's largest IT infrastructure services provider) deploying internally and reselling to its enterprise clients; company cites 'multiple Fortune 500 customers' without a specific count; no ARR/revenue figure disclosed" }
    ],
    qualitative_signal: [
      { date: "2026-07", note: "Akamai joined as a strategic (not just financial) investor, notable given Akamai's identity/edge-security footprint; company cites Gartner projecting Fortune 500 firms will run 150,000+ AI agents by 2028 (vs. <15 a year prior) as market rationale." }
    ],
    thesis_fit: "High — precisely targets the gateways/governance gap named in the thesis via a specific credential/access failure mode, not a generic agent framework, with a founding team that has already built and sold security infrastructure to an exit (Meta Networks → Proofpoint).",
    verdict: "watch",
    verdict_rationale: "The Akamai strategic investment and Kyndryl reseller relationship are real, checkable signals rather than launch-day fluff, and the founding team has a proven security-infra exit — but disclosed traction is thin (no ARR, no customer count beyond one named reseller and an unquantified 'multiple Fortune 500'), so this reads as promising-but-early rather than proven; revisit once a revenue or customer-count figure is public.",
    last_updated: "2026-09-28"
  },
  {
    id: "footprint",
    name: "Footprint",
    category: "ai-native-fintech",
    category_label: "AI-Native Fintech",
    subcategory: "Financial-crime compliance / AML / KYC-KYB decisioning",
    stage: "Series B",
    website: "https://onefootprint.com",
    socials: { twitter: null, linkedin: null },
    founding_team: "Eli Wachs (CEO) — Stanford (Economics & History), prior stint on the Technology team at General Atlantic across security/privacy/identity, Forbes 30 Under 30 (2025); Alex Grinman (CTO) — MIT (CS/cryptography), co-founded krypt.co (acquired by Akamai), then ~3 years as Principal Product Architect at Akamai. Co-founders; company founded April 2022.",
    product_wedge: "'Percy,' an agentic AI operating system that executes financial-crime compliance workflows end-to-end (KYC, KYB, enhanced due diligence, sanctions screening, transaction-monitoring investigations) directly inside the regulated decision, on top of governed infrastructure the company calls 'Trust Fabric' — not a chat layer bolted onto a dashboard.",
    funding_history: [
      { date: "2022-08", event: "~$6M Seed", valuation: null, lead: "Index Ventures, BoxGroup" },
      { date: "2024-05", event: "$13M Series A", valuation: null, lead: "QED Investors" },
      { date: "2026-09", event: "$25M Series B", valuation: null, lead: "QED Investors", other_investors: "MUFG, Commerce Ventures, LightBank, Alumni Ventures, plus existing investors Index Ventures, Lerer Hippeau, BoxGroup, Operator Partners, Animal Capital" }
    ],
    disclosed_traction: [
      { date: "2026-09", metric: "customers", value: "Named customers Bilt, Nuvei, MoonPay, plus unnamed FDIC/OCC-regulated banks; no ARR/revenue figure disclosed" },
      { date: "2026-09", metric: "efficiency", value: "Watchlist-hit review time cut from ~30 minutes to under 1 minute; enhanced due diligence cut from ~3 hours to under 15 minutes with 35% more evidence gathered per case (company-reported)" }
    ],
    qualitative_signal: [
      { date: "2026-09", note: "Plans (per raise announcement) to double engineering/sales headcount and open a San Francisco office; QED Investors led all three rounds (seed through Series B), a credible repeat fintech-focused-lead signal." }
    ],
    thesis_fit: "High — AI sits directly inside a regulated compliance decision (case investigation/disposition), not a UI layer; disclosed deployment at regulated banks and named payments/crypto customers with quantified cycle-time reductions evidences the 'faster and more accurate than incumbents' wedge; slight ding that founders lack direct ex-bank/regulator operating pedigree.",
    verdict: "watch",
    verdict_rationale: "A well-evidenced Series B with a repeat fintech-focused lead investor (QED across three rounds), genuine regulated-bank customer deployment, and quantified efficiency claims rather than vanity metrics — but it is adjacent to AML/compliance names already heavily tracked here (Sardine, Flagright, Hadrius, Accend), so differentiation versus those peers is worth confirming before higher conviction rather than treating this as uncrowded white space.",
    last_updated: "2026-09-28"
  },
  {
    id: "gridsight",
    name: "Gridsight",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Energy/utilities (electric grid capacity modeling)",
    stage: "Series B",
    website: "https://gridsight.ai",
    socials: { twitter: null, linkedin: "https://linkedin.com/company/gridsight" },
    founding_team: "Founded June 2020 in Sydney, Australia by Brendan Banfield, Hugh Chan, and Kurt Walkom (Banfield and Walkom are childhood friends); backed early by UNSW Founders, a university spinout program.",
    product_wedge: "An AI-driven 'electrical digital twin' for utility distribution networks — combines physics, electrical-engineering models, and utility network data into a continuously updated model that tells utilities how much additional load/generation a given part of the grid can carry, letting them connect data centers, EVs, and solar/DERs without waiting years for new infrastructure builds.",
    funding_history: [
      { date: "unconfirmed", event: "Series A, $7.5M", valuation: null, lead: "Airtree, Energy Transition Ventures, Aera VC" },
      { date: "2026-09-01", event: "$26M Series B", valuation: null, lead: "Insight Partners", other_investors: "Galvanize (new), Airtree, Energy Transition Ventures, Aera VC; total raised ~$33.5M" }
    ],
    disclosed_traction: [
      { date: "2026-09", metric: "customers", value: "Named U.S. utility customers Xcel Energy and United Illuminating (Avangrid subsidiary); also customers in New Zealand and the UK; no ARR disclosed" },
      { date: "2026-09", metric: "impact", value: "Endeavour Energy (Australia) used the platform to double household solar export capacity limits from 5kW to 10kW, cited as unlocking $100M+ in customer value and 600MW of added solar capacity (company/press claim, not independently audited)" }
    ],
    qualitative_signal: [
      { date: "2026-09", note: "Round explicitly timed to fund U.S. expansion as utilities face what press coverage calls their most complex capacity challenge in decades from data-center, EV, and DER load growth; Insight Partners leading is a step up from the earlier all-Australian VC syndicate." }
    ],
    thesis_fit: "High — narrow, deep domain wedge (grid capacity modeling) sold to a regulated, technically demanding buyer, with genuine physics/engineering-model IP rather than a thin LLM wrapper; energy/utilities is an 'open window' vertical per theses.md and not yet represented elsewhere in this tracker.",
    verdict: "watch",
    verdict_rationale: "A dated (Sept 2026), multi-source-verified funding event with a credible growth-stage lead (Insight Partners) and named enterprise utility customers clears the bar, and the vertical is genuinely uncrowded in this tracker; not scored higher because Gridsight is Australian-headquartered and only now entering the U.S. market in force, so U.S. reference customers and pricing/ARR discipline are still unproven domestically — worth a check-in after 1-2 quarters of U.S. traction.",
    last_updated: "2026-09-28"
  },
  {
    id: "vestris",
    name: "Vestris",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Real estate (title/escrow processing)",
    stage: "Seed (YC S26)",
    website: "https://vestris.ai",
    socials: { twitter: "https://x.com/vestrisdotcom", linkedin: "https://linkedin.com/company/vestris" },
    founding_team: "Aahil Valliani — previously founded Safe Kids AI (self-reported to have scaled to 10k+ users), holds three USPTO patents, spent a summer working inside a title shop to learn the processor workflow first-hand; Joshua 'Josh' Tang — Computer Engineering degree from University of Michigan, built live-telemetry/communications software for the school's Formula SAE racing team, also worked at a title desk. Both are University of Michigan roommates/friends; company is part of YC Summer 2026.",
    product_wedge: "Automates residential title processing end-to-end — contract intake and file creation, tax/utility/HOA/special-assessment proration calculations, Schedule A/B title commitment drafting, and closing-disclosure-to-settlement-statement reconciliation — though every step currently requires human approval before proceeding, closer to assisted automation than fully autonomous execution.",
    funding_history: [
      { date: "2026-08", event: "YC Summer 2026 batch (standard YC deal; terms not separately disclosed)", valuation: null, lead: "Y Combinator" }
    ],
    disclosed_traction: [
      { date: "2026-08", metric: "pilot", value: "Running in parallel (shadow mode, not fully live) at one title shop described as 'settling millions in deals a month'; no disclosed customer count, revenue, ARR, or deal-volume-processed figures" }
    ],
    qualitative_signal: [
      { date: "2026-08", note: "Launched via YC's Launch YC program (~August 2026); no other press, partnership, or hiring signal found." }
    ],
    thesis_fit: "Moderate — real estate/title insurance is a data-rich, regulated, under-covered niche relative to this tracker's existing crowded verticals, and the wedge (owning contract-to-close title processing, not one narrow task) fits the 'own the full workflow' criterion, but the human-approval-gated design is closer to assistive copilot than the thesis's autonomous-execution bar.",
    verdict: "revisit",
    verdict_rationale: "Too early for conviction — one shadow-mode pilot customer, no revenue or deal-volume figure disclosed, and a two-person team with limited direct title-industry tenure — but the founders embedded in a title shop before building and the vertical is a legitimately underexploited data-rich niche; revisit in 2-3 months once the pilot converts to a live paying engagement and a traction figure becomes disclosable.",
    last_updated: "2026-09-28"
  },
  {
    id: "composio",
    name: "Composio",
    category: "agent-infrastructure",
    category_label: "Agent Infrastructure",
    subcategory: "Tool integration / auth layer for agents",
    stage: "Series A",
    website: "https://composio.dev",
    socials: { twitter: "https://x.com/composio", linkedin: "https://www.linkedin.com/company/composiohq/" },
    founding_team: "Soham Ganatra and Karan Vaidya, co-founders; San Francisco and Bengaluru-based, founded June 2023.",
    product_wedge: "Gives AI agents authenticated, delegated access to 1,000+ third-party business apps through a single API/MCP endpoint, plus tool execution infrastructure aimed at production agent workloads — framed by the company as 'learning infrastructure' (agents improving from execution feedback), not just a connector catalog.",
    funding_history: [
      { date: "2023", event: "$4M seed", valuation: null, lead: "unconfirmed" },
      { date: "2025-07", event: "$25M Series A", valuation: null, lead: "Lightspeed Venture Partners", other_investors: "Elevation Capital, Together Fund; angels incl. Gokul Rajaram, Soham Mazumdar (Rubrik), Dharmesh Shah (HubSpot), Guillermo Rauch (Vercel)" }
    ],
    disclosed_traction: [
      { date: "2026-08", metric: "developers / ARR", value: "100,000+ developers on platform, 200+ startups/enterprises using it, $1M+ ARR; $29M total raised to date" }
    ],
    qualitative_signal: [
      { date: "2025-07", note: "Series A messaging pivoted toward agent 'learning infrastructure' (agents learning from experience), beyond pure tool-connector positioning." }
    ],
    thesis_fit: "Moderate — auth/tool-access is a real, named production gap for agents (not a thin LLM wrapper) and the open developer-adoption motion (100K+ devs) matches the thesis's preferred pre-Series-B distribution pattern, but it overlaps with Arcade's authorization/identity wedge already tracked, and $1M+ ARR is thin relative to $29M raised and 2+ years of operating history.",
    verdict: "revisit",
    verdict_rationale: "Real developer-adoption signal (100K+ devs, 200+ orgs) and a legitimate infra wedge, but monetization looks thin for the capital and time invested, and the niche already has a stronger-evidenced comp (Arcade) in this tracker — revisit if ARR growth accelerates or a clearer production-reliability story (vs. developer ergonomics) emerges.",
    last_updated: "2026-10-05"
  },
  {
    id: "helmguard",
    name: "HelmGuard",
    category: "agent-infrastructure",
    category_label: "Agent Infrastructure",
    subcategory: "Agentic governance, risk & compliance (GRC)",
    stage: "Seed",
    website: "https://helmguard.ai",
    socials: { twitter: "unconfirmed", linkedin: "unconfirmed" },
    founding_team: "John Daley (CEO), former Palantir executive; Jack Miller (CTO), AI researcher. London-based, founded 2024.",
    product_wedge: "Agentic GRC platform pitched as 'decisions over documents' — agents connect directly to source systems (not just unstructured document intake) to run continuous third-party reviews, control-gap analysis, and assurance workflows, compressing assessment cycles from weeks to hours; also building an 'agent assurance layer' to monitor how deployed AI agents behave in production.",
    funding_history: [
      { date: "2026-09", event: "$7.3M seed", valuation: null, lead: "Infinity Ventures, Frontline (co-led)", other_investors: "FinTech Collective, Stage 2 Capital, Entrepreneurs First" }
    ],
    disclosed_traction: [
      { date: "2026-09", metric: "customers / usage", value: "Not disclosed — no customer count, ARR, or usage volume found in available coverage." }
    ],
    qualitative_signal: [
      { date: "2026-09", note: "Raise funds a US expansion (new New York and San Francisco offices) alongside London HQ, plus hiring across engineering and go-to-market." }
    ],
    thesis_fit: "Moderate — agent governance/assurance is on-thesis (the 'guardrails' production problem), and the 'decisions not documents' framing is a real differentiation attempt versus static GRC tooling, but it's an unproven seed-stage team entering a sub-category where this tracker already holds two comps (Zenity, WitnessAI) with disclosed funding/traction HelmGuard hasn't yet matched.",
    verdict: "revisit",
    verdict_rationale: "Credible, well-pedigreed founding team (ex-Palantir) and legitimate thematic fit, but zero disclosed customer or usage traction at seed stage, and the agent-governance niche is already represented here by better-evidenced companies — revisit once a named customer or usage metric surfaces.",
    last_updated: "2026-10-05"
  },
  {
    id: "lighttable",
    name: "LightTable",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Construction (pre-construction design QA/QC)",
    stage: "Series A",
    website: "https://www.lighttable.ai",
    socials: { twitter: "unconfirmed", linkedin: "https://www.linkedin.com/company/lighttable-ai/" },
    founding_team: "Paul Zeckser (CEO), Dan Becker, PhD (CTO), Ben Waters, AIA (Head of Growth, former architect at Gensler). Founded 2024, Denver-based; incubated via Primary Venture Partners.",
    product_wedge: "AI-native pre-construction review platform that replaces traditional multi-firm peer review of architectural, structural, and MEP documents with a unified AI-driven review — company reports it catches ~70% of design errors that would otherwise cause change orders, versus ~30% via human-only review (4x more issues found).",
    funding_history: [
      { date: "2025-08", event: "$6M seed (stealth exit)", valuation: null, lead: "unconfirmed" },
      { date: "2026-05/06", event: "$22M Series A", valuation: null, lead: "Innovation Endeavors", other_investors: "Blackhorn Ventures, DivcoWest Ventures, 9Yards Capital, Primary Venture Partners, MetaProp, Banter Capital" }
    ],
    disclosed_traction: [
      { date: "2026-06", metric: "usage volume", value: "20M+ square feet of construction documents reviewed; $3.5B in total project costs reviewed since Aug 2025 launch" },
      { date: "2026-06", metric: "error-detection rate", value: "~70% of design errors caught pre-construction vs. ~30% via human-only peer review" }
    ],
    qualitative_signal: [
      { date: "2026-06", note: "Leased new Denver (LoDo) office alongside Series A close — signal of headcount growth." }
    ],
    thesis_fit: "High — construction is explicitly flagged as an underhyped 'open window' vertical in this tracker's thesis; LightTable owns a full workflow step (design QA/QC) rather than bolting a copilot onto existing software, and has a disclosed, concrete efficiency metric (70% vs. 30% error catch rate) rather than vague productivity claims.",
    verdict: "watch",
    verdict_rationale: "Real, quantified efficiency advantage over the status quo, a differentiated niche within an underexploited vertical, and a credible lead investor — one of the stronger-evidenced vertical SaaS picks sourced this cycle, though still pre-revenue-disclosure (no ARR figure yet).",
    last_updated: "2026-10-05"
  },
  {
    id: "outmarket-ai",
    name: "Outmarket AI",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Insurance (brokerage/agency workflow intelligence)",
    stage: "Series A",
    website: "https://outmarket.ai",
    socials: { twitter: "unconfirmed", linkedin: "https://www.linkedin.com/company/outmarket-ai" },
    founding_team: "Vishal Sankhla, co-founder/CEO — previously led the platform team at Uber, Director of Engineering at Facebook, Head of Product at Ethos Life Insurance; additional co-founders from Uber, Meta, Adobe, IBM Watson per company materials. San Francisco-based, founded 2023.",
    product_wedge: "Integrates directly into insurance agency management systems to turn fragmented brokerage data into an intelligence layer — automates quote comparisons, coverage-gap and tower analysis, policy review, and proposal generation across commercial, benefits, personal lines, and specialty insurance; distinct from the carrier/underwriting-side AI already tracked here (Sixfold, Corgi, FurtherAI) by sitting on the brokerage/agency side of the workflow.",
    funding_history: [
      { date: "2023", event: "$4.7M seed", valuation: null, lead: "Fika Ventures", other_investors: "TTV Capital, Dash Fund" },
      { date: "2026-05", event: "$17M Series A", valuation: null, lead: "Permanent Capital Ventures", other_investors: "SignalFire, Fika Ventures, TTV Capital, Dash Fund" }
    ],
    disclosed_traction: [
      { date: "2026-05", metric: "ARR growth", value: "5x year-on-year ARR growth" },
      { date: "2026-05", metric: "customers", value: "250+ insurance brokerages on platform; processes millions of quotes, policies, and applications" }
    ],
    qualitative_signal: [
      { date: "2026-05", note: "Raise earmarked for expanding AI workflows across commercial, benefits, personal lines, and specialty insurance lines." }
    ],
    thesis_fit: "High — insurance is a named 'open window' vertical, and the brokerage/agency-workflow wedge is meaningfully differentiated from the already-crowded carrier-underwriting sub-niche this tracker holds multiple positions in; fast disclosed ARR growth (5x YoY) and a real customer base (250+ brokerages) signal genuine PMF rather than hype.",
    verdict: "watch",
    verdict_rationale: "Fastest disclosed revenue growth in this week's batch plus a differentiated niche (brokerage ops, not underwriting) within an already-crowded vertical — best-evidenced pick this cycle alongside LightTable.",
    last_updated: "2026-10-05"
  },
  {
    id: "flex",
    name: "Flex",
    category: "ai-native-fintech",
    category_label: "AI-native Fintech",
    subcategory: "AI-native private banking / credit for business owners",
    stage: "Series B",
    website: "https://flex.one",
    socials: { twitter: "https://x.com/FlexSuperApp", linkedin: "https://www.linkedin.com/company/flex-super-app/" },
    founding_team: "Zaid Rahman (CEO) — Thiel Fellow, previously founded Volley (AI knowledge startup backed by JPMorgan, Zuckerberg Ventures); Hadi Solh (co-founder, also Managing Partner at Atmos Ventures); YeTong Shao (co-founder/CPO). Founded 2022.",
    product_wedge: "AI-native 'private bank' for mid-market business owners ($3M-$200M revenue) — deploys AI directly into the regulated decision point of its own private-credit arm (underwriting and risk pricing for credit extended to customers), plus AI-driven cash management and back-office ops ('AI CFO' framing), rather than a chat layer bolted onto conventional banking rails.",
    funding_history: [
      { date: "2025", event: "$200M debt + $25M equity raised", valuation: null, lead: "unconfirmed" },
      { date: "2025-12", event: "$60M Series B", valuation: null, lead: "Portage", other_investors: "CrossLink Capital, Wellington, Titanium Ventures, Companyon Ventures, Tusk Venture Partners, others; total equity raised to date $105M" }
    ],
    disclosed_traction: [
      { date: "2025-12", metric: "revenue / payments volume", value: "Revenue quadrupled YoY; payments volume tripled to $3B annualized (TPV); nine-figure annualized revenue; path to profitability targeted late 2026" }
    ],
    qualitative_signal: [
      { date: "2025-12", note: "Preparing to launch 'Flex Elite,' an invite-only consumer card/membership positioned as a direct Amex Centurion competitor." }
    ],
    thesis_fit: "High — AI sits at an actual regulated decision point (the company's own private-credit underwriting and risk pricing), not a support-ticket chatbot over legacy rails, and proprietary transaction/cash-flow data from its banking relationship feeds that underwriting model — a real fit versus the thesis's 'overhyped chat-layer fintech' warning.",
    verdict: "watch",
    verdict_rationale: "Genuine AI-native underwriting embedded in a regulated decision point with strong disclosed revenue growth (4x YoY, $3B TPV), but already growth-stage ($105M equity raised, nine-figure revenue) — best treated as a category comp to track rather than a ground-floor pick.",
    last_updated: "2026-10-05"
  },
  {
    id: "restate",
    name: "Restate",
    category: "agent-infrastructure",
    category_label: "Agent Infrastructure",
    subcategory: "Durable execution / orchestration",
    stage: "Series A",
    website: "https://restate.dev",
    socials: { twitter: "unconfirmed", linkedin: "unconfirmed" },
    founding_team: "Stephan Ewen, Till Rohrmann, and Igal Shilman — co-founders. All are co-creators/PMC members of Apache Flink and former colleagues at Data Artisans/Ververica (acquired by Alibaba). Berlin-based.",
    product_wedge: "Open-source durable execution runtime purpose-built for long-running AI agent workflows — journals every agent step and automatically replays/resumes from the last completed step after a crash, timeout, or interruption. Positions directly against Temporal (already tracked) as a lighter-weight, agent-native durable-execution alternative built by the people who built Flink's distributed-processing core.",
    funding_history: [
      { date: "2024-06", event: "$7M seed", valuation: null, lead: "unconfirmed" },
      { date: "2026-09-30", event: "$20M Series A", valuation: null, lead: "Singular", other_investors: "Redpoint Ventures, Capital One Ventures; total funding to date ~$27M" }
    ],
    disclosed_traction: [
      { date: "2026-09", metric: "named customer / usage mix", value: "Replit named as a customer; company says AI agent workloads now make up the majority of new use cases (no absolute usage figures disclosed)" }
    ],
    qualitative_signal: [
      { date: "2026-09-30", note: "Opening a commercial hub in San Francisco for US expansion; founder frames the round as competing directly with Temporal in durable execution for agents." }
    ],
    thesis_fit: "High — durable execution is one of the two sub-categories the thesis flags as most likely to matter in 3 years, and the founding team has a decade of prior production distributed-systems experience (Apache Flink, Data Artisans/Ververica) rather than just agent-demo background.",
    verdict: "watch",
    verdict_rationale: "Freshest, most credible durable-execution entrant sourced to date — same sub-category as category leader Temporal (already tracked) but earlier-stage, open-source-first, and led by founders with real prior distributed-systems operating history; thin disclosed customer list (just Replit) is the main gap.",
    last_updated: "2026-10-12"
  },
  {
    id: "take2",
    name: "Take2",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Healthcare (recruiting / hiring agents)",
    stage: "Series A",
    website: "https://take2.ai",
    socials: { twitter: "unconfirmed", linkedin: "unconfirmed" },
    founding_team: "Kaushik Narasimhan and Yaniv Shimoni, co-founders — met as classmates at Stanford Graduate School of Business; R&D team based in Israel.",
    product_wedge: "Autonomous AI agents purpose-built for healthcare recruiting — leads with an 'AI Interviewer' that phones candidates 24/7, conducts dynamic interviews, scores them, records calls, and pushes results into applicant tracking systems with no human in the loop; roadmap extends to sourcing, screening, credential verification, scheduling, and onboarding agents. Distinct from every other healthcare company already tracked (Bunkerhill Health, Assort Health, Adonis, Alan) by sitting in the back-office hiring/staffing workflow rather than clinical or revenue-cycle operations.",
    funding_history: [
      { date: "2026-02-11", event: "$14M Series A", valuation: null, lead: "Human Capital", other_investors: "Bertelsmann Healthcare Investments, Reach Capital, SemperVirens VC, Honeystone Ventures" }
    ],
    disclosed_traction: [
      { date: "2026-02", metric: "customer growth", value: "Quadrupled customer base over the prior 6 months (company-reported); customers include unnamed 'Top 10' health systems and DSOs" }
    ],
    qualitative_signal: [
      { date: "2026-02-11", note: "Axios Pro broke the raise exclusively; funding earmarked to expand beyond interviewing into sourcing, screening, credential verification, scheduling, and onboarding agents." }
    ],
    thesis_fit: "Moderate-high — genuine autonomous execution (zero-human-in-loop interviewing) in a real labor-constrained vertical (healthcare staffing), with fast disclosed customer growth; the hiring/interview data moat is thinner than the clinical-data moats held by peers like Bunkerhill Health.",
    verdict: "watch",
    verdict_rationale: "Cleanest 'software that does, not assists' healthcare pick sourced this week — autonomous, zero-human-in-loop execution and 4x customer growth in 6 months — but it's a staffing/ops wedge rather than a clinical-data moat, so it ranks a notch below Bunkerhill Health/Adonis on long-term defensibility.",
    last_updated: "2026-10-12"
  },
  {
    id: "gridcare",
    name: "GridCARE",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Energy / utilities (AI-datacenter power activation)",
    stage: "Series A",
    website: "https://www.gridcare.ai",
    socials: { twitter: "unconfirmed", linkedin: "unconfirmed" },
    founding_team: "Amit Narayan (co-founder/CEO) — previously founded AutoGrid (acquired by Schneider Electric, 2022), ex-Director of Smart Grid Research at Stanford, PhD UC Berkeley. Co-founders Ram Rajagopal (CTO), Arun Majumdar (ex-Google VP Energy, ex-ARPA-E), and Liang Min (Stanford Bits & Watts lab). Founded 2024, Redwood City.",
    product_wedge: "Physics-based AI platform ('Energize') that finds and unlocks spare capacity on existing grid infrastructure to cut time-to-power for new AI-datacenter clusters — targets the roughly 70% of grid capacity the company says sits idle, aiming to compress multi-year utility interconnection timelines to 6-12 months. Distinct wedge from Gridsight (already tracked; utility-side grid-capacity modeling generally) by focusing specifically on datacenter power activation/interconnection speed — the direct physical bottleneck behind the AI infrastructure buildout.",
    funding_history: [
      { date: "2025-05", event: "$13.5M seed", valuation: null, lead: "Xora Innovation" },
      { date: "2026-05", event: "$64M Series A", valuation: null, lead: "Sutter Hill Ventures, John Doerr (co-led)", other_investors: "National Grid Partners, Future Energy Ventures, Emerson Collective, Stanford University, Laurene Powell Jobs family office" }
    ],
    disclosed_traction: [
      { date: "2026-05", metric: "named relationships", value: "Endorsements/pilot relationships disclosed at raise with National Grid, Portland General Electric, and PG&E executives; no customer count or revenue disclosed" }
    ],
    qualitative_signal: [
      { date: "2025-05", note: "Launched publicly from stealth explicitly framed as 'eliminating AI's biggest bottleneck: immediate access to power'; Google founding board member Ram Shriram joined the board of directors." }
    ],
    thesis_fit: "High — energy/utilities is a named 'open window' vertical going into H2 2026, and the company sits on proprietary utility-relationship and physics-modeling data a horizontal AI platform can't easily replicate; founding team already built and sold one grid-AI company (AutoGrid), not just a demo.",
    verdict: "watch",
    verdict_rationale: "Best-timed pick this week — power availability is the single most-cited constraint on the AI infrastructure buildout right now, and the founding team already built and sold one grid-AI company — but all signal so far is utility-relationship/endorsement based, with zero disclosed revenue or customer count.",
    last_updated: "2026-10-12"
  },
  {
    id: "lama-ai",
    name: "Lama AI",
    category: "ai-native-fintech",
    category_label: "AI-native Fintech",
    subcategory: "Credit underwriting / loan origination (community & regional banks)",
    stage: "Series A",
    website: "https://lama.ai",
    socials: { twitter: "unconfirmed", linkedin: "https://www.linkedin.com/company/lamaai" },
    founding_team: "Omri Yacubovich (co-founder/CEO) and Ran Magen (co-founder/CTO). New York HQ with a Tel Aviv R&D center.",
    product_wedge: "Agentic underwriting platform automating credit decisioning for community and regional banks — covers small-business loan applications, commercial lending, real estate financing, and credit cards; pitched as compressing underwriting timelines and increasing approval throughput for banks that can't build this in-house.",
    funding_history: [
      { date: "unconfirmed", event: "Seed (amount unconfirmed)", valuation: null, lead: "unconfirmed" },
      { date: "2026-06", event: "$12M Series A", valuation: null, lead: "EJF Ventures", other_investors: "Fin Capital, 1st & Main, SixThirty, Viola Ventures, Hetz Ventures; total funding raised past $20M. Note: one outlet (SiliconANGLE) reports this same round at $10M — treat the exact figure as unconfirmed pending a primary-source check." }
    ],
    disclosed_traction: [
      { date: "2026-06", metric: "revenue growth", value: "300% YoY growth (company-reported); customers report 'several hundred percent' improvement in unspecified underwriting metrics (company-reported, no absolute figures disclosed)" }
    ],
    qualitative_signal: [
      { date: "2026-06", note: "Raise earmarked specifically for US bank go-to-market expansion (sales/marketing), signaling a push beyond its Israeli roots into the US regional-bank market." }
    ],
    thesis_fit: "High on paper — AI sits directly at the regulated underwriting decision point for banks, the thesis's core 'wedge that wins' — but this tracker already holds five-plus companies in adjacent lending/underwriting/credit niches (Casca, Rezolv, Saris, Accend, Kita), so the marginal differentiation of one more bank-underwriting-automation vendor is thin without a distinguishing data or regulatory angle beyond 'faster, for banks.'",
    verdict: "revisit",
    verdict_rationale: "Real regulated-decision-point fit and credible 300% YoY growth, but this is at least the sixth credit-underwriting/lending-automation fintech logged in this tracker — worth revisiting only if it discloses a differentiated data moat or named bank customers that set it apart from the pile of similar entrants already tracked.",
    last_updated: "2026-10-12"
  },
  {
    id: "plannerpal",
    name: "PlannerPal",
    category: "ai-native-fintech",
    category_label: "AI-native Fintech",
    subcategory: "Wealth management / financial-adviser workflow tools",
    stage: "Seed",
    website: "https://www.plannerpal.co.uk",
    socials: { twitter: "unconfirmed", linkedin: "unconfirmed" },
    founding_team: "Mark Whitcroft (CEO); additional co-founders not disclosed in available coverage — flag for next update. London, UK-based.",
    product_wedge: "AI tool for financial advisers that captures client meetings, auto-generates documents/notes, and syncs data into CRM/back-office systems; expanding from note-taking into a broader 'client intelligence' layer connecting conversations, documents, and CRM data. No underwriting, risk, or execution decision runs through the product — it assists adviser admin rather than sitting at a regulated decision point.",
    funding_history: [
      { date: "2024-02", event: "Pre-seed (amount unconfirmed)", valuation: null, lead: "Ada Ventures" },
      { date: "2026-10-07", event: "$6M (~£4.3M) round", valuation: null, lead: "Mercia Ventures", other_investors: "Ada Ventures (existing), unnamed strategic fintech investors and angels" }
    ],
    disclosed_traction: [
      { date: "2026-10", metric: "customers", value: "250+ UK advice firms, including 20% of the UK's top 20 wealth managers; named customers Canaccord Wealth, ValidPath, Amber River" }
    ],
    qualitative_signal: [
      { date: "2026-10-07", note: "Explicitly positions the raise as moving 'beyond note-taking' into a broader client-intelligence product; staying deliberately UK-only for now, with an eye on expanding into mortgage advice." }
    ],
    thesis_fit: "Low — this matches the thesis's named 'overhyped' pattern exactly: an AI layer that assists a human adviser's workflow (notes, docs, CRM sync) rather than sitting at a regulated decision point (advice, suitability, execution); real adviser-firm adoption (250+ firms) is a genuine data point, but the product itself is replicable by any CRM or compliance vendor within a product cycle.",
    verdict: "pass",
    verdict_rationale: "Strong UK adviser adoption and a credible fresh raise, but the product is an admin/note-taking assistant layered onto existing advisory workflows — precisely the 'AI bolt-on with no regulated decision point' pattern the fintech thesis flags as overhyped and easily replicated by incumbents.",
    last_updated: "2026-10-12"
  },
  {
    id: "federato",
    name: "Federato",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Insurance (AI-native underwriting / full policy lifecycle)",
    stage: "Series D",
    website: "https://www.federato.ai",
    socials: { twitter: "unconfirmed", linkedin: "unconfirmed" },
    founding_team: "Will Ross (co-founder/CEO, ex-IBM Watson Group) and William Steenbergen (co-founder/CTO); Megan Bock, COO. Founded 2020.",
    product_wedge: "AI-native 'RiskOps' platform spanning the full underwriting lifecycle (risk selection, pricing, portfolio steering) for insurance carriers, MGAs, and mutuals — positioned as the operating system for underwriting decisions rather than a copilot bolted onto legacy policy-admin systems.",
    funding_history: [
      { date: "2025-11", event: "$100M Series D", valuation: null, lead: "Growth Equity at Goldman Sachs Alternatives", other_investors: "Emergence Capital, Caffeinated Capital, Stepstone Group, Pear VC (existing investors)" }
    ],
    disclosed_traction: [
      { date: "2025-11", metric: "total funding raised", value: "$180M+ across all rounds since 2020 founding (company-reported); no ARR, premium volume, or customer count disclosed" }
    ],
    qualitative_signal: [
      { date: "2026-03", note: "Appointed Tim Mossing as Chief Customer Officer, framed as supporting continued platform investment and global carrier expansion." },
      { date: "2026-09", note: "Named to the 2026 CB Insights Insurtech 50." }
    ],
    thesis_fit: "High — AI sits directly at the regulated underwriting decision point (risk selection and pricing) for carriers/MGAs/mutuals, not an assistive bolt-on; proprietary underwriting-outcome data is the moat the thesis calls for. Weak point: no ARR, premium, or customer-count figure has been disclosed despite $180M+ raised.",
    verdict: "watch",
    verdict_rationale: "A $100M Series D on top of $80M in prior rounds, continued C-suite build-out, and a 2026 industry-list placement are real momentum signals for a company sitting at a genuinely regulated decision point — but the complete absence of any disclosed revenue or customer-count figure after six years and $180M+ raised is a real gap worth re-checking at the next update.",
    last_updated: "2026-10-19"
  },
  {
    id: "e2b",
    name: "E2B",
    category: "agent-infrastructure",
    category_label: "Agent Infrastructure",
    subcategory: "Sandboxed code execution / agent runtime infrastructure",
    stage: "Series A",
    website: "https://e2b.dev",
    socials: { twitter: "unconfirmed", linkedin: "unconfirmed" },
    founding_team: "Vasek Mlejnsky (co-founder/CEO) and Tomas Valenta (co-founder/CTO) — childhood friends from the Czech Republic; Mlejnsky relocated to San Francisco in 2021 via the Pioneer accelerator. Founded 2023.",
    product_wedge: "Open-source cloud infrastructure giving each AI agent an isolated sandbox (Firecracker microVMs) to safely execute AI-generated code — a specific, named production problem (secure, scalable code execution for agents) rather than a generic agent-building framework; monetizes via managed cloud on top of the open-source core.",
    funding_history: [
      { date: "2025-07", event: "$21M Series A", valuation: null, lead: "Insight Partners", other_investors: "Decibel, Sunflower Capital, Kaya Capital; angel Scott Johnston (former Docker CEO)" }
    ],
    disclosed_traction: [
      { date: "2025-07", metric: "enterprise adoption", value: "88% of the Fortune 100 reported signed up (company-reported, no revenue/ARR disclosed)" },
      { date: "2025-07", metric: "named customers", value: "Hugging Face, Perplexity, Groq, Manus — Hugging Face and LMArena reportedly run tens of thousands of concurrent sandboxes" }
    ],
    qualitative_signal: [
      { date: "2025-07", note: "Positioned explicitly around open-source-core/paid-cloud distribution via developer adoption — the model the thesis flags as the one likely to win pre-Series B in this layer." }
    ],
    thesis_fit: "High — solves one specific, named production problem (secure isolated execution for agent-generated code) rather than competing on generic agent-builder ergonomics; open-source-core distribution with real large-logo usage (Hugging Face, Perplexity, Groq) matches the thesis's stated winning pattern for this layer.",
    verdict: "watch",
    verdict_rationale: "Narrow, concrete wedge (isolated agent code execution) with genuine large-scale usage from credible AI-native logos and an open-source distribution model matching the thesis's stated winning pattern — main caveat is the Series A is now over a year old with no newer funding or disclosed-revenue signal found this week, so freshness should be rechecked next pass.",
    last_updated: "2026-10-19"
  },
  {
    id: "catalyst",
    name: "Catalyst",
    category: "ai-native-fintech",
    category_label: "AI-native Fintech",
    subcategory: "Agentic trading / retail brokerage execution",
    stage: "Seed",
    website: "https://catalyst.app",
    socials: { twitter: "unconfirmed", linkedin: "unconfirmed" },
    founding_team: "Justin Zheng (co-founder/CEO, 25, ex-Worldcoin) and Dylan Iskandar (co-founder, 21, published DoD-affiliated cybersecurity research in high school). Founded 2025, operates as Catos Labs, Inc.",
    product_wedge: "AI agents that turn a retail investor's plain-language thesis into researched, backtested trading strategies with automated (non-custodial) execution across spot tokens, perpetuals, tokenized stocks, and prediction markets — every money-moving step requires explicit user confirmation, so the product is agent-assisted research/execution rather than fully autonomous trading.",
    funding_history: [
      { date: "2026-10-08", event: "$30M seed", valuation: null, lead: "Sequoia Capital", other_investors: "Jump Trading, Peak XV Partners, Lux Capital, AntiFund, Coinbase, Premji Invest" }
    ],
    disclosed_traction: [
      { date: "2026-10-08", metric: "pilot trading volume", value: "\"hundreds of millions\" of dollars in trading volume over a few weeks during a closed pilot with power traders (company-reported, not independently verified); product is waitlist-gated, not yet widely available" }
    ],
    qualitative_signal: [
      { date: "2026-10-08", note: "Elite-tier seed syndicate (Sequoia lead, plus Jump Trading and Coinbase as strategic participants) for a two-person founding team with no prior company track record." }
    ],
    thesis_fit: "Medium — sits squarely in the agentic-trading/agent-first-execution sub-thread the fintech thesis flags as the least-crowded and highest-priority area to source, and the investor syndicate is unusually strong for a seed round; held back from 'high' because every trade still requires human confirmation, so the AI is doing research/strategy generation rather than sitting at the actual regulated execution decision the thesis's 'wedge that wins' describes.",
    verdict: "watch",
    verdict_rationale: "Freshest signal sourced this week (closed Oct 8, 2026) with a top-tier lead (Sequoia) and real strategic participants (Jump Trading, Coinbase) validating the least-crowded fintech sub-thread named in the thesis — worth tracking closely, but the self-reported pilot-volume figure is unverified and the human-in-the-loop execution model means it isn't yet the fully agent-first brokerage the thesis is watching for.",
    last_updated: "2026-10-19"
  },
  {
    id: "chamelio",
    name: "Chamelio",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Legal (in-house legal ops / contract lifecycle management)",
    stage: "Series A",
    website: "https://www.chamelio.ai",
    socials: { twitter: "unconfirmed", linkedin: "https://www.linkedin.com/company/chamelio" },
    founding_team: "Alex Zilberman (co-founder/CEO), Gal Lellouche (co-founder/CTO), and Gil Banyas (co-founder/COO, former general counsel). Founded 2024, Israeli-founded with New York HQ.",
    product_wedge: "AI-native operating layer for in-house legal teams — drafts agreements from a company's own contract history, reviews and negotiates terms, routes requests, and manages obligations, positioned as a replacement for (not a copilot bolted onto) traditional contract lifecycle management systems.",
    funding_history: [
      { date: "2026-01", event: "Seed round", valuation: null, lead: "unconfirmed", other_investors: "brought total prior funding to ~$10M" },
      { date: "2026-09-22", event: "$26M Series A", valuation: null, lead: "Entrée Capital", other_investors: "Work-Bench, Emerge Ventures, Bright Pixel Capital" }
    ],
    disclosed_traction: [
      { date: "2026-09", metric: "ARR growth", value: "~4x since seed round (company-reported, no absolute ARR figure disclosed)" },
      { date: "2026-09", metric: "named customers", value: "Wiz, monday.com, Socure, AppsFlyer, Wonderful.ai, among 'hundreds' of customers (company-reported)" }
    ],
    qualitative_signal: [
      { date: "2026-09-22", note: "Raise earmarked for a proprietary 'legal action model' plus product/legal-engineering and onboarding — signals ambition to own more of the legal-ops workflow, not just contract review." }
    ],
    thesis_fit: "Medium — AI-native architecture and real named-customer traction fit the vertical thesis well on paper, but legal is explicitly called out as an already-crowded vertical in the thesis, and this tracker already holds Harvey (legal, broad), Ivo (contract AI specifically — direct product overlap), and Manifest OS (AI-native law firm model) — so the marginal differentiation of a fourth legal-adjacent logged company is thin without a sharper wedge than 'AI-native CLM.'",
    verdict: "revisit",
    verdict_rationale: "Genuinely strong reported metrics (~4x ARR growth, credible named customers, a focused Series A) for a well-regarded niche (in-house legal ops vs. law-firm-facing), but it is at minimum the fourth legal/contract-AI company in this tracker and overlaps directly with the already-logged Ivo on contract AI — worth revisiting only if it discloses an absolute ARR figure or a differentiator sharp enough to separate it from the pile.",
    last_updated: "2026-10-19"
  },
  {
    id: "miter",
    name: "Miter",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Construction (workforce management / back-office operations)",
    stage: "Series B",
    website: "https://www.miter.com",
    socials: { twitter: "unconfirmed", linkedin: "unconfirmed" },
    founding_team: "Connor Watumull (co-founder/CEO) and Tobin Paxton (co-founder/COO). Founded 2021, San Francisco.",
    product_wedge: "AI-powered workforce-management platform for construction contractors, connecting payroll, HR, field operations, job costing, and expenses — AI structures data from invoices/receipts/pay-rate tables, flags labor and job-cost trends, generates safety reports from photos/voice notes, and summarizes job status; proprietary payroll/job-cost data from a large share of the US construction workforce is the moat.",
    funding_history: [
      { date: "2025-05", event: "Series A", valuation: null, lead: "unconfirmed", other_investors: "Bessemer Venture Partners, Coatue (prior investors); prior total raised ~$38M" },
      { date: "2026-09-30", event: "$40M Series B", valuation: null, lead: "Battery Ventures", other_investors: "Bessemer Venture Partners, Coatue (existing)" }
    ],
    disclosed_traction: [
      { date: "2026-09-30", metric: "customers", value: "2,000+ contractors, tripled since the May 2025 Series A" },
      { date: "2026-09-30", metric: "workforce penetration", value: "~2% of all U.S. construction workers reportedly paid through the platform (company-reported)" }
    ],
    qualitative_signal: [
      { date: "2026-09-30", note: "Round explicitly earmarked for more AI product work on 'back offices and jobsites' plus US go-to-market expansion, rather than new geography or adjacent verticals." }
    ],
    thesis_fit: "High — construction is a named 'open window' vertical the thesis flags for extra sourcing attention, and Miter owns a proprietary, hard-to-replicate data asset (payroll/job-cost records across a meaningful share of the US construction workforce) rather than a thin feature bolt-on; some risk that the product is closer to 'AI-assisted back-office ops' than full autonomous execution of core construction work.",
    verdict: "watch",
    verdict_rationale: "Real, quantifiable penetration (2,000+ contractors, ~2% of US construction workers, tripled customer count in under 18 months) in an underhyped open-window vertical, backed by a credible growth-investor syndicate (Battery, Bessemer, Coatue) — the one caveat is that the AI today mostly automates back-office workflows (payroll, job costing) rather than autonomously executing the physical work itself, so it's closer to an 'AI-native ops layer' than the thesis's ideal 'software that does the work.'",
    last_updated: "2026-10-19"
  },
  {
    id: "prime-intellect",
    name: "Prime Intellect",
    category: "agent-infrastructure",
    category_label: "Agent infrastructure",
    subcategory: "Agent training / evaluation / compute infrastructure (RL environments, eval, inference, sandboxes)",
    stage: "Series A",
    website: "https://www.primeintellect.ai",
    socials: { twitter: "unconfirmed", linkedin: "unconfirmed" },
    founding_team: "Vincent Weisser (co-founder/CEO) and Johannes Hagemann (co-founder). Founded 2023, San Francisco.",
    product_wedge: "Full-stack infrastructure for training, evaluating, and deploying AI agents — RL environments (built on the open-source Verifiers library, 2,500+ community environments on its Environment Hub), hosted evaluation/benchmarking across 100+ open models, hosted large-scale training, inference (own hosted models plus a third-party model gateway), on-demand/reserved GPU compute sourced from 50+ providers, and sandboxed code execution — pitched as letting enterprises own their reward signals, sandboxes, and eval suites instead of depending on frontier labs.",
    funding_history: [
      { date: "2024-04", event: "$5.5M seed", valuation: null, lead: "unconfirmed" },
      { date: "2025-03", event: "$15M round", valuation: null, lead: "Founders Fund" },
      { date: "2026-07-08", event: "$130M Series A", valuation: 1000, lead: "Radical Ventures", other_investors: "NVIDIA Ventures, Intel Capital, Dell Technologies Capital, ICONIQ" }
    ],
    disclosed_traction: [
      { date: "2026-07", metric: "ARR", value: "$100M+ annualized revenue run-rate (company-reported, cited by TechCrunch)" },
      { date: "2026-07", metric: "customers", value: "6,000+ enterprise and startup clients (company-reported); named customers incl. Ramp, Zapier, Goodfire" }
    ],
    qualitative_signal: [
      { date: "2026-07-08", note: "Raise framed explicitly around enterprises owning their RL reward signals, sandboxes, and eval suites rather than depending on frontier labs; released INTELLECT-3, a 100B+ parameter MoE model, around the same period." }
    ],
    thesis_fit: "High — solves named production failure modes (ground-truth evaluation, training infrastructure, inference/compute control) that foundation model labs don't want to own as a business; founding team has operated this stack since 2023, not just built a demo; distribution blends open-source community adoption (Verifiers, Environment Hub) with enterprise paid infrastructure, matching the thesis's preferred pre-Series-B motion.",
    verdict: "watch",
    verdict_rationale: "Genuinely large, verifiable revenue ($100M+ ARR run-rate) and a strategic investor syndicate (NVIDIA, Intel, Dell) validate real enterprise demand for agent training/eval infrastructure rather than hype; the risk is scope creep — the stack now spans compute, inference, evals, and a hosted agent harness, which could dilute the focused wedge the thesis says actually wins.",
    last_updated: "2026-10-26"
  },
  {
    id: "copilotkit",
    name: "CopilotKit",
    category: "agent-infrastructure",
    category_label: "Agent infrastructure",
    subcategory: "Agent-to-application UI layer / frontend integration protocol (AG-UI)",
    stage: "Series A",
    website: "https://www.copilotkit.ai",
    socials: { twitter: "unconfirmed", linkedin: "unconfirmed" },
    founding_team: "Atai Barkai (co-founder/CEO, ex-Meta/Doximity developer infrastructure) and Uli Barkai (co-founder, head of growth). Operates as Tawkit, Inc.; based in Seattle; founded 2023.",
    product_wedge: "Open-source AG-UI protocol standardizing bi-directional communication between agentic backends (LangChain, Google ADK, Claude Agent SDK, CrewAI, etc.) and user-facing application frontends (React/Angular/Vue, iOS, Android, Slack, Teams, WhatsApp) — generative UI, human-in-the-loop approvals, frontend tools, shared state. Monetizes via a self-hosted 'CopilotKit Intelligence' enterprise product layered on the open-source core.",
    funding_history: [
      { date: "2026-05", event: "$27M raise (reported as ~$20M Series A plus a previously-unannounced $7M seed; exact split disputed across outlets)", valuation: null, lead: "Glilot Capital Partners, NFX, SignalFire", other_investors: "Discovery Ventures, Vermilion Cliffs Ventures, DVC, Abstraction Capital, 97212 Ventures, Deep Acre, J-Ventures, Gurtin Ventures, Fresh Fund" }
    ],
    disclosed_traction: [
      { date: "2026-05", metric: "adoption claim", value: "company says AG-UI is used by 'the majority of the Fortune 500s and Global 50' (unverified marketing claim, no independent confirmation found)" },
      { date: "2026-05", metric: "headcount", value: "~20 employees at time of raise" }
    ],
    qualitative_signal: [
      { date: "2026-05", note: "Raise earmarked for generative UI, self-improving agents that learn from human feedback, and pushing AG-UI as an open standard; expanding the Seattle team." }
    ],
    thesis_fit: "Low-to-medium — AG-UI addresses a real, named gap (how agents talk to app frontends) rather than being a pure chat-wrapper, and the open-source-core/paid-cloud model matches the thesis's preferred distribution motion; but it doesn't map to the thesis's three highest-conviction sub-categories (durable execution, evaluation, gateways/cost control), and the 'majority of Fortune 500' adoption claim is unverified company marketing rather than disclosed logos or revenue.",
    verdict: "revisit",
    verdict_rationale: "Real open-source traction and a differentiated wedge (agent-to-UI protocol) make this worth tracking, but there's no disclosed revenue or verified customer list to assess actual enterprise conversion, and the wedge sits adjacent to — not squarely inside — the production-reliability problems (durable execution, eval, cost control) the thesis flags as mattering most; revisit if a paid-customer count or ARR figure surfaces.",
    last_updated: "2026-10-26"
  },
  {
    id: "latent-health",
    name: "Latent (Latent Health)",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Healthcare (pharmacy / medication-access intelligence — prior authorization, appeals)",
    stage: "Series A",
    website: "https://www.latenthealth.com",
    socials: { twitter: "unconfirmed", linkedin: "unconfirmed" },
    founding_team: "Rishabh Jain and Sriram ('Sri') Somasundaram, co-CEOs; Somasundaram previously on the founding team of Hebbia and researched molecular binding patterns at Stanford. Founded 2022, San Francisco.",
    product_wedge: "Clinical agentic engine ('Clinical Reasoning Engine') automating the pharmacy/medication-access workflow end to end — prior authorization, appeals, and patient access — by reading EHR data, payer guidelines, and pharmacy operations and taking autonomous action rather than just assisting a human reviewer; proprietary integration depth across 60+ health systems is the moat.",
    funding_history: [
      { date: "2026-03-30", event: "$80M Series A", valuation: null, lead: "Spark Capital, Transformation Capital (co-led)", other_investors: "Conviction, McKesson Ventures, General Catalyst, Y Combinator; brings total raised to ~$93M (per Dealroom)" }
    ],
    disclosed_traction: [
      { date: "2026-03", metric: "health system partners", value: "grew from 4 to 45+ over the prior year; works with 50% of the top 20 U.S. health systems (company-reported)" },
      { date: "2026-03", metric: "outcome metric", value: "30%+ reduction in medication denials (company-reported)" },
      { date: "2026-10", metric: "scale", value: "60+ health systems, 5M+ patient medication journeys/year, incl. Mount Sinai, Yale New Haven Health, Ochsner Health, UNC Health (per company website)" },
      { date: "2026-10", metric: "named customer outcomes", value: "Mount Sinai: 15-20% YoY prescription volume growth absorbed without adding staff; Yale New Haven Health: 2x prior authorizations per person/month; Ochsner Health: appeal drafting cut from ~30 to ~7 minutes; St. Luke's Health System: $300K/yr labor cost avoided (company-reported case studies)" }
    ],
    qualitative_signal: [
      { date: "2026-03", note: "Raise explicitly framed around widening scope beyond prior authorization into the broader medication-access workflow (identify, access, treat, engage)." }
    ],
    thesis_fit: "High — healthcare is a named high-proof-point vertical in the thesis (alongside Abridge, Harvey, Sierra), and Latent's wedge (proprietary EHR/payer/pharmacy integration across 60+ health systems, autonomous prior-auth/appeals execution rather than assistive note-taking) fits the 'owns the full workflow' pattern the thesis rewards; distinct sub-niche (pharmacy/medication access) from the already-logged Bunkerhill Health (general health-system AI), Assort Health (patient-access voice agents), Adonis (RCM), and Take2 (recruiting).",
    verdict: "watch",
    verdict_rationale: "Real, dated, named-customer outcome metrics at a large and fast-growing health-system base (4 → 45+ in a year, now 60+) are the strongest evidence bar in this batch, and the vertical (medication access / prior auth) is a genuinely distinct niche from the other healthcare companies already in this tracker rather than a sixth copy of the same wedge.",
    last_updated: "2026-10-26"
  },
  {
    id: "ledgebrook",
    name: "Ledgebrook",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Insurance (AI-native E&S specialty carrier / MGA)",
    stage: "Growth (primary equity financing)",
    website: "https://www.ledgebrook.com",
    socials: { twitter: "unconfirmed", linkedin: "unconfirmed" },
    founding_team: "Gage Caligaris (founder/CEO), former actuary at Liberty Mutual and commodity-derivatives trader at Barclays. Founded 2021-2022 (sources conflict on exact year), Boston.",
    product_wedge: "'Blackbird,' an in-house AI underwriting platform that reads submissions, classifies risk, and calculates technical pricing for hard-to-place general liability, professional liability, and specialty E&S risks for mid-sized businesses, distributed exclusively through wholesale brokers; AI accelerates and prices risk but experienced human underwriters retain final underwriting authority.",
    funding_history: [
      { date: "2025-06", event: "$65M raise", valuation: null, lead: "unconfirmed" },
      { date: "2026-10-07", event: "$200M primary equity financing", valuation: null, lead: "Allianz X, Rockefeller Capital Management (co-led)", other_investors: "existing and new investors, not individually disclosed; paired with a separate multi-year reinsurance arrangement with Allianz Re" }
    ],
    disclosed_traction: [
      { date: "2026-10", metric: "cumulative written premium", value: "on track to surpass $1B cumulative written premium since underwriting began in 2023 (company-reported)" },
      { date: "2026-08", metric: "rating", value: "A- (Excellent) financial strength rating from AM Best" }
    ],
    qualitative_signal: [
      { date: "2026-10-07", note: "Raise paired with a strategic reinsurance deal (Allianz Re) rather than financial investors alone — signals the AI-underwriting thesis is being underwritten by a reinsurer, not just VCs." }
    ],
    thesis_fit: "Medium — AI sits directly at the underwriting/pricing decision point in a regulated, data-rich vertical (E&S specialty insurance), which is the thesis's core wedge; but Ledgebrook keeps a human underwriter as the final decision-maker (assistive, not fully autonomous execution), and it's the second 'AI-native company that takes on insurance risk itself as a carrier/MGA' in this tracker after Corgi Insurance, in an insurance vertical that already has a dozen-plus entries.",
    verdict: "revisit",
    verdict_rationale: "The $200M round size and blue-chip co-leads (Allianz X, Rockefeller Capital Management) plus a direct reinsurance commitment from Allianz Re are a real institutional signal that's hard to dismiss, but the underwriting itself is explicitly human-in-the-loop rather than autonomous, and insurance is now the most crowded vertical in this tracker — worth revisiting only if Ledgebrook discloses how much of the underwriting decision Blackbird actually makes without human override.",
    last_updated: "2026-10-26"
  },
  {
    id: "prism-data",
    name: "Prism Data",
    category: "ai-native-fintech",
    category_label: "AI-native fintech",
    subcategory: "Credit underwriting infrastructure (cash-flow underwriting / alternative credit data)",
    stage: "Series A",
    website: "https://www.prismdata.com",
    socials: { twitter: "unconfirmed", linkedin: "unconfirmed" },
    founding_team: "Jason Rosen (CEO/co-founder); also co-founder/CEO of Petal, from which Prism Data was spun out as a B2B data-infrastructure unit.",
    product_wedge: "Cash-flow underwriting infrastructure sold directly into lenders' underwriting stacks — CashScore (FCRA-compliant 1-999 score built from near-real-time bank-transaction history), plus Insights, Income, Categories, and the newer REFRACT AI engine that classifies transactions (e.g. separating earned income from borrowed funds); distributed through Equifax, Plaid, and embedded in decisioning platforms including Taktile and Alloy — AI sits directly inside the credit-approval/pricing decision, not a chat layer on top of it.",
    funding_history: [
      { date: "2023", event: "$5M seed", valuation: null, lead: "Obvious Ventures", other_investors: "Citi Impact Fund, Core Innovation Capital" },
      { date: "2026-10-19", event: "$20M Series A", valuation: null, lead: "Story Ventures", other_investors: "FINTOP, Core VC, Obvious Ventures, 1st & Main Growth Partners, Mana Ventures" }
    ],
    disclosed_traction: [
      { date: "2026-10", metric: "customers", value: "3 of the 5 largest U.S. fintech lenders; 6 of the 10 largest digital banks (company-reported)" },
      { date: "2026-10", metric: "distribution", value: "embedded in Equifax, Plaid, LexisNexis, and decisioning platforms Taktile and Alloy" }
    ],
    qualitative_signal: [
      { date: "2026-10-19", note: "Raise earmarked for US/Canada expansion and further investment in REFRACT, the newer AI transaction-classification engine, alongside the existing CashScore product." }
    ],
    thesis_fit: "High — AI sits directly at the regulated underwriting/pricing decision point (not a support layer), the founding team has deep fintech/credit-data operating history (spun out of Petal, a real consumer-lending company), and the product is proprietary transaction-level data infrastructure a bank can't easily replicate or buy off the shelf; distribution through major data aggregators (Equifax, Plaid) and decisioning platforms (including the already-logged Taktile) gives real reach without owning the full lending relationship.",
    verdict: "watch",
    verdict_rationale: "A disclosed customer base naming 3 of the top 5 U.S. fintech lenders and 6 of the top 10 digital banks, embedded distribution through Equifax/Plaid, and a fresh Series A (Oct 19, 2026) make this the cleanest regulated-decision-point fit sourced this week — the main caveat is Prism sells scoring infrastructure rather than making underwriting decisions itself, so it's closer to 'input to underwriting' than 'underwriting agent,' and valuation/ARR remain undisclosed.",
    last_updated: "2026-10-26"
  },
  {
    id: "eliseai",
    name: "EliseAI",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Housing & healthcare operations (agentic leasing / patient-access communications)",
    stage: "Series F",
    website: "https://www.eliseai.com",
    socials: { twitter: "https://x.com/elise_ai", linkedin: "https://www.linkedin.com/company/eliseai" },
    founding_team: "Minna Song (co-founder/CEO) and Stoyan 'Tony' Stoyanov (co-founder/CTO); founded 2017 as MeetElise, New York City.",
    product_wedge: "AI agents automating resident/prospect communications and leasing workflows for multifamily housing operators, expanded into healthcare patient-access/scheduling operations; recently launched Apollo, an agentic AI teammate that autonomously executes tasks across the Elise platform (messaging prospects, reassigning tasks/tours, updating knowledge, adjusting settings, building dashboards) within each user's permissions — an explicit move from assistive copilot toward autonomous execution.",
    funding_history: [
      { date: "2025-08", event: "$250M Series E", valuation: 2200, lead: "unconfirmed" },
      { date: "2026-09-29", event: "$350M raise (widely reported as Series F)", valuation: 4000, lead: "Andreessen Horowitz, Bessemer Venture Partners (co-led)", other_investors: "Ontario Teachers' Pension Plan (new); existing backers not individually disclosed" }
    ],
    disclosed_traction: [
      { date: "2026-06", metric: "ARR", value: "exceeds $200M (company-reported; exact figure and methodology not disclosed)" },
      { date: "2026-09", metric: "adoption", value: "company says roughly 1 in 6 US apartments run leasing conversations through EliseAI (one source says 1 in 5, ~6.5M units — figures conflict); named customer Asset Living (2nd-largest manager on the NMHC Top 50) runs 5 EliseAI modules across 450,000+ units" }
    ],
    qualitative_signal: [
      { date: "2026-09-29", note: "Raise coincided with the launch of Apollo, the company's first agentic AI teammate capable of autonomously executing platform tasks; proceeds earmarked for expanding the NYC HQ and standing up a new San Francisco engineering hub." }
    ],
    thesis_fit: "High — housing and healthcare are thesis-named proof-point verticals (alongside Abridge, Harvey, Sierra already in this tracker); EliseAI already has large, if company-reported, scale (>$200M ARR, blue-chip operator Asset Living across 450K+ units) and is explicitly shifting from assistive copilot to autonomous execution with Apollo, matching the thesis's described 18-month frontier move from 'time saved' to 'actions completed.'",
    verdict: "watch",
    verdict_rationale: "The most mature company sourced this week — doubling its valuation to $4B in about 13 months signals real, sustained demand, and the dated Apollo launch is a concrete product move toward autonomous execution rather than a cosmetic AI relabel; the caveat is that at $4B and 9 years old this is a late-stage bellwether comp (like Harvey/Sierra) rather than a ground-floor pick, and the >$200M ARR figure is unverified company messaging.",
    last_updated: "2026-11-02"
  },
  {
    id: "orkes",
    name: "Orkes",
    category: "agent-infrastructure",
    category_label: "Agent infrastructure",
    subcategory: "Durable execution / agentic workflow orchestration",
    stage: "Series B",
    website: "https://orkes.io",
    socials: { twitter: "https://twitter.com/orkesio", linkedin: "https://www.linkedin.com/company/orkes-inc" },
    founding_team: "Jeu George (co-founder/CEO), Viren Baraiya (co-founder/CTO, original creator of Netflix Conductor), Boney Sekh and Dilip Lukose (co-founders) — the team built and operated Conductor at Netflix before founding Orkes in 2021/2022; HQ Cupertino, CA.",
    product_wedge: "Commercializes Netflix's open-source Conductor workflow-orchestration engine (which Orkes now stewards after Netflix stepped back from maintenance), extended for agentic use cases — durable, stateful execution of long-running multi-step workflows and AI agents across failures/retries, plus newer Agentspan (a durable AI agent runtime) and an MCP Gateway exposing internal APIs to LLMs/agents; distribution blends open-source adoption with a paid enterprise cloud, matching the thesis's preferred pre-Series-B motion.",
    funding_history: [
      { date: "2024-02", event: "$20M Series A", valuation: null, lead: "Nexus Venture Partners" },
      { date: "2026-04-24", event: "$60M Series B", valuation: null, lead: "AVP", other_investors: "Prosperity7 Ventures (new); Nexus Venture Partners, Battery Ventures, Vertex Ventures US (existing); cumulative funding reported between ~$89M-$98.6M depending on source" }
    ],
    disclosed_traction: [
      { date: "2026-04", metric: "customers", value: "3,000+ global enterprises (company-reported); named production reference customer Naveo Commerce (European commerce platform running fulfillment/inventory agents on Orkes); broader logo list circulating in third-party blog coverage (Twilio, LinkedIn, JPMorgan Chase, Tesla, American Express, United Wholesale Mortgage, Quest Diagnostics, Woodside Energy) is unverified beyond the company's own figure" }
    ],
    qualitative_signal: [
      { date: "2026-01", note: "Expanded specifically into agent-oriented infrastructure (Agentspan durable agent runtime, MCP Gateway) beyond general microservice orchestration." },
      { date: "2026-04-24", note: "Raise explicitly framed around developers deploying AI 'confidently in production' — the durable-execution wedge, not a generic agent-builder pitch." }
    ],
    thesis_fit: "High — durable execution is one of the two sub-categories the thesis flags as most likely to matter in 3 years; the founding team operated Conductor at Netflix at massive production scale before founding the company (real prior operating experience, not a demo); open-source-core-plus-paid-cloud distribution matches the thesis's preferred pre-Series-B motion exactly.",
    verdict: "watch",
    verdict_rationale: "A named, verifiable production failure mode (durable execution for long-running agent workflows), a founding team with genuine prior-operator credibility, and a claimed 3,000+ enterprise customer base make this a strong fit; the key risk — flagged by the thesis's own consolidation warning — is that Temporal (already logged, $5B valuation off a $300M Series D) is a far larger, better-capitalized direct competitor in the same sub-category, so Orkes's path depends on differentiating beyond 'Conductor with agents bolted on.'",
    last_updated: "2026-11-02"
  },
  {
    id: "terrafirma",
    name: "TerraFirma",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Construction (semi-autonomous heavy equipment / remote-operated earthworks)",
    stage: "Series A",
    website: "https://terrafirma.build",
    socials: { twitter: "unconfirmed", linkedin: "https://www.linkedin.com/company/terrafirma-build/" },
    founding_team: "Noah Schochet (co-founder/CEO) and Noah McGuinness (co-founder/CTO), both former SpaceX engineers (Starshield, Starlink, Starship programs); founded 2024, Austin, TX.",
    product_wedge: "Full-stack platform combining AI-enabled pre-construction planning software, a remote command-and-control center, and retrofitted semi-autonomous heavy construction equipment (excavators and similar) for robotic earthworks and site operations; explicitly positioned as human-supervised remote/semi-autonomous rather than full automation — the goal is multiplying operator effectiveness, not workforce replacement.",
    funding_history: [
      { date: "2026-07-14", event: "$115M raise (reported as a $100M Series A plus ~$15M additional; exact structure unconfirmed)", valuation: null, lead: "Kleiner Perkins", other_investors: "Bain Capital Ventures, Glade Brook Capital, PEAK6, Magnetar Capital, BANNER VC, Saga Ventures, Trust Ventures, Definition Capital, Ravelin Capital" }
    ],
    disclosed_traction: [
      { date: "2026-07", metric: "traction", value: "company explicitly declined to disclose revenue, contract value, current machine count, or valuation; claims equipment operators can be up to 300% more effective (company-reported, unverified)" },
      { date: "2026-07", metric: "hiring plan", value: "plans to hire 300 employees over the next year and stand up a Texas manufacturing factory plus a mission-control center (stated plan, not yet realized)" }
    ],
    qualitative_signal: [
      { date: "2026-07-14", note: "Raise is explicitly benchmarked by press against category comp Bedrock Robotics (same 2024 founding year, ex-Waymo team, $270M Series B at $1.75B valuation in Feb 2026) — signals investor conviction that construction robotics is becoming a competitive, well-funded category rather than a one-off bet." }
    ],
    thesis_fit: "Medium — construction is one of the thesis's explicitly named 'open window' verticals worth extra sourcing attention, and TerraFirma's wedge (owning both the planning software and physical execution via retrofitted equipment) is a genuine full-workflow play rather than a point solution; but the thesis's vertical-SaaS scoring cues emphasize evidence of autonomous execution with disclosed revenue/ARR growth, and TerraFirma has disclosed zero revenue, customer, or deployed-machine figures — this reads as much like a capital-intensive hardware/robotics bet as an AI-native software company.",
    verdict: "revisit",
    verdict_rationale: "The construction vertical and combined software-plus-hardware approach are a good thesis match on paper, and a $115M round from Kleiner Perkins plus a credible SpaceX-engineering founding team is a real signal, but with zero disclosed revenue, customers, or machine-deployment data there is no way yet to tell whether this is 'software that does the work' or an expensive hardware bet still searching for product-market fit — revisit once usage or revenue numbers surface.",
    last_updated: "2026-11-02"
  },
  {
    id: "uptiq",
    name: "Uptiq",
    category: "ai-native-fintech",
    category_label: "AI-native fintech",
    subcategory: "Banking / credit-union AI agents (lending, wealth, embedded-finance orchestration)",
    stage: "Series B",
    website: "https://uptiq.ai",
    socials: { twitter: "unconfirmed", linkedin: "unconfirmed" },
    founding_team: "Snehal Fulzele (founder/CEO); founded 2022 as Cion Digital, later rebranded Uptiq; HQ reported as both McKinney and Dallas, TX (sources conflict). Recent senior hires (Aug 2026): Gagan Kanjlia, Chief Banking Officer (ex-Alkami Technology CPO, ex-Silicon Valley Bank CPO, 17 years at Capital One incl. founding the Capital One Garage); Amit Parmar, EVP Strategic Accounts & Data Strategy (ex-JPMorgan Chase GM/MD of Business Lending, 14 years at American Express incl. the Kabbage relaunch); Marc Billanti, SVP Sales (ex-JUDI.AI Chief Sales Officer, 25-year fintech sales career).",
    product_wedge: "Qore, an AI agent orchestration platform purpose-built for regulated financial institutions — deploys AI agents directly into lending, wealth-management, and embedded-finance workflows at community/regional banks and credit unions, plus a newer self-serve 'Qore for Builders' tier for fintechs and internal bank innovation teams; AI sits inside the underwriting/lending decision workflow itself rather than as a chat layer on top of it.",
    funding_history: [
      { date: "2025-10-29", event: "$12M raise", valuation: null, lead: "Silverton Partners", other_investors: "Live Oak Venture Partners, Tau Ventures, First Capital, Green Visor Capital" },
      { date: "2026-02-12", event: "$25M Series B", valuation: null, lead: "Curql", other_investors: "Silverton Partners, 645 Ventures, Broadridge, Green Visor Capital, Live Oak Ventures, First Capital, Epic Ventures, Tau Ventures, Evolution VC" }
    ],
    disclosed_traction: [
      { date: "2026-08-18", metric: "scale", value: "150+ financial institutions on the platform; processed $10B+ in cumulative loan balances (company-reported, exact measurement period not specified)" },
      { date: "2026-08-18", metric: "customers", value: "named customers/partners include Focus Financial Partners, Orion, Broadridge, Nano Banc, TransPecos Banks" },
      { date: "2026-02", metric: "outcome claims", value: "company claims customers see up to 41% faster underwriting decisions, 29% lower operational costs, and 2x loan-application volume without added headcount (company-reported, unverified)" }
    ],
    qualitative_signal: [
      { date: "2026-08-18", note: "Hired three senior banking/fintech operating executives (backgrounds at Capital One, Alkami, Silicon Valley Bank, JPMorgan Chase, American Express, JUDI.AI) specifically to scale bank/credit-union go-to-market." },
      { date: "2026-02-17", note: "Curql, a credit-union-owned fintech investment collaborative, made a strategic investment specifically to accelerate AI adoption across credit unions — a distribution-aligned investor, not just financial capital." }
    ],
    thesis_fit: "High — AI sits directly at the regulated lending/underwriting decision point inside banks and credit unions rather than a support/chat layer, which is exactly the thesis's core fintech wedge; Curql's strategic (not purely financial) investment is a credible distribution signal into a historically hard-to-penetrate buyer base (community banks/credit unions); the founding team and newer executive hires carry deep regulated-lending operating experience (Capital One, JPMorgan, American Express, SVB).",
    verdict: "watch",
    verdict_rationale: "$10B+ in processed loan balances and 150+ live financial-institution customers represent real, verifiable-scale production usage at a regulated decision point — the strongest fintech thesis-fit sourced this week — though the efficiency-metric claims (41% faster underwriting, etc.) are company-reported and unaudited, and no ARR figure has been disclosed, so watch rather than a higher-conviction call.",
    last_updated: "2026-11-02"
  },
  {
    id: "acrab",
    name: "Acrab",
    category: "agent-infrastructure",
    category_label: "Agent infrastructure",
    subcategory: "Edge compute / inference hardware for agentic AI (adjacent to core thesis sub-categories)",
    stage: "Series B",
    website: "https://acrab.ai",
    socials: { twitter: "unconfirmed", linkedin: "unconfirmed" },
    founding_team: "Dr. Ken Phua (founder/CEO), former co-CEO of Arm China; founded 2024, Singapore. Other co-founders not named in available press coverage.",
    product_wedge: "Full-stack agentic AI compute platform spanning custom silicon (GΞLIX 1, a 5nm edge AI system-on-chip), local LLM inference, system software, multimodal interfaces, and agent orchestration; flagship product Agent Box is a personal edge AI device claiming to run 100B+ parameter models locally without cloud dependency — the wedge is edge/on-device compute and inference cost/latency control for agents, distinct from the thesis's software-layer wedges (durable execution, evaluation, gateways).",
    funding_history: [
      { date: "2026-06", event: "$350M+ cumulative financing disclosed since 2024 founding (prior round-by-round breakdown not disclosed)", valuation: null, lead: "unconfirmed" },
      { date: "2026-08-06", event: "$130M Series B", valuation: null, lead: "Vertex Ventures SEA & India / Vertex Growth (reported as continuing existing backers; some coverage describes this as 'Vertex-backed' rather than a confirmed sole lead)", other_investors: "unnamed European and Southeast Asian institutional investors" }
    ],
    disclosed_traction: [
      { date: "2026-07-23", metric: "product launch", value: "launched GΞLIX 1 SoC and Agent Box hardware (first commercial product); claims 700 TOPS processing power and local inference of 100B+ parameter models (company-reported, unverified third-party benchmarks)" }
    ],
    qualitative_signal: [
      { date: "2026-08-06", note: "Vertex Holdings' CEO publicly framed the investment thesis around AI increasingly running at the edge rather than in the cloud — a different bet in kind from the thesis's described agent-infra wedges (durable execution, evaluation, gateways), which are cloud/software production-reliability problems." }
    ],
    thesis_fit: "Low — the thesis's agent-infrastructure wedge is explicitly about software solving named production-reliability problems (durable execution, evaluation, cost/latency control at the orchestration layer) and warns that 'the winners look boring — systems software,' not custom chips; Acrab is a capital-intensive hardware/silicon bet on edge inference, a fundamentally different business model with no disclosed revenue or customer traction to offset the mismatch.",
    verdict: "pass",
    verdict_rationale: "A large, well-capitalized raise ($350M+ total, $130M Series B from a credible Singapore investor syndicate) and a credible chip-industry founder (ex-Arm China co-CEO) make this notable, but the wedge — custom edge silicon for local agent inference — sits outside the thesis's defined agent-infrastructure sub-categories entirely, is far more capital-intensive and hardware-cycle-dependent than the software pattern the thesis says wins, and has zero disclosed revenue or customer traction to date.",
    last_updated: "2026-11-02"
  },
  {
    id: "sapiom",
    name: "Sapiom",
    category: "agent-infrastructure",
    category_label: "Agent infrastructure",
    subcategory: "Cost / latency control & inference routing",
    stage: "Series A",
    website: "https://sapiom.ai",
    socials: { twitter: "unconfirmed", linkedin: "unconfirmed" },
    founding_team: "Ilan Zerbib (founder/CEO); SF-based, founded 2025. No co-founders or prior-operating background found in available coverage — thin/unconfirmed.",
    product_wedge: "Routes AI-agent inference traffic across models to cut token costs and latency at scale; product suite is Sapiom Router, Agent Studio, and Runtime — a named production cost/latency-control wedge, not a generic agent builder.",
    funding_history: [
      { date: "2026-02", event: "$15M seed (date approximate)", valuation: null, lead: "unconfirmed" },
      { date: "2026-08-05", event: "$35M Series A ($50M total disclosed)", valuation: null, lead: "Dragonfly (Haseeb Qureshi joining board)", other_investors: "Accel, Gradient, Coinbase Ventures, Anthropic, Menlo Ventures" }
    ],
    disclosed_traction: [
      { date: "2026-08", metric: "usage", value: ">270M transactions processed, >100,000 agent runs/day (company-reported, not independently verified)" },
      { date: "2026-08", metric: "customer case study", value: "Polsia reportedly cut a $1.2M/mo Anthropic bill to ~$100K/mo (company-sourced claim, not independently verified)" }
    ],
    qualitative_signal: [
      { date: "2026-08-05", note: "Anthropic itself is a backer; reached $50M total raised within 11 months of founding." }
    ],
    thesis_fit: "High — cost/latency control at scale is explicitly named in theses.md as a winning agent-infra wedge, and Sapiom shows real usage metrics and logs proving the problem is real, per the thesis's high-fit scoring cue.",
    verdict: "watch",
    verdict_rationale: "Real, named production problem with disclosed usage metrics and a credible lead investor (plus Anthropic as backer), but the founding-team background is thin/unverified beyond the solo named founder, and the company is only 11 months old — worth tracking as a leading cost-control-wedge candidate while confirming team depth over time.",
    last_updated: "2026-11-09"
  },
  {
    id: "harper",
    name: "Harper",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Commercial insurance brokerage",
    stage: "Series A",
    website: "https://harperinsure.com",
    socials: { twitter: "unconfirmed", linkedin: "https://linkedin.com/company/harperinsure" },
    founding_team: "Dakotah Rice (CEO) and Tushar Nair (co-founder/CTO) — both previously built Poolit (since shut down), giving them real prior operating experience in the insurance-adjacent space.",
    product_wedge: "Harper is itself the commercial-insurance brokerage, not software sold to brokers — AI automates submission routing, carrier follow-up, and underwriting prep end to end, replacing the brokerage workflow rather than assisting it.",
    funding_history: [
      { date: "2026-02-25", event: "Combined seed + Series A, ~$47M ($46.8M per some reports)", valuation: null, lead: "Emergence Capital", other_investors: "Y Combinator, Peak XV, Antler, 10X Founders, Fellows Fund, Outset Capital" }
    ],
    disclosed_traction: [
      { date: "2026-02", metric: "customers", value: ">5,000 customers; >1,000 new customers/month vs. 20-30/month for a typical human-led brokerage team (company-reported)" }
    ],
    qualitative_signal: [
      { date: "2026-02", note: "Competes directly with Gyde, Vantel, and FurtherAI (already tracked) in AI-native insurance brokerage — a crowding signal in this specific sub-niche." }
    ],
    thesis_fit: "High — matches the vertical-SaaS thesis's high-fit cue of 'evidence of autonomous execution (not just assistive copilot)' and 'owning a full end-to-end workflow'; Harper replaces the brokerage itself rather than bolting AI onto existing broker software.",
    verdict: "watch",
    verdict_rationale: "Genuine autonomous-execution wedge with disclosed customer-growth numbers and operator-founders with relevant prior-company experience, but the sub-niche (AI-native commercial insurance brokerage) is getting crowded fast with 3+ well-funded competitors — worth tracking as an early leader rather than a ground-floor pick.",
    last_updated: "2026-11-09"
  },
  {
    id: "bobyard",
    name: "Bobyard",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Construction estimating / takeoffs",
    stage: "Series A",
    website: "https://bobyard.com",
    socials: { twitter: "unconfirmed", linkedin: "https://linkedin.com/company/bobyard" },
    founding_team: "Michael Ding, founder (Stanford-trained engineer); founded 2023. No co-founders found in available coverage.",
    product_wedge: "Computer-vision/NLP models that automate construction takeoffs and estimates, starting in landscaping and expanding trade by trade into electrical, plumbing, drywall, flooring, HVAC, and framing — a path to owning more of the estimating workflow over time.",
    funding_history: [
      { date: "2025-12-10", event: "$35M Series A", valuation: null, lead: "8VC", other_investors: "Pear VC, Primary Venture Partners, Tishman Speyer, RXR, Caffeinated Capital, Merrick Ventures" }
    ],
    disclosed_traction: [
      { date: "2025-12", metric: "customers", value: "~3,000 customers at raise announcement; company stated plan to triple by end of 2026 (company-reported, unverified)" }
    ],
    qualitative_signal: [
      { date: "2026-04", note: "Shipped 'Bobyard 2.0' unified AI workbench." },
      { date: "2026", note: "Launched trade-specific products roughly every 1-2 months through 2026 (plumbing, electrical, flooring/drywall/paint) — a concrete, observable moat-building cadence." }
    ],
    thesis_fit: "High — construction is explicitly flagged in theses.md as an 'open window' vertical worth extra sourcing attention (less crowded than legal/healthcare), and Bobyard shows real disclosed customer-count traction plus the trade-by-trade expansion the thesis names as the winning wedge pattern.",
    verdict: "watch",
    verdict_rationale: "Real estate/construction strategics (Tishman Speyer, RXR) in the cap table signal genuine customer-side validation, and the trade-expansion cadence is a concrete, observable moat-building motion rather than hype — a solid pick in an underexplored vertical.",
    last_updated: "2026-11-09"
  },
  {
    id: "kastle",
    name: "Kastle",
    category: "ai-native-fintech",
    category_label: "AI-native fintech",
    subcategory: "Consumer lending servicing / collections agents",
    stage: "Series A",
    website: "https://kastle.ai",
    socials: { twitter: "unconfirmed", linkedin: "https://linkedin.com/company/kastleai" },
    founding_team: "Rishi Choudhary (CEO) and Nitish Poddar (CTO); founded 2024 (YC S24).",
    product_wedge: "AI voice/messaging agents that run on top of lenders' existing legacy core systems (no rip-and-replace), starting with mortgage/consumer-lending servicing and collections communications.",
    funding_history: [
      { date: "2026-09-22", event: "$24M Series A", valuation: null, lead: "Insight Partners", other_investors: "Y Combinator, Commerce Ventures (existing); Fifth Wall (new per some sources, disputed as existing by others)" }
    ],
    disclosed_traction: [
      { date: "2026-09", metric: "named customers", value: "Newrez, Valley Bank, Carrington Mortgage Services, New American Funding, Planet Home, Selene Finance" },
      { date: "2026-09", metric: "transaction volume", value: ">$1.8B processed by agents (company-reported, not independently verified)" }
    ],
    qualitative_signal: [],
    thesis_fit: "Mixed/low — theses.md's high-fit cue requires AI sitting at a regulated decision point (underwriting/risk/execution/compliance); Kastle's current wedge is servicing/collections-communications automation, closer to the pattern theses.md explicitly flags as overhyped ('AI copilot for your bank' tools that don't touch the actual decision, really just support-ticket deflection with fintech branding).",
    verdict: "revisit",
    verdict_rationale: "Credible funding (Insight Partners-led), named enterprise lending customers, and real operational traction, but the product sits one layer below the regulated decision point the thesis rewards most — worth revisiting if/when Kastle's agents move into actual underwriting or credit-risk decisioning rather than servicing comms.",
    last_updated: "2026-11-09"
  },
  {
    id: "paygentic",
    name: "Paygentic",
    category: "ai-native-fintech",
    category_label: "AI-native fintech",
    subcategory: "Agentic payments / usage-based billing infrastructure",
    stage: "Pre-seed",
    website: "https://paygentic.io",
    socials: { twitter: "unconfirmed", linkedin: "https://linkedin.com/company/paygentic" },
    founding_team: "Susan O'Neill and Samuel Alarco Cantos, co-founders. HQ disputed across sources (SF, Tel Aviv, Dublin, London all appear) — unconfirmed.",
    product_wedge: "Billing/payments infrastructure built for AI-native, agent-driven businesses — hybrid/usage-based/outcome-based billing models for companies with variable AI compute costs that legacy billing systems can't handle.",
    funding_history: [
      { date: "2025-10-23", event: "$2M pre-seed (figure disputed across sources: $2.0M vs. €1.7M)", valuation: null, lead: "MiddleGame Ventures", other_investors: "Anamcara Capital, Aperture, Tech Operators" }
    ],
    disclosed_traction: [],
    qualitative_signal: [],
    thesis_fit: "Thematically high but unproven — theses.md explicitly flags agentic payments as 'the newest and least-crowded sub-thread — worth disproportionate sourcing attention,' and Paygentic is a direct hit on that named sub-thread, though with no disclosed traction to date.",
    verdict: "revisit",
    verdict_rationale: "Thesis-aligned sub-category with real (if tiny) institutional backing, but the signal is thin: no disclosed customer or revenue traction, basic facts (HQ, exact raise amount) conflict across sources, and the round is now over a year old with no follow-on reported — worth a check-in for a Series A or clearer public disclosure before upgrading to watch.",
    last_updated: "2026-11-09"
  },
  {
    id: "graphon-labs",
    name: "Graphon Labs",
    category: "agent-infrastructure",
    category_label: "Agent infrastructure",
    subcategory: "Persistent memory / context infrastructure for agents",
    stage: "Series A",
    website: "https://www.graphon.ai",
    socials: { twitter: "unconfirmed", linkedin: "unconfirmed" },
    founding_team: "Arbaaz Khan (CEO) and Clark Zhang (CTO), co-founders, grew out of their PhD work on graphons for robot memory; a secondary source also names Deepak Mishra as COO (unconfirmed). ~20-person team based in San Francisco.",
    product_wedge: "Builds graph-based persistent memory for AI agents ('Persistent Intelligence') so agents can continuously access, recall, and build on everything that happened in prior sessions — a named fix for the production failure mode of agents losing context/state across long-running or repeated interactions, rather than a generic memory/vector-DB wrapper.",
    funding_history: [
      { date: "2026-05-14", event: "$8.3M seed (reported as Graphon AI)", valuation: null, lead: "unconfirmed" },
      { date: "2026-11-10", event: "$35M Series A (total funding $43.3M disclosed)", valuation: null, lead: "RRE Ventures", other_investors: "HP, Energy Impact Partners, Hitachi Ventures, Gaia VC" }
    ],
    disclosed_traction: [
      { date: "2026-11", metric: "named customers", value: "HP, Hitachi, and the San Francisco 49ers are cited as early customers (company-reported, not independently verified)" },
      { date: "2026-11", metric: "benchmark", value: "Company reports 93.9% on LoCoMo and 81.7% on ATM-Bench — self-reported benchmarks, not independently verified" }
    ],
    qualitative_signal: [
      { date: "2026-11-10", note: "Series A closed at ~4.2x the seed valuation roughly 180 days after the seed closed, per secondary coverage; company rebranded from 'Graphon AI' to 'Graphon Labs' between the two rounds." }
    ],
    thesis_fit: "High — theses.md names memory layers among the fragmented agent-infra sub-categories and calls out 'durable state across long-running agent workflows' as a wedge the labs won't solve themselves; Graphon's context-persistence problem is named and concrete, and named enterprise customers (HP, Hitachi) support that the problem is real rather than hypothetical.",
    verdict: "watch",
    verdict_rationale: "Fast follow-on (4.2x in ~180 days) from a credible infra-focused lead (RRE) plus strategic corporate backers (HP, Hitachi, Energy Impact Partners) and named enterprise customers give this real signal on a thesis-aligned wedge; the main caveat is that traction figures and benchmarks are entirely company-reported, and the team's operating (vs. academic) background is still thin in public coverage.",
    last_updated: "2026-11-16"
  },
  {
    id: "plurai",
    name: "Plurai",
    category: "agent-infrastructure",
    category_label: "Agent infrastructure",
    subcategory: "Agent evaluation / pre-launch simulation (digital-twin pretraining)",
    stage: "Seed",
    website: "https://www.plurai.ai",
    socials: { twitter: "unconfirmed", linkedin: "https://linkedin.com/company/plurai" },
    founding_team: "Ilan Kadar and Elad Levi, co-founders, both previously at Nexar (dashcam/computer-vision startup); Kadar's background includes self-driving simulation work with Waymo, a direct precedent for applying autonomous-vehicle-style simulation testing to AI agents.",
    product_wedge: "Builds a digital twin of an enterprise's AI agent plus its environment (knowledge base, tools, policies), runs thousands of simulated scenarios to surface failures before an agent ever reaches production, auto-generates fixes, and uses the simulation data to train small, per-agent language models — ground-truth evaluation of agent decisions pre-launch, not just post-hoc output-quality scoring.",
    funding_history: [
      { date: "2026-11-11", event: "$13M seed (announced alongside general-availability launch)", valuation: null, lead: "Team8", other_investors: "U&I, Velocity, Mercer" }
    ],
    disclosed_traction: [
      { date: "2026-11-11", metric: "product stage", value: "Moved from a limited private pilot with select partners/customers to general availability with a free tier; no named customers, ARR, or usage volume disclosed" }
    ],
    qualitative_signal: [
      { date: "2026-11-11", note: "Some aggregator sites list conflicting figures (a $20M seed in Feb 2026, $10M total raised); the PR Newswire release and TechCrunch-sourced coverage of the Nov 11 $13M round are treated as the reliable source here." }
    ],
    thesis_fit: "High — theses.md explicitly flags 'ground-truth evaluation of agent decisions (not just output quality)' as one of the two agent-infra sub-categories most likely to matter in 3 years, and the founders' prior production experience building and testing autonomous systems (via Nexar/Waymo-adjacent work) matches the thesis's high-fit cue of a team that has 'operated agents in production before.'",
    verdict: "watch",
    verdict_rationale: "Direct hit on the evaluation/simulation wedge theses.md calls out as a durable sub-category, with a founding team whose self-driving-simulation background is a genuine, named precedent rather than a generic AI pivot; downgraded from a stronger conviction only because the company just moved from private pilot to GA and has no disclosed customers, revenue, or usage metrics yet.",
    last_updated: "2026-11-16"
  },
  {
    id: "permitflow",
    name: "PermitFlow",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Construction permitting, inspections & license-management workflow automation",
    stage: "Series B",
    website: "https://www.permitflow.com",
    socials: { twitter: "unconfirmed", linkedin: "unconfirmed" },
    founding_team: "Francis Thumpasery (CEO) and Sam Lam (CTO), co-founders, Y Combinator W22; Lam previously a software engineer at Uber and studied CS & Statistics at Harvard. Company founded 2021/2022 (sources disagree on exact year).",
    product_wedge: "AI agents handle the construction permitting workflow end-to-end for contractors and developers — permit filing, inspections coordination, and license management — built on a proprietary set of 12M+ permitting data points, replacing the manual permit-chasing workflow rather than just assisting a permit coordinator.",
    funding_history: [
      { date: "2023 (approximate)", event: "$5.5M seed", valuation: null, lead: "unconfirmed" },
      { date: "2024-02 (approximate)", event: "$31M Series A", valuation: null, lead: "Kleiner Perkins" },
      { date: "2025-12-02", event: "$54M Series B (total raised ~$90M per one unconfirmed secondary source)", valuation: "~$500M per a single secondary source (Foundamental), not independently confirmed", lead: "Accel", other_investors: "Kleiner Perkins, Felicis, Initialized Capital, Altos Ventures, Y Combinator" }
    ],
    disclosed_traction: [
      { date: "2025-12", metric: "efficiency claim", value: "Company claims its agents cut permitting timelines by up to 60% and workload by 90% (company-reported, not independently verified)" },
      { date: "2025-12", metric: "named customers", value: "One secondary report (repeated by a second outlet) names Amazon, IKEA, and Lennar as customers — not independently confirmed via a primary source" }
    ],
    qualitative_signal: [],
    thesis_fit: "High — theses.md names construction explicitly as a vertical with an 'open window' worth disproportionate sourcing attention precisely because it's less crowded than legal/healthcare/CX, and PermitFlow owns a full regulated workflow (permitting/inspections/licensing) backed by a proprietary data moat (12M+ permitting data points) that a horizontal platform can't easily replicate.",
    verdict: "watch",
    verdict_rationale: "Real end-to-end workflow ownership in an explicitly-flagged open-window vertical, a proprietary data moat, and a Series B from top-tier investors (Accel, Kleiner Perkins) make this a strong thesis fit; kept at 'watch' rather than higher conviction because the efficiency claims and named customers are not independently verified and basic facts (founding year, total raised, valuation) conflict across secondary sources.",
    last_updated: "2026-11-16"
  },
  {
    id: "enfi",
    name: "EnFi",
    category: "ai-native-fintech",
    category_label: "AI-native fintech",
    subcategory: "Agentic commercial lending / credit underwriting",
    stage: "Series A",
    website: "https://www.enfi.ai",
    socials: { twitter: "unconfirmed", linkedin: "https://www.linkedin.com/company/enfi-ai/" },
    founding_team: "Joshua Summers (CEO), Scott Weller (CTO), and Michelle Breitman Hipwood (CFO), co-founders; company founded 2023, based in Boston. No prior-company/operating background disclosed in available coverage beyond titles — thin/unconfirmed.",
    product_wedge: "AI agents handle commercial lending workflows end-to-end — deal screening, credit analysis, and portfolio monitoring — for banks, private credit funds, credit unions, and fintech lenders, putting AI directly at the regulated credit-decisioning point rather than assisting a human underwriter.",
    funding_history: [
      { date: "2024 (approximate)", event: "$7.5M seed", valuation: null, lead: "Unusual Ventures" },
      { date: "2026-02-04", event: "$15M Series A (total funding $22.5M disclosed)", valuation: null, lead: "FINTOP", other_investors: "Patriot Financial Partners, Commerce Ventures, Unusual Ventures, Boston Seed Capital" }
    ],
    disclosed_traction: [
      { date: "2026-02", metric: "customer segments", value: "Used by banks, private credit funds, credit unions, and fintech lenders per company/press description — no named customers, customer count, or ARR disclosed" }
    ],
    qualitative_signal: [
      { date: "2026-02-04", note: "Covered by Reuters and multiple fintech trade outlets as part of a broader wave of agentic-AI-in-credit-decisioning raises; positioned by the company as building an 'AI credit workforce.'" }
    ],
    thesis_fit: "High — theses.md's fintech scoring cue is explicit that high fit means 'AI sits at a regulated decision point (underwriting/risk/execution/compliance), not just a chat UI,' and EnFi's agents sit directly in deal screening and credit analysis/decisioning, the core regulated decision point in commercial lending.",
    verdict: "watch",
    verdict_rationale: "Textbook thesis fit on the regulated-decision-point criterion with a credible fintech-focused lead investor (FINTOP) and a real follow-on round, but the public record discloses no named customers, customer counts, or ARR, and the founding team's prior fintech/regulatory operating experience isn't documented beyond titles — worth tracking for a disclosed-traction update before upgrading conviction further.",
    last_updated: "2026-11-16"
  },
  {
    id: "worth",
    name: "Worth",
    category: "ai-native-fintech",
    category_label: "AI-native fintech",
    subcategory: "SMB onboarding, identity & underwriting risk decisioning",
    stage: "Series A",
    website: "https://www.worth.ai",
    socials: { twitter: "unconfirmed", linkedin: "unconfirmed" },
    founding_team: "Sal Rehmetullah and Suneera Madhani, co-founders — both previously co-founded and built Stax, a payments-processing company; Jacques Fu as CTO. Real, verifiable repeat-founder fintech operating experience.",
    product_wedge: "A 'crosswalking engine' that links business-identity data across sources to automate identity verification, fraud detection, and credit-risk assessment for banks, fintechs, and payment processors onboarding small/medium businesses — AI sits at the onboarding/underwriting decision point rather than being a chat layer bolted onto existing onboarding software.",
    funding_history: [
      { date: "unconfirmed", event: "$2.55M seed", valuation: null, lead: "unconfirmed" },
      { date: "2026-03-24", event: "$30M Series A", valuation: null, lead: "Fulcrum Equity Partners", other_investors: "Amex Ventures, TTV Capital" }
    ],
    disclosed_traction: [],
    qualitative_signal: [
      { date: "2026-03-24", note: "Company says it will use the round to launch a 'Worth Wallet' onboarding product and plans pilots with mid-size banks in late 2026 (forward-looking, not yet realized). A claim that the crosswalking engine links '700M+ businesses across 200+ countries' appears only in a low-reliability aggregator profile and is not verified here." }
    ],
    thesis_fit: "Moderate-to-high — the product sits at a regulated decision point (identity/fraud/credit-risk at onboarding) per theses.md's high-fit cue, and the founding team has real, verifiable fintech operating experience (Stax), but no ARR, customer count, or named bank/fintech customer is disclosed, and the underwriting/compliance sub-category is already well represented in this tracker (Taktile, Casca, Prism Data, Spektr, Hadrius), raising the bar for what counts as differentiated here.",
    verdict: "revisit",
    verdict_rationale: "Strong repeat-founder signal and a thesis-aligned regulated-decision-point wedge keep this from a 'pass,' but with zero disclosed traction (no ARR, no named customers, pilots still forward-looking as of the raise) and a crowded underwriting/compliance sub-category already well covered in the tracker, this is better revisited once Worth discloses real bank/fintech customer traction than scored 'watch' on team pedigree alone.",
    last_updated: "2026-11-16"
  },
  {
    id: "traversal",
    name: "Traversal",
    category: "agent-infrastructure",
    category_label: "Agent infrastructure",
    subcategory: "AI SRE / production incident diagnosis & reliability",
    stage: "Series B",
    website: "https://traversal.com",
    socials: { twitter: "https://x.com/traversal_ai", linkedin: "https://www.linkedin.com/company/traversal-ai/" },
    founding_team: "Anish Agarwal (CEO) with co-founders Raj Agrawal, Ahmed Lone and Raaz Dwivedi — per Sequoia, three PhDs from MIT/Berkeley/Columbia/Cornell with backgrounds in causal ML and reinforcement learning, plus a former Citadel Securities quant trader; founded 2024, launched out of stealth June 2025.",
    product_wedge: "An autonomous 'AI SRE' agent that investigates and fixes production incidents and continuously triages alerts, built on a self-updating 'Production World Model' that distinguishes true multi-hop root causes from coincidental correlations; deploys read-only by default with bring-your-own-cloud/bring-your-own-model options — a named production-reliability failure mode, not a generic agent framework.",
    funding_history: [
      { date: "2025-06", event: "$48M combined seed + Series A at launch from stealth", valuation: null, lead: "Sequoia Capital, Kleiner Perkins", other_investors: "NFDG, Hanabi" },
      { date: "2026-11-03", event: "$120M Series B", valuation: 1000, lead: "Kleiner Perkins, Redpoint Ventures, Khosla Ventures (co-led)", other_investors: "Sequoia Capital, Battery Ventures, Amex Ventures (existing backers Kleiner Perkins and Sequoia increased their stakes)" }
    ],
    disclosed_traction: [
      { date: "2026-11", metric: "ARR growth", value: "Company says ARR grew ~9x year-over-year as of the Series B announcement (company-reported, not independently verified)" },
      { date: "2026-11", metric: "named customers", value: "PepsiCo, Nubank" }
    ],
    qualitative_signal: [
      { date: "2026-11-03", note: "Total funding reaches ~$173M at a $1B valuation roughly 17 months after launch. Redpoint's partners called it the fastest-growing and largest AI SRE vendor by scale (investor claim, not independently verified); March 2026 saw six senior GTM/engineering leadership hires." }
    ],
    thesis_fit: "High — theses.md's agent-infrastructure cue is explicit that the winning wedge is 'solving one gnarly, concrete production problem... closer to systems software for a new runtime,' and Traversal's root-cause diagnosis/incident-fix agent is exactly that, evidenced by named enterprise customers (PepsiCo, Nubank) rather than a hypothetical use case; it sits closer to the observability/reliability sub-category theses.md flags as one of the two most likely to matter in 3 years.",
    verdict: "watch",
    verdict_rationale: "Textbook production-reliability wedge with real named customers and a credible, technical founding team, but a $1B valuation and $173M total raised after only ~17 months puts it in the same 'bellwether, already richly valued' bucket as Harvey/Sierra/Temporal in this tracker rather than a ground-floor pick — worth tracking as the category comp for AI-driven incident response/SRE.",
    last_updated: "2026-11-23"
  },
  {
    id: "grailpay",
    name: "GrailPay",
    category: "ai-native-fintech",
    category_label: "AI-native fintech",
    subcategory: "Risk decisioning infrastructure for instant & agentic B2B payments",
    stage: "Series A",
    website: "https://www.grailpay.com",
    socials: { twitter: "https://x.com/grailpay", linkedin: "https://www.linkedin.com/company/grailpay" },
    founding_team: "Not disclosed in public sources found (company site links only to a careers page, no named founders) — flag for next update.",
    product_wedge: "A composable risk-decisioning engine paired with a payments platform ('Account Intelligence') that verifies bank-account ownership, checks historical payment reliability, and assesses the risk of moving funds before settlement — combining first-party payments-processing data with third-party sources, explicitly positioned for instant and agentic payments via a 'Payments Identity Network.'",
    funding_history: [
      { date: "2026-06-25", event: "$10.5M Series A", valuation: null, lead: "MissionOG", other_investors: "EJF Ventures, Counterpart Ventures, Construct Capital, Commerce Ventures, SSC Venture Partners" }
    ],
    disclosed_traction: [
      { date: "2026-06", metric: "total funding", value: "$17.2M raised to date" },
      { date: "2026-06", metric: "network coverage / churn", value: "Company claims its network covers 99%+ of US bank accounts and zero customer churn to date — company-sourced figures, not independently verified" }
    ],
    qualitative_signal: [
      { date: "2026-06-25", note: "Funds earmarked for data/modeling research and go-to-market expansion specifically into instant and agentic payments — theses.md calls agentic payments 'the newest and least-crowded sub-thread' in AI-native fintech, worth disproportionate sourcing attention." }
    ],
    thesis_fit: "High — theses.md's fintech high-fit cue is 'AI sits at a regulated decision point (underwriting/risk/execution/compliance), not just a chat UI,' and GrailPay's risk-decisioning model sits directly in the authorization path before funds move, on the specific agentic-payments sub-thread the thesis flags as least crowded.",
    verdict: "watch",
    verdict_rationale: "Clean thesis-fit on the exact regulated-decision-point and agentic-payments criteria theses.md highlights, with a credible fintech-focused Series A investor syndicate, but it's an early, small round ($10.5M) with no named customers or independently verifiable scale claims and an undisclosed founding team — worth tracking for a traction update before upgrading conviction.",
    last_updated: "2026-11-23"
  },
  {
    id: "agave",
    name: "Agave",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Construction financial back-office automation",
    stage: "Series A",
    website: "https://www.useagave.com",
    socials: { twitter: "unconfirmed", linkedin: "unconfirmed" },
    founding_team: "Tom Reno, John Zucchi and Pooria Azimi, co-founders; founded late 2021 in San Francisco, went through YC (W22).",
    product_wedge: "AI agents and integrations connecting contractors' field and accounting systems to automate back-office work — AP invoice capture/approval/ERP posting, expense/card reconciliation, vendor compliance and insurance-document tracking, two-way ERP sync, and an MCP server exposing project/ERP data to ChatGPT, Claude and Copilot — owning the data-integration layer specific to construction financial workflows rather than a generic bolt-on.",
    funding_history: [
      { date: "2026-07-07", event: "$15M Series A", valuation: null, lead: "Accel", other_investors: "Y Combinator (continued); one source adds Khosla Ventures and Spencer Rascoff as unconfirmed" }
    ],
    disclosed_traction: [
      { date: "2026-07", metric: "customers", value: "'600+ contractors' per company website (self-reported); no ARR or revenue figure disclosed" },
      { date: "2026-07", metric: "total funding", value: ">$20M raised since 2021 founding" }
    ],
    qualitative_signal: [
      { date: "2026-07-07", note: "Construction is explicitly named in theses.md as a vertical with an 'open window' going into H2 2026, worth extra sourcing attention precisely because legal/healthcare/CX are already crowded — Agave is the first construction-financials-specific pick logged in this tracker." }
    ],
    thesis_fit: "Moderate-to-high — hits theses.md's 'open window' vertical criterion squarely (construction, not legal/healthcare/CX), and the ERP/field-system integration is a real workflow-access moat a horizontal platform can't easily replicate; but the product is still closer to assistive back-office automation (AP, compliance, ERP sync) than full autonomous execution of a regulated decision, and no ARR is disclosed.",
    verdict: "watch",
    verdict_rationale: "Best-fit pick this week against theses.md's explicit construction 'open window' callout, with a real customer base (600+ contractors) and a credible Accel-led Series A, but the lack of any disclosed ARR and an unverified/undisclosed social presence keep this a step below the tracker's most-evidenced vertical SaaS picks (e.g. Model ML, XBuild) until revenue traction surfaces.",
    last_updated: "2026-11-23"
  },
  {
    id: "griffin",
    name: "Griffin",
    category: "ai-native-fintech",
    category_label: "AI-native fintech",
    subcategory: "Agent-first embedded banking infrastructure (BaaS + agentic banking/stablecoins)",
    stage: "Series B",
    website: "https://www.griffin.com",
    socials: { twitter: "https://x.com/griffinbank", linkedin: "https://www.linkedin.com/company/griffin-bank/" },
    founding_team: "David Jarvis (CEO, ex-Airbnb/CircleCI infrastructure engineer, worked on Standard Treasury's core banking system) and Allen Rohner (CTO, Clojure contributor, CircleCI co-founder) — co-founded the company in 2017 in London; Griffin received a full UK banking licence from the PRA/FCA in March 2024.",
    product_wedge: "A fully licensed UK bank offering embedded bank accounts, payments, and KYC/onboarding ('Verify') via API, now extending into card issuing, stablecoin reserve infrastructure, and an MCP server that lets AI agents interact directly with its banking APIs ('agentic banking') — the regulatory licence itself, not just the AI layer, is the moat.",
    funding_history: [
      { date: "2020-02", event: "£3M seed", valuation: null, lead: "unconfirmed" },
      { date: "2026-11-11", event: "$20M Series B", valuation: 100, lead: "Octagon Partners", other_investors: "Notion Capital, A+ Ventures, Nordic Ninja, Breega (per one tracker, not independently cross-verified)" }
    ],
    disclosed_traction: [
      { date: "2026-11", metric: "customers / payment volume", value: "80+ customer companies and ~10M annual payments per a single press source — not independently verified" },
      { date: "2026-11", metric: "total funding", value: ">$60M raised to date" }
    ],
    qualitative_signal: [
      { date: "2026-11-11", note: "Round earmarked for branded card issuing and stablecoin/on-chain cross-border payments; separately launched an MCP server for AI-agent banking access — theses.md calls agent-first banking/execution infrastructure 'the newest and least-crowded sub-thread' in AI-native fintech." }
    ],
    thesis_fit: "High — theses.md's high-fit cue is AI at a regulated decision point with real regulatory sophistication as the moat; Griffin is a PRA/FCA-licensed bank (hard and slow to replicate) now explicitly building an agent-first banking layer on top, differentiating it from this tracker's existing agent-first-brokerage comp (Alpaca) by owning full UK banking rails rather than trading infrastructure.",
    verdict: "watch",
    verdict_rationale: "Genuine, hard-to-copy regulatory moat (a real bank licence, not a partnership) plus a concrete agentic-banking wedge (the MCP server) make this a clean thesis fit, but the Series B is still small ($20M, ~$100M valuation) relative to the licence it holds, traction figures come from a single unverified source, and the agent-banking angle is new atop a years-old BaaS business — worth tracking as the agent-first-banking comp to Alpaca's agent-first-brokerage.",
    last_updated: "2026-11-23"
  },
  {
    id: "collective",
    name: "Collective",
    category: "ai-native-fintech",
    category_label: "AI-native fintech",
    subcategory: "SMB/solopreneur financial back-office bundle (accounting, tax, payroll, insurance)",
    stage: "Series B",
    website: "https://www.collective.com",
    socials: { twitter: "https://twitter.com/CollectiveFin", linkedin: "https://www.linkedin.com/company/collective" },
    founding_team: "Hooman Radfar (CEO/chairman, previously co-founded AddThis, acquired by Oracle), with co-founders Ugur Kaner and Bugra Akcay; company founded 2020 in San Francisco.",
    product_wedge: "A bundled back-office service for 'businesses-of-one' — entity formation, bookkeeping/accounting, invoicing, payroll, tax preparation, insurance and support — marketed as 'expert approved, powered by AI,' with AI described as 'increasingly' automating these workflows (Collective Accounting AI suite launched 2024); fundamentally a human-plus-software service bundle with AI layered on, not an AI-native architecture built around a single regulated decision.",
    funding_history: [
      { date: "2023-07", event: "$50M raised to add AI tooling", valuation: null, lead: "unconfirmed" },
      { date: "2026-10-29", event: "$100M new financing (reported as $40M Series B equity + $60M General Catalyst growth facility)", valuation: null, lead: "General Catalyst (growth facility)", other_investors: "unconfirmed for the equity portion" }
    ],
    disclosed_traction: [
      { date: "2026-10", metric: "ARR growth", value: "Company claims ~120% YoY ARR growth — company-reported, not independently verified" },
      { date: "2026-10", metric: "cumulative tax savings claim", value: "Company claims $350M in taxes saved for solo business owners to date — company-reported, not independently verified" }
    ],
    qualitative_signal: [
      { date: "2026-10-29", note: "Plans to launch dedicated banking and insurance offerings and expand its 'AI-native financial operating system' positioning; company says it is the largest platform serving the ~30M-business US solo-business market (both company estimates, unverified)." }
    ],
    thesis_fit: "Low — theses.md explicitly names this pattern as overhyped in AI-native fintech: '\"AI-powered\" personal finance apps and budgeting tools with a thin LLM chat layer over existing rails' and 'generic AI copilot... that don't touch the actual decision.' Collective's AI role is described only vaguely ('expert approved, powered by AI,' 'increasingly' automating) rather than sitting at a specific regulated decision point (underwriting/risk/execution/compliance) the way this tracker's stronger fintech picks (Taktile, Casca, GrailPay) do.",
    verdict: "pass",
    verdict_rationale: "A large raise and a real, revenue-generating back-office service business, but by the thesis's own explicit scoring cues this reads as the overhyped pattern rather than a genuine AI-native, regulated-decision-point fintech — AI is a feature layered onto an existing human-plus-software service model, not the architecture itself, and every traction figure disclosed is a company self-report with no independent verification.",
    last_updated: "2026-11-23"
  },
  {
    id: "whitematter",
    name: "WhiteMatter",
    category: "agent-infrastructure",
    category_label: "Agent Infrastructure",
    subcategory: "Security / governance (guardrails)",
    stage: "Series A",
    website: "https://whitematter.io",
    socials: { twitter: "unconfirmed", linkedin: "unconfirmed" },
    founding_team: "Vidit Arora (Founder/CEO); company rebranded from Quilr/QuilrAI, which emerged from stealth in April 2025 with a Crew Capital-led seed.",
    product_wedge: "A dedicated 'Guardian' security agent assigned to every enterprise AI agent, covering the full agent lifecycle from pre-production governance through real-time runtime action control — targeting prompt injection, jailbreaks, and autonomous agent abuse, not just post-incident log review.",
    funding_history: [
      { date: "2025-04", event: "Seed (emerged from stealth as Quilr)", valuation: null, lead: "Crew Capital" },
      { date: "2026-11-10", event: "$20M Series A", valuation: null, lead: "Blumberg Capital", other_investors: "Crew Capital, Sprout & Oak (follow-on); total raised $24M" }
    ],
    disclosed_traction: [
      { date: "2026-11", metric: "revenue growth", value: "Company reports 5x revenue growth in six months and ~200% net revenue retention with zero customer churn — company-reported, not independently verified" },
      { date: "2026-11", metric: "named customers", value: "Alter Domus, Sentara Health, Concentrix, New American Funding (per single-source press report)" }
    ],
    qualitative_signal: [
      { date: "2026-11-10", note: "Rebrand from QuilrAI to WhiteMatter coincided with the Series A and a positioning shift to 'first agent-native company' covering the full agent lifecycle; this is the fifth agent-security/governance company logged in this tracker (after Zenity, Onyx Security, Straiker, Hush Security), signaling a heavily crowded sub-niche within agent infrastructure." }
    ],
    thesis_fit: "Moderate — solves a named production failure mode (credential/action abuse across the agent lifecycle) with real revenue growth and named customers, matching theses.md's high-fit cue, but security/governance guardrails is now the single most-represented sub-niche in this tracker's agent-infrastructure category, and theses.md explicitly flags fragmented sub-categories as likely to consolidate.",
    verdict: "revisit",
    verdict_rationale: "Real evidence (5x revenue growth in six months, named enterprise customers, zero churn) clears the bar for a credible production tool, but WhiteMatter is the fifth security/governance guardrails company logged in this tracker and its differentiation from Zenity/Onyx Security/Straiker/Hush Security isn't yet clear from public coverage — worth a differentiation check before upgrading to watch.",
    last_updated: "2026-11-30"
  },
  {
    id: "shackleton-ai",
    name: "Shackleton AI",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Construction (agentic operating system)",
    stage: "Seed",
    website: "https://shackleton.ai",
    socials: { twitter: "unconfirmed", linkedin: "unconfirmed" },
    founding_team: "Michael Ragheb, Hassan Yasin, and Olexandr Kaltsev, co-founders; built the platform inside Ernest, the general contracting business they ran (reported to have grown it to $35M in revenue) before spinning the software out as Shackleton AI. Based in New York.",
    product_wedge: "An agentic operating system spanning the full construction project lifecycle — site selection, preconstruction, project/field management, finance, communications, and turnover — built by operators who ran a real general-contracting business, not a generic enterprise AI tool retrofitted to construction.",
    funding_history: [
      { date: "2026-11-04", event: "$5M Seed", valuation: null, lead: "Battery Ventures", other_investors: "Brick & Mortar Ventures, Trust Ventures, Correlation Ventures, Motivate Partners, Thayer Investment Partners, Act One Ventures, Brainstorm Ventures, Silence VC" }
    ],
    disclosed_traction: [
      { date: "2026-11", metric: "project value managed", value: "Company claims the platform manages $1B+ in project value across 15+ states — reflects construction activity managed through the platform, not company revenue; company-reported, not independently verified" },
      { date: "2026-11", metric: "named customers", value: "Red Lobster, Dog Haus, Pepper Lunch (per press coverage)" }
    ],
    qualitative_signal: [
      { date: "2026-11-04", note: "Emerged from stealth; Battery Ventures GP Michael Brown called construction 'one of the least digitized sectors in the economy' — construction is explicitly named in theses.md as an 'open window' vertical worth extra sourcing attention." }
    ],
    thesis_fit: "High — hits theses.md's explicit 'open window' vertical callout (construction) directly, founding team has real operating experience running a GC business rather than only technical backgrounds, and the full-lifecycle ambition (not a single point task) aligns with the thesis's 'owns a full end-to-end workflow' criterion.",
    verdict: "watch",
    verdict_rationale: "Operator-founders who ran a real contracting business to $35M in revenue before building this gives unusually credible domain-expertise signal for a seed-stage pick, and the multi-stage workflow ambition plus a strong infra-focused lead (Battery Ventures) fit the construction 'open window' thesis well — but it's a $5M seed with no disclosed company revenue and only self-reported project-value figures, so still early; track for a Series A or revenue update.",
    last_updated: "2026-11-30"
  },
  {
    id: "pliant",
    name: "Pliant",
    category: "ai-native-fintech",
    category_label: "AI-native fintech",
    subcategory: "Agentic B2B payments infrastructure",
    stage: "Series C",
    website: "https://getpliant.com",
    socials: { twitter: "unconfirmed", linkedin: "unconfirmed" },
    founding_team: "Malte Rau (CEO) and Fabian Terner (CPO), co-founders with backgrounds in fintech and banking; founded 2020 in Berlin.",
    product_wedge: "Regulated B2B card-issuing and payments infrastructure now opened directly to AI agents via MCP — Claude, ChatGPT, and in-house agents connect to its payment rails with built-in permissions, controls, and auditability, rather than agents operating outside the regulated rail.",
    funding_history: [
      { date: "2025-04", event: "$40M Series B", valuation: null, lead: "unconfirmed" },
      { date: "2026-11-04", event: "$80M Series C (oversubscribed)", valuation: null, lead: "Seaya Nova, Speedinvest (co-led)", other_investors: "Illuminate Financial, Motive Partners, Molten Ventures" }
    ],
    disclosed_traction: [
      { date: "2026-11", metric: "ARR", value: "Company states it has surpassed $100M ARR" }
    ],
    qualitative_signal: [
      { date: "2026-11-04", note: "Series C proceeds earmarked for US/Canada expansion and further agentic-payment capability build-out — directly targets theses.md's 'agent-first execution/brokerage infrastructure' sub-thread, applied to B2B card/payments rather than brokerage." }
    ],
    thesis_fit: "High — theses.md's fintech high-fit cue is AI sitting at a regulated decision point (execution) with real compliance sophistication as the moat; Pliant is a regulated card-issuing/payments platform (not a thin chat wrapper) opening that regulated rail to agents with permissions and auditability, squarely on the newest, least-crowded agentic-payments sub-thread.",
    verdict: "watch",
    verdict_rationale: "$100M+ ARR and an $80M Series C from credible fintech-focused investors make this one of the most-evidenced agentic-payments picks sourced to date, with a genuine regulatory/compliance moat (licensed card issuing) rather than a feature bolt-on — strong thesis fit and real scale, worth tracking as a category comp alongside Alpaca and Natural.",
    last_updated: "2026-11-30"
  },
  {
    id: "firmly",
    name: "Firmly",
    category: "ai-native-fintech",
    category_label: "AI-native fintech",
    subcategory: "Agentic commerce / merchant checkout integration",
    stage: "Series A",
    website: "https://firmly.ai",
    socials: { twitter: "unconfirmed", linkedin: "unconfirmed" },
    founding_team: "Kumar Senthil, co-founder/CEO — sources disagree on prior background (one says he built Samsung's e-commerce platform, another describes him as a former Microsoft and Groupon executive); company reportedly spent five years in stealth before launch.",
    product_wedge: "A no-code platform ('Firmly Connect') that lets merchants plug their existing catalog, pricing, inventory, and checkout directly into AI shopping agents and marketplaces (e.g. ChatGPT, Perplexity) without ceding the customer or payment relationship to a browser agent; also launched 'Ask Agent' for on-site AI-assisted checkout.",
    funding_history: [
      { date: "2026-11-06", event: "$15M Series A", valuation: null, lead: "Squarepoint Capital", other_investors: "JPMorgan Payments, Mastercard, Samsung Next, ARK Invest (per one source); total funding ~$20M" }
    ],
    disclosed_traction: [
      { date: "2026-11", metric: "ARR / customer count", value: "Not disclosed in public sources found" },
      { date: "2025-03", metric: "named integration", value: "Perplexity integrated Firmly's checkout technology into its commerce flow" }
    ],
    qualitative_signal: [
      { date: "2026-11-06", note: "Strategic participation from J.P. Morgan Payments and Mastercard is a notable credibility signal from incumbent payments players betting on agentic commerce as a category." }
    ],
    thesis_fit: "Low-to-moderate — theses.md's fintech high-fit cue is AI sitting at a regulated decision point (underwriting/risk/execution/compliance); Firmly sits at catalog/checkout integration for merchants, closer to commerce-enablement tooling than a regulated financial decision, and theses.md explicitly flags 'generic AI copilot... that doesn't touch the actual decision' as overhyped — Firmly's wedge is adjacent to, not squarely inside, that criterion.",
    verdict: "revisit",
    verdict_rationale: "Strong strategic-investor signal (JPMorgan Payments, Mastercard, Samsung Next) and a real Perplexity integration show commercial traction, but no revenue or customer-count figures are disclosed, and the core product — connecting merchant catalogs/checkout to AI shopping agents — reads closer to a commerce/checkout integration layer than a regulated underwriting/risk/execution decision, making thesis fit weaker than this week's other fintech picks; revisit once revenue or customer-count data surfaces.",
    last_updated: "2026-11-30"
  },
  {
    id: "mural-pay",
    name: "Mural (Mural Pay)",
    category: "ai-native-fintech",
    category_label: "AI-native fintech",
    subcategory: "Agentic payments & stablecoin treasury infrastructure",
    stage: "Series A",
    website: "https://muralpay.com",
    socials: { twitter: "unconfirmed", linkedin: "unconfirmed" },
    founding_team: "Sinclair Toffa (CEO) and Chris Fernandes (COO), both former Palantir engineers; founded 2022 in New York, with offices in Denver, Bogotá, and Mexico City. Note: unrelated to the digital-whiteboard company also named 'Mural' (mural.co).",
    product_wedge: "Combined fiat and stablecoin business accounts plus cross-border payment rails, explicitly positioned to let non-human participants — AI agents and autonomous payment flows — hold and move funds; framed by its lead investor as a bet on an emerging 'bot economy' of AI-agent payment participants, distinct from pure stablecoin-rail plays.",
    funding_history: [
      { date: "unconfirmed", event: "~$5.6M seed", valuation: null, lead: "unconfirmed", other_investors: "Galaxy Ventures, Digital Currency Group, Palumni (Palantir alumni fund)" },
      { date: "2026-10-20", event: "$15M Series A", valuation: null, lead: "Tether", other_investors: "North Island Ventures; total funding $28M, valuation not disclosed" }
    ],
    disclosed_traction: [
      { date: "2026-10", metric: "payment volume", value: "Company states it has processed $2.1B in payments across 128 countries since its API launched in 2025 — company-reported, not independently verified" },
      { date: "2026-10", metric: "named customers", value: "Deel, Opera (per press coverage)" }
    ],
    qualitative_signal: [
      { date: "2026-10-20", note: "Tether's lead investment was explicitly framed as a bet on AI-agent payments / the 'bot economy'; Dealroom cautioned separately that banks are still working through agent identity, authorization, fraud, and liability frameworks, so regulatory uncertainty remains real." }
    ],
    thesis_fit: "Moderate-to-high — sits at an actual funds-custody/movement decision point (holding and moving money for agent-driven flows), which matches theses.md's regulated-execution high-fit cue better than catalog/checkout plays; real processed-payment volume ($2.1B) and named enterprise clients (Deel, Opera) are genuine traction signals, though the 'agent economy' framing is still largely aspirational and stablecoin-rail regulatory treatment is unsettled.",
    verdict: "watch",
    verdict_rationale: "Real processed volume and named clients (Deel, Opera) plus a well-capitalized, thematically-aligned lead investor (Tether) put this ahead of most seed/Series A agentic-payments bets sourced so far, and the funds-custody/movement wedge sits closer to a genuine regulated decision point than commerce-integration plays — but the 'bot economy' narrative is ahead of actual agent-initiated volume disclosed, and total funding ($28M) is still modest for the ambition; track for agent-specific usage data.",
    last_updated: "2026-11-30"
  },
  {
    id: "arva-ai",
    name: "Arva AI",
    category: "ai-native-fintech",
    category_label: "AI-native fintech",
    subcategory: "Bank compliance / back-office AI agents (financial crime, onboarding, payments, lending)",
    stage: "Series A",
    website: "https://arva.ai",
    socials: { twitter: "unconfirmed", linkedin: "unconfirmed" },
    founding_team: "Rhim Shah (co-founder/CEO) and Oli Wales (co-founder/CTO); founded 2024, YC S24 batch.",
    product_wedge: "Proprietary AI models (Arva Intel) and agents that execute financial-crime compliance, KYB onboarding, payment-operations, and lending work end-to-end inside banks/fintechs — bank staff set policy and oversee outcomes rather than reviewing every case, a step beyond assistive copilot tooling.",
    funding_history: [
      { date: "2026-11-17", event: "$20M Series A", valuation: null, lead: "Arthur Ventures", other_investors: "Y Combinator, Gradient Ventures (continuing)" }
    ],
    disclosed_traction: [
      { date: "2026-11", metric: "named deployments", value: "Live at a top-10 US bank, an S&P 500 payments institution, and Wise, per press coverage — not independently verified" },
      { date: "2026-11", metric: "model accuracy", value: "Arva Intel reported to outperform general-purpose models by 13% in accuracy testing — company-reported, not independently verified" }
    ],
    qualitative_signal: [
      { date: "2026-09", note: "Launched Arva Research, an internal arm building custom banking-workflow models." },
      { date: "2026-11-17", note: "Axios first reported the Series A; Arva AI separately partnered with FairPlay on agentic-AI fair-lending tooling per Finovate." }
    ],
    thesis_fit: "High — AI sits directly at regulated decision points (financial-crime compliance, onboarding, payment operations, lending), matching theses.md's fintech high-fit cue; real bank/payments-company deployments (even if company-reported) are an uncommonly concrete signal at Series A.",
    verdict: "watch",
    verdict_rationale: "Best regulated-decision-point fit sourced this week — compliance/onboarding/lending agents deployed at named-tier institutions (top-10 US bank, Wise) rather than a thin chat layer — with a credible fintech-focused lead (Arthur Ventures) and continuing YC/Gradient Ventures backing; the 13% accuracy claim and exact customer identities are company-reported and unverified, but the deployment breadth is a stronger evidence bar than most seed/Series A fintech picks logged so far.",
    last_updated: "2026-12-07"
  },
  {
    id: "legion-health",
    name: "Legion Health",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Healthcare — AI-native psychiatric / mental-health virtual clinic",
    stage: "Series A",
    website: "https://legionhealth.com",
    socials: { twitter: "unconfirmed", linkedin: "unconfirmed" },
    founding_team: "Yash Patel (co-founder/CEO), Arthur MacWaters (co-founder/President), Daniel Wilson (co-founder/CTO); founded 2021, YC S21 batch, San Francisco.",
    product_wedge: "AI-native virtual psychiatric clinic (platform 'Northstar') accepting Medicare and commercial insurance; company states it is the first ever to receive regulatory authorization allowing AI to prescribe psychiatric medications, with an AI-driven prescription-renewal pilot in Utah targeted for end of 2026 — autonomous clinical execution with disclosed regulatory/liability engagement, not an ambient note-taker.",
    funding_history: [
      { date: "2026-12-02", event: "$17M Series A", valuation: null, lead: "Nava Ventures", other_investors: "Y Combinator, Alumni Ventures, several founder-angels; total funding now $23M+" }
    ],
    disclosed_traction: [
      { date: "2026-12", metric: "ARR", value: "$5M+ ARR per the company's own YC job postings — company-reported, not independently verified" },
      { date: "2026-12", metric: "regulatory milestone", value: "Company states it is the first company ever authorized to let AI prescribe psychiatric medications (Utah pilot) — not independently verified by a third party in sources found" }
    ],
    qualitative_signal: [
      { date: "2026-12-02", note: "Nava Ventures partner Freddie Martignetti joined the board; round first reported by Axios." }
    ],
    thesis_fit: "High — owns the full clinical workflow (intake through prescribing) in a regulated, data-rich vertical; the Utah AI-prescribing pilot is genuine autonomous execution with real accountability exposure, exactly the shift theses.md flags as the next 18-month frontier for vertical AI-native healthcare.",
    verdict: "watch",
    verdict_rationale: "The AI-prescribing regulatory milestone is a rare, concrete liability-bearing autonomy signal — most healthcare AI in this tracker is still assistive (ambient notes, RCM, scheduling); combined with a fresh Nava Ventures-led round and disclosed $5M+ ARR, this is a differentiated and well-evidenced pick, though the regulatory-authorization claim itself is company-stated and not yet corroborated by an independent source.",
    last_updated: "2026-12-07"
  },
  {
    id: "stitchstudio",
    name: "StitchStudio",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Insurance — AI agents for carrier/broker back-office workflows",
    stage: "Series A",
    website: "https://stitchstudio.com",
    socials: { twitter: "unconfirmed", linkedin: "unconfirmed" },
    founding_team: "Santoash Rajaram (founder, now Chief Product & Technology Officer) and Karan Mishra (CEO, joined Jul 2025; 20+ years in insurance transformation across carriers, TPAs, and brokers).",
    product_wedge: "Role-aware, pre-trained AI agents embedded directly into carrier and broker systems, mirroring specific steps in the insurance value chain (e.g., producer contracting) rather than a generic chat layer — positioned explicitly to move insurance AI 'from pilot into production.'",
    funding_history: [
      { date: "2025-07", event: "$3M seed", valuation: null, lead: "ManchesterStory, BrokerTech Fund" },
      { date: "2026-11-11", event: "$8M financing round", valuation: null, lead: "Voyager Capital", other_investors: "Lookout Ventures, Grit Capital Partners; ManchesterStory and BrokerTech Fund continued; total funding ~$11M" }
    ],
    disclosed_traction: [
      { date: "2026-11", metric: "named customers", value: "M3 Insurance, Heffernan Insurance Brokers, Fidelity Life, InstaBrain, Frank Winston Crum Insurance" },
      { date: "2026-11", metric: "efficiency", value: "Producer-contracting turnaround cut from 23+ days to same-day, per company" }
    ],
    qualitative_signal: [
      { date: "2025-07", note: "Operator CEO Karan Mishra joined to scale production deployment, succeeding founder Santoash Rajaram as CEO (Rajaram remains Chief Product & Technology Officer)." }
    ],
    thesis_fit: "Moderate-to-high — embedded, role-specific agents inside real carrier/broker systems with named logos and a dated efficiency metric (23 days to same-day) fit theses.md's 'proprietary workflow access + evidence of autonomous execution' cue; the producer-contracting/broker-ops niche is distinct from the underwriting- and claims-focused insurance picks already logged, though insurance overall is now a crowded vertical in this tracker.",
    verdict: "watch",
    verdict_rationale: "Real named carriers/brokers and a concrete dated efficiency number (23+ days → same-day) are stronger evidence than most seed-stage insurance picks, and the producer-contracting/back-office niche doesn't directly overlap with this tracker's underwriting- or claims-focused insurance entries (Sixfold, Federato, Pace, Axle); flagged because insurance generally is now a crowded vertical here — watch for whether the niche stays differentiated as the company scales.",
    last_updated: "2026-12-07"
  },
  {
    id: "fragment",
    name: "Fragment",
    category: "agent-infrastructure",
    category_label: "Agent infrastructure",
    subcategory: "Security/governance — financial controls & guardrails for AI agents",
    stage: "Series A",
    website: "https://fragment.dev",
    socials: { twitter: "unconfirmed", linkedin: "unconfirmed" },
    founding_team: "Thomas Neckel (co-founder/CEO); co-founder/CTO identity is reported inconsistently across sources (Omi Chowdhury per 2024 coverage vs. Varun Mohan per 2026 coverage) — flagged for next update. Founded 2021, based in New York.",
    product_wedge: "A ledger/database API plus an accounting-controls layer giving AI agents the awareness and correctness guarantees to directly handle billing, payments, and accounting — targets a named, concrete production failure mode (agents mishandling company money) rather than shipping a generic agent framework.",
    funding_history: [
      { date: "2024-07", event: "~$9M raised (earlier round)", valuation: null, lead: "unconfirmed" },
      { date: "2026-10-14", event: "$12M Series A", valuation: null, lead: "FirstMark", other_investors: "BoxGroup; total funding ~$23M" }
    ],
    disclosed_traction: [
      { date: "2026-10", metric: "named customers", value: "Ramp, BILL, Whop per the company's own site; one secondary source also lists ~50-60 paying customers including Pleo, AtoB, Nomos — unconfirmed" }
    ],
    qualitative_signal: [
      { date: "2026-10-14", note: "FirstMark partner Adam Nelson described Fragment as a harness with the 'awareness, controls, and correctness' needed to build and run internet-scale financial systems operated by agents." }
    ],
    thesis_fit: "Moderate — solves a named, concrete production failure mode (agents mishandling money) with real paying fintech customers, matching theses.md's 'boring systems software for a new runtime' wedge; but agent security/governance is now one of the most heavily logged agent-infra sub-clusters in this tracker (7 prior entries: Zenity, Onyx Security, WitnessAI, Straiker, Hush Security, HelmGuard, Geordie AI), so clear differentiation from that crowd matters.",
    verdict: "watch",
    verdict_rationale: "Named, recognizable fintech customers (Ramp, BILL, Whop) using it in production is stronger evidence than most of this tracker's guardrails cluster, and the wedge — financial-ledger correctness for agents, not generic identity/permissions — is genuinely distinct from the identity- and runtime-security-focused peers already logged; watch given real usage, but founder/CTO facts need confirming and the broader sub-category is crowded.",
    last_updated: "2026-12-07"
  },
  {
    id: "fazeshift",
    name: "Fazeshift",
    category: "ai-native-fintech",
    category_label: "AI-native fintech",
    subcategory: "Finance back-office — AI agents for accounts receivable (collections, cash application, dispute resolution)",
    stage: "Series A",
    website: "https://fazeshift.com",
    socials: { twitter: "unconfirmed", linkedin: "unconfirmed" },
    founding_team: "Caitlin Leksana (co-founder/CEO; previously CEO of a crypto marketing-automation startup) and Timmy Galvin (co-founder/CTO; MIT CS background, former nuclear submarine officer) — Harvard MBA classmates.",
    product_wedge: "AI agents that autonomously execute accounts-receivable work end-to-end — collecting payments, applying cash, resolving disputes, and handling AR email threads — connected directly to ERPs, banks, inboxes, and customer portals; stated ambition is to become the operating system for the entire finance function.",
    funding_history: [
      { date: "2025-01-07", event: "$4M seed", valuation: null, lead: "Gradient" },
      { date: "2026-05-07", event: "$17M Series A", valuation: null, lead: "F-Prime", other_investors: "Gradient, Y Combinator, Wayfinder, Pioneer Fund, Ritual Capital; total funding $22M" },
      { date: "2026-08-11", event: "Strategic investment (amount undisclosed)", valuation: null, lead: "Amex Ventures" }
    ],
    disclosed_traction: [
      { date: "2026-11", metric: "ARR / customer count", value: "Not disclosed in public sources found" },
      { date: "2026-11", metric: "vertical focus", value: "Serves construction, logistics, staffing, and manufacturing customers per the company site; SOC 2 Type II certified" }
    ],
    qualitative_signal: [
      { date: "2026-08-11", note: "Amex Ventures' strategic investment was framed as helping Fazeshift expand its agentic platform beyond accounts receivable toward a broader CFO suite." }
    ],
    thesis_fit: "Low-to-moderate — theses.md's fintech high-fit cue is AI sitting at a regulated decision point (underwriting/risk/execution/compliance); Fazeshift automates a back-office cash-collections workflow rather than a regulated financial decision, closer to vertical-SaaS back-office automation than the fintech thesis's core wedge, and no ARR or customer-count figures are disclosed despite two rounds plus a strategic follow-on.",
    verdict: "revisit",
    verdict_rationale: "A credible investor syndicate (F-Prime, Gradient, Y Combinator) and a strategic follow-on from Amex Ventures signal real commercial momentum, and the construction/logistics/staffing/manufacturing focus gives it a concrete niche — but AR collections/cash-application sits one step removed from theses.md's regulated-decision-point fintech core, and zero disclosed revenue or customer count after $22M+ raised keeps this a revisit rather than a watch.",
    last_updated: "2026-12-07"
  },
  {
    id: "runlayer",
    name: "Runlayer",
    category: "agent-infrastructure",
    category_label: "Agent infrastructure",
    subcategory: "Security/governance — enterprise AI agent access control & visibility",
    stage: "Series B",
    website: "https://www.runlayer.com",
    socials: { twitter: "https://x.com/runlayer", linkedin: "https://www.linkedin.com/company/runlayer/" },
    founding_team: "Andrew Berman (co-founder/CEO; previously Staff AI Engineer at Zapier), with co-founders Tal Peretz and Vitor Balocco (Chief Architect) — per Felicis portfolio page; third-party sources disagree slightly on name spelling and HQ (SF vs. NYC+SF).",
    product_wedge: "An enterprise control layer that governs what AI agents can access and do, and gives security/IT teams visibility into agent-driven workflows across tools and models — a named, concrete production failure mode (ungoverned agent access) rather than a generic framework.",
    funding_history: [
      { date: "2025-11", event: "~$11M seed", valuation: null, lead: "unconfirmed" },
      { date: "2026-06-25", event: "$30M Series A", valuation: null, lead: "unconfirmed" },
      { date: "2026-12-10", event: "$90M Series B", valuation: 850, lead: "ICONIQ", other_investors: "Headline (new); Khosla Ventures, Felicis (returning); personal investment from Satya Nadella and Mustafa Suleyman; angels from Anthropic, OpenAI, Datadog; total funding ~$131-132M across 3 rounds in ~12 months" }
    ],
    disclosed_traction: [
      { date: "2026-12", metric: "ARR / customer count", value: "Not disclosed in public sources found" },
      { date: "2026-12", metric: "competitive signal", value: "ICONIQ reported Runlayer was chosen over unnamed large security vendors in hands-on enterprise evaluations, per TechCrunch" }
    ],
    qualitative_signal: [
      { date: "2026-12-10", note: "Third financing in ~12 months (seed → Series A → Series B) with personal investment from Microsoft's Satya Nadella and Microsoft AI's Mustafa Suleyman — unusually direct signal from incumbent AI leadership, though TechCrunch notes agent governance/security is now a crowded field." }
    ],
    thesis_fit: "High — solves a named, concrete production failure mode (agent access control and visibility) rather than a generic agent builder; matches theses.md's 'systems software for a new runtime' wedge. No disclosed ARR or customer count tempers the fit score.",
    verdict: "watch",
    verdict_rationale: "Three rounds in a year and direct personal backing from Nadella and Suleyman are a strong, unusual signal, and the reported head-to-head win over larger security vendors suggests real enterprise pull — but this tracker already logs a dense cluster of agent security/governance plays (Zenity, Arcade, Onyx Security, WitnessAI, Straiker, Hush Security, HelmGuard, Geordie AI, Fragment), and Runlayer discloses no ARR or customer count, so watch rather than a stronger call pending differentiation evidence.",
    last_updated: "2026-12-14"
  },
  {
    id: "petual",
    name: "Petual",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Financial back-office — AI agents for internal audit & SOX compliance testing",
    stage: "Series A",
    website: "https://petual.ai",
    socials: { twitter: "unconfirmed", linkedin: "unconfirmed" },
    founding_team: "Snir Kodesh (founder/CEO); team includes Eliot Walker (CTO), David Coulombe (VP of Audit & Chief Audit Executive) and Tobias Warfield (Head of Engineering), per a startup-profile aggregator — not yet independently confirmed against the company's own site.",
    product_wedge: "AI agents that automate control testing for internal audit and Sarbanes-Oxley (SOX) compliance teams — agents prepare tests and supporting workpapers with conclusions linked to underlying evidence, with human auditors reviewing and signing off; roadmap extends into risk assessment, audit planning, remediation and retesting.",
    funding_history: [
      { date: "2026-04-23", event: "$20M seed", valuation: null, lead: "a16z", other_investors: "First Round Capital, Cowboy Ventures, Elad Gil" },
      { date: "2026-12-01", event: "$25M Series A", valuation: null, lead: "ICONIQ", other_investors: "a16z, First Round Capital, Cowboy Ventures (continued); total funding ~$45M" }
    ],
    disclosed_traction: [
      { date: "2026-12", metric: "named customers", value: "50+ companies including Fortune 500 enterprises (count disclosed; names not disclosed)" }
    ],
    qualitative_signal: [
      { date: "2026-12-01", note: "Second financing within 8 months (seed → Series A), both rounds led by top-tier funds (a16z, then ICONIQ) — fast investor conviction for a regulated back-office niche." }
    ],
    thesis_fit: "High — internal audit/SOX control testing is a regulated, compliance-heavy workflow where proprietary access to a company's audit evidence and workpapers is the moat; agents doing the testing (not just assisting) with human sign-off matches theses.md's 'software that does' cue, and 50+ customers incl. Fortune 500 in under a year of revenue is a real traction signal.",
    verdict: "watch",
    verdict_rationale: "Two rounds in 8 months from top-tier funds plus a disclosed 50+ customer count (including Fortune 500 names, even if unnamed) is more evidence than most seed/Series A vertical picks in this tracker get this early; audit/SOX is also a distinct regulated niche not yet covered elsewhere in this tracker (closest is Fazeshift's AR back-office, a different workflow) — worth tracking closely as a differentiated regulated-back-office pick.",
    last_updated: "2026-12-14"
  },
  {
    id: "ancep",
    name: "Ancep",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Insurance — AI agents for commercial broker placement of overlooked/smaller risks",
    stage: "Pre-seed/Seed",
    website: "unconfirmed",
    socials: { twitter: "unconfirmed", linkedin: "https://uk.linkedin.com/in/gagan-khurana" },
    founding_team: "Gagan Khurana (co-founder/CEO) and Jake Turner (co-founder/CTO), reportedly met at Oxford and previously worked together at Scope AI; team includes former execs from Aon and Marsh plus operators from Google DeepMind, OpenAI and Anthropic, per secondary coverage — founder names and bios not yet confirmed against an official company source.",
    product_wedge: "AI agents that handle commercial-insurance placement work brokers often skip because it's uneconomical at small deal sizes — processing client submissions, preparing brokerage documents, and contacting insurers for terms via email/portal/API, with authorized human brokers retaining binding responsibility and reviewing agent output before it takes effect.",
    funding_history: [
      { date: "2026-11-10", event: "$8.5M seed", valuation: null, lead: "Creandum", other_investors: "Kleiner Perkins, Vicus Ventures; angels incl. Christa Davies (former Aon CFO) and operators from OpenAI, Anthropic, Google DeepMind" }
    ],
    disclosed_traction: [
      { date: "2026-11", metric: "named customers", value: "ACIC Financial Advisory (Austria), a top-10 UK insurance broker, and the specialty-insurance division of a major US broker (per company/press claims, not independently verified)" }
    ],
    qualitative_signal: [
      { date: "2026-11-10", note: "Positioned explicitly around the 'overlooked small-risk' niche within commercial broking — a distinct sub-segment from the underwriting- and claims-automation insurance picks already logged in this tracker." }
    ],
    thesis_fit: "Moderate-to-high — real, named production usage (not a pilot) inside broker workflows, with human brokers retaining binding authority, fits theses.md's vertical SaaS cue of autonomous execution inside a regulated workflow; thin fit evidence given no disclosed ARR/policy volume and a very early, barely-named founding team.",
    verdict: "revisit",
    verdict_rationale: "Named production customers across three geographies at pre-seed/seed is a genuinely strong early signal, and the 'overlooked small-risk placement' niche is differentiated from this tracker's other insurance entries (Sixfold, Federato, Pace, Axle, StitchStudio) — but founder identities and even a company website could not be confirmed from public sources, no revenue or policy-volume figures are disclosed, and the round is very early; revisit once basic facts (team, site, usage scale) are independently confirmable.",
    last_updated: "2026-12-14"
  },
  {
    id: "valon",
    name: "Valon",
    category: "vertical-saas-ai-native",
    category_label: "Vertical SaaS — AI-native",
    subcategory: "Financial services back-office — AI-native mortgage loan servicing platform",
    stage: "Series D",
    website: "https://valon.com",
    socials: { twitter: "unconfirmed", linkedin: "unconfirmed" },
    founding_team: "Andrew Wang (co-founder/CEO; ex-Goldman Sachs and Soros Fund Management, where he invested in mortgage assets), with co-founders Jon Hsu (Head of Engineering) and Linda Du (COO) per Valon's own leadership page; earlier press (2019-2021) also names Eric Chiang as a co-founder — lineup change over time not confirmed. Founded 2019.",
    product_wedge: "ValonOS, an AI-native platform for mortgage loan servicing (payment processing, escrow administration, delinquency/loss-mitigation workflows, investor reporting) built to replace legacy mainframe-era servicing systems at large servicers — the founders first proved the model by running their own licensed mortgage-servicing business before selling the platform to other servicers.",
    funding_history: [
      { date: "2021-02", event: "$50M Series A", valuation: null, lead: "a16z", other_investors: "Jefferies" },
      { date: "2021-11", event: "$43.9M Series B", valuation: 590, lead: "Starwood Capital Group", other_investors: "Freedom Mortgage" },
      { date: "2024-10", event: "$100M Series C", valuation: 1100, lead: "WestCap" },
      { date: "2026-10-05", event: "$150M Series D", valuation: 2300, lead: "Ribbit Capital", other_investors: "a16z (continued); total funding reported $347-500M across sources, unresolved" }
    ],
    disclosed_traction: [
      { date: "2026-08", metric: "qualitative milestone", value: "Carrington Mortgage Services completed acquisition of Valon Mortgage (the servicing business) and adopted ValonOS as its core platform; combined book expected to approach ~2M loans (company claim)" },
      { date: "2026-10", metric: "scale claim", value: "Company states ValonOS now powers roughly 1 in 6 U.S. mortgages — not independently verified" }
    ],
    qualitative_signal: [
      { date: "2026-10-05", note: "Valuation roughly doubled from $1.1B (Oct 2024) to $2.3B (Oct 2026) as large servicers move off mainframe systems onto ValonOS, per National Mortgage News framing this as competitive pressure on incumbents ICE and Sagent." }
    ],
    thesis_fit: "High — mortgage servicing is a heavily regulated (CFPB/RESPA), data-rich financial-services back office that a horizontal platform can't easily replicate; ValonOS actually executes servicing operations (not just assists), and the founders proving the model by operating their own licensed servicer before productizing is a strong, hard-to-replicate moat-building sequence.",
    verdict: "watch",
    verdict_rationale: "A valuation step-up from $1.1B to $2.3B in two years plus a real-world proof point (Carrington adopting ValonOS at scale after acquiring Valon's servicing book) is credible evidence of product-market fit in a regulated, data-rich vertical exactly matching theses.md's cue — flagged as vertical SaaS rather than core fintech since the wedge is workflow execution/back-office automation rather than a regulated underwriting/risk decision point, but the regulatory moat and autonomous-execution evidence are real.",
    last_updated: "2026-12-14"
  },
  {
    id: "fuse",
    name: "Fuse",
    category: "ai-native-fintech",
    category_label: "AI-native fintech",
    subcategory: "Lending infrastructure — AI-native loan origination & underwriting for credit unions/community lenders",
    stage: "Series A",
    website: "https://www.fusefinance.com",
    socials: { twitter: "unconfirmed", linkedin: "unconfirmed" },
    founding_team: "Andres Klaric and Marc Escapa (co-founders); previously built an automotive-lending startup together before pivoting to rebuild loan origination systems (LOS) with LLMs. Founded 2020, based in New York.",
    product_wedge: "An AI-native loan origination and underwriting platform for credit unions, community banks and finance companies, covering the full loan lifecycle (application intake, underwriting decisions under each institution's own credit policy, approval, disbursement, account opening) — ships an on-demand 'AI loan underwriters' product that makes real lending decisions without requiring a core-system migration, plus a free AI-generated point-of-sale and a 'Rescue Fund' subsidizing credit unions out of legacy vendor contracts.",
    funding_history: [
      { date: "2026-03-16", event: "$25M Series A", valuation: null, lead: "Footwork", other_investors: "Primary Venture Partners, NextView Ventures, Commerce Ventures, Clocktower, FJ Labs; total funding ~$25M+" }
    ],
    disclosed_traction: [
      { date: "2026-08", metric: "named customers", value: "100+ financial institutions (banks, credit unions, consumer lenders); Navatros (Ohio Credit Union League's lending-tech arm) selected Fuse as statewide lending platform partner after a year of diligence" },
      { date: "2026-03", metric: "qualitative", value: "Addresses 4,600+ US credit unions per TechCrunch; Rescue Fund doubled from $5M to $10M by ~Feb-Mar 2026 on demand" }
    ],
    qualitative_signal: [
      { date: "2026-08", note: "Launched on-demand AI loan underwriters explicitly marketed to cover nights/weekends/peak volume 'at half the staffing cost' — a direct, named production use case (underwriting decisions) rather than an assistive tool." }
    ],
    thesis_fit: "High — AI sits directly at a regulated decision point (loan underwriting under each institution's credit policy, subject to adverse-action-notice and fair-lending rules), the target market (credit unions on aging legacy LOS) is underserved by horizontal platforms, and repeat founders with real production usage (100+ institutions) support the fit; tempered by direct product overlap with Casca, already logged as this tracker's second-best fintech fit.",
    verdict: "watch",
    verdict_rationale: "An actual underwriting-decision product in production at 100+ institutions, backed by a credible seed-to-Series-A syndicate, is strong evidence for theses.md's core fintech wedge (AI at a regulated decision point) — but Fuse's AI-native-LOS positioning directly overlaps with Casca (already watched in this tracker) and reportedly Glide, so differentiation going forward (credit-union-specific GTM, free POS, Rescue Fund) is the thing to monitor rather than the underlying thesis fit, which is solid.",
    last_updated: "2026-12-14"
  }
];
