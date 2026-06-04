import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Brain,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Database,
  Download,
  Eye,
  FileText,
  Filter,
  GanttChart,
  Gauge,
  Home,
  Landmark,
  Leaf,
  LockKeyhole,
  MapPinned,
  Menu,
  MessageSquareWarning,
  Network,
  Satellite,
  Scale,
  Search,
  Send,
  ShieldCheck,
  Siren,
  TableProperties,
  Users,
  Waves,
  X,
  XCircle
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  ScatterChart,
  Scatter,
  ComposedChart,
  Legend
} from "recharts";
import { motion, AnimatePresence } from "framer-motion";
import "./style.css";

const navItems = [
  { id: "overview", label: "Overview", icon: Home },
  { id: "modules", label: "18 Reform Modules", icon: ShieldCheck },
  { id: "blueprint", label: "Reform Blueprint", icon: Landmark },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "ledger", label: "Project Ledger", icon: TableProperties },
  { id: "registry", label: "Real Data Registry", icon: Database },
  { id: "contractors", label: "Contractors", icon: Building2 },
  { id: "ownership", label: "Ownership + Procurement", icon: Network },
  { id: "geomap", label: "Geo Command Map", icon: MapPinned },
  { id: "whistleblower", label: "Whistleblower", icon: MessageSquareWarning },
  { id: "briefing", label: "Briefing Generator", icon: BriefcaseBusiness },
  { id: "warroom", label: "Decision War Room", icon: Gauge },
  { id: "forensics", label: "Forensic Lab", icon: Search },
  { id: "legalcase", label: "Legal Case Builder", icon: Scale },
  { id: "budgetsim", label: "Budget Simulator", icon: BarChart3 },
  { id: "maintenance", label: "Maintenance + Storm Performance", icon: Activity },
  { id: "roles", label: "Role Command Centre", icon: Users },
  { id: "coanalyst", label: "AI Co-Analyst", icon: Brain },
  { id: "constellation", label: "Risk Constellation", icon: Network },
  { id: "digitaltwin", label: "Flood Digital Twin", icon: Waves },
  { id: "heatmap", label: "Accountability Heatmap", icon: MapPinned },
  { id: "observatory3d", label: "3D Observatory", icon: BarChart3 },
  { id: "publicportal", label: "Public Portal", icon: Eye },
  { id: "execution", label: "100-Day Plan", icon: GanttChart }
];

const reformModules = [
  {
    id: 1,
    title: "Independent Integrity Commission",
    icon: ShieldCheck,
    theme: "cyan",
    summary:
      "Subpoena-enabled technical, legal, audit, GIS, and citizen-led investigation for all flood-control projects.",
    people: ["Independent chair", "COA forensic auditors", "Civil engineers", "Hydrologists", "Procurement lawyers", "GIS analysts", "Citizen observers"],
    process: ["Issue preservation orders", "Collect project files", "Rank cases by risk", "Conduct engineering inspection", "Prepare prosecution-ready evidence"],
    technology: ["Case-management system", "Audit evidence vault", "GIS project map", "Document OCR", "Network analysis"],
    data: ["DPWH records", "COA reports", "PhilGEPS procurement data", "contract documents", "inspection photos"],
    outputs: ["Subpoena registry", "Case map", "Forensic audit queue", "Public findings"],
    links: [
      ["Open case map", "#ledger"],
      ["View analytics", "#analytics"],
      ["Generate briefing", "#briefing"]
    ]
  },
  {
    id: 2,
    title: "Risk-Based Project Freeze",
    icon: Siren,
    theme: "rose",
    summary:
      "Pause only suspicious projects while protecting urgent life-saving flood works.",
    people: ["DPWH leadership", "COA auditors", "LGU engineers", "Disaster-risk officers", "Community validators"],
    process: ["Apply red-flag scoring", "Freeze high-risk payments", "Protect emergency works", "Review appeals", "Release funds only after validation"],
    technology: ["Payment gate", "risk-scoring engine", "freeze dashboard", "exception workflow"],
    data: ["payment milestones", "completion reports", "geotagged evidence", "complaints", "variation orders"],
    outputs: ["Freeze list", "Emergency exemption", "Payment block", "Risk appeal"],
    links: [
      ["Inspect high-risk projects", "#ledger"],
      ["View red flags", "#analytics"],
      ["Export freeze memo", "#briefing"]
    ]
  },
  {
    id: 3,
    title: "National Digital Project Ledger",
    icon: Database,
    theme: "violet",
    summary:
      "Every peso, contractor, location, design, photo, inspection, variation order, and payment is traceable.",
    people: ["DPWH data officers", "COA auditors", "LGU validators", "civil society monitors", "journalists"],
    process: ["Create project IDs", "publish contract metadata", "link GPS coordinates", "attach evidence", "track payments and changes"],
    technology: ["Open data portal", "tamper-evident logs", "API layer", "searchable database", "public dashboard"],
    data: ["project IDs", "GPS", "budget", "BOQ", "contractor", "payments", "inspection records"],
    outputs: ["Project ID", "GPS record", "Payment trail", "Document vault"],
    links: [
      ["Search project ledger", "#ledger"],
      ["Open contracting view", "#contractors"],
      ["Map projects", "#analytics"]
    ]
  },
  {
    id: 4,
    title: "Geotagged Proof Before Payment",
    icon: Satellite,
    theme: "blue",
    summary:
      "Drone, satellite, geotagged photo, and materials validation before release of funds.",
    people: ["Field engineers", "drone operators", "materials laboratories", "LGU inspectors", "COA validators"],
    process: ["Capture before-during-after evidence", "validate GPS", "compare with design", "test materials", "approve or block payment"],
    technology: ["Drone imaging", "satellite comparison", "GPS validation", "photo forensics", "materials-test database"],
    data: ["geotagged photos", "drone footage", "satellite images", "concrete tests", "steel measurements"],
    outputs: ["Drone upload", "Photo validation", "Materials test", "Payment gate"],
    links: [
      ["View verification map", "#ledger"],
      ["Submit citizen evidence", "#whistleblower"],
      ["Generate inspection memo", "#briefing"]
    ]
  },
  {
    id: 5,
    title: "Technical Budget Prioritisation",
    icon: Waves,
    theme: "teal",
    summary:
      "Rank budgets by flood hazard, exposure, poverty, food security, infrastructure risk, and climate value.",
    people: ["Hydrologists", "climate scientists", "PAGASA analysts", "LGU planners", "budget officials"],
    process: ["Model flood hazard", "estimate exposed population", "rank climate adaptation value", "prioritise high-need areas", "publish scoring rationale"],
    technology: ["Flood-risk models", "GIS overlays", "multi-criteria decision analysis", "climate scenario tools"],
    data: ["rainfall", "river flow", "elevation", "population exposure", "poverty data", "critical infrastructure maps"],
    outputs: ["Hazard rank", "Social exposure", "Climate value", "Priority list"],
    links: [
      ["View urgency analytics", "#analytics"],
      ["Review project ranking", "#ledger"],
      ["Export budget rationale", "#briefing"]
    ]
  },
  {
    id: 6,
    title: "Contractor Integrity Scoring System",
    icon: Building2,
    theme: "orange",
    summary:
      "Create a public contractor score based on timely completion, quality of work, variation orders, legal cases, ownership transparency, COA findings, blacklisting history, and safety or environmental compliance.",
    people: [
      "Procurement officers",
      "COA auditors",
      "Civil engineers",
      "Legal investigators",
      "Beneficial ownership analysts",
      "Safety and environmental compliance officers",
      "Public procurement watchdogs"
    ],
    process: [
      "Compile contractor award and completion history",
      "Score quality and material-test performance",
      "Analyse variation-order frequency",
      "Check legal cases and COA findings",
      "Verify beneficial ownership transparency",
      "Check blacklisting, safety, and environmental compliance",
      "Suspend repeat red-flag contractors from bidding"
    ],
    technology: [
      "Public contractor registry",
      "Integrity scoring engine",
      "Variation-order anomaly detector",
      "Beneficial ownership graph",
      "COA findings connector",
      "Blacklisting workflow",
      "Safety and environmental compliance tracker"
    ],
    data: [
      "Winning bids",
      "Project completion records",
      "Quality inspection reports",
      "Variation orders",
      "Legal case records",
      "Beneficial ownership disclosures",
      "COA findings",
      "Blacklisting records",
      "Safety and environmental compliance reports"
    ],
    outputs: [
      "Public integrity score",
      "Contractor risk band",
      "Variation-order trend",
      "Ownership transparency score",
      "COA findings summary",
      "Blacklisting trigger",
      "Bidding suspension recommendation"
    ],
    links: [
      ["Open contractor registry", "#contractors"],
      ["View ownership graph", "#ownership"],
      ["Inspect procurement anomalies", "#analytics"],
      ["Create blacklist memo", "#briefing"]
    ]
  },
  {
    id: 7,
    title: "Beneficial Ownership Transparency",
    icon: Network,
    theme: "lime",
    summary:
      "Reveal the real owners, relatives, subcontractors, shell companies, and political links.",
    people: ["Corporate registry analysts", "AML specialists", "procurement lawyers", "investigative journalists", "ethics officers"],
    process: ["Identify true owners", "map related entities", "screen conflicts", "flag shell structures", "publish disclosure scores"],
    technology: ["Ownership graph", "network analytics", "entity matching", "conflict-of-interest engine"],
    data: ["SEC records", "company directors", "subcontractors", "political exposure indicators", "procurement awards"],
    outputs: ["Owner graph", "Related entities", "Conflict check", "Disclosure score"],
    links: [
      ["View contractor graph", "#contractors"],
      ["Open anomaly analytics", "#analytics"],
      ["Export ownership memo", "#briefing"]
    ]
  },
  {
    id: 8,
    title: "Real-Time COA Audit",
    icon: ClipboardCheck,
    theme: "green",
    summary:
      "Pre-audit, live audit, payment audit, and rainy-season performance audit.",
    people: ["COA auditors", "field engineers", "budget officers", "LGU inspectors", "citizen monitors"],
    process: ["Pre-audit design and procurement", "monitor construction", "validate payment milestones", "audit post-storm performance"],
    technology: ["Audit workflow engine", "evidence vault", "mobile inspection app", "payment release control"],
    data: ["contracts", "BOQs", "progress photos", "payment vouchers", "post-storm flood data"],
    outputs: ["Pre-audit", "Live audit", "Payment audit", "Post-storm audit"],
    links: [
      ["Open audit ledger", "#ledger"],
      ["View risk score", "#analytics"],
      ["Generate COA memo", "#briefing"]
    ]
  },
  {
    id: 9,
    title: "Asset Recovery Engine",
    icon: Scale,
    theme: "amber",
    summary:
      "Trace, freeze, forfeit, and recover stolen funds through civil and criminal pathways.",
    people: ["Ombudsman lawyers", "AML investigators", "tax authorities", "forensic accountants", "courts"],
    process: ["Trace payment flows", "identify assets", "freeze bank accounts", "seize bonds", "file recovery cases", "publish recovered amounts"],
    technology: ["Financial graph analytics", "asset registry matching", "case tracker", "recovery dashboard"],
    data: ["payment records", "bank alerts", "tax records", "land titles", "corporate assets", "contractor bonds"],
    outputs: ["Asset map", "Freeze order", "Bond seizure", "Recovery tracker"],
    links: [
      ["View recovery dashboard", "#analytics"],
      ["Inspect risky projects", "#ledger"],
      ["Export asset memo", "#briefing"]
    ]
  },
  {
    id: 10,
    title: "Whistleblower Protection",
    icon: LockKeyhole,
    theme: "pink",
    summary:
      "Anonymous reports, witness protection, anti-retaliation safeguards, and recovery-linked rewards.",
    people: ["Whistleblowers", "witness protection officers", "independent triage team", "legal counsel", "investigators"],
    process: ["Receive anonymous report", "hash evidence", "triage risk", "protect identity", "route to investigators", "track outcome"],
    technology: ["Encrypted intake", "case token", "secure evidence vault", "role-based access", "anonymous messaging"],
    data: ["reports", "photos", "documents", "GPS evidence", "voice notes", "case tokens"],
    outputs: ["Anonymous intake", "Evidence upload", "Witness pathway", "Case token"],
    links: [
      ["Submit protected report", "#whistleblower"],
      ["View complaint clusters", "#analytics"],
      ["Generate case summary", "#briefing"]
    ]
  },
  {
    id: 11,
    title: "Independent Engineering Board",
    icon: Users,
    theme: "sky",
    summary:
      "Review high-value works using hydrologists, DPWH outsiders, universities, LGUs, and civil society.",
    people: ["Independent engineers", "hydrologists", "university experts", "LGU disaster officers", "civil society representatives"],
    process: ["Review design", "challenge assumptions", "inspect critical works", "validate hydrology", "publish technical opinion"],
    technology: ["Design-review portal", "digital plan room", "hydrology simulator", "inspection checklist"],
    data: ["engineering plans", "hydrology models", "soil data", "flood history", "material test results"],
    outputs: ["Panel review", "Design challenge", "Hydrology check", "Approval memo"],
    links: [
      ["Inspect project evidence", "#ledger"],
      ["View technical analytics", "#analytics"],
      ["Export engineering review", "#briefing"]
    ]
  },
  {
    id: 12,
    title: "Integrated Flood Management",
    icon: Leaf,
    theme: "emerald",
    summary:
      "Watershed restoration, easement enforcement, drainage, wetlands, zoning, pumps, early warning.",
    people: ["Watershed managers", "urban planners", "DENR experts", "LGUs", "community groups", "engineers"],
    process: ["Assess root flood causes", "compare grey and green infrastructure", "restore storage capacity", "enforce easements", "maintain drainage"],
    technology: ["Watershed model", "land-use analytics", "maintenance tracker", "early-warning integration"],
    data: ["watershed maps", "land use", "drainage records", "rainfall", "wetlands", "solid waste blockage reports"],
    outputs: ["Nature-based option", "Drainage plan", "Easement check", "Early-warning link"],
    links: [
      ["View climate-risk analytics", "#analytics"],
      ["Review project priority", "#ledger"],
      ["Export integrated plan", "#briefing"]
    ]
  },
  {
    id: 13,
    title: "Citizen Science Audit App",
    icon: Eye,
    theme: "indigo",
    summary:
      "Crowdsource project validation with photos, GPS, flood reports, and complaint resolution tracking.",
    people: ["Residents", "barangay officials", "NGOs", "student volunteers", "journalists", "LGU responders"],
    process: ["Submit observation", "validate GPS", "cluster complaints", "assign inspection", "publish resolution"],
    technology: ["Mobile reporting", "geotagged uploads", "complaint clustering", "public status tracker"],
    data: ["citizen photos", "flood depth reports", "timestamps", "locations", "resolution notes"],
    outputs: ["Citizen report", "GPS cluster", "Photo challenge", "Resolution log"],
    links: [
      ["Submit report", "#whistleblower"],
      ["View project map", "#ledger"],
      ["View complaint analytics", "#analytics"]
    ]
  },
  {
    id: 14,
    title: "Open Contracting Data",
    icon: FileText,
    theme: "fuchsia",
    summary:
      "Machine-readable bidding, awards, disqualification, payments, BOQs, and variation orders.",
    people: ["Procurement officers", "open-data teams", "COA auditors", "journalists", "civil society analysts"],
    process: ["Publish bid data", "publish awards", "show disqualifications", "track changes", "enable external analysis"],
    technology: ["Open Contracting Data Standard", "API", "CSV export", "contract search", "version history"],
    data: ["bidder list", "bid prices", "BOQs", "award notices", "payment releases", "variation orders"],
    outputs: ["Bid table", "Award table", "BOQ file", "Variation order register"],
    links: [
      ["Search ledger", "#ledger"],
      ["View contractor registry", "#contractors"],
      ["Export procurement memo", "#briefing"]
    ]
  },
  {
    id: 15,
    title: "AI Corruption Pattern Detection",
    icon: Brain,
    theme: "purple",
    summary:
      "Detect repeated winners, split contracts, ghost sites, inflated costs, and payments before completion.",
    people: ["Data scientists", "auditors", "investigators", "procurement analysts", "engineers"],
    process: ["Ingest procurement data", "train anomaly models", "flag suspicious clusters", "send to human review", "update model from outcomes"],
    technology: ["Anomaly detection", "graph ML", "natural language processing", "satellite change detection", "explainable AI"],
    data: ["contract awards", "payment timing", "project locations", "contractor networks", "citizen complaints", "inspection evidence"],
    outputs: ["Anomaly score", "Cluster alert", "Network flag", "Investigation queue"],
    links: [
      ["View AI analytics", "#analytics"],
      ["Inspect flagged projects", "#ledger"],
      ["Generate AI risk memo", "#briefing"]
    ]
  },
  {
    id: 16,
    title: "Flood Impact Measurement",
    icon: Activity,
    theme: "cyan",
    summary:
      "Judge projects by reduced flood depth, duration, losses, evacuation need, and passable roads.",
    people: ["Hydrologists", "disaster-risk officers", "LGUs", "community monitors", "transport planners"],
    process: ["Define baseline flooding", "measure post-project performance", "compare storm events", "score impact", "adjust future funding"],
    technology: ["Flood sensors", "rainfall integration", "remote sensing", "impact dashboard", "before-after analytics"],
    data: ["flood depth", "duration", "road closures", "evacuation counts", "property loss", "rainfall intensity"],
    outputs: ["Flood-depth delta", "Duration delta", "Households protected", "Impact score"],
    links: [
      ["View impact analytics", "#analytics"],
      ["Inspect project outcomes", "#ledger"],
      ["Export impact memo", "#briefing"]
    ]
  },
  {
    id: 17,
    title: "Prosecute Upward",
    icon: Landmark,
    theme: "red",
    summary:
      "Follow money beyond clerks and engineers to higher-level political, corporate, and financing networks.",
    people: ["Ombudsman prosecutors", "forensic accountants", "AML investigators", "courts", "witnesses"],
    process: ["Build money trail", "map hierarchy", "connect evidence", "protect witnesses", "file cases", "recover funds"],
    technology: ["Evidence graph", "financial tracing", "case chronology", "secure witness file", "prosecution dashboard"],
    data: ["payments", "communications", "ownership links", "witness statements", "asset records", "procurement records"],
    outputs: ["Money trail", "Case hierarchy", "Evidence bundle", "Prosecution memo"],
    links: [
      ["Open suspicious ledger", "#ledger"],
      ["View network risk", "#contractors"],
      ["Generate prosecution memo", "#briefing"]
    ]
  },
  {
    id: 18,
    title: "100-Day Execution Plan",
    icon: GanttChart,
    theme: "yellow",
    summary:
      "Publish data, rank risk, inspect high-risk projects, freeze payments, blacklist, recover, and redesign budget.",
    people: ["President or cabinet lead", "DPWH", "COA", "Ombudsman", "LGUs", "civil society", "technical experts"],
    process: ["Publish all projects", "rank by risk", "inspect top cases", "freeze suspicious payments", "recover funds", "redesign future budget"],
    technology: ["Executive dashboard", "milestone tracker", "inspection app", "public progress board", "briefing generator"],
    data: ["all project records", "audit findings", "inspection results", "recovered funds", "blacklist actions", "reform milestones"],
    outputs: ["Day 15 ledger", "Day 45 inspection", "Day 75 blacklist", "Day 100 reform package"],
    links: [
      ["View 100-day plan", "#execution"],
      ["Open national dashboard", "#overview"],
      ["Export reform package", "#briefing"]
    ]
  }
];

const projectData = [
  {
    name: "Bulacan River Wall",
    province: "Bulacan",
    region: "Central Luzon",
    budget: 980,
    risk: 92,
    urgency: 88,
    maturity: 34,
    completion: 61,
    impact: 42,
    contractor: "NorthDelta Builders",
    status: "High risk",
    redFlags: ["Repeated winner", "Missing geotags", "Weak BOQ support", "Payment before full validation"]
  },
  {
    name: "Pampanga Drainage Grid",
    province: "Pampanga",
    region: "Central Luzon",
    budget: 640,
    risk: 78,
    urgency: 84,
    maturity: 47,
    completion: 72,
    impact: 58,
    contractor: "Prime Dike Corp",
    status: "Inspect",
    redFlags: ["Unusual cost similarity", "High variation order", "Citizen complaint cluster"]
  },
  {
    name: "Cagayan Floodway",
    province: "Cagayan",
    region: "Cagayan Valley",
    budget: 720,
    risk: 51,
    urgency: 93,
    maturity: 70,
    completion: 45,
    impact: 61,
    contractor: "RiverSafe JV",
    status: "Continue with audit",
    redFlags: ["Low completion", "High urgency", "Hydrology update needed"]
  },
  {
    name: "Metro Manila Pump Upgrade",
    province: "NCR",
    region: "National Capital Region",
    budget: 1120,
    risk: 44,
    urgency: 96,
    maturity: 81,
    completion: 67,
    impact: 76,
    contractor: "UrbanFlow Systems",
    status: "Priority",
    redFlags: ["High criticality", "Urban disruption risk"]
  },
  {
    name: "Bicol Retention Basin",
    province: "Albay",
    region: "Bicol",
    budget: 430,
    risk: 33,
    urgency: 76,
    maturity: 75,
    completion: 38,
    impact: 69,
    contractor: "EcoBasin Works",
    status: "Priority",
    redFlags: ["Low completion", "Land-use dependency"]
  },
  {
    name: "Leyte Coastal Barrier",
    province: "Leyte",
    region: "Eastern Visayas",
    budget: 530,
    risk: 64,
    urgency: 90,
    maturity: 52,
    completion: 53,
    impact: 55,
    contractor: "CoastalShield Inc",
    status: "Inspect",
    redFlags: ["Coastal modelling required", "Medium ownership disclosure"]
  },
  {
    name: "Davao Riverbank Works",
    province: "Davao del Sur",
    region: "Davao Region",
    budget: 390,
    risk: 36,
    urgency: 70,
    maturity: 79,
    completion: 81,
    impact: 73,
    contractor: "Mindanao Infra",
    status: "Continue",
    redFlags: ["Maintenance plan required"]
  },
  {
    name: "Iloilo Urban Drainage",
    province: "Iloilo",
    region: "Western Visayas",
    budget: 560,
    risk: 69,
    urgency: 82,
    maturity: 49,
    completion: 64,
    impact: 50,
    contractor: "Visayas BuildPro",
    status: "Inspect",
    redFlags: ["Missing drainage maintenance proof", "Weak evidence maturity"]
  }
];

const contractors = [
  {
    name: "NorthDelta Builders",
    wins: 31,
    budget: 6400,
    integrity: 22,
    variation: 41,
    ownership: 30,
    quality: 38,
    action: "Suspend from new bids pending investigation"
  },
  {
    name: "Prime Dike Corp",
    wins: 24,
    budget: 5200,
    integrity: 35,
    variation: 32,
    ownership: 44,
    quality: 49,
    action: "Independent forensic procurement audit"
  },
  {
    name: "RiverSafe JV",
    wins: 12,
    budget: 2600,
    integrity: 68,
    variation: 18,
    ownership: 72,
    quality: 71,
    action: "Continue with enhanced monitoring"
  },
  {
    name: "UrbanFlow Systems",
    wins: 9,
    budget: 3100,
    integrity: 82,
    variation: 11,
    ownership: 90,
    quality: 84,
    action: "Eligible with normal controls"
  },
  {
    name: "EcoBasin Works",
    wins: 6,
    budget: 1350,
    integrity: 88,
    variation: 9,
    ownership: 86,
    quality: 80,
    action: "Eligible with impact review"
  },
  {
    name: "CoastalShield Inc",
    wins: 18,
    budget: 3700,
    integrity: 48,
    variation: 24,
    ownership: 51,
    quality: 57,
    action: "Ownership disclosure review"
  },
  {
    name: "Mindanao Infra",
    wins: 7,
    budget: 980,
    integrity: 79,
    variation: 13,
    ownership: 81,
    quality: 77,
    action: "Eligible with maintenance audit"
  },
  {
    name: "Visayas BuildPro",
    wins: 17,
    budget: 2900,
    integrity: 52,
    variation: 29,
    ownership: 58,
    quality: 54,
    action: "Field inspection before payment"
  }
];

const redFlags = [
  { flag: "Repeated winners", count: 87, severity: 91 },
  { flag: "Missing geotags", count: 142, severity: 86 },
  { flag: "Unusual cost similarity", count: 67, severity: 77 },
  { flag: "High variation orders", count: 51, severity: 74 },
  { flag: "Weak ownership disclosure", count: 96, severity: 81 },
  { flag: "Payment before validation", count: 39, severity: 88 },
  { flag: "No flood-risk model", count: 118, severity: 71 },
  { flag: "Citizen complaint cluster", count: 64, severity: 69 }
];

const timeline = [
  { day: "1-15", publish: 100, inspect: 10, recover: 0, reform: 20 },
  { day: "16-30", publish: 85, inspect: 35, recover: 10, reform: 38 },
  { day: "31-45", publish: 70, inspect: 70, recover: 24, reform: 55 },
  { day: "46-60", publish: 55, inspect: 88, recover: 48, reform: 68 },
  { day: "61-75", publish: 42, inspect: 76, recover: 69, reform: 82 },
  { day: "76-100", publish: 30, inspect: 60, recover: 88, reform: 100 }
];

const budgetFlow = [
  { name: "Transparent", value: 46 },
  { name: "Needs audit", value: 31 },
  { name: "High risk", value: 16 },
  { name: "Frozen", value: 7 }
];

const casePipeline = [
  {
    stage: "Triage",
    color: "#38bdf8",
    cases: [
      { id: "FIC-001", title: "Missing geotags", project: "Bulacan River Wall", risk: 92 },
      { id: "FIC-002", title: "Citizen complaint cluster", project: "Iloilo Urban Drainage", risk: 69 }
    ]
  },
  {
    stage: "Field Inspection",
    color: "#f59e0b",
    cases: [
      { id: "FIC-003", title: "Variation order spike", project: "Pampanga Drainage Grid", risk: 78 },
      { id: "FIC-004", title: "Low completion despite billing", project: "Cagayan Floodway", risk: 71 }
    ]
  },
  {
    stage: "Legal Build",
    color: "#fb7185",
    cases: [
      { id: "FIC-005", title: "Beneficial ownership conflict", project: "Leyte Coastal Barrier", risk: 64 }
    ]
  },
  {
    stage: "Recovery",
    color: "#22c55e",
    cases: [
      { id: "FIC-006", title: "Bond seizure review", project: "NorthDelta portfolio", risk: 89 }
    ]
  }
];

const leakageScenarios = [
  { label: "Low leakage", leakage: 5, recovered: 72, protected: 91 },
  { label: "Moderate leakage", leakage: 15, recovered: 48, protected: 70 },
  { label: "Severe leakage", leakage: 25, recovered: 27, protected: 49 },
  { label: "System capture", leakage: 35, recovered: 12, protected: 31 }
];

const recoveryItems = [
  { source: "Suspended payments", amount: 2300, confidence: 86 },
  { source: "Contractor bonds", amount: 780, confidence: 71 },
  { source: "Civil forfeiture", amount: 4100, confidence: 54 },
  { source: "Tax and AML actions", amount: 1600, confidence: 63 },
  { source: "Returned funds", amount: 520, confidence: 91 }
];

const citizenVerification = [
  {
    title: "Does the project exist?",
    detail: "Citizens can verify whether the project is visible at the published GPS location.",
    score: 94
  },
  {
    title: "Is there public signage?",
    detail: "Every project should display cost, contractor, duration, and responsible office.",
    score: 78
  },
  {
    title: "Is the work complete?",
    detail: "Community photos can challenge false completion reports.",
    score: 69
  },
  {
    title: "Did flooding improve?",
    detail: "Residents can report flood depth, duration, road closure, and evacuation changes.",
    score: 58
  },
  {
    title: "Is the structure already damaged?",
    detail: "Cracks, erosion, weak concrete, blocked drainage, or collapsed sections should trigger inspection.",
    score: 72
  }
];

const publicTrustTimeline = [
  { month: "Jan", trust: 31, reports: 1200, resolved: 240 },
  { month: "Feb", trust: 36, reports: 2100, resolved: 620 },
  { month: "Mar", trust: 43, reports: 3400, resolved: 1400 },
  { month: "Apr", trust: 52, reports: 4700, resolved: 2500 },
  { month: "May", trust: 61, reports: 5300, resolved: 3800 },
  { month: "Jun", trust: 68, reports: 6100, resolved: 4900 }
];

const openDataExports = [
  "Project ledger CSV",
  "Contractor integrity table",
  "Geotagged inspection index",
  "Variation order register",
  "Citizen complaint clusters",
  "Recovery tracker summary"
];

const mapLayers = [
  {
    id: "satellite",
    label: "Satellite change detection",
    description: "Compares recent imagery against baseline imagery to detect whether construction exists.",
    link: "#ledger",
    workflow: "inspect"
  },
  {
    id: "drone",
    label: "Drone inspection",
    description: "Shows field inspection missions, drone uploads, and validation gaps.",
    link: "#warroom",
    workflow: "inspect"
  },
  {
    id: "geotag",
    label: "Geotagged photos",
    description: "Connects GPS-stamped before, during, and after evidence to payment milestones.",
    link: "#ledger",
    workflow: "inspect"
  },
  {
    id: "citizen",
    label: "Citizen complaints",
    description: "Displays clustered reports of ghost projects, poor quality, or persistent flooding.",
    link: "#whistleblower",
    workflow: "whistleblower"
  },
  {
    id: "coa",
    label: "COA audit trail",
    description: "Connects project records to audit status, payment review, and evidence maturity.",
    link: "#analytics",
    workflow: "brief"
  },
  {
    id: "hazard",
    label: "Flood hazard model",
    description: "Shows public-safety urgency based on exposure, flood depth, and critical infrastructure risk.",
    link: "#analytics",
    workflow: "brief"
  }
];













const observatory3DTowers = [
  {
    name: "Central Luzon",
    risk: 91,
    budget: 12400,
    evidence: 42,
    complaints: 8420,
    recovery: 3200,
    color: "rose",
    x: 18,
    depth: 72
  },
  {
    name: "NCR",
    risk: 76,
    budget: 8400,
    evidence: 61,
    complaints: 6100,
    recovery: 1400,
    color: "cyan",
    x: 29,
    depth: 56
  },
  {
    name: "Caraga",
    risk: 82,
    budget: 7600,
    evidence: 48,
    complaints: 2200,
    recovery: 1700,
    color: "orange",
    x: 40,
    depth: 64
  },
  {
    name: "Cagayan Valley",
    risk: 64,
    budget: 4100,
    evidence: 70,
    complaints: 1850,
    recovery: 520,
    color: "blue",
    x: 51,
    depth: 44
  },
  {
    name: "Western Visayas",
    risk: 69,
    budget: 4200,
    evidence: 52,
    complaints: 2380,
    recovery: 690,
    color: "violet",
    x: 62,
    depth: 48
  },
  {
    name: "Eastern Visayas",
    risk: 71,
    budget: 4600,
    evidence: 55,
    complaints: 1720,
    recovery: 810,
    color: "amber",
    x: 73,
    depth: 51
  },
  {
    name: "Bicol",
    risk: 58,
    budget: 3000,
    evidence: 75,
    complaints: 1460,
    recovery: 360,
    color: "green",
    x: 84,
    depth: 35
  }
];

const observatory3DSignals = [
  {
    signal: "Procurement capture",
    value: 91,
    description: "Repeat winners, shared addresses, weak ownership disclosure, and clustered awards.",
    section: "#ownership",
    workflow: "brief"
  },
  {
    signal: "Evidence weakness",
    value: 74,
    description: "Missing drone footage, incomplete material tests, and weak after-construction proof.",
    section: "#forensics",
    workflow: "inspect"
  },
  {
    signal: "Payment leakage",
    value: 68,
    description: "Milestone payment released before physical validation or flood-performance testing.",
    section: "#warroom",
    workflow: "freeze"
  },
  {
    signal: "Maintenance failure",
    value: 63,
    description: "Weak desilting, pump testing, post-storm inspection, and lifecycle evidence.",
    section: "#maintenance",
    workflow: "inspect"
  },
  {
    signal: "Legal readiness gap",
    value: 58,
    description: "Evidence must be converted into chain-of-custody, expert opinion, and case pathways.",
    section: "#legalcase",
    workflow: "recover"
  },
  {
    signal: "Citizen unresolved",
    value: 57,
    description: "Public reports need verification, assignment, resolution, and non-sensitive feedback.",
    section: "#publicportal",
    workflow: "whistleblower"
  }
];

const observatory3DOrbit = [
  { label: "Projects", value: "8,421", angle: 0, section: "#registry" },
  { label: "Complaints", value: "23,904", angle: 45, section: "#publicportal" },
  { label: "Payments frozen", value: "₱7.4B", angle: 90, section: "#warroom" },
  { label: "Recovery pipeline", value: "₱9.3B", angle: 135, section: "#warroom" },
  { label: "Contractors flagged", value: "124", angle: 180, section: "#ownership" },
  { label: "Evidence items", value: "6,800+", angle: 225, section: "#forensics" },
  { label: "Legal cases", value: "90", angle: 270, section: "#legalcase" },
  { label: "Budget reform", value: "2027", angle: 315, section: "#budgetsim" }
];

const observatory3DScenarios = [
  {
    title: "Baseline scandal pathway",
    leakage: 82,
    protection: 34,
    trust: 28,
    recovery: 18
  },
  {
    title: "Transparent ledger pathway",
    leakage: 52,
    protection: 58,
    trust: 61,
    recovery: 44
  },
  {
    title: "Evidence-gated payment pathway",
    leakage: 29,
    protection: 72,
    trust: 74,
    recovery: 63
  },
  {
    title: "Full integrity operating system",
    leakage: 14,
    protection: 88,
    trust: 86,
    recovery: 79
  }
];

const accountabilityRegions = [
  {
    region: "Central Luzon",
    risk: 91,
    budgetAtRisk: 12400,
    projects: 1820,
    contractorsFlagged: 37,
    complaints: 8420,
    recoveryPotential: 3200,
    dominantIssue: "Repeated winners and high-value river works",
    action: "Freeze top-risk payments and inspect highest-value packages",
    x: 37,
    y: 35
  },
  {
    region: "NCR",
    risk: 76,
    budgetAtRisk: 8400,
    projects: 640,
    contractorsFlagged: 18,
    complaints: 6100,
    recoveryPotential: 1400,
    dominantIssue: "Pump reliability and drainage maintenance",
    action: "Stress-test pumps and publish maintenance readiness",
    x: 42,
    y: 45
  },
  {
    region: "Caraga",
    risk: 82,
    budgetAtRisk: 7600,
    projects: 920,
    contractorsFlagged: 24,
    complaints: 2200,
    recoveryPotential: 1700,
    dominantIssue: "Large river-control packages and evidence gaps",
    action: "Review major contract awards and validate project coordinates",
    x: 67,
    y: 83
  },
  {
    region: "Cagayan Valley",
    risk: 64,
    budgetAtRisk: 4100,
    projects: 540,
    contractorsFlagged: 9,
    complaints: 1850,
    recoveryPotential: 520,
    dominantIssue: "High flood exposure but moderate procurement risk",
    action: "Increase risk-based funding under live audit",
    x: 48,
    y: 17
  },
  {
    region: "Bicol",
    risk: 58,
    budgetAtRisk: 3000,
    projects: 410,
    contractorsFlagged: 7,
    complaints: 1460,
    recoveryPotential: 360,
    dominantIssue: "Retention capacity and watershed protection",
    action: "Shift to integrated flood management and storage validation",
    x: 52,
    y: 56
  },
  {
    region: "Western Visayas",
    risk: 69,
    budgetAtRisk: 4200,
    projects: 510,
    contractorsFlagged: 12,
    complaints: 2380,
    recoveryPotential: 690,
    dominantIssue: "Blocked drainage and incomplete flow validation",
    action: "Prioritise drainage maintenance and citizen complaint resolution",
    x: 44,
    y: 70
  },
  {
    region: "Eastern Visayas",
    risk: 71,
    budgetAtRisk: 4600,
    projects: 470,
    contractorsFlagged: 13,
    complaints: 1720,
    recoveryPotential: 810,
    dominantIssue: "Coastal barriers and storm-surge modelling gaps",
    action: "Require coastal hazard models and post-storm validation",
    x: 60,
    y: 72
  },
  {
    region: "Davao Region",
    risk: 46,
    budgetAtRisk: 1900,
    projects: 280,
    contractorsFlagged: 4,
    complaints: 940,
    recoveryPotential: 180,
    dominantIssue: "Routine maintenance and erosion monitoring",
    action: "Monitor routinely and publish maintenance reports",
    x: 70,
    y: 88
  }
];

const accountabilityTimeline = [
  {
    stage: "Public complaint",
    day: "Day 0",
    owner: "Citizen, LGU, journalist, engineer",
    proof: "Photo, GPS, flood report, wrong-location claim",
    output: "Case token",
    score: 72
  },
  {
    stage: "Triage",
    day: "Day 1-3",
    owner: "Independent triage team",
    proof: "Project match, duplicate check, initial risk score",
    output: "Risk-ranked case",
    score: 78
  },
  {
    stage: "Field inspection",
    day: "Day 4-14",
    owner: "Engineer, drone team, COA observer",
    proof: "Geotagged photos, drone footage, material tests",
    output: "Inspection report",
    score: 84
  },
  {
    stage: "Payment decision",
    day: "Day 15-21",
    owner: "COA, DPWH, Commission",
    proof: "Payment vouchers, milestone proof, BOQ comparison",
    output: "Pay, hold, freeze, or recover",
    score: 89
  },
  {
    stage: "Legal review",
    day: "Day 22-45",
    owner: "Legal team, Ombudsman pathway",
    proof: "Chain of custody, ownership links, technical opinion",
    output: "Administrative, civil, criminal, or blacklist route",
    score: 64
  },
  {
    stage: "Recovery",
    day: "Day 46-75",
    owner: "Recovery team, AML, tax, courts",
    proof: "Bank, bond, property, payment trail",
    output: "Recovered or frozen funds",
    score: 58
  },
  {
    stage: "Public finding",
    day: "Day 76-100",
    owner: "Commission and public portal",
    proof: "Non-sensitive findings and action status",
    output: "Public accountability update",
    score: 81
  }
];

const accountabilityFlows = [
  { from: "Complaints", to: "Triage", value: 23904, leakage: 18 },
  { from: "Triage", to: "Inspection", value: 1238, leakage: 24 },
  { from: "Inspection", to: "Freeze", value: 420, leakage: 12 },
  { from: "Freeze", to: "Legal Review", value: 210, leakage: 31 },
  { from: "Legal Review", to: "Recovery", value: 90, leakage: 44 },
  { from: "Recovery", to: "Public Finding", value: 52, leakage: 19 }
];

const heatmapPulseStats = [
  ["Total complaints", "23,904", "Citizen and whistleblower signals"],
  ["Projects reviewed", "8,421", "Registry and ledger records"],
  ["Budget at risk", "₱46.2B", "Projects requiring audit or validation"],
  ["Recovery potential", "₱8.9B", "Suspended, recoverable, or forfeitable funds"],
  ["Contractors flagged", "124", "Repeat, ownership, quality, or delivery risk"],
  ["Public findings due", "76", "Cases needing non-sensitive public status updates"]
];

const floodTwinStages = [
  {
    id: "rainfall",
    title: "Rainfall shock",
    icon: "☔",
    risk: 88,
    signal: "Extreme rainfall, typhoon, monsoon, or storm surge pressure.",
    control: "PAGASA rainfall, river sensors, hazard forecast, and early warning.",
    failure: "Flood model not updated, community unprepared.",
    action: "Update hazard layer"
  },
  {
    id: "basin",
    title: "River basin response",
    icon: "🌊",
    risk: 84,
    signal: "River level, drainage load, siltation, watershed runoff, and urban blockage.",
    control: "River-basin model, drainage maps, watershed restoration, easement enforcement.",
    failure: "Concrete project built without basin-level logic.",
    action: "Review basin risk"
  },
  {
    id: "design",
    title: "Technical design",
    icon: "📐",
    risk: 76,
    signal: "Hydrology, design drawings, BOQ, materials, climate assumptions.",
    control: "Independent engineering board and technical justification score.",
    failure: "Wrong project, weak design, or no hydrological basis.",
    action: "Validate design"
  },
  {
    id: "procurement",
    title: "Procurement",
    icon: "🏗️",
    risk: 91,
    signal: "Bids, contractors, beneficial owners, variation-order pattern.",
    control: "Open contracting, ownership disclosure, contractor integrity score.",
    failure: "Repeat winner, dummy firm, split contract, political insertion.",
    action: "Run anomaly scan"
  },
  {
    id: "construction",
    title: "Construction proof",
    icon: "📸",
    risk: 86,
    signal: "Geotagged photos, drone video, satellite change, materials test.",
    control: "Before-during-after proof, independent engineer sign-off.",
    failure: "Ghost, unfinished, wrong-location, or substandard project.",
    action: "Launch inspection"
  },
  {
    id: "payment",
    title: "Payment gate",
    icon: "₱",
    risk: 89,
    signal: "Payment vouchers, milestones, completion certificates.",
    control: "No proof, no payment. COA live audit before release.",
    failure: "Payment before completion or false certification.",
    action: "Freeze payment"
  },
  {
    id: "maintenance",
    title: "Maintenance",
    icon: "🧰",
    risk: 78,
    signal: "Desilting, pump tests, drainage cleaning, erosion repairs.",
    control: "Maintenance budget, schedule, post-storm inspection.",
    failure: "Project built but not functioning after turnover.",
    action: "Audit maintenance"
  },
  {
    id: "impact",
    title: "Storm performance",
    icon: "📉",
    risk: 72,
    signal: "Flood depth, duration, road closure, evacuation, losses.",
    control: "Rainfall-normalised before-after impact measurement.",
    failure: "Project exists but flooding remains severe.",
    action: "Measure impact"
  },
  {
    id: "citizens",
    title: "Citizen feedback",
    icon: "📍",
    risk: 69,
    signal: "Reports of ghost project, damage, blocked drainage, persistent flooding.",
    control: "Public portal, GPS reports, complaint tracker.",
    failure: "Complaints ignored, no public resolution.",
    action: "Resolve reports"
  },
  {
    id: "budget",
    title: "Budget redesign",
    icon: "🧭",
    risk: 82,
    signal: "Future allocation, risk model, climate adaptation value.",
    control: "Fund projects by flood risk, exposure, equity, and measurable impact.",
    failure: "Political allocation repeats the scandal.",
    action: "Redesign budget"
  }
];

const floodTwinMetrics = [
  { metric: "Rainfall pressure", current: 86, target: 65 },
  { metric: "Basin exposure", current: 82, target: 58 },
  { metric: "Procurement risk", current: 91, target: 35 },
  { metric: "Evidence gap", current: 74, target: 25 },
  { metric: "Payment leakage", current: 68, target: 18 },
  { metric: "Maintenance gap", current: 63, target: 28 },
  { metric: "Flood impact", current: 72, target: 40 },
  { metric: "Citizen unresolved", current: 57, target: 15 }
];

const digitalTwinScenarios = [
  {
    name: "Old concrete-only pipeline",
    floodReduction: 38,
    corruptionResistance: 24,
    publicTrust: 31,
    maintenanceSurvival: 29,
    color: "#fb7185"
  },
  {
    name: "Evidence-gated construction",
    floodReduction: 62,
    corruptionResistance: 72,
    publicTrust: 64,
    maintenanceSurvival: 51,
    color: "#22d3ee"
  },
  {
    name: "Integrated flood management",
    floodReduction: 81,
    corruptionResistance: 76,
    publicTrust: 78,
    maintenanceSurvival: 84,
    color: "#22c55e"
  },
  {
    name: "AI-assisted integrity system",
    floodReduction: 77,
    corruptionResistance: 89,
    publicTrust: 82,
    maintenanceSurvival: 70,
    color: "#a78bfa"
  }
];

const twinPulseEvents = [
  { label: "Typhoon signal detected", time: "T-72h", severity: 87 },
  { label: "River level rising", time: "T-24h", severity: 81 },
  { label: "Drainage blockage reports", time: "T-6h", severity: 72 },
  { label: "Pumping station stress point", time: "T+3h", severity: 76 },
  { label: "Post-storm inspection required", time: "T+24h", severity: 88 },
  { label: "Budget lesson captured", time: "T+7d", severity: 64 }
];

const riskConstellationNodes = [
  {
    id: "project-bulacan",
    label: "Bulacan River Wall",
    type: "Project",
    risk: 92,
    x: 50,
    y: 42,
    size: 88,
    summary: "High-risk project with weak evidence maturity, high payment release, and missing validation evidence.",
    linkedSection: "#ledger"
  },
  {
    id: "contractor-northdelta",
    label: "NorthDelta Builders",
    type: "Contractor",
    risk: 92,
    x: 25,
    y: 28,
    size: 76,
    summary: "Repeated winner with weak beneficial ownership disclosure and shared-address signals.",
    linkedSection: "#ownership"
  },
  {
    id: "payment-gate",
    label: "Payment Gate",
    type: "Payment",
    risk: 89,
    x: 74,
    y: 34,
    size: 70,
    summary: "Payment-before-proof risk, final payment should remain blocked until independent verification.",
    linkedSection: "#warroom"
  },
  {
    id: "evidence-gap",
    label: "Evidence Gap",
    type: "Evidence",
    risk: 86,
    x: 38,
    y: 68,
    size: 66,
    summary: "Drone footage, material testing, and after-construction proof are incomplete.",
    linkedSection: "#forensics"
  },
  {
    id: "citizen-cluster",
    label: "Citizen Complaints",
    type: "Citizen",
    risk: 72,
    x: 66,
    y: 70,
    size: 58,
    summary: "Clustered public complaints may indicate persistent flooding, wrong-location works, or poor quality.",
    linkedSection: "#publicportal"
  },
  {
    id: "legal-route",
    label: "Legal Pathway",
    type: "Legal",
    risk: 58,
    x: 84,
    y: 62,
    size: 52,
    summary: "Case needs stronger physical proof, beneficial ownership linkage, and technical expert opinion.",
    linkedSection: "#legalcase"
  },
  {
    id: "budget-risk",
    label: "Budget Insertion Risk",
    type: "Budget",
    risk: 86,
    x: 18,
    y: 55,
    size: 64,
    summary: "Funding pattern may reflect political insertion risk rather than technical flood-risk prioritisation.",
    linkedSection: "#budgetsim"
  },
  {
    id: "maintenance-gap",
    label: "Maintenance Gap",
    type: "Lifecycle",
    risk: 78,
    x: 55,
    y: 18,
    size: 60,
    summary: "Post-storm performance and maintenance evidence remain weak.",
    linkedSection: "#maintenance"
  },
  {
    id: "registry-data",
    label: "Public Registry",
    type: "Data",
    risk: 52,
    x: 12,
    y: 20,
    size: 50,
    summary: "Registry records provide searchable project, contractor, cost, and coordinate data.",
    linkedSection: "#registry"
  },
  {
    id: "geo-proof",
    label: "Geo Verification",
    type: "Map",
    risk: 68,
    x: 82,
    y: 18,
    size: 56,
    summary: "Google Maps, coordinates, satellite comparison, and field inspection connect location to proof.",
    linkedSection: "#geomap"
  }
];

const riskConstellationEdges = [
  ["project-bulacan", "contractor-northdelta", "Contract award", 92],
  ["project-bulacan", "payment-gate", "Payment exposure", 89],
  ["project-bulacan", "evidence-gap", "Missing proof", 86],
  ["project-bulacan", "citizen-cluster", "Public reports", 72],
  ["project-bulacan", "maintenance-gap", "Post-storm uncertainty", 78],
  ["contractor-northdelta", "budget-risk", "Repeat winner pattern", 86],
  ["contractor-northdelta", "legal-route", "Ownership review", 58],
  ["evidence-gap", "legal-route", "Court-readiness gap", 64],
  ["payment-gate", "legal-route", "Recovery route", 74],
  ["registry-data", "geo-proof", "Coordinate validation", 52],
  ["geo-proof", "evidence-gap", "Physical verification", 68],
  ["citizen-cluster", "geo-proof", "GPS complaints", 70],
  ["budget-risk", "registry-data", "Allocation audit", 75]
];

const constellationScenarios = [
  {
    name: "Freeze and Inspect",
    riskReduction: 31,
    recoveryPotential: 72,
    publicProtection: 68,
    explanation: "Blocks further leakage while collecting field, drone, satellite, and materials evidence."
  },
  {
    name: "Live Audit",
    riskReduction: 18,
    recoveryPotential: 44,
    publicProtection: 78,
    explanation: "Allows urgent works to continue while strengthening COA and engineering controls."
  },
  {
    name: "Ownership Investigation",
    riskReduction: 26,
    recoveryPotential: 61,
    publicProtection: 42,
    explanation: "Targets dummy corporations, related firms, and hidden beneficial owners."
  },
  {
    name: "Post-Storm Validation",
    riskReduction: 21,
    recoveryPotential: 35,
    publicProtection: 86,
    explanation: "Tests whether the project actually reduced flood depth, duration, and disruption."
  },
  {
    name: "Asset Recovery",
    riskReduction: 23,
    recoveryPotential: 88,
    publicProtection: 39,
    explanation: "Pursues bonds, civil forfeiture, frozen accounts, tax actions, and returned funds."
  }
];

const coAnalystPrompts = [
  {
    question: "Why is this project high risk?",
    intent: "risk",
    linkedSection: "#ledger"
  },
  {
    question: "What evidence is missing?",
    intent: "evidence",
    linkedSection: "#forensics"
  },
  {
    question: "Which contractor pattern is most suspicious?",
    intent: "contractor",
    linkedSection: "#ownership"
  },
  {
    question: "Should payment be frozen?",
    intent: "freeze",
    linkedSection: "#warroom"
  },
  {
    question: "What legal pathway fits this case?",
    intent: "legal",
    linkedSection: "#legalcase"
  },
  {
    question: "How should the 2027 budget be redesigned?",
    intent: "budget",
    linkedSection: "#budgetsim"
  },
  {
    question: "What should citizens verify?",
    intent: "citizen",
    linkedSection: "#publicportal"
  },
  {
    question: "What maintenance evidence is needed?",
    intent: "maintenance",
    linkedSection: "#maintenance"
  }
];

const roleCommandProfiles = [
  {
    role: "Citizen",
    mission: "Verify whether projects exist, report problems, and see whether government acted.",
    primaryQuestions: [
      "Where is the project?",
      "How much did it cost?",
      "Who built it?",
      "Is it finished?",
      "Did it reduce flooding?",
      "How do I report a problem?"
    ],
    tools: ["Public Portal", "Geo Map", "Citizen Report", "Google Maps", "Complaint Tracker"],
    linkedSections: ["#publicportal", "#geomap", "#whistleblower"],
    kpis: [
      ["Reports submitted", "23,904"],
      ["Reports resolved", "4,900"],
      ["Projects visible", "8,421"],
      ["Trust score", "68/100"]
    ],
    action: "Submit citizen evidence"
  },
  {
    role: "Journalist",
    mission: "Find patterns, verify claims, follow money, and explain findings clearly to the public.",
    primaryQuestions: [
      "Which contractors won the most?",
      "Where are high-risk clusters?",
      "Which projects have missing evidence?",
      "Which regions have unusual budgets?",
      "Which complaints remain unresolved?"
    ],
    tools: ["Registry", "Ownership Graph", "Procurement Anomaly Engine", "Open Data Exports", "Forensic Lab"],
    linkedSections: ["#registry", "#ownership", "#forensics", "#publicportal"],
    kpis: [
      ["Open records", "8,421"],
      ["High-risk contractors", "5"],
      ["Anomaly signals", "142"],
      ["Exportable datasets", "6"]
    ],
    action: "Download investigation dataset"
  },
  {
    role: "COA Auditor",
    mission: "Move audit from post-mortem review to real-time payment, procurement, and evidence controls.",
    primaryQuestions: [
      "Was payment released before proof?",
      "Are BOQ quantities matched to actual works?",
      "Is there geotagged evidence?",
      "Are variation orders justified?",
      "What should be frozen?"
    ],
    tools: ["Ledger", "Payment Gate", "Evidence Chain", "Forensic Lab", "War Room"],
    linkedSections: ["#ledger", "#legalcase", "#forensics", "#warroom"],
    kpis: [
      ["Audits triggered", "1,238"],
      ["Payments frozen", "₱7.4B"],
      ["Evidence gaps", "96"],
      ["Recovery pipeline", "₱9.3B"]
    ],
    action: "Launch audit workflow"
  },
  {
    role: "Engineer",
    mission: "Validate whether the project is technically justified, correctly built, and flood-effective.",
    primaryQuestions: [
      "Is the design hydrologically justified?",
      "Does the structure match as-built drawings?",
      "Are materials compliant?",
      "Did flood depth reduce?",
      "Is maintenance feasible?"
    ],
    tools: ["Geo Map", "Engineering Validation", "Maintenance Module", "Post-Storm Performance", "Quality Checklist"],
    linkedSections: ["#geomap", "#maintenance", "#forensics"],
    kpis: [
      ["Quality checks", "10"],
      ["Post-storm score", "56/100"],
      ["Projects needing inspection", "41"],
      ["Maintenance gaps", "6"]
    ],
    action: "Launch field inspection"
  },
  {
    role: "Prosecutor",
    mission: "Convert evidence into due-process-safe administrative, civil, criminal, or recovery cases.",
    primaryQuestions: [
      "What evidence is court-ready?",
      "Who approved payment?",
      "What is the money trail?",
      "Is ownership linked?",
      "What recovery pathway is available?"
    ],
    tools: ["Legal Case Builder", "Evidence Chain", "Ownership Graph", "Asset Recovery", "Forensic Package"],
    linkedSections: ["#legalcase", "#ownership", "#forensics", "#warroom"],
    kpis: [
      ["Court-readiness", "58/100"],
      ["Legal review cases", "15"],
      ["Recovery cases", "9"],
      ["Evidence items", "6"]
    ],
    action: "Generate legal case memo"
  },
  {
    role: "LGU",
    mission: "Validate local project status, community complaints, maintenance needs, and flood outcomes.",
    primaryQuestions: [
      "Which local projects are active?",
      "Which complaints are unresolved?",
      "Which drainage systems are blocked?",
      "What needs maintenance?",
      "What should be escalated?"
    ],
    tools: ["Public Portal", "Maintenance Tracker", "Citizen Audit", "Geo Map", "Briefing Generator"],
    linkedSections: ["#publicportal", "#maintenance", "#geomap", "#briefing"],
    kpis: [
      ["Local complaints", "64"],
      ["Blocked drainage alerts", "2"],
      ["Inspection requests", "18"],
      ["Resolved reports", "4,900"]
    ],
    action: "Create LGU action briefing"
  },
  {
    role: "National Executive",
    mission: "See national risk, freeze suspicious payments, protect urgent works, recover funds, and redesign budgets.",
    primaryQuestions: [
      "Where is the highest national risk?",
      "How much money can be recovered?",
      "Which contractors should be suspended?",
      "Which regions are underfunded by risk?",
      "What must happen in 100 days?"
    ],
    tools: ["War Room", "Budget Simulator", "Reform Blueprint", "Executive KPIs", "Briefing Generator"],
    linkedSections: ["#warroom", "#budgetsim", "#blueprint", "#briefing"],
    kpis: [
      ["Funds under review", "₱48.7B"],
      ["Recovery estimate", "₱11.2B"],
      ["High-risk projects", "3"],
      ["100-day reform", "Active"]
    ],
    action: "Generate executive reform package"
  },
  {
    role: "Data Scientist",
    mission: "Build anomaly models, risk scores, duplicate detection, contractor networks, and evidence prioritisation.",
    primaryQuestions: [
      "What predicts ghost-project risk?",
      "Which contractors form suspicious clusters?",
      "Which costs are outliers?",
      "Which evidence gaps matter most?",
      "Which cases should be inspected first?"
    ],
    tools: ["Analytics", "Registry", "Procurement Engine", "Forensic Lab", "Open Data Exports"],
    linkedSections: ["#analytics", "#registry", "#ownership", "#forensics"],
    kpis: [
      ["Anomaly features", "24"],
      ["Registry rows", "8,421"],
      ["Model flags", "142"],
      ["Exportable files", "6"]
    ],
    action: "Export modelling dataset"
  }
];

const roleWorkflowMap = {
  Citizen: "whistleblower",
  Journalist: "export",
  "COA Auditor": "freeze",
  Engineer: "inspect",
  Prosecutor: "recover",
  LGU: "brief",
  "National Executive": "brief",
  "Data Scientist": "export"
};

const maintenanceProjects = [
  {
    project: "Bulacan River Wall",
    owner: "District Engineering Office",
    maintenanceBudget: 18,
    maintenanceScore: 38,
    postStormScore: 41,
    lastInspection: "2026-05-18",
    status: "High-risk maintenance gap",
    alerts: [
      "No confirmed post-storm inspection",
      "Erosion monitoring missing",
      "Final payment should remain blocked until structural inspection"
    ]
  },
  {
    project: "Pampanga Drainage Grid",
    owner: "LGU and DPWH joint maintenance",
    maintenanceBudget: 12,
    maintenanceScore: 44,
    postStormScore: 52,
    lastInspection: "2026-05-21",
    status: "Drainage flow verification required",
    alerts: [
      "Possible blocked outfalls",
      "Citizen reports of persistent flooding",
      "Flow-capacity test missing"
    ]
  },
  {
    project: "Cagayan Floodway",
    owner: "Regional flood-control office",
    maintenanceBudget: 24,
    maintenanceScore: 57,
    postStormScore: 63,
    lastInspection: "2026-05-25",
    status: "Live audit monitoring",
    alerts: [
      "Hydrology update required",
      "Post-typhoon sediment survey needed",
      "Food-security exposure remains high"
    ]
  },
  {
    project: "Metro Manila Pump Upgrade",
    owner: "Metro drainage operations unit",
    maintenanceBudget: 35,
    maintenanceScore: 68,
    postStormScore: 74,
    lastInspection: "2026-05-29",
    status: "Operational stress test required",
    alerts: [
      "Pump stress test pending",
      "Spare-parts plan must be published",
      "Power-backup verification required"
    ]
  },
  {
    project: "Bicol Retention Basin",
    owner: "Watershed and LGU maintenance team",
    maintenanceBudget: 10,
    maintenanceScore: 61,
    postStormScore: 69,
    lastInspection: "2026-05-30",
    status: "Storage-volume validation required",
    alerts: [
      "Siltation monitoring needed",
      "Land-use protection required",
      "Retention capacity must be verified after heavy rainfall"
    ]
  },
  {
    project: "Iloilo Urban Drainage",
    owner: "City drainage maintenance office",
    maintenanceBudget: 11,
    maintenanceScore: 42,
    postStormScore: 48,
    lastInspection: "2026-05-16",
    status: "Blocked drainage risk",
    alerts: [
      "Blocked drainage complaints",
      "Maintenance schedule not publicly visible",
      "Final flow validation missing"
    ]
  },
  {
    project: "Leyte Coastal Barrier",
    owner: "Coastal protection unit",
    maintenanceBudget: 14,
    maintenanceScore: 53,
    postStormScore: 50,
    lastInspection: "2026-05-14",
    status: "Coastal hazard validation required",
    alerts: [
      "Storm-surge model missing",
      "Potential displaced flood risk",
      "Environmental review pending"
    ]
  },
  {
    project: "Davao Riverbank Works",
    owner: "Riverbank maintenance unit",
    maintenanceBudget: 8,
    maintenanceScore: 76,
    postStormScore: 73,
    lastInspection: "2026-05-31",
    status: "Monitor routinely",
    alerts: [
      "Maintenance acceptance pending",
      "Erosion checks after heavy rainfall required"
    ]
  }
];

const stormEvents = [
  { event: "Heavy rainfall A", rainfall: 110, floodDepthBefore: 1.8, floodDepthAfter: 1.2, durationBefore: 30, durationAfter: 18 },
  { event: "Typhoon B", rainfall: 220, floodDepthBefore: 2.7, floodDepthAfter: 2.1, durationBefore: 54, durationAfter: 38 },
  { event: "Monsoon C", rainfall: 160, floodDepthBefore: 2.2, floodDepthAfter: 1.4, durationBefore: 42, durationAfter: 24 },
  { event: "Storm D", rainfall: 135, floodDepthBefore: 1.9, floodDepthAfter: 1.3, durationBefore: 34, durationAfter: 22 },
  { event: "Typhoon E", rainfall: 245, floodDepthBefore: 3.1, floodDepthAfter: 2.4, durationBefore: 66, durationAfter: 48 }
];

const maintenanceAlerts = [
  {
    alert: "No post-storm inspection within 7 days",
    severity: 88,
    consequence: "Damage, erosion, or underperformance may remain hidden.",
    action: "Assign emergency field inspection"
  },
  {
    alert: "Drainage blocked or silted",
    severity: 82,
    consequence: "Flooding persists even if construction was completed.",
    action: "Trigger desilting and flow-capacity test"
  },
  {
    alert: "No maintenance budget attached",
    severity: 79,
    consequence: "Completed project may fail quickly after turnover.",
    action: "Block repeat funding until maintenance plan exists"
  },
  {
    alert: "Pump not stress-tested",
    severity: 74,
    consequence: "Urban flooding may continue during high-rainfall and high-tide events.",
    action: "Run supervised operational stress test"
  },
  {
    alert: "Structure damaged within 12 months",
    severity: 91,
    consequence: "Possible substandard construction or design failure.",
    action: "Open forensic quality review"
  },
  {
    alert: "Flood depth did not improve",
    severity: 86,
    consequence: "Project may be ineffective or wrongly prioritised.",
    action: "Open post-storm impact audit"
  }
];

const lifecycleStages = [
  {
    stage: "Design",
    control: "Hydrology, climate assumptions, cost-benefit, maintenance feasibility",
    failureMode: "Wrong project in wrong place",
    evidence: "Design report, hydrology model, risk score"
  },
  {
    stage: "Procurement",
    control: "Open contracting, ownership disclosure, contractor capacity",
    failureMode: "Captured contract or weak contractor",
    evidence: "Bid data, owners, related companies, capacity records"
  },
  {
    stage: "Construction",
    control: "Geotagged proof, drone inspection, material testing",
    failureMode: "Ghost, incomplete, or substandard work",
    evidence: "Photos, drone footage, BOQ, material tests"
  },
  {
    stage: "Payment",
    control: "Payment gate tied to verified physical progress",
    failureMode: "Payment before completion",
    evidence: "Vouchers, inspection sign-off, COA checkpoint"
  },
  {
    stage: "Operation",
    control: "Maintenance plan, cleaning, pump reliability, easement enforcement",
    failureMode: "Built but not functioning",
    evidence: "Maintenance logs, pump tests, desilting records"
  },
  {
    stage: "Post-Storm",
    control: "Flood-depth and duration measurement after actual storms",
    failureMode: "No measurable flood reduction",
    evidence: "Flood sensors, citizen reports, rainfall-normalised impact"
  }
];

const budgetRegions = [
  {
    region: "Central Luzon",
    oldBudget: 28,
    riskBasedBudget: 21,
    floodRisk: 84,
    exposure: 88,
    poverty: 52,
    foodSecurity: 76,
    climate: 82,
    maintenance: 48,
    politicalInsertionRisk: 86,
    recommendation: "Audit before expansion"
  },
  {
    region: "NCR",
    oldBudget: 18,
    riskBasedBudget: 16,
    floodRisk: 90,
    exposure: 96,
    poverty: 44,
    foodSecurity: 38,
    climate: 78,
    maintenance: 62,
    politicalInsertionRisk: 59,
    recommendation: "Fund verified operational resilience"
  },
  {
    region: "Cagayan Valley",
    oldBudget: 7,
    riskBasedBudget: 13,
    floodRisk: 92,
    exposure: 70,
    poverty: 68,
    foodSecurity: 84,
    climate: 86,
    maintenance: 55,
    politicalInsertionRisk: 42,
    recommendation: "Increase risk-based funding"
  },
  {
    region: "Bicol",
    oldBudget: 6,
    riskBasedBudget: 10,
    floodRisk: 78,
    exposure: 63,
    poverty: 74,
    foodSecurity: 70,
    climate: 88,
    maintenance: 49,
    politicalInsertionRisk: 38,
    recommendation: "Fund integrated flood management"
  },
  {
    region: "Eastern Visayas",
    oldBudget: 8,
    riskBasedBudget: 11,
    floodRisk: 86,
    exposure: 61,
    poverty: 72,
    foodSecurity: 64,
    climate: 91,
    maintenance: 51,
    politicalInsertionRisk: 54,
    recommendation: "Increase coastal and watershed resilience"
  },
  {
    region: "Western Visayas",
    oldBudget: 9,
    riskBasedBudget: 8,
    floodRisk: 70,
    exposure: 67,
    poverty: 58,
    foodSecurity: 59,
    climate: 75,
    maintenance: 46,
    politicalInsertionRisk: 61,
    recommendation: "Prioritise maintenance and drainage verification"
  },
  {
    region: "Davao Region",
    oldBudget: 5,
    riskBasedBudget: 6,
    floodRisk: 61,
    exposure: 52,
    poverty: 50,
    foodSecurity: 48,
    climate: 70,
    maintenance: 57,
    politicalInsertionRisk: 35,
    recommendation: "Maintain and monitor"
  },
  {
    region: "Caraga",
    oldBudget: 19,
    riskBasedBudget: 15,
    floodRisk: 80,
    exposure: 58,
    poverty: 69,
    foodSecurity: 62,
    climate: 83,
    maintenance: 44,
    politicalInsertionRisk: 76,
    recommendation: "Audit high-value awards before further expansion"
  }
];

const budgetModels = [
  {
    model: "Old allocation model",
    description: "Reflects historical allocation patterns and possible political concentration.",
    transparency: 38,
    floodProtection: 52,
    corruptionResistance: 29,
    equity: 41
  },
  {
    model: "Flood-risk model",
    description: "Allocates funding according to hazard, exposure, and expected flood-risk reduction.",
    transparency: 78,
    floodProtection: 88,
    corruptionResistance: 72,
    equity: 74
  },
  {
    model: "Climate-adaptation model",
    description: "Prioritises typhoon, rainfall, storm surge, and long-term climate risk.",
    transparency: 74,
    floodProtection: 84,
    corruptionResistance: 68,
    equity: 79
  },
  {
    model: "Poverty-and-exposure model",
    description: "Prioritises vulnerable households, agriculture, hospitals, schools, and evacuation routes.",
    transparency: 81,
    floodProtection: 80,
    corruptionResistance: 70,
    equity: 91
  },
  {
    model: "Maintenance-first model",
    description: "Funds cleaning, repair, desilting, pump reliability, and post-storm restoration before new construction.",
    transparency: 86,
    floodProtection: 76,
    corruptionResistance: 83,
    equity: 72
  }
];

const projectBudgetRecommendations = [
  {
    project: "Bulacan River Wall",
    oldDecision: "Continue funding",
    newDecision: "Freeze, inspect, then decide",
    reason: "High corruption risk, weak evidence maturity, high payment release, missing proof.",
    savings: 280,
    publicProtection: 62
  },
  {
    project: "Pampanga Drainage Grid",
    oldDecision: "Continue funding",
    newDecision: "Audit variation orders before payment",
    reason: "Variation-order spike, citizen complaints, incomplete after-construction evidence.",
    savings: 145,
    publicProtection: 68
  },
  {
    project: "Cagayan Floodway",
    oldDecision: "Underfunded relative to exposure",
    newDecision: "Increase risk-based funding under live audit",
    reason: "High basin flood risk and food-security exposure, moderate corruption signal.",
    savings: -180,
    publicProtection: 88
  },
  {
    project: "Metro Manila Pump Upgrade",
    oldDecision: "Continue funding",
    newDecision: "Fund operational testing and maintenance",
    reason: "Very high public exposure; value depends on pump reliability and stress testing.",
    savings: 60,
    publicProtection: 92
  },
  {
    project: "Bicol Retention Basin",
    oldDecision: "Low priority",
    newDecision: "Fund integrated retention and watershed protection",
    reason: "Strong climate-adaptation value and nature-based storage benefit.",
    savings: -95,
    publicProtection: 81
  },
  {
    project: "Iloilo Urban Drainage",
    oldDecision: "Continue funding",
    newDecision: "Shift to maintenance and flow verification",
    reason: "Drainage effectiveness depends on blockage control and flow testing.",
    savings: 120,
    publicProtection: 70
  }
];

const legalCaseTypes = [
  {
    type: "Administrative case",
    purpose: "Discipline officials or employees for procurement, inspection, payment, or supervision failures.",
    evidenceNeeded: [
      "Duty assignment",
      "Procurement or inspection role",
      "Audit finding",
      "Payment approval record",
      "Failure to act or false certification"
    ],
    pathway: "Agency discipline, Ombudsman referral, suspension, dismissal, disqualification",
    readiness: 76
  },
  {
    type: "Civil recovery case",
    purpose: "Recover public money through bond seizure, forfeiture, damages, or return of overpayment.",
    evidenceNeeded: [
      "Contract amount",
      "Payment vouchers",
      "Physical underdelivery evidence",
      "Overpricing analysis",
      "Asset or bond trace"
    ],
    pathway: "Demand letter, bond claim, civil forfeiture, property attachment, recovery order",
    readiness: 61
  },
  {
    type: "Criminal referral",
    purpose: "Refer serious cases involving fraud, falsification, plunder, graft, or conspiracy for prosecution.",
    evidenceNeeded: [
      "Intent or conspiracy evidence",
      "False documents",
      "Money trail",
      "Witness testimony",
      "Beneficial ownership link",
      "Technical proof of ghost or substandard work"
    ],
    pathway: "Case build, preliminary investigation, prosecution, court proceedings",
    readiness: 48
  },
  {
    type: "Contractor blacklisting",
    purpose: "Prevent repeat offenders from receiving new contracts while investigations proceed.",
    evidenceNeeded: [
      "Repeated red flags",
      "Substandard delivery",
      "False completion",
      "Unresolved audit findings",
      "Ownership disclosure failure"
    ],
    pathway: "Show-cause order, suspension, blacklist recommendation, public procurement exclusion",
    readiness: 69
  }
];

const evidenceChain = [
  {
    id: "EVD-001",
    item: "Geotagged before photo",
    project: "Bulacan River Wall",
    source: "Field engineer",
    timestamp: "2026-06-03 09:20",
    gps: "14.7942, 120.8799",
    status: "Verified",
    hash: "sha256:8bd4...21af",
    courtReady: 82
  },
  {
    id: "EVD-002",
    item: "Missing during-photo declaration",
    project: "Bulacan River Wall",
    source: "Project ledger",
    timestamp: "2026-06-03 09:45",
    gps: "14.7942, 120.8799",
    status: "Gap identified",
    hash: "sha256:3a90...bb72",
    courtReady: 54
  },
  {
    id: "EVD-003",
    item: "Payment voucher",
    project: "Bulacan River Wall",
    source: "Payment records",
    timestamp: "2026-06-03 10:15",
    gps: "N/A",
    status: "Verified",
    hash: "sha256:a1c9...90ef",
    courtReady: 88
  },
  {
    id: "EVD-004",
    item: "Drone inspection request",
    project: "Pampanga Drainage Grid",
    source: "War Room",
    timestamp: "2026-06-03 10:30",
    gps: "15.0794, 120.6200",
    status: "Pending",
    hash: "sha256:7de1...c41a",
    courtReady: 41
  },
  {
    id: "EVD-005",
    item: "Citizen flood-impact report",
    project: "Iloilo Urban Drainage",
    source: "Public portal",
    timestamp: "2026-06-03 11:05",
    gps: "10.7202, 122.5621",
    status: "Needs verification",
    hash: "sha256:5df0...11bc",
    courtReady: 38
  },
  {
    id: "EVD-006",
    item: "Beneficial ownership gap",
    project: "NorthDelta portfolio",
    source: "Ownership engine",
    timestamp: "2026-06-03 11:30",
    gps: "N/A",
    status: "Flagged",
    hash: "sha256:9cab...0db8",
    courtReady: 57
  }
];

const dueProcessSafeguards = [
  "Presumption of innocence remains explicit in every case record.",
  "Separate allegation, evidence, finding, and recommendation fields.",
  "Require independent technical validation before public accusation.",
  "Give contractors and officials a documented response pathway.",
  "Preserve chain of custody for every uploaded item.",
  "Protect whistleblowers while screening false or malicious reports.",
  "Publish public summaries without exposing protected witnesses or sensitive evidence.",
  "Escalate only evidence-supported cases to prosecution."
];

const legalCasePipeline = [
  { stage: "Triage", count: 64, description: "Initial risk score, complaint clustering, evidence gap review." },
  { stage: "Evidence Build", count: 38, description: "Collect physical, financial, technical, and ownership evidence." },
  { stage: "Technical Opinion", count: 21, description: "Independent engineering, hydrology, and materials review." },
  { stage: "Legal Review", count: 15, description: "Administrative, civil, criminal, or blacklisting pathway selected." },
  { stage: "Recovery Action", count: 9, description: "Freeze, bond seizure, civil recovery, tax, or AML referral." },
  { stage: "Public Finding", count: 6, description: "Publish non-sensitive accountability summary and outcome." }
];

const ownershipEntities = [
  {
    contractor: "NorthDelta Builders",
    beneficialOwner: "Undisclosed beneficial owner",
    declaredDirectors: 2,
    relatedCompanies: 6,
    sharedAddress: true,
    politicalExposure: "High",
    newCompanyRisk: "Medium",
    disclosureScore: 28,
    risk: 92,
    flags: [
      "Repeated winner in same district cluster",
      "Weak beneficial ownership disclosure",
      "Shared address with other infrastructure firms",
      "Large contract exposure relative to public profile"
    ]
  },
  {
    contractor: "Prime Dike Corp",
    beneficialOwner: "Partially disclosed",
    declaredDirectors: 3,
    relatedCompanies: 4,
    sharedAddress: true,
    politicalExposure: "Medium",
    newCompanyRisk: "Low",
    disclosureScore: 44,
    risk: 78,
    flags: [
      "High variation-order frequency",
      "Repeated joint ventures",
      "Incomplete subcontractor disclosure"
    ]
  },
  {
    contractor: "UrbanFlow Systems",
    beneficialOwner: "Fully disclosed",
    declaredDirectors: 5,
    relatedCompanies: 1,
    sharedAddress: false,
    politicalExposure: "Low",
    newCompanyRisk: "Low",
    disclosureScore: 90,
    risk: 44,
    flags: [
      "High-value contract but acceptable ownership disclosure",
      "Requires operational performance monitoring"
    ]
  },
  {
    contractor: "CoastalShield Inc",
    beneficialOwner: "Partially disclosed",
    declaredDirectors: 2,
    relatedCompanies: 3,
    sharedAddress: false,
    politicalExposure: "Medium",
    newCompanyRisk: "Medium",
    disclosureScore: 51,
    risk: 64,
    flags: [
      "Medium ownership disclosure risk",
      "Coastal modelling evidence incomplete",
      "Subcontractor chain needs review"
    ]
  },
  {
    contractor: "Visayas BuildPro",
    beneficialOwner: "Partially disclosed",
    declaredDirectors: 4,
    relatedCompanies: 5,
    sharedAddress: true,
    politicalExposure: "Medium",
    newCompanyRisk: "Medium",
    disclosureScore: 58,
    risk: 69,
    flags: [
      "Weak evidence maturity across drainage works",
      "Shared address signal",
      "Payment-release risk before final flow validation"
    ]
  }
];

const procurementAnomalies = [
  {
    anomaly: "Repeated winners",
    explanation: "Same contractor repeatedly receives awards in one district or region.",
    severity: 91,
    affected: "NorthDelta Builders",
    action: "Suspend from new bids pending ownership and delivery review"
  },
  {
    anomaly: "Identical or clustered contract amounts",
    explanation: "Multiple projects show suspiciously similar budgets despite different locations or work types.",
    severity: 82,
    affected: "Drainage and dike packages",
    action: "Run cost-per-metre and BOQ comparison"
  },
  {
    anomaly: "Split contracts below review threshold",
    explanation: "Large works may be broken into smaller packages to avoid stricter review.",
    severity: 79,
    affected: "District Cluster A",
    action: "Aggregate related awards by location, contractor, and date"
  },
  {
    anomaly: "Variation-order spike",
    explanation: "Frequent changes after award may indicate underpriced bids or inflated final costs.",
    severity: 76,
    affected: "Prime Dike Corp",
    action: "Review all variation orders before further payment"
  },
  {
    anomaly: "New company, large contract",
    explanation: "New or low-capacity firms receive large infrastructure contracts.",
    severity: 84,
    affected: "Undisclosed ownership cluster",
    action: "Require capacity, ownership, and financing validation"
  },
  {
    anomaly: "Payment before completion evidence",
    explanation: "Funds are released before physical progress is independently validated.",
    severity: 89,
    affected: "Bulacan River Wall",
    action: "Freeze payment and inspect"
  }
];

const procurementScoreTrend = [
  { month: "Jan", anomaly: 74, ownership: 49, delivery: 58 },
  { month: "Feb", anomaly: 78, ownership: 46, delivery: 55 },
  { month: "Mar", anomaly: 81, ownership: 43, delivery: 53 },
  { month: "Apr", anomaly: 86, ownership: 39, delivery: 51 },
  { month: "May", anomaly: 89, ownership: 34, delivery: 47 },
  { month: "Jun", anomaly: 92, ownership: 31, delivery: 44 }
];

const ownershipNetworkEdges = [
  ["Undisclosed beneficial owner", "NorthDelta Builders", "controls", 92],
  ["NorthDelta Builders", "Bulacan River Wall", "contract", 92],
  ["NorthDelta Builders", "District Cluster A", "repeat winner", 88],
  ["Shared Address 01", "NorthDelta Builders", "shared address", 80],
  ["Shared Address 01", "Visayas BuildPro", "shared address", 69],
  ["Partially disclosed owner", "Prime Dike Corp", "controls", 78],
  ["Prime Dike Corp", "Pampanga Drainage Grid", "contract", 78],
  ["Prime Dike Corp", "Variation Order Spike", "variation anomaly", 81],
  ["CoastalShield Inc", "Leyte Coastal Barrier", "contract", 64],
  ["Visayas BuildPro", "Iloilo Urban Drainage", "contract", 69]
];

const forensicEvidenceTypes = [
  {
    type: "Geotagged photos",
    purpose: "Prove the project exists at the declared coordinates.",
    requiredFor: "Payment release, citizen verification, field audit",
    weaknessDetected: "Missing before, during, or after proof",
    readiness: 64
  },
  {
    type: "Drone footage",
    purpose: "Verify actual structure length, width, placement, and progress.",
    requiredFor: "Engineering audit, ghost-project detection, progress validation",
    weaknessDetected: "No aerial confirmation despite large budget",
    readiness: 42
  },
  {
    type: "Satellite comparison",
    purpose: "Compare pre-project and post-project surface change.",
    requiredFor: "Ghost-project screening and regional validation",
    weaknessDetected: "No visible construction footprint",
    readiness: 58
  },
  {
    type: "Bill of quantities",
    purpose: "Compare paid quantities against actual built quantities.",
    requiredFor: "Overpricing, underdelivery, and materials review",
    weaknessDetected: "Quantity mismatch or suspicious identical costs",
    readiness: 71
  },
  {
    type: "Material test report",
    purpose: "Test concrete strength, steel length, sheet pile depth, and durability.",
    requiredFor: "Substandard construction prosecution",
    weaknessDetected: "Weak concrete, short steel, shallow sheet pile",
    readiness: 36
  },
  {
    type: "Payment vouchers",
    purpose: "Trace whether money was released before physical validation.",
    requiredFor: "Asset recovery and administrative liability",
    weaknessDetected: "Payment before completion or inspection",
    readiness: 79
  },
  {
    type: "COA findings",
    purpose: "Anchor case findings in formal audit evidence.",
    requiredFor: "Legal escalation and public accountability",
    weaknessDetected: "Repeated adverse findings or unresolved exceptions",
    readiness: 67
  },
  {
    type: "Citizen complaints",
    purpose: "Detect local evidence of ghost, damaged, wrong-location, or ineffective projects.",
    requiredFor: "Triage, field inspection, and public portal validation",
    weaknessDetected: "Persistent flooding despite completed project",
    readiness: 73
  }
];

const procurementNetwork = [
  { from: "NorthDelta Builders", to: "Bulacan River Wall", type: "contract", risk: 92 },
  { from: "NorthDelta Builders", to: "District Cluster A", type: "repeat winner", risk: 88 },
  { from: "Prime Dike Corp", to: "Pampanga Drainage Grid", type: "contract", risk: 78 },
  { from: "Prime Dike Corp", to: "Variation Order Spike", type: "cost anomaly", risk: 81 },
  { from: "Eight J's Construction Services", to: "Manila Pump Works", type: "joint venture", risk: 82 },
  { from: "CoastalShield Inc", to: "Leyte Coastal Barrier", type: "contract", risk: 64 },
  { from: "Visayas BuildPro", to: "Iloilo Urban Drainage", type: "contract", risk: 69 },
  { from: "Unknown beneficial owner", to: "Shell Entity Review", type: "ownership gap", risk: 86 },
  { from: "Completed Project", to: "New Budget Insertion", type: "duplicate funding", risk: 91 }
];

const ghostProjectSignals = [
  {
    signal: "No visible structure at GPS point",
    severity: 95,
    evidence: "Satellite, drone, citizen photo",
    action: "Immediate field inspection and payment freeze"
  },
  {
    signal: "No signage at declared project site",
    severity: 66,
    evidence: "Citizen photo, LGU validation",
    action: "Require location verification"
  },
  {
    signal: "Completion report without after photos",
    severity: 82,
    evidence: "Completion certificate, missing geotagged evidence",
    action: "Block final payment"
  },
  {
    signal: "Same cost across unrelated sites",
    severity: 76,
    evidence: "Contract amount clustering",
    action: "Procurement anomaly review"
  },
  {
    signal: "Payment exceeds physical progress",
    severity: 89,
    evidence: "Payment voucher, inspection report",
    action: "Recover overpayment and audit responsible officials"
  },
  {
    signal: "Project still floods after completion",
    severity: 72,
    evidence: "Citizen reports, rainfall-normalised flood data",
    action: "Post-storm impact audit"
  }
];

const legalReadiness = [
  { category: "Identity of responsible parties", score: 72 },
  { category: "Contract and payment trail", score: 84 },
  { category: "Physical evidence", score: 58 },
  { category: "Technical expert opinion", score: 46 },
  { category: "Beneficial ownership link", score: 39 },
  { category: "Witness and citizen evidence", score: 63 },
  { category: "Asset recovery pathway", score: 55 }
];

const constructionQualityChecks = [
  "Concrete compressive strength test",
  "Steel bar diameter and spacing check",
  "Sheet pile length and embedment depth",
  "Drainage gradient and flow-capacity test",
  "Revetment thickness and slope stability",
  "Scour and erosion protection",
  "Pump capacity and operational stress test",
  "Siltation and maintenance access",
  "As-built drawing versus actual structure",
  "Post-storm damage inspection"
];






const technicalBudgetOperatingModel = {
  title: "Ban Political Insertions Without Technical Justification",
  principle:
    "Flood-control budgets should be ranked by national flood-risk modelling, not treated as congressional projects.",
  purpose:
    "This module prevents flood-control funds from being directed by political influence alone. It forces every proposed project to pass a transparent technical justification test based on risk, exposure, vulnerability, climate adaptation, cost-benefit value, and maintenance feasibility.",
  policyRule:
    "A barangay with high flood mortality risk should outrank a politically connected district.",
  fundingCriteria: [
    "Flood hazard.",
    "Population exposed.",
    "Poverty vulnerability.",
    "Agricultural and food-security risk.",
    "Critical infrastructure risk.",
    "Cost-benefit analysis.",
    "Climate adaptation value.",
    "Maintenance feasibility."
  ],
  budgetDecisionRoutes: [
    {
      route: "Fund now",
      threshold: "High flood hazard, high exposure, strong technical design, high climate value, feasible maintenance.",
      action: "Approve funding with live audit and public dashboard.",
      colour: "success"
    },
    {
      route: "Redesign before funding",
      threshold: "Real flood risk exists but design, cost-benefit, or maintenance plan is weak.",
      action: "Return to technical board for redesign.",
      colour: "warning"
    },
    {
      route: "Reject insertion",
      threshold: "Low hazard, weak hydrology, politically concentrated district, or no technical justification.",
      action: "Remove from budget and publish reason.",
      colour: "danger"
    },
    {
      route: "Maintenance first",
      threshold: "Flooding is mainly caused by blocked drainage, siltation, pump failure, or poor upkeep.",
      action: "Shift from new construction to maintenance and lifecycle monitoring.",
      colour: "info"
    }
  ],
  technicalScoreFormula: [
    "Flood hazard, 20%",
    "Population exposed, 18%",
    "Poverty vulnerability, 14%",
    "Agricultural and food-security risk, 12%",
    "Critical infrastructure risk, 12%",
    "Cost-benefit value, 10%",
    "Climate adaptation value, 9%",
    "Maintenance feasibility, 5%"
  ],
  insertionDetectors: [
    "Project lacks hydrological justification.",
    "Project appears in politically connected district despite lower flood-risk score.",
    "New budget requested for an already completed project.",
    "Project cost is high but exposed population is low.",
    "No maintenance plan despite repeated flooding.",
    "No LGU disaster-risk clearance.",
    "Budget item has vague project description or missing coordinates.",
    "Project bypasses national flood-risk ranking."
  ],
  rerankFlow: [
    "Collect proposed budget items",
    "Attach flood hazard model",
    "Estimate population exposed",
    "Score poverty vulnerability",
    "Score food-security and agricultural risk",
    "Check critical infrastructure exposure",
    "Calculate cost-benefit value",
    "Score climate adaptation value",
    "Check maintenance feasibility",
    "Detect political insertion signals",
    "Rerank or reject projects"
  ]
};

const technicalBudgetVisualProjects = [
  {
    area: "Barangay A, high flood mortality zone",
    floodHazard: 94,
    exposed: 88,
    poverty: 76,
    foodSecurity: 82,
    criticalInfra: 79,
    costBenefit: 74,
    climate: 86,
    maintenance: 68,
    insertionRisk: 18,
    decision: "Fund now",
    colour: "success",
    reason: "High hazard, high exposed population, strong climate value"
  },
  {
    area: "Politically connected District B",
    floodHazard: 42,
    exposed: 37,
    poverty: 44,
    foodSecurity: 31,
    criticalInfra: 38,
    costBenefit: 29,
    climate: 36,
    maintenance: 41,
    insertionRisk: 91,
    decision: "Reject insertion",
    colour: "danger",
    reason: "High political insertion risk with weak technical justification"
  },
  {
    area: "Agricultural floodplain C",
    floodHazard: 82,
    exposed: 63,
    poverty: 71,
    foodSecurity: 92,
    criticalInfra: 58,
    costBenefit: 70,
    climate: 84,
    maintenance: 55,
    insertionRisk: 32,
    decision: "Fund with redesign",
    colour: "warning",
    reason: "High food-security risk, but maintenance and design need strengthening"
  },
  {
    area: "Urban drainage basin D",
    floodHazard: 77,
    exposed: 90,
    poverty: 59,
    foodSecurity: 42,
    criticalInfra: 88,
    costBenefit: 76,
    climate: 72,
    maintenance: 33,
    insertionRisk: 45,
    decision: "Maintenance first",
    colour: "info",
    reason: "Flood risk is high, but blockage and maintenance failure dominate"
  }
];

const technicalBudgetCriteriaRadar = [
  { criterion: "Flood hazard", value: 92, political: 41 },
  { criterion: "Population exposed", value: 86, political: 38 },
  { criterion: "Poverty", value: 74, political: 44 },
  { criterion: "Food security", value: 81, political: 31 },
  { criterion: "Critical infra", value: 79, political: 37 },
  { criterion: "Cost-benefit", value: 76, political: 29 },
  { criterion: "Climate value", value: 84, political: 35 },
  { criterion: "Maintenance", value: 66, political: 40 }
];

const geotaggedProofOperatingModel = {
  title: "Geotagged Proof Before Payment",
  principle:
    "No contractor should be paid based only on paperwork.",
  purpose:
    "Every payment milestone must be tied to independently verifiable physical evidence so that ghost projects, unfinished works, wrong-location works, and substandard construction are detected before public money is released.",
  requiredProof: [
    "Geotagged before, during, and after photos.",
    "Drone footage.",
    "Satellite verification.",
    "Independent engineer sign-off.",
    "LGU and community validation.",
    "Random COA field inspection.",
    "Material testing, for example concrete strength, steel length, and sheet pile depth."
  ],
  paymentMilestones: [
    {
      milestone: "Baseline registration",
      payment: "0-10%",
      proof: "Project ID, GPS coordinates, engineering design, flood-risk justification, LGU clearance, and before photos.",
      status: "Required before mobilisation",
      colour: "cyan"
    },
    {
      milestone: "Mobilisation and site preparation",
      payment: "10-20%",
      proof: "Geotagged site photos, equipment presence, signage, and community validation.",
      status: "Evidence-gated",
      colour: "blue"
    },
    {
      milestone: "Foundation or excavation",
      payment: "20-40%",
      proof: "Drone footage, engineer sign-off, excavation measurements, and BOQ comparison.",
      status: "Inspection required",
      colour: "violet"
    },
    {
      milestone: "Structural works",
      payment: "40-70%",
      proof: "Material test reports, concrete strength, steel length, sheet pile depth, and as-built measurements.",
      status: "High-risk quality gate",
      colour: "orange"
    },
    {
      milestone: "Completion",
      payment: "70-90%",
      proof: "After photos, satellite verification, LGU/community validation, and random COA field inspection.",
      status: "Public verification required",
      colour: "green"
    },
    {
      milestone: "Retention or final release",
      payment: "90-100%",
      proof: "Post-storm performance evidence, maintenance handover, defect correction, and public dashboard update.",
      status: "Final release only after validation",
      colour: "rose"
    }
  ],
  materialRisk:
    "The material-testing gate is essential because reported problems included substandard construction, including allegations that installed flood-control materials were shorter than required.",
  materialTests: [
    {
      test: "Concrete strength",
      method: "Compressive strength test",
      failureSignal: "Weak concrete, premature cracking, low durability",
      action: "Withhold payment and require remedial works"
    },
    {
      test: "Steel length",
      method: "Measurement against design and BOQ",
      failureSignal: "Installed steel shorter than required",
      action: "Open substandard construction review"
    },
    {
      test: "Sheet pile depth",
      method: "Depth and embedment verification",
      failureSignal: "Shallow sheet pile or weak floodwall support",
      action: "Require independent engineering audit"
    },
    {
      test: "Drainage capacity",
      method: "Flow-capacity and gradient test",
      failureSignal: "Drainage exists but water still backs up",
      action: "Block completion payment until corrected"
    },
    {
      test: "As-built dimensions",
      method: "Drone, tape, laser, or survey measurement",
      failureSignal: "Actual length, width, or thickness below paid quantity",
      action: "Recover overpayment and correct BOQ"
    }
  ],
  evidenceFlow: [
    "Capture geotagged proof",
    "Hash and timestamp evidence",
    "Match GPS to project ledger",
    "Verify with drone or satellite",
    "Check BOQ versus actual work",
    "Run material tests",
    "Require engineer and LGU validation",
    "Random COA field inspection",
    "Release, hold, or freeze payment"
  ]
};

const geotaggedProofVisualProjects = [
  {
    project: "Bulacan River Wall",
    milestone: "Structural works",
    photo: 42,
    drone: 25,
    satellite: 48,
    engineer: 51,
    material: 28,
    payment: 72,
    decision: "Freeze payment",
    colour: "rose",
    alert: "High payment release with weak material and drone evidence"
  },
  {
    project: "Pampanga Drainage Grid",
    milestone: "Completion",
    photo: 55,
    drone: 41,
    satellite: 58,
    engineer: 63,
    material: 44,
    payment: 64,
    decision: "Evidence required",
    colour: "orange",
    alert: "Flow-capacity and after-construction proof incomplete"
  },
  {
    project: "Metro Manila Pump Upgrade",
    milestone: "Operational acceptance",
    photo: 82,
    drone: 72,
    satellite: 70,
    engineer: 84,
    material: 76,
    payment: 58,
    decision: "Continue under operational test",
    colour: "cyan",
    alert: "Pump stress test and backup power verification pending"
  },
  {
    project: "Cagayan Floodway",
    milestone: "Earthworks",
    photo: 76,
    drone: 70,
    satellite: 74,
    engineer: 68,
    material: 61,
    payment: 41,
    decision: "Live audit",
    colour: "green",
    alert: "Hydrology update and post-storm validation still needed"
  }
];

const digitalLedgerOperatingModel = {
  title: "National Digital Flood-Control Ledger",
  principle:
    "Every flood-control peso should be traceable through a public, searchable, tamper-evident ledger.",
  purpose:
    "The ledger makes ghost projects, duplicate projects, hidden payments, missing evidence, and suspicious contractor patterns much harder to hide by connecting project, procurement, engineering, payment, audit, geospatial, and citizen evidence in one public system.",
  ledgerFields: [
    "Project ID",
    "Exact GPS coordinates",
    "Flood-risk model",
    "Engineering design",
    "Bill of quantities",
    "Winning bidder",
    "Beneficial owner",
    "Contract value",
    "Variation orders",
    "Inspection photos",
    "Satellite images",
    "Payment releases",
    "COA findings",
    "Citizen complaints"
  ],
  ledgerLayers: [
    {
      layer: "Project identity",
      description: "Project ID, title, location, region, province, district, status, and implementation dates.",
      colour: "cyan"
    },
    {
      layer: "Geospatial proof",
      description: "GPS coordinates, Google Maps link, satellite evidence, drone footage, and geotagged photos.",
      colour: "green"
    },
    {
      layer: "Engineering evidence",
      description: "Design files, hydrology notes, BOQ, as-built drawings, materials tests, and inspection reports.",
      colour: "blue"
    },
    {
      layer: "Procurement transparency",
      description: "Bidders, winning bidder, contract amount, beneficial owner, subcontractors, and variation orders.",
      colour: "orange"
    },
    {
      layer: "Payment traceability",
      description: "Payment releases, vouchers, milestone approvals, payment holds, frozen payments, and recovery actions.",
      colour: "rose"
    },
    {
      layer: "Audit and citizen oversight",
      description: "COA findings, citizen complaints, public reports, complaint resolution, and public dashboard status.",
      colour: "violet"
    }
  ],
  traceFlow: [
    "Budget allocation",
    "Project registration",
    "Contract award",
    "Evidence upload",
    "Inspection validation",
    "Payment release or freeze",
    "COA finding",
    "Citizen verification",
    "Public status update"
  ],
  ghostProjectDetectors: [
    "No project visible at declared coordinates.",
    "No geotagged before, during, or after photos.",
    "Payment released without physical inspection.",
    "Identical project descriptions or costs across unrelated sites.",
    "Completed project receives another budget line.",
    "Citizen reports say project is missing, damaged, unfinished, or in the wrong location."
  ],
  publicDemand:
    "A public reporting website receiving thousands of complaints shows that citizens want participatory monitoring, and the ledger should convert that public demand into structured, project-level accountability."
};

const ledgerVisualRecords = [
  {
    project: "Bulacan River Wall",
    projectId: "FCL-2025-0001",
    gps: "14.7942, 120.8799",
    contractValue: 1280,
    paid: 72,
    evidence: 34,
    audit: 41,
    complaints: 420,
    status: "Payment freeze recommended",
    colour: "rose"
  },
  {
    project: "Pampanga Drainage Grid",
    projectId: "FCL-2025-0002",
    gps: "15.0794, 120.6200",
    contractValue: 890,
    paid: 64,
    evidence: 47,
    audit: 52,
    complaints: 311,
    status: "Evidence required",
    colour: "orange"
  },
  {
    project: "Metro Manila Pump Upgrade",
    projectId: "FCL-2025-0003",
    gps: "14.5995, 120.9842",
    contractValue: 760,
    paid: 58,
    evidence: 81,
    audit: 74,
    complaints: 220,
    status: "Continue under live audit",
    colour: "cyan"
  },
  {
    project: "Cagayan Floodway",
    projectId: "FCL-2025-0004",
    gps: "17.6132, 121.7270",
    contractValue: 940,
    paid: 41,
    evidence: 70,
    audit: 68,
    complaints: 188,
    status: "Risk-based funding with monitoring",
    colour: "green"
  }
];

const riskFreezeOperatingModel = {
  title: "Risk-Based Project Freeze",
  purpose:
    "A total freeze may harm communities exposed to typhoons and flooding. The better reform is a risk-based freeze that pauses suspicious payments while protecting urgent, independently validated flood-control works.",
  principle:
    "Freeze suspicious projects, not all flood-control work.",
  redFlags: [
    "Same contractor repeatedly winning in one district.",
    "Identical project costs across different sites.",
    "Missing geotagged photos.",
    "No engineering design documents.",
    "No LGU clearance.",
    "No hydrological justification.",
    "Completed project still receiving new budget.",
    "Contractor linked to political donors or relatives."
  ],
  emergencyWorks: [
    "Emergency drainage",
    "Riverbank protection",
    "Pumping station repair or upgrade",
    "Urgent floodgate operation",
    "Critical road and hospital access protection"
  ],
  validationRequirements: [
    "Independent technical validation",
    "Geotagged site evidence",
    "Hydrological justification",
    "LGU disaster-risk clearance",
    "COA live-audit checkpoint",
    "Public-safety urgency note",
    "Time-limited exemption decision"
  ],
  decisionRoutes: [
    {
      route: "Freeze",
      colour: "danger",
      threshold: "High red-flag count, weak evidence, payment-before-proof risk",
      action: "Block payment, inspect site, preserve documents, and open forensic audit"
    },
    {
      route: "Live Audit",
      colour: "warning",
      threshold: "Moderate risk but public-safety importance remains high",
      action: "Allow controlled continuation with COA and independent engineer checkpoints"
    },
    {
      route: "Emergency Validated Continuation",
      colour: "success",
      threshold: "Urgent drainage, riverbank, or pump work with technical validation",
      action: "Continue only under documented, time-limited, publicly logged validation"
    },
    {
      route: "Evidence Required",
      colour: "info",
      threshold: "Missing photos, LGU clearance, design documents, or hydrology notes",
      action: "Hold payment until missing evidence is uploaded and verified"
    }
  ],
  animatedFlow: [
    "Screen all projects",
    "Detect red flags",
    "Check public-safety urgency",
    "Validate emergency works",
    "Freeze suspicious payments",
    "Continue verified urgent works",
    "Publish status and appeal path"
  ]
};

const freezeVisualProjects = [
  {
    project: "Bulacan River Wall",
    risk: 92,
    urgency: 88,
    evidence: 34,
    redFlags: 6,
    payment: 72,
    decision: "Freeze",
    reason: "High red-flag count, missing proof, high payment release",
    colour: "danger"
  },
  {
    project: "Pampanga Drainage Grid",
    risk: 78,
    urgency: 84,
    evidence: 47,
    redFlags: 5,
    payment: 64,
    decision: "Evidence Required",
    reason: "Citizen complaints and incomplete after-construction proof",
    colour: "info"
  },
  {
    project: "Metro Manila Pump Upgrade",
    risk: 44,
    urgency: 96,
    evidence: 81,
    redFlags: 1,
    payment: 58,
    decision: "Emergency Validated Continuation",
    reason: "Very high public-safety urgency with stronger evidence maturity",
    colour: "success"
  },
  {
    project: "Cagayan Floodway",
    risk: 51,
    urgency: 93,
    evidence: 70,
    redFlags: 2,
    payment: 41,
    decision: "Live Audit",
    reason: "High basin urgency, moderate corruption signal, monitor under live audit",
    colour: "warning"
  },
  {
    project: "Iloilo Urban Drainage",
    risk: 69,
    urgency: 82,
    evidence: 49,
    redFlags: 4,
    payment: 61,
    decision: "Evidence Required",
    reason: "Flow validation and drainage blockage evidence missing",
    colour: "info"
  }
];

const commissionOperatingModel = {
  title: "Independent Flood Control Integrity Commission",
  purpose:
    "A time-limited, independent body that is not another political hearing, but an evidence-driven, technical, legal, audit, and citizen-observer mechanism for national flood-control accountability.",
  authority: [
    "Subpoena-enabled investigation",
    "Project-level forensic audit",
    "Independent engineering review",
    "GIS and satellite verification",
    "COA audit integration",
    "Asset recovery referral",
    "Prosecution recommendation",
    "Public dashboard publication"
  ],
  expertComposition: [
    "Forensic accountants",
    "Hydrologists",
    "Civil engineers",
    "Procurement lawyers",
    "COA auditors",
    "GIS specialists",
    "Citizen observers",
    "Whistleblower protection officers"
  ],
  mandate: [
    "Audit all flood-control projects from 2016 to 2026.",
    "Identify ghost, duplicate, overpriced, unfinished, and substandard projects.",
    "Recover stolen funds.",
    "Recommend prosecution.",
    "Publish project-level findings online."
  ],
  publicDashboard: [
    "Project",
    "Location",
    "Contractor",
    "Budget",
    "Status",
    "Photos",
    "Audit score",
    "Responsible officials"
  ],
  caseFlow: [
    "Register project",
    "Collect documents",
    "Subpoena missing records",
    "Verify location",
    "Inspect physical works",
    "Score audit risk",
    "Trace payments",
    "Identify responsible actors",
    "Refer recovery or prosecution",
    "Publish public finding"
  ]
};

const reformBlueprint = [
  {
    id: 1,
    title: "Create a Truly Independent Flood Control Integrity Commission",
    principle:
      "This should not be another political hearing. It should be a time-limited, independent body with subpoena power and technical authority.",
    people: [
      "Independent chair",
      "Forensic accountants",
      "Hydrologists",
      "Civil engineers",
      "Procurement lawyers",
      "COA auditors",
      "GIS specialists",
      "Citizen observers"
    ],
    mandate: [
      "Audit all flood-control projects from 2016 to 2026.",
      "Identify ghost, duplicate, overpriced, unfinished, and substandard projects.",
      "Recover stolen funds.",
      "Recommend prosecution.",
      "Publish project-level findings online."
    ],
    dashboard:
      "Every project should display location, contractor, budget, status, photos, audit score, and responsible officials.",
    appFeature:
      "Integrity Commission cockpit with subpoena tracker, case map, audit queue, evidence vault, and public findings dashboard."
  },
  {
    id: 2,
    title: "Freeze Suspicious Projects, Not All Flood Control Work",
    principle:
      "A total freeze could harm flood-prone communities. The better solution is a risk-based freeze.",
    redFlags: [
      "Same contractor repeatedly winning in one district.",
      "Identical project costs across different sites.",
      "Missing geotagged photos.",
      "No engineering design documents.",
      "No LGU clearance.",
      "No hydrological justification.",
      "Completed project still receiving new budget.",
      "Contractor linked to political donors or relatives."
    ],
    mandate: [
      "Pause only suspicious payments.",
      "Continue emergency drainage, riverbank, and pumping works only after independent technical validation.",
      "Create a public freeze list and appeal pathway.",
      "Require evidence before payment is released."
    ],
    dashboard:
      "Risk-based freeze panel showing red flags, blocked payments, emergency exemptions, and validation status.",
    appFeature:
      "Payment freeze workflow connected to project risk score, evidence maturity, geotagged proof, and public-safety urgency."
  },
  {
    id: 3,
    title: "Build a National Digital Flood-Control Ledger",
    principle:
      "Every flood-control peso should be traceable through a public, tamper-evident, searchable ledger.",
    requiredFields: [
      "Project ID",
      "Exact GPS coordinates",
      "Flood-risk model",
      "Engineering design",
      "Bill of quantities",
      "Winning bidder",
      "Beneficial owner",
      "Contract value",
      "Variation orders",
      "Inspection photos",
      "Satellite images",
      "Payment releases",
      "COA findings",
      "Citizen complaints"
    ],
    mandate: [
      "Create one national searchable database.",
      "Attach evidence to every project.",
      "Make ghost projects much harder to hide.",
      "Connect citizen reports to project records."
    ],
    dashboard:
      "Searchable ledger with project, location, contractor, cost, coordinates, audit score, and evidence links.",
    appFeature:
      "Real Data Registry and Project Ledger modules with CSV ingestion, Google Maps links, contractor search, and audit scoring."
  },
  {
    id: 4,
    title: "Require Geotagged Proof Before Payment",
    principle:
      "No contractor should be paid based only on paperwork.",
    paymentRequirements: [
      "Geotagged before, during, and after photos.",
      "Drone footage.",
      "Satellite verification.",
      "Independent engineer sign-off.",
      "LGU and community validation.",
      "Random COA field inspection.",
      "Material testing, including concrete strength, steel length, and sheet pile depth."
    ],
    mandate: [
      "Tie every payment milestone to physical proof.",
      "Block payments when evidence is missing.",
      "Use materials testing to identify substandard construction.",
      "Publish validation status in the public ledger."
    ],
    dashboard:
      "Payment-gate panel showing released, pending, blocked, and validated milestones.",
    appFeature:
      "Geospatial evidence checklist, payment milestone validation, and field inspection workflow."
  },
  {
    id: 5,
    title: "Ban Political Insertions Without Technical Justification",
    principle:
      "Flood-control budgets should be ranked by national flood-risk modelling, not political influence.",
    fundingCriteria: [
      "Flood hazard.",
      "Population exposed.",
      "Poverty vulnerability.",
      "Agricultural and food-security risk.",
      "Critical infrastructure risk.",
      "Cost-benefit analysis.",
      "Climate adaptation value.",
      "Maintenance feasibility."
    ],
    mandate: [
      "Rank all proposed projects using a transparent scoring model.",
      "Require technical justification for every funded project.",
      "Prioritise barangays with high flood mortality and exposure.",
      "Reject politically inserted projects without hydrological basis."
    ],
    dashboard:
      "Technical budget prioritisation board showing risk, exposure, cost-benefit, and climate value.",
    appFeature:
      "Flood hazard model layer, urgency score, and funding-priority analytics."
  },
  {
    id: 6,
    title: "Create a Contractor Integrity Scoring System",
    principle:
      "Contractors should receive a public score based on delivery, quality, ownership, and legal risk.",
    scoringCriteria: [
      "Timely completion.",
      "Quality of work.",
      "Variation order frequency.",
      "Legal cases.",
      "Beneficial ownership transparency.",
      "Past COA findings.",
      "Blacklisting history.",
      "Safety and environmental compliance."
    ],
    mandate: [
      "Suspend repeat red-flag contractors from bidding.",
      "Publish integrity scores.",
      "Track contractor capacity against awarded workload.",
      "Trigger blacklisting review when risk thresholds are crossed."
    ],
    dashboard:
      "Contractor registry showing wins, budget concentration, integrity score, ownership score, quality score, and recommended action.",
    appFeature:
      "Contractor Integrity Registry and procurement anomaly analytics."
  },
  {
    id: 7,
    title: "Publish Beneficial Ownership of Contractors",
    principle:
      "The public should know who truly owns each construction firm.",
    hiddenRisks: [
      "Dummy corporations.",
      "Relatives of politicians.",
      "Layered subcontractors.",
      "Newly created firms.",
      "Recycled companies with different names."
    ],
    mandate: [
      "Require beneficial ownership disclosure before bidding.",
      "Map contractor relationships and subcontractors.",
      "Screen political exposure and conflicts of interest.",
      "Apply no disclosure, no public works contract."
    ],
    dashboard:
      "Ownership graph showing owners, related entities, subcontractors, conflict flags, and disclosure score.",
    appFeature:
      "Beneficial ownership transparency module connected to contractor registry and risk scoring."
  },
  {
    id: 8,
    title: "Make COA Audit Real-Time, Not Post-Mortem",
    principle:
      "The Commission on Audit should not discover problems only after funds are gone.",
    auditModel: [
      "Before project, technical and procurement risk scoring.",
      "During project, geotagged progress validation.",
      "Before payment, independent physical inspection.",
      "After completion, flood-performance testing during rainy season."
    ],
    mandate: [
      "Add pre-audit, live audit, payment audit, and post-audit checkpoints.",
      "Connect audit status to payment release.",
      "Publish audit maturity score.",
      "Use rainy-season performance as a final accountability test."
    ],
    dashboard:
      "Real-time audit board with pre-audit, live audit, payment gate, and post-storm validation.",
    appFeature:
      "COA audit trail layer, evidence maturity score, and post-storm performance review."
  },
  {
    id: 9,
    title: "Recover Stolen Funds Aggressively",
    principle:
      "Punishment is not enough. The country needs asset recovery.",
    recoveryTools: [
      "Bank account freezing.",
      "Civil forfeiture.",
      "Contractor bond seizure.",
      "Property attachment.",
      "Tax audits.",
      "Lifestyle checks.",
      "International asset tracing.",
      "Plea bargains only if money is returned and higher-level protectors are named."
    ],
    mandate: [
      "Trace payment flows.",
      "Freeze recoverable assets.",
      "Attach contractor bonds.",
      "Publish recovery progress.",
      "Extend lifestyle checks legally to officials, contractors, procurement officers, and relatives where justified."
    ],
    dashboard:
      "Asset recovery tracker showing suspended payments, contractor bonds, forfeiture cases, tax and AML actions, and returned funds.",
    appFeature:
      "Asset Recovery Engine and recovery analytics in the Decision War Room."
  },
  {
    id: 10,
    title: "Protect Whistleblowers and Engineers",
    principle:
      "Honest engineers, COA staff, LGU officers, and citizens may know where ghost projects are, but they need protection.",
    protections: [
      "Anonymous reporting.",
      "Witness protection.",
      "Financial rewards for verified recovery.",
      "Legal protection from retaliation.",
      "Independent complaint review.",
      "Public tracking of complaint outcomes."
    ],
    mandate: [
      "Create secure reporting channels.",
      "Generate anonymous case tokens.",
      "Protect engineers from retaliation.",
      "Route credible reports to independent investigators.",
      "Publish complaint resolution status."
    ],
    dashboard:
      "Protected disclosure portal with anonymous intake, evidence upload, witness pathway, and complaint tracker.",
    appFeature:
      "Whistleblower intake simulator and citizen evidence workflow."
  },
  {
    id: 11,
    title: "Separate Engineering Decisions From Political Control",
    principle:
      "District engineering offices are vulnerable when they sit too close to local political pressure.",
    boardComposition: [
      "DPWH engineers outside the district.",
      "PAGASA hydrologists.",
      "DENR watershed experts.",
      "UP engineering experts.",
      "LGU disaster-risk officers.",
      "Independent civil society observers."
    ],
    mandate: [
      "Review high-value projects nationally.",
      "Challenge weak designs.",
      "Validate hydrological assumptions.",
      "Publish technical review memos.",
      "Separate technical approval from political allocation."
    ],
    dashboard:
      "Independent engineering review board showing design review, hydrology check, technical approval, and dissent notes.",
    appFeature:
      "Independent Engineering Board module and engineering review workflow."
  },
  {
    id: 12,
    title: "Shift From Concrete-Only Flood Control to Integrated Flood Management",
    principle:
      "Flood control should reduce risk, not simply generate contracts.",
    integratedMeasures: [
      "Watershed restoration.",
      "River easement enforcement.",
      "Drainage maintenance.",
      "Solid waste control.",
      "Floodplain zoning.",
      "Mangrove and wetland restoration.",
      "Rainwater retention basins.",
      "Pumping stations where appropriate.",
      "Early-warning systems.",
      "Climate-resilient urban planning."
    ],
    mandate: [
      "Compare concrete works with nature-based and planning solutions.",
      "Fund maintenance and prevention, not only construction.",
      "Integrate watershed, drainage, solid waste, and land-use policy.",
      "Measure flood-risk reduction across the whole system."
    ],
    dashboard:
      "Integrated flood management map showing grey infrastructure, green infrastructure, easements, drainage, and early warning.",
    appFeature:
      "Integrated Flood Management module and climate-risk analytics."
  },
  {
    id: 13,
    title: "Create a Citizen Science Flood-Control Audit",
    principle:
      "Ordinary citizens can help verify projects using mobile phones.",
    citizenReports: [
      "Project does not exist.",
      "Project unfinished.",
      "Flooding still severe.",
      "Construction already damaged.",
      "No visible signage.",
      "Wrong location.",
      "Poor materials.",
      "Blocked drainage."
    ],
    mandate: [
      "Allow citizens to submit GPS-stamped observations.",
      "Map complaints to project records.",
      "Cluster repeated reports.",
      "Assign inspection teams.",
      "Publish complaint outcomes."
    ],
    dashboard:
      "Citizen audit app showing report type, photo, GPS, project match, triage status, and resolution.",
    appFeature:
      "Citizen Science Audit App and Public Transparency Portal."
  },
  {
    id: 14,
    title: "Reform Procurement With Open Contracting Data",
    principle:
      "All bidding documents should be machine-readable and downloadable.",
    publicData: [
      "Bidders.",
      "Bid prices.",
      "Winning justification.",
      "Disqualified bidders.",
      "Contractor ownership.",
      "Project changes.",
      "Payment history.",
      "Inspection reports."
    ],
    mandate: [
      "Publish procurement records in machine-readable form.",
      "Allow journalists, universities, civic groups, and AI tools to analyse bidding patterns.",
      "Track disqualified bidders and winning justifications.",
      "Connect open contracting data to contractor integrity scores."
    ],
    dashboard:
      "Open contracting data portal with bid table, award table, BOQ file, and variation order register.",
    appFeature:
      "Open-data exports, registry importer, contractor analytics, and procurement anomaly detection."
  },
  {
    id: 15,
    title: "Use AI to Detect Corruption Patterns",
    principle:
      "AI should not replace investigators, but it can help them find suspicious patterns faster.",
    aiFlags: [
      "Repeated winners.",
      "Inflated costs.",
      "Identical budget amounts.",
      "Projects clustered around political bailiwicks.",
      "Contractors winning beyond capacity.",
      "Split contracts below review thresholds.",
      "Sudden cost variations.",
      "Ghost locations.",
      "Budget insertions for completed projects.",
      "Payment before completion."
    ],
    mandate: [
      "Build a national Flood Integrity Analytics Platform.",
      "Use explainable anomaly detection.",
      "Flag cases for human review.",
      "Update models using audit outcomes.",
      "Publish non-sensitive risk logic."
    ],
    dashboard:
      "AI corruption pattern dashboard showing anomaly score, cluster alert, network flag, and investigation queue.",
    appFeature:
      "AI red-flag engine, red-flag severity analytics, and investigation pipeline."
  },
  {
    id: 16,
    title: "Make Flood-Control Impact Measurable",
    principle:
      "A project should be judged by whether it reduced flooding, not merely whether a wall or canal exists.",
    impactMetrics: [
      "Reduction in flood depth.",
      "Reduction in flood duration.",
      "Number of households protected.",
      "Roads kept passable.",
      "Evacuation need reduced.",
      "Agricultural losses reduced.",
      "Maintenance cost.",
      "Performance during actual storms."
    ],
    mandate: [
      "Set baseline flood metrics before construction.",
      "Measure performance after completion.",
      "Use rainy-season evidence.",
      "Block repeat funding for projects with no measurable impact.",
      "Publish before-after performance results."
    ],
    dashboard:
      "Flood impact measurement board showing depth reduction, duration reduction, households protected, and storm performance.",
    appFeature:
      "Flood Impact Measurement module, public trust score, and community flood-impact reporting."
  },
  {
    id: 17,
    title: "Prosecute Upward, Not Only Small Officials",
    principle:
      "A large scandal cannot be solved by punishing only engineers, clerks, or small contractors.",
    prosecutionLogic: [
      "Follow the money upward.",
      "Protect due process.",
      "Do not allow public office to shield investigation.",
      "Map political, corporate, and financing networks.",
      "Build prosecution-ready evidence bundles."
    ],
    mandate: [
      "Investigate higher-level protectors where evidence supports it.",
      "Use financial tracing and beneficial ownership data.",
      "Protect witnesses.",
      "Separate evidence from political noise.",
      "Publish case status without compromising due process."
    ],
    dashboard:
      "Prosecution pathway showing money trail, case hierarchy, evidence bundle, witness protection, and recovery link.",
    appFeature:
      "Prosecute Upward module and legal build stage in the Decision War Room."
  },
  {
    id: 18,
    title: "Implement a Practical 100-Day Action Plan",
    principle:
      "The first 100 days should move the country from outrage to operational control.",
    timeline: [
      "Days 1 to 15, publish all flood-control projects from 2016 to 2026 in one searchable database.",
      "Days 16 to 30, rank all projects by corruption risk and flood-risk importance.",
      "Days 31 to 45, inspect the top 500 highest-risk projects using engineers, drones, satellite images, and COA teams.",
      "Days 46 to 60, freeze payments to suspicious contractors and file initial recovery cases.",
      "Days 61 to 75, publish contractor ownership, blacklist repeat offenders, and protect whistleblowers.",
      "Days 76 to 100, redesign the 2027 flood-control budget using risk modelling, open contracting, and independent technical review."
    ],
    mandate: [
      "Publish data.",
      "Rank risk.",
      "Inspect priority cases.",
      "Freeze suspicious payments.",
      "Recover funds.",
      "Redesign the budget system."
    ],
    dashboard:
      "100-day execution dashboard with milestone tracker, audit progress, recovery progress, and reform package export.",
    appFeature:
      "100-Day Plan, War Room, Registry, Public Portal, and Briefing Generator."
  }
];

const bottomLinePrinciples = [
  "Treat flood control as a life-saving climate adaptation system, not a political pork-barrel pipeline.",
  "Make public project transparency the default.",
  "Require independent engineering audit before money is released.",
  "Make COA monitoring real-time.",
  "Require beneficial ownership disclosure.",
  "Blacklist contractors with repeated red flags.",
  "Recover stolen funds aggressively.",
  "Protect whistleblowers and honest engineers.",
  "Use AI-assisted anomaly detection for faster human investigation.",
  "Budget flood control according to flood risk, public exposure, and measurable impact.",
  "Ask not only who stole the money, but how to build a system where stolen flood-control money becomes almost impossible to hide."
];

const realisticMapProjects = [
  {
    project: "Bulacan River Wall",
    lat: 14.7942,
    lng: 120.8799,
    googleMaps: "https://www.google.com/maps?q=14.7942,120.8799",
    island: "Luzon",
    basin: "Pampanga River Basin",
    coords: [38, 28],
    risk: 92,
    urgency: 88,
    type: "River wall",
    link: "#ledger",
    exposure: 184000,
    floodDepth: "1.8-2.6 m",
    floodDuration: "18-36 hours",
    paymentReleased: 72,
    evidenceScore: 34,
    auditStatus: "High-priority forensic audit",
    inspectionStatus: "Drone and materials test required",
    ownershipStatus: "Beneficial ownership review required",
    hazardNotes: [
      "Located in a high-exposure floodplain connected to the Pampanga River system.",
      "High public urgency because residential and agricultural areas remain exposed.",
      "Weak evidence maturity and high payment release create payment-before-proof risk."
    ],
    evidence: [
      { label: "GPS coordinate", status: "available" },
      { label: "Before photos", status: "available" },
      { label: "During photos", status: "missing" },
      { label: "After photos", status: "missing" },
      { label: "Drone footage", status: "missing" },
      { label: "Concrete test", status: "missing" },
      { label: "COA audit note", status: "flagged" }
    ],
    paymentMilestones: [
      { label: "Mobilisation", value: 15, status: "released" },
      { label: "Foundation", value: 25, status: "released" },
      { label: "Wall structure", value: 32, status: "released" },
      { label: "Final validation", value: 28, status: "blocked" }
    ],
    recommendedActions: [
      "Freeze final payment release.",
      "Conduct drone orthomosaic verification.",
      "Perform concrete and rebar sampling.",
      "Review contractor ownership and related-party exposure.",
      "Publish public ledger correction within 15 days."
    ]
  },
  {
    project: "Pampanga Drainage Grid",
    lat: 15.0794,
    lng: 120.6200,
    googleMaps: "https://www.google.com/maps?q=15.0794,120.6200",
    island: "Luzon",
    basin: "Pampanga Delta",
    coords: [35, 35],
    risk: 78,
    urgency: 84,
    type: "Urban drainage",
    link: "#ledger",
    exposure: 126000,
    floodDepth: "0.9-1.7 m",
    floodDuration: "10-24 hours",
    paymentReleased: 64,
    evidenceScore: 47,
    auditStatus: "Procurement anomaly review",
    inspectionStatus: "Field inspection scheduled",
    ownershipStatus: "Disclosure incomplete",
    hazardNotes: [
      "Urban drainage works should show measurable improvement during heavy rainfall.",
      "Variation-order frequency suggests possible cost inflation.",
      "Citizen complaint clustering indicates persistent local flooding."
    ],
    evidence: [
      { label: "GPS coordinate", status: "available" },
      { label: "Before photos", status: "available" },
      { label: "During photos", status: "available" },
      { label: "After photos", status: "missing" },
      { label: "Drainage flow test", status: "missing" },
      { label: "COA audit note", status: "flagged" }
    ],
    paymentMilestones: [
      { label: "Mobilisation", value: 15, status: "released" },
      { label: "Excavation", value: 22, status: "released" },
      { label: "Drainage installation", value: 27, status: "released" },
      { label: "Flow validation", value: 36, status: "pending" }
    ],
    recommendedActions: [
      "Require after-construction geotagged evidence.",
      "Conduct flow-capacity inspection.",
      "Review all variation orders.",
      "Validate citizen complaint locations.",
      "Release future payments only after flow test."
    ]
  },
  {
    project: "Cagayan Floodway",
    lat: 17.6132,
    lng: 121.7270,
    googleMaps: "https://www.google.com/maps?q=17.6132,121.7270",
    island: "Luzon",
    basin: "Cagayan River Basin",
    coords: [47, 15],
    risk: 51,
    urgency: 93,
    type: "Floodway",
    link: "#ledger",
    exposure: 212000,
    floodDepth: "2.0-3.4 m",
    floodDuration: "24-72 hours",
    paymentReleased: 41,
    evidenceScore: 70,
    auditStatus: "Continue with live audit",
    inspectionStatus: "Hydrology model update needed",
    ownershipStatus: "Ownership disclosure acceptable",
    hazardNotes: [
      "High public-safety urgency because the basin is exposed to large river flooding.",
      "Moderate corruption signal, but low completion requires timeline monitoring.",
      "Hydrological design should be reviewed under updated rainfall extremes."
    ],
    evidence: [
      { label: "GPS coordinate", status: "available" },
      { label: "Hydrology model", status: "available" },
      { label: "Before photos", status: "available" },
      { label: "During photos", status: "available" },
      { label: "Drone footage", status: "available" },
      { label: "Post-storm impact", status: "missing" }
    ],
    paymentMilestones: [
      { label: "Design validation", value: 10, status: "released" },
      { label: "Earthworks", value: 31, status: "released" },
      { label: "Channel works", value: 34, status: "pending" },
      { label: "Post-storm validation", value: 25, status: "blocked" }
    ],
    recommendedActions: [
      "Update rainfall and river-flow assumptions.",
      "Keep emergency works moving under live audit.",
      "Block post-storm validation payment until rainy-season evidence is available.",
      "Publish hydrological rationale.",
      "Monitor exposed households during typhoon events."
    ]
  },
  {
    project: "Metro Manila Pump Upgrade",
    lat: 14.5995,
    lng: 120.9842,
    googleMaps: "https://www.google.com/maps?q=14.5995,120.9842",
    island: "Luzon",
    basin: "Pasig-Marikina-Laguna Basin",
    coords: [39, 42],
    risk: 44,
    urgency: 96,
    type: "Pumping station",
    link: "#ledger",
    exposure: 435000,
    floodDepth: "0.6-1.5 m",
    floodDuration: "6-18 hours",
    paymentReleased: 58,
    evidenceScore: 81,
    auditStatus: "Priority public-safety monitoring",
    inspectionStatus: "Operational test required",
    ownershipStatus: "Disclosure complete",
    hazardNotes: [
      "Very high public urgency because of dense urban exposure.",
      "Lower corruption signal but high operational dependency.",
      "Pump performance must be tested during intense rainfall and high-tide conditions."
    ],
    evidence: [
      { label: "GPS coordinate", status: "available" },
      { label: "Equipment delivery", status: "available" },
      { label: "Installation photos", status: "available" },
      { label: "Operational test", status: "pending" },
      { label: "Maintenance contract", status: "available" },
      { label: "Post-storm impact", status: "missing" }
    ],
    paymentMilestones: [
      { label: "Procurement", value: 20, status: "released" },
      { label: "Delivery", value: 25, status: "released" },
      { label: "Installation", value: 13, status: "released" },
      { label: "Operational acceptance", value: 42, status: "pending" }
    ],
    recommendedActions: [
      "Run supervised pump stress test.",
      "Publish maintenance and spare-parts plan.",
      "Connect pump performance to rainfall and water-level sensors.",
      "Prioritise because public-safety urgency is high.",
      "Use live audit rather than full project freeze."
    ]
  },
  {
    project: "Bicol Retention Basin",
    lat: 13.1391,
    lng: 123.7438,
    googleMaps: "https://www.google.com/maps?q=13.1391,123.7438",
    island: "Luzon",
    basin: "Bicol River Basin",
    coords: [50, 55],
    risk: 33,
    urgency: 76,
    type: "Retention basin",
    link: "#ledger",
    exposure: 83000,
    floodDepth: "0.8-1.9 m",
    floodDuration: "12-30 hours",
    paymentReleased: 29,
    evidenceScore: 75,
    auditStatus: "Routine audit with impact monitoring",
    inspectionStatus: "Land-use and storage-volume review",
    ownershipStatus: "Disclosure complete",
    hazardNotes: [
      "Nature-based and storage solutions require land-use protection.",
      "Low corruption signal, but impact depends on basin capacity and maintenance.",
      "Evidence is acceptable, but flood-storage performance must be measured."
    ],
    evidence: [
      { label: "GPS coordinate", status: "available" },
      { label: "Land-use map", status: "available" },
      { label: "Excavation photos", status: "available" },
      { label: "Storage capacity test", status: "pending" },
      { label: "Maintenance plan", status: "available" }
    ],
    paymentMilestones: [
      { label: "Design", value: 12, status: "released" },
      { label: "Land preparation", value: 17, status: "released" },
      { label: "Basin excavation", value: 38, status: "pending" },
      { label: "Capacity validation", value: 33, status: "blocked" }
    ],
    recommendedActions: [
      "Validate storage volume.",
      "Protect basin from land conversion.",
      "Monitor siltation and maintenance schedule.",
      "Measure flood-depth change after heavy rainfall.",
      "Continue under routine transparency controls."
    ]
  },
  {
    project: "Iloilo Urban Drainage",
    lat: 10.7202,
    lng: 122.5621,
    googleMaps: "https://www.google.com/maps?q=10.7202,122.5621",
    island: "Visayas",
    basin: "Jaro-Iloilo floodplain",
    coords: [43, 70],
    risk: 69,
    urgency: 82,
    type: "Urban drainage",
    link: "#ledger",
    exposure: 97000,
    floodDepth: "0.7-1.4 m",
    floodDuration: "8-22 hours",
    paymentReleased: 61,
    evidenceScore: 49,
    auditStatus: "Inspection required before next payment",
    inspectionStatus: "Drainage blockage and flow test required",
    ownershipStatus: "Disclosure partial",
    hazardNotes: [
      "Urban drainage effectiveness can be undermined by blockage and weak maintenance.",
      "Evidence maturity is weak relative to payment release.",
      "Local reports should be compared with drainage outfall performance."
    ],
    evidence: [
      { label: "GPS coordinate", status: "available" },
      { label: "Before photos", status: "available" },
      { label: "During photos", status: "missing" },
      { label: "After photos", status: "pending" },
      { label: "Flow test", status: "missing" },
      { label: "Citizen complaints", status: "flagged" }
    ],
    paymentMilestones: [
      { label: "Mobilisation", value: 12, status: "released" },
      { label: "Excavation", value: 22, status: "released" },
      { label: "Drainage works", value: 27, status: "released" },
      { label: "Final flow validation", value: 39, status: "blocked" }
    ],
    recommendedActions: [
      "Block final validation payment.",
      "Conduct drainage flow test.",
      "Inspect blocked outfalls and maintenance gaps.",
      "Cluster citizen flood reports.",
      "Publish before-after flood-duration data."
    ]
  },
  {
    project: "Leyte Coastal Barrier",
    lat: 11.2543,
    lng: 125.0039,
    googleMaps: "https://www.google.com/maps?q=11.2543,125.0039",
    island: "Visayas",
    basin: "Leyte coastal floodplain",
    coords: [58, 72],
    risk: 64,
    urgency: 90,
    type: "Coastal barrier",
    link: "#ledger",
    exposure: 74000,
    floodDepth: "storm-surge dependent",
    floodDuration: "6-24 hours",
    paymentReleased: 52,
    evidenceScore: 52,
    auditStatus: "Coastal modelling and ownership review",
    inspectionStatus: "Structural and coastal-hazard inspection needed",
    ownershipStatus: "Medium disclosure risk",
    hazardNotes: [
      "Coastal projects require storm-surge and sea-level-rise assumptions.",
      "Moderate risk and high urgency require independent technical review.",
      "Barrier design must not worsen flooding in adjacent communities."
    ],
    evidence: [
      { label: "GPS coordinate", status: "available" },
      { label: "Coastal model", status: "missing" },
      { label: "Before photos", status: "available" },
      { label: "During photos", status: "available" },
      { label: "After photos", status: "pending" },
      { label: "Environmental review", status: "pending" }
    ],
    paymentMilestones: [
      { label: "Design", value: 14, status: "released" },
      { label: "Materials", value: 20, status: "released" },
      { label: "Barrier works", value: 18, status: "released" },
      { label: "Coastal performance validation", value: 48, status: "pending" }
    ],
    recommendedActions: [
      "Require coastal hazard model.",
      "Review sea-level-rise assumptions.",
      "Inspect structural integrity.",
      "Check whether the barrier displaces flood risk.",
      "Publish environmental and community-risk assessment."
    ]
  },
  {
    project: "Davao Riverbank Works",
    lat: 7.1907,
    lng: 125.4553,
    googleMaps: "https://www.google.com/maps?q=7.1907,125.4553",
    island: "Mindanao",
    basin: "Davao River Basin",
    coords: [67, 86],
    risk: 36,
    urgency: 70,
    type: "Riverbank protection",
    link: "#ledger",
    exposure: 52000,
    floodDepth: "0.5-1.2 m",
    floodDuration: "6-16 hours",
    paymentReleased: 73,
    evidenceScore: 79,
    auditStatus: "Continue with maintenance audit",
    inspectionStatus: "Routine quality check",
    ownershipStatus: "Disclosure complete",
    hazardNotes: [
      "Lower corruption risk and good evidence maturity.",
      "Maintenance and erosion monitoring remain important.",
      "Project can proceed with public reporting and post-storm checks."
    ],
    evidence: [
      { label: "GPS coordinate", status: "available" },
      { label: "Before photos", status: "available" },
      { label: "During photos", status: "available" },
      { label: "After photos", status: "available" },
      { label: "Material test", status: "available" },
      { label: "Maintenance plan", status: "pending" }
    ],
    paymentMilestones: [
      { label: "Mobilisation", value: 15, status: "released" },
      { label: "Bank preparation", value: 24, status: "released" },
      { label: "Protection works", value: 34, status: "released" },
      { label: "Maintenance acceptance", value: 27, status: "pending" }
    ],
    recommendedActions: [
      "Continue project under standard audit.",
      "Require maintenance acceptance before final payment.",
      "Monitor erosion after heavy rainfall.",
      "Publish completion evidence.",
      "Use as a lower-risk comparison case."
    ]
  }
];





const hundredDayOperatingModel = {
  title: "Practical 100-Day Action Plan",
  principle:
    "The first 100 days should move the country from outrage to operational control.",
  purpose:
    "This module turns flood-control reform into a time-bound execution system. It assigns clear actions to each 15-day window, links every action to data, audit, engineering, legal, procurement, whistleblower, and budget workflows, and makes progress visible through a public Gantt-style command dashboard.",
  mission:
    "Publish the data, rank the risk, inspect the worst cases, freeze suspicious payments, recover public money, expose ownership, protect whistleblowers, blacklist repeat offenders, and redesign the next budget.",
  phases: [
    {
      phase: "Days 1-15",
      title: "Publish all projects",
      start: 1,
      end: 15,
      progress: 86,
      risk: 74,
      owner: "National executive, DPWH, COA, open-data team",
      action:
        "Publish all flood-control projects from 2016 to 2026 in one searchable public database.",
      deliverables: [
        "National project registry",
        "Project ID for every flood-control item",
        "GPS coordinates",
        "Contractor and contract amount",
        "Funding year and implementing office",
        "Initial public dashboard"
      ],
      blockers: [
        "Missing records",
        "Inconsistent project names",
        "Unclear coordinates",
        "Paper-only documents"
      ],
      workflow: "export",
      section: "#registry",
      colour: "cyan"
    },
    {
      phase: "Days 16-30",
      title: "Rank corruption and flood-risk importance",
      start: 16,
      end: 30,
      progress: 72,
      risk: 81,
      owner: "Data scientists, COA auditors, hydrologists, engineers",
      action:
        "Rank all projects by corruption risk and flood-risk importance.",
      deliverables: [
        "Corruption risk score",
        "Flood-risk urgency score",
        "Evidence maturity score",
        "Contractor integrity score",
        "Inspection priority list",
        "Public methodology note"
      ],
      blockers: [
        "Incomplete procurement fields",
        "Weak hazard data",
        "No beneficial ownership disclosure",
        "Unvalidated payment history"
      ],
      workflow: "brief",
      section: "#analytics",
      colour: "violet"
    },
    {
      phase: "Days 31-45",
      title: "Inspect top 500 highest-risk projects",
      start: 31,
      end: 45,
      progress: 58,
      risk: 88,
      owner: "Engineers, drone teams, satellite analysts, COA field teams, LGUs",
      action:
        "Inspect the top 500 highest-risk projects using engineers, drones, satellite images, and COA teams.",
      deliverables: [
        "Inspection mission orders",
        "Drone and satellite evidence",
        "Material testing queue",
        "Geotagged before-during-after proof",
        "BOQ versus actual-work comparison",
        "Inspection findings dashboard"
      ],
      blockers: [
        "Field access constraints",
        "Weather and typhoon disruption",
        "Poor location records",
        "Potential intimidation of inspectors"
      ],
      workflow: "inspect",
      section: "#forensics",
      colour: "orange"
    },
    {
      phase: "Days 46-60",
      title: "Freeze suspicious payments and file recovery cases",
      start: 46,
      end: 60,
      progress: 46,
      risk: 92,
      owner: "COA, DPWH leadership, Ombudsman pathway, recovery lawyers, AML and tax teams",
      action:
        "Freeze payments to suspicious contractors and file initial recovery cases.",
      deliverables: [
        "Payment freeze list",
        "Contractor bond review",
        "Initial civil recovery cases",
        "Asset trace requests",
        "Administrative referral files",
        "Public payment-control update"
      ],
      blockers: [
        "Legal resistance",
        "Incomplete evidence chain",
        "Asset movement before freeze",
        "Political pressure"
      ],
      workflow: "recover",
      section: "#warroom",
      colour: "rose"
    },
    {
      phase: "Days 61-75",
      title: "Publish ownership, blacklist repeat offenders, protect whistleblowers",
      start: 61,
      end: 75,
      progress: 39,
      risk: 86,
      owner: "Procurement agency, ownership analysts, witness protection team, civil society observers",
      action:
        "Publish contractor ownership, blacklist repeat offenders, and protect whistleblowers.",
      deliverables: [
        "Beneficial ownership registry",
        "Blacklisting review queue",
        "Suspension recommendations",
        "Anonymous reporting protection",
        "Complaint outcome tracker",
        "Retaliation-response pathway"
      ],
      blockers: [
        "Hidden beneficial ownership",
        "Layered subcontractors",
        "Threats against engineers or citizens",
        "Weak blacklisting procedure"
      ],
      workflow: "whistleblower",
      section: "#ownership",
      colour: "amber"
    },
    {
      phase: "Days 76-100",
      title: "Redesign the 2027 budget",
      start: 76,
      end: 100,
      progress: 31,
      risk: 79,
      owner: "Budget agency, technical board, hydrologists, COA, open-contracting team",
      action:
        "Redesign the 2027 flood-control budget using risk modelling, open contracting, and independent technical review.",
      deliverables: [
        "Risk-based 2027 allocation model",
        "Rejected political insertions list",
        "Maintenance-first funding line",
        "Open contracting data standard",
        "Independent technical review rule",
        "Final 100-day reform package"
      ],
      blockers: [
        "Political insertion pressure",
        "Weak technical justification",
        "Budget-cycle deadlines",
        "No maintenance-cost data"
      ],
      workflow: "brief",
      section: "#budgetsim",
      colour: "green"
    }
  ],
  commandMetrics: [
    { metric: "Data publication", current: 86, target: 100 },
    { metric: "Risk ranking", current: 72, target: 100 },
    { metric: "Top-500 inspection", current: 58, target: 100 },
    { metric: "Payment freezes", current: 46, target: 100 },
    { metric: "Ownership disclosure", current: 39, target: 100 },
    { metric: "2027 budget redesign", current: 31, target: 100 }
  ],
  riskControls: [
    {
      control: "Public transparency lock",
      purpose: "Prevent records from disappearing once the registry is published.",
      trigger: "Missing, altered, duplicated, or vague project records.",
      action: "Archive documents and publish version history."
    },
    {
      control: "Evidence-gated payment",
      purpose: "Stop payment based only on paperwork.",
      trigger: "Payment progress exceeds physical evidence maturity.",
      action: "Freeze milestone payment until inspection is complete."
    },
    {
      control: "Independent engineering challenge",
      purpose: "Separate technical judgement from local political pressure.",
      trigger: "High-value project, weak hydrology, or public complaint cluster.",
      action: "Send to national technical board."
    },
    {
      control: "Contractor suspension gate",
      purpose: "Stop repeat red-flag contractors from winning more contracts.",
      trigger: "Low integrity score, unresolved COA findings, or blacklisting history.",
      action: "Suspend from bidding pending due-process review."
    },
    {
      control: "Asset recovery escalation",
      purpose: "Recover money, not only punish individuals.",
      trigger: "Ghost, overpriced, unfinished, defective, or overpaid project.",
      action: "Freeze assets, seize bonds, file civil recovery action."
    },
    {
      control: "Whistleblower protection trigger",
      purpose: "Protect engineers, COA staff, LGU officers, and citizens.",
      trigger: "Threat, retaliation risk, or sensitive insider evidence.",
      action: "Route to protected disclosure pathway."
    }
  ]
};

const hundredDayGanttRows = [
  {
    lane: "Public registry",
    task: "Publish all 2016-2026 projects",
    start: 1,
    duration: 15,
    owner: "Open-data command team",
    progress: 86,
    risk: 74,
    colour: "cyan"
  },
  {
    lane: "Data cleaning",
    task: "Standardise names, GPS, contractors, budgets",
    start: 1,
    duration: 22,
    owner: "DPWH + COA data team",
    progress: 71,
    risk: 68,
    colour: "blue"
  },
  {
    lane: "Risk scoring",
    task: "Rank corruption risk and flood urgency",
    start: 16,
    duration: 15,
    owner: "Auditors + data scientists",
    progress: 72,
    risk: 81,
    colour: "violet"
  },
  {
    lane: "Contractor scoring",
    task: "Compute integrity and ownership-risk scores",
    start: 16,
    duration: 30,
    owner: "Procurement + ownership analysts",
    progress: 55,
    risk: 84,
    colour: "amber"
  },
  {
    lane: "Field inspection",
    task: "Inspect top 500 high-risk projects",
    start: 31,
    duration: 15,
    owner: "Engineers + drone teams + COA",
    progress: 58,
    risk: 88,
    colour: "orange"
  },
  {
    lane: "Forensic evidence",
    task: "Material tests, satellite checks, BOQ comparison",
    start: 31,
    duration: 30,
    owner: "Engineering board + forensic lab",
    progress: 49,
    risk: 86,
    colour: "rose"
  },
  {
    lane: "Payment control",
    task: "Freeze suspicious payments",
    start: 46,
    duration: 15,
    owner: "COA + DPWH leadership",
    progress: 46,
    risk: 92,
    colour: "red"
  },
  {
    lane: "Asset recovery",
    task: "File recovery cases and trace assets",
    start: 46,
    duration: 30,
    owner: "Recovery lawyers + AML + tax",
    progress: 38,
    risk: 83,
    colour: "pink"
  },
  {
    lane: "Ownership",
    task: "Publish beneficial ownership and blacklist queue",
    start: 61,
    duration: 15,
    owner: "Procurement authority",
    progress: 39,
    risk: 86,
    colour: "yellow"
  },
  {
    lane: "Whistleblowers",
    task: "Protect reporters and track complaint outcomes",
    start: 61,
    duration: 40,
    owner: "Witness protection + triage team",
    progress: 43,
    risk: 77,
    colour: "lime"
  },
  {
    lane: "Budget redesign",
    task: "Build 2027 risk-based allocation model",
    start: 76,
    duration: 25,
    owner: "Budget + technical board",
    progress: 31,
    risk: 79,
    colour: "green"
  },
  {
    lane: "Reform package",
    task: "Publish final 100-day reform package",
    start: 90,
    duration: 11,
    owner: "National executive",
    progress: 22,
    risk: 71,
    colour: "emerald"
  }
];

const hundredDayMilestones = [
  { day: 15, label: "Database live", status: "Data public", risk: 74 },
  { day: 30, label: "Risk ranking complete", status: "Top cases identified", risk: 81 },
  { day: 45, label: "Top 500 inspected", status: "Evidence collected", risk: 88 },
  { day: 60, label: "Payments frozen", status: "Recovery cases filed", risk: 92 },
  { day: 75, label: "Ownership published", status: "Blacklist queue active", risk: 86 },
  { day: 100, label: "2027 budget redesigned", status: "Reform package issued", risk: 79 }
];

const hundredDayWorkstreams = [
  {
    workstream: "Transparency",
    value: 88,
    description: "Registry, project IDs, searchable database, public dashboards, open exports."
  },
  {
    workstream: "Audit and evidence",
    value: 74,
    description: "COA checkpoints, geotagged proof, drone inspection, satellite verification, materials tests."
  },
  {
    workstream: "Procurement integrity",
    value: 62,
    description: "Contractor scoring, ownership disclosure, open contracting, variation-order review."
  },
  {
    workstream: "Legal and recovery",
    value: 48,
    description: "Payment freeze, bond seizure, civil recovery, lifestyle checks, tax and AML pathways."
  },
  {
    workstream: "Citizen protection",
    value: 57,
    description: "Whistleblower protection, complaint tracking, public evidence, anti-retaliation."
  },
  {
    workstream: "Budget reform",
    value: 44,
    description: "Risk modelling, technical review, maintenance-first funding, 2027 budget redesign."
  }
];


const COLORS = ["#22d3ee", "#fbbf24", "#fb7185", "#a78bfa"];

function scoreProject(p) {
  return Math.round(
    p.risk * 0.34 +
      (100 - p.maturity) * 0.18 +
      (100 - p.impact) * 0.16 +
      (100 - p.completion) * 0.12 +
      p.urgency * 0.2
  );
}

function decisionLabel(score) {
  if (score >= 78) return "Freeze payments and inspect";
  if (score >= 62) return "Independent engineering audit";
  if (score >= 48) return "Continue with live audit";
  return "Proceed, monitor impact";
}

function statusClass(status) {
  if (status.includes("High")) return "danger";
  if (status.includes("Inspect")) return "warning";
  if (status.includes("Priority")) return "info";
  return "success";
}

function downloadTextFile(filename, content) {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function scrollToSection(id) {
  const el = document.querySelector(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function googleDirectionsUrl(lat, lng) {
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
}

function googleStreetViewUrl(lat, lng) {
  return `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${lat},${lng}`;
}

function googleSearchUrl(query, lat, lng) {
  return `https://www.google.com/maps/search/${encodeURIComponent(query)}/@${lat},${lng},12z`;
}

function googleEmbedUrl(lat, lng) {
  return `https://maps.google.com/maps?q=${lat},${lng}&z=12&output=embed`;
}


const contractorIntegrityOperatingModel = {
  title: "Contractor Integrity Scoring System",
  principle:
    "Every contractor should receive a public integrity score before, during, and after receiving flood-control contracts.",
  purpose:
    "This module turns contractor history into a transparent public scoring system. It helps identify repeat red flags, poor-quality delivery, excessive variation orders, weak ownership disclosure, adverse COA findings, legal exposure, safety failures, environmental violations, and blacklisting risk before more public money is awarded.",
  scoringCriteria: [
    "Timely completion.",
    "Quality of work.",
    "Variation order frequency.",
    "Legal cases.",
    "Beneficial ownership transparency.",
    "Past COA findings.",
    "Blacklisting history.",
    "Safety and environmental compliance."
  ],
  enforcementRules: [
    "Contractors with repeated red flags should be suspended from bidding.",
    "Contractors with unresolved COA findings should enter enhanced review.",
    "Contractors with weak beneficial ownership disclosure should be blocked from new awards until disclosure is complete.",
    "Contractors with high variation-order frequency should undergo cost and BOQ audit.",
    "Contractors with substandard construction findings should face blacklisting review.",
    "Temporary bidding suspensions should become a permanent contractor integrity system."
  ],
  scoreBands: [
    {
      band: "80-100",
      label: "Eligible with normal controls",
      action: "Allow bidding with standard audit and project-level monitoring.",
      colour: "success"
    },
    {
      band: "60-79",
      label: "Eligible with enhanced monitoring",
      action: "Allow bidding only with stronger inspection, payment gates, and public reporting.",
      colour: "info"
    },
    {
      band: "40-59",
      label: "Restricted pending review",
      action: "Require ownership disclosure, quality audit, and capacity review before new awards.",
      colour: "warning"
    },
    {
      band: "0-39",
      label: "Suspend from bidding",
      action: "Suspend pending forensic procurement review, COA validation, and blacklisting assessment.",
      colour: "danger"
    }
  ],
  scoringFlow: [
    "Collect contractor award history",
    "Check timely completion",
    "Score quality and material-test record",
    "Analyse variation-order frequency",
    "Screen legal cases and COA findings",
    "Verify beneficial ownership disclosure",
    "Check blacklisting and safety history",
    "Calculate public integrity score",
    "Suspend, restrict, monitor, or approve"
  ],
  publicDashboard:
    "The public dashboard should show contractor name, total awards, total budget, completion record, quality score, variation-order trend, legal flags, beneficial ownership disclosure, COA findings, blacklisting status, safety record, environmental compliance, and recommended bidding action.",
  sourceNote:
    "Reported suspension or blacklisting promises should become a permanent integrity-scoring and procurement-control system."
};

const contractorIntegrityScorecards = [
  {
    contractor: "NorthDelta Builders",
    timely: 31,
    quality: 38,
    variation: 41,
    legal: 34,
    ownership: 30,
    coa: 28,
    blacklist: 35,
    safety: 42,
    score: 22,
    decision: "Suspend from bidding",
    colour: "danger",
    reason: "Repeated wins, weak ownership disclosure, low delivery quality, and high audit concern."
  },
  {
    contractor: "Prime Dike Corp",
    timely: 48,
    quality: 49,
    variation: 32,
    legal: 44,
    ownership: 44,
    coa: 40,
    blacklist: 52,
    safety: 57,
    score: 35,
    decision: "Forensic procurement audit",
    colour: "danger",
    reason: "High variation-order pattern and incomplete subcontractor disclosure."
  },
  {
    contractor: "CoastalShield Inc",
    timely: 58,
    quality: 57,
    variation: 56,
    legal: 62,
    ownership: 51,
    coa: 55,
    blacklist: 61,
    safety: 59,
    score: 48,
    decision: "Restricted pending review",
    colour: "warning",
    reason: "Medium ownership disclosure risk and incomplete coastal modelling evidence."
  },
  {
    contractor: "RiverSafe JV",
    timely: 74,
    quality: 71,
    variation: 82,
    legal: 76,
    ownership: 72,
    coa: 69,
    blacklist: 78,
    safety: 73,
    score: 68,
    decision: "Enhanced monitoring",
    colour: "info",
    reason: "Generally acceptable record, but should continue under live audit."
  },
  {
    contractor: "UrbanFlow Systems",
    timely: 84,
    quality: 84,
    variation: 89,
    legal: 88,
    ownership: 90,
    coa: 82,
    blacklist: 91,
    safety: 86,
    score: 82,
    decision: "Eligible with normal controls",
    colour: "success",
    reason: "Strong disclosure, stronger quality record, and lower variation-order risk."
  }
];


const beneficialOwnershipOperatingModel = {
  title: "Beneficial Ownership Transparency System",
  principle:
    "No beneficial ownership disclosure, no public works contract.",
  purpose:
    "This module makes the real owners of construction firms visible before public money is awarded. It helps expose dummy corporations, relatives of politicians, layered subcontractors, newly created firms, recycled companies, shared addresses, and hidden control networks that can conceal corruption.",
  publicRule:
    "The public should know who truly owns each construction firm.",
  hiddenRiskTypes: [
    "Dummy corporations.",
    "Relatives of politicians.",
    "Layered subcontractors.",
    "Newly created firms.",
    "Recycled companies with different names."
  ],
  requiredDisclosures: [
    "Ultimate beneficial owner name and declaration.",
    "Directors, officers, incorporators, and authorised representatives.",
    "Parent companies, affiliates, joint ventures, and subcontractors.",
    "Shared addresses, shared directors, phone numbers, and email domains.",
    "Politically exposed person and conflict-of-interest declaration.",
    "Recent company formation, name change, merger, or ownership transfer.",
    "Previous blacklisting, adverse COA findings, or unresolved legal cases.",
    "Public certification that disclosure is complete before bidding."
  ],
  decisionRoutes: [
    {
      route: "Eligible to bid",
      threshold: "Complete ownership disclosure, low conflict signal, clean subcontractor chain.",
      action: "Allow bidding with normal audit controls.",
      colour: "success"
    },
    {
      route: "Enhanced disclosure required",
      threshold: "Partial disclosure, related companies, or moderate subcontractor opacity.",
      action: "Require full ownership documents before award or payment.",
      colour: "info"
    },
    {
      route: "Conflict review",
      threshold: "Political exposure, shared address cluster, or unusually concentrated awards.",
      action: "Route to independent procurement and ethics review.",
      colour: "warning"
    },
    {
      route: "Block contract",
      threshold: "No beneficial ownership disclosure, dummy-company signal, recycled firm, or unresolved conflict.",
      action: "Block bidding or award until disclosure is verified and conflicts are cleared.",
      colour: "danger"
    }
  ],
  investigationFlow: [
    "Collect ownership declaration",
    "Match directors and incorporators",
    "Map parent firms and subcontractors",
    "Check newly created or renamed companies",
    "Detect shared addresses and related entities",
    "Screen political exposure and relatives",
    "Connect COA, legal, and blacklisting history",
    "Publish disclosure score",
    "Approve, review, restrict, or block bidding"
  ],
  dashboardOutput:
    "A public ownership dashboard should show contractor, declared owner, ultimate beneficial owner, disclosure score, related firms, subcontractors, shared-address signals, political-exposure flags, conflict status, and bidding eligibility."
};

const beneficialOwnershipRiskCards = [
  {
    label: "Dummy corporations",
    risk: 92,
    description: "A company may appear independent while being controlled by hidden actors.",
    signal: "Thin operating history, nominee directors, weak capital, repeated awards.",
    action: "Require ultimate beneficial owner declaration and capacity proof.",
    colour: "danger"
  },
  {
    label: "Relatives of politicians",
    risk: 88,
    description: "Contracts may be routed through family-linked or politically connected firms.",
    signal: "Shared surnames, adviser links, campaign-linked entities, local concentration.",
    action: "Open conflict-of-interest and politically exposed person review.",
    colour: "danger"
  },
  {
    label: "Layered subcontractors",
    risk: 81,
    description: "A clean prime contractor may hide risky delivery through opaque subcontractors.",
    signal: "Unpublished subcontractor chain, repeated subcontracting, related-party works.",
    action: "Publish subcontractor chain before payment release.",
    colour: "warning"
  },
  {
    label: "Newly created firms",
    risk: 77,
    description: "New companies may receive large awards without proven delivery capacity.",
    signal: "Recent incorporation, low asset base, sudden large public works award.",
    action: "Require capacity, equipment, staffing, and financing validation.",
    colour: "warning"
  },
  {
    label: "Recycled companies",
    risk: 84,
    description: "A blacklisted or tainted firm may return using a new name or related shell.",
    signal: "Same address, same directors, similar owners, renamed entity, same equipment.",
    action: "Run entity-resolution and blacklist-continuity screening.",
    colour: "danger"
  }
];

const beneficialOwnershipNetworkNodes = [
  { id: "owner-hidden", label: "Undisclosed Owner", type: "Hidden owner", risk: 94, x: 50, y: 12 },
  { id: "relative", label: "Political Relative", type: "PEP signal", risk: 88, x: 22, y: 28 },
  { id: "shell-a", label: "Shell Firm A", type: "Dummy corporation", risk: 91, x: 38, y: 42 },
  { id: "northdelta", label: "NorthDelta Builders", type: "Contractor", risk: 92, x: 59, y: 43 },
  { id: "sub-a", label: "Layered Subcontractor", type: "Subcontractor", risk: 81, x: 78, y: 28 },
  { id: "shared-address", label: "Shared Address 01", type: "Address cluster", risk: 80, x: 28, y: 66 },
  { id: "recycled", label: "Recycled Company", type: "Renamed firm", risk: 84, x: 58, y: 72 },
  { id: "project", label: "Flood-Control Award", type: "Public works contract", risk: 89, x: 78, y: 62 }
];

const beneficialOwnershipNetworkEdges = [
  ["owner-hidden", "shell-a", "hidden control", 94],
  ["relative", "shell-a", "possible political link", 88],
  ["shell-a", "northdelta", "beneficial control", 91],
  ["northdelta", "sub-a", "subcontracts", 81],
  ["northdelta", "project", "wins contract", 89],
  ["shared-address", "shell-a", "same address", 80],
  ["shared-address", "recycled", "same address", 78],
  ["recycled", "project", "re-entry risk", 84],
  ["sub-a", "project", "delivery layer", 76]
];

const beneficialOwnershipScorecards = [
  {
    contractor: "NorthDelta Builders",
    declaredOwner: "Incomplete",
    ultimateOwner: "Undisclosed",
    disclosure: 28,
    related: 6,
    subcontractors: 4,
    pep: "High",
    recycled: "Medium",
    decision: "Block contract pending disclosure",
    colour: "danger"
  },
  {
    contractor: "Prime Dike Corp",
    declaredOwner: "Partial",
    ultimateOwner: "Partially disclosed",
    disclosure: 44,
    related: 4,
    subcontractors: 3,
    pep: "Medium",
    recycled: "Low",
    decision: "Conflict review",
    colour: "warning"
  },
  {
    contractor: "Visayas BuildPro",
    declaredOwner: "Partial",
    ultimateOwner: "Partially disclosed",
    disclosure: 58,
    related: 5,
    subcontractors: 2,
    pep: "Medium",
    recycled: "Medium",
    decision: "Enhanced disclosure required",
    colour: "info"
  },
  {
    contractor: "CoastalShield Inc",
    declaredOwner: "Partial",
    ultimateOwner: "Partially disclosed",
    disclosure: 51,
    related: 3,
    subcontractors: 4,
    pep: "Medium",
    recycled: "Medium",
    decision: "Enhanced disclosure required",
    colour: "info"
  },
  {
    contractor: "UrbanFlow Systems",
    declaredOwner: "Complete",
    ultimateOwner: "Fully disclosed",
    disclosure: 90,
    related: 1,
    subcontractors: 1,
    pep: "Low",
    recycled: "Low",
    decision: "Eligible to bid",
    colour: "success"
  }
];











const prosecuteUpwardOperatingModel = {
  title: "Prosecute Upward, Not Only Small Officials",
  principle:
    "A scandal of this scale cannot be solved by punishing only engineers, clerks, inspectors, or small contractors. Investigators must follow the money upward.",
  purpose:
    "This module converts project-level evidence into an upward prosecution map. It links payments, approving officials, procurement officers, contractors, beneficial owners, political protectors, shell entities, assets, witnesses, and legal pathways. It protects due process while ensuring that investigations do not stop at the lowest-ranking people in the chain.",
  warning:
    "Do not stop at the signature line. Follow the money, the approvals, the ownership, the assets, and the protection network.",
  prosecutionLogic: [
    "Follow payment flows upward from contractor accounts to beneficial owners and possible protectors.",
    "Map who proposed, approved, procured, inspected, certified, paid, and benefited.",
    "Separate negligence, administrative liability, civil recovery, and criminal conspiracy.",
    "Protect witnesses and engineers who can explain how pressure was applied.",
    "Connect beneficial ownership, lifestyle checks, tax records, AML alerts, and property assets.",
    "Use small officials as evidence sources where lawful, not merely as scapegoats.",
    "Escalate only when evidence supports escalation.",
    "Publish non-sensitive case status while preserving due process."
  ],
  escalationLayers: [
    {
      layer: "Field and technical layer",
      actors: "Engineers, inspectors, site validators, materials testers",
      evidence: "Completion certificates, geotagged proof, material tests, as-built measurements",
      risk: 58,
      colour: "info"
    },
    {
      layer: "Procurement and payment layer",
      actors: "BAC members, procurement officers, accountants, approving officials",
      evidence: "Bidding records, BOQ, payment vouchers, variation orders, approval chronology",
      risk: 74,
      colour: "warning"
    },
    {
      layer: "Contractor and ownership layer",
      actors: "Winning bidders, subcontractors, beneficial owners, related firms",
      evidence: "Ownership disclosure, bank flows, shared addresses, related-party contracts",
      risk: 86,
      colour: "danger"
    },
    {
      layer: "Political and protection layer",
      actors: "Higher-level sponsors, protectors, pressure networks, financing intermediaries",
      evidence: "Money trail, communications, witness statements, unusual assets, pattern evidence",
      risk: 91,
      colour: "danger"
    },
    {
      layer: "Recovery and deterrence layer",
      actors: "AML investigators, tax authorities, courts, forfeiture teams, ombudsman prosecutors",
      evidence: "Assets, bonds, accounts, property titles, tax anomalies, forfeiture pleadings",
      risk: 82,
      colour: "success"
    }
  ],
  casePathways: [
    {
      route: "Administrative accountability",
      threshold: "Duty failure, false certification, procurement breach, or supervision failure.",
      action: "File disciplinary case, suspension, dismissal, or disqualification where evidence supports it.",
      colour: "info"
    },
    {
      route: "Civil recovery",
      threshold: "Overpayment, underdelivery, ghost work, defective work, or recoverable bond.",
      action: "Freeze payments, seize bonds, attach assets, recover overpayment, and seek damages.",
      colour: "success"
    },
    {
      route: "Criminal referral",
      threshold: "Evidence of fraud, falsification, conspiracy, kickback, plunder, graft, or money laundering.",
      action: "Build prosecution-ready case with chain of custody, technical opinion, and money trail.",
      colour: "danger"
    },
    {
      route: "Upward network investigation",
      threshold: "Pattern suggests higher-level protection, political insertion, repeated winners, or hidden beneficial ownership.",
      action: "Expand investigation to owners, financiers, protectors, relatives, assets, and related companies.",
      colour: "warning"
    }
  ],
  evidenceFlow: [
    "Start from flagged project",
    "Preserve payment and procurement records",
    "Identify signatories and approval chronology",
    "Verify physical underdelivery or ghost work",
    "Map contractor and beneficial ownership",
    "Trace payment flows and asset movement",
    "Interview protected witnesses and engineers",
    "Separate administrative, civil, and criminal theories",
    "Escalate upward where evidence supports it",
    "Publish non-sensitive accountability update"
  ],
  dueProcessRule:
    "The system must never claim guilt without lawful findings. It should separate allegation, evidence, uncertainty, legal theory, recommended pathway, and final adjudicated outcome."
};

const upwardCaseSignals = [
  {
    signal: "Payment approved despite missing physical proof",
    layer: "Procurement and payment layer",
    severity: 89,
    evidence: "Payment voucher, weak geotagged proof, missing inspection record",
    action: "Identify approving chain and preserve payment documents"
  },
  {
    signal: "Repeated winner with weak beneficial ownership disclosure",
    layer: "Contractor and ownership layer",
    severity: 92,
    evidence: "Award history, ownership gaps, related companies, shared addresses",
    action: "Map beneficial owners and related-party relationships"
  },
  {
    signal: "Variation orders repeatedly inflate final cost",
    layer: "Procurement and payment layer",
    severity: 78,
    evidence: "BOQ, variation orders, cost-per-unit comparison",
    action: "Audit variation chronology and approving officials"
  },
  {
    signal: "Small official signed documents under possible pressure",
    layer: "Field and technical layer",
    severity: 66,
    evidence: "Certification record, witness statement, communication logs",
    action: "Protect witness and identify pressure source"
  },
  {
    signal: "Assets inconsistent with declared income",
    layer: "Recovery and deterrence layer",
    severity: 84,
    evidence: "Lifestyle checks, property records, tax anomalies, AML alerts",
    action: "Refer to asset recovery, tax, and AML teams"
  },
  {
    signal: "Project inserted despite weak technical justification",
    layer: "Political and protection layer",
    severity: 88,
    evidence: "Budget insertion pattern, low hazard score, political concentration",
    action: "Trace budget sponsorship and approval pathway"
  }
];

const upwardMoneyTrailNodes = [
  { id: "project", label: "Flagged Project", type: "Project", risk: 86, x: 50, y: 18 },
  { id: "voucher", label: "Payment Voucher", type: "Payment", risk: 89, x: 72, y: 32 },
  { id: "engineer", label: "Certifying Engineer", type: "Field", risk: 58, x: 30, y: 35 },
  { id: "procurement", label: "Procurement Chain", type: "Approval", risk: 74, x: 50, y: 48 },
  { id: "contractor", label: "Winning Contractor", type: "Contractor", risk: 86, x: 25, y: 64 },
  { id: "owner", label: "Beneficial Owner", type: "Ownership", risk: 92, x: 50, y: 75 },
  { id: "protector", label: "Protection Network", type: "Upward", risk: 91, x: 74, y: 64 },
  { id: "assets", label: "Assets and Accounts", type: "Recovery", risk: 82, x: 50, y: 91 }
];

const upwardMoneyTrailEdges = [
  ["project", "voucher", "payment request", 89],
  ["project", "engineer", "completion certification", 58],
  ["engineer", "procurement", "technical sign-off", 66],
  ["voucher", "procurement", "approval chronology", 74],
  ["procurement", "contractor", "award and payment", 86],
  ["contractor", "owner", "control and benefit", 92],
  ["owner", "protector", "possible protection", 91],
  ["owner", "assets", "asset movement", 82],
  ["protector", "assets", "benefit tracing", 84],
  ["voucher", "assets", "money flow", 80]
];

const upwardReadinessMetrics = [
  { metric: "Payment trail", score: 84 },
  { metric: "Approval chronology", score: 76 },
  { metric: "Physical proof", score: 58 },
  { metric: "Technical opinion", score: 49 },
  { metric: "Ownership link", score: 44 },
  { metric: "Witness protection", score: 61 },
  { metric: "Asset trace", score: 55 },
  { metric: "Criminal theory", score: 47 }
];

const upwardCaseExamples = [
  {
    caseId: "UP-001",
    project: "Bulacan River Wall",
    startingSignal: "Payment before full validation",
    currentLayer: "Contractor and ownership layer",
    upwardRisk: 92,
    nextStep: "Map owner, payment flow, and approval chronology",
    status: "Escalate upward",
    colour: "danger"
  },
  {
    caseId: "UP-002",
    project: "Pampanga Drainage Grid",
    startingSignal: "Variation-order spike",
    currentLayer: "Procurement and payment layer",
    upwardRisk: 78,
    nextStep: "Review BOQ changes and approving officials",
    status: "Procurement audit",
    colour: "warning"
  },
  {
    caseId: "UP-003",
    project: "Iloilo Urban Drainage",
    startingSignal: "Persistent flooding after completion",
    currentLayer: "Field and technical layer",
    upwardRisk: 69,
    nextStep: "Protect field witnesses and inspect flow capacity",
    status: "Evidence build",
    colour: "info"
  },
  {
    caseId: "UP-004",
    project: "NorthDelta portfolio",
    startingSignal: "Repeated wins and ownership gap",
    currentLayer: "Political and protection layer",
    upwardRisk: 91,
    nextStep: "Trace awards, owners, assets, and linked entities",
    status: "Network investigation",
    colour: "danger"
  }
];


const floodImpactOperatingModel = {
  title: "Flood-Control Impact Measurement System",
  principle:
    "A completed project should not be judged only by whether a wall, canal, pump, or drainage structure exists. It should be judged by whether it measurably reduced flooding.",
  purpose:
    "This module turns flood-control completion into measurable public outcomes. It compares baseline and post-project flood depth, flood duration, household protection, road passability, evacuation demand, agricultural losses, maintenance cost, and actual storm performance. The rule is simple: no measurable impact, no repeat funding.",
  fundingRule:
    "No measurable impact, no repeat funding.",
  impactMetrics: [
    "Reduction in flood depth.",
    "Reduction in flood duration.",
    "Number of households protected.",
    "Roads kept passable.",
    "Evacuation need reduced.",
    "Agricultural losses reduced.",
    "Maintenance cost.",
    "Performance during actual storms."
  ],
  measurementFlow: [
    "Define baseline flood depth and duration before construction",
    "Attach rainfall intensity and storm-event context",
    "Measure post-project flood depth and duration",
    "Count households, roads, farms, schools, hospitals, and evacuation routes protected",
    "Compare evacuation demand before and after completion",
    "Calculate agricultural and property-loss reduction",
    "Record maintenance cost and lifecycle performance",
    "Publish storm-normalised impact score",
    "Approve, redesign, maintain, or block repeat funding"
  ],
  decisionRules: [
    {
      route: "Repeat funding eligible",
      threshold: "Clear flood-depth reduction, shorter flood duration, protected households, passable roads, and acceptable maintenance cost.",
      action: "Continue or scale similar projects with open data and live audit.",
      colour: "success"
    },
    {
      route: "Maintain before expansion",
      threshold: "Project works, but performance depends on desilting, pump testing, drainage clearing, or erosion repair.",
      action: "Fund maintenance first before approving new construction.",
      colour: "info"
    },
    {
      route: "Redesign required",
      threshold: "Physical project exists but flood reduction is weak or benefits are displaced elsewhere.",
      action: "Require hydrology redesign and independent engineering review.",
      colour: "warning"
    },
    {
      route: "No repeat funding",
      threshold: "No measurable flood reduction, poor storm performance, unresolved complaints, or excessive maintenance cost.",
      action: "Block repeat funding and open post-project impact audit.",
      colour: "danger"
    }
  ],
  publicDashboard:
    "The public dashboard should show project completion, baseline flooding, post-project flooding, rainfall-adjusted comparison, households protected, passable roads, evacuation reduction, agricultural loss reduction, maintenance cost, and repeat-funding decision."
};

const floodImpactProjects = [
  {
    project: "Bulacan River Wall",
    baselineDepth: 2.6,
    afterDepth: 2.1,
    baselineDuration: 36,
    afterDuration: 30,
    households: 8200,
    roadsPassable: 42,
    evacuationReduction: 18,
    agriLossReduction: 14,
    maintenanceCost: 18,
    stormPerformance: 41,
    impactScore: 42,
    decision: "No repeat funding until impact improves",
    colour: "danger",
    reason: "Weak flood-depth and duration reduction relative to high payment and high-risk signal."
  },
  {
    project: "Pampanga Drainage Grid",
    baselineDepth: 1.7,
    afterDepth: 1.1,
    baselineDuration: 24,
    afterDuration: 15,
    households: 12600,
    roadsPassable: 58,
    evacuationReduction: 35,
    agriLossReduction: 28,
    maintenanceCost: 12,
    stormPerformance: 55,
    impactScore: 58,
    decision: "Redesign and maintenance review",
    colour: "warning",
    reason: "Some improvement, but blocked drainage and variation-order concerns require further validation."
  },
  {
    project: "Cagayan Floodway",
    baselineDepth: 3.4,
    afterDepth: 2.3,
    baselineDuration: 72,
    afterDuration: 46,
    households: 21200,
    roadsPassable: 64,
    evacuationReduction: 44,
    agriLossReduction: 53,
    maintenanceCost: 24,
    stormPerformance: 63,
    impactScore: 68,
    decision: "Eligible with live audit",
    colour: "info",
    reason: "Meaningful basin-level benefit, but hydrology assumptions and post-typhoon performance need continued monitoring."
  },
  {
    project: "Metro Manila Pump Upgrade",
    baselineDepth: 1.5,
    afterDepth: 0.7,
    baselineDuration: 18,
    afterDuration: 7,
    households: 43500,
    roadsPassable: 86,
    evacuationReduction: 62,
    agriLossReduction: 18,
    maintenanceCost: 35,
    stormPerformance: 76,
    impactScore: 82,
    decision: "Repeat funding eligible",
    colour: "success",
    reason: "Strong urban protection value, but operational stress testing and maintenance must remain public."
  },
  {
    project: "Bicol Retention Basin",
    baselineDepth: 1.9,
    afterDepth: 0.9,
    baselineDuration: 30,
    afterDuration: 14,
    households: 8300,
    roadsPassable: 72,
    evacuationReduction: 48,
    agriLossReduction: 61,
    maintenanceCost: 10,
    stormPerformance: 69,
    impactScore: 75,
    decision: "Scale with watershed protection",
    colour: "success",
    reason: "Good flood-storage and agricultural-loss reduction, provided retention volume and land-use protection are maintained."
  },
  {
    project: "Iloilo Urban Drainage",
    baselineDepth: 1.4,
    afterDepth: 1.0,
    baselineDuration: 22,
    afterDuration: 17,
    households: 9700,
    roadsPassable: 49,
    evacuationReduction: 21,
    agriLossReduction: 19,
    maintenanceCost: 11,
    stormPerformance: 48,
    impactScore: 50,
    decision: "Maintenance first",
    colour: "warning",
    reason: "Drainage benefit is limited by blockage, weak flow validation, and unresolved citizen complaints."
  }
];

const floodImpactStormTests = [
  { storm: "Rainfall A", rainfall: 110, beforeDepth: 1.8, afterDepth: 1.2, beforeDuration: 30, afterDuration: 18, householdsProtected: 18400 },
  { storm: "Typhoon B", rainfall: 220, beforeDepth: 2.7, afterDepth: 2.1, beforeDuration: 54, afterDuration: 38, householdsProtected: 31600 },
  { storm: "Monsoon C", rainfall: 160, beforeDepth: 2.2, afterDepth: 1.4, beforeDuration: 42, afterDuration: 24, householdsProtected: 27400 },
  { storm: "Storm D", rainfall: 135, beforeDepth: 1.9, afterDepth: 1.3, beforeDuration: 34, afterDuration: 22, householdsProtected: 22900 },
  { storm: "Typhoon E", rainfall: 245, beforeDepth: 3.1, afterDepth: 2.4, beforeDuration: 66, afterDuration: 48, householdsProtected: 33800 }
];

const floodImpactOutcomeRadar = [
  { metric: "Depth reduction", target: 80, current: 56 },
  { metric: "Duration reduction", target: 78, current: 61 },
  { metric: "Households protected", target: 86, current: 72 },
  { metric: "Road passability", target: 82, current: 64 },
  { metric: "Evacuation reduction", target: 75, current: 48 },
  { metric: "Agri-loss reduction", target: 70, current: 43 },
  { metric: "Maintenance cost control", target: 76, current: 58 },
  { metric: "Storm performance", target: 84, current: 59 }
];

const floodImpactEvidenceChecklist = [
  {
    evidence: "Baseline flood-depth map",
    purpose: "Shows how deep flooding was before construction.",
    readiness: 74
  },
  {
    evidence: "Baseline flood-duration record",
    purpose: "Shows how long water stayed before intervention.",
    readiness: 69
  },
  {
    evidence: "Rainfall-normalised comparison",
    purpose: "Separates true project impact from weaker or stronger rainfall events.",
    readiness: 52
  },
  {
    evidence: "Household exposure register",
    purpose: "Counts the people and households actually protected.",
    readiness: 66
  },
  {
    evidence: "Road-passability log",
    purpose: "Shows whether critical roads remained usable during storms.",
    readiness: 58
  },
  {
    evidence: "Evacuation and shelter record",
    purpose: "Measures whether fewer people needed emergency evacuation.",
    readiness: 47
  },
  {
    evidence: "Agricultural-loss estimate",
    purpose: "Measures reduction in crop, livestock, and farm infrastructure damage.",
    readiness: 44
  },
  {
    evidence: "Maintenance cost ledger",
    purpose: "Shows whether benefits are affordable over the lifecycle.",
    readiness: 61
  }
];


const aiCorruptionOperatingModel = {
  title: "Flood Integrity Analytics Platform",
  principle:
    "AI should not replace investigators, engineers, auditors, or prosecutors. It should help them find suspicious patterns faster.",
  purpose:
    "This module uses explainable AI, anomaly detection, graph analytics, geospatial screening, procurement pattern recognition, and payment-risk scoring to detect corruption signals across thousands of flood-control projects. It converts fragmented procurement, ownership, payment, location, inspection, and citizen-report data into ranked investigation leads.",
  humanOversightRule:
    "AI flags patterns for human review. It must never declare guilt by itself. Every AI alert must be explainable, auditable, appealable, and validated by human investigators.",
  aiFlags: [
    "Repeated winners.",
    "Inflated costs.",
    "Identical budget amounts.",
    "Projects clustered around political bailiwicks.",
    "Contractors winning beyond capacity.",
    "Split contracts below review thresholds.",
    "Sudden cost variations.",
    "Ghost locations.",
    "Budget insertions for completed projects.",
    "Payment before completion."
  ],
  modelLayers: [
    {
      layer: "Procurement anomaly model",
      method: "Isolation Forest, robust z-score, bid clustering, duplicate-contract detection",
      detects: "Repeated winners, identical budgets, suspicious bid similarity, split contracts",
      colour: "cyan"
    },
    {
      layer: "Contractor capacity model",
      method: "Workload-to-capacity scoring, award velocity analysis, equipment and staff mismatch",
      detects: "Contractors winning beyond capacity and unusually concentrated awards",
      colour: "orange"
    },
    {
      layer: "Geospatial ghost-project model",
      method: "GPS validation, satellite change detection, citizen report clustering, map-distance checks",
      detects: "Ghost locations, wrong-location works, missing visible construction",
      colour: "rose"
    },
    {
      layer: "Payment-before-proof model",
      method: "Milestone sequencing, evidence completeness score, inspection-to-payment lag analysis",
      detects: "Payment before completion, payment before inspection, weak evidence maturity",
      colour: "violet"
    },
    {
      layer: "Political clustering model",
      method: "Regional concentration, district-level outlier analysis, award-network graph features",
      detects: "Projects clustered around political bailiwicks and abnormal budget concentration",
      colour: "amber"
    },
    {
      layer: "Budget insertion detector",
      method: "Project text matching, duplicate ID matching, completed-project recurrence scan",
      detects: "Budget insertions for completed projects and recycled project descriptions",
      colour: "green"
    }
  ],
  analyticsFlow: [
    "Ingest project ledger",
    "Clean contractor names",
    "Link ownership records",
    "Join bid and payment data",
    "Attach GPS and inspection evidence",
    "Calculate anomaly features",
    "Run AI risk models",
    "Explain top drivers",
    "Send to human review",
    "Update model from audit outcome"
  ],
  governanceControls: [
    "Human investigator remains final decision-maker.",
    "Every AI alert must show the evidence and top risk drivers.",
    "Models must separate suspicion from proof.",
    "Protected personal data and whistleblower data must not be exposed publicly.",
    "False positives should be recorded and used to improve the model.",
    "Contractors and officials should have a documented response pathway.",
    "High-impact decisions require engineering, audit, and legal validation.",
    "Model code, feature definitions, and audit logs should be version-controlled."
  ]
};

const aiCorruptionAlerts = [
  {
    alert: "Repeated winner cluster",
    signal: "NorthDelta Builders won 31 packages with high regional concentration.",
    affected: "Central Luzon district cluster",
    model: "Procurement anomaly model",
    confidence: 94,
    severity: 91,
    action: "Run ownership and capacity review",
    colour: "danger"
  },
  {
    alert: "Payment before completion",
    signal: "Bulacan River Wall shows 72% payment release with 34% evidence maturity.",
    affected: "Bulacan River Wall",
    model: "Payment-before-proof model",
    confidence: 92,
    severity: 89,
    action: "Freeze payment and inspect",
    colour: "danger"
  },
  {
    alert: "Identical budget pattern",
    signal: "Multiple drainage packages show suspiciously similar contract values.",
    affected: "Drainage package group A",
    model: "Procurement anomaly model",
    confidence: 86,
    severity: 82,
    action: "Run cost-per-metre benchmark",
    colour: "warning"
  },
  {
    alert: "Split contract threshold risk",
    signal: "Related projects sit just below enhanced review threshold.",
    affected: "District Cluster A",
    model: "Budget insertion detector",
    confidence: 84,
    severity: 79,
    action: "Aggregate awards by location, date, and contractor",
    colour: "warning"
  },
  {
    alert: "Ghost location risk",
    signal: "Declared coordinates have weak satellite and drone confirmation.",
    affected: "Potential wrong-location works",
    model: "Geospatial ghost-project model",
    confidence: 81,
    severity: 87,
    action: "Launch drone and citizen verification",
    colour: "danger"
  },
  {
    alert: "Contractor capacity overload",
    signal: "Award volume exceeds estimated delivery capacity.",
    affected: "High-volume contractors",
    model: "Contractor capacity model",
    confidence: 78,
    severity: 76,
    action: "Require capacity and equipment validation",
    colour: "warning"
  },
  {
    alert: "Sudden variation order spike",
    signal: "Post-award cost changes increased sharply after contract signing.",
    affected: "Prime Dike Corp portfolio",
    model: "Procurement anomaly model",
    confidence: 88,
    severity: 85,
    action: "Audit BOQ and variation approvals",
    colour: "danger"
  },
  {
    alert: "Completed project budget insertion",
    signal: "Project text resembles previously completed budget item.",
    affected: "Duplicate budget candidate",
    model: "Budget insertion detector",
    confidence: 73,
    severity: 74,
    action: "Check duplicate funding and completion records",
    colour: "info"
  }
];

const aiCorruptionFeatureImportance = [
  { feature: "Payment released before inspection", importance: 94 },
  { feature: "Evidence maturity gap", importance: 91 },
  { feature: "Repeated winner concentration", importance: 89 },
  { feature: "Beneficial ownership opacity", importance: 86 },
  { feature: "Variation order frequency", importance: 82 },
  { feature: "Bid amount similarity", importance: 78 },
  { feature: "GPS evidence weakness", importance: 76 },
  { feature: "Contractor capacity overload", importance: 72 },
  { feature: "Duplicate project description", importance: 69 },
  { feature: "Citizen complaint cluster", importance: 66 }
];

const aiCorruptionModelPerformance = [
  { model: "Rules baseline", precision: 52, recall: 61, explainability: 91, speed: 74 },
  { model: "Anomaly detection", precision: 71, recall: 84, explainability: 72, speed: 88 },
  { model: "Graph analytics", precision: 76, recall: 79, explainability: 68, speed: 70 },
  { model: "Geo-AI screening", precision: 74, recall: 77, explainability: 80, speed: 82 },
  { model: "Hybrid human-in-loop AI", precision: 88, recall: 86, explainability: 89, speed: 84 }
];

const aiCorruptionNetworkNodes = [
  { label: "Repeated winners", x: 18, y: 25, risk: 91, size: 74 },
  { label: "Inflated costs", x: 38, y: 18, risk: 84, size: 68 },
  { label: "Identical budgets", x: 62, y: 20, risk: 82, size: 66 },
  { label: "Political clusters", x: 80, y: 34, risk: 86, size: 70 },
  { label: "Capacity overload", x: 72, y: 66, risk: 76, size: 62 },
  { label: "Split contracts", x: 50, y: 76, risk: 79, size: 64 },
  { label: "Variation spikes", x: 28, y: 70, risk: 85, size: 68 },
  { label: "Ghost locations", x: 12, y: 52, risk: 87, size: 70 },
  { label: "Completed-project insertion", x: 45, y: 45, risk: 74, size: 60 },
  { label: "Payment before completion", x: 60, y: 50, risk: 92, size: 76 }
];

const aiCorruptionInvestigationQueue = [
  {
    rank: 1,
    caseId: "AI-FLD-001",
    project: "Bulacan River Wall",
    topDriver: "Payment before completion",
    score: 94,
    workflow: "freeze"
  },
  {
    rank: 2,
    caseId: "AI-FLD-002",
    project: "NorthDelta portfolio",
    topDriver: "Repeated winner concentration",
    score: 91,
    workflow: "brief"
  },
  {
    rank: 3,
    caseId: "AI-FLD-003",
    project: "Pampanga Drainage Grid",
    topDriver: "Variation order spike",
    score: 86,
    workflow: "inspect"
  },
  {
    rank: 4,
    caseId: "AI-FLD-004",
    project: "Iloilo Urban Drainage",
    topDriver: "Inspection evidence gap",
    score: 78,
    workflow: "inspect"
  },
  {
    rank: 5,
    caseId: "AI-FLD-005",
    project: "Duplicate budget candidate",
    topDriver: "Completed-project insertion",
    score: 74,
    workflow: "brief"
  }
];


const openContractingOperatingModel = {
  title: "Open Contracting Data Reform",
  principle:
    "All bidding, award, variation, payment, and inspection records should be machine-readable, downloadable, searchable, and publicly auditable.",
  purpose:
    "This module converts procurement from paper-based opacity into a transparent open-data system. It allows journalists, universities, civic groups, AI tools, auditors, engineers, and citizens to detect repeated winners, suspicious bid prices, disqualified bidder patterns, ownership conflicts, contract changes, payment anomalies, and missing inspection reports.",
  publicRule:
    "No machine-readable procurement record, no public trust. Every public works contract should have downloadable bidding data, award logic, payment history, variation orders, inspection evidence, and ownership disclosure.",
  publicDataFields: [
    "Bidders.",
    "Bid prices.",
    "Winning justification.",
    "Disqualified bidders.",
    "Contractor ownership.",
    "Project changes.",
    "Payment history.",
    "Inspection reports."
  ],
  dataStandards: [
    "Publish records as CSV, JSON, and API endpoints.",
    "Use consistent project IDs across budget, procurement, construction, payment, audit, and citizen reports.",
    "Require unique contractor IDs and beneficial ownership IDs.",
    "Version every contract change and variation order.",
    "Attach timestamps, source office, and document hash.",
    "Mark data quality, missing fields, and redactions clearly.",
    "Separate public fields from protected personal or whistleblower information.",
    "Provide bulk download and searchable public dashboard."
  ],
  openDataFlow: [
    "Budget item created",
    "Procurement package published",
    "Bidders and bid prices uploaded",
    "Disqualification reasons recorded",
    "Winning justification published",
    "Contractor ownership linked",
    "Variation orders versioned",
    "Payment history released",
    "Inspection reports attached",
    "AI and public anomaly review"
  ],
  anomalyUseCases: [
    {
      pattern: "Repeated winners",
      signal: "Same contractor repeatedly wins in one district or region.",
      users: "Journalists, auditors, universities, AI tools.",
      action: "Run contractor concentration and related-party analysis.",
      severity: 91,
      colour: "danger"
    },
    {
      pattern: "Suspicious bid similarity",
      signal: "Bid prices are unusually close or follow repeated patterns.",
      users: "Procurement analysts and data scientists.",
      action: "Run bid clustering and price-distance analysis.",
      severity: 83,
      colour: "warning"
    },
    {
      pattern: "Disqualified competitor pattern",
      signal: "Competitors are repeatedly disqualified while the same firm wins.",
      users: "Civil society and procurement monitors.",
      action: "Audit disqualification reasons and tender specifications.",
      severity: 79,
      colour: "warning"
    },
    {
      pattern: "Ownership conflict",
      signal: "Winning firm has weak ownership disclosure, shared address, or political exposure.",
      users: "Investigators and beneficial ownership analysts.",
      action: "Require ownership disclosure before contract award.",
      severity: 88,
      colour: "danger"
    },
    {
      pattern: "Variation order inflation",
      signal: "Low winning bid rises after award through repeated project changes.",
      users: "COA, engineers, journalists, and AI tools.",
      action: "Compare original BOQ against final cost and physical progress.",
      severity: 85,
      colour: "danger"
    },
    {
      pattern: "Payment without inspection",
      signal: "Payment history advances faster than inspection reports.",
      users: "COA auditors and payment controllers.",
      action: "Freeze payment until physical inspection is uploaded.",
      severity: 92,
      colour: "danger"
    }
  ],
  governanceRules: [
    "Publish procurement data by default.",
    "Require public explanation for redactions.",
    "Make award decisions traceable from bidder list to winning justification.",
    "Connect contractor ownership to every bid and award.",
    "Version every project change and variation order.",
    "Block payment when inspection reports are missing.",
    "Provide public bulk downloads for independent analysis.",
    "Use AI only to flag patterns for human review, not to determine guilt."
  ]
};

const openContractingPackages = [
  {
    packageId: "OCDS-FLD-0001",
    project: "Bulacan River Wall",
    bidders: 5,
    winningBid: 1280,
    lowestBid: 1210,
    bidSpread: 5.8,
    disqualified: 2,
    ownershipScore: 30,
    changes: 6,
    payments: 72,
    inspections: 34,
    openness: 42,
    risk: 92,
    status: "Payment without sufficient inspection",
    action: "Freeze payment and publish missing inspection evidence",
    colour: "danger"
  },
  {
    packageId: "OCDS-FLD-0002",
    project: "Pampanga Drainage Grid",
    bidders: 4,
    winningBid: 890,
    lowestBid: 872,
    bidSpread: 2.1,
    disqualified: 1,
    ownershipScore: 44,
    changes: 5,
    payments: 64,
    inspections: 47,
    openness: 51,
    risk: 78,
    status: "Variation-order and bid-similarity review",
    action: "Audit BOQ, bid spread, and contract changes",
    colour: "warning"
  },
  {
    packageId: "OCDS-FLD-0003",
    project: "Metro Manila Pump Upgrade",
    bidders: 7,
    winningBid: 760,
    lowestBid: 752,
    bidSpread: 8.4,
    disqualified: 1,
    ownershipScore: 90,
    changes: 2,
    payments: 58,
    inspections: 81,
    openness: 84,
    risk: 44,
    status: "Open record with operational testing pending",
    action: "Publish pump stress test and maintenance evidence",
    colour: "success"
  },
  {
    packageId: "OCDS-FLD-0004",
    project: "Iloilo Urban Drainage",
    bidders: 3,
    winningBid: 560,
    lowestBid: 552,
    bidSpread: 1.4,
    disqualified: 2,
    ownershipScore: 58,
    changes: 4,
    payments: 61,
    inspections: 49,
    openness: 55,
    risk: 69,
    status: "Disqualification and drainage inspection review",
    action: "Publish disqualification reasons and flow-test report",
    colour: "warning"
  },
  {
    packageId: "OCDS-FLD-0005",
    project: "Cagayan Floodway",
    bidders: 6,
    winningBid: 940,
    lowestBid: 925,
    bidSpread: 6.7,
    disqualified: 0,
    ownershipScore: 72,
    changes: 2,
    payments: 41,
    inspections: 70,
    openness: 76,
    risk: 51,
    status: "Continue under live audit",
    action: "Publish hydrology update and post-storm validation",
    colour: "info"
  }
];

const openContractingFieldMatrix = [
  { field: "Bidders", completeness: 86, riskValue: 71, use: "Detect repeated losers, weak competition, and cartel-like patterns." },
  { field: "Bid prices", completeness: 82, riskValue: 83, use: "Detect suspicious bid similarity and price clustering." },
  { field: "Winning justification", completeness: 58, riskValue: 79, use: "Explain why a bidder won beyond price alone." },
  { field: "Disqualified bidders", completeness: 49, riskValue: 81, use: "Detect repeated disqualification of competitors." },
  { field: "Contractor ownership", completeness: 47, riskValue: 88, use: "Reveal hidden control, related firms, and conflicts." },
  { field: "Project changes", completeness: 61, riskValue: 85, use: "Track variation orders and cost escalation after award." },
  { field: "Payment history", completeness: 74, riskValue: 92, use: "Detect payment before inspection or completion." },
  { field: "Inspection reports", completeness: 52, riskValue: 90, use: "Tie payment to physical validation." }
];

const openContractingDownloads = [
  {
    name: "Bidding package CSV",
    format: "CSV",
    rows: "8,421 packages",
    contents: "Project ID, bidders, bid prices, disqualified bidders, award date, winning justification.",
    action: "Download bidding_package.csv"
  },
  {
    name: "Contract award JSON",
    format: "JSON",
    rows: "8,421 awards",
    contents: "Award metadata, contractor ID, ownership ID, contract amount, project coordinates.",
    action: "Download contract_awards.json"
  },
  {
    name: "Variation order register",
    format: "CSV",
    rows: "2,904 changes",
    contents: "Original cost, revised cost, reason, approval office, timestamp, BOQ impact.",
    action: "Download variation_orders.csv"
  },
  {
    name: "Payment history table",
    format: "CSV",
    rows: "31,880 payments",
    contents: "Milestone, payment amount, release date, inspection status, COA checkpoint.",
    action: "Download payment_history.csv"
  },
  {
    name: "Inspection evidence index",
    format: "JSON",
    rows: "18,205 evidence records",
    contents: "Inspection reports, geotagged photos, drone files, material tests, public status.",
    action: "Download inspection_index.json"
  },
  {
    name: "AI anomaly feature table",
    format: "CSV",
    rows: "8,421 scored records",
    contents: "Repeat winner score, bid similarity, ownership risk, variation risk, payment-before-proof signal.",
    action: "Download ai_anomaly_features.csv"
  }
];

const openContractingUserGroups = [
  {
    group: "Journalists",
    mission: "Follow public money, identify suspicious contractors, and explain patterns clearly.",
    tools: ["Bulk CSV download", "Contractor concentration table", "Bid-price comparison", "Ownership graph"],
    value: 91
  },
  {
    group: "Universities",
    mission: "Run independent statistical, engineering, climate-risk, and procurement analyses.",
    tools: ["API access", "Data dictionary", "Anomaly features", "Reproducible notebooks"],
    value: 86
  },
  {
    group: "Civic groups",
    mission: "Monitor local projects, verify public claims, and file evidence-backed complaints.",
    tools: ["Searchable dashboard", "Project ledger", "Citizen reports", "Public status tracker"],
    value: 88
  },
  {
    group: "AI tools",
    mission: "Detect hidden patterns faster while keeping humans responsible for decisions.",
    tools: ["Machine-readable data", "Graph features", "Bid clustering", "Explainable anomaly scores"],
    value: 94
  }
];

const openContractingTrend = [
  { month: "Jan", openData: 32, anomalyDetection: 41, publicUse: 28, procurementRisk: 88 },
  { month: "Feb", openData: 41, anomalyDetection: 49, publicUse: 36, procurementRisk: 82 },
  { month: "Mar", openData: 52, anomalyDetection: 58, publicUse: 44, procurementRisk: 75 },
  { month: "Apr", openData: 63, anomalyDetection: 68, publicUse: 53, procurementRisk: 67 },
  { month: "May", openData: 74, anomalyDetection: 79, publicUse: 62, procurementRisk: 55 },
  { month: "Jun", openData: 86, anomalyDetection: 88, publicUse: 73, procurementRisk: 43 }
];


const citizenScienceAuditOperatingModel = {
  title: "Citizen Science Flood-Control Audit",
  principle:
    "Ordinary citizens can help verify flood-control projects using mobile phones, GPS, photos, and local flood observations.",
  purpose:
    "This module turns public observation into structured evidence. Citizens can report ghost projects, unfinished works, persistent flooding, damaged construction, missing signage, wrong locations, poor materials, and blocked drainage. Each report is mapped, time-stamped, triaged, and connected to the project ledger.",
  publicRule:
    "Every citizen report should receive a case token, map location, project match, triage status, and public outcome update.",
  reportTypes: [
    "Project does not exist.",
    "Project unfinished.",
    "Flooding still severe.",
    "Construction already damaged.",
    "No visible signage.",
    "Wrong location.",
    "Poor materials.",
    "Blocked drainage."
  ],
  evidenceRequired: [
    "GPS location.",
    "Photo or video where safe.",
    "Date and time.",
    "Project name or nearby landmark.",
    "Flood depth or visible damage description.",
    "Optional anonymous contact channel.",
    "Consent for non-sensitive public mapping.",
    "Reporter safety warning."
  ],
  triageRules: [
    {
      route: "Immediate field inspection",
      trigger: "Report says project does not exist, wrong location, dangerous damage, or payment released without visible work.",
      action: "Assign engineer, LGU validator, drone team, and COA observer.",
      colour: "danger"
    },
    {
      route: "Evidence request",
      trigger: "Report is plausible but missing photo, GPS, or project match.",
      action: "Ask for more evidence through anonymous case token.",
      colour: "warning"
    },
    {
      route: "Ledger challenge",
      trigger: "Citizen evidence conflicts with official completion, payment, or location record.",
      action: "Attach challenge to project ledger and block final payment until resolved.",
      colour: "info"
    },
    {
      route: "Maintenance ticket",
      trigger: "Blocked drainage, siltation, pump failure, damaged structure, or persistent flooding after completion.",
      action: "Route to maintenance module and require public resolution update.",
      colour: "success"
    }
  ],
  reportFlow: [
    "Citizen submits GPS report",
    "System generates anonymous case token",
    "Report is matched to project ledger",
    "Duplicate and false-report screening runs",
    "Complaint cluster is mapped",
    "Engineer or LGU validator is assigned",
    "Inspection evidence is added",
    "Public outcome is published"
  ],
  publicSafeguards: [
    "Allow anonymous reporting.",
    "Do not expose reporter identity.",
    "Blur sensitive faces or private property if needed.",
    "Separate allegation from verified finding.",
    "Prevent retaliation against engineers, residents, and LGU officers.",
    "Publish only non-sensitive case status.",
    "Screen false or malicious reports.",
    "Give contractors and offices a documented response pathway."
  ],
  ledgerConnection:
    "Each report must be connected to a project ID, GPS coordinate, contractor, payment milestone, evidence maturity score, inspection status, and public resolution status."
};

const citizenAuditReportTypes = [
  {
    type: "Project does not exist",
    icon: "👻",
    severity: 95,
    evidence: "GPS point, site photo, satellite check, nearby landmark.",
    action: "Immediate field inspection and payment freeze.",
    colour: "danger"
  },
  {
    type: "Project unfinished",
    icon: "🚧",
    severity: 84,
    evidence: "Progress photo, missing completion evidence, citizen observation.",
    action: "Block completion payment until verified.",
    colour: "warning"
  },
  {
    type: "Flooding still severe",
    icon: "🌊",
    severity: 78,
    evidence: "Flood depth, duration, road closure, rainfall context.",
    action: "Open post-storm impact audit.",
    colour: "info"
  },
  {
    type: "Construction already damaged",
    icon: "裂",
    severity: 88,
    evidence: "Cracks, collapse, erosion, washed-out sections, date-stamped photo.",
    action: "Launch forensic quality review.",
    colour: "danger"
  },
  {
    type: "No visible signage",
    icon: "🏷️",
    severity: 62,
    evidence: "Site photo showing absence of project board.",
    action: "Require public signage and project identity check.",
    colour: "warning"
  },
  {
    type: "Wrong location",
    icon: "📍",
    severity: 91,
    evidence: "Reported GPS versus official GPS mismatch.",
    action: "Validate coordinates and inspect site.",
    colour: "danger"
  },
  {
    type: "Poor materials",
    icon: "🧱",
    severity: 86,
    evidence: "Visible defects, weak concrete, short steel, damaged sheet pile.",
    action: "Require material testing and BOQ comparison.",
    colour: "danger"
  },
  {
    type: "Blocked drainage",
    icon: "🧰",
    severity: 82,
    evidence: "Photo of blockage, siltation, waste accumulation, standing water.",
    action: "Route to maintenance and desilting ticket.",
    colour: "success"
  }
];

const citizenAuditReports = [
  {
    id: "CSR-0001",
    project: "Bulacan River Wall",
    type: "Project unfinished",
    province: "Bulacan",
    lat: 14.7942,
    lng: 120.8799,
    gpsMatch: 92,
    severity: 88,
    status: "Inspection required",
    mapped: true,
    ledgerLinked: true,
    photos: 4,
    duplicates: 23,
    outcome: "Drone and materials test requested",
    x: 38,
    y: 28
  },
  {
    id: "CSR-0002",
    project: "Pampanga Drainage Grid",
    type: "Blocked drainage",
    province: "Pampanga",
    lat: 15.0794,
    lng: 120.62,
    gpsMatch: 89,
    severity: 82,
    status: "Maintenance ticket",
    mapped: true,
    ledgerLinked: true,
    photos: 9,
    duplicates: 41,
    outcome: "Flow-capacity inspection assigned",
    x: 35,
    y: 35
  },
  {
    id: "CSR-0003",
    project: "Iloilo Urban Drainage",
    type: "Flooding still severe",
    province: "Iloilo",
    lat: 10.7202,
    lng: 122.5621,
    gpsMatch: 94,
    severity: 78,
    status: "Post-storm audit",
    mapped: true,
    ledgerLinked: true,
    photos: 13,
    duplicates: 58,
    outcome: "Rainfall-normalised impact review pending",
    x: 43,
    y: 70
  },
  {
    id: "CSR-0004",
    project: "Leyte Coastal Barrier",
    type: "Wrong location",
    province: "Leyte",
    lat: 11.2543,
    lng: 125.0039,
    gpsMatch: 51,
    severity: 91,
    status: "Coordinate challenge",
    mapped: true,
    ledgerLinked: true,
    photos: 3,
    duplicates: 12,
    outcome: "Official GPS record challenged",
    x: 58,
    y: 72
  },
  {
    id: "CSR-0005",
    project: "Metro Manila Pump Upgrade",
    type: "No visible signage",
    province: "NCR",
    lat: 14.5995,
    lng: 120.9842,
    gpsMatch: 86,
    severity: 62,
    status: "Evidence request",
    mapped: true,
    ledgerLinked: true,
    photos: 2,
    duplicates: 7,
    outcome: "Signage verification requested",
    x: 39,
    y: 42
  },
  {
    id: "CSR-0006",
    project: "Davao Riverbank Works",
    type: "Construction already damaged",
    province: "Davao del Sur",
    lat: 7.1907,
    lng: 125.4553,
    gpsMatch: 90,
    severity: 74,
    status: "Quality review",
    mapped: true,
    ledgerLinked: true,
    photos: 5,
    duplicates: 9,
    outcome: "Routine erosion inspection assigned",
    x: 67,
    y: 86
  }
];

const citizenAuditTrustTrend = [
  { month: "Jan", reports: 1200, verified: 240, resolved: 180, trust: 31 },
  { month: "Feb", reports: 2100, verified: 620, resolved: 440, trust: 36 },
  { month: "Mar", reports: 3400, verified: 1400, resolved: 930, trust: 43 },
  { month: "Apr", reports: 4700, verified: 2500, resolved: 1750, trust: 52 },
  { month: "May", reports: 5300, verified: 3800, resolved: 2900, trust: 61 },
  { month: "Jun", reports: 6100, verified: 4900, resolved: 4100, trust: 68 }
];

const citizenAuditLedgerLinks = [
  {
    ledgerField: "Project ID",
    citizenInput: "Project name, nearby landmark, or GPS match",
    purpose: "Links public report to a specific official project record.",
    readiness: 86
  },
  {
    ledgerField: "GPS coordinates",
    citizenInput: "Phone location or manually selected map pin",
    purpose: "Tests whether reported site matches official project coordinates.",
    readiness: 91
  },
  {
    ledgerField: "Evidence maturity",
    citizenInput: "Photos, videos, duplicate reports, timestamp",
    purpose: "Raises or lowers confidence in the official completion record.",
    readiness: 74
  },
  {
    ledgerField: "Payment milestone",
    citizenInput: "Visible progress compared with official payment release",
    purpose: "Flags payment-before-proof risk.",
    readiness: 69
  },
  {
    ledgerField: "Inspection queue",
    citizenInput: "Severity, duplicates, flood impact, safety risk",
    purpose: "Prioritises field engineers and COA validators.",
    readiness: 82
  },
  {
    ledgerField: "Public outcome",
    citizenInput: "Citizen-facing status check",
    purpose: "Shows whether the report was received, verified, resolved, rejected, or reopened.",
    readiness: 77
  }
];


const integratedFloodManagementOperatingModel = {
  title: "Integrated Flood Management",
  principle:
    "Flood control should reduce real risk, not simply generate endless concrete contracts.",
  purpose:
    "This module shifts flood-control policy from concrete-only infrastructure toward an integrated flood-risk management system that combines watershed restoration, drainage maintenance, river easement enforcement, solid waste control, floodplain zoning, mangrove and wetland restoration, retention basins, pumping stations where appropriate, early-warning systems, and climate-resilient urban planning.",
  policyRule:
    "No major flood-control programme should be approved unless it shows how concrete, nature-based protection, drainage, land use, maintenance, warning systems, and climate planning work together.",
  whyItMatters:
    "Corruption thrives when flood control is reduced to endless construction packages. Integrated flood management makes funding harder to manipulate because it asks whether risk is actually reduced, not merely whether another wall, canal, or dike was contracted.",
  integratedMeasures: [
    "Watershed restoration.",
    "River easement enforcement.",
    "Drainage maintenance.",
    "Solid waste control.",
    "Floodplain zoning.",
    "Mangrove and wetland restoration.",
    "Rainwater retention basins.",
    "Pumping stations where appropriate.",
    "Early-warning systems.",
    "Climate-resilient urban planning."
  ],
  systemLayers: [
    {
      layer: "Watershed source control",
      icon: "🌳",
      role: "Reduce upstream runoff, erosion, siltation, and peak flood flow before water reaches towns and cities.",
      evidence: "Forest cover, slope risk, river sediment, land-use map, restoration progress",
      score: 72,
      colour: "green"
    },
    {
      layer: "River corridor protection",
      icon: "🏞️",
      role: "Enforce easements, protect river space, remove dangerous encroachments, and preserve flow capacity.",
      evidence: "Easement map, structure inventory, river cross-section, enforcement status",
      score: 68,
      colour: "cyan"
    },
    {
      layer: "Urban drainage maintenance",
      icon: "🧰",
      role: "Keep canals, culverts, outfalls, pumps, and drainage lines clear and functioning before storms.",
      evidence: "Desilting logs, blockage reports, pump tests, maintenance budget",
      score: 54,
      colour: "orange"
    },
    {
      layer: "Solid waste control",
      icon: "♻️",
      role: "Prevent plastic, debris, and illegal dumping from blocking drainage networks.",
      evidence: "Waste collection coverage, blockage hotspots, community reporting, enforcement records",
      score: 49,
      colour: "amber"
    },
    {
      layer: "Floodplain zoning",
      icon: "🧭",
      role: "Avoid placing homes, hospitals, schools, and critical facilities in repeatedly flooded land.",
      evidence: "Hazard map, zoning rules, relocation plan, building permit screen",
      score: 61,
      colour: "violet"
    },
    {
      layer: "Wetlands and mangroves",
      icon: "🌿",
      role: "Restore natural water storage, storm-surge buffering, biodiversity, and coastal protection.",
      evidence: "Wetland extent, mangrove cover, restoration survival, coastal-risk map",
      score: 76,
      colour: "emerald"
    },
    {
      layer: "Retention and storage",
      icon: "💧",
      role: "Create basins, ponds, parks, and urban storage that temporarily hold heavy rainfall.",
      evidence: "Storage volume, siltation rate, inlet/outlet performance, rainfall-event response",
      score: 70,
      colour: "blue"
    },
    {
      layer: "Targeted pumps and gates",
      icon: "⚙️",
      role: "Use pumps and floodgates where geography, tides, and dense urban exposure justify them.",
      evidence: "Pump stress test, power backup, tide/rainfall logic, maintenance contract",
      score: 64,
      colour: "teal"
    },
    {
      layer: "Early warning",
      icon: "📡",
      role: "Warn communities early using rainfall, river sensors, forecast data, sirens, SMS, and LGU response protocols.",
      evidence: "Sensor uptime, warning lead time, evacuation drills, message delivery rate",
      score: 82,
      colour: "sky"
    },
    {
      layer: "Climate-resilient planning",
      icon: "🏙️",
      role: "Design cities, budgets, housing, transport, and infrastructure around future rainfall extremes.",
      evidence: "Climate scenario, urban plan, adaptation score, future exposure model",
      score: 67,
      colour: "rose"
    }
  ],
  decisionRoutes: [
    {
      route: "Integrated approval",
      threshold: "Concrete works are technically justified and supported by watershed, drainage, maintenance, zoning, warning, and climate-planning measures.",
      action: "Approve as a full flood-risk reduction programme with measurable impact indicators.",
      colour: "success"
    },
    {
      route: "Nature-based redesign",
      threshold: "Flood risk is real but concrete-only design ignores upstream runoff, wetlands, mangroves, retention, or land-use controls.",
      action: "Redesign to include nature-based and planning interventions before approval.",
      colour: "info"
    },
    {
      route: "Maintenance-first intervention",
      threshold: "Flooding is mainly caused by blocked drainage, siltation, pump failure, or poor operation.",
      action: "Fund drainage cleaning, desilting, pump testing, and maintenance before new construction.",
      colour: "warning"
    },
    {
      route: "Reject contract-generation project",
      threshold: "Project mainly creates construction spend without measurable flood-risk reduction, hydrology, or lifecycle plan.",
      action: "Reject, publish reason, and reroute budget to higher-impact flood-risk measures.",
      colour: "danger"
    }
  ],
  riskReductionMetrics: [
    "Flood-depth reduction.",
    "Flood-duration reduction.",
    "Households protected.",
    "Roads kept passable.",
    "Evacuation reduction.",
    "Agricultural loss reduction.",
    "Drainage blockage reduction.",
    "Wetland or mangrove area restored.",
    "Warning lead time.",
    "Maintenance completion rate."
  ],
  antiCorruptionControls: [
    "Compare concrete option against non-concrete alternatives.",
    "Require basin-level hydrology before approving local works.",
    "Publish maintenance plan and lifecycle cost.",
    "Measure flood outcomes after real storms.",
    "Reject duplicate or low-impact concrete packages.",
    "Use citizen reports to validate persistent flooding.",
    "Prioritise risk-reduction value, not contract volume.",
    "Publish cost per household protected."
  ],
  implementationFlow: [
    "Map flood hazard and exposed communities",
    "Diagnose root causes of flooding",
    "Compare concrete, nature-based, drainage, zoning, and warning options",
    "Select integrated intervention package",
    "Attach maintenance and lifecycle plan",
    "Publish budget and technical rationale",
    "Measure storm performance",
    "Update future budget based on impact"
  ]
};

const integratedFloodManagementProjects = [
  {
    area: "Bulacan River Wall Cluster",
    concreteDependence: 91,
    watershed: 42,
    drainage: 48,
    zoning: 36,
    natureBased: 34,
    warning: 63,
    climatePlanning: 45,
    integratedScore: 39,
    decision: "Redesign away from concrete-only",
    colour: "danger",
    reason: "High concrete dependence with weak watershed, zoning, retention, and nature-based protection."
  },
  {
    area: "Pampanga Urban Drainage Basin",
    concreteDependence: 74,
    watershed: 55,
    drainage: 46,
    zoning: 51,
    natureBased: 50,
    warning: 72,
    climatePlanning: 58,
    integratedScore: 56,
    decision: "Maintenance-first intervention",
    colour: "warning",
    reason: "Flooding is strongly affected by drainage blockage, desilting, and flow-capacity maintenance."
  },
  {
    area: "Bicol Retention and Watershed Programme",
    concreteDependence: 38,
    watershed: 82,
    drainage: 65,
    zoning: 70,
    natureBased: 84,
    warning: 78,
    climatePlanning: 76,
    integratedScore: 80,
    decision: "Integrated approval",
    colour: "success",
    reason: "Strong retention, watershed, nature-based storage, and climate-adaptation value."
  },
  {
    area: "Leyte Coastal Floodplain",
    concreteDependence: 69,
    watershed: 61,
    drainage: 58,
    zoning: 54,
    natureBased: 78,
    warning: 81,
    climatePlanning: 73,
    integratedScore: 68,
    decision: "Nature-based redesign",
    colour: "info",
    reason: "Coastal protection should include mangroves, wetlands, storm-surge modelling, and land-use planning."
  },
  {
    area: "Metro Manila Pump and Drainage Network",
    concreteDependence: 62,
    watershed: 48,
    drainage: 76,
    zoning: 57,
    natureBased: 46,
    warning: 88,
    climatePlanning: 71,
    integratedScore: 70,
    decision: "Approve with operations control",
    colour: "success",
    reason: "Dense urban exposure justifies pumps where maintenance, power backup, drainage, and warnings are strong."
  }
];

const integratedFloodRadar = [
  { criterion: "Watershed", concreteOnly: 28, integrated: 82 },
  { criterion: "Drainage", concreteOnly: 42, integrated: 78 },
  { criterion: "Solid waste", concreteOnly: 24, integrated: 74 },
  { criterion: "Zoning", concreteOnly: 21, integrated: 70 },
  { criterion: "Wetlands", concreteOnly: 18, integrated: 80 },
  { criterion: "Retention", concreteOnly: 35, integrated: 84 },
  { criterion: "Warning", concreteOnly: 44, integrated: 88 },
  { criterion: "Climate planning", concreteOnly: 31, integrated: 81 }
];

const integratedFloodScenarioTrend = [
  { year: "2026", concreteOnly: 72, integratedRisk: 58, maintenance: 41, publicProtection: 46 },
  { year: "2027", concreteOnly: 66, integratedRisk: 64, maintenance: 52, publicProtection: 58 },
  { year: "2028", concreteOnly: 55, integratedRisk: 71, maintenance: 63, publicProtection: 69 },
  { year: "2029", concreteOnly: 44, integratedRisk: 79, maintenance: 72, publicProtection: 78 },
  { year: "2030", concreteOnly: 35, integratedRisk: 86, maintenance: 81, publicProtection: 86 }
];

const floodSystemRootCauses = [
  {
    cause: "Upstream runoff and deforestation",
    concreteOnlyFailure: "Downstream walls cannot fully compensate for fast runoff and siltation.",
    integratedFix: "Watershed restoration, slope management, river-basin planning.",
    severity: 82
  },
  {
    cause: "Blocked drainage and solid waste",
    concreteOnlyFailure: "New canals fail when trash and silt block flow.",
    integratedFix: "Drainage maintenance, solid waste control, public reporting, desilting.",
    severity: 86
  },
  {
    cause: "Floodplain occupation",
    concreteOnlyFailure: "Structures in flood-prone land keep people exposed.",
    integratedFix: "Zoning, building-permit screening, relocation support, critical-facility planning.",
    severity: 78
  },
  {
    cause: "Lost wetlands and mangroves",
    concreteOnlyFailure: "Coastal and lowland storage disappears, increasing storm-surge and flood risk.",
    integratedFix: "Wetland restoration, mangrove protection, coastal buffer planning.",
    severity: 74
  },
  {
    cause: "Weak maintenance",
    concreteOnlyFailure: "Infrastructure exists but stops functioning during real storms.",
    integratedFix: "Lifecycle budgets, pump tests, drainage logs, post-storm inspections.",
    severity: 88
  },
  {
    cause: "No early warning or response integration",
    concreteOnlyFailure: "Even good structures cannot eliminate all flood risk.",
    integratedFix: "Sensors, warnings, evacuation routes, LGU drills, public alerts.",
    severity: 69
  }
];


const independentEngineeringBoardOperatingModel = {
  title: "Independent Engineering Board",
  principle:
    "High-value flood-control engineering decisions should be protected from local political pressure.",
  purpose:
    "This module separates technical approval from political influence by requiring high-value flood-control projects to pass review by a national technical board composed of independent engineers, hydrologists, watershed experts, university specialists, LGU disaster-risk officers, and civil society observers.",
  policyRule:
    "No independent technical review, no high-value flood-control approval.",
  vulnerability:
    "District engineering offices are vulnerable because they sit close to local political pressure, budget influence, contractor pressure, and local patronage networks.",
  boardComposition: [
    "DPWH engineers outside the district.",
    "PAGASA hydrologists.",
    "DENR watershed experts.",
    "UP engineering experts.",
    "LGU disaster-risk officers.",
    "Independent civil society observers."
  ],
  decisionStages: [
    {
      stage: "Project submission",
      icon: "📄",
      control: "District proposal is submitted with coordinates, hydrology, BOQ, design, cost, maintenance plan, and flood-risk justification.",
      output: "Complete technical dossier",
      score: 72,
      colour: "cyan"
    },
    {
      stage: "Conflict screen",
      icon: "🧭",
      control: "Reviewer independence is checked, including district distance, contractor links, political exposure, and prior involvement.",
      output: "Independent panel clearance",
      score: 86,
      colour: "violet"
    },
    {
      stage: "Hydrology review",
      icon: "🌧️",
      control: "PAGASA and hydrology experts check rainfall assumptions, river flow, flood depth, climate scenarios, and storm recurrence.",
      output: "Hydrology validation note",
      score: 89,
      colour: "blue"
    },
    {
      stage: "Watershed review",
      icon: "🌿",
      control: "DENR and watershed experts test whether concrete works fit basin logic, easements, drainage, wetlands, land use, and siltation risk.",
      output: "Watershed compatibility score",
      score: 78,
      colour: "green"
    },
    {
      stage: "Engineering challenge",
      icon: "🏗️",
      control: "External engineers challenge design, BOQ, materials, constructability, dimensions, safety, and maintenance feasibility.",
      output: "Technical challenge memo",
      score: 84,
      colour: "orange"
    },
    {
      stage: "LGU disaster-risk review",
      icon: "🏘️",
      control: "LGU disaster-risk officers verify local exposure, evacuation routes, critical infrastructure, and community vulnerability.",
      output: "Local risk validation",
      score: 81,
      colour: "amber"
    },
    {
      stage: "Civil society observation",
      icon: "👁️",
      control: "Independent observers monitor transparency, publish non-sensitive summaries, and challenge weak evidence.",
      output: "Public observer note",
      score: 76,
      colour: "teal"
    },
    {
      stage: "Board decision",
      icon: "✅",
      control: "The board approves, rejects, redesigns, or sends the project to live audit with dissent notes published.",
      output: "Independent technical decision",
      score: 91,
      colour: "emerald"
    }
  ],
  decisionRoutes: [
    {
      route: "Approve",
      threshold: "Strong hydrology, sound design, clear BOQ, high public-safety value, feasible maintenance, and low conflict risk.",
      action: "Approve with normal transparency, geotagging, and COA checkpoints.",
      colour: "success"
    },
    {
      route: "Approve with live audit",
      threshold: "High flood urgency, acceptable design, but procurement, evidence, or ownership risk remains unresolved.",
      action: "Allow continuation only under live COA audit, drone validation, and payment gates.",
      colour: "info"
    },
    {
      route: "Redesign",
      threshold: "Real flood risk exists, but hydrology, watershed logic, cost-benefit, materials, or maintenance plan is weak.",
      action: "Return to design team with required corrections and publish the reason.",
      colour: "warning"
    },
    {
      route: "Reject",
      threshold: "Weak hydrology, poor technical basis, low exposure, political insertion signal, or unresolved conflict of interest.",
      action: "Reject from funding pipeline and publish technical grounds.",
      colour: "danger"
    }
  ],
  independenceChecks: [
    "Reviewer is outside the district.",
    "Reviewer has no contractor relationship.",
    "Reviewer has no declared political conflict.",
    "Reviewer was not involved in the original design.",
    "Reviewer has relevant technical expertise.",
    "Dissenting opinions are preserved.",
    "Public summary is published.",
    "High-value projects cannot bypass the board."
  ],
  technicalReviewCriteria: [
    "Flood hazard and rainfall assumptions.",
    "River-basin and watershed logic.",
    "Engineering design adequacy.",
    "Bill of quantities and cost reasonableness.",
    "Material specification and constructability.",
    "Maintenance feasibility.",
    "Environmental and social impact.",
    "Flood-performance metrics.",
    "Public-safety urgency.",
    "Procurement and contractor risk."
  ],
  decisionFlow: [
    "Submit technical dossier",
    "Screen reviewer independence",
    "Review hydrology and climate assumptions",
    "Review watershed and land-use logic",
    "Challenge engineering design and BOQ",
    "Validate LGU disaster-risk evidence",
    "Add civil society observer note",
    "Publish board decision and dissent",
    "Route to approve, live audit, redesign, or reject"
  ],
  dueProcess:
    "The board should not be a political veto mechanism. It should be a transparent technical safeguard that records evidence, uncertainty, dissenting opinions, and reasons for approval or rejection."
};

const engineeringBoardReviewProjects = [
  {
    project: "Bulacan River Wall",
    value: 1280,
    localPressure: 91,
    hydrology: 44,
    design: 52,
    watershed: 39,
    maintenance: 38,
    independence: 72,
    decision: "Redesign or freeze pending review",
    colour: "danger",
    reason: "High local pressure, weak hydrology, weak watershed fit, and low maintenance feasibility."
  },
  {
    project: "Pampanga Drainage Grid",
    value: 890,
    localPressure: 78,
    hydrology: 58,
    design: 61,
    watershed: 55,
    maintenance: 44,
    independence: 76,
    decision: "Approve with live audit",
    colour: "warning",
    reason: "Real flood need exists, but drainage flow validation and maintenance plan are weak."
  },
  {
    project: "Cagayan Floodway",
    value: 940,
    localPressure: 42,
    hydrology: 82,
    design: 74,
    watershed: 79,
    maintenance: 57,
    independence: 88,
    decision: "Approve with hydrology update",
    colour: "info",
    reason: "Strong basin urgency and better hydrology, but updated rainfall assumptions are required."
  },
  {
    project: "Metro Manila Pump Upgrade",
    value: 760,
    localPressure: 46,
    hydrology: 76,
    design: 84,
    watershed: 68,
    maintenance: 72,
    independence: 85,
    decision: "Approve with operational testing",
    colour: "success",
    reason: "High public-safety urgency and strong design, but pump stress testing must be completed."
  },
  {
    project: "Leyte Coastal Barrier",
    value: 530,
    localPressure: 63,
    hydrology: 49,
    design: 57,
    watershed: 52,
    maintenance: 53,
    independence: 74,
    decision: "Redesign coastal model",
    colour: "warning",
    reason: "Storm-surge, sea-level-rise, displacement, and environmental review need strengthening."
  }
];

const engineeringBoardDecisionTrend = [
  { month: "Jan", submitted: 42, approved: 12, liveAudit: 8, redesign: 15, rejected: 7 },
  { month: "Feb", submitted: 58, approved: 18, liveAudit: 12, redesign: 19, rejected: 9 },
  { month: "Mar", submitted: 74, approved: 23, liveAudit: 18, redesign: 24, rejected: 9 },
  { month: "Apr", submitted: 91, approved: 27, liveAudit: 25, redesign: 29, rejected: 10 },
  { month: "May", submitted: 112, approved: 34, liveAudit: 31, redesign: 36, rejected: 11 },
  { month: "Jun", submitted: 136, approved: 41, liveAudit: 39, redesign: 43, rejected: 13 }
];

const engineeringBoardRadar = [
  { criterion: "Hydrology", district: 46, independent: 86 },
  { criterion: "Watershed", district: 39, independent: 81 },
  { criterion: "BOQ scrutiny", district: 44, independent: 84 },
  { criterion: "Maintenance", district: 42, independent: 76 },
  { criterion: "Conflict control", district: 31, independent: 90 },
  { criterion: "Public summary", district: 28, independent: 88 },
  { criterion: "Dissent record", district: 22, independent: 82 }
];


const whistleblowerProtectionOperatingModel = {
  title: "Whistleblower and Engineer Protection System",
  principle:
    "Honest engineers, COA staff, LGU officers, and citizens will not report ghost projects if they fear retaliation.",
  purpose:
    "This module creates a protected disclosure system for anonymous reporting, engineer protection, witness protection, independent complaint review, recovery-linked rewards, anti-retaliation safeguards, and public outcome tracking.",
  policyRule:
    "No protected disclosure, no real anti-corruption system.",
  protectedGroups: [
    "Honest engineers.",
    "COA staff.",
    "LGU officers.",
    "Citizens.",
    "Barangay officials.",
    "Journalists and civil society monitors.",
    "Procurement staff.",
    "Technical inspectors."
  ],
  solutionNeeds: [
    "Anonymous reporting.",
    "Witness protection.",
    "Financial rewards for verified recovery.",
    "Legal protection from retaliation.",
    "Independent complaint review.",
    "Public tracking of complaint outcomes."
  ],
  protectionStages: [
    {
      stage: "Anonymous intake",
      icon: "🕶️",
      control: "Reporter submits evidence without exposing identity.",
      output: "Anonymous case token",
      score: 92,
      colour: "cyan"
    },
    {
      stage: "Evidence vault",
      icon: "🔐",
      control: "Photos, GPS, files, documents, audio, and notes are hashed, timestamped, and access-controlled.",
      output: "Protected evidence record",
      score: 86,
      colour: "blue"
    },
    {
      stage: "Independent triage",
      icon: "⚖️",
      control: "A non-political review team separates credible reports from duplicates, errors, or malicious reports.",
      output: "Triage decision",
      score: 78,
      colour: "violet"
    },
    {
      stage: "Anti-retaliation shield",
      icon: "🛡️",
      control: "Reporter and engineer protection pathway blocks dismissal, harassment, reassignment, intimidation, or legal threats.",
      output: "Protection order route",
      score: 84,
      colour: "green"
    },
    {
      stage: "Witness pathway",
      icon: "👥",
      control: "High-risk reporters are referred to witness protection and secure investigator communication.",
      output: "Witness safety plan",
      score: 74,
      colour: "orange"
    },
    {
      stage: "Recovery reward",
      icon: "₱",
      control: "Verified information leading to recovered funds can trigger a lawful reward mechanism.",
      output: "Reward eligibility review",
      score: 68,
      colour: "amber"
    },
    {
      stage: "Public tracking",
      icon: "📊",
      control: "Non-sensitive case status is published so reports do not disappear inside bureaucracy.",
      output: "Public complaint outcome",
      score: 81,
      colour: "teal"
    }
  ],
  complaintOutcomes: [
    {
      outcome: "Received",
      meaning: "Report is safely stored and assigned a case token.",
      publicStatus: "Visible",
      colour: "info"
    },
    {
      outcome: "Under triage",
      meaning: "Independent reviewers are checking credibility, duplication, and urgency.",
      publicStatus: "Visible",
      colour: "warning"
    },
    {
      outcome: "Inspection assigned",
      meaning: "Engineer, COA observer, LGU validator, or drone team has been assigned.",
      publicStatus: "Visible",
      colour: "cyan"
    },
    {
      outcome: "Verified",
      meaning: "Evidence supports further audit, payment hold, recovery, or legal review.",
      publicStatus: "Visible without sensitive details",
      colour: "success"
    },
    {
      outcome: "Rejected with reason",
      meaning: "Report was not supported, duplicated, outside scope, or malicious.",
      publicStatus: "Visible with non-sensitive reason",
      colour: "danger"
    },
    {
      outcome: "Resolved",
      meaning: "Corrective action, recovery, inspection, or public finding has been completed.",
      publicStatus: "Visible",
      colour: "green"
    }
  ],
  retaliationSignals: [
    {
      signal: "Engineer reassigned after reporting",
      severity: 88,
      evidence: "Personnel action follows protected report.",
      action: "Open anti-retaliation review."
    },
    {
      signal: "Reporter threatened or harassed",
      severity: 94,
      evidence: "Messages, calls, visits, workplace intimidation, or community pressure.",
      action: "Escalate to protection pathway."
    },
    {
      signal: "Complaint disappears without status",
      severity: 81,
      evidence: "No case token, no audit assignment, no public update.",
      action: "Require independent complaint review."
    },
    {
      signal: "False administrative case filed",
      severity: 86,
      evidence: "Disciplinary complaint appears after disclosure.",
      action: "Freeze retaliation action pending review."
    },
    {
      signal: "Identity exposed internally",
      severity: 91,
      evidence: "Protected reporter identity leaked or shared beyond authorised users.",
      action: "Audit access logs and sanction breach."
    },
    {
      signal: "Witness pressured to withdraw",
      severity: 89,
      evidence: "Withdrawal follows pressure, inducement, threat, or coercion.",
      action: "Trigger witness-protection review."
    }
  ],
  rewardRules: [
    "Reward eligibility requires verified evidence.",
    "Reward should depend on actual recovery or prevention of loss.",
    "False or malicious reports are excluded.",
    "Reporter identity must remain protected.",
    "Reward approval should be independent of the agency being reported.",
    "Reward status should be tracked without exposing the reporter."
  ],
  protectionFlow: [
    "Submit anonymous report",
    "Generate case token",
    "Hash and timestamp evidence",
    "Classify risk to reporter",
    "Route to independent triage",
    "Assign engineer or audit validation",
    "Trigger anti-retaliation shield if needed",
    "Refer to witness protection when risk is high",
    "Track outcome publicly without exposing identity",
    "Assess reward eligibility after verified recovery"
  ],
  dueProcess:
    "The system must protect reporters while also screening false reports. Every complaint should separate allegation, evidence, verification status, outcome, and appeal route."
};

const whistleblowerProtectionCases = [
  {
    caseId: "WB-2026-00482",
    reporter: "Anonymous engineer",
    reportType: "False completion report",
    project: "Bulacan River Wall",
    evidence: 82,
    retaliationRisk: 88,
    triage: 76,
    protection: 91,
    recoveryPotential: 2300,
    status: "Protection pathway active",
    colour: "danger",
    action: "Open anti-retaliation shield and field inspection"
  },
  {
    caseId: "WB-2026-00531",
    reporter: "COA staff",
    reportType: "Payment before validation",
    project: "Pampanga Drainage Grid",
    evidence: 74,
    retaliationRisk: 79,
    triage: 72,
    protection: 84,
    recoveryPotential: 1180,
    status: "Independent review",
    colour: "warning",
    action: "Preserve vouchers and inspect site"
  },
  {
    caseId: "WB-2026-00604",
    reporter: "Citizen",
    reportType: "Ghost project or wrong location",
    project: "Iloilo Urban Drainage",
    evidence: 61,
    retaliationRisk: 42,
    triage: 68,
    protection: 58,
    recoveryPotential: 320,
    status: "Inspection assigned",
    colour: "info",
    action: "Validate GPS and citizen photos"
  },
  {
    caseId: "WB-2026-00649",
    reporter: "LGU officer",
    reportType: "Substandard work",
    project: "Leyte Coastal Barrier",
    evidence: 66,
    retaliationRisk: 71,
    triage: 70,
    protection: 75,
    recoveryPotential: 760,
    status: "Witness review",
    colour: "violet",
    action: "Review material tests and protect source"
  },
  {
    caseId: "WB-2026-00712",
    reporter: "Community monitor",
    reportType: "Persistent flooding after completion",
    project: "Davao Riverbank Works",
    evidence: 54,
    retaliationRisk: 28,
    triage: 52,
    protection: 45,
    recoveryPotential: 80,
    status: "Public tracking",
    colour: "success",
    action: "Post-storm impact validation"
  }
];

const whistleblowerOutcomeTimeline = [
  { month: "Jan", reports: 1200, protected: 180, inspected: 90, resolved: 42, recovered: 12 },
  { month: "Feb", reports: 2100, protected: 310, inspected: 170, resolved: 96, recovered: 24 },
  { month: "Mar", reports: 3400, protected: 520, inspected: 310, resolved: 190, recovered: 38 },
  { month: "Apr", reports: 4700, protected: 690, inspected: 480, resolved: 330, recovered: 51 },
  { month: "May", reports: 5300, protected: 780, inspected: 610, resolved: 470, recovered: 63 },
  { month: "Jun", reports: 6100, protected: 940, inspected: 780, resolved: 620, recovered: 78 }
];

const protectionTrustRadar = [
  { criterion: "Anonymity", current: 72, target: 95 },
  { criterion: "Witness safety", current: 58, target: 90 },
  { criterion: "Anti-retaliation", current: 49, target: 92 },
  { criterion: "Independent review", current: 63, target: 88 },
  { criterion: "Reward fairness", current: 41, target: 84 },
  { criterion: "Public tracking", current: 66, target: 91 },
  { criterion: "Evidence security", current: 70, target: 96 }
];

const assetRecoveryOperatingModel = {
  title: "Aggressive Asset Recovery Engine",
  principle:
    "Punishment is not enough. Stolen flood-control money must be traced, frozen, forfeited, recovered, and returned to public protection.",
  purpose:
    "This module converts corruption findings into a recovery-first operating system. It links suspicious payments, contractor bonds, bank accounts, properties, tax records, lifestyle checks, beneficial ownership, relatives, shell companies, and international asset trails into one legal and financial recovery workflow.",
  policyRule:
    "No accountability strategy is complete until public money is recovered.",
  recoveryTools: [
    "Bank account freezing.",
    "Civil forfeiture.",
    "Contractor bond seizure.",
    "Property attachment.",
    "Tax audits.",
    "Lifestyle checks.",
    "International asset tracing.",
    "Plea bargains only if they return money and identify higher-level protectors."
  ],
  legallyJustifiedScope: [
    "Officials connected to the issue.",
    "DPWH officials and district engineering offices.",
    "Lawmakers when evidence supports inquiry.",
    "Contractors and subcontractors.",
    "Procurement officers.",
    "Inspection and payment-certification officers.",
    "Relatives and related entities when legally justified.",
    "Beneficial owners, shell firms, nominees, and asset holders."
  ],
  recoveryStages: [
    {
      stage: "Trace",
      title: "Follow the payment trail",
      icon: "🔎",
      control: "Connect contract payments, vouchers, bank alerts, ownership links, and asset registries.",
      output: "Money-flow graph",
      score: 74,
      colour: "cyan"
    },
    {
      stage: "Freeze",
      title: "Stop dissipation of assets",
      icon: "🧊",
      control: "Request lawful bank account freezes, payment holds, bond holds, and asset preservation.",
      output: "Freeze order pathway",
      score: 82,
      colour: "blue"
    },
    {
      stage: "Forfeit",
      title: "Use civil forfeiture and property attachment",
      icon: "⚖️",
      control: "Attach properties, vehicles, bank assets, corporate interests, and suspicious holdings.",
      output: "Forfeiture case bundle",
      score: 66,
      colour: "violet"
    },
    {
      stage: "Audit wealth",
      title: "Tax and lifestyle checks",
      icon: "🏛️",
      control: "Compare lawful income, declared assets, contracts, lifestyle, relatives, and beneficial ownership.",
      output: "Unexplained wealth review",
      score: 71,
      colour: "orange"
    },
    {
      stage: "Recover",
      title: "Return money to public protection",
      icon: "₱",
      control: "Recover overpayments, seize bonds, settle only with return of money and higher-level naming.",
      output: "Recovered funds dashboard",
      score: 58,
      colour: "green"
    },
    {
      stage: "Rebuild",
      title: "Recycle recovered funds into verified flood protection",
      icon: "🌊",
      control: "Redirect recovered money into audited flood-risk, drainage, maintenance, and climate-resilience works.",
      output: "Public reinvestment ledger",
      score: 64,
      colour: "teal"
    }
  ],
  recoveryFlow: [
    "Open suspicious project case",
    "Preserve contracts, vouchers, and BOQ files",
    "Map payments to bank, property, tax, and ownership records",
    "Check contractor bonds and unpaid claims",
    "Run legally justified lifestyle checks",
    "Freeze bank accounts or assets where evidence supports it",
    "Pursue civil forfeiture and property attachment",
    "Trace international assets when needed",
    "Accept plea bargains only with money return and higher-level disclosure",
    "Publish recovered amount and reinvestment status"
  ],
  decisionRoutes: [
    {
      route: "Immediate freeze",
      threshold: "Payment-before-proof, ghost-project signal, asset-flight risk, or falsified completion evidence.",
      action: "Freeze remaining payments, preserve bank and asset trail, and open recovery review.",
      colour: "danger"
    },
    {
      route: "Bond seizure",
      threshold: "Contractor underdelivery, substandard work, abandonment, or false certification.",
      action: "Call contractor performance bond and recover public funds.",
      colour: "warning"
    },
    {
      route: "Civil forfeiture",
      threshold: "Assets appear disproportionate to lawful income or linked to suspicious public works payments.",
      action: "File civil forfeiture or property attachment pathway.",
      colour: "info"
    },
    {
      route: "Tax and lifestyle review",
      threshold: "Lifestyle, property, corporate, or relative-linked assets require lawful explanation.",
      action: "Refer to tax, AML, and lawful lifestyle-check workflow.",
      colour: "violet"
    },
    {
      route: "Conditional plea",
      threshold: "Cooperation is useful only if funds are returned and higher-level protectors are identified.",
      action: "Allow negotiated pathway only with recovery, testimony, and verified asset disclosure.",
      colour: "success"
    }
  ],
  dueProcess:
    "All asset recovery steps must be evidence-based, legally authorised, proportionate, documented, and separated from political accusation. The system should show allegation, evidence, legal basis, uncertainty, action taken, and appeal route."
};

const assetRecoveryTargets = [
  {
    target: "NorthDelta Builders portfolio",
    suspiciousPayments: 2300,
    bankFreeze: 78,
    bondSeizure: 72,
    propertyAttachment: 64,
    taxAudit: 69,
    lifestyleCheck: 81,
    internationalTrace: 35,
    recoveryPotential: 3200,
    status: "Immediate freeze",
    colour: "danger",
    reason: "High-risk project cluster, weak ownership disclosure, repeated wins, and payment-before-proof exposure."
  },
  {
    target: "Prime Dike Corp variation orders",
    suspiciousPayments: 1180,
    bankFreeze: 62,
    bondSeizure: 66,
    propertyAttachment: 48,
    taxAudit: 61,
    lifestyleCheck: 58,
    internationalTrace: 22,
    recoveryPotential: 1450,
    status: "Bond seizure review",
    colour: "warning",
    reason: "Variation-order spike and incomplete evidence require cost recovery and procurement audit."
  },
  {
    target: "CoastalShield coastal packages",
    suspiciousPayments: 760,
    bankFreeze: 44,
    bondSeizure: 51,
    propertyAttachment: 39,
    taxAudit: 55,
    lifestyleCheck: 49,
    internationalTrace: 18,
    recoveryPotential: 820,
    status: "Enhanced recovery review",
    colour: "info",
    reason: "Medium ownership risk and incomplete technical modelling require targeted review."
  },
  {
    target: "Suspended payment pool",
    suspiciousPayments: 4100,
    bankFreeze: 86,
    bondSeizure: 74,
    propertyAttachment: 57,
    taxAudit: 63,
    lifestyleCheck: 70,
    internationalTrace: 41,
    recoveryPotential: 5200,
    status: "Preserve and recover",
    colour: "danger",
    reason: "Suspended payments can be protected immediately while evidence is consolidated."
  },
  {
    target: "Lower-risk monitored contractors",
    suspiciousPayments: 380,
    bankFreeze: 24,
    bondSeizure: 31,
    propertyAttachment: 19,
    taxAudit: 28,
    lifestyleCheck: 22,
    internationalTrace: 8,
    recoveryPotential: 210,
    status: "Monitor routinely",
    colour: "success",
    reason: "No immediate asset recovery trigger, continue standard audit and performance monitoring."
  }
];

const assetRecoveryToolMatrix = [
  { tool: "Bank account freezing", speed: 86, recovery: 78, legalComplexity: 64, deterrence: 82 },
  { tool: "Civil forfeiture", speed: 52, recovery: 91, legalComplexity: 86, deterrence: 88 },
  { tool: "Contractor bond seizure", speed: 74, recovery: 69, legalComplexity: 46, deterrence: 71 },
  { tool: "Property attachment", speed: 48, recovery: 83, legalComplexity: 78, deterrence: 84 },
  { tool: "Tax audits", speed: 61, recovery: 58, legalComplexity: 52, deterrence: 76 },
  { tool: "Lifestyle checks", speed: 57, recovery: 63, legalComplexity: 67, deterrence: 80 },
  { tool: "International asset tracing", speed: 28, recovery: 72, legalComplexity: 93, deterrence: 77 },
  { tool: "Conditional plea bargain", speed: 69, recovery: 74, legalComplexity: 71, deterrence: 66 }
];

const assetRecoveryTimeline = [
  { phase: "Case opened", fundsTraced: 12, fundsFrozen: 4, fundsRecovered: 0, legalReadiness: 28 },
  { phase: "Records preserved", fundsTraced: 28, fundsFrozen: 18, fundsRecovered: 3, legalReadiness: 42 },
  { phase: "Bank and bond review", fundsTraced: 51, fundsFrozen: 38, fundsRecovered: 14, legalReadiness: 56 },
  { phase: "Property and tax review", fundsTraced: 69, fundsFrozen: 54, fundsRecovered: 26, legalReadiness: 67 },
  { phase: "Forfeiture filed", fundsTraced: 78, fundsFrozen: 63, fundsRecovered: 44, legalReadiness: 74 },
  { phase: "Recovery order", fundsTraced: 86, fundsFrozen: 71, fundsRecovered: 62, legalReadiness: 81 },
  { phase: "Reinvestment ledger", fundsTraced: 91, fundsFrozen: 66, fundsRecovered: 78, legalReadiness: 88 }
];

const assetRecoveryRedFlags = [
  {
    flag: "Lifestyle inconsistent with lawful income",
    severity: 91,
    evidence: "Property, vehicles, travel, corporate holdings, and declared income do not align.",
    action: "Refer for lawful lifestyle, tax, and asset review."
  },
  {
    flag: "Assets held by relatives or nominees",
    severity: 86,
    evidence: "Property or company ownership appears through related persons or nominee structures.",
    action: "Map relatives and related entities where legally justified."
  },
  {
    flag: "Contractor bond available",
    severity: 74,
    evidence: "Performance bond or warranty may be callable due to underdelivery or substandard work.",
    action: "Prepare bond seizure pathway."
  },
  {
    flag: "Unexplained property purchase after payment",
    severity: 83,
    evidence: "Asset acquisition follows large public-works payment release.",
    action: "Open property attachment and civil forfeiture review."
  },
  {
    flag: "Cross-border movement signal",
    severity: 68,
    evidence: "Funds, company links, or assets appear outside national jurisdiction.",
    action: "Open international asset tracing request."
  },
  {
    flag: "Plea bargain without recovery",
    severity: 89,
    evidence: "Cooperation offers no meaningful returned funds or higher-level disclosure.",
    action: "Reject or renegotiate conditional plea terms."
  }
];

const realtimeCoaAuditOperatingModel = {
  title: "Real-Time COA Audit Operating System",
  principle:
    "The Commission on Audit should not only discover problems after funds are gone.",
  purpose:
    "This module moves audit from post-mortem review to continuous project assurance. Every flood-control project should pass pre-audit, live audit, payment audit, and post-audit gates so technical, procurement, physical, financial, and flood-performance risks are detected before public money disappears.",
  auditRule:
    "No audit clearance, no unverified payment release.",
  auditStages: [
    {
      stage: "Before project",
      title: "Pre-audit risk scoring",
      icon: "🧭",
      timing: "Before procurement or mobilisation",
      control: "Technical and procurement risk scoring.",
      evidence: "Flood-risk model, hydrology justification, BOQ, procurement plan, contractor integrity, ownership disclosure.",
      failureCaught: "Wrong project, weak design, political insertion, captured procurement, or risky contractor.",
      action: "Approve, redesign, reject insertion, or route to enhanced review.",
      score: 74,
      colour: "cyan"
    },
    {
      stage: "During project",
      title: "Live audit validation",
      icon: "📍",
      timing: "During construction",
      control: "Geotagged progress validation.",
      evidence: "Before-during-after photos, drone footage, satellite comparison, engineer reports, material-test uploads.",
      failureCaught: "Ghost project, wrong location, incomplete work, weak materials, or false progress claim.",
      action: "Continue, require correction, inspect physically, or freeze milestone.",
      score: 68,
      colour: "blue"
    },
    {
      stage: "Before payment",
      title: "Payment audit gate",
      icon: "₱",
      timing: "Before every milestone release",
      control: "Independent physical inspection.",
      evidence: "Inspection sign-off, BOQ-to-actual comparison, concrete test, steel length, sheet pile depth, payment voucher review.",
      failureCaught: "Payment before completion, overbilling, underdelivery, falsified certificate, or unsupported variation order.",
      action: "Release, hold, freeze, recover, or refer for legal review.",
      score: 82,
      colour: "orange"
    },
    {
      stage: "After completion",
      title: "Post-audit performance test",
      icon: "🌧️",
      timing: "Rainy season and post-storm period",
      control: "Flood-performance testing during rainy season.",
      evidence: "Flood-depth delta, flood-duration delta, road passability, evacuation change, household protection, maintenance logs.",
      failureCaught: "Completed project with no measurable flood reduction or weak maintenance survival.",
      action: "Accept, require repair, block repeat funding, or open impact audit.",
      score: 61,
      colour: "green"
    }
  ],
  auditFlow: [
    "Register project in ledger",
    "Run technical and procurement pre-audit",
    "Check contractor and ownership risk",
    "Validate geotagged progress during construction",
    "Compare BOQ against actual works",
    "Require independent physical inspection before payment",
    "Release, hold, freeze, or recover funds",
    "Measure flood performance after completion",
    "Publish non-sensitive audit status"
  ],
  auditDataFields: [
    "Project ID and GPS coordinates",
    "Flood-risk and hydrology justification",
    "Procurement and contractor-risk score",
    "Beneficial ownership disclosure",
    "BOQ and variation orders",
    "Geotagged photo timeline",
    "Drone and satellite validation",
    "Material test results",
    "Payment vouchers and milestone approvals",
    "Post-storm flood-performance metrics",
    "COA finding, action, and closure status"
  ],
  decisionRoutes: [
    {
      route: "Clear for next stage",
      threshold: "Evidence complete, risk acceptable, physical progress verified.",
      action: "Allow next stage with standard public ledger update.",
      colour: "success"
    },
    {
      route: "Enhanced audit",
      threshold: "Moderate risk, incomplete documentation, or public complaint cluster.",
      action: "Continue only with stronger inspection and evidence upload.",
      colour: "info"
    },
    {
      route: "Hold payment",
      threshold: "Evidence is missing or independent inspection is pending.",
      action: "Withhold milestone payment until proof is complete.",
      colour: "warning"
    },
    {
      route: "Freeze and recover",
      threshold: "Payment-before-proof, ghost signal, falsified completion, or substandard construction.",
      action: "Freeze remaining payments, preserve evidence, and open recovery/legal review.",
      colour: "danger"
    }
  ]
};

const coaAuditProjectGates = [
  {
    project: "Bulacan River Wall",
    preAudit: 42,
    liveAudit: 31,
    paymentGate: 25,
    postAudit: 18,
    paymentReleased: 72,
    status: "Freeze and inspect",
    colour: "danger",
    reason: "High payment release with weak physical validation, missing geotags, and incomplete material evidence."
  },
  {
    project: "Pampanga Drainage Grid",
    preAudit: 56,
    liveAudit: 49,
    paymentGate: 44,
    postAudit: 35,
    paymentReleased: 64,
    status: "Hold payment",
    colour: "warning",
    reason: "Variation-order and citizen complaint signals require flow-capacity and after-construction proof."
  },
  {
    project: "Cagayan Floodway",
    preAudit: 76,
    liveAudit: 70,
    paymentGate: 63,
    postAudit: 41,
    paymentReleased: 41,
    status: "Enhanced audit",
    colour: "info",
    reason: "High public urgency and acceptable evidence, but rainy-season performance still needs testing."
  },
  {
    project: "Metro Manila Pump Upgrade",
    preAudit: 84,
    liveAudit: 81,
    paymentGate: 76,
    postAudit: 52,
    paymentReleased: 58,
    status: "Operational test required",
    colour: "info",
    reason: "Strong delivery evidence, but pump stress testing and post-storm operational proof remain pending."
  },
  {
    project: "Davao Riverbank Works",
    preAudit: 79,
    liveAudit: 82,
    paymentGate: 77,
    postAudit: 73,
    paymentReleased: 73,
    status: "Clear with monitoring",
    colour: "success",
    reason: "Better evidence maturity and routine post-storm maintenance monitoring are sufficient."
  }
];

const coaAuditPulseTimeline = [
  { phase: "Design", planned: 82, completed: 64, risk: 38 },
  { phase: "Procurement", planned: 78, completed: 52, risk: 61 },
  { phase: "Mobilisation", planned: 74, completed: 58, risk: 54 },
  { phase: "Construction", planned: 86, completed: 49, risk: 76 },
  { phase: "Payment", planned: 91, completed: 42, risk: 84 },
  { phase: "Completion", planned: 72, completed: 36, risk: 69 },
  { phase: "Rainy season", planned: 68, completed: 28, risk: 73 }
];

const coaAuditEvidenceMaturity = [
  { item: "Technical design", before: 58, realtime: 82 },
  { item: "Procurement file", before: 44, realtime: 76 },
  { item: "Geotagged progress", before: 31, realtime: 79 },
  { item: "Physical inspection", before: 38, realtime: 84 },
  { item: "Payment proof", before: 46, realtime: 88 },
  { item: "Storm impact", before: 24, realtime: 67 },
  { item: "Public status", before: 19, realtime: 74 }
];

const coaAuditAlerts = [
  {
    alert: "Payment requested before independent inspection",
    severity: 91,
    evidence: "Payment voucher exists but physical validation remains incomplete.",
    action: "Hold payment and assign field inspection."
  },
  {
    alert: "Geotagged progress missing",
    severity: 86,
    evidence: "Before or during photos are absent, weak, duplicated, or not GPS-linked.",
    action: "Require geotagged evidence and satellite check."
  },
  {
    alert: "Variation order not technically justified",
    severity: 78,
    evidence: "Cost change exists without engineering rationale or BOQ reconciliation.",
    action: "Route to procurement and engineering audit."
  },
  {
    alert: "Post-storm performance not measured",
    severity: 73,
    evidence: "Project marked complete but flood-depth and duration outcomes are unknown.",
    action: "Open rainy-season performance audit."
  },
  {
    alert: "Material-test result missing",
    severity: 84,
    evidence: "Concrete, steel, sheet pile, or drainage-capacity tests are incomplete.",
    action: "Block structural milestone release."
  }
];



function App() {
  const [activeModule, setActiveModule] = useState(reformModules[0]);
  const [selectedProject, setSelectedProject] = useState(projectData[0]);
  const [dark, setDark] = useState(true);
  const [query, setQuery] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [reportSubmitted, setReportSubmitted] = useState(false);
  const [briefProject, setBriefProject] = useState(projectData[0]);
  const [modalModule, setModalModule] = useState(null);
  const [workflow, setWorkflow] = useState(null);
  const [lastExport, setLastExport] = useState(null);
  const [activeMapLayer, setActiveMapLayer] = useState(mapLayers[0]);
  const [selectedMapProject, setSelectedMapProject] = useState(realisticMapProjects[0]);
  const [registryRows, setRegistryRows] = useState([]);
  const [registryQuery, setRegistryQuery] = useState("");
  const [registryLoaded, setRegistryLoaded] = useState(false);
  const [activeRole, setActiveRole] = useState(roleCommandProfiles[0]);
  const [coAnalystQuestion, setCoAnalystQuestion] = useState(coAnalystPrompts[0].question);
  const [coAnalystAnswer, setCoAnalystAnswer] = useState(null);
  const [activeConstellationNode, setActiveConstellationNode] = useState(riskConstellationNodes[0]);
  const [activeScenario, setActiveScenario] = useState(constellationScenarios[0]);
  const [activeTwinStage, setActiveTwinStage] = useState(floodTwinStages[0]);
  const [activeTwinScenario, setActiveTwinScenario] = useState(digitalTwinScenarios[0]);
  const [activeHeatRegion, setActiveHeatRegion] = useState(accountabilityRegions[0]);
  const [activeTower, setActiveTower] = useState(observatory3DTowers[0]);
  const [active3DSignal, setActive3DSignal] = useState(observatory3DSignals[0]);

  const totalBudget = projectData.reduce((s, p) => s + p.budget, 0);
  const highRisk = projectData.filter((p) => p.risk >= 70).length;
  const avgIntegrity = Math.round(
    contractors.reduce((s, c) => s + c.integrity, 0) / contractors.length
  );
  const selectedScore = scoreProject(selectedProject);
  const ActiveIcon = activeModule.icon;

  const filteredProjects = useMemo(() => {
    const q = query.toLowerCase();
    return projectData.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.province.toLowerCase().includes(q) ||
        p.region.toLowerCase().includes(q) ||
        p.contractor.toLowerCase().includes(q) ||
        p.status.toLowerCase().includes(q)
    );
  }, [query]);

  const radarData = [
    { subject: "Risk", A: selectedProject.risk, fullMark: 100 },
    { subject: "Urgency", A: selectedProject.urgency, fullMark: 100 },
    { subject: "Evidence", A: selectedProject.maturity, fullMark: 100 },
    { subject: "Completion", A: selectedProject.completion, fullMark: 100 },
    { subject: "Impact", A: selectedProject.impact, fullMark: 100 }
  ];

  const briefScore = scoreProject(briefProject);

  function launchWorkflow(type, project = selectedProject) {
    const score = scoreProject(project);

    const workflowMap = {
      freeze: {
        title: "Payment Freeze Review",
        icon: Siren,
        summary:
          "This workflow blocks further payment release until geotagged evidence, engineering inspection, and audit review are completed.",
        steps: [
          "Lock pending payment milestones",
          "Request full bill of quantities and variation orders",
          "Require geotagged before-during-after evidence",
          "Assign independent engineering inspection",
          "Prepare payment-release or recovery recommendation"
        ],
        section: "#ledger"
      },
      inspect: {
        title: "Field Inspection Mission",
        icon: Satellite,
        summary:
          "This workflow assigns a technical inspection team to verify whether the project exists, matches design, and protects the community.",
        steps: [
          "Create field inspection order",
          "Assign engineer, LGU validator, drone operator, and COA observer",
          "Collect GPS, drone, photo, and material-test evidence",
          "Compare actual work against design and BOQ",
          "Update project ledger and public trust score"
        ],
        section: "#ledger"
      },
      brief: {
        title: "Ministerial Briefing Workflow",
        icon: FileText,
        summary:
          "This workflow converts project evidence into a decision-ready briefing for leadership, auditors, and public accountability.",
        steps: [
          "Summarise issue and public-safety urgency",
          "List current evidence and uncertainty",
          "Show policy options and legal risks",
          "Recommend action based on decision-risk score",
          "Export briefing for decision-makers"
        ],
        section: "#briefing"
      },
      recover: {
        title: "Asset Recovery Workflow",
        icon: Scale,
        summary:
          "This workflow traces possible recoverable funds through suspended payments, bonds, civil forfeiture, AML review, and tax action.",
        steps: [
          "Map payment trail and responsible parties",
          "Identify contractor bonds and unpaid claims",
          "Refer financial flows for AML and tax review",
          "Prepare civil recovery bundle",
          "Track recovered funds in public dashboard"
        ],
        section: "#warroom"
      },
      whistleblower: {
        title: "Protected Disclosure Workflow",
        icon: LockKeyhole,
        summary:
          "This workflow protects reporters while preserving useful evidence for independent triage and investigation.",
        steps: [
          "Generate anonymous case token",
          "Hash and store submitted evidence",
          "Route report to independent triage",
          "Assess retaliation risk",
          "Link verified complaint to project ledger"
        ],
        section: "#whistleblower"
      },
      export: {
        title: "Open Data Export Workflow",
        icon: Download,
        summary:
          "This workflow prepares machine-readable public data for journalists, citizens, universities, and civil society.",
        steps: [
          "Select dataset",
          "Remove sensitive personal data",
          "Attach metadata and timestamp",
          "Generate public CSV or JSON",
          "Publish download and API endpoint"
        ],
        section: "#publicportal"
      }
    };

    const selectedWorkflow = workflowMap[type] || workflowMap.brief;

    setSelectedProject(project);
    setBriefProject(project);
    setWorkflow({
      ...selectedWorkflow,
      project,
      score,
      token: `FIC-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 90000) + 10000)}`
    });
  }

  function exportBriefing(project = briefProject) {
    const score = scoreProject(project);
    const content = `aAidea Flood Integrity Command Studio
Generated Briefing

Project: ${project.name}
Province: ${project.province}
Region: ${project.region}
Contractor: ${project.contractor}
Budget: PHP ${project.budget}M
Decision-risk score: ${score}/100
Recommended action: ${decisionLabel(score)}

Issue:
The project requires evidence-based review because financial, engineering, and public-safety indicators show a need for independent validation.

Current evidence:
Completion: ${project.completion}%
Evidence maturity: ${project.maturity}%
Flood-impact score: ${project.impact}%
Policy urgency: ${project.urgency}%
Corruption risk: ${project.risk}%

Red flags:
${project.redFlags.map((x) => "- " + x).join("\\n")}

Recommended next steps:
1. Require geotagged evidence.
2. Conduct independent engineering inspection.
3. Review payment trail and variation orders.
4. Publish ledger update.
5. Decide whether to proceed, freeze, recover, or prosecute.
`;

    downloadTextFile(`${project.name.replaceAll(" ", "_")}_briefing.txt`, content);
    setLastExport(`${project.name} briefing exported`);
  }

  function parseCsvLine(line) {
    const result = [];
    let current = "";
    let insideQuotes = false;

    for (let i = 0; i < line.length; i++) {
      const char = line[i];

      if (char === '"' && line[i + 1] === '"') {
        current += '"';
        i++;
      } else if (char === '"') {
        insideQuotes = !insideQuotes;
      } else if (char === "," && !insideQuotes) {
        result.push(current);
        current = "";
      } else {
        current += char;
      }
    }

    result.push(current);
    return result;
  }

  function parseCsv(text) {
    const lines = text.split(/\r?\n/).filter(Boolean);
    if (lines.length < 2) return [];

    const headers = parseCsvLine(lines[0]).map((h) => h.trim());

    return lines.slice(1).map((line) => {
      const values = parseCsvLine(line);
      const row = {};
      headers.forEach((h, i) => {
        row[h] = values[i] || "";
      });
      return row;
    });
  }

  async function loadRegistryCsv() {
    try {
      const res = await fetch("/data/flood_control_projects_registry.csv");
      if (!res.ok) {
        throw new Error("Registry CSV not found in public/data.");
      }

      const csvText = await res.text();
      const rows = parseCsv(csvText);
      setRegistryRows(rows);
      setRegistryLoaded(true);
      setLastExport(`Loaded ${rows.length.toLocaleString()} registry records`);
      scrollToSection("#registry");
    } catch (err) {
      setWorkflow({
        title: "Registry CSV not found",
        icon: Database,
        summary:
          "The app could not find public/data/flood_control_projects_registry.csv. Create or copy the registry CSV into the public/data folder, then reload.",
        project: selectedProject,
        score: scoreProject(selectedProject),
        token: "FIC-REGISTRY-MISSING",
        section: "#registry",
        steps: [
          "Create the public/data folder.",
          "Copy flood_control_projects_registry.csv into public/data.",
          "Restart npm run dev.",
          "Click Load Registry again."
        ]
      });
    }
  }

  function handleRegistryUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const rows = parseCsv(String(reader.result || ""));
      setRegistryRows(rows);
      setRegistryLoaded(true);
      setLastExport(`Uploaded ${rows.length.toLocaleString()} registry records`);
      scrollToSection("#registry");
    };
    reader.readAsText(file);
  }

  const filteredRegistryRows = registryRows.filter((row) => {
    const q = registryQuery.toLowerCase();
    return Object.values(row).join(" ").toLowerCase().includes(q);
  });

  function generateCoAnalystAnswer(prompt = coAnalystQuestion) {
    const lower = prompt.toLowerCase();
    const project = selectedProject;
    const score = scoreProject(project);
    const mapProject =
      realisticMapProjects.find((x) => x.project === project.name) || selectedMapProject;

    let title = "Flood Integrity Co-Analyst Response";
    let section = "#ledger";
    let bullets = [];
    let recommendation = "";

    if (lower.includes("risk") || lower.includes("high")) {
      title = `Why ${project.name} is high risk`;
      section = "#ledger";
      bullets = [
        `Decision-risk score is ${score}/100, based on corruption risk, urgency, evidence maturity, completion, and impact.`,
        `Current project risk is ${project.risk}/100 and evidence maturity is ${project.maturity}/100.`,
        `Completion is ${project.completion}%, while flood-impact score is ${project.impact}/100.`,
        `Key red flags include: ${project.redFlags.join("; ")}.`
      ];
      recommendation = score >= 78
        ? "Freeze further payment, require geotagged proof, and launch independent field inspection."
        : score >= 62
        ? "Conduct independent engineering audit before additional payment."
        : "Continue with live audit and public evidence monitoring.";
    } else if (lower.includes("evidence") || lower.includes("missing")) {
      title = `Evidence gaps for ${project.name}`;
      section = "#forensics";
      bullets = [
        "The strongest missing-evidence categories are usually drone footage, satellite confirmation, material tests, and after-construction photos.",
        `Forensic evidence readiness currently ranges from ${Math.min(...forensicEvidenceTypes.map((x) => x.readiness))}% to ${Math.max(...forensicEvidenceTypes.map((x) => x.readiness))}%.`,
        `The weakest evidence type is ${forensicEvidenceTypes.sort((a, b) => a.readiness - b.readiness)[0].type}.`,
        "Evidence should be timestamped, GPS-linked, hashed, source-labelled, and connected to the project ledger."
      ];
      recommendation = "Launch the field inspection workflow and create an evidence chain-of-custody record before legal escalation.";
    } else if (lower.includes("contractor") || lower.includes("ownership")) {
      title = "Most suspicious contractor and ownership patterns";
      section = "#ownership";
      const highest = ownershipEntities.sort((a, b) => b.risk - a.risk)[0];
      bullets = [
        `${highest.contractor} has the highest ownership/procurement risk score at ${highest.risk}/100.`,
        `Beneficial ownership status: ${highest.beneficialOwner}. Disclosure score: ${highest.disclosureScore}/100.`,
        `Main flags: ${highest.flags.join("; ")}.`,
        "Shared addresses, related companies, repeat wins, incomplete ownership disclosure, and variation-order spikes should be investigated together."
      ];
      recommendation = "Require verified beneficial ownership disclosure, subcontractor mapping, capacity review, and conflict-of-interest screening.";
    } else if (lower.includes("freeze") || lower.includes("payment")) {
      title = `Payment freeze recommendation for ${project.name}`;
      section = "#warroom";
      bullets = [
        `Risk score: ${score}/100.`,
        `Project risk: ${project.risk}/100. Evidence maturity: ${project.maturity}/100.`,
        "Payment should be frozen when physical proof is weaker than payment progress, or when contractor, ownership, and evidence red flags converge.",
        "Emergency works may continue only after independent technical validation."
      ];
      recommendation = score >= 78
        ? "Freeze payment now and require drone, satellite, material-test, and COA validation."
        : "Do not impose a blanket freeze, use live audit and payment-gate controls.";
    } else if (lower.includes("legal") || lower.includes("case") || lower.includes("prosecution")) {
      title = `Legal pathway for ${project.name}`;
      section = "#legalcase";
      const best = legalCaseTypes.sort((a, b) => b.readiness - a.readiness)[0];
      bullets = [
        `The strongest immediate pathway is ${best.type}, readiness ${best.readiness}%.`,
        "Administrative and civil recovery routes may move faster than criminal prosecution when payment records and duty assignments are clear.",
        "Criminal referral needs stronger proof of intent, conspiracy, false documents, money trail, and beneficial ownership links.",
        "Due process must separate allegation, evidence, uncertainty, finding, and recommendation."
      ];
      recommendation = "Start with legal triage, preserve chain of custody, verify physical evidence, then choose administrative, civil recovery, criminal, or blacklisting pathway.";
    } else if (lower.includes("budget") || lower.includes("2027")) {
      title = "2027 budget redesign recommendation";
      section = "#budgetsim";
      bullets = [
        "Future flood-control funding should be ranked by flood hazard, exposure, poverty vulnerability, food-security risk, climate adaptation value, cost-benefit, and maintenance feasibility.",
        "Regions with high flood risk but low old allocation should receive higher risk-based funding.",
        "Regions with high political insertion risk should be audited before expansion.",
        "Maintenance-first funding should be prioritised where drainage blockage, siltation, or pump failure is the main cause of flooding."
      ];
      recommendation = "Use the risk-based allocation model and require technical justification, ownership disclosure, geotagged evidence readiness, and measurable flood-impact targets.";
    } else if (lower.includes("citizen") || lower.includes("public")) {
      title = "What citizens should verify";
      section = "#publicportal";
      bullets = [
        "Citizens can verify whether the project exists at the published GPS location.",
        "They can check public signage, visible completion, flooding after completion, early damage, blocked drainage, and wrong-location claims.",
        "Citizen reports should be GPS-linked, photo-supported, case-tokened, and publicly tracked to resolution.",
        "The public portal should show whether each report was received, verified, inspected, resolved, rejected with explanation, or reopened."
      ];
      recommendation = "Use the Public Portal and protected reporting workflow to connect citizen evidence to the project ledger.";
    } else if (lower.includes("maintenance") || lower.includes("storm")) {
      title = "Maintenance and post-storm evidence needed";
      section = "#maintenance";
      bullets = [
        "Completion is not enough, the project must reduce flood depth, flood duration, road closures, evacuations, and losses during real storm events.",
        "Required evidence includes maintenance plan, inspection schedule, desilting records, pump stress test, post-typhoon damage report, and rainfall-normalised flood outcomes.",
        "Drainage and pumping projects need operational testing, not only construction photos.",
        "Projects damaged within 12 months should trigger forensic quality review."
      ];
      recommendation = "Require maintenance budget, post-storm inspection, and measurable flood-performance reporting before repeat funding.";
    } else {
      title = "General flood-control integrity analysis";
      section = "#blueprint";
      bullets = [
        "The strongest solution combines transparency, independent engineering audit, real-time COA monitoring, beneficial ownership disclosure, contractor blacklisting, asset recovery, whistleblower protection, and AI-assisted anomaly detection.",
        "The app should help answer both who stole the money and how the system can prevent hidden theft in the future.",
        "Every project should be linked to location, contractor, budget, evidence, audit status, public complaints, payment releases, and flood-impact outcomes."
      ];
      recommendation = "Open the Reform Blueprint and use the role-based command centre to route the issue to the correct actor.";
    }

    const response = {
      title,
      question: prompt,
      project: project.name,
      section,
      bullets,
      recommendation,
      score,
      timestamp: new Date().toLocaleString()
    };

    setCoAnalystAnswer(response);
  }

  function exportDataset(name) {
    let content = "";

    if (name.includes("Project ledger")) {
      content = [
        "name,province,region,budget,risk,urgency,maturity,completion,impact,contractor,status",
        ...projectData.map(
          (p) =>
            `${p.name},${p.province},${p.region},${p.budget},${p.risk},${p.urgency},${p.maturity},${p.completion},${p.impact},${p.contractor},${p.status}`
        )
      ].join("\\n");
    } else if (name.includes("Contractor")) {
      content = [
        "name,wins,budget,integrity,variation,ownership,quality,recommended_action",
        ...contractors.map(
          (c) =>
            `${c.name},${c.wins},${c.budget},${c.integrity},${c.variation},${c.ownership},${c.quality},"${c.action}"`
        )
      ].join("\\n");
    } else if (name.includes("Recovery")) {
      content = [
        "source,amount_million_php,confidence",
        ...recoveryItems.map((r) => `${r.source},${r.amount},${r.confidence}`)
      ].join("\\n");
    } else {
      content = `dataset,item,value
${name},generated_by,aAidea Flood Integrity Command Studio
${name},status,demo export ready
${name},note,connect to production backend for live data`;
    }

    downloadTextFile(`${name.replaceAll(" ", "_").toLowerCase()}.csv`, content);
    setLastExport(`${name} downloaded`);
    launchWorkflow("export");
  }

  return (
    <main className={dark ? "app dark" : "app light"}>
      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="sideBrand">
          <Waves />
          <span>Flood Integrity</span>
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <a key={item.id} href={`#${item.id}`} onClick={() => setSidebarOpen(false)}>
              <Icon size={18} />
              {item.label}
            </a>
          );
        })}
      </aside>

      <button className="mobileMenu" onClick={() => setSidebarOpen(!sidebarOpen)}>
        {sidebarOpen ? <X /> : <Menu />}
      </button>

      <section id="overview" className="hero">
        <div className="heroBg"></div>

        <nav className="topbar">
          <div className="brand">
            <Waves size={28} />
            <span>aAidea Flood Integrity Command Studio</span>
          </div>

          <button className="toggle" onClick={() => setDark(!dark)}>
            {dark ? "Light mode" : "Dark mode"}
          </button>
        </nav>

        <div className="heroGrid">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="eyebrow">
              Executive anti-corruption, climate-resilience, and public-works assurance platform
            </p>

            <h1>
              Turn flood-control spending into a transparent, auditable, life-saving national system.
            </h1>

            <p className="lead">
              A comprehensive command centre covering the 18 reform suggestions: independent investigation,
              project ledger, contractor scoring, geotagged validation, AI red-flag detection, citizen audit,
              real-time COA workflows, asset recovery, and a 100-day execution plan.
            </p>

            <div className="heroActions">
              <a href="#modules" className="primary">
                Explore 18 modules <ChevronRight size={18} />
              </a>
              <a href="#ledger" className="secondary">
                Open searchable ledger
              </a>
            </div>

            <div className="heroMission glass">
              <p className="eyebrow">System mission</p>
              <p>
                Detect suspicious flood-control spending, verify whether projects exist and work,
                protect communities from flooding, recover public money, and make every peso traceable.
              </p>
            </div>

            <div className="quickLaunch">
              {[
                ["Project Ledger", "#ledger", Database],
                ["Real Registry", "#registry", Database],
                ["Geo Map", "#geomap", MapPinned],
                ["War Room", "#warroom", Gauge],
                ["Public Portal", "#publicportal", Eye],
                ["Briefing Generator", "#briefing", FileText]
              ].map(([label, href, Icon]) => (
                <a
                  key={label}
                  href={href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(href);
                  }}
                >
                  <Icon size={17} />
                  {label}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="glass commandCard"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="pulseRing">
              <div className="orb">AI</div>
            </div>

            <h3>National risk posture</h3>

            <div className="scoreBig">
              {Math.round(projectData.reduce((s, p) => s + p.risk, 0) / projectData.length)}
              <span>/100</span>
            </div>

            <p>
              Average corruption and delivery-risk signal across monitored flood-control projects.
            </p>

            <div className="miniStats">
              <div>
                <strong>₱{totalBudget.toLocaleString()}M</strong>
                <span>sample portfolio</span>
              </div>
              <div>
                <strong>{highRisk}</strong>
                <span>high-risk projects</span>
              </div>
              <div>
                <strong>{avgIntegrity}</strong>
                <span>contractor integrity avg</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="kpis">
        {[
          ["Projects in ledger", "8,421", Database],
          ["Citizen reports", "23,904", Eye],
          ["Audits triggered", "1,238", ClipboardCheck],
          ["Funds under review", "₱48.7B", AlertTriangle],
          ["Recoverable estimate", "₱11.2B", Scale],
          ["Protected households", "2.4M", ShieldCheck]
        ].map(([label, value, Icon], i) => (
          <motion.div
            className="kpi glass"
            key={label}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Icon size={22} />
            <strong>{value}</strong>
            <span>{label}</span>
          </motion.div>
        ))}
      </section>

      <section id="modules" className="section">
        <div className="sectionHead">
          <p className="eyebrow">18-suggestion operating system</p>
          <h2>One module for every reform lever</h2>
          <p>
            Each module becomes an operational screen for investigators, engineers, auditors, LGUs,
            journalists, civil society, and national decision-makers.
          </p>
        </div>

        <div className="moduleGrid">
          {reformModules.map((m) => {
            const Icon = m.icon;

            return (
              <motion.button
                className={`moduleCard glass ${activeModule.id === m.id ? "active" : ""}`}
                key={m.id}
                onClick={() => {
                  setActiveModule(m);
                  setModalModule(m);
                }}
                whileHover={{ y: -5, scale: 1.01 }}
              >
                <div className={`iconBubble ${m.theme}`}>
                  <Icon size={22} />
                </div>
                <span className="moduleId">{String(m.id).padStart(2, "0")}</span>
                <h3>{m.title}</h3>
                <p>{m.summary}</p>
                <div className="cardLink">
                  Open people, process, and technology details <ChevronRight size={15} />
                </div>
              </motion.button>
            );
          })}
        </div>

        <motion.div
          className="activePanel glass moduleDetailPanel"
          key={activeModule.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className={`iconBubble large ${activeModule.theme}`}>
            <ActiveIcon size={28} />
          </div>

          <div className="moduleDetailContent">
            <p className="eyebrow">Active module {activeModule.id}</p>
            <h2>{activeModule.title}</h2>
            <p className="moduleSummary">{activeModule.summary}</p>

            <div className="detailColumns">
              <div className="detailBox">
                <h3>People</h3>
                {activeModule.people.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>

              <div className="detailBox">
                <h3>Process</h3>
                {activeModule.process.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>

              <div className="detailBox">
                <h3>Technology</h3>
                {activeModule.technology.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>

              <div className="detailBox">
                <h3>Data sources</h3>
                {activeModule.data.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>

            <div className="actionGrid detailedActions">
              {activeModule.outputs.map((o) => (
                <span key={o}>{o}</span>
              ))}
            </div>

            <div className="moduleLinks">
              {activeModule.links.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(href);
                    if (label.toLowerCase().includes("brief") || label.toLowerCase().includes("memo")) {
                      launchWorkflow("brief");
                    } else if (label.toLowerCase().includes("report")) {
                      launchWorkflow("whistleblower");
                    } else if (label.toLowerCase().includes("recover") || label.toLowerCase().includes("asset")) {
                      launchWorkflow("recover");
                    } else if (label.toLowerCase().includes("inspect") || label.toLowerCase().includes("verification")) {
                      launchWorkflow("inspect");
                    }
                  }}
                >
                  {label} <ChevronRight size={16} />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </section>


      <section id="blueprint" className="section blueprintSection">
        <div className="sectionHead">
          <p className="eyebrow">National Reform Blueprint</p>
          <h2>Full 18-point solution architecture for flood-control accountability</h2>
          <p>
            This section converts the reform programme into an operational governance blueprint. Each point
            is linked to people, process, technology, evidence requirements, dashboard outputs, and app workflows.
          </p>
        </div>

        <div className="blueprintSummary glass">
          <div>
            <p className="eyebrow">Bottom line</p>
            <h2>Make stolen flood-control money almost impossible to hide.</h2>
            <p>
              The scandal can only be solved if flood control is treated as a life-saving climate-adaptation
              system, not a political pork-barrel pipeline.
            </p>
          </div>

          <div className="bottomLineGrid">
            {bottomLinePrinciples.slice(0, 6).map((item) => (
              <div key={item}>
                <CheckCircle2 size={17} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="commissionCommandDashboard glass">
          <div>
            <p className="eyebrow">Module 1 operational core</p>
            <h2>{commissionOperatingModel.title}</h2>
            <p>{commissionOperatingModel.purpose}</p>
          </div>

          <div className="commissionDashboardGrid">
            {[
              ["Audit scope", "2016-2026", Landmark],
              ["Investigative power", "Subpoena", Scale],
              ["Technical team", "Engineers + hydrologists", Activity],
              ["Evidence layer", "GIS + photos + audit", MapPinned],
              ["Recovery route", "Funds + assets", Database],
              ["Public output", "Project findings", Eye]
            ].map(([label, value, Icon]) => (
              <div key={label}>
                <Icon size={20} />
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>

          <div className="commissionMiniFlow">
            {commissionOperatingModel.mandate.map((item, index) => (
              <div key={item}>
                <span>{index + 1}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="freezeCommandDashboard glass">
          <div className="freezeCommandHeader">
            <div>
              <p className="eyebrow">Module 2 operational core</p>
              <h2>{riskFreezeOperatingModel.title}</h2>
              <p>{riskFreezeOperatingModel.purpose}</p>
            </div>

            <div className="freezeOrbitalBadge">
              <div className="freezeOrbitRing one"></div>
              <div className="freezeOrbitRing two"></div>
              <div className="freezeOrbitCore">
                <AlertTriangle size={30} />
                <strong>Freeze Logic</strong>
                <span>Risk-based, not blanket</span>
              </div>
            </div>
          </div>

          <div className="freezeVisualGrid">
            {freezeVisualProjects.map((item, index) => (
              <motion.div
                className={`freezeVisualCard ${item.colour}`}
                key={item.project}
                whileHover={{ y: -8, rotateX: 3, rotateY: -3 }}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06 }}
              >
                <div className="freezeVisualTop">
                  <span>{item.decision}</span>
                  <b>{item.risk}</b>
                </div>

                <h3>{item.project}</h3>
                <p>{item.reason}</p>

                <div className="freezeMiniBars">
                  <label>Risk <strong>{item.risk}</strong></label>
                  <div className="bar"><i style={{ width: `${item.risk}%` }}></i></div>

                  <label>Urgency <strong>{item.urgency}</strong></label>
                  <div className="bar"><i style={{ width: `${item.urgency}%` }}></i></div>

                  <label>Evidence <strong>{item.evidence}</strong></label>
                  <div className="bar"><i style={{ width: `${item.evidence}%` }}></i></div>

                  <label>Payment released <strong>{item.payment}%</strong></label>
                  <div className="bar"><i style={{ width: `${item.payment}%` }}></i></div>
                </div>

                <div className="freezeRedFlagCount">
                  <AlertTriangle size={16} />
                  <span>{item.redFlags} red flags detected</span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="freezeAnimatedFlow">
            {riskFreezeOperatingModel.animatedFlow.map((step, index) => (
              <motion.div
                key={step}
                className="freezeFlowStep"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05, type: "spring", stiffness: 130 }}
              >
                <span>{index + 1}</span>
                <p>{step}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="ledgerCommandDashboard glass">
          <div className="ledgerCommandHeader">
            <div>
              <p className="eyebrow">Module 3 operational core</p>
              <h2>{digitalLedgerOperatingModel.title}</h2>
              <p>{digitalLedgerOperatingModel.purpose}</p>
            </div>

            <div className="ledgerTraceCore">
              <div className="ledgerTraceRing ringA"></div>
              <div className="ledgerTraceRing ringB"></div>
              <div className="ledgerTraceRing ringC"></div>
              <div className="ledgerTraceCenter">
                <Database size={32} />
                <strong>Every Peso</strong>
                <span>Traceable</span>
              </div>
            </div>
          </div>

          <div className="ledgerLayerGrid">
            {digitalLedgerOperatingModel.ledgerLayers.map((layer, index) => (
              <motion.div
                className={`ledgerLayerCard ${layer.colour}`}
                key={layer.layer}
                whileHover={{ y: -8, rotateX: 3, rotateY: -3 }}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06 }}
              >
                <span>{index + 1}</span>
                <h3>{layer.layer}</h3>
                <p>{layer.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="ledgerRecordGrid">
            {ledgerVisualRecords.map((record, index) => (
              <motion.div
                className={`ledgerRecordCard ${record.colour}`}
                key={record.projectId}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -6 }}
                transition={{ delay: index * 0.06 }}
              >
                <div className="ledgerRecordTop">
                  <span>{record.projectId}</span>
                  <b>₱{record.contractValue}M</b>
                </div>

                <h3>{record.project}</h3>
                <p>{record.status}</p>

                <div className="ledgerRecordGps">
                  <MapPinned size={15} />
                  <span>{record.gps}</span>
                </div>

                <div className="ledgerRecordBars">
                  <label>Paid <strong>{record.paid}%</strong></label>
                  <div className="bar"><i style={{ width: `${record.paid}%` }}></i></div>

                  <label>Evidence <strong>{record.evidence}%</strong></label>
                  <div className="bar"><i style={{ width: `${record.evidence}%` }}></i></div>

                  <label>Audit score <strong>{record.audit}%</strong></label>
                  <div className="bar"><i style={{ width: `${record.audit}%` }}></i></div>
                </div>

                <div className="ledgerComplaintBadge">
                  <Eye size={15} />
                  <span>{record.complaints} citizen-linked signals</span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="ledgerTraceFlow">
            {digitalLedgerOperatingModel.traceFlow.map((step, index) => (
              <motion.div
                key={step}
                className="ledgerTraceStep"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.045, type: "spring", stiffness: 130 }}
              >
                <span>{index + 1}</span>
                <p>{step}</p>
              </motion.div>
            ))}
          </div>

          <div className="ledgerPublicDemand">
            <Users size={22} />
            <p>{digitalLedgerOperatingModel.publicDemand}</p>
          </div>
        </div>

        <div className="geoProofCommandDashboard glass">
          <div className="geoProofCommandHeader">
            <div>
              <p className="eyebrow">Module 4 operational core</p>
              <h2>{geotaggedProofOperatingModel.title}</h2>
              <p>{geotaggedProofOperatingModel.purpose}</p>
            </div>

            <div className="geoProofCore">
              <div className="geoProofScanner"></div>
              <div className="geoProofCoreInner">
                <MapPinned size={32} />
                <strong>Proof Before Pay</strong>
                <span>GPS, drone, satellite, test</span>
              </div>
            </div>
          </div>

          <div className="geoProofMilestoneGrid">
            {geotaggedProofOperatingModel.paymentMilestones.map((item, index) => (
              <motion.div
                className={`geoProofMilestoneCard ${item.colour}`}
                key={item.milestone}
                whileHover={{ y: -8, rotateX: 3, rotateY: -3 }}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06 }}
              >
                <span>{item.payment}</span>
                <h3>{item.milestone}</h3>
                <p>{item.proof}</p>
                <b>{item.status}</b>
              </motion.div>
            ))}
          </div>

          <div className="geoProofVisualGrid">
            {geotaggedProofVisualProjects.map((record, index) => (
              <motion.div
                className={`geoProofVisualCard ${record.colour}`}
                key={record.project}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -7 }}
                transition={{ delay: index * 0.06 }}
              >
                <div className="geoProofVisualTop">
                  <span>{record.milestone}</span>
                  <b>{record.decision}</b>
                </div>

                <h3>{record.project}</h3>
                <p>{record.alert}</p>

                <div className="geoProofBars">
                  <label>Photos <strong>{record.photo}%</strong></label>
                  <div className="bar"><i style={{ width: `${record.photo}%` }}></i></div>

                  <label>Drone <strong>{record.drone}%</strong></label>
                  <div className="bar"><i style={{ width: `${record.drone}%` }}></i></div>

                  <label>Satellite <strong>{record.satellite}%</strong></label>
                  <div className="bar"><i style={{ width: `${record.satellite}%` }}></i></div>

                  <label>Engineer sign-off <strong>{record.engineer}%</strong></label>
                  <div className="bar"><i style={{ width: `${record.engineer}%` }}></i></div>

                  <label>Material testing <strong>{record.material}%</strong></label>
                  <div className="bar"><i style={{ width: `${record.material}%` }}></i></div>

                  <label>Payment released <strong>{record.payment}%</strong></label>
                  <div className="bar"><i style={{ width: `${record.payment}%` }}></i></div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="geoProofEvidenceFlow">
            {geotaggedProofOperatingModel.evidenceFlow.map((step, index) => (
              <motion.div
                key={step}
                className="geoProofFlowStep"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.045, type: "spring", stiffness: 130 }}
              >
                <span>{index + 1}</span>
                <p>{step}</p>
              </motion.div>
            ))}
          </div>

          <div className="geoProofMaterialWarning">
            <AlertTriangle size={22} />
            <p>{geotaggedProofOperatingModel.materialRisk}</p>
          </div>
        </div>

        <div className="technicalBudgetCommandDashboard glass">
          <div className="technicalBudgetCommandHeader">
            <div>
              <p className="eyebrow">Module 5 operational core</p>
              <h2>{technicalBudgetOperatingModel.title}</h2>
              <p>{technicalBudgetOperatingModel.purpose}</p>
            </div>

            <div className="technicalBudgetCore">
              <div className="technicalBudgetRing ringOne"></div>
              <div className="technicalBudgetRing ringTwo"></div>
              <div className="technicalBudgetRing ringThree"></div>
              <div className="technicalBudgetCoreInner">
                <Landmark size={32} />
                <strong>Risk First</strong>
                <span>Not political insertion</span>
              </div>
            </div>
          </div>

          <div className="technicalBudgetPolicyRule">
            <AlertTriangle size={22} />
            <p>{technicalBudgetOperatingModel.policyRule}</p>
          </div>

          <div className="technicalBudgetVisualGrid">
            {technicalBudgetVisualProjects.map((item, index) => {
              const technicalScore = Math.round(
                item.floodHazard * 0.2 +
                item.exposed * 0.18 +
                item.poverty * 0.14 +
                item.foodSecurity * 0.12 +
                item.criticalInfra * 0.12 +
                item.costBenefit * 0.1 +
                item.climate * 0.09 +
                item.maintenance * 0.05
              );

              return (
                <motion.div
                  className={`technicalBudgetVisualCard ${item.colour}`}
                  key={item.area}
                  whileHover={{ y: -8, rotateX: 3, rotateY: -3 }}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06 }}
                >
                  <div className="technicalBudgetVisualTop">
                    <span>{item.decision}</span>
                    <b>{technicalScore}</b>
                  </div>

                  <h3>{item.area}</h3>
                  <p>{item.reason}</p>

                  <div className="technicalBudgetCompare">
                    <div>
                      <span>Technical score</span>
                      <strong>{technicalScore}</strong>
                    </div>
                    <div>
                      <span>Insertion risk</span>
                      <strong>{item.insertionRisk}</strong>
                    </div>
                  </div>

                  <div className="technicalBudgetBars">
                    <label>Flood hazard <strong>{item.floodHazard}</strong></label>
                    <div className="bar"><i style={{ width: `${item.floodHazard}%` }}></i></div>

                    <label>Population exposed <strong>{item.exposed}</strong></label>
                    <div className="bar"><i style={{ width: `${item.exposed}%` }}></i></div>

                    <label>Poverty vulnerability <strong>{item.poverty}</strong></label>
                    <div className="bar"><i style={{ width: `${item.poverty}%` }}></i></div>

                    <label>Food security <strong>{item.foodSecurity}</strong></label>
                    <div className="bar"><i style={{ width: `${item.foodSecurity}%` }}></i></div>

                    <label>Climate value <strong>{item.climate}</strong></label>
                    <div className="bar"><i style={{ width: `${item.climate}%` }}></i></div>

                    <label>Maintenance feasibility <strong>{item.maintenance}</strong></label>
                    <div className="bar"><i style={{ width: `${item.maintenance}%` }}></i></div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="technicalBudgetChartGrid">
            <div className="technicalBudgetChartCard">
              <h3>Risk-based model versus political allocation</h3>
              <ResponsiveContainer width="100%" height={310}>
                <RadarChart data={technicalBudgetCriteriaRadar}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="criterion" />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} />
                  <Radar name="Risk-based priority" dataKey="value" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.28} />
                  <Radar name="Political allocation signal" dataKey="political" stroke="#fb7185" fill="#fb7185" fillOpacity={0.18} />
                  <Legend />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            <div className="technicalBudgetChartCard">
              <h3>Decision routes</h3>
              <div className="technicalBudgetDecisionRouteGrid">
                {technicalBudgetOperatingModel.budgetDecisionRoutes.map((route) => (
                  <div className={`technicalBudgetDecisionRoute ${route.colour}`} key={route.route}>
                    <strong>{route.route}</strong>
                    <p>{route.action}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="technicalBudgetRerankFlow">
            {technicalBudgetOperatingModel.rerankFlow.map((step, index) => (
              <motion.div
                key={step}
                className="technicalBudgetFlowStep"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.04, type: "spring", stiffness: 130 }}
              >
                <span>{index + 1}</span>
                <p>{step}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="contractorIntegrityCoreDashboard glass">
          <div className="contractorIntegrityHeader">
            <div>
              <p className="eyebrow">Module 6 public scoring engine</p>
              <h2>{contractorIntegrityOperatingModel.title}</h2>
              <p>{contractorIntegrityOperatingModel.purpose}</p>
            </div>

            <div className="contractorIntegrityOrb">
              <div className="contractorIntegrityRing one"></div>
              <div className="contractorIntegrityRing two"></div>
              <Building2 size={34} />
              <strong>Score</strong>
              <span>Public bidding fitness</span>
            </div>
          </div>

          <div className="contractorIntegrityPrinciple">
            <Siren size={21} />
            <p>
              Any contractor with repeated red flags should be suspended from bidding. Temporary suspension
              and blacklisting promises should become a permanent contractor integrity system.
            </p>
          </div>

          <div className="contractorScorecardGrid">
            {contractorIntegrityScorecards.map((item, index) => (
              <motion.div
                className={`contractorScorecard ${item.colour}`}
                key={item.contractor}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8, rotateX: 3, rotateY: -3 }}
                transition={{ delay: index * 0.06 }}
              >
                <div className="contractorScoreTop">
                  <span>{item.decision}</span>
                  <b>{item.score}</b>
                </div>

                <h3>{item.contractor}</h3>
                <p>{item.reason}</p>

                <div className="contractorScoreBars">
                  <label>Timely completion <strong>{item.timely}</strong></label>
                  <div className="bar"><i style={{ width: `${item.timely}%` }}></i></div>

                  <label>Quality of work <strong>{item.quality}</strong></label>
                  <div className="bar"><i style={{ width: `${item.quality}%` }}></i></div>

                  <label>Variation control <strong>{item.variation}</strong></label>
                  <div className="bar"><i style={{ width: `${item.variation}%` }}></i></div>

                  <label>Legal/COA cleanliness <strong>{Math.round((item.legal + item.coa) / 2)}</strong></label>
                  <div className="bar"><i style={{ width: `${Math.round((item.legal + item.coa) / 2)}%` }}></i></div>

                  <label>Ownership transparency <strong>{item.ownership}</strong></label>
                  <div className="bar"><i style={{ width: `${item.ownership}%` }}></i></div>

                  <label>Safety/environment <strong>{item.safety}</strong></label>
                  <div className="bar"><i style={{ width: `${item.safety}%` }}></i></div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="contractorIntegrityBands">
            {contractorIntegrityOperatingModel.scoreBands.map((band) => (
              <div className={`contractorBand ${band.colour}`} key={band.band}>
                <strong>{band.band}</strong>
                <span>{band.label}</span>
                <p>{band.action}</p>
              </div>
            ))}
          </div>
        </div>


        <div className="beneficialOwnershipCoreDashboard glass">
          <div className="beneficialOwnershipHeader">
            <div>
              <p className="eyebrow">Module 7 ownership transparency engine</p>
              <h2>{beneficialOwnershipOperatingModel.title}</h2>
              <p>{beneficialOwnershipOperatingModel.purpose}</p>
            </div>

            <div className="ownershipOrbitalCore">
              <div className="ownershipOrbit orbitA"></div>
              <div className="ownershipOrbit orbitB"></div>
              <div className="ownershipOrbit orbitC"></div>
              <Network size={34} />
              <strong>True Owner</strong>
              <span>Visible before contract</span>
            </div>
          </div>

          <div className="ownershipPublicRule">
            <ShieldCheck size={22} />
            <p>
              <strong>{beneficialOwnershipOperatingModel.principle}</strong> The public should know who truly owns
              each construction firm before any public works contract is awarded.
            </p>
          </div>

          <div className="ownershipRiskCardGrid">
            {beneficialOwnershipRiskCards.map((item, index) => (
              <motion.div
                className={`ownershipRiskCard ${item.colour}`}
                key={item.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8, rotateX: 3, rotateY: -3 }}
                transition={{ delay: index * 0.06 }}
              >
                <div className="ownershipRiskTop">
                  <span>{item.label}</span>
                  <b>{item.risk}</b>
                </div>
                <p>{item.description}</p>
                <div className="ownershipSignalBox">
                  <strong>Signal</strong>
                  <span>{item.signal}</span>
                </div>
                <div className="ownershipActionBox">
                  <strong>Action</strong>
                  <span>{item.action}</span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="ownershipVisualGrid">
            <div className="ownershipNetworkStage">
              <div className="ownershipGlow glowOne"></div>
              <div className="ownershipGlow glowTwo"></div>
              <div className="ownershipGlow glowThree"></div>

              <svg className="ownershipSvg" viewBox="0 0 100 100" preserveAspectRatio="none">
                {beneficialOwnershipNetworkEdges.map(([fromId, toId, relation, risk]) => {
                  const from = beneficialOwnershipNetworkNodes.find((n) => n.id === fromId);
                  const to = beneficialOwnershipNetworkNodes.find((n) => n.id === toId);
                  if (!from || !to) return null;

                  return (
                    <motion.line
                      key={`${fromId}-${toId}`}
                      x1={from.x}
                      y1={from.y}
                      x2={to.x}
                      y2={to.y}
                      className={risk >= 85 ? "ownershipEdgeHigh" : risk >= 75 ? "ownershipEdgeMed" : "ownershipEdgeLow"}
                      initial={{ pathLength: 0, opacity: 0 }}
                      whileInView={{ pathLength: 1, opacity: 0.8 }}
                      transition={{ duration: 1.2, delay: risk / 350 }}
                    />
                  );
                })}
              </svg>

              {beneficialOwnershipNetworkEdges.map(([fromId, toId, relation], index) => {
                const from = beneficialOwnershipNetworkNodes.find((n) => n.id === fromId);
                const to = beneficialOwnershipNetworkNodes.find((n) => n.id === toId);
                if (!from || !to) return null;
                const x = (from.x + to.x) / 2;
                const y = (from.y + to.y) / 2;

                return (
                  <motion.div
                    className="ownershipEdgeLabel"
                    key={`${fromId}-${toId}-${relation}`}
                    style={{ left: `${x}%`, top: `${y}%` }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.35 + index * 0.05 }}
                  >
                    {relation}
                  </motion.div>
                );
              })}

              {beneficialOwnershipNetworkNodes.map((node, index) => (
                <motion.div
                  key={node.id}
                  className={`ownershipNetworkNode ${node.risk >= 88 ? "danger" : node.risk >= 75 ? "warning" : "info"}`}
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
                  initial={{ opacity: 0, scale: 0.35 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.12 }}
                  transition={{ delay: index * 0.06, type: "spring", stiffness: 120 }}
                  title={`${node.type}: risk ${node.risk}`}
                >
                  <strong>{node.label}</strong>
                  <span>{node.type}</span>
                  <b>{node.risk}</b>
                </motion.div>
              ))}
            </div>

            <div className="ownershipDecisionPanel">
              <h3>Disclosure decision routes</h3>
              {beneficialOwnershipOperatingModel.decisionRoutes.map((route) => (
                <div className={`ownershipDecisionRoute ${route.colour}`} key={route.route}>
                  <strong>{route.route}</strong>
                  <span>{route.threshold}</span>
                  <p>{route.action}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="ownershipScoreTable">
            <h3>Public ownership scorecards</h3>
            <div className="recommendationTable">
              <table>
                <thead>
                  <tr>
                    <th>Contractor</th>
                    <th>Ultimate owner</th>
                    <th>Disclosure</th>
                    <th>Related firms</th>
                    <th>Subcontractors</th>
                    <th>PEP signal</th>
                    <th>Decision</th>
                  </tr>
                </thead>
                <tbody>
                  {beneficialOwnershipScorecards.map((item) => (
                    <tr key={item.contractor}>
                      <td>{item.contractor}</td>
                      <td>{item.ultimateOwner}</td>
                      <td>
                        <div className="courtReadyMini">
                          <b>{item.disclosure}%</b>
                          <div className="bar"><i style={{ width: `${item.disclosure}%` }}></i></div>
                        </div>
                      </td>
                      <td>{item.related}</td>
                      <td>{item.subcontractors}</td>
                      <td>
                        <span className={`pill ${item.pep === "High" ? "danger" : item.pep === "Medium" ? "warning" : "success"}`}>
                          {item.pep}
                        </span>
                      </td>
                      <td>{item.decision}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="ownershipFlow">
            {beneficialOwnershipOperatingModel.investigationFlow.map((step, index) => (
              <motion.div
                className="ownershipFlowStep"
                key={step}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.04, type: "spring", stiffness: 130 }}
              >
                <span>{index + 1}</span>
                <p>{step}</p>
              </motion.div>
            ))}
          </div>

          <div className="forensicActions">
            <button onClick={() => scrollToSection("#ownership")}>
              <Network size={16} />
              Open ownership engine
            </button>

            <button onClick={() => scrollToSection("#contractors")}>
              <Building2 size={16} />
              Open contractor registry
            </button>

            <button onClick={() => launchWorkflow("brief", selectedProject)}>
              <FileText size={16} />
              Generate ownership briefing
            </button>

            <button
              onClick={() => {
                const content = `Beneficial Ownership Transparency Memo

Principle:
${beneficialOwnershipOperatingModel.principle}

Purpose:
${beneficialOwnershipOperatingModel.purpose}

Hidden corruption risks:
${beneficialOwnershipOperatingModel.hiddenRiskTypes.map((x) => `- ${x}`).join("\\n")}

Required disclosures:
${beneficialOwnershipOperatingModel.requiredDisclosures.map((x) => `- ${x}`).join("\\n")}

Scorecards:
${beneficialOwnershipScorecards.map((x) => `- ${x.contractor}: disclosure ${x.disclosure}%, owner ${x.ultimateOwner}, PEP ${x.pep}, decision: ${x.decision}`).join("\\n")}

Recommendation:
Do not award public works contracts to firms without verified beneficial ownership disclosure. Route dummy corporations, political-relative links, layered subcontractors, newly created firms, and recycled-company signals to independent conflict review.
`;
                downloadTextFile("beneficial_ownership_transparency_memo.txt", content);
                setLastExport("Beneficial ownership memo downloaded");
              }}
            >
              <Download size={16} />
              Download ownership memo
            </button>
          </div>
        </div>


        <div className="coaRealtimeCoreDashboard glass">
          <div className="coaRealtimeHeader">
            <div>
              <p className="eyebrow">Module 8 real-time audit engine</p>
              <h2>{realtimeCoaAuditOperatingModel.title}</h2>
              <p>{realtimeCoaAuditOperatingModel.purpose}</p>
            </div>

            <div className="coaAuditCore">
              <div className="coaAuditRing ringOne"></div>
              <div className="coaAuditRing ringTwo"></div>
              <div className="coaAuditRing ringThree"></div>
              <ClipboardCheck size={36} />
              <strong>Live COA</strong>
              <span>Audit before money is gone</span>
            </div>
          </div>

          <div className="coaAuditRule">
            <AlertTriangle size={22} />
            <p>
              <strong>{realtimeCoaAuditOperatingModel.auditRule}</strong> Audit must happen before project approval,
              during construction, before payment, and after rainy-season performance testing.
            </p>
          </div>

          <div className="coaAuditStageGrid">
            {realtimeCoaAuditOperatingModel.auditStages.map((stage, index) => (
              <motion.div
                className={`coaAuditStageCard ${stage.colour}`}
                key={stage.stage}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8, rotateX: 3, rotateY: -3 }}
                transition={{ delay: index * 0.08 }}
              >
                <div className="coaStageTop">
                  <span>{stage.icon}</span>
                  <b>{stage.score}</b>
                </div>
                <h3>{stage.stage}</h3>
                <h4>{stage.title}</h4>
                <p>{stage.control}</p>

                <div className="coaStageDetail">
                  <strong>Timing</strong>
                  <span>{stage.timing}</span>
                </div>
                <div className="coaStageDetail">
                  <strong>Evidence</strong>
                  <span>{stage.evidence}</span>
                </div>
                <div className="coaStageDetail">
                  <strong>Failure caught</strong>
                  <span>{stage.failureCaught}</span>
                </div>
                <div className="coaStageAction">
                  <strong>{stage.action}</strong>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="coaAuditVisualGrid">
            <div className="coaAuditCommandPanel">
              <h3>Real-time audit gate status</h3>

              <div className="coaGateCards">
                {coaAuditProjectGates.map((item, index) => (
                  <motion.div
                    className={`coaGateCard ${item.colour}`}
                    key={item.project}
                    initial={{ opacity: 0, x: -18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    whileHover={{ scale: 1.02 }}
                    transition={{ delay: index * 0.06 }}
                  >
                    <div className="coaGateTop">
                      <strong>{item.project}</strong>
                      <span>{item.status}</span>
                    </div>

                    <p>{item.reason}</p>

                    <div className="coaGateBars">
                      <label>Pre-audit <b>{item.preAudit}</b></label>
                      <div className="bar"><i style={{ width: `${item.preAudit}%` }}></i></div>

                      <label>Live audit <b>{item.liveAudit}</b></label>
                      <div className="bar"><i style={{ width: `${item.liveAudit}%` }}></i></div>

                      <label>Payment gate <b>{item.paymentGate}</b></label>
                      <div className="bar"><i style={{ width: `${item.paymentGate}%` }}></i></div>

                      <label>Post-audit <b>{item.postAudit}</b></label>
                      <div className="bar"><i style={{ width: `${item.postAudit}%` }}></i></div>

                      <label>Payment released <b>{item.paymentReleased}%</b></label>
                      <div className="bar dangerBar"><i style={{ width: `${item.paymentReleased}%` }}></i></div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="coaAuditChartPanel">
              <h3>Audit pulse timeline</h3>
              <ResponsiveContainer width="100%" height={310}>
                <ComposedChart data={coaAuditPulseTimeline}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.16} />
                  <XAxis dataKey="phase" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="planned" name="Required audit control" fill="#22d3ee" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="completed" name="Completed evidence" fill="#22c55e" radius={[8, 8, 0, 0]} />
                  <Line dataKey="risk" name="Residual risk" stroke="#fb7185" strokeWidth={3} />
                </ComposedChart>
              </ResponsiveContainer>

              <h3>Evidence maturity improvement</h3>
              <ResponsiveContainer width="100%" height={310}>
                <RadarChart data={coaAuditEvidenceMaturity}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="item" />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} />
                  <Radar name="Post-mortem audit" dataKey="before" stroke="#fb7185" fill="#fb7185" fillOpacity={0.18} />
                  <Radar name="Real-time audit" dataKey="realtime" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.28} />
                  <Legend />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="coaAuditAlertGrid">
            {coaAuditAlerts.map((item, index) => (
              <motion.div
                className="coaAuditAlert"
                key={item.alert}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5 }}
                transition={{ delay: index * 0.05 }}
              >
                <div>
                  <strong>{item.alert}</strong>
                  <p>{item.evidence}</p>
                  <span>{item.action}</span>
                </div>
                <b>{item.severity}</b>
              </motion.div>
            ))}
          </div>

          <div className="coaAuditDecisionRoutes">
            {realtimeCoaAuditOperatingModel.decisionRoutes.map((route) => (
              <div className={`coaAuditRoute ${route.colour}`} key={route.route}>
                <strong>{route.route}</strong>
                <span>{route.threshold}</span>
                <p>{route.action}</p>
              </div>
            ))}
          </div>

          <div className="coaAuditFlow">
            {realtimeCoaAuditOperatingModel.auditFlow.map((step, index) => (
              <motion.div
                className="coaAuditFlowStep"
                key={step}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.04, type: "spring", stiffness: 130 }}
              >
                <span>{index + 1}</span>
                <p>{step}</p>
              </motion.div>
            ))}
          </div>

          <div className="forensicActions">
            <button onClick={() => scrollToSection("#ledger")}>
              <Database size={16} />
              Open project ledger
            </button>

            <button onClick={() => launchWorkflow("freeze", selectedProject)}>
              <Siren size={16} />
              Launch payment audit gate
            </button>

            <button onClick={() => launchWorkflow("inspect", selectedProject)}>
              <Satellite size={16} />
              Launch physical inspection
            </button>

            <button
              onClick={() => {
                const content = `Real-Time COA Audit Memo

Principle:
${realtimeCoaAuditOperatingModel.principle}

Audit rule:
${realtimeCoaAuditOperatingModel.auditRule}

Audit model:
${realtimeCoaAuditOperatingModel.auditStages.map((x) => `- ${x.stage}: ${x.control} Evidence: ${x.evidence} Action: ${x.action}`).join("\\n")}

Project audit gates:
${coaAuditProjectGates.map((x) => `- ${x.project}: ${x.status}. Pre-audit ${x.preAudit}%, live audit ${x.liveAudit}%, payment gate ${x.paymentGate}%, post-audit ${x.postAudit}%, payment released ${x.paymentReleased}%.`).join("\\n")}

Alerts:
${coaAuditAlerts.map((x) => `- ${x.alert}: severity ${x.severity}, action: ${x.action}`).join("\\n")}

Recommendation:
Make COA audit real-time by requiring technical and procurement pre-audit, geotagged live validation, independent inspection before payment, and rainy-season flood-performance testing after completion.
`;
                downloadTextFile("real_time_coa_audit_memo.txt", content);
                setLastExport("Real-time COA audit memo downloaded");
              }}
            >
              <Download size={16} />
              Download COA audit memo
            </button>
          </div>
        </div>


        <div className="assetRecoveryCoreDashboard glass">
          <div className="assetRecoveryHeader">
            <div>
              <p className="eyebrow">Module 9 asset recovery engine</p>
              <h2>{assetRecoveryOperatingModel.title}</h2>
              <p>{assetRecoveryOperatingModel.purpose}</p>
            </div>

            <div className="assetRecoveryVault">
              <div className="assetVaultRing one"></div>
              <div className="assetVaultRing two"></div>
              <div className="assetVaultRing three"></div>
              <Scale size={38} />
              <strong>Recover</strong>
              <span>Trace, freeze, forfeit, return</span>
            </div>
          </div>

          <div className="assetRecoveryRule">
            <Siren size={22} />
            <p>
              <strong>{assetRecoveryOperatingModel.policyRule}</strong> Lifestyle checks, asset tracing,
              bond seizure, forfeiture, tax review, and plea bargaining must be evidence-based and legally justified.
            </p>
          </div>

          <div className="assetRecoveryStageGrid">
            {assetRecoveryOperatingModel.recoveryStages.map((stage, index) => (
              <motion.div
                className={`assetStageCard ${stage.colour}`}
                key={stage.stage}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8, rotateX: 3, rotateY: -3 }}
                transition={{ delay: index * 0.07 }}
              >
                <div className="assetStageTop">
                  <span>{stage.icon}</span>
                  <b>{stage.score}</b>
                </div>
                <h3>{stage.stage}</h3>
                <h4>{stage.title}</h4>
                <p>{stage.control}</p>
                <div className="assetStageOutput">
                  <strong>Output</strong>
                  <span>{stage.output}</span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="assetRecoveryVisualGrid">
            <div className="assetRecoveryCommandPanel">
              <h3>Recovery target scorecards</h3>

              <div className="assetTargetGrid">
                {assetRecoveryTargets.map((item, index) => (
                  <motion.div
                    className={`assetTargetCard ${item.colour}`}
                    key={item.target}
                    initial={{ opacity: 0, x: -18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    whileHover={{ scale: 1.02 }}
                    transition={{ delay: index * 0.06 }}
                  >
                    <div className="assetTargetTop">
                      <strong>{item.target}</strong>
                      <span>{item.status}</span>
                    </div>

                    <p>{item.reason}</p>

                    <div className="assetRecoveryAmount">
                      <span>Recovery potential</span>
                      <b>₱{item.recoveryPotential.toLocaleString()}M</b>
                    </div>

                    <div className="assetBars">
                      <label>Bank freeze <b>{item.bankFreeze}</b></label>
                      <div className="bar"><i style={{ width: `${item.bankFreeze}%` }}></i></div>

                      <label>Bond seizure <b>{item.bondSeizure}</b></label>
                      <div className="bar"><i style={{ width: `${item.bondSeizure}%` }}></i></div>

                      <label>Property attachment <b>{item.propertyAttachment}</b></label>
                      <div className="bar"><i style={{ width: `${item.propertyAttachment}%` }}></i></div>

                      <label>Tax audit <b>{item.taxAudit}</b></label>
                      <div className="bar"><i style={{ width: `${item.taxAudit}%` }}></i></div>

                      <label>Lifestyle check <b>{item.lifestyleCheck}</b></label>
                      <div className="bar"><i style={{ width: `${item.lifestyleCheck}%` }}></i></div>

                      <label>International trace <b>{item.internationalTrace}</b></label>
                      <div className="bar"><i style={{ width: `${item.internationalTrace}%` }}></i></div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="assetRecoveryChartPanel">
              <h3>Recovery timeline simulator</h3>
              <ResponsiveContainer width="100%" height={320}>
                <ComposedChart data={assetRecoveryTimeline}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.16} />
                  <XAxis dataKey="phase" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="fundsTraced" name="Funds traced" fill="#22d3ee" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="fundsFrozen" name="Funds frozen" fill="#a78bfa" radius={[8, 8, 0, 0]} />
                  <Line dataKey="fundsRecovered" name="Funds recovered" stroke="#22c55e" strokeWidth={3} />
                  <Line dataKey="legalReadiness" name="Legal readiness" stroke="#f59e0b" strokeWidth={3} />
                </ComposedChart>
              </ResponsiveContainer>

              <h3>Recovery tool matrix</h3>
              <ResponsiveContainer width="100%" height={320}>
                <RadarChart data={assetRecoveryToolMatrix}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="tool" />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} />
                  <Radar name="Recovery power" dataKey="recovery" stroke="#22c55e" fill="#22c55e" fillOpacity={0.22} />
                  <Radar name="Speed" dataKey="speed" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.18} />
                  <Radar name="Legal complexity" dataKey="legalComplexity" stroke="#fb7185" fill="#fb7185" fillOpacity={0.12} />
                  <Legend />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="assetRecoveryToolsGrid">
            {assetRecoveryOperatingModel.recoveryTools.map((tool, index) => (
              <motion.div
                className="assetToolCard"
                key={tool}
                initial={{ opacity: 0, scale: 0.84 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -6 }}
                transition={{ delay: index * 0.045, type: "spring", stiffness: 130 }}
              >
                <span>{index + 1}</span>
                <p>{tool}</p>
              </motion.div>
            ))}
          </div>

          <div className="assetRecoveryAlertGrid">
            {assetRecoveryRedFlags.map((item, index) => (
              <motion.div
                className="assetRecoveryAlert"
                key={item.flag}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5 }}
                transition={{ delay: index * 0.05 }}
              >
                <div>
                  <strong>{item.flag}</strong>
                  <p>{item.evidence}</p>
                  <span>{item.action}</span>
                </div>
                <b>{item.severity}</b>
              </motion.div>
            ))}
          </div>

          <div className="assetRecoveryDecisionRoutes">
            {assetRecoveryOperatingModel.decisionRoutes.map((route) => (
              <div className={`assetRecoveryRoute ${route.colour}`} key={route.route}>
                <strong>{route.route}</strong>
                <span>{route.threshold}</span>
                <p>{route.action}</p>
              </div>
            ))}
          </div>

          <div className="assetRecoveryScope">
            <h3>Legally justified lifestyle-check and asset-tracing scope</h3>
            <div>
              {assetRecoveryOperatingModel.legallyJustifiedScope.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>

          <div className="assetRecoveryFlow">
            {assetRecoveryOperatingModel.recoveryFlow.map((step, index) => (
              <motion.div
                className="assetFlowStep"
                key={step}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.04, type: "spring", stiffness: 130 }}
              >
                <span>{index + 1}</span>
                <p>{step}</p>
              </motion.div>
            ))}
          </div>

          <div className="assetDueProcess">
            <ShieldCheck size={22} />
            <p>{assetRecoveryOperatingModel.dueProcess}</p>
          </div>

          <div className="forensicActions">
            <button onClick={() => scrollToSection("#warroom")}>
              <Gauge size={16} />
              Open recovery War Room
            </button>

            <button onClick={() => scrollToSection("#legalcase")}>
              <Scale size={16} />
              Open legal case builder
            </button>

            <button onClick={() => scrollToSection("#ownership")}>
              <Network size={16} />
              Open ownership graph
            </button>

            <button onClick={() => launchWorkflow("recover", selectedProject)}>
              <Siren size={16} />
              Launch recovery workflow
            </button>

            <button
              onClick={() => {
                const content = `Aggressive Asset Recovery Memo

Principle:
${assetRecoveryOperatingModel.principle}

Policy rule:
${assetRecoveryOperatingModel.policyRule}

Recovery tools:
${assetRecoveryOperatingModel.recoveryTools.map((x, i) => `${i + 1}. ${x}`).join("\\n")}

Legally justified scope:
${assetRecoveryOperatingModel.legallyJustifiedScope.map((x) => `- ${x}`).join("\\n")}

Recovery targets:
${assetRecoveryTargets.map((x) => `- ${x.target}: ${x.status}, suspicious payments PHP ${x.suspiciousPayments}M, recovery potential PHP ${x.recoveryPotential}M. Reason: ${x.reason}`).join("\\n")}

Red flags:
${assetRecoveryRedFlags.map((x) => `- ${x.flag}: severity ${x.severity}, action: ${x.action}`).join("\\n")}

Due process:
${assetRecoveryOperatingModel.dueProcess}

Recommendation:
Create a recovery-first system that traces money, freezes accounts, seizes contractor bonds, attaches properties, uses tax and lifestyle checks where legally justified, traces international assets, and permits plea bargains only when money is returned and higher-level protectors are identified.
`;
                downloadTextFile("aggressive_asset_recovery_memo.txt", content);
                setLastExport("Aggressive asset recovery memo downloaded");
              }}
            >
              <Download size={16} />
              Download asset recovery memo
            </button>
          </div>
        </div>


        <div className="whistleblowerShieldDashboard glass">
          <div className="whistleblowerShieldHeader">
            <div>
              <p className="eyebrow">Module 10 protection engine</p>
              <h2>{whistleblowerProtectionOperatingModel.title}</h2>
              <p>{whistleblowerProtectionOperatingModel.purpose}</p>
            </div>

            <div className="whistleblowerShieldOrb">
              <div className="shieldPulse one"></div>
              <div className="shieldPulse two"></div>
              <div className="shieldPulse three"></div>
              <LockKeyhole size={38} />
              <strong>Protected</strong>
              <span>Anonymous, safe, tracked</span>
            </div>
          </div>

          <div className="whistleblowerPolicyRule">
            <ShieldCheck size={22} />
            <p>
              <strong>{whistleblowerProtectionOperatingModel.policyRule}</strong> The system must protect honest
              engineers, COA staff, LGU officers, and citizens while screening false or malicious reports.
            </p>
          </div>

          <div className="protectionStageGrid">
            {whistleblowerProtectionOperatingModel.protectionStages.map((stage, index) => (
              <motion.div
                className={`protectionStageCard ${stage.colour}`}
                key={stage.stage}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8, rotateX: 3, rotateY: -3 }}
                transition={{ delay: index * 0.06 }}
              >
                <div className="protectionStageTop">
                  <span>{stage.icon}</span>
                  <b>{stage.score}</b>
                </div>
                <h3>{stage.stage}</h3>
                <p>{stage.control}</p>
                <div className="protectionStageOutput">
                  <strong>Output</strong>
                  <span>{stage.output}</span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="whistleblowerVisualGrid">
            <div className="whistleblowerCasesPanel">
              <h3>Protected disclosure case cards</h3>

              <div className="whistleblowerCaseGrid">
                {whistleblowerProtectionCases.map((item, index) => (
                  <motion.div
                    className={`whistleblowerCaseCard ${item.colour}`}
                    key={item.caseId}
                    initial={{ opacity: 0, x: -18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    whileHover={{ scale: 1.02 }}
                    transition={{ delay: index * 0.06 }}
                  >
                    <div className="whistleblowerCaseTop">
                      <strong>{item.caseId}</strong>
                      <span>{item.status}</span>
                    </div>

                    <h3>{item.reportType}</h3>
                    <p>{item.reporter} · {item.project}</p>

                    <div className="whistleblowerReward">
                      <span>Recovery potential</span>
                      <b>₱{item.recoveryPotential.toLocaleString()}M</b>
                    </div>

                    <div className="whistleblowerBars">
                      <label>Evidence strength <b>{item.evidence}</b></label>
                      <div className="bar"><i style={{ width: `${item.evidence}%` }}></i></div>

                      <label>Retaliation risk <b>{item.retaliationRisk}</b></label>
                      <div className="bar dangerBar"><i style={{ width: `${item.retaliationRisk}%` }}></i></div>

                      <label>Triage confidence <b>{item.triage}</b></label>
                      <div className="bar"><i style={{ width: `${item.triage}%` }}></i></div>

                      <label>Protection readiness <b>{item.protection}</b></label>
                      <div className="bar"><i style={{ width: `${item.protection}%` }}></i></div>
                    </div>

                    <button onClick={() => launchWorkflow("whistleblower", selectedProject)}>
                      {item.action}
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="whistleblowerChartsPanel">
              <h3>Protection and outcome timeline</h3>
              <ResponsiveContainer width="100%" height={320}>
                <ComposedChart data={whistleblowerOutcomeTimeline}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.16} />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="reports" name="Reports" fill="#22d3ee" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="protected" name="Protected reporters" fill="#a78bfa" radius={[8, 8, 0, 0]} />
                  <Line dataKey="resolved" name="Resolved outcomes" stroke="#22c55e" strokeWidth={3} />
                  <Line dataKey="recovered" name="Recovery-linked cases" stroke="#f59e0b" strokeWidth={3} />
                </ComposedChart>
              </ResponsiveContainer>

              <h3>Protection trust gap</h3>
              <ResponsiveContainer width="100%" height={320}>
                <RadarChart data={protectionTrustRadar}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="criterion" />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} />
                  <Radar name="Current" dataKey="current" stroke="#fb7185" fill="#fb7185" fillOpacity={0.16} />
                  <Radar name="Target" dataKey="target" stroke="#22c55e" fill="#22c55e" fillOpacity={0.22} />
                  <Legend />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="complaintOutcomeGrid">
            {whistleblowerProtectionOperatingModel.complaintOutcomes.map((item) => (
              <div className={`complaintOutcomeCard ${item.colour}`} key={item.outcome}>
                <strong>{item.outcome}</strong>
                <p>{item.meaning}</p>
                <span>{item.publicStatus}</span>
              </div>
            ))}
          </div>

          <div className="retaliationSignalGrid">
            {whistleblowerProtectionOperatingModel.retaliationSignals.map((item, index) => (
              <motion.div
                className="retaliationSignalCard"
                key={item.signal}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5 }}
                transition={{ delay: index * 0.05 }}
              >
                <div>
                  <strong>{item.signal}</strong>
                  <p>{item.evidence}</p>
                  <span>{item.action}</span>
                </div>
                <b>{item.severity}</b>
              </motion.div>
            ))}
          </div>

          <div className="protectedGroupCloud">
            <h3>People who must be protected</h3>
            <div>
              {whistleblowerProtectionOperatingModel.protectedGroups.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>

          <div className="rewardRulesPanel">
            <h3>Financial reward rules for verified recovery</h3>
            <div>
              {whistleblowerProtectionOperatingModel.rewardRules.map((item, index) => (
                <div key={item}>
                  <span>{index + 1}</span>
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="protectionFlow">
            {whistleblowerProtectionOperatingModel.protectionFlow.map((step, index) => (
              <motion.div
                className="protectionFlowStep"
                key={step}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.04, type: "spring", stiffness: 130 }}
              >
                <span>{index + 1}</span>
                <p>{step}</p>
              </motion.div>
            ))}
          </div>

          <div className="whistleblowerDueProcess">
            <Scale size={22} />
            <p>{whistleblowerProtectionOperatingModel.dueProcess}</p>
          </div>

          <div className="forensicActions">
            <button onClick={() => scrollToSection("#whistleblower")}>
              <LockKeyhole size={16} />
              Open protected intake
            </button>

            <button onClick={() => scrollToSection("#publicportal")}>
              <Eye size={16} />
              Open public outcome tracker
            </button>

            <button onClick={() => scrollToSection("#legalcase")}>
              <Scale size={16} />
              Open legal safeguards
            </button>

            <button onClick={() => launchWorkflow("whistleblower", selectedProject)}>
              <Siren size={16} />
              Launch protection workflow
            </button>

            <button
              onClick={() => {
                const content = `Whistleblower and Engineer Protection Memo

Principle:
${whistleblowerProtectionOperatingModel.principle}

Purpose:
${whistleblowerProtectionOperatingModel.purpose}

Solution needs:
${whistleblowerProtectionOperatingModel.solutionNeeds.map((x, i) => `${i + 1}. ${x}`).join("\\n")}

Protected groups:
${whistleblowerProtectionOperatingModel.protectedGroups.map((x) => `- ${x}`).join("\\n")}

Protection stages:
${whistleblowerProtectionOperatingModel.protectionStages.map((x, i) => `${i + 1}. ${x.stage}: ${x.control}. Output: ${x.output}`).join("\\n")}

Retaliation signals:
${whistleblowerProtectionOperatingModel.retaliationSignals.map((x) => `- ${x.signal}: severity ${x.severity}, action: ${x.action}`).join("\\n")}

Reward rules:
${whistleblowerProtectionOperatingModel.rewardRules.map((x, i) => `${i + 1}. ${x}`).join("\\n")}

Due process:
${whistleblowerProtectionOperatingModel.dueProcess}

Recommendation:
Build a permanent protection system for anonymous reporting, witness protection, recovery-linked rewards, anti-retaliation enforcement, independent complaint review, and public tracking of outcomes.
`;
                downloadTextFile("whistleblower_engineer_protection_memo.txt", content);
                setLastExport("Whistleblower and engineer protection memo downloaded");
              }}
            >
              <Download size={16} />
              Download protection memo
            </button>
          </div>
        </div>


        <div className="engineeringBoardDashboard glass">
          <div className="engineeringBoardHeader">
            <div>
              <p className="eyebrow">Module 11 technical independence engine</p>
              <h2>{independentEngineeringBoardOperatingModel.title}</h2>
              <p>{independentEngineeringBoardOperatingModel.purpose}</p>
            </div>

            <div className="engineeringBoardOrb">
              <div className="engOrbit ringA"></div>
              <div className="engOrbit ringB"></div>
              <div className="engOrbit ringC"></div>
              <Users size={38} />
              <strong>Independent Board</strong>
              <span>Technical decision, not pressure</span>
            </div>
          </div>

          <div className="engineeringPolicyRule">
            <Landmark size={22} />
            <p>
              <strong>{independentEngineeringBoardOperatingModel.policyRule}</strong> District engineering
              offices can remain close to implementation, but high-value technical approval must be reviewed outside
              local political pressure.
            </p>
          </div>

          <div className="boardCompositionCloud">
            <h3>National technical board composition</h3>
            <div>
              {independentEngineeringBoardOperatingModel.boardComposition.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>

          <div className="engineeringStageGrid">
            {independentEngineeringBoardOperatingModel.decisionStages.map((stage, index) => (
              <motion.div
                className={`engineeringStageCard ${stage.colour}`}
                key={stage.stage}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8, rotateX: 3, rotateY: -3 }}
                transition={{ delay: index * 0.06 }}
              >
                <div className="engineeringStageTop">
                  <span>{stage.icon}</span>
                  <b>{stage.score}</b>
                </div>
                <h3>{stage.stage}</h3>
                <p>{stage.control}</p>
                <div className="engineeringStageOutput">
                  <strong>Output</strong>
                  <span>{stage.output}</span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="engineeringBoardVisualGrid">
            <div className="engineeringReviewPanel">
              <h3>High-value project technical review cards</h3>

              <div className="engineeringReviewGrid">
                {engineeringBoardReviewProjects.map((item, index) => (
                  <motion.div
                    className={`engineeringReviewCard ${item.colour}`}
                    key={item.project}
                    initial={{ opacity: 0, x: -18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    whileHover={{ scale: 1.02 }}
                    transition={{ delay: index * 0.06 }}
                  >
                    <div className="engineeringReviewTop">
                      <strong>{item.project}</strong>
                      <span>₱{item.value.toLocaleString()}M</span>
                    </div>

                    <h3>{item.decision}</h3>
                    <p>{item.reason}</p>

                    <div className="engineeringBars">
                      <label>Local political pressure <b>{item.localPressure}</b></label>
                      <div className="bar dangerBar"><i style={{ width: `${item.localPressure}%` }}></i></div>

                      <label>Hydrology strength <b>{item.hydrology}</b></label>
                      <div className="bar"><i style={{ width: `${item.hydrology}%` }}></i></div>

                      <label>Engineering design <b>{item.design}</b></label>
                      <div className="bar"><i style={{ width: `${item.design}%` }}></i></div>

                      <label>Watershed fit <b>{item.watershed}</b></label>
                      <div className="bar"><i style={{ width: `${item.watershed}%` }}></i></div>

                      <label>Maintenance feasibility <b>{item.maintenance}</b></label>
                      <div className="bar"><i style={{ width: `${item.maintenance}%` }}></i></div>

                      <label>Panel independence <b>{item.independence}</b></label>
                      <div className="bar"><i style={{ width: `${item.independence}%` }}></i></div>
                    </div>

                    <button
                      onClick={() => {
                        const p = projectData.find((x) => x.name === item.project) || selectedProject;
                        launchWorkflow(item.decision.toLowerCase().includes("freeze") ? "freeze" : "inspect", p);
                      }}
                    >
                      Launch board review workflow
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="engineeringChartsPanel">
              <h3>Independent board decisions</h3>
              <ResponsiveContainer width="100%" height={320}>
                <ComposedChart data={engineeringBoardDecisionTrend}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.16} />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="submitted" name="Submitted" fill="#22d3ee" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="approved" name="Approved" fill="#22c55e" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="redesign" name="Redesign" fill="#f59e0b" radius={[8, 8, 0, 0]} />
                  <Line dataKey="rejected" name="Rejected" stroke="#fb7185" strokeWidth={3} />
                </ComposedChart>
              </ResponsiveContainer>

              <h3>District-only versus independent review</h3>
              <ResponsiveContainer width="100%" height={320}>
                <RadarChart data={engineeringBoardRadar}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="criterion" />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} />
                  <Radar name="District-only" dataKey="district" stroke="#fb7185" fill="#fb7185" fillOpacity={0.16} />
                  <Radar name="Independent board" dataKey="independent" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.24} />
                  <Legend />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="engineeringRouteGrid">
            {independentEngineeringBoardOperatingModel.decisionRoutes.map((route) => (
              <div className={`engineeringRouteCard ${route.colour}`} key={route.route}>
                <strong>{route.route}</strong>
                <span>{route.threshold}</span>
                <p>{route.action}</p>
              </div>
            ))}
          </div>

          <div className="engineeringControlsGrid">
            <div>
              <h3>Independence checks</h3>
              {independentEngineeringBoardOperatingModel.independenceChecks.map((item) => (
                <div className="engineeringControlLine" key={item}>
                  <ShieldCheck size={15} />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div>
              <h3>Technical review criteria</h3>
              {independentEngineeringBoardOperatingModel.technicalReviewCriteria.map((item) => (
                <div className="engineeringControlLine" key={item}>
                  <ClipboardCheck size={15} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="engineeringDecisionFlow">
            {independentEngineeringBoardOperatingModel.decisionFlow.map((step, index) => (
              <motion.div
                className="engineeringFlowStep"
                key={step}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.04, type: "spring", stiffness: 130 }}
              >
                <span>{index + 1}</span>
                <p>{step}</p>
              </motion.div>
            ))}
          </div>

          <div className="engineeringDueProcess">
            <Scale size={22} />
            <p>{independentEngineeringBoardOperatingModel.dueProcess}</p>
          </div>

          <div className="forensicActions">
            <button onClick={() => scrollToSection("#maintenance")}>
              <Activity size={16} />
              Open maintenance evidence
            </button>

            <button onClick={() => scrollToSection("#geomap")}>
              <MapPinned size={16} />
              Open geospatial proof
            </button>

            <button onClick={() => scrollToSection("#budgetsim")}>
              <BarChart3 size={16} />
              Open budget prioritisation
            </button>

            <button onClick={() => launchWorkflow("inspect", selectedProject)}>
              <Satellite size={16} />
              Launch technical review
            </button>

            <button
              onClick={() => {
                const content = `Independent Engineering Board Memo

Principle:
${independentEngineeringBoardOperatingModel.principle}

Purpose:
${independentEngineeringBoardOperatingModel.purpose}

Policy rule:
${independentEngineeringBoardOperatingModel.policyRule}

Why needed:
${independentEngineeringBoardOperatingModel.vulnerability}

Board composition:
${independentEngineeringBoardOperatingModel.boardComposition.map((x, i) => `${i + 1}. ${x}`).join("\\n")}

Decision stages:
${independentEngineeringBoardOperatingModel.decisionStages.map((x, i) => `${i + 1}. ${x.stage}: ${x.control}. Output: ${x.output}`).join("\\n")}

Decision routes:
${independentEngineeringBoardOperatingModel.decisionRoutes.map((x) => `- ${x.route}: ${x.action}`).join("\\n")}

Independence checks:
${independentEngineeringBoardOperatingModel.independenceChecks.map((x) => `- ${x}`).join("\\n")}

Technical review criteria:
${independentEngineeringBoardOperatingModel.technicalReviewCriteria.map((x) => `- ${x}`).join("\\n")}

Due process:
${independentEngineeringBoardOperatingModel.dueProcess}

Recommendation:
Create a permanent national technical board so high-value flood-control projects cannot be approved only by offices exposed to local political pressure.
`;
                downloadTextFile("independent_engineering_board_memo.txt", content);
                setLastExport("Independent Engineering Board memo downloaded");
              }}
            >
              <Download size={16} />
              Download engineering board memo
            </button>
          </div>
        </div>


        <div className="integratedFloodDashboard glass">
          <div className="integratedFloodHeader">
            <div>
              <p className="eyebrow">Module 12 integrated flood-risk system</p>
              <h2>{integratedFloodManagementOperatingModel.title}</h2>
              <p>{integratedFloodManagementOperatingModel.purpose}</p>
            </div>

            <div className="integratedFloodOrb">
              <div className="floodOrbit orbitA"></div>
              <div className="floodOrbit orbitB"></div>
              <div className="floodOrbit orbitC"></div>
              <Waves size={38} />
              <strong>Risk Reduction</strong>
              <span>Not contract generation</span>
            </div>
          </div>

          <div className="integratedFloodRule">
            <Leaf size={22} />
            <p>
              <strong>{integratedFloodManagementOperatingModel.policyRule}</strong> Flood control should be judged by
              flood-depth reduction, duration reduction, households protected, drainage performance, warning lead time,
              and climate resilience.
            </p>
          </div>

          <div className="integratedMeasuresCloud">
            <h3>Broader flood-control system</h3>
            <div>
              {integratedFloodManagementOperatingModel.integratedMeasures.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>

          <div className="integratedSystemStage">
            <div className="integratedSystemCore">
              <div className="waterPulse pulseA"></div>
              <div className="waterPulse pulseB"></div>
              <div className="waterPulse pulseC"></div>
              <Waves size={42} />
              <strong>Integrated Flood Management</strong>
              <span>watershed, drainage, zoning, nature, warning, climate</span>
            </div>

            {integratedFloodManagementOperatingModel.systemLayers.map((layer, index) => {
              const angle = (index / integratedFloodManagementOperatingModel.systemLayers.length) * Math.PI * 2 - Math.PI / 2;
              const radius = 41;
              const x = 50 + Math.cos(angle) * radius;
              const y = 50 + Math.sin(angle) * radius;

              return (
                <motion.div
                  className={`integratedLayerNode ${layer.colour}`}
                  key={layer.layer}
                  style={{ left: `${x}%`, top: `${y}%` }}
                  initial={{ opacity: 0, scale: 0.4 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.1, y: -4 }}
                  transition={{ delay: index * 0.06, type: "spring", stiffness: 120 }}
                >
                  <span>{layer.icon}</span>
                  <strong>{layer.layer}</strong>
                  <b>{layer.score}</b>
                </motion.div>
              );
            })}
          </div>

          <div className="integratedFloodVisualGrid">
            <div className="integratedFloodPanel wideIntegratedFlood">
              <h3>Concrete-only versus integrated flood management</h3>

              <ResponsiveContainer width="100%" height={340}>
                <RadarChart data={integratedFloodRadar}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="criterion" />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} />
                  <Radar name="Concrete-only model" dataKey="concreteOnly" stroke="#fb7185" fill="#fb7185" fillOpacity={0.16} />
                  <Radar name="Integrated model" dataKey="integrated" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.25} />
                  <Legend />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            <div className="integratedFloodPanel">
              <h3>Reform transition scenario</h3>

              <ResponsiveContainer width="100%" height={340}>
                <ComposedChart data={integratedFloodScenarioTrend}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.16} />
                  <XAxis dataKey="year" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="concreteOnly" name="Concrete-only dependence" fill="#fb7185" radius={[8, 8, 0, 0]} />
                  <Line dataKey="integratedRisk" name="Integrated risk management" stroke="#22d3ee" strokeWidth={3} />
                  <Line dataKey="publicProtection" name="Public protection" stroke="#22c55e" strokeWidth={3} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="integratedProjectGrid">
            {integratedFloodManagementProjects.map((item, index) => (
              <motion.div
                className={`integratedProjectCard ${item.colour}`}
                key={item.area}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8, rotateX: 3, rotateY: -3 }}
                transition={{ delay: index * 0.06 }}
              >
                <div className="integratedProjectTop">
                  <span>{item.decision}</span>
                  <b>{item.integratedScore}</b>
                </div>

                <h3>{item.area}</h3>
                <p>{item.reason}</p>

                <div className="integratedBars">
                  <label>Concrete dependence <strong>{item.concreteDependence}</strong></label>
                  <div className="bar dangerBar"><i style={{ width: `${item.concreteDependence}%` }}></i></div>

                  <label>Watershed <strong>{item.watershed}</strong></label>
                  <div className="bar"><i style={{ width: `${item.watershed}%` }}></i></div>

                  <label>Drainage <strong>{item.drainage}</strong></label>
                  <div className="bar"><i style={{ width: `${item.drainage}%` }}></i></div>

                  <label>Zoning <strong>{item.zoning}</strong></label>
                  <div className="bar"><i style={{ width: `${item.zoning}%` }}></i></div>

                  <label>Nature-based protection <strong>{item.natureBased}</strong></label>
                  <div className="bar"><i style={{ width: `${item.natureBased}%` }}></i></div>

                  <label>Warning systems <strong>{item.warning}</strong></label>
                  <div className="bar"><i style={{ width: `${item.warning}%` }}></i></div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="rootCauseGrid">
            {floodSystemRootCauses.map((item, index) => (
              <motion.div
                className="rootCauseCard"
                key={item.cause}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.06 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="rootCauseTop">
                  <AlertTriangle size={18} />
                  <strong>{item.cause}</strong>
                  <b>{item.severity}</b>
                </div>

                <p><span>Concrete-only failure:</span> {item.concreteOnlyFailure}</p>
                <p><span>Integrated fix:</span> {item.integratedFix}</p>

                <div className="bar">
                  <i style={{ width: `${item.severity}%` }}></i>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="integratedRouteGrid">
            {integratedFloodManagementOperatingModel.decisionRoutes.map((route) => (
              <div className={`integratedRouteCard ${route.colour}`} key={route.route}>
                <strong>{route.route}</strong>
                <span>{route.threshold}</span>
                <p>{route.action}</p>
              </div>
            ))}
          </div>

          <div className="integratedControlsGrid">
            <div>
              <h3>Risk-reduction metrics</h3>
              {integratedFloodManagementOperatingModel.riskReductionMetrics.map((item) => (
                <div className="integratedControlLine" key={item}>
                  <Activity size={15} />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div>
              <h3>Anti-corruption controls</h3>
              {integratedFloodManagementOperatingModel.antiCorruptionControls.map((item) => (
                <div className="integratedControlLine" key={item}>
                  <ShieldCheck size={15} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="integratedFlow">
            {integratedFloodManagementOperatingModel.implementationFlow.map((step, index) => (
              <motion.div
                className="integratedFlowStep"
                key={step}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.04, type: "spring", stiffness: 130 }}
              >
                <span>{index + 1}</span>
                <p>{step}</p>
              </motion.div>
            ))}
          </div>

          <div className="integratedWhyBox">
            <Leaf size={22} />
            <p>{integratedFloodManagementOperatingModel.whyItMatters}</p>
          </div>

          <div className="forensicActions">
            <button onClick={() => scrollToSection("#digitaltwin")}>
              <Waves size={16} />
              Open flood digital twin
            </button>

            <button onClick={() => scrollToSection("#maintenance")}>
              <Activity size={16} />
              Open maintenance module
            </button>

            <button onClick={() => scrollToSection("#budgetsim")}>
              <BarChart3 size={16} />
              Open budget redesign
            </button>

            <button onClick={() => scrollToSection("#geomap")}>
              <MapPinned size={16} />
              Open flood map
            </button>

            <button
              onClick={() => {
                const content = `Integrated Flood Management Memo

Principle:
${integratedFloodManagementOperatingModel.principle}

Purpose:
${integratedFloodManagementOperatingModel.purpose}

Policy rule:
${integratedFloodManagementOperatingModel.policyRule}

Why this matters:
${integratedFloodManagementOperatingModel.whyItMatters}

Integrated measures:
${integratedFloodManagementOperatingModel.integratedMeasures.map((x, i) => `${i + 1}. ${x}`).join("\\n")}

System layers:
${integratedFloodManagementOperatingModel.systemLayers.map((x, i) => `${i + 1}. ${x.layer}: ${x.role}. Evidence: ${x.evidence}`).join("\\n")}

Decision routes:
${integratedFloodManagementOperatingModel.decisionRoutes.map((x) => `- ${x.route}: ${x.action}`).join("\\n")}

Risk-reduction metrics:
${integratedFloodManagementOperatingModel.riskReductionMetrics.map((x) => `- ${x}`).join("\\n")}

Anti-corruption controls:
${integratedFloodManagementOperatingModel.antiCorruptionControls.map((x) => `- ${x}`).join("\\n")}

Recommendation:
Shift from concrete-only flood control to integrated flood management, where budgets are justified by measurable risk reduction, maintenance performance, watershed logic, drainage function, land-use control, early warning, and climate resilience.
`;
                downloadTextFile("integrated_flood_management_memo.txt", content);
                setLastExport("Integrated Flood Management memo downloaded");
              }}
            >
              <Download size={16} />
              Download integrated flood memo
            </button>
          </div>
        </div>


        <div className="citizenAuditDashboard glass">
          <div className="citizenAuditHeader">
            <div>
              <p className="eyebrow">Module 13 citizen science audit</p>
              <h2>{citizenScienceAuditOperatingModel.title}</h2>
              <p>{citizenScienceAuditOperatingModel.purpose}</p>
            </div>

            <div className="citizenPhoneMockup">
              <div className="phoneGlow"></div>
              <div className="phoneTop"></div>
              <div className="phoneScreen">
                <span className="phoneSignal">GPS locked</span>
                <h3>Submit flood-control report</h3>
                <div className="phonePhotoBox">
                  <MapPinned size={26} />
                  <strong>Photo + GPS</strong>
                </div>
                <div className="phoneMiniRows">
                  <span>Project unfinished</span>
                  <span>Flooding still severe</span>
                  <span>Blocked drainage</span>
                </div>
                <button>Generate case token</button>
              </div>
            </div>
          </div>

          <div className="citizenAuditRule">
            <Eye size={22} />
            <p>
              <strong>{citizenScienceAuditOperatingModel.publicRule}</strong> Reports must be mapped,
              connected to the ledger, screened for duplication, and routed to inspection, maintenance,
              payment review, or public resolution.
            </p>
          </div>

          <div className="citizenReportTypeGrid">
            {citizenAuditReportTypes.map((item, index) => (
              <motion.div
                className={`citizenReportTypeCard ${item.colour}`}
                key={item.type}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8, rotateX: 4, rotateY: -4 }}
                transition={{ delay: index * 0.04 }}
              >
                <div className="citizenReportIcon">{item.icon}</div>
                <div className="citizenReportTop">
                  <strong>{item.type}</strong>
                  <b>{item.severity}</b>
                </div>
                <p>{item.evidence}</p>
                <span>{item.action}</span>
              </motion.div>
            ))}
          </div>

          <div className="citizenAuditMapGrid">
            <div className="citizenAuditMapPanel">
              <h3>Mapped citizen reports connected to project ledger</h3>

              <div className="citizenAuditMap">
                <div className="citizenWaterLabel west">West Philippine Sea</div>
                <div className="citizenWaterLabel east">Philippine Sea</div>

                <div className="citizenIsland citizenLuzon"></div>
                <div className="citizenIsland citizenVisayas"></div>
                <div className="citizenIsland citizenMindanao"></div>

                {citizenAuditReports.map((report, index) => (
                  <motion.button
                    key={report.id}
                    className={`citizenReportPin ${report.severity >= 88 ? "high" : report.severity >= 75 ? "medium" : "low"}`}
                    style={{ left: `${report.x}%`, top: `${report.y}%` }}
                    initial={{ opacity: 0, scale: 0.3 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.18 }}
                    transition={{ delay: index * 0.07, type: "spring", stiffness: 120 }}
                    onClick={() => {
                      const p = projectData.find((x) => x.name === report.project) || selectedProject;
                      setSelectedProject(p);
                      setSelectedMapProject(realisticMapProjects.find((x) => x.project === report.project) || selectedMapProject);
                      launchWorkflow("whistleblower", p);
                    }}
                    title={`${report.id}: ${report.type}, ${report.project}`}
                  >
                    <span>{report.severity}</span>
                    <b>{report.duplicates}</b>
                  </motion.button>
                ))}

                <div className="citizenPulseRing ring1"></div>
                <div className="citizenPulseRing ring2"></div>
                <div className="citizenPulseRing ring3"></div>
              </div>
            </div>

            <div className="citizenAuditPanel">
              <h3>Report-to-ledger connection</h3>

              {citizenAuditLedgerLinks.map((item) => (
                <div className="citizenLedgerLink" key={item.ledgerField}>
                  <div>
                    <strong>{item.ledgerField}</strong>
                    <span>{item.citizenInput}</span>
                    <p>{item.purpose}</p>
                  </div>
                  <b>{item.readiness}</b>
                  <div className="bar">
                    <i style={{ width: `${item.readiness}%` }}></i>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="citizenReportTable">
            <h3>Live citizen audit queue</h3>

            <div className="citizenAuditRows">
              {citizenAuditReports.map((report) => (
                <motion.div className="citizenAuditRow" key={report.id} whileHover={{ x: 6 }}>
                  <div>
                    <strong>{report.id}</strong>
                    <span>{report.type}</span>
                  </div>
                  <div>
                    <strong>{report.project}</strong>
                    <span>{report.province}</span>
                  </div>
                  <div>
                    <strong>{report.status}</strong>
                    <span>{report.outcome}</span>
                  </div>
                  <div className="citizenAuditMiniStats">
                    <span>{report.photos} photos</span>
                    <span>{report.duplicates} duplicates</span>
                    <span>{report.gpsMatch}% GPS match</span>
                  </div>
                  <button
                    onClick={() => {
                      const p = projectData.find((x) => x.name === report.project) || selectedProject;
                      setSelectedProject(p);
                      launchWorkflow(
                        report.type.includes("Blocked") ? "inspect" :
                        report.type.includes("Flooding") ? "brief" :
                        "whistleblower",
                        p
                      );
                    }}
                  >
                    Open case
                  </button>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="citizenAuditChartGrid">
            <div className="citizenAuditPanel wideCitizenAudit">
              <h3>Citizen reports, verification, resolution, and trust</h3>

              <ResponsiveContainer width="100%" height={340}>
                <ComposedChart data={citizenAuditTrustTrend}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.16} />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="reports" name="Reports submitted" fill="#38bdf8" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="verified" name="Verified reports" fill="#22c55e" radius={[8, 8, 0, 0]} />
                  <Line dataKey="trust" name="Public trust" stroke="#fbbf24" strokeWidth={3} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>

            <div className="citizenAuditPanel">
              <h3>Triage routes</h3>

              <div className="citizenTriageRouteGrid">
                {citizenScienceAuditOperatingModel.triageRules.map((rule) => (
                  <div className={`citizenTriageRoute ${rule.colour}`} key={rule.route}>
                    <strong>{rule.route}</strong>
                    <span>{rule.trigger}</span>
                    <p>{rule.action}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="citizenAuditFlow">
            {citizenScienceAuditOperatingModel.reportFlow.map((step, index) => (
              <motion.div
                className="citizenAuditFlowStep"
                key={step}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.04, type: "spring", stiffness: 130 }}
              >
                <span>{index + 1}</span>
                <p>{step}</p>
              </motion.div>
            ))}
          </div>

          <div className="citizenSafeguardGrid">
            {citizenScienceAuditOperatingModel.publicSafeguards.map((item) => (
              <div className="citizenSafeguardCard" key={item}>
                <ShieldCheck size={16} />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="citizenLedgerBanner">
            <Database size={22} />
            <p>{citizenScienceAuditOperatingModel.ledgerConnection}</p>
          </div>

          <div className="forensicActions">
            <button onClick={() => scrollToSection("#whistleblower")}>
              <MessageSquareWarning size={16} />
              Open protected reporting
            </button>

            <button onClick={() => scrollToSection("#publicportal")}>
              <Eye size={16} />
              Open public portal
            </button>

            <button onClick={() => scrollToSection("#ledger")}>
              <Database size={16} />
              Open project ledger
            </button>

            <button onClick={() => scrollToSection("#geomap")}>
              <MapPinned size={16} />
              Open mapped evidence
            </button>

            <button
              onClick={() => {
                const content = `Citizen Science Flood-Control Audit Memo

Principle:
${citizenScienceAuditOperatingModel.principle}

Purpose:
${citizenScienceAuditOperatingModel.purpose}

Public rule:
${citizenScienceAuditOperatingModel.publicRule}

Report types:
${citizenScienceAuditOperatingModel.reportTypes.map((x, i) => `${i + 1}. ${x}`).join("\\n")}

Evidence required:
${citizenScienceAuditOperatingModel.evidenceRequired.map((x) => `- ${x}`).join("\\n")}

Triage routes:
${citizenScienceAuditOperatingModel.triageRules.map((x) => `- ${x.route}: ${x.action}`).join("\\n")}

Current sample reports:
${citizenAuditReports.map((x) => `- ${x.id}: ${x.type}, ${x.project}, severity ${x.severity}, status ${x.status}, outcome: ${x.outcome}`).join("\\n")}

Ledger connection:
${citizenScienceAuditOperatingModel.ledgerConnection}

Recommendation:
Build the public audit app so every report is GPS-mapped, tokenised, linked to the project ledger, screened for duplication, routed to inspection or maintenance, and updated publicly without exposing reporter identity.
`;
                downloadTextFile("citizen_science_flood_control_audit_memo.txt", content);
                setLastExport("Citizen science audit memo downloaded");
              }}
            >
              <Download size={16} />
              Download citizen audit memo
            </button>
          </div>
        </div>


        <div className="openContractingDashboard glass">
          <div className="openContractingHeader">
            <div>
              <p className="eyebrow">Module 14 open contracting data</p>
              <h2>{openContractingOperatingModel.title}</h2>
              <p>{openContractingOperatingModel.purpose}</p>
            </div>

            <div className="openDataCube">
              <div className="cubeFace front">CSV</div>
              <div className="cubeFace back">API</div>
              <div className="cubeFace left">JSON</div>
              <div className="cubeFace right">BOQ</div>
              <div className="cubeFace top">BIDS</div>
              <div className="cubeFace bottom">AUDIT</div>
            </div>
          </div>

          <div className="openContractingRule">
            <Database size={22} />
            <p>
              <strong>{openContractingOperatingModel.publicRule}</strong> The public should see bidders,
              bid prices, winning justification, disqualified bidders, contractor ownership, project changes,
              payment history, and inspection reports.
            </p>
          </div>

          <div className="openDataFieldGrid">
            {openContractingFieldMatrix.map((item, index) => (
              <motion.div
                className="openDataFieldCard"
                key={item.field}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8, rotateX: 4, rotateY: -4 }}
                transition={{ delay: index * 0.04 }}
              >
                <div className="openDataFieldTop">
                  <strong>{item.field}</strong>
                  <b>{item.riskValue}</b>
                </div>
                <p>{item.use}</p>

                <span>Completeness {item.completeness}%</span>
                <div className="bar">
                  <i style={{ width: `${item.completeness}%` }}></i>
                </div>

                <span>Risk value {item.riskValue}%</span>
                <div className="bar riskBar">
                  <i style={{ width: `${item.riskValue}%` }}></i>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="openContractingPackageGrid">
            {openContractingPackages.map((pkg, index) => (
              <motion.div
                className={`openContractPackage ${pkg.colour}`}
                key={pkg.packageId}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -8 }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="packageTop">
                  <span>{pkg.packageId}</span>
                  <b>{pkg.risk}</b>
                </div>

                <h3>{pkg.project}</h3>
                <p>{pkg.status}</p>

                <div className="packageStats">
                  <div><span>Bidders</span><strong>{pkg.bidders}</strong></div>
                  <div><span>Disqualified</span><strong>{pkg.disqualified}</strong></div>
                  <div><span>Bid spread</span><strong>{pkg.bidSpread}%</strong></div>
                  <div><span>Changes</span><strong>{pkg.changes}</strong></div>
                </div>

                <div className="packageBars">
                  <label>Ownership <strong>{pkg.ownershipScore}</strong></label>
                  <div className="bar"><i style={{ width: `${pkg.ownershipScore}%` }}></i></div>

                  <label>Payments <strong>{pkg.payments}%</strong></label>
                  <div className="bar"><i style={{ width: `${pkg.payments}%` }}></i></div>

                  <label>Inspections <strong>{pkg.inspections}%</strong></label>
                  <div className="bar"><i style={{ width: `${pkg.inspections}%` }}></i></div>

                  <label>Open-data score <strong>{pkg.openness}%</strong></label>
                  <div className="bar"><i style={{ width: `${pkg.openness}%` }}></i></div>
                </div>

                <button
                  onClick={() => {
                    const p = projectData.find((x) => x.name === pkg.project) || selectedProject;
                    setSelectedProject(p);
                    launchWorkflow(pkg.risk >= 85 ? "freeze" : pkg.risk >= 65 ? "brief" : "export", p);
                  }}
                >
                  {pkg.action}
                </button>
              </motion.div>
            ))}
          </div>

          <div className="openContractingChartGrid">
            <div className="openContractingPanel wideOpenContracting">
              <h3>Open data maturity reduces procurement risk</h3>

              <ResponsiveContainer width="100%" height={340}>
                <ComposedChart data={openContractingTrend}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.16} />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="openData" name="Open-data maturity" fill="#38bdf8" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="anomalyDetection" name="Anomaly detection" fill="#22c55e" radius={[8, 8, 0, 0]} />
                  <Line dataKey="procurementRisk" name="Procurement risk" stroke="#fb7185" strokeWidth={3} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>

            <div className="openContractingPanel">
              <h3>Who can use the data?</h3>

              <div className="openContractingUserGrid">
                {openContractingUserGroups.map((group) => (
                  <div className="openContractingUserCard" key={group.group}>
                    <div>
                      <strong>{group.group}</strong>
                      <b>{group.value}</b>
                    </div>
                    <p>{group.mission}</p>
                    <span>{group.tools.join(" · ")}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="openDataAnomalyGrid">
            {openContractingOperatingModel.anomalyUseCases.map((item, index) => (
              <motion.div
                className={`openDataAnomalyCard ${item.colour}`}
                key={item.pattern}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6 }}
                transition={{ delay: index * 0.04 }}
              >
                <div>
                  <strong>{item.pattern}</strong>
                  <b>{item.severity}</b>
                </div>
                <p>{item.signal}</p>
                <span>{item.users}</span>
                <em>{item.action}</em>
              </motion.div>
            ))}
          </div>

          <div className="openDataFlow">
            {openContractingOperatingModel.openDataFlow.map((step, index) => (
              <motion.div
                className="openDataFlowStep"
                key={step}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.035, type: "spring", stiffness: 130 }}
              >
                <span>{index + 1}</span>
                <p>{step}</p>
              </motion.div>
            ))}
          </div>

          <div className="openDownloadGrid">
            {openContractingDownloads.map((item) => (
              <motion.div className="openDownloadCard" key={item.name} whileHover={{ y: -5 }}>
                <div>
                  <Download size={18} />
                  <strong>{item.name}</strong>
                  <span>{item.format} · {item.rows}</span>
                </div>
                <p>{item.contents}</p>
                <button
                  onClick={() => {
                    const content = `Dataset: ${item.name}
Format: ${item.format}
Rows: ${item.rows}
Contents: ${item.contents}

Generated by:
aAidea Flood Integrity Command Studio

Purpose:
Machine-readable open contracting data for journalists, universities, civic groups, auditors, engineers, AI tools, and public accountability.

Fields:
${openContractingOperatingModel.publicDataFields.map((x) => `- ${x}`).join("\\n")}

Governance rules:
${openContractingOperatingModel.governanceRules.map((x) => `- ${x}`).join("\\n")}
`;
                    downloadTextFile(item.action.replace("Download ", "").replaceAll(".", "_demo.") + "txt", content);
                    setLastExport(`${item.name} demo export downloaded`);
                  }}
                >
                  {item.action}
                </button>
              </motion.div>
            ))}
          </div>

          <div className="openGovernanceGrid">
            {openContractingOperatingModel.governanceRules.map((rule) => (
              <div className="openGovernanceCard" key={rule}>
                <CheckCircle2 size={16} />
                <span>{rule}</span>
              </div>
            ))}
          </div>

          <div className="forensicActions">
            <button onClick={() => scrollToSection("#registry")}>
              <Database size={16} />
              Open registry
            </button>

            <button onClick={() => scrollToSection("#ownership")}>
              <Network size={16} />
              Open ownership graph
            </button>

            <button onClick={() => scrollToSection("#analytics")}>
              <BarChart3 size={16} />
              Open anomaly analytics
            </button>

            <button onClick={() => exportDataset("Project ledger CSV")}>
              <Download size={16} />
              Export project ledger
            </button>

            <button
              onClick={() => {
                const content = `Open Contracting Data Reform Memo

Principle:
${openContractingOperatingModel.principle}

Purpose:
${openContractingOperatingModel.purpose}

Public data fields:
${openContractingOperatingModel.publicDataFields.map((x, i) => `${i + 1}. ${x}`).join("\\n")}

Data standards:
${openContractingOperatingModel.dataStandards.map((x) => `- ${x}`).join("\\n")}

Anomaly use cases:
${openContractingOperatingModel.anomalyUseCases.map((x) => `- ${x.pattern}: ${x.signal} Action: ${x.action}`).join("\\n")}

Sample procurement packages:
${openContractingPackages.map((x) => `- ${x.packageId}, ${x.project}: risk ${x.risk}, openness ${x.openness}, status: ${x.status}`).join("\\n")}

Recommendation:
Make all bidding, award, variation, payment, ownership, and inspection records machine-readable and downloadable so journalists, universities, civic groups, auditors, engineers, citizens, and AI tools can detect suspicious procurement patterns.
`;
                downloadTextFile("open_contracting_data_reform_memo.txt", content);
                setLastExport("Open contracting reform memo downloaded");
              }}
            >
              <Download size={16} />
              Download open contracting memo
            </button>
          </div>
        </div>


        <div className="aiCorruptionDashboard glass">
          <div className="aiCorruptionHeader">
            <div>
              <p className="eyebrow">Module 15 AI corruption pattern detection</p>
              <h2>{aiCorruptionOperatingModel.title}</h2>
              <p>{aiCorruptionOperatingModel.purpose}</p>
            </div>

            <div className="aiBrainCore">
              <div className="aiBrainRing one"></div>
              <div className="aiBrainRing two"></div>
              <div className="aiBrainRing three"></div>
              <Brain size={42} />
              <strong>AI Pattern Radar</strong>
              <span>Human-in-loop investigation</span>
            </div>
          </div>

          <div className="aiOversightRule">
            <ShieldCheck size={22} />
            <p><strong>{aiCorruptionOperatingModel.humanOversightRule}</strong></p>
          </div>

          <div className="aiFlagGrid">
            {aiCorruptionOperatingModel.aiFlags.map((flag, index) => (
              <motion.div
                className="aiFlagCard"
                key={flag}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8, rotateX: 4, rotateY: -4 }}
                transition={{ delay: index * 0.035 }}
              >
                <span>{index + 1}</span>
                <p>{flag}</p>
              </motion.div>
            ))}
          </div>

          <div className="aiModelLayerGrid">
            {aiCorruptionOperatingModel.modelLayers.map((layer, index) => (
              <motion.div
                className={`aiModelLayerCard ${layer.colour}`}
                key={layer.layer}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -8 }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="aiModelLayerTop">
                  <Brain size={18} />
                  <span>Layer {index + 1}</span>
                </div>
                <h3>{layer.layer}</h3>
                <p><strong>Method:</strong> {layer.method}</p>
                <p><strong>Detects:</strong> {layer.detects}</p>
              </motion.div>
            ))}
          </div>

          <div className="aiCorruptionGrid">
            <div className="aiCorruptionPanel wideAi">
              <h3>Live AI alert queue</h3>

              <div className="aiAlertGrid">
                {aiCorruptionAlerts.map((item, index) => (
                  <motion.div
                    className={`aiAlertCard ${item.colour}`}
                    key={item.alert}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    whileHover={{ y: -5 }}
                    transition={{ delay: index * 0.04 }}
                  >
                    <div className="aiAlertTop">
                      <span>{item.model}</span>
                      <b>{item.severity}</b>
                    </div>
                    <h3>{item.alert}</h3>
                    <p>{item.signal}</p>
                    <em>Affected: {item.affected}</em>

                    <div className="aiAlertMeter">
                      <span>AI confidence <strong>{item.confidence}%</strong></span>
                      <div className="bar">
                        <i style={{ width: `${item.confidence}%` }}></i>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        const p = projectData.find((x) => item.affected.includes(x.name)) || selectedProject;
                        launchWorkflow(
                          item.action.toLowerCase().includes("freeze") ? "freeze" :
                          item.action.toLowerCase().includes("drone") ? "inspect" :
                          item.action.toLowerCase().includes("audit") ? "inspect" :
                          "brief",
                          p
                        );
                      }}
                    >
                      {item.action}
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="aiCorruptionPanel">
              <h3>Top AI risk drivers</h3>
              <ResponsiveContainer width="100%" height={360}>
                <BarChart data={aiCorruptionFeatureImportance} layout="vertical" margin={{ left: 40 }}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.16} />
                  <XAxis type="number" />
                  <YAxis type="category" dataKey="feature" width={150} />
                  <Tooltip />
                  <Bar dataKey="importance" fill="#a78bfa" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="aiCorruptionPanel">
              <h3>Model comparison</h3>
              <ResponsiveContainer width="100%" height={360}>
                <RadarChart data={aiCorruptionModelPerformance}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="model" />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} />
                  <Radar name="Precision" dataKey="precision" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.22} />
                  <Radar name="Recall" dataKey="recall" stroke="#fb7185" fill="#fb7185" fillOpacity={0.16} />
                  <Radar name="Explainability" dataKey="explainability" stroke="#22c55e" fill="#22c55e" fillOpacity={0.14} />
                  <Legend />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            <div className="aiCorruptionPanel wideAi">
              <h3>Animated corruption-pattern network</h3>

              <div className="aiNetworkCanvas">
                <div className="aiNetworkGlow one"></div>
                <div className="aiNetworkGlow two"></div>
                <div className="aiNetworkCenter">
                  <Brain size={32} />
                  <strong>Flood Integrity AI</strong>
                </div>

                {aiCorruptionNetworkNodes.map((node, index) => (
                  <motion.div
                    key={node.label}
                    className={`aiNetworkNode ${node.risk >= 85 ? "high" : node.risk >= 78 ? "medium" : "low"}`}
                    style={{
                      left: `${node.x}%`,
                      top: `${node.y}%`,
                      width: `${node.size}px`,
                      height: `${node.size}px`
                    }}
                    initial={{ opacity: 0, scale: 0.4 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.12 }}
                    transition={{ delay: index * 0.06, type: "spring", stiffness: 120 }}
                  >
                    <span>{node.risk}</span>
                    <b>{node.label}</b>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="aiCorruptionPanel wideAi">
              <h3>Human-in-loop investigation queue</h3>

              <div className="aiQueueTable">
                <table>
                  <thead>
                    <tr>
                      <th>Rank</th>
                      <th>Case ID</th>
                      <th>Project or portfolio</th>
                      <th>Top AI driver</th>
                      <th>Score</th>
                      <th>Human action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {aiCorruptionInvestigationQueue.map((item) => (
                      <tr key={item.caseId}>
                        <td>{item.rank}</td>
                        <td>{item.caseId}</td>
                        <td>{item.project}</td>
                        <td>{item.topDriver}</td>
                        <td>
                          <span className={`pill ${item.score >= 85 ? "danger" : item.score >= 75 ? "warning" : "info"}`}>
                            {item.score}
                          </span>
                        </td>
                        <td>
                          <button
                            className="tableMapButton"
                            onClick={() => {
                              const p = projectData.find((x) => item.project.includes(x.name)) || selectedProject;
                              launchWorkflow(item.workflow, p);
                            }}
                          >
                            Launch review
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="aiFlow">
                {aiCorruptionOperatingModel.analyticsFlow.map((step, index) => (
                  <motion.div
                    className="aiFlowStep"
                    key={step}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.035, type: "spring", stiffness: 130 }}
                  >
                    <span>{index + 1}</span>
                    <p>{step}</p>
                  </motion.div>
                ))}
              </div>

              <div className="aiGovernanceGrid">
                {aiCorruptionOperatingModel.governanceControls.map((control) => (
                  <div className="aiGovernanceCard" key={control}>
                    <ShieldCheck size={16} />
                    <span>{control}</span>
                  </div>
                ))}
              </div>

              <div className="forensicActions">
                <button onClick={() => scrollToSection("#analytics")}>
                  <BarChart3 size={16} />
                  Open analytics
                </button>

                <button onClick={() => scrollToSection("#ownership")}>
                  <Network size={16} />
                  Open ownership graph
                </button>

                <button onClick={() => scrollToSection("#forensics")}>
                  <Search size={16} />
                  Open forensic lab
                </button>

                <button onClick={() => launchWorkflow("freeze", selectedProject)}>
                  <Siren size={16} />
                  Freeze highest-risk payment
                </button>

                <button
                  onClick={() => {
                    const content = `AI Corruption Pattern Detection Memo

Platform:
${aiCorruptionOperatingModel.title}

Principle:
${aiCorruptionOperatingModel.principle}

Human oversight rule:
${aiCorruptionOperatingModel.humanOversightRule}

AI flags:
${aiCorruptionOperatingModel.aiFlags.map((x, i) => `${i + 1}. ${x}`).join("\\n")}

Model layers:
${aiCorruptionOperatingModel.modelLayers.map((x) => `- ${x.layer}: ${x.detects}. Method: ${x.method}`).join("\\n")}

Current AI alerts:
${aiCorruptionAlerts.map((x) => `- ${x.alert}: severity ${x.severity}, confidence ${x.confidence}%, action: ${x.action}`).join("\\n")}

Top risk drivers:
${aiCorruptionFeatureImportance.map((x) => `- ${x.feature}: ${x.importance}`).join("\\n")}

Governance controls:
${aiCorruptionOperatingModel.governanceControls.map((x) => `- ${x}`).join("\\n")}

Recommendation:
Use AI to rank suspicious patterns, then send each alert to human investigators, engineers, auditors, and legal reviewers for evidence validation. AI should accelerate pattern discovery, not replace due process.
`;
                    downloadTextFile("ai_corruption_pattern_detection_memo.txt", content);
                    setLastExport("AI corruption pattern detection memo downloaded");
                  }}
                >
                  <Download size={16} />
                  Download AI detection memo
                </button>
              </div>
            </div>
          </div>
        </div>


        <div className="floodImpactDashboard glass">
          <div className="floodImpactHeader">
            <div>
              <p className="eyebrow">Module 16 measurable flood-control impact</p>
              <h2>{floodImpactOperatingModel.title}</h2>
              <p>{floodImpactOperatingModel.purpose}</p>
            </div>

            <div className="impactCore">
              <div className="impactWave one"></div>
              <div className="impactWave two"></div>
              <div className="impactWave three"></div>
              <Waves size={42} />
              <strong>Impact, not concrete</strong>
              <span>{floodImpactOperatingModel.fundingRule}</span>
            </div>
          </div>

          <div className="impactFundingRule">
            <AlertTriangle size={22} />
            <p><strong>{floodImpactOperatingModel.fundingRule}</strong> A completed project must show measurable reduction in flooding, disruption, evacuation need, agricultural loss, or public exposure before it receives repeat funding.</p>
          </div>

          <div className="impactMetricGrid">
            {floodImpactOperatingModel.impactMetrics.map((metric, index) => (
              <motion.div
                className="impactMetricCard"
                key={metric}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8, rotateX: 4, rotateY: -4 }}
                transition={{ delay: index * 0.04 }}
              >
                <span>{index + 1}</span>
                <p>{metric}</p>
              </motion.div>
            ))}
          </div>

          <div className="impactProjectGrid">
            {floodImpactProjects.map((item, index) => (
              <motion.div
                className={`impactProjectCard ${item.colour}`}
                key={item.project}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -8 }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="impactProjectTop">
                  <span>{item.decision}</span>
                  <b>{item.impactScore}</b>
                </div>

                <h3>{item.project}</h3>
                <p>{item.reason}</p>

                <div className="impactBeforeAfter">
                  <div>
                    <span>Depth before</span>
                    <strong>{item.baselineDepth} m</strong>
                  </div>
                  <div>
                    <span>Depth after</span>
                    <strong>{item.afterDepth} m</strong>
                  </div>
                  <div>
                    <span>Duration before</span>
                    <strong>{item.baselineDuration} h</strong>
                  </div>
                  <div>
                    <span>Duration after</span>
                    <strong>{item.afterDuration} h</strong>
                  </div>
                </div>

                <div className="impactBars">
                  <label>Roads passable <strong>{item.roadsPassable}%</strong></label>
                  <div className="bar"><i style={{ width: `${item.roadsPassable}%` }}></i></div>

                  <label>Evacuation need reduced <strong>{item.evacuationReduction}%</strong></label>
                  <div className="bar"><i style={{ width: `${item.evacuationReduction}%` }}></i></div>

                  <label>Agricultural losses reduced <strong>{item.agriLossReduction}%</strong></label>
                  <div className="bar"><i style={{ width: `${item.agriLossReduction}%` }}></i></div>

                  <label>Storm performance <strong>{item.stormPerformance}%</strong></label>
                  <div className="bar"><i style={{ width: `${item.stormPerformance}%` }}></i></div>
                </div>

                <div className="impactHouseholds">
                  <Users size={16} />
                  <span>{item.households.toLocaleString()} households protected</span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="impactAnalyticsGrid">
            <div className="impactPanel">
              <h3>Storm-normalised flood-depth test</h3>
              <ResponsiveContainer width="100%" height={340}>
                <ComposedChart data={floodImpactStormTests}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.16} />
                  <XAxis dataKey="storm" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="rainfall" name="Rainfall mm" fill="#38bdf8" radius={[8, 8, 0, 0]} />
                  <Line dataKey="beforeDepth" name="Before depth m" stroke="#fb7185" strokeWidth={3} />
                  <Line dataKey="afterDepth" name="After depth m" stroke="#22c55e" strokeWidth={3} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>

            <div className="impactPanel">
              <h3>Impact outcome radar</h3>
              <ResponsiveContainer width="100%" height={340}>
                <RadarChart data={floodImpactOutcomeRadar}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="metric" />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} />
                  <Radar name="Current outcome" dataKey="current" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.22} />
                  <Radar name="Target outcome" dataKey="target" stroke="#22c55e" fill="#22c55e" fillOpacity={0.16} />
                  <Legend />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            <div className="impactPanel wideImpact">
              <h3>Impact evidence checklist</h3>

              <div className="impactEvidenceGrid">
                {floodImpactEvidenceChecklist.map((item) => (
                  <motion.div className="impactEvidenceCard" key={item.evidence} whileHover={{ y: -5 }}>
                    <div>
                      <strong>{item.evidence}</strong>
                      <p>{item.purpose}</p>
                    </div>
                    <b>{item.readiness}%</b>
                    <div className="bar">
                      <i style={{ width: `${item.readiness}%` }}></i>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="impactPanel wideImpact">
              <h3>Repeat-funding decision rules</h3>

              <div className="impactDecisionGrid">
                {floodImpactOperatingModel.decisionRules.map((rule) => (
                  <div className={`impactDecisionCard ${rule.colour}`} key={rule.route}>
                    <strong>{rule.route}</strong>
                    <span>{rule.threshold}</span>
                    <p>{rule.action}</p>
                  </div>
                ))}
              </div>

              <div className="impactFlow">
                {floodImpactOperatingModel.measurementFlow.map((step, index) => (
                  <motion.div
                    className="impactFlowStep"
                    key={step}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.035, type: "spring", stiffness: 130 }}
                  >
                    <span>{index + 1}</span>
                    <p>{step}</p>
                  </motion.div>
                ))}
              </div>

              <div className="forensicActions">
                <button onClick={() => scrollToSection("#maintenance")}>
                  <Activity size={16} />
                  Open maintenance module
                </button>

                <button onClick={() => scrollToSection("#publicportal")}>
                  <Eye size={16} />
                  Open public reports
                </button>

                <button onClick={() => scrollToSection("#budgetsim")}>
                  <BarChart3 size={16} />
                  Open budget simulator
                </button>

                <button onClick={() => launchWorkflow("brief", selectedProject)}>
                  <FileText size={16} />
                  Create impact briefing
                </button>

                <button
                  onClick={() => {
                    const content = `Flood-Control Impact Measurement Memo

Platform:
${floodImpactOperatingModel.title}

Principle:
${floodImpactOperatingModel.principle}

Funding rule:
${floodImpactOperatingModel.fundingRule}

Measurable outcomes:
${floodImpactOperatingModel.impactMetrics.map((x, i) => `${i + 1}. ${x}`).join("\\n")}

Project impact scores:
${floodImpactProjects.map((x) => `- ${x.project}: impact ${x.impactScore}/100, decision: ${x.decision}, households protected: ${x.households}`).join("\\n")}

Storm tests:
${floodImpactStormTests.map((x) => `- ${x.storm}: rainfall ${x.rainfall} mm, depth ${x.beforeDepth} m to ${x.afterDepth} m, duration ${x.beforeDuration} h to ${x.afterDuration} h, households protected ${x.householdsProtected}`).join("\\n")}

Evidence checklist:
${floodImpactEvidenceChecklist.map((x) => `- ${x.evidence}: readiness ${x.readiness}%, purpose: ${x.purpose}`).join("\\n")}

Decision rules:
${floodImpactOperatingModel.decisionRules.map((x) => `- ${x.route}: ${x.action}`).join("\\n")}

Recommendation:
Judge flood-control projects by measurable flood reduction, not only visible construction. Projects with no measurable reduction in flood depth, flood duration, evacuation need, road disruption, or economic loss should not receive repeat funding until redesigned or repaired.
`;
                    downloadTextFile("flood_control_impact_measurement_memo.txt", content);
                    setLastExport("Flood-control impact memo downloaded");
                  }}
                >
                  <Download size={16} />
                  Download impact memo
                </button>
              </div>
            </div>
          </div>
        </div>


        <div className="prosecuteUpwardDashboard glass">
          <div className="upwardHeader">
            <div>
              <p className="eyebrow">Module 17 upward prosecution engine</p>
              <h2>{prosecuteUpwardOperatingModel.title}</h2>
              <p>{prosecuteUpwardOperatingModel.purpose}</p>
            </div>

            <div className="upwardCore">
              <div className="upwardRing one"></div>
              <div className="upwardRing two"></div>
              <div className="upwardRing three"></div>
              <Scale size={42} />
              <strong>Follow the Money</strong>
              <span>Project → payment → owner → protector → assets</span>
            </div>
          </div>

          <div className="upwardWarning">
            <AlertTriangle size={22} />
            <p>{prosecuteUpwardOperatingModel.warning}</p>
          </div>

          <div className="upwardLayerGrid">
            {prosecuteUpwardOperatingModel.escalationLayers.map((layer, index) => (
              <motion.div
                className={`upwardLayerCard ${layer.colour}`}
                key={layer.layer}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8, rotateX: 4, rotateY: -4 }}
                transition={{ delay: index * 0.06 }}
              >
                <div className="upwardLayerTop">
                  <span>{index + 1}</span>
                  <b>{layer.risk}</b>
                </div>
                <h3>{layer.layer}</h3>
                <p><strong>Actors:</strong> {layer.actors}</p>
                <p><strong>Evidence:</strong> {layer.evidence}</p>
              </motion.div>
            ))}
          </div>

          <div className="upwardVisualGrid">
            <div className="upwardNetworkPanel">
              <h3>Animated upward money-trail map</h3>

              <div className="upwardNetworkCanvas">
                <div className="upwardGlow glowA"></div>
                <div className="upwardGlow glowB"></div>

                <svg className="upwardSvg" viewBox="0 0 100 100" preserveAspectRatio="none">
                  {upwardMoneyTrailEdges.map(([fromId, toId, label, risk]) => {
                    const from = upwardMoneyTrailNodes.find((n) => n.id === fromId);
                    const to = upwardMoneyTrailNodes.find((n) => n.id === toId);
                    if (!from || !to) return null;

                    return (
                      <motion.line
                        key={`${fromId}-${toId}`}
                        x1={from.x}
                        y1={from.y}
                        x2={to.x}
                        y2={to.y}
                        className={risk >= 85 ? "upwardEdgeHigh" : risk >= 70 ? "upwardEdgeMed" : "upwardEdgeLow"}
                        initial={{ pathLength: 0, opacity: 0 }}
                        whileInView={{ pathLength: 1, opacity: 0.82 }}
                        transition={{ duration: 1.35, delay: risk / 260 }}
                      />
                    );
                  })}
                </svg>

                {upwardMoneyTrailEdges.map(([fromId, toId, label, risk], index) => {
                  const from = upwardMoneyTrailNodes.find((n) => n.id === fromId);
                  const to = upwardMoneyTrailNodes.find((n) => n.id === toId);
                  if (!from || !to) return null;
                  const x = (from.x + to.x) / 2;
                  const y = (from.y + to.y) / 2;

                  return (
                    <motion.div
                      key={`${fromId}-${toId}-label`}
                      className="upwardEdgeLabel"
                      style={{ left: `${x}%`, top: `${y}%` }}
                      initial={{ opacity: 0, scale: 0.7 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.28 + index * 0.04 }}
                    >
                      {label}
                    </motion.div>
                  );
                })}

                {upwardMoneyTrailNodes.map((node, index) => (
                  <motion.div
                    key={node.id}
                    className={`upwardNode ${node.risk >= 85 ? "high" : node.risk >= 70 ? "medium" : "low"}`}
                    style={{ left: `${node.x}%`, top: `${node.y}%` }}
                    initial={{ opacity: 0, scale: 0.35 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.06, type: "spring", stiffness: 130 }}
                    whileHover={{ scale: 1.12 }}
                  >
                    <span>{node.risk}</span>
                    <b>{node.label}</b>
                    <i>{node.type}</i>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="upwardReadinessPanel">
              <h3>Case-readiness metrics</h3>

              {upwardReadinessMetrics.map((item) => (
                <div className="upwardReadinessItem" key={item.metric}>
                  <div>
                    <strong>{item.metric}</strong>
                    <span>{item.score}% ready</span>
                  </div>
                  <div className="bar">
                    <i style={{ width: `${item.score}%` }}></i>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="upwardSignalGrid">
            {upwardCaseSignals.map((signal, index) => (
              <motion.div
                className="upwardSignalCard"
                key={signal.signal}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6 }}
                transition={{ delay: index * 0.045 }}
              >
                <div className="upwardSignalTop">
                  <span>{signal.layer}</span>
                  <b>{signal.severity}</b>
                </div>
                <h3>{signal.signal}</h3>
                <p><strong>Evidence:</strong> {signal.evidence}</p>
                <p><strong>Action:</strong> {signal.action}</p>
              </motion.div>
            ))}
          </div>

          <div className="upwardPathwayGrid">
            {prosecuteUpwardOperatingModel.casePathways.map((pathway) => (
              <div className={`upwardPathwayCard ${pathway.colour}`} key={pathway.route}>
                <strong>{pathway.route}</strong>
                <span>{pathway.threshold}</span>
                <p>{pathway.action}</p>
              </div>
            ))}
          </div>

          <div className="upwardCaseGrid">
            {upwardCaseExamples.map((item) => (
              <motion.div className={`upwardCaseCard ${item.colour}`} key={item.caseId} whileHover={{ y: -6 }}>
                <div>
                  <span>{item.caseId}</span>
                  <b>{item.upwardRisk}</b>
                </div>
                <h3>{item.project}</h3>
                <p><strong>Starting signal:</strong> {item.startingSignal}</p>
                <p><strong>Current layer:</strong> {item.currentLayer}</p>
                <p><strong>Next step:</strong> {item.nextStep}</p>
                <strong className="upwardStatus">{item.status}</strong>
              </motion.div>
            ))}
          </div>

          <div className="upwardFlow">
            {prosecuteUpwardOperatingModel.evidenceFlow.map((step, index) => (
              <motion.div
                className="upwardFlowStep"
                key={step}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.035, type: "spring", stiffness: 130 }}
              >
                <span>{index + 1}</span>
                <p>{step}</p>
              </motion.div>
            ))}
          </div>

          <div className="upwardDueProcess">
            <ShieldCheck size={22} />
            <p>{prosecuteUpwardOperatingModel.dueProcessRule}</p>
          </div>

          <div className="forensicActions">
            <button onClick={() => scrollToSection("#legalcase")}>
              <Scale size={16} />
              Open Legal Case Builder
            </button>

            <button onClick={() => scrollToSection("#ownership")}>
              <Network size={16} />
              Open Ownership Graph
            </button>

            <button onClick={() => scrollToSection("#warroom")}>
              <Gauge size={16} />
              Open War Room
            </button>

            <button onClick={() => launchWorkflow("recover", selectedProject)}>
              <Scale size={16} />
              Launch recovery workflow
            </button>

            <button
              onClick={() => {
                const content = `Prosecute Upward Memo

Platform:
${prosecuteUpwardOperatingModel.title}

Principle:
${prosecuteUpwardOperatingModel.principle}

Warning:
${prosecuteUpwardOperatingModel.warning}

Prosecution logic:
${prosecuteUpwardOperatingModel.prosecutionLogic.map((x, i) => `${i + 1}. ${x}`).join("\\n")}

Escalation layers:
${prosecuteUpwardOperatingModel.escalationLayers.map((x) => `- ${x.layer}: risk ${x.risk}/100, actors: ${x.actors}, evidence: ${x.evidence}`).join("\\n")}

Case signals:
${upwardCaseSignals.map((x) => `- ${x.signal}: severity ${x.severity}, evidence: ${x.evidence}, action: ${x.action}`).join("\\n")}

Case pathways:
${prosecuteUpwardOperatingModel.casePathways.map((x) => `- ${x.route}: ${x.action}`).join("\\n")}

Due-process rule:
${prosecuteUpwardOperatingModel.dueProcessRule}

Recommendation:
Do not stop at engineers, clerks, inspectors, or small contractors. Preserve records, protect witnesses, trace money, identify beneficial owners, map approval chronology, connect assets, and escalate upward only where evidence supports it.
`;
                downloadTextFile("prosecute_upward_memo.txt", content);
                setLastExport("Prosecute upward memo downloaded");
              }}
            >
              <Download size={16} />
              Download upward prosecution memo
            </button>
          </div>
        </div>


        <div className="hundredDayCommandDashboard glass">
          <div className="hundredDayHeader">
            <div>
              <p className="eyebrow">Module 18 execution command system</p>
              <h2>{hundredDayOperatingModel.title}</h2>
              <p>{hundredDayOperatingModel.purpose}</p>
            </div>

            <div className="hundredDayOrb">
              <div className="hundredRing one"></div>
              <div className="hundredRing two"></div>
              <div className="hundredRing three"></div>
              <GanttChart size={42} />
              <strong>100 Days</strong>
              <span>Publish, rank, inspect, freeze, recover, redesign</span>
            </div>
          </div>

          <div className="hundredMission">
            <Siren size={22} />
            <p>{hundredDayOperatingModel.mission}</p>
          </div>

          <div className="hundredPhaseGrid">
            {hundredDayOperatingModel.phases.map((phase, index) => (
              <motion.div
                className={`hundredPhaseCard ${phase.colour}`}
                key={phase.phase}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8, rotateX: 4, rotateY: -4 }}
                transition={{ delay: index * 0.06 }}
              >
                <div className="hundredPhaseTop">
                  <span>{phase.phase}</span>
                  <b>{phase.progress}%</b>
                </div>

                <h3>{phase.title}</h3>
                <p>{phase.action}</p>

                <div className="hundredOwner">
                  <Users size={15} />
                  <span>{phase.owner}</span>
                </div>

                <div className="hundredMiniBars">
                  <label>Progress <strong>{phase.progress}%</strong></label>
                  <div className="bar"><i style={{ width: `${phase.progress}%` }}></i></div>

                  <label>Execution risk <strong>{phase.risk}%</strong></label>
                  <div className="bar dangerBar"><i style={{ width: `${phase.risk}%` }}></i></div>
                </div>

                <button
                  onClick={() => {
                    scrollToSection(phase.section);
                    launchWorkflow(phase.workflow, selectedProject);
                  }}
                >
                  Launch phase workflow <ChevronRight size={15} />
                </button>
              </motion.div>
            ))}
          </div>

          <div className="hundredGanttPanel">
            <div className="hundredGanttHeader">
              <div>
                <h3>Detailed 100-day Gantt execution chart</h3>
                <p>Each row shows start day, duration, responsible owner, progress, risk, and linked reform workstream.</p>
              </div>

              <div className="hundredGanttScale">
                {[1, 15, 30, 45, 60, 75, 90, 100].map((d) => (
                  <span key={d}>Day {d}</span>
                ))}
              </div>
            </div>

            <div className="hundredGantt">
              {hundredDayGanttRows.map((row, index) => {
                const left = ((row.start - 1) / 100) * 100;
                const width = (row.duration / 100) * 100;

                return (
                  <motion.div
                    className="hundredGanttRow"
                    key={`${row.lane}-${row.task}`}
                    initial={{ opacity: 0, x: -18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.045 }}
                  >
                    <div className="hundredGanttLabel">
                      <strong>{row.lane}</strong>
                      <span>{row.owner}</span>
                    </div>

                    <div className="hundredGanttTrack">
                      <motion.div
                        className={`hundredGanttBar ${row.colour}`}
                        style={{ left: `${left}%`, width: `${width}%` }}
                        initial={{ scaleX: 0, transformOrigin: "left" }}
                        whileInView={{ scaleX: 1 }}
                        transition={{ delay: 0.15 + index * 0.035, duration: 0.65 }}
                      >
                        <span>{row.task}</span>
                        <b>{row.progress}%</b>
                      </motion.div>

                      <div
                        className="hundredGanttProgress"
                        style={{
                          left: `${left}%`,
                          width: `${width * (row.progress / 100)}%`
                        }}
                      ></div>
                    </div>

                    <div className="hundredGanttRisk">
                      <b>{row.risk}</b>
                      <span>risk</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="hundredMilestoneRail">
              {hundredDayMilestones.map((m, index) => (
                <motion.div
                  className="hundredMilestone"
                  key={m.day}
                  style={{ left: `${m.day}%` }}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.05 }}
                >
                  <span>Day {m.day}</span>
                  <strong>{m.label}</strong>
                  <p>{m.status}</p>
                  <b>{m.risk}</b>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="hundredAnalyticsGrid">
            <div className="hundredChartCard">
              <h3>Command progress versus target</h3>
              <ResponsiveContainer width="100%" height={330}>
                <ComposedChart data={hundredDayOperatingModel.commandMetrics}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.16} />
                  <XAxis dataKey="metric" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="current" name="Current progress" fill="#22d3ee" radius={[8, 8, 0, 0]} />
                  <Line dataKey="target" name="100-day target" stroke="#22c55e" strokeWidth={3} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>

            <div className="hundredChartCard">
              <h3>Workstream readiness radar</h3>
              <ResponsiveContainer width="100%" height={330}>
                <RadarChart data={hundredDayWorkstreams}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="workstream" />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} />
                  <Radar dataKey="value" name="Readiness" stroke="#a78bfa" fill="#a78bfa" fillOpacity={0.28} />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="hundredRiskControls">
            {hundredDayOperatingModel.riskControls.map((control, index) => (
              <motion.div
                className="hundredRiskControl"
                key={control.control}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5 }}
                transition={{ delay: index * 0.04 }}
              >
                <span>{index + 1}</span>
                <h3>{control.control}</h3>
                <p><strong>Purpose:</strong> {control.purpose}</p>
                <p><strong>Trigger:</strong> {control.trigger}</p>
                <p><strong>Action:</strong> {control.action}</p>
              </motion.div>
            ))}
          </div>

          <div className="hundredPhaseFlow">
            {hundredDayOperatingModel.phases.map((phase, index) => (
              <motion.div
                className={`hundredFlowStep ${phase.colour}`}
                key={phase.phase}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.055, type: "spring", stiffness: 130 }}
              >
                <span>{phase.phase}</span>
                <strong>{phase.title}</strong>
                <p>{phase.deliverables.slice(0, 3).join(", ")}</p>
              </motion.div>
            ))}
          </div>

          <div className="forensicActions">
            <button onClick={() => scrollToSection("#execution")}>
              <GanttChart size={16} />
              Open 100-Day Plan
            </button>

            <button onClick={() => scrollToSection("#registry")}>
              <Database size={16} />
              Open Registry
            </button>

            <button onClick={() => scrollToSection("#warroom")}>
              <Gauge size={16} />
              Open War Room
            </button>

            <button onClick={() => scrollToSection("#budgetsim")}>
              <BarChart3 size={16} />
              Open Budget Simulator
            </button>

            <button
              onClick={() => {
                const content = `Practical 100-Day Action Plan Memo

Title:
${hundredDayOperatingModel.title}

Mission:
${hundredDayOperatingModel.mission}

Principle:
${hundredDayOperatingModel.principle}

100-day phases:
${hundredDayOperatingModel.phases.map((p) => `${p.phase}: ${p.title}
Action: ${p.action}
Owner: ${p.owner}
Deliverables:
${p.deliverables.map((d) => `- ${d}`).join("\\n")}
Blockers:
${p.blockers.map((b) => `- ${b}`).join("\\n")}`).join("\\n\\n")}

Detailed Gantt workstreams:
${hundredDayGanttRows.map((r) => `- ${r.lane}: ${r.task}, Day ${r.start}-${r.start + r.duration - 1}, owner: ${r.owner}, progress ${r.progress}%, risk ${r.risk}%`).join("\\n")}

Milestones:
${hundredDayMilestones.map((m) => `- Day ${m.day}: ${m.label}, ${m.status}, risk ${m.risk}%`).join("\\n")}

Risk controls:
${hundredDayOperatingModel.riskControls.map((c, i) => `${i + 1}. ${c.control}: ${c.action}`).join("\\n")}

Recommendation:
Use the first 100 days to publish all data, rank all risk, inspect the worst 500 projects, freeze suspicious payments, file recovery cases, publish ownership, blacklist repeat offenders, protect whistleblowers, and redesign the 2027 flood-control budget using risk modelling, open contracting, and independent technical review.
`;
                downloadTextFile("practical_100_day_action_plan_memo.txt", content);
                setLastExport("100-day action plan memo downloaded");
              }}
            >
              <Download size={16} />
              Download 100-day action memo
            </button>
          </div>
        </div>

        <div className="blueprintGrid">
          {reformBlueprint.map((item) => (
            <motion.div className="blueprintCard glass" key={item.id} whileHover={{ y: -6 }}>
              <div className="blueprintTop">
                <span>{String(item.id).padStart(2, "0")}</span>
                <button
                  onClick={() => {
                    const mod = reformModules.find((m) => m.id === item.id);
                    if (mod) {
                      setActiveModule(mod);
                      setModalModule(mod);
                    }
                  }}
                >
                  Open module
                </button>
              </div>

              <h3>{item.title}</h3>
              <p>{item.principle}</p>

              <div className="blueprintDetail">
                <h4>Mandate</h4>
                {(item.mandate || []).slice(0, 5).map((x) => (
                  <div key={x}>
                    <CheckCircle2 size={14} />
                    <span>{x}</span>
                  </div>
                ))}
              </div>

              <div className="blueprintDashboard">
                <h4>Dashboard output</h4>
                <p>{item.dashboard}</p>
              </div>

              <div className="blueprintActions">
                <button
                  onClick={() => {
                    const mod = reformModules.find((m) => m.id === item.id);
                    if (mod) setActiveModule(mod);
                    scrollToSection("#modules");
                  }}
                >
                  <ShieldCheck size={15} />
                  View module
                </button>

                <button
                  onClick={() => {
                    launchWorkflow(
                      item.id === 2 ? "freeze" :
                      item.id === 4 ? "inspect" :
                      item.id === 9 ? "recover" :
                      item.id === 10 ? "whistleblower" :
                      "brief",
                      selectedProject
                    );
                  }}
                >
                  <ChevronRight size={15} />
                  Launch workflow
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="blueprintMatrix glass">
          <p className="eyebrow">Implementation matrix</p>
          <h2>People, process, technology, and evidence controls</h2>

          <div className="matrixBlueprintTable">
            <div className="matrixBlueprintHead">
              <span>Control layer</span>
              <span>Purpose</span>
              <span>App implementation</span>
            </div>

            {[
              ["Independent authority", "Avoid political capture and preserve evidence", "Integrity Commission, subpoena tracker, case map"],
              ["Risk-based freeze", "Pause suspicious payments without stopping urgent protection", "Freeze workflow, red-flag score, payment gate"],
              ["Digital ledger", "Make every peso and project traceable", "Registry importer, searchable ledger, Google Maps coordinates"],
              ["Geotagged proof", "Stop payment based on paperwork alone", "Drone, satellite, photo, material-test checklist"],
              ["Technical prioritisation", "Fund projects by flood risk instead of political influence", "Hazard model, exposure score, urgency analytics"],
              ["Contractor integrity", "Detect repeat winners and weak delivery", "Contractor score, variation analysis, blacklist trigger"],
              ["Beneficial ownership", "Expose hidden control and conflicts", "Ownership graph, disclosure score, related-entity flag"],
              ["Real-time audit", "Catch problems before funds disappear", "Pre-audit, live audit, payment audit, post-storm audit"],
              ["Asset recovery", "Return stolen money, not only punish", "Recovery tracker, bond seizure, civil forfeiture workflow"],
              ["Whistleblower protection", "Surface hidden evidence safely", "Anonymous intake, case token, protected disclosure workflow"],
              ["Engineering independence", "Protect technical judgement from political pressure", "Engineering board, hydrology check, technical review"],
              ["Integrated flood management", "Reduce flooding, not just pour concrete", "Watershed, drainage, easement, early-warning modules"],
              ["Citizen audit", "Let communities verify project reality", "Public Portal, citizen reports, complaint clusters"],
              ["Open contracting", "Make procurement machine-readable", "CSV exports, bid table, variation register"],
              ["AI anomaly detection", "Find suspicious patterns faster", "Red-flag analytics, anomaly score, investigation queue"],
              ["Impact measurement", "Judge results by flood reduction", "Flood-depth, duration, household protection metrics"],
              ["Prosecute upward", "Follow money beyond small officials", "Evidence graph, legal build, prosecution memo"],
              ["100-day plan", "Move from scandal to system reform", "Execution timeline, milestone tracker, reform package"]
            ].map(([layer, purpose, implementation]) => (
              <div className="matrixBlueprintRow" key={layer}>
                <strong>{layer}</strong>
                <span>{purpose}</span>
                <span>{implementation}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="blueprintBottomLine glass">
          <p className="eyebrow">System question</p>
          <h2>How do we build a system where stolen flood-control money becomes almost impossible to hide?</h2>

          <div className="bottomLineList">
            {bottomLinePrinciples.map((item) => (
              <div key={item}>
                <CheckCircle2 size={17} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="analytics" className="section analytics">
        <div className="sectionHead">
          <p className="eyebrow">Risk analytics and evidence intelligence</p>
          <h2>Detect where money, engineering, and public safety diverge</h2>
        </div>

        <div className="chartsGrid">
          <div className="chartCard glass wide">
            <h3>Project risk, urgency, maturity, and impact</h3>

            <ResponsiveContainer width="100%" height={330}>
              <ComposedChart data={projectData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.18} />
                <XAxis dataKey="province" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="risk" name="Corruption risk" fill="#fb7185" radius={[8, 8, 0, 0]} />
                <Bar dataKey="urgency" name="Policy urgency" fill="#22d3ee" radius={[8, 8, 0, 0]} />
                <Line dataKey="impact" name="Flood impact score" stroke="#a78bfa" strokeWidth={3} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          <div className="chartCard glass">
            <h3>Budget control status</h3>

            <ResponsiveContainer width="100%" height={330}>
              <PieChart>
                <Pie
                  data={budgetFlow}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={70}
                  outerRadius={110}
                  paddingAngle={4}
                >
                  {budgetFlow.map((entry, index) => (
                    <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>

            <div className="legendDots">
              {budgetFlow.map((b, i) => (
                <span key={b.name}>
                  <i style={{ background: COLORS[i] }}></i>
                  {b.name}
                </span>
              ))}
            </div>
          </div>

          <div className="chartCard glass">
            <h3>Red-flag severity engine</h3>

            <ResponsiveContainer width="100%" height={340}>
              <BarChart data={redFlags} layout="vertical" margin={{ left: 30 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis type="number" />
                <YAxis type="category" dataKey="flag" width={130} />
                <Tooltip />
                <Bar dataKey="severity" fill="#f59e0b" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="chartCard glass">
            <h3>Contractor integrity matrix</h3>

            <ResponsiveContainer width="100%" height={340}>
              <ScatterChart>
                <CartesianGrid opacity={0.16} />
                <XAxis dataKey="wins" name="Wins" />
                <YAxis dataKey="integrity" name="Integrity" />
                <Tooltip cursor={{ strokeDasharray: "3 3" }} />
                <Scatter data={contractors} fill="#38bdf8" />
              </ScatterChart>
            </ResponsiveContainer>

            <p className="hint">
              Many wins plus low integrity means procurement capture risk.
            </p>
          </div>
        </div>
      </section>


      <section id="registry" className="section registrySection">
        <div className="sectionHead">
          <p className="eyebrow">Real data registry</p>
          <h2>Load the public flood-control project registry</h2>
          <p>
            This section is designed to ingest a larger public CSV registry, such as records collected from
            Sumbong sa Pangulo, DPWH transparency pages, ArcGIS dashboards, Kaggle mirrors, LGU documents,
            or other public datasets. Once loaded, the records can be searched and opened in Google Maps.
          </p>
        </div>

        <div className="registryControls glass">
          <div>
            <h3>Registry source</h3>
            <p>
              Expected file path: <strong>public/data/flood_control_projects_registry.csv</strong>
            </p>
          </div>

          <div className="registryButtons">
            <button className="primary" onClick={loadRegistryCsv}>
              <Database size={18} />
              Load registry CSV
            </button>

            <label className="uploadButton">
              <FileText size={18} />
              Upload CSV manually
              <input type="file" accept=".csv,text/csv" onChange={handleRegistryUpload} />
            </label>

            <button
              className="secondary"
              onClick={() => window.open("/data/flood_control_projects_registry.csv", "_blank")}
            >
              <Download size={18} />
              Open CSV file
            </button>
          </div>
        </div>

        <div className="registryStats">
          {[
            ["Loaded records", registryRows.length.toLocaleString(), Database],
            ["Visible after search", filteredRegistryRows.length.toLocaleString(), Search],
            ["With coordinates", registryRows.filter((r) => r.latitude && r.longitude).length.toLocaleString(), MapPinned],
            ["Unique contractors", new Set(registryRows.map((r) => r.contractor).filter(Boolean)).size.toLocaleString(), Building2]
          ].map(([label, value, Icon]) => (
            <div className="glass registryStat" key={label}>
              <Icon size={20} />
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>

        <div className="searchBar glass">
          <Search size={18} />
          <input
            placeholder="Search registry by project, contractor, region, province, year, cost, or work type..."
            value={registryQuery}
            onChange={(e) => setRegistryQuery(e.target.value)}
          />
          <Filter size={18} />
        </div>

        {!registryLoaded && (
          <div className="emptyRegistry glass">
            <Database size={32} />
            <h3>No registry loaded yet</h3>
            <p>
              Click <strong>Load registry CSV</strong> after placing the file in public/data, or upload a CSV manually.
            </p>
          </div>
        )}

        {registryLoaded && (
          <div className="registryTable glass">
            <table>
              <thead>
                <tr>
                  <th>Project</th>
                  <th>Region</th>
                  <th>Location</th>
                  <th>Contractor</th>
                  <th>Cost</th>
                  <th>Year</th>
                  <th>Map</th>
                </tr>
              </thead>

              <tbody>
                {filteredRegistryRows.slice(0, 250).map((row, index) => {
                  const mapUrl =
                    row.google_maps_url ||
                    (row.latitude && row.longitude
                      ? `https://www.google.com/maps?q=${row.latitude},${row.longitude}`
                      : "");

                  return (
                    <tr key={`${row.project_description || row.project_id || "row"}-${index}`}>
                      <td>{row.project_description || row.name || "Unnamed project"}</td>
                      <td>{row.region || "Not specified"}</td>
                      <td>{row.province_city || row.location || "Not specified"}</td>
                      <td>{row.contractor || "Not specified"}</td>
                      <td>
                        {row.contract_cost_php
                          ? `₱${Number(String(row.contract_cost_php).replaceAll(",", "")).toLocaleString()}`
                          : "Not specified"}
                      </td>
                      <td>{row.funding_year || "Not specified"}</td>
                      <td>
                        {mapUrl ? (
                          <button
                            className="tableMapButton"
                            onClick={() => window.open(mapUrl, "_blank", "noopener,noreferrer")}
                          >
                            Open map
                          </button>
                        ) : (
                          <span className="muted">No coordinates</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {filteredRegistryRows.length > 250 && (
              <p className="tableNote">
                Showing first 250 records for performance. Use search to narrow the registry.
              </p>
            )}
          </div>
        )}
      </section>

      <section id="ledger" className="section projectStudio">
        <div className="sectionHead">
          <p className="eyebrow">Searchable forensic ledger</p>
          <h2>Filter projects, inspect risk, and generate decisions</h2>
        </div>

        <div className="searchBar glass">
          <Search size={18} />
          <input
            placeholder="Search by project, province, region, contractor, or status..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <Filter size={18} />
        </div>

        <div className="ledgerTable glass">
          <table>
            <thead>
              <tr>
                <th>Project</th>
                <th>Province</th>
                <th>Contractor</th>
                <th>Budget</th>
                <th>Risk</th>
                <th>Status</th>
                <th>Decision</th>
              </tr>
            </thead>

            <tbody>
              {filteredProjects.map((p) => {
                const score = scoreProject(p);
                return (
                  <tr
                    key={p.name}
                    onClick={() => setSelectedProject(p)}
                    className={selectedProject.name === p.name ? "selectedRow" : ""}
                  >
                    <td>{p.name}</td>
                    <td>{p.province}</td>
                    <td>{p.contractor}</td>
                    <td>₱{p.budget}M</td>
                    <td>
                      <span className={`pill ${score >= 78 ? "danger" : score >= 62 ? "warning" : "success"}`}>
                        {score}
                      </span>
                    </td>
                    <td>
                      <span className={`pill ${statusClass(p.status)}`}>{p.status}</span>
                    </td>
                    <td>{decisionLabel(score)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="studioGrid">
          <div className="glass projectPanel">
            <div className="projectTop">
              <div>
                <p className="eyebrow">Selected project</p>
                <h2>{selectedProject.name}</h2>
                <p>
                  {selectedProject.province} · {selectedProject.region} · Contractor: {selectedProject.contractor}
                </p>
              </div>

              <div className="riskBadge">{selectedScore}</div>
            </div>

            <div className="decision">
              <AlertTriangle size={20} />
              <strong>{decisionLabel(selectedScore)}</strong>
            </div>

            <div className="projectMetrics">
              {["risk", "urgency", "maturity", "completion", "impact"].map((k) => (
                <div key={k}>
                  <span>{k}</span>
                  <b>{selectedProject[k]}</b>
                  <div className="bar">
                    <i style={{ width: `${selectedProject[k]}%` }}></i>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass radarPanel">
            <h3>Evidence geometry</h3>

            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={radarData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" />
                <PolarRadiusAxis angle={30} domain={[0, 100]} />
                <Radar dataKey="A" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.35} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <div className="glass flagPanel">
            <h3>Red flags</h3>
            {selectedProject.redFlags.map((flag) => (
              <div className="flagItem" key={flag}>
                <AlertTriangle size={16} />
                <span>{flag}</span>
              </div>
            ))}
          </div>
        </div>
      </section>











      <section id="observatory3d" className="section observatory3DSection">
        <div className="sectionHead">
          <p className="eyebrow">3D national flood integrity observatory</p>
          <h2>Explore colourful 3D risk towers, animated governance orbits, and system-level reform scenarios</h2>
          <p>
            This module turns national flood-control accountability into an executive visual observatory.
            It shows regional risk, budget exposure, evidence maturity, citizen pressure, recovery potential,
            and system reform pathways in a colourful 3D-style command interface.
          </p>
        </div>

        <div className="observatory3DHero glass">
          <div>
            <p className="eyebrow">Active regional tower</p>
            <h2>{activeTower.name}</h2>
            <p>
              Risk {activeTower.risk}/100, budget at risk ₱{activeTower.budget.toLocaleString()}M,
              evidence maturity {activeTower.evidence}/100, complaints {activeTower.complaints.toLocaleString()},
              recovery potential ₱{activeTower.recovery.toLocaleString()}M.
            </p>

            <div className="observatory3DHeroStats">
              <div>
                <span>Risk</span>
                <strong>{activeTower.risk}</strong>
              </div>
              <div>
                <span>Evidence</span>
                <strong>{activeTower.evidence}</strong>
              </div>
              <div>
                <span>Recovery</span>
                <strong>₱{activeTower.recovery.toLocaleString()}M</strong>
              </div>
            </div>

            <div className="observatory3DActions">
              <button className="primary" onClick={() => scrollToSection("#heatmap")}>
                Open accountability heatmap <ChevronRight size={17} />
              </button>
              <button className="secondary" onClick={() => launchWorkflow("brief", selectedProject)}>
                Generate 3D observatory briefing
              </button>
            </div>
          </div>

          <div className="observatorySignalCard">
            <p className="eyebrow">Dominant system signal</p>
            <h3>{active3DSignal.signal}</h3>
            <p>{active3DSignal.description}</p>

            <div className="observatorySignalMeter">
              <strong>{active3DSignal.value}</strong>
              <div className="bar">
                <i style={{ width: `${active3DSignal.value}%` }}></i>
              </div>
            </div>

            <div className="observatory3DActions">
              <button
                onClick={() => {
                  scrollToSection(active3DSignal.section);
                }}
              >
                Open signal section
              </button>
              <button
                onClick={() => {
                  launchWorkflow(active3DSignal.workflow, selectedProject);
                }}
              >
                Launch workflow
              </button>
            </div>
          </div>
        </div>

        <div className="observatory3DGrid">
          <div className="glass observatory3DPanel wideObservatory3D">
            <h3>Animated 3D regional risk towers</h3>

            <div className="tower3DStage">
              <div className="tower3DSkyGlow glowA"></div>
              <div className="tower3DSkyGlow glowB"></div>
              <div className="tower3DSkyGlow glowC"></div>

              <div className="tower3DFloor">
                {observatory3DTowers.map((tower, index) => (
                  <motion.button
                    key={tower.name}
                    className={`tower3D ${tower.color} ${activeTower.name === tower.name ? "active" : ""}`}
                    style={{
                      left: `${tower.x}%`,
                      height: `${tower.risk * 4.2}px`,
                      transform: `translateZ(${tower.depth}px) rotateX(0deg)`
                    }}
                    onClick={() => setActiveTower(tower)}
                    initial={{ opacity: 0, y: 80, scaleY: 0.3 }}
                    whileInView={{ opacity: 1, y: 0, scaleY: 1 }}
                    transition={{ delay: index * 0.08, type: "spring", stiffness: 90 }}
                    whileHover={{ y: -14, scale: 1.04 }}
                  >
                    <span>{tower.risk}</span>
                    <b>{tower.name}</b>
                    <i>₱{tower.budget.toLocaleString()}M</i>
                  </motion.button>
                ))}
              </div>

              <div className="tower3DAxis xAxis">Regional accountability field</div>
              <div className="tower3DAxis yAxis">Risk intensity</div>
            </div>
          </div>

          <div className="glass observatory3DPanel">
            <h3>3D governance orbit</h3>

            <div className="orbit3D">
              <div className="orbitCore">
                <ShieldCheck size={34} />
                <strong>Integrity OS</strong>
              </div>

              <div className="orbitRing orbitRingA"></div>
              <div className="orbitRing orbitRingB"></div>
              <div className="orbitRing orbitRingC"></div>

              {observatory3DOrbit.map((item) => {
                const rad = (item.angle * Math.PI) / 180;
                const x = 50 + Math.cos(rad) * 38;
                const y = 50 + Math.sin(rad) * 38;

                return (
                  <motion.button
                    key={item.label}
                    className="orbitNode3D"
                    style={{ left: `${x}%`, top: `${y}%` }}
                    onClick={() => scrollToSection(item.section)}
                    whileHover={{ scale: 1.12 }}
                  >
                    <strong>{item.value}</strong>
                    <span>{item.label}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div className="glass observatory3DPanel">
            <h3>System signal selector</h3>

            <div className="signal3DList">
              {observatory3DSignals.map((signal) => (
                <button
                  key={signal.signal}
                  className={active3DSignal.signal === signal.signal ? "active" : ""}
                  onClick={() => setActive3DSignal(signal)}
                >
                  <div>
                    <strong>{signal.signal}</strong>
                    <span>{signal.description}</span>
                  </div>
                  <b>{signal.value}</b>
                </button>
              ))}
            </div>
          </div>

          <div className="glass observatory3DPanel wideObservatory3D">
            <h3>3D reform pathway comparison</h3>

            <div className="scenario3DCards">
              {observatory3DScenarios.map((scenario, index) => (
                <motion.div
                  className="scenario3DCard"
                  key={scenario.title}
                  initial={{ opacity: 0, rotateY: -18, y: 28 }}
                  whileInView={{ opacity: 1, rotateY: 0, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                  whileHover={{ y: -10, rotateX: 4, rotateY: -4 }}
                >
                  <div className="scenario3DHeader">
                    <span>{index + 1}</span>
                    <h3>{scenario.title}</h3>
                  </div>

                  <div className="scenario3DBars">
                    <label>Leakage risk <b>{scenario.leakage}%</b></label>
                    <div className="bar dangerBar"><i style={{ width: `${scenario.leakage}%` }}></i></div>

                    <label>Public protection <b>{scenario.protection}%</b></label>
                    <div className="bar"><i style={{ width: `${scenario.protection}%` }}></i></div>

                    <label>Public trust <b>{scenario.trust}%</b></label>
                    <div className="bar"><i style={{ width: `${scenario.trust}%` }}></i></div>

                    <label>Recovery effectiveness <b>{scenario.recovery}%</b></label>
                    <div className="bar"><i style={{ width: `${scenario.recovery}%` }}></i></div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="glass observatory3DPanel wideObservatory3D">
            <h3>3D observatory command memo</h3>
            <p className="hint">
              Export the current 3D observatory state as an executive memo for leadership, auditors,
              engineers, journalists, or reform teams.
            </p>

            <div className="forensicActions">
              <button
                onClick={() => {
                  const content = `3D National Flood Integrity Observatory Memo

Active regional tower:
${activeTower.name}
Risk: ${activeTower.risk}/100
Budget at risk: PHP ${activeTower.budget}M
Evidence maturity: ${activeTower.evidence}/100
Complaints: ${activeTower.complaints}
Recovery potential: PHP ${activeTower.recovery}M

Dominant system signal:
${active3DSignal.signal}
Signal value: ${active3DSignal.value}/100
Description: ${active3DSignal.description}
Linked section: ${active3DSignal.section}

Regional towers:
${observatory3DTowers.map((x) => `- ${x.name}: risk ${x.risk}, budget PHP ${x.budget}M, evidence ${x.evidence}, recovery PHP ${x.recovery}M`).join("\\n")}

Reform scenarios:
${observatory3DScenarios.map((x) => `- ${x.title}: leakage ${x.leakage}%, protection ${x.protection}%, trust ${x.trust}%, recovery ${x.recovery}%`).join("\\n")}

Recommendation:
Use the 3D observatory to identify regional risk towers, connect them to procurement and evidence signals, launch targeted workflows, and compare reform pathways that reduce leakage while increasing flood protection and public trust.
`;
                  downloadTextFile("3d_flood_integrity_observatory_memo.txt", content);
                  setLastExport("3D observatory memo downloaded");
                }}
              >
                <Download size={16} />
                Download 3D observatory memo
              </button>

              <button onClick={() => scrollToSection("#digitaltwin")}>
                <Waves size={16} />
                Open digital twin
              </button>

              <button onClick={() => scrollToSection("#constellation")}>
                <Network size={16} />
                Open risk constellation
              </button>

              <button onClick={() => scrollToSection("#warroom")}>
                <Gauge size={16} />
                Open War Room
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="heatmap" className="section heatmapSection">
        <div className="sectionHead">
          <p className="eyebrow">National accountability heatmap and command timeline</p>
          <h2>Track regional risk, money at risk, complaints, contractors, recovery potential, and public findings</h2>
          <p>
            This visual command layer shows where the flood-control integrity system is under the most pressure.
            It links regional risk to complaint volume, contractor concentration, budget exposure, recovery potential,
            and the accountability timeline from public report to public finding.
          </p>
        </div>

        <div className="heatHero glass">
          <div>
            <p className="eyebrow">Active region</p>
            <h2>{activeHeatRegion.region}</h2>
            <p>{activeHeatRegion.dominantIssue}</p>

            <div className="heatActionBox">
              <strong>Recommended command action</strong>
              <span>{activeHeatRegion.action}</span>
            </div>

            <div className="heatButtons">
              <button className="primary" onClick={() => scrollToSection("#geomap")}>
                Open geospatial evidence <ChevronRight size={17} />
              </button>

              <button className="secondary" onClick={() => launchWorkflow("brief", selectedProject)}>
                Generate regional briefing
              </button>
            </div>
          </div>

          <div className="heatStatsGrid">
            {heatmapPulseStats.map(([label, value, detail]) => (
              <div key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
                <p>{detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="heatGrid">
          <div className="glass heatMapPanel">
            <h3>Animated regional accountability heatmap</h3>

            <div className="accountabilityMap">
              <div className="heatWaterLabel left">West Philippine Sea</div>
              <div className="heatWaterLabel right">Philippine Sea</div>

              <div className="heatIsland heatLuzon"></div>
              <div className="heatIsland heatVisayas"></div>
              <div className="heatIsland heatMindanao"></div>

              {accountabilityRegions.map((region) => (
                <motion.button
                  key={region.region}
                  className={`heatRegionPin ${
                    region.risk >= 80 ? "high" : region.risk >= 65 ? "medium" : "low"
                  } ${activeHeatRegion.region === region.region ? "active" : ""}`}
                  style={{
                    left: `${region.x}%`,
                    top: `${region.y}%`
                  }}
                  onClick={() => setActiveHeatRegion(region)}
                  whileHover={{ scale: 1.14 }}
                  initial={{ opacity: 0, scale: 0.3 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 130 }}
                >
                  <span>{region.risk}</span>
                  <b>{region.region}</b>
                </motion.button>
              ))}

              <div className="heatWave waveOne"></div>
              <div className="heatWave waveTwo"></div>
              <div className="heatWave waveThree"></div>
            </div>
          </div>

          <div className="glass heatDetailPanel">
            <h3>Regional intelligence</h3>

            <div className="heatRiskDial">
              <span>Regional risk</span>
              <strong>{activeHeatRegion.risk}</strong>
              <div className="bar">
                <i style={{ width: `${activeHeatRegion.risk}%` }}></i>
              </div>
            </div>

            <div className="heatRegionMetrics">
              <div>
                <span>Budget at risk</span>
                <strong>₱{activeHeatRegion.budgetAtRisk.toLocaleString()}M</strong>
              </div>
              <div>
                <span>Projects</span>
                <strong>{activeHeatRegion.projects.toLocaleString()}</strong>
              </div>
              <div>
                <span>Contractors flagged</span>
                <strong>{activeHeatRegion.contractorsFlagged}</strong>
              </div>
              <div>
                <span>Complaints</span>
                <strong>{activeHeatRegion.complaints.toLocaleString()}</strong>
              </div>
              <div>
                <span>Recovery potential</span>
                <strong>₱{activeHeatRegion.recoveryPotential.toLocaleString()}M</strong>
              </div>
            </div>

            <div className="heatActionStack">
              <button onClick={() => scrollToSection("#registry")}>
                <Database size={16} />
                Open registry records
              </button>

              <button onClick={() => scrollToSection("#ownership")}>
                <Network size={16} />
                Open contractor network
              </button>

              <button onClick={() => scrollToSection("#budgetsim")}>
                <BarChart3 size={16} />
                Open budget redesign
              </button>

              <button onClick={() => launchWorkflow("recover", selectedProject)}>
                <Scale size={16} />
                Start recovery workflow
              </button>
            </div>
          </div>

          <div className="glass heatPanel wideHeat">
            <h3>Accountability command timeline</h3>

            <div className="accountabilityTimeline">
              {accountabilityTimeline.map((item, index) => (
                <motion.div
                  className="accountabilityStep"
                  key={item.stage}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.07 }}
                >
                  <div className="timelineNumber">{index + 1}</div>
                  <div>
                    <span>{item.day}</span>
                    <h3>{item.stage}</h3>
                    <p><strong>Owner:</strong> {item.owner}</p>
                    <p><strong>Proof:</strong> {item.proof}</p>
                    <p><strong>Output:</strong> {item.output}</p>
                    <div className="bar">
                      <i style={{ width: `${item.score}%` }}></i>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="glass heatPanel">
            <h3>Animated accountability river</h3>

            <div className="accountabilityRiver">
              {accountabilityFlows.map((flow, index) => (
                <motion.div
                  className="riverFlowItem"
                  key={`${flow.from}-${flow.to}`}
                  initial={{ opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08 }}
                >
                  <div className="riverTop">
                    <strong>{flow.from}</strong>
                    <span>to</span>
                    <strong>{flow.to}</strong>
                  </div>

                  <div className="riverTrack">
                    <i style={{ width: `${Math.min(100, Math.log10(flow.value + 1) * 22)}%` }}></i>
                  </div>

                  <div className="riverMeta">
                    <span>{flow.value.toLocaleString()} items</span>
                    <b>{flow.leakage}% leakage risk</b>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="glass heatPanel">
            <h3>Regional risk ranking</h3>

            <div className="heatRanking">
              {[...accountabilityRegions]
                .sort((a, b) => b.risk - a.risk)
                .map((region, index) => (
                  <button
                    key={region.region}
                    onClick={() => setActiveHeatRegion(region)}
                    className={activeHeatRegion.region === region.region ? "active" : ""}
                  >
                    <span>{index + 1}</span>
                    <strong>{region.region}</strong>
                    <b>{region.risk}</b>
                  </button>
                ))}
            </div>
          </div>

          <div className="glass heatPanel wideHeat">
            <h3>Accountability heatmap memo</h3>
            <p className="hint">
              Generate a national memo summarising regional risk, complaint pressure, budget exposure,
              recovery potential, and the command timeline.
            </p>

            <div className="forensicActions">
              <button
                onClick={() => {
                  const content = `National Accountability Heatmap Memo

Active region:
${activeHeatRegion.region}
Risk: ${activeHeatRegion.risk}/100
Budget at risk: PHP ${activeHeatRegion.budgetAtRisk}M
Projects: ${activeHeatRegion.projects}
Contractors flagged: ${activeHeatRegion.contractorsFlagged}
Complaints: ${activeHeatRegion.complaints}
Recovery potential: PHP ${activeHeatRegion.recoveryPotential}M
Dominant issue: ${activeHeatRegion.dominantIssue}
Recommended action: ${activeHeatRegion.action}

Regional ranking:
${[...accountabilityRegions].sort((a, b) => b.risk - a.risk).map((r, i) => `${i + 1}. ${r.region}, risk ${r.risk}, budget at risk PHP ${r.budgetAtRisk}M, recovery potential PHP ${r.recoveryPotential}M`).join("\\n")}

Accountability timeline:
${accountabilityTimeline.map((x, i) => `${i + 1}. ${x.stage}, ${x.day}, owner: ${x.owner}, output: ${x.output}`).join("\\n")}

Recommendation:
Use the heatmap to allocate inspection teams, freeze suspicious payments, prioritise recovery cases, publish non-sensitive public findings, and redesign future flood-control funding by risk.
`;
                  downloadTextFile("national_accountability_heatmap_memo.txt", content);
                  setLastExport("National accountability heatmap memo downloaded");
                }}
              >
                <Download size={16} />
                Download heatmap memo
              </button>

              <button onClick={() => scrollToSection("#warroom")}>
                <Gauge size={16} />
                Open War Room
              </button>

              <button onClick={() => scrollToSection("#legalcase")}>
                <Scale size={16} />
                Open Legal Case Builder
              </button>

              <button onClick={() => scrollToSection("#publicportal")}>
                <Eye size={16} />
                Open Public Portal
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="digitaltwin" className="section digitalTwinSection">
        <div className="sectionHead">
          <p className="eyebrow">Animated flood lifecycle digital twin</p>
          <h2>Simulate the full system from rainfall to procurement, construction, payment, maintenance, and real flood impact</h2>
          <p>
            This digital twin shows that flood control is not a single concrete project. It is a cycle of climate
            pressure, river-basin response, technical design, procurement, construction evidence, payment control,
            maintenance, storm performance, citizen feedback, and future budget redesign.
          </p>
        </div>

        <div className="twinHero glass">
          <div>
            <p className="eyebrow">Active lifecycle stage</p>
            <h2>{activeTwinStage.title}</h2>
            <p>{activeTwinStage.signal}</p>

            <div className="twinStageDetail">
              <div>
                <strong>Control</strong>
                <span>{activeTwinStage.control}</span>
              </div>
              <div>
                <strong>Failure mode</strong>
                <span>{activeTwinStage.failure}</span>
              </div>
            </div>

            <div className="twinHeroActions">
              <button
                className="primary"
                onClick={() => {
                  if (activeTwinStage.id === "payment") launchWorkflow("freeze", selectedProject);
                  else if (activeTwinStage.id === "construction" || activeTwinStage.id === "design") launchWorkflow("inspect", selectedProject);
                  else if (activeTwinStage.id === "citizens") launchWorkflow("whistleblower", selectedProject);
                  else if (activeTwinStage.id === "procurement") scrollToSection("#ownership");
                  else if (activeTwinStage.id === "budget") scrollToSection("#budgetsim");
                  else if (activeTwinStage.id === "maintenance" || activeTwinStage.id === "impact") scrollToSection("#maintenance");
                  else scrollToSection("#geomap");
                }}
              >
                {activeTwinStage.action} <ChevronRight size={17} />
              </button>

              <button className="secondary" onClick={() => scrollToSection("#coanalyst")}>
                Ask Co-Analyst
              </button>
            </div>
          </div>

          <div className="twinScenarioBox">
            <p className="eyebrow">Scenario comparison</p>
            <h3>{activeTwinScenario.name}</h3>

            <div className="twinScenarioBars">
              <span>Flood reduction <b>{activeTwinScenario.floodReduction}%</b></span>
              <div className="bar"><i style={{ width: `${activeTwinScenario.floodReduction}%` }}></i></div>

              <span>Corruption resistance <b>{activeTwinScenario.corruptionResistance}%</b></span>
              <div className="bar"><i style={{ width: `${activeTwinScenario.corruptionResistance}%` }}></i></div>

              <span>Public trust <b>{activeTwinScenario.publicTrust}%</b></span>
              <div className="bar"><i style={{ width: `${activeTwinScenario.publicTrust}%` }}></i></div>

              <span>Maintenance survival <b>{activeTwinScenario.maintenanceSurvival}%</b></span>
              <div className="bar"><i style={{ width: `${activeTwinScenario.maintenanceSurvival}%` }}></i></div>
            </div>

            <div className="twinScenarioButtons">
              {digitalTwinScenarios.map((scenario) => (
                <button
                  key={scenario.name}
                  className={activeTwinScenario.name === scenario.name ? "active" : ""}
                  onClick={() => setActiveTwinScenario(scenario)}
                >
                  {scenario.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="twinGrid">
          <div className="glass twinCanvasPanel wideTwin">
            <h3>Animated lifecycle loop</h3>

            <div className="twinOrbitCanvas">
              <div className="twinCenterCore">
                <Waves size={36} />
                <strong>Flood Integrity Twin</strong>
                <span>Risk, evidence, money, impact</span>
              </div>

              <div className="twinOrbitRing ringOne"></div>
              <div className="twinOrbitRing ringTwo"></div>
              <div className="twinOrbitRing ringThree"></div>

              {floodTwinStages.map((stage, index) => {
                const angle = (index / floodTwinStages.length) * Math.PI * 2 - Math.PI / 2;
                const radius = 39;
                const x = 50 + Math.cos(angle) * radius;
                const y = 50 + Math.sin(angle) * radius;

                return (
                  <motion.button
                    key={stage.id}
                    className={`twinStageNode ${activeTwinStage.id === stage.id ? "active" : ""} ${
                      stage.risk >= 85 ? "high" : stage.risk >= 72 ? "medium" : "low"
                    }`}
                    style={{ left: `${x}%`, top: `${y}%` }}
                    onClick={() => setActiveTwinStage(stage)}
                    initial={{ opacity: 0, scale: 0.3 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.08, type: "spring", stiffness: 110 }}
                    whileHover={{ scale: 1.12 }}
                  >
                    <span>{stage.icon}</span>
                    <b>{stage.title}</b>
                    <i>{stage.risk}</i>
                  </motion.button>
                );
              })}

              <svg className="twinFlowSvg" viewBox="0 0 100 100" preserveAspectRatio="none">
                {floodTwinStages.map((stage, index) => {
                  const next = floodTwinStages[(index + 1) % floodTwinStages.length];

                  const angle1 = (index / floodTwinStages.length) * Math.PI * 2 - Math.PI / 2;
                  const angle2 = (((index + 1) % floodTwinStages.length) / floodTwinStages.length) * Math.PI * 2 - Math.PI / 2;

                  const r = 39;
                  const x1 = 50 + Math.cos(angle1) * r;
                  const y1 = 50 + Math.sin(angle1) * r;
                  const x2 = 50 + Math.cos(angle2) * r;
                  const y2 = 50 + Math.sin(angle2) * r;

                  return (
                    <motion.line
                      key={`${stage.id}-${next.id}`}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      initial={{ pathLength: 0, opacity: 0 }}
                      whileInView={{ pathLength: 1, opacity: 0.72 }}
                      transition={{ duration: 1.2, delay: index * 0.06 }}
                    />
                  );
                })}
              </svg>
            </div>
          </div>

          <div className="glass twinPanel">
            <h3>System pressure metrics</h3>

            <ResponsiveContainer width="100%" height={360}>
              <ComposedChart data={floodTwinMetrics}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.16} />
                <XAxis dataKey="metric" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="current" name="Current risk" fill="#fb7185" radius={[8, 8, 0, 0]} />
                <Line dataKey="target" name="Target risk" stroke="#22c55e" strokeWidth={3} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          <div className="glass twinPanel">
            <h3>Storm-response event pulses</h3>

            <div className="pulseTimeline">
              {twinPulseEvents.map((event, index) => (
                <motion.div
                  className="pulseEvent"
                  key={event.label}
                  initial={{ opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08 }}
                >
                  <div className="pulseDot">
                    <span></span>
                  </div>
                  <div>
                    <strong>{event.label}</strong>
                    <p>{event.time}</p>
                  </div>
                  <b>{event.severity}</b>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="glass twinPanel wideTwin">
            <h3>Digital twin decision rules</h3>

            <div className="twinRulesGrid">
              {[
                ["Rainfall pressure high", "Activate early warning, drainage clearing, and post-storm inspection queue."],
                ["Procurement risk high", "Require ownership disclosure, open contracting review, and anomaly scoring before award."],
                ["Evidence gap high", "Block payment until drone, geotagged photo, satellite, and material evidence are complete."],
                ["Payment leakage high", "Freeze milestone payment and preserve payment vouchers for legal review."],
                ["Maintenance gap high", "Shift budget from new construction to desilting, repairs, pump stress tests, and lifecycle monitoring."],
                ["Flood impact weak", "Stop repeat funding until flood-depth, duration, evacuation, and road-passability metrics improve."],
                ["Citizen complaints high", "Cluster GPS reports, assign inspection, publish status, and reopen unresolved cases."],
                ["Budget insertion risk high", "Redesign future allocation using flood hazard, exposure, equity, climate, and maintenance scores."]
              ].map(([rule, action]) => (
                <motion.div className="twinRuleCard" key={rule} whileHover={{ y: -5 }}>
                  <CheckCircle2 size={18} />
                  <div>
                    <strong>{rule}</strong>
                    <p>{action}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="forensicActions">
              <button
                onClick={() => {
                  const content = `Flood Lifecycle Digital Twin Memo

Active stage:
${activeTwinStage.title}
Risk: ${activeTwinStage.risk}/100
Signal: ${activeTwinStage.signal}
Control: ${activeTwinStage.control}
Failure mode: ${activeTwinStage.failure}
Recommended action: ${activeTwinStage.action}

Active scenario:
${activeTwinScenario.name}
Flood reduction: ${activeTwinScenario.floodReduction}%
Corruption resistance: ${activeTwinScenario.corruptionResistance}%
Public trust: ${activeTwinScenario.publicTrust}%
Maintenance survival: ${activeTwinScenario.maintenanceSurvival}%

System metrics:
${floodTwinMetrics.map((x) => `- ${x.metric}: current ${x.current}, target ${x.target}`).join("\\n")}

Recommendation:
Use the digital twin to move from construction-only thinking to a full flood-resilience system: forecast, design, procure, verify, pay, maintain, measure impact, learn from citizens, and redesign the next budget.
`;
                  downloadTextFile("flood_lifecycle_digital_twin_memo.txt", content);
                  setLastExport("Flood digital twin memo downloaded");
                }}
              >
                <Download size={16} />
                Download digital twin memo
              </button>

              <button onClick={() => scrollToSection("#constellation")}>
                <Network size={16} />
                Open risk constellation
              </button>

              <button onClick={() => scrollToSection("#budgetsim")}>
                <BarChart3 size={16} />
                Open budget simulator
              </button>

              <button onClick={() => scrollToSection("#maintenance")}>
                <Activity size={16} />
                Open maintenance module
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="constellation" className="section constellationSection">
        <div className="sectionHead">
          <p className="eyebrow">Animated national risk constellation</p>
          <h2>See how projects, contractors, payments, evidence gaps, citizens, maps, and legal pathways connect</h2>
          <p>
            This visual layer turns scattered red flags into an animated system map. It helps leaders see
            whether a case is mainly a contractor problem, evidence problem, payment problem, legal problem,
            maintenance problem, or budget-allocation problem.
          </p>
        </div>

        <div className="constellationHero glass">
          <div>
            <p className="eyebrow">Current risk centre</p>
            <h2>{activeConstellationNode.label}</h2>
            <p>{activeConstellationNode.summary}</p>

            <div className="constellationBadgeRow">
              <span>{activeConstellationNode.type}</span>
              <strong>{activeConstellationNode.risk}/100 risk</strong>
            </div>

            <div className="constellationActions">
              <button
                className="primary"
                onClick={() => scrollToSection(activeConstellationNode.linkedSection)}
              >
                Open linked workspace <ChevronRight size={17} />
              </button>

              <button
                className="secondary"
                onClick={() => {
                  launchWorkflow(
                    activeConstellationNode.type === "Payment" ? "freeze" :
                    activeConstellationNode.type === "Evidence" ? "inspect" :
                    activeConstellationNode.type === "Legal" ? "recover" :
                    activeConstellationNode.type === "Citizen" ? "whistleblower" :
                    "brief",
                    selectedProject
                  );
                }}
              >
                Launch workflow
              </button>
            </div>
          </div>

          <div className="scenarioPanel">
            <p className="eyebrow">Scenario simulator</p>
            <h3>{activeScenario.name}</h3>
            <p>{activeScenario.explanation}</p>

            <div className="scenarioBars">
              <span>Risk reduction <b>{activeScenario.riskReduction}%</b></span>
              <div className="bar"><i style={{ width: `${activeScenario.riskReduction}%` }}></i></div>

              <span>Recovery potential <b>{activeScenario.recoveryPotential}%</b></span>
              <div className="bar"><i style={{ width: `${activeScenario.recoveryPotential}%` }}></i></div>

              <span>Public protection <b>{activeScenario.publicProtection}%</b></span>
              <div className="bar"><i style={{ width: `${activeScenario.publicProtection}%` }}></i></div>
            </div>

            <div className="scenarioButtons">
              {constellationScenarios.map((scenario) => (
                <button
                  key={scenario.name}
                  className={activeScenario.name === scenario.name ? "active" : ""}
                  onClick={() => setActiveScenario(scenario)}
                >
                  {scenario.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="constellationGrid">
          <div className="glass constellationCanvasPanel">
            <div className="constellationCanvas">
              <div className="constellationGlow one"></div>
              <div className="constellationGlow two"></div>
              <div className="constellationGlow three"></div>

              <svg className="constellationSvg" viewBox="0 0 100 100" preserveAspectRatio="none">
                {riskConstellationEdges.map(([fromId, toId, label, risk]) => {
                  const from = riskConstellationNodes.find((n) => n.id === fromId);
                  const to = riskConstellationNodes.find((n) => n.id === toId);
                  if (!from || !to) return null;

                  return (
                    <motion.line
                      key={`${fromId}-${toId}`}
                      x1={from.x}
                      y1={from.y}
                      x2={to.x}
                      y2={to.y}
                      className={risk >= 85 ? "edgeHigh" : risk >= 70 ? "edgeMed" : "edgeLow"}
                      initial={{ pathLength: 0, opacity: 0 }}
                      whileInView={{ pathLength: 1, opacity: 0.8 }}
                      transition={{ duration: 1.4, delay: risk / 300 }}
                    />
                  );
                })}
              </svg>

              {riskConstellationEdges.map(([fromId, toId, label, risk], index) => {
                const from = riskConstellationNodes.find((n) => n.id === fromId);
                const to = riskConstellationNodes.find((n) => n.id === toId);
                if (!from || !to) return null;

                const x = (from.x + to.x) / 2;
                const y = (from.y + to.y) / 2;

                return (
                  <motion.div
                    key={`${fromId}-${toId}-label`}
                    className="edgeLabel"
                    style={{ left: `${x}%`, top: `${y}%` }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 + index * 0.04 }}
                  >
                    {label}
                  </motion.div>
                );
              })}

              {riskConstellationNodes.map((node, index) => (
                <motion.button
                  key={node.id}
                  className={`constellationNode ${
                    node.risk >= 85 ? "nodeHigh" : node.risk >= 70 ? "nodeMed" : "nodeLow"
                  } ${activeConstellationNode.id === node.id ? "active" : ""}`}
                  style={{
                    left: `${node.x}%`,
                    top: `${node.y}%`,
                    width: `${node.size}px`,
                    height: `${node.size}px`
                  }}
                  initial={{ opacity: 0, scale: 0.4 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.06,
                    type: "spring",
                    stiffness: 120
                  }}
                  whileHover={{ scale: 1.12 }}
                  onClick={() => setActiveConstellationNode(node)}
                >
                  <span>{node.risk}</span>
                  <b>{node.label}</b>
                </motion.button>
              ))}
            </div>
          </div>

          <div className="glass constellationPanel">
            <h3>Node intelligence</h3>

            <div className="nodeIntelCard">
              <span>{activeConstellationNode.type}</span>
              <h2>{activeConstellationNode.risk}</h2>
              <p>{activeConstellationNode.summary}</p>
            </div>

            <div className="nodeRelated">
              <h3>Connected signals</h3>

              {riskConstellationEdges
                .filter(([from, to]) => from === activeConstellationNode.id || to === activeConstellationNode.id)
                .map(([from, to, label, risk]) => {
                  const otherId = from === activeConstellationNode.id ? to : from;
                  const other = riskConstellationNodes.find((n) => n.id === otherId);

                  return (
                    <button
                      key={`${from}-${to}`}
                      onClick={() => other && setActiveConstellationNode(other)}
                    >
                      <span>{label}</span>
                      <strong>{other?.label}</strong>
                      <b>{risk}</b>
                    </button>
                  );
                })}
            </div>
          </div>

          <div className="glass constellationPanel wideConstellation">
            <h3>Constellation decision matrix</h3>

            <div className="constellationMatrix">
              {[
                ["If evidence gaps dominate", "Launch field inspection, drone verification, material tests, and chain-of-custody logging."],
                ["If payment exposure dominates", "Freeze milestone payments, preserve vouchers, and review sign-off officials."],
                ["If contractor networks dominate", "Run beneficial ownership disclosure, shared-address screening, and capacity checks."],
                ["If citizen complaints dominate", "Cluster GPS reports, assign LGU validation, and publish complaint-resolution status."],
                ["If legal readiness is weak", "Separate allegation from proof, gather expert opinion, and strengthen court-ready evidence."],
                ["If maintenance gaps dominate", "Require post-storm inspection, maintenance budget, and flood-performance measurement."]
              ].map(([signal, action]) => (
                <div className="constellationMatrixCard" key={signal}>
                  <strong>{signal}</strong>
                  <p>{action}</p>
                </div>
              ))}
            </div>

            <div className="forensicActions">
              <button
                onClick={() => {
                  const content = `Animated National Risk Constellation Memo

Active node:
${activeConstellationNode.label}
Type: ${activeConstellationNode.type}
Risk: ${activeConstellationNode.risk}/100
Summary: ${activeConstellationNode.summary}

Active scenario:
${activeScenario.name}
Risk reduction: ${activeScenario.riskReduction}%
Recovery potential: ${activeScenario.recoveryPotential}%
Public protection: ${activeScenario.publicProtection}%
Explanation: ${activeScenario.explanation}

Network edges:
${riskConstellationEdges.map(([from, to, label, risk]) => `- ${label}: ${from} -> ${to}, risk ${risk}`).join("\\n")}

Recommended next step:
Open the linked workspace, launch the relevant workflow, and convert the dominant risk signal into an evidence-backed decision.
`;
                  downloadTextFile("risk_constellation_memo.txt", content);
                  setLastExport("Risk constellation memo downloaded");
                }}
              >
                <Download size={16} />
                Download constellation memo
              </button>

              <button onClick={() => scrollToSection("#coanalyst")}>
                <Brain size={16} />
                Ask AI Co-Analyst
              </button>

              <button onClick={() => scrollToSection("#warroom")}>
                <Gauge size={16} />
                Open War Room
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="coanalyst" className="section coAnalystSection">
        <div className="sectionHead">
          <p className="eyebrow">Flood Integrity Co-Analyst</p>
          <h2>Ask operational questions and turn project data into clear decisions</h2>
          <p>
            This built-in assistant uses the app’s internal project, contractor, evidence, ownership,
            legal, budget, and maintenance data to produce structured decision support. It is a deterministic
            app assistant, not a replacement for auditors, engineers, lawyers, or investigators.
          </p>
        </div>

        <div className="coAnalystHero glass">
          <div>
            <p className="eyebrow">Ask the co-analyst</p>
            <h2>What should we do next?</h2>
            <p>
              Select a suggested question or type your own. The answer will recommend the relevant evidence,
              workflow, and app section.
            </p>

            <div className="coAnalystInput">
              <textarea
                value={coAnalystQuestion}
                onChange={(e) => setCoAnalystQuestion(e.target.value)}
                placeholder="Ask about project risk, missing evidence, contractor patterns, legal pathway, budget redesign, or maintenance..."
              />
              <button className="primary" onClick={() => generateCoAnalystAnswer()}>
                <Brain size={18} />
                Generate analysis
              </button>
            </div>
          </div>

          <div className="coPromptGrid">
            {coAnalystPrompts.map((prompt) => (
              <button
                key={prompt.question}
                onClick={() => {
                  setCoAnalystQuestion(prompt.question);
                  generateCoAnalystAnswer(prompt.question);
                }}
              >
                {prompt.question}
              </button>
            ))}
          </div>
        </div>

        <div className="coAnalystGrid">
          <div className="glass coAnalystPanel">
            <h3>Selected context</h3>

            <div className="coContextCard">
              <strong>{selectedProject.name}</strong>
              <span>{selectedProject.province} · {selectedProject.contractor}</span>

              <div className="coContextStats">
                <div>
                  <span>Decision risk</span>
                  <b>{scoreProject(selectedProject)}</b>
                </div>
                <div>
                  <span>Evidence maturity</span>
                  <b>{selectedProject.maturity}</b>
                </div>
                <div>
                  <span>Impact</span>
                  <b>{selectedProject.impact}</b>
                </div>
                <div>
                  <span>Completion</span>
                  <b>{selectedProject.completion}</b>
                </div>
              </div>
            </div>

            <div className="coAnalystLinks">
              {[
                ["Project ledger", "#ledger", Database],
                ["Forensic lab", "#forensics", Search],
                ["Ownership engine", "#ownership", Network],
                ["Legal case builder", "#legalcase", Scale],
                ["Budget simulator", "#budgetsim", BarChart3],
                ["Maintenance", "#maintenance", Activity]
              ].map(([label, href, Icon]) => (
                <a
                  key={label}
                  href={href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(href);
                  }}
                >
                  <Icon size={16} />
                  {label}
                  <ChevronRight size={15} />
                </a>
              ))}
            </div>
          </div>

          <div className="glass coAnalystPanel wideCoAnalyst">
            {!coAnalystAnswer ? (
              <div className="emptyCoAnswer">
                <Brain size={36} />
                <h3>No analysis generated yet</h3>
                <p>Choose a suggested question or type your own, then click Generate analysis.</p>
              </div>
            ) : (
              <motion.div
                className="coAnswer"
                key={coAnalystAnswer.timestamp}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <p className="eyebrow">Generated analysis</p>
                <h2>{coAnalystAnswer.title}</h2>
                <p className="coQuestion">Question: {coAnalystAnswer.question}</p>

                <div className="coAnswerBullets">
                  {coAnalystAnswer.bullets.map((item) => (
                    <div key={item}>
                      <CheckCircle2 size={16} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="coRecommendation">
                  <h3>Recommended action</h3>
                  <p>{coAnalystAnswer.recommendation}</p>
                </div>

                <div className="forensicActions">
                  <button
                    onClick={() => {
                      scrollToSection(coAnalystAnswer.section);
                    }}
                  >
                    <ChevronRight size={16} />
                    Open linked section
                  </button>

                  <button
                    onClick={() => {
                      launchWorkflow(
                        coAnalystAnswer.section === "#forensics" ? "inspect" :
                        coAnalystAnswer.section === "#warroom" ? "freeze" :
                        coAnalystAnswer.section === "#legalcase" ? "recover" :
                        coAnalystAnswer.section === "#publicportal" ? "whistleblower" :
                        "brief",
                        selectedProject
                      );
                    }}
                  >
                    <Brain size={16} />
                    Launch recommended workflow
                  </button>

                  <button
                    onClick={() => {
                      const content = `Flood Integrity Co-Analyst Memo

Timestamp: ${coAnalystAnswer.timestamp}
Project: ${coAnalystAnswer.project}
Question: ${coAnalystAnswer.question}
Decision-risk score: ${coAnalystAnswer.score}/100

Analysis:
${coAnalystAnswer.bullets.map((x) => `- ${x}`).join("\\n")}

Recommended action:
${coAnalystAnswer.recommendation}

Linked section:
${coAnalystAnswer.section}
`;
                      downloadTextFile(`${coAnalystAnswer.project.replaceAll(" ", "_")}_co_analyst_memo.txt`, content);
                      setLastExport("Co-analyst memo downloaded");
                    }}
                  >
                    <Download size={16} />
                    Download memo
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      <section id="roles" className="section roleSection">
        <div className="sectionHead">
          <p className="eyebrow">Role-based command centre</p>
          <h2>One platform, different views for citizens, auditors, engineers, prosecutors, LGUs, executives, and data scientists</h2>
          <p>
            Flood-control accountability requires different people to see different signals. This layer
            converts the same evidence into role-specific questions, tools, dashboards, and action workflows.
          </p>
        </div>

        <div className="roleSelector glass">
          {roleCommandProfiles.map((profile) => (
            <button
              key={profile.role}
              className={activeRole.role === profile.role ? "active" : ""}
              onClick={() => setActiveRole(profile)}
            >
              {profile.role}
            </button>
          ))}
        </div>

        <div className="roleHero glass">
          <div>
            <p className="eyebrow">Active role</p>
            <h2>{activeRole.role}</h2>
            <p>{activeRole.mission}</p>

            <div className="roleActionButtons">
              <button
                className="primary"
                onClick={() => launchWorkflow(roleWorkflowMap[activeRole.role] || "brief", selectedProject)}
              >
                <ChevronRight size={17} />
                {activeRole.action}
              </button>

              <button
                className="secondary"
                onClick={() => scrollToSection(activeRole.linkedSections[0])}
              >
                Open primary workspace
              </button>
            </div>
          </div>

          <div className="roleKpiGrid">
            {activeRole.kpis.map(([label, value]) => (
              <div key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="roleGrid">
          <div className="glass rolePanel">
            <h3>Key questions for this role</h3>

            <div className="roleQuestionList">
              {activeRole.primaryQuestions.map((q, index) => (
                <div key={q}>
                  <span>{index + 1}</span>
                  <p>{q}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass rolePanel">
            <h3>Tools and workflows</h3>

            <div className="roleToolList">
              {activeRole.tools.map((tool) => (
                <div key={tool}>
                  <CheckCircle2 size={16} />
                  <span>{tool}</span>
                </div>
              ))}
            </div>

            <div className="roleLinkedSections">
              <h3>Linked sections</h3>

              {activeRole.linkedSections.map((href) => {
                const item = navItems.find((n) => `#${n.id}` === href);
                const label = item ? item.label : href.replace("#", "");
                const Icon = item ? item.icon : ChevronRight;

                return (
                  <a
                    key={href}
                    href={href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(href);
                    }}
                  >
                    <Icon size={16} />
                    {label}
                    <ChevronRight size={15} />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="glass rolePanel wideRole">
            <h3>Role-specific operating model</h3>

            <div className="roleOperatingGrid">
              {[
                ["Input", "Project records, complaints, maps, photos, payments, ownership, and technical evidence."],
                ["Question", activeRole.primaryQuestions[0]],
                ["Analysis", `The ${activeRole.role} view filters the platform to the decisions and evidence most relevant to this user.`],
                ["Action", activeRole.action],
                ["Output", "A role-specific decision, report, inspection, complaint, dataset, or case memo."],
                ["Feedback", "Outcomes update risk scores, public status, evidence maturity, and future budget decisions."]
              ].map(([title, detail]) => (
                <div className="roleOperatingCard" key={title}>
                  <strong>{title}</strong>
                  <p>{detail}</p>
                </div>
              ))}
            </div>

            <div className="forensicActions">
              <button
                onClick={() => {
                  const content = `Role-Based Command Brief

Role: ${activeRole.role}
Mission: ${activeRole.mission}

Primary questions:
${activeRole.primaryQuestions.map((x, i) => `${i + 1}. ${x}`).join("\\n")}

Tools:
${activeRole.tools.map((x) => `- ${x}`).join("\\n")}

KPIs:
${activeRole.kpis.map(([label, value]) => `- ${label}: ${value}`).join("\\n")}

Recommended action:
${activeRole.action}

Linked sections:
${activeRole.linkedSections.join(", ")}
`;
                  downloadTextFile(`${activeRole.role.replaceAll(" ", "_").toLowerCase()}_command_brief.txt`, content);
                  setLastExport(`${activeRole.role} command brief downloaded`);
                }}
              >
                <Download size={16} />
                Download role brief
              </button>

              <button onClick={() => launchWorkflow(roleWorkflowMap[activeRole.role] || "brief", selectedProject)}>
                <ChevronRight size={16} />
                Launch role workflow
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="maintenance" className="section maintenanceSection">
        <div className="sectionHead">
          <p className="eyebrow">Maintenance, lifecycle, and post-storm performance</p>
          <h2>Make sure flood-control projects keep working after payment, turnover, and typhoons</h2>
          <p>
            A project is not successful just because it was built. It must survive storms, remain maintained,
            reduce flood depth and duration, keep roads passable, and protect households during real events.
          </p>
        </div>

        <div className="maintenanceHero glass">
          <div>
            <p className="eyebrow">Lifecycle performance posture</p>
            <h2>56/100</h2>
            <p>
              The system shows moderate construction evidence but weak post-storm verification,
              maintenance funding visibility, drainage cleaning evidence, and long-term performance monitoring.
            </p>
          </div>

          <div className="stormChart">
            <ResponsiveContainer width="100%" height={300}>
              <ComposedChart data={stormEvents}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.16} />
                <XAxis dataKey="event" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="rainfall" name="Rainfall mm" fill="#38bdf8" radius={[8, 8, 0, 0]} />
                <Line dataKey="floodDepthBefore" name="Flood depth before m" stroke="#fb7185" strokeWidth={3} />
                <Line dataKey="floodDepthAfter" name="Flood depth after m" stroke="#22c55e" strokeWidth={3} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="maintenanceGrid">
          <div className="glass maintenancePanel wideMaintenance">
            <h3>Project maintenance and post-storm status</h3>

            <div className="maintenanceCards">
              {maintenanceProjects.map((item) => {
                const linkedProject = projectData.find((p) => p.name === item.project) || selectedProject;
                const combinedScore = Math.round((item.maintenanceScore + item.postStormScore) / 2);

                return (
                  <motion.div className="maintenanceCard" key={item.project} whileHover={{ y: -5 }}>
                    <div className="maintenanceTop">
                      <Activity size={18} />
                      <span className={`pill ${combinedScore < 50 ? "danger" : combinedScore < 65 ? "warning" : "success"}`}>
                        {combinedScore}% lifecycle
                      </span>
                    </div>

                    <h3>{item.project}</h3>
                    <p>{item.status}</p>

                    <div className="maintenanceFacts">
                      <span>Owner <b>{item.owner}</b></span>
                      <span>Maintenance budget <b>₱{item.maintenanceBudget}M</b></span>
                      <span>Last inspection <b>{item.lastInspection}</b></span>
                    </div>

                    <div className="maintenanceBars">
                      <span>Maintenance score <b>{item.maintenanceScore}</b></span>
                      <div className="bar"><i style={{ width: `${item.maintenanceScore}%` }}></i></div>
                      <span>Post-storm score <b>{item.postStormScore}</b></span>
                      <div className="bar"><i style={{ width: `${item.postStormScore}%` }}></i></div>
                    </div>

                    <div className="maintenanceAlertList">
                      {item.alerts.map((alert) => (
                        <div key={alert}>
                          <AlertTriangle size={14} />
                          <span>{alert}</span>
                        </div>
                      ))}
                    </div>

                    <div className="maintenanceActions">
                      <button
                        onClick={() => {
                          setSelectedProject(linkedProject);
                          launchWorkflow("inspect", linkedProject);
                        }}
                      >
                        Inspect
                      </button>
                      <button
                        onClick={() => {
                          setBriefProject(linkedProject);
                          launchWorkflow("brief", linkedProject);
                        }}
                      >
                        Brief
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="glass maintenancePanel">
            <h3>Maintenance failure alerts</h3>

            {maintenanceAlerts.map((item) => (
              <div className="maintenanceAlert" key={item.alert}>
                <div>
                  <strong>{item.alert}</strong>
                  <p>{item.consequence}</p>
                  <span>{item.action}</span>
                </div>
                <b>{item.severity}</b>
              </div>
            ))}
          </div>

          <div className="glass maintenancePanel">
            <h3>Flood-depth and duration improvement</h3>

            <ResponsiveContainer width="100%" height={360}>
              <ComposedChart data={stormEvents}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.16} />
                <XAxis dataKey="event" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="durationBefore" name="Duration before h" fill="#fb7185" radius={[8, 8, 0, 0]} />
                <Bar dataKey="durationAfter" name="Duration after h" fill="#22c55e" radius={[8, 8, 0, 0]} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          <div className="glass maintenancePanel wideMaintenance">
            <h3>Lifecycle control model</h3>

            <div className="lifecycleGrid">
              {lifecycleStages.map((item, index) => (
                <motion.div className="lifecycleCard" key={item.stage} whileHover={{ y: -5 }}>
                  <span>{index + 1}</span>
                  <h3>{item.stage}</h3>
                  <p><strong>Control:</strong> {item.control}</p>
                  <p><strong>Failure mode:</strong> {item.failureMode}</p>
                  <p><strong>Evidence:</strong> {item.evidence}</p>
                </motion.div>
              ))}
            </div>

            <div className="forensicActions">
              <button
                onClick={() => {
                  const content = `Maintenance and Post-Storm Performance Memo

Purpose:
Ensure flood-control projects remain effective after construction, payment, turnover, and real storms.

Project maintenance status:
${maintenanceProjects.map((x) => `- ${x.project}: maintenance ${x.maintenanceScore}%, post-storm ${x.postStormScore}%, status: ${x.status}`).join("\\n")}

Key alerts:
${maintenanceAlerts.map((x) => `- ${x.alert}: severity ${x.severity}, action: ${x.action}`).join("\\n")}

Lifecycle controls:
${lifecycleStages.map((x, i) => `${i + 1}. ${x.stage}: ${x.control}. Failure mode: ${x.failureMode}`).join("\\n")}

Recommendation:
Do not treat completion as success. Require maintenance budget, post-storm inspection, flood-depth reduction, flood-duration reduction, and public performance reporting before repeat funding.
`;
                  downloadTextFile("maintenance_post_storm_performance_memo.txt", content);
                  setLastExport("Maintenance and post-storm memo downloaded");
                }}
              >
                <Download size={16} />
                Download maintenance memo
              </button>

              <button onClick={() => scrollToSection("#publicportal")}>
                <Eye size={16} />
                Open public reports
              </button>

              <button onClick={() => scrollToSection("#geomap")}>
                <MapPinned size={16} />
                Open geo map
              </button>

              <button onClick={() => scrollToSection("#budgetsim")}>
                <BarChart3 size={16} />
                Open budget simulator
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="budgetsim" className="section budgetSimSection">
        <div className="sectionHead">
          <p className="eyebrow">Budget redesign and flood-risk prioritisation simulator</p>
          <h2>Move flood-control funding from political allocation to measurable public protection</h2>
          <p>
            This simulator compares historical-style allocations against risk-based, climate-based,
            poverty-and-exposure-based, and maintenance-first allocation models. The goal is to fund the
            right project, in the right place, for the right reason, with verifiable impact.
          </p>
        </div>

        <div className="budgetHero glass">
          <div>
            <p className="eyebrow">2027 reform target</p>
            <h2>Risk-based budget</h2>
            <p>
              A reformed budget should prioritise flood hazard, exposed population, poverty vulnerability,
              food-security risk, critical infrastructure, cost-benefit value, climate adaptation, and maintenance feasibility.
            </p>
          </div>

          <div className="budgetModelGrid">
            {budgetModels.map((model) => (
              <motion.div className="budgetModelCard" key={model.model} whileHover={{ y: -5 }}>
                <h3>{model.model}</h3>
                <p>{model.description}</p>
                <div className="modelBars">
                  <span>Transparency <b>{model.transparency}</b></span>
                  <div className="bar"><i style={{ width: `${model.transparency}%` }}></i></div>
                  <span>Flood protection <b>{model.floodProtection}</b></span>
                  <div className="bar"><i style={{ width: `${model.floodProtection}%` }}></i></div>
                  <span>Corruption resistance <b>{model.corruptionResistance}</b></span>
                  <div className="bar"><i style={{ width: `${model.corruptionResistance}%` }}></i></div>
                  <span>Equity <b>{model.equity}</b></span>
                  <div className="bar"><i style={{ width: `${model.equity}%` }}></i></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="budgetGrid">
          <div className="glass budgetPanel wideBudget">
            <h3>Old allocation versus risk-based allocation</h3>
            <ResponsiveContainer width="100%" height={380}>
              <ComposedChart data={budgetRegions}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.16} />
                <XAxis dataKey="region" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="oldBudget" name="Old allocation %" fill="#fb7185" radius={[8, 8, 0, 0]} />
                <Bar dataKey="riskBasedBudget" name="Risk-based allocation %" fill="#22d3ee" radius={[8, 8, 0, 0]} />
                <Line dataKey="politicalInsertionRisk" name="Political insertion risk" stroke="#f59e0b" strokeWidth={3} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          <div className="glass budgetPanel">
            <h3>Regional technical priority score</h3>
            <div className="regionalScoreList">
              {budgetRegions.map((r) => {
                const score = Math.round(
                  r.floodRisk * 0.25 +
                  r.exposure * 0.2 +
                  r.poverty * 0.15 +
                  r.foodSecurity * 0.15 +
                  r.climate * 0.15 +
                  (100 - r.maintenance) * 0.1
                );

                return (
                  <div className="regionalScoreItem" key={r.region}>
                    <div>
                      <strong>{r.region}</strong>
                      <span>{r.recommendation}</span>
                    </div>
                    <b>{score}</b>
                    <div className="bar">
                      <i style={{ width: `${score}%` }}></i>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="glass budgetPanel">
            <h3>Political insertion risk</h3>
            <ResponsiveContainer width="100%" height={340}>
              <BarChart data={budgetRegions} layout="vertical" margin={{ left: 40 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.16} />
                <XAxis type="number" />
                <YAxis type="category" dataKey="region" width={120} />
                <Tooltip />
                <Bar dataKey="politicalInsertionRisk" fill="#f59e0b" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="glass budgetPanel wideBudget">
            <h3>Project-level budget recommendation engine</h3>

            <div className="recommendationTable">
              <table>
                <thead>
                  <tr>
                    <th>Project</th>
                    <th>Old decision</th>
                    <th>New decision</th>
                    <th>Reason</th>
                    <th>Budget effect</th>
                    <th>Protection</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {projectBudgetRecommendations.map((item) => (
                    <tr key={item.project}>
                      <td>{item.project}</td>
                      <td>{item.oldDecision}</td>
                      <td>{item.newDecision}</td>
                      <td>{item.reason}</td>
                      <td>
                        {item.savings >= 0 ? (
                          <span className="pill success">Save ₱{item.savings}M</span>
                        ) : (
                          <span className="pill info">Add ₱{Math.abs(item.savings)}M</span>
                        )}
                      </td>
                      <td>
                        <div className="courtReadyMini">
                          <b>{item.publicProtection}%</b>
                          <div className="bar"><i style={{ width: `${item.publicProtection}%` }}></i></div>
                        </div>
                      </td>
                      <td>
                        <button
                          className="tableMapButton"
                          onClick={() => {
                            const p = projectData.find((x) => x.name === item.project) || selectedProject;
                            setSelectedProject(p);
                            launchWorkflow(item.newDecision.toLowerCase().includes("freeze") ? "freeze" : "brief", p);
                          }}
                        >
                          Launch
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="forensicActions">
              <button
                onClick={() => {
                  const content = `2027 Flood-Control Budget Reform Memo

Purpose:
Move flood-control allocation from political insertion risk to measurable flood-risk reduction, public exposure protection, and climate adaptation.

Funding criteria:
1. Flood hazard
2. Population exposed
3. Poverty vulnerability
4. Agricultural and food-security risk
5. Critical infrastructure risk
6. Cost-benefit analysis
7. Climate adaptation value
8. Maintenance feasibility

Regional recommendation:
${budgetRegions.map((r) => `- ${r.region}: old ${r.oldBudget}%, risk-based ${r.riskBasedBudget}%, insertion risk ${r.politicalInsertionRisk}%, recommendation: ${r.recommendation}`).join("\\n")}

Project-level recommendation:
${projectBudgetRecommendations.map((x) => `- ${x.project}: ${x.newDecision}. Reason: ${x.reason}`).join("\\n")}

Policy recommendation:
Require every funded project to pass technical ranking, hydrological justification, ownership disclosure, geotagged evidence readiness, maintenance plan, and measurable flood-impact target.
`;
                  downloadTextFile("2027_flood_control_budget_reform_memo.txt", content);
                  setLastExport("2027 budget reform memo downloaded");
                }}
              >
                <Download size={16} />
                Download 2027 budget reform memo
              </button>

              <button onClick={() => scrollToSection("#blueprint")}>
                <Landmark size={16} />
                Open reform blueprint
              </button>

              <button onClick={() => scrollToSection("#analytics")}>
                <BarChart3 size={16} />
                Open analytics
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="legalcase" className="section legalCaseSection">
        <div className="sectionHead">
          <p className="eyebrow">Legal case and evidence chain-of-custody builder</p>
          <h2>Convert audit findings into due-process-safe cases, recovery actions, and prosecution-ready bundles</h2>
          <p>
            This module organises allegations, evidence, technical validation, responsible parties,
            case pathways, due-process safeguards, and asset recovery routes. It does not presume guilt,
            it structures evidence so investigators can act lawfully and transparently.
          </p>
        </div>

        <div className="legalHero glass">
          <div>
            <p className="eyebrow">Case readiness posture</p>
            <h2>58/100</h2>
            <p>
              The system has strong payment and ledger evidence, but many cases still need better physical
              proof, beneficial ownership linkage, expert technical opinion, and witness protection.
            </p>
          </div>

          <div className="legalPipeline">
            {legalCasePipeline.map((item, index) => (
              <div className="legalPipelineItem" key={item.stage}>
                <span>{index + 1}</span>
                <div>
                  <strong>{item.stage}</strong>
                  <p>{item.description}</p>
                </div>
                <b>{item.count}</b>
              </div>
            ))}
          </div>
        </div>

        <div className="legalGrid">
          <div className="glass legalPanel wideLegal">
            <h3>Case pathway selector</h3>

            <div className="caseTypeGrid">
              {legalCaseTypes.map((item) => (
                <motion.div className="caseTypeCard" key={item.type} whileHover={{ y: -5 }}>
                  <div className="caseTypeTop">
                    <Scale size={18} />
                    <span className={`pill ${item.readiness >= 70 ? "success" : item.readiness >= 55 ? "warning" : "danger"}`}>
                      {item.readiness}% ready
                    </span>
                  </div>

                  <h3>{item.type}</h3>
                  <p>{item.purpose}</p>

                  <div className="caseEvidenceList">
                    <h4>Evidence needed</h4>
                    {item.evidenceNeeded.map((ev) => (
                      <div key={ev}>
                        <CheckCircle2 size={14} />
                        <span>{ev}</span>
                      </div>
                    ))}
                  </div>

                  <div className="casePathway">
                    <strong>Pathway</strong>
                    <span>{item.pathway}</span>
                  </div>

                  <button
                    onClick={() => {
                      launchWorkflow(
                        item.type.includes("Civil") ? "recover" :
                        item.type.includes("blacklisting") ? "brief" :
                        item.type.includes("Criminal") ? "brief" :
                        "brief",
                        selectedProject
                      );
                    }}
                  >
                    Build case memo <ChevronRight size={15} />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="glass legalPanel wideLegal">
            <h3>Evidence chain of custody</h3>
            <p className="hint">
              Every piece of evidence should be timestamped, source-linked, GPS-linked where relevant,
              hashed, reviewed, and assigned a court-readiness score.
            </p>

            <div className="chainTable">
              <table>
                <thead>
                  <tr>
                    <th>Evidence ID</th>
                    <th>Item</th>
                    <th>Project</th>
                    <th>Source</th>
                    <th>Status</th>
                    <th>Hash</th>
                    <th>Court-ready</th>
                  </tr>
                </thead>

                <tbody>
                  {evidenceChain.map((ev) => (
                    <tr key={ev.id}>
                      <td>{ev.id}</td>
                      <td>{ev.item}</td>
                      <td>{ev.project}</td>
                      <td>{ev.source}</td>
                      <td>
                        <span className={`pill ${
                          ev.status === "Verified" ? "success" :
                          ev.status === "Pending" ? "warning" :
                          "danger"
                        }`}>
                          {ev.status}
                        </span>
                      </td>
                      <td>{ev.hash}</td>
                      <td>
                        <div className="courtReadyMini">
                          <b>{ev.courtReady}%</b>
                          <div className="bar">
                            <i style={{ width: `${ev.courtReady}%` }}></i>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="glass legalPanel">
            <h3>Due-process safeguards</h3>

            <div className="safeguardList">
              {dueProcessSafeguards.map((item) => (
                <div key={item}>
                  <ShieldCheck size={16} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass legalPanel">
            <h3>Case action centre</h3>
            <p>
              Generate structured memos without claiming guilt. The output should separate allegation,
              evidence, uncertainty, technical findings, legal pathway, and recommended next action.
            </p>

            <div className="legalActionStack">
              <button onClick={() => launchWorkflow("brief", selectedProject)}>
                <FileText size={16} />
                Generate legal triage memo
              </button>

              <button onClick={() => launchWorkflow("recover", selectedProject)}>
                <Scale size={16} />
                Generate recovery route
              </button>

              <button onClick={() => scrollToSection("#forensics")}>
                <Search size={16} />
                Open forensic evidence
              </button>

              <button onClick={() => scrollToSection("#ownership")}>
                <Network size={16} />
                Open ownership graph
              </button>

              <button
                onClick={() => {
                  const content = `Legal Case and Evidence Chain-of-Custody Memo

Selected Project: ${selectedProject.name}
Contractor: ${selectedProject.contractor}
Decision-risk score: ${scoreProject(selectedProject)}/100
Recommended action: ${decisionLabel(scoreProject(selectedProject))}

Due Process Note:
This memo organises allegations, evidence, uncertainty, and recommended next steps. It does not determine guilt.

Possible Case Pathways:
${legalCaseTypes.map((x) => `- ${x.type}: ${x.pathway}, readiness ${x.readiness}%`).join("\\n")}

Evidence Chain:
${evidenceChain.map((x) => `- ${x.id}: ${x.item}, project: ${x.project}, status: ${x.status}, court-ready: ${x.courtReady}%, hash: ${x.hash}`).join("\\n")}

Due-Process Safeguards:
${dueProcessSafeguards.map((x, i) => `${i + 1}. ${x}`).join("\\n")}

Recommended Next Steps:
1. Verify physical evidence through independent engineering inspection.
2. Preserve all payment records and evidence hashes.
3. Review beneficial ownership and related-party links.
4. Select administrative, civil recovery, criminal referral, or blacklisting pathway.
5. Publish a non-sensitive public accountability summary.
`;
                  downloadTextFile(`${selectedProject.name.replaceAll(" ", "_")}_legal_case_memo.txt`, content);
                  setLastExport(`${selectedProject.name} legal case memo downloaded`);
                }}
              >
                <Download size={16} />
                Download legal case memo
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="ownership" className="section ownershipSection">
        <div className="sectionHead">
          <p className="eyebrow">Beneficial ownership and procurement anomaly engine</p>
          <h2>Expose hidden control, repeat winners, dummy firms, split contracts, and inflated procurement patterns</h2>
          <p>
            This module connects contractor ownership, related companies, shared addresses, political exposure,
            contract concentration, variation orders, and payment timing into one investigation-ready view.
          </p>
        </div>

        <div className="ownershipHero glass">
          <div>
            <p className="eyebrow">Ownership transparency posture</p>
            <h2>47/100</h2>
            <p>
              A low score means several contractors require stronger beneficial ownership disclosure,
              subcontractor mapping, shared-address screening, and conflict-of-interest review before future awards.
            </p>
          </div>

          <div className="ownershipTrend">
            <ResponsiveContainer width="100%" height={260}>
              <ComposedChart data={procurementScoreTrend}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.16} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="anomaly" name="Anomaly risk" fill="#fb7185" radius={[8, 8, 0, 0]} />
                <Line dataKey="ownership" name="Ownership transparency" stroke="#22d3ee" strokeWidth={3} />
                <Line dataKey="delivery" name="Delivery confidence" stroke="#22c55e" strokeWidth={3} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="ownershipGrid">
          <div className="glass ownershipPanel wideOwnership">
            <h3>Beneficial ownership risk register</h3>

            <div className="ownershipCards">
              {ownershipEntities.map((entity) => (
                <motion.div className="ownershipCard" key={entity.contractor} whileHover={{ y: -5 }}>
                  <div className="ownershipTop">
                    <Network size={18} />
                    <span className={`pill ${entity.risk >= 80 ? "danger" : entity.risk >= 60 ? "warning" : "success"}`}>
                      Risk {entity.risk}
                    </span>
                  </div>

                  <h3>{entity.contractor}</h3>
                  <p>Beneficial owner: <strong>{entity.beneficialOwner}</strong></p>

                  <div className="ownershipFacts">
                    <span>Directors <b>{entity.declaredDirectors}</b></span>
                    <span>Related companies <b>{entity.relatedCompanies}</b></span>
                    <span>Shared address <b>{entity.sharedAddress ? "Yes" : "No"}</b></span>
                    <span>Political exposure <b>{entity.politicalExposure}</b></span>
                    <span>New-company risk <b>{entity.newCompanyRisk}</b></span>
                    <span>Disclosure score <b>{entity.disclosureScore}</b></span>
                  </div>

                  <div className="ownershipFlags">
                    {entity.flags.map((flag) => (
                      <div key={flag}>
                        <AlertTriangle size={14} />
                        <span>{flag}</span>
                      </div>
                    ))}
                  </div>

                  <div className="ownershipActions">
                    <button onClick={() => launchWorkflow("brief", selectedProject)}>
                      Generate ownership memo
                    </button>
                    <button onClick={() => launchWorkflow("recover", selectedProject)}>
                      Recovery review
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="glass ownershipPanel">
            <h3>Procurement anomaly detector</h3>

            {procurementAnomalies.map((item) => (
              <div className="anomalyItem" key={item.anomaly}>
                <div>
                  <strong>{item.anomaly}</strong>
                  <p>{item.explanation}</p>
                  <span>Affected: {item.affected}</span>
                </div>
                <b>{item.severity}</b>
                <button
                  onClick={() =>
                    launchWorkflow(
                      item.action.toLowerCase().includes("freeze") ? "freeze" :
                      item.action.toLowerCase().includes("payment") ? "freeze" :
                      item.action.toLowerCase().includes("recover") ? "recover" :
                      "brief",
                      selectedProject
                    )
                  }
                >
                  {item.action}
                </button>
              </div>
            ))}
          </div>

          <div className="glass ownershipPanel">
            <h3>Ownership graph</h3>
            <p className="hint">
              This simplified graph highlights control relationships, shared addresses, repeat winners,
              and suspicious procurement links.
            </p>

            <div className="ownershipNetwork">
              {ownershipNetworkEdges.map(([from, to, relation, risk]) => (
                <motion.div
                  className={`ownershipEdge ${risk >= 85 ? "high" : risk >= 70 ? "medium" : "low"}`}
                  key={`${from}-${to}`}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="edgeNode">{from}</div>
                  <div className="edgeRelation">
                    <span>{relation}</span>
                  </div>
                  <div className="edgeNode">{to}</div>
                  <b>{risk}</b>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="glass ownershipPanel wideOwnership">
            <h3>Procurement controls to make capture harder</h3>

            <div className="controlGrid">
              {[
                ["No disclosure, no contract", "Reject bidders without verified beneficial ownership disclosure."],
                ["Shared-address screening", "Flag contractors using the same address, directors, phone numbers, or related entities."],
                ["Contractor capacity test", "Compare awarded workload against equipment, staff, capital, and delivery history."],
                ["Cost-per-unit benchmarking", "Compare cost per metre, pump, drainage segment, or household protected."],
                ["Split-contract aggregation", "Detect related contracts broken into smaller packages."],
                ["Variation-order control", "Require independent approval when variations exceed expected thresholds."],
                ["Subcontractor transparency", "Publish subcontractors and related-party relationships."],
                ["Conflict-of-interest review", "Screen links to officials, relatives, donors, or politically exposed persons."]
              ].map(([title, detail]) => (
                <div className="controlCard" key={title}>
                  <CheckCircle2 size={18} />
                  <div>
                    <strong>{title}</strong>
                    <p>{detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="forensicActions">
              <button
                onClick={() => {
                  const content = `Beneficial Ownership and Procurement Anomaly Memo

Purpose:
Expose hidden contractor control, repeated winners, shared-address networks, split contracts, and inflated procurement patterns.

Highest-risk entities:
${ownershipEntities.map((x) => `- ${x.contractor}: risk ${x.risk}, owner: ${x.beneficialOwner}, disclosure score ${x.disclosureScore}`).join("\\n")}

Procurement anomalies:
${procurementAnomalies.map((x) => `- ${x.anomaly}: severity ${x.severity}, action: ${x.action}`).join("\\n")}

Recommended controls:
- No beneficial ownership disclosure, no public works contract.
- Screen shared addresses, shared directors, and related companies.
- Benchmark cost per unit of work.
- Aggregate split contracts.
- Control variation orders.
- Publish subcontractors.
- Trigger blacklisting review for repeat red flags.
`;
                  downloadTextFile("beneficial_ownership_procurement_anomaly_memo.txt", content);
                  setLastExport("Ownership and procurement anomaly memo downloaded");
                }}
              >
                <Download size={16} />
                Download ownership memo
              </button>

              <button onClick={() => scrollToSection("#contractors")}>
                <Building2 size={16} />
                Open contractor registry
              </button>

              <button onClick={() => scrollToSection("#forensics")}>
                <Search size={16} />
                Open forensic lab
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="contractors" className="section">
        <div className="sectionHead">
          <p className="eyebrow">Contractor integrity registry</p>
          <h2>Identify procurement capture and weak delivery patterns</h2>
        </div>

        <div className="contractorGrid">
          {contractors.map((c) => (
            <motion.div className="contractorCard glass" key={c.name} whileHover={{ y: -6 }}>
              <div className="contractorTop">
                <Building2 />
                <span className={`pill ${c.integrity < 40 ? "danger" : c.integrity < 60 ? "warning" : "success"}`}>
                  Integrity {c.integrity}
                </span>
              </div>

              <h3>{c.name}</h3>
              <p>{c.action}</p>

              <div className="contractorStats">
                <span>Wins <b>{c.wins}</b></span>
                <span>Budget <b>₱{c.budget}M</b></span>
                <span>Variation <b>{c.variation}</b></span>
                <span>Quality <b>{c.quality}</b></span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="section mapSection" id="geomap">
        <div className="sectionHead">
          <p className="eyebrow">Geospatial command map</p>
          <h2>Realistic national flood-control verification map</h2>
          <p>
            This interactive map links project markers to the searchable ledger, field inspection workflow,
            citizen reporting, audit analytics, and briefing generator. In production, it can connect to
            GIS tiles, satellite imagery, PAGASA hazard layers, DPWH project coordinates, COA audit status,
            drone evidence, and citizen reports.
          </p>
        </div>

        <div className="realMapGrid">
          <div className="glass realisticMapPanel">
            <div className="mapToolbar">
              <div>
                <p className="eyebrow">Live verification layers</p>
                <h3>{activeMapLayer.label}</h3>
                <p>{activeMapLayer.description}</p>
              </div>

              <button
                className="primary smallPrimary"
                onClick={() => {
                  launchWorkflow(activeMapLayer.workflow, selectedProject);
                  scrollToSection(activeMapLayer.link);
                }}
              >
                Open linked workflow <ChevronRight size={16} />
              </button>
            </div>

            <div className="layerButtons">
              {mapLayers.map((layer) => (
                <button
                  key={layer.id}
                  className={activeMapLayer.id === layer.id ? "layerBtn active" : "layerBtn"}
                  onClick={() => setActiveMapLayer(layer)}
                >
                  {layer.label}
                </button>
              ))}
            </div>

            <div className={`philippinesMap layer-${activeMapLayer.id}`}>
              <div className="mapWaterLabel west">West Philippine Sea</div>
              <div className="mapWaterLabel east">Philippine Sea</div>

              <div className="island luzon">
                <span>Luzon</span>
              </div>
              <div className="island visayas">
                <span>Visayas</span>
              </div>
              <div className="island mindanao">
                <span>Mindanao</span>
              </div>

              <div className="basin basinNorth"></div>
              <div className="basin basinCentral"></div>
              <div className="basin basinSouth"></div>

              {realisticMapProjects.map((item) => {
                const linkedProject =
                  projectData.find((p) => p.name === item.project) || selectedProject;

                return (
                  <motion.button
                    key={item.project}
                    className={`realMapPin ${
                      item.risk >= 78 ? "pinDanger" : item.risk >= 60 ? "pinWarn" : "pinSafe"
                    }`}
                    style={{ left: `${item.coords[0]}%`, top: `${item.coords[1]}%` }}
                    whileHover={{ scale: 1.18 }}
                    onClick={() => {
                      setSelectedMapProject(item);
                      setSelectedProject(linkedProject);
                    }}
                    onDoubleClick={() => window.open(item.googleMaps, "_blank", "noopener,noreferrer")}
                    title={`${item.project}: risk ${item.risk}, urgency ${item.urgency}. Double-click to open Google Maps.`}
                  >
                    <span>{item.risk}</span>
                  </motion.button>
                );
              })}

              <div className="mapLegend">
                <span><i className="dangerDot"></i> High risk</span>
                <span><i className="warnDot"></i> Inspection required</span>
                <span><i className="safeDot"></i> Monitor</span>
              </div>
            </div>
          </div>

          <div className="glass mapDetailPanel">
            <p className="eyebrow">Selected map project</p>
            <h2>{selectedMapProject.project}</h2>
            <p>
              {selectedMapProject.island} · {selectedMapProject.basin} · {selectedMapProject.type}
            </p>

            <div className="coordinateBox">
              <span>Latitude</span>
              <strong>{selectedMapProject.lat}</strong>
              <span>Longitude</span>
              <strong>{selectedMapProject.lng}</strong>
            </div>

            <div className="embeddedMapBox">
              <iframe
                title={`${selectedMapProject.project} Google Maps preview`}
                src={googleEmbedUrl(selectedMapProject.lat, selectedMapProject.lng)}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

            <div className="mapRiskCard">
              <div>
                <span>Corruption risk</span>
                <strong>{selectedMapProject.risk}/100</strong>
                <div className="bar">
                  <i style={{ width: `${selectedMapProject.risk}%` }}></i>
                </div>
              </div>

              <div>
                <span>Public-safety urgency</span>
                <strong>{selectedMapProject.urgency}/100</strong>
                <div className="bar">
                  <i style={{ width: `${selectedMapProject.urgency}%` }}></i>
                </div>
              </div>
            </div>

            <div className="radiusPanel">
              <h3>Nearby evidence radius</h3>
              <div className="radiusGrid">
                <div>
                  <span>1 km</span>
                  <strong>site existence</strong>
                </div>
                <div>
                  <span>3 km</span>
                  <strong>complaint cluster</strong>
                </div>
                <div>
                  <span>5 km</span>
                  <strong>flood exposure</strong>
                </div>
                <div>
                  <span>10 km</span>
                  <strong>basin context</strong>
                </div>
              </div>
            </div>

            <div className="mapsEvidenceSearch">
              <h3>Google Maps evidence searches</h3>

              {[
                ["Search DPWH nearby", `DPWH flood control ${selectedMapProject.basin}`],
                ["Search COA nearby", `COA audit flood control ${selectedMapProject.basin}`],
                ["Search flood hazard nearby", `flood hazard ${selectedMapProject.basin}`],
                ["Search drainage and river works", `${selectedMapProject.type} ${selectedMapProject.basin}`],
                ["Search citizen reports nearby", `flooding complaints ${selectedMapProject.project}`]
              ].map(([label, q]) => (
                <button
                  key={label}
                  onClick={() =>
                    window.open(
                      googleSearchUrl(q, selectedMapProject.lat, selectedMapProject.lng),
                      "_blank",
                      "noopener,noreferrer"
                    )
                  }
                >
                  <Search size={16} />
                  {label}
                </button>
              ))}
            </div>

            <div className="mapActionStack">
              <button
                onClick={() => {
                  const p = projectData.find((x) => x.name === selectedMapProject.project) || selectedProject;
                  setSelectedProject(p);
                  scrollToSection("#ledger");
                }}
              >
                <Database size={17} />
                Open project ledger
              </button>

              <button
                onClick={() => {
                  const p = projectData.find((x) => x.name === selectedMapProject.project) || selectedProject;
                  launchWorkflow("inspect", p);
                }}
              >
                <Satellite size={17} />
                Launch field inspection
              </button>

              <button
                onClick={() => {
                  const p = projectData.find((x) => x.name === selectedMapProject.project) || selectedProject;
                  setBriefProject(p);
                  launchWorkflow("brief", p);
                }}
              >
                <FileText size={17} />
                Generate briefing
              </button>

              <button
                onClick={() => {
                  const p = projectData.find((x) => x.name === selectedMapProject.project) || selectedProject;
                  launchWorkflow("whistleblower", p);
                  scrollToSection("#whistleblower");
                }}
              >
                <Eye size={17} />
                Submit citizen evidence
              </button>

              <button
                onClick={() => window.open(selectedMapProject.googleMaps, "_blank", "noopener,noreferrer")}
              >
                <MapPinned size={17} />
                Open in Google Maps
              </button>

              <button
                onClick={() =>
                  window.open(
                    googleDirectionsUrl(selectedMapProject.lat, selectedMapProject.lng),
                    "_blank",
                    "noopener,noreferrer"
                  )
                }
              >
                <MapPinned size={17} />
                Get directions
              </button>

              <button
                onClick={() =>
                  window.open(
                    googleStreetViewUrl(selectedMapProject.lat, selectedMapProject.lng),
                    "_blank",
                    "noopener,noreferrer"
                  )
                }
              >
                <Eye size={17} />
                Open Street View
              </button>

              <button
                onClick={() => {
                  navigator.clipboard.writeText(`${selectedMapProject.lat}, ${selectedMapProject.lng}`);
                  setLastExport(`Copied coordinates for ${selectedMapProject.project}`);
                }}
              >
                <ClipboardCheck size={17} />
                Copy coordinates
              </button>
            </div>

            <div className="mapDeepDetails">
              <div className="mapMiniStats">
                <div>
                  <span>People exposed</span>
                  <strong>{selectedMapProject.exposure.toLocaleString()}</strong>
                </div>
                <div>
                  <span>Estimated flood depth</span>
                  <strong>{selectedMapProject.floodDepth}</strong>
                </div>
                <div>
                  <span>Flood duration</span>
                  <strong>{selectedMapProject.floodDuration}</strong>
                </div>
                <div>
                  <span>Payment released</span>
                  <strong>{selectedMapProject.paymentReleased}%</strong>
                </div>
              </div>

              <div className="mapStatusGrid">
                <div>
                  <h3>Audit status</h3>
                  <p>{selectedMapProject.auditStatus}</p>
                </div>
                <div>
                  <h3>Inspection status</h3>
                  <p>{selectedMapProject.inspectionStatus}</p>
                </div>
                <div>
                  <h3>Ownership status</h3>
                  <p>{selectedMapProject.ownershipStatus}</p>
                </div>
              </div>

              <div className="mapEvidenceBlock">
                <h3>Evidence checklist</h3>
                <div className="evidenceGrid">
                  {selectedMapProject.evidence.map((item) => (
                    <div className={`evidenceChip ${item.status}`} key={item.label}>
                      {item.status === "available" ? <CheckCircle2 size={15} /> : item.status === "flagged" ? <AlertTriangle size={15} /> : <XCircle size={15} />}
                      <span>{item.label}</span>
                      <b>{item.status}</b>
                    </div>
                  ))}
                </div>
              </div>

              <div className="paymentBlock">
                <h3>Payment milestone validation</h3>
                {selectedMapProject.paymentMilestones.map((item) => (
                  <div className="paymentItem" key={item.label}>
                    <div>
                      <strong>{item.label}</strong>
                      <span>{item.status}</span>
                    </div>
                    <b>{item.value}%</b>
                    <div className="bar">
                      <i style={{ width: `${item.value}%` }}></i>
                    </div>
                  </div>
                ))}
              </div>

              <div className="hazardBlock">
                <h3>Why this project is flagged</h3>
                {selectedMapProject.hazardNotes.map((note) => (
                  <div className="hazardNote" key={note}>
                    <AlertTriangle size={15} />
                    <span>{note}</span>
                  </div>
                ))}
              </div>

              <div className="recommendedBlock">
                <h3>Recommended action sequence</h3>
                {selectedMapProject.recommendedActions.map((action, index) => (
                  <div className="recommendStep" key={action}>
                    <span>{index + 1}</span>
                    <p>{action}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="connectedLinks">
              <h3>Connected evidence links</h3>

              {[
                ["Project ledger", "#ledger", Database],
                ["Risk analytics", "#analytics", BarChart3],
                ["Decision war room", "#warroom", Gauge],
                ["Public portal", "#publicportal", Eye],
                ["Briefing generator", "#briefing", FileText]
              ].map(([label, href, Icon]) => (
                <a
                  key={label}
                  href={href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(href);
                  }}
                >
                  <Icon size={16} />
                  {label}
                  <ChevronRight size={15} />
                </a>
              ))}
            </div>

            <div className="mapExportStack">
              <button
                onClick={() => window.open(selectedMapProject.googleMaps, "_blank", "noopener,noreferrer")}
              >
                <MapPinned size={16} />
                Open exact location in Google Maps
              </button>

              <button
                onClick={() => {
                  const content = `Flood Verification Evidence Pack
Project: ${selectedMapProject.project}
Basin: ${selectedMapProject.basin}
Type: ${selectedMapProject.type}
Latitude: ${selectedMapProject.lat}
Longitude: ${selectedMapProject.lng}
Google Maps: ${selectedMapProject.googleMaps}
Directions: ${googleDirectionsUrl(selectedMapProject.lat, selectedMapProject.lng)}
Street View: ${googleStreetViewUrl(selectedMapProject.lat, selectedMapProject.lng)}
Risk: ${selectedMapProject.risk}/100
Urgency: ${selectedMapProject.urgency}/100
Exposure: ${selectedMapProject.exposure}
Flood depth: ${selectedMapProject.floodDepth}
Flood duration: ${selectedMapProject.floodDuration}
Payment released: ${selectedMapProject.paymentReleased}%
Evidence score: ${selectedMapProject.evidenceScore}%

Evidence:
${selectedMapProject.evidence.map((e) => `- ${e.label}: ${e.status}`).join("\\n")}

Recommended actions:
${selectedMapProject.recommendedActions.map((a, i) => `${i + 1}. ${a}`).join("\\n")}
`;
                  downloadTextFile(`${selectedMapProject.project.replaceAll(" ", "_")}_evidence_pack.txt`, content);
                  setLastExport(`${selectedMapProject.project} evidence pack downloaded`);
                }}
              >
                <Download size={16} />
                Download evidence pack
              </button>

              <button
                onClick={() => {
                  const p = projectData.find((x) => x.name === selectedMapProject.project) || selectedProject;
                  launchWorkflow("recover", p);
                }}
              >
                <Scale size={16} />
                Start recovery review
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="whistleblower" className="section">
        <div className="sectionHead">
          <p className="eyebrow">Protected disclosure simulator</p>
          <h2>Anonymous whistleblower intake workflow</h2>
          <p>
            This demo shows the user experience. In production, it should use secure encryption,
            strict access controls, witness protection routing, evidence hashing, and case-token tracking.
          </p>
        </div>

        <div className="whistleGrid">
          <form
            className="glass intakeForm"
            onSubmit={(e) => {
              e.preventDefault();
              setReportSubmitted(true);
            }}
          >
            <label>
              Report type
              <select>
                <option>Ghost project</option>
                <option>Substandard work</option>
                <option>Kickback demand</option>
                <option>False completion report</option>
                <option>Payment before validation</option>
              </select>
            </label>

            <label>
              Project or location
              <input placeholder="Example: river wall, barangay, province" />
            </label>

            <label>
              Evidence summary
              <textarea placeholder="Describe what you observed. Avoid naming yourself unless you want to." />
            </label>

            <label>
              Protection preference
              <select>
                <option>Anonymous intake only</option>
                <option>Request witness protection review</option>
                <option>Request investigator contact through secure channel</option>
              </select>
            </label>

            <button
              className="primary"
              onClick={() => launchWorkflow("whistleblower", selectedProject)}
            >
              <Send size={18} /> Submit protected report
            </button>
          </form>

          <div className="glass protectionPanel">
            <h3>Safeguards required</h3>

            {[
              "Anonymous case token",
              "Encrypted evidence vault",
              "Anti-retaliation pathway",
              "Independent triage team",
              "False-report screening",
              "Verified-recovery reward workflow"
            ].map((item) => (
              <div className="safeguard" key={item}>
                <CheckCircle2 size={18} />
                <span>{item}</span>
              </div>
            ))}

            <AnimatePresence>
              {reportSubmitted && (
                <motion.div
                  className="submittedBox"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  <CheckCircle2 />
                  <strong>Demo report generated</strong>
                  <span>Case token: FIC-2026-ANON-00482</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <section id="briefing" className="section">
        <div className="sectionHead">
          <p className="eyebrow">Ministerial briefing generator</p>
          <h2>Convert audit signals into defensible action</h2>
        </div>

        <div className="briefGrid">
          <div className="glass briefControls">
            <label>
              Select project
              <select
                value={briefProject.name}
                onChange={(e) =>
                  setBriefProject(projectData.find((p) => p.name === e.target.value))
                }
              >
                {projectData.map((p) => (
                  <option key={p.name}>{p.name}</option>
                ))}
              </select>
            </label>

            <div className="briefScore">
              <Gauge />
              <div>
                <strong>{briefScore}/100</strong>
                <span>Decision-risk score</span>
              </div>
            </div>
          </div>

          <div className="glass briefingDoc">
            <p className="eyebrow">Generated briefing</p>
            <h2>{briefProject.name}</h2>

            <h3>Issue</h3>
            <p>
              The project has a decision-risk score of {briefScore}/100 and is currently classified as{" "}
              <strong>{briefProject.status}</strong>.
            </p>

            <h3>Scientific and engineering background</h3>
            <p>
              The project should be validated against flood hazard, hydrological need, material quality,
              geotagged completion evidence, and post-storm performance.
            </p>

            <h3>Current evidence</h3>
            <p>
              Budget: ₱{briefProject.budget}M. Contractor: {briefProject.contractor}. Completion:
              {" "}{briefProject.completion}%. Evidence maturity: {briefProject.maturity}%.
            </p>

            <h3>Uncertainty</h3>
            <p>
              Remaining uncertainty comes from field verification, beneficial ownership checks, full BOQ review,
              variation-order assessment, and independent engineering inspection.
            </p>

            <h3>Recommended action</h3>
            <p>
              <strong>{decisionLabel(briefScore)}</strong>. Require geotagged proof, independent technical
              inspection, payment review, and public ledger update before further fund release.
            </p>

            <button
              className="primary"
              onClick={() => exportBriefing(briefProject)}
            >
              <Download size={18} /> Export briefing
            </button>
          </div>
        </div>
      </section>



      <section id="forensics" className="section forensicSection">
        <div className="sectionHead">
          <p className="eyebrow">Forensic evidence and procurement network lab</p>
          <h2>Turn scattered documents, payments, photos, maps, and complaints into prosecution-ready evidence</h2>
          <p>
            This lab helps investigators move from suspicion to proof by connecting project records,
            physical validation, procurement anomalies, contractor relationships, citizen reports, and asset recovery pathways.
          </p>
        </div>

        <div className="forensicHero glass">
          <div>
            <p className="eyebrow">Case evidence readiness</p>
            <h2>63/100</h2>
            <p>
              Evidence is strong enough for triage and field inspection, but legal escalation requires stronger
              physical proof, technical expert opinion, beneficial ownership links, and asset tracing.
            </p>
          </div>

          <div className="legalReadinessList">
            {legalReadiness.map((item) => (
              <div className="legalReadinessItem" key={item.category}>
                <div>
                  <strong>{item.category}</strong>
                  <span>{item.score}% ready</span>
                </div>
                <div className="bar">
                  <i style={{ width: `${item.score}%` }}></i>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="forensicGrid">
          <div className="glass forensicPanel wideForensic">
            <h3>Evidence vault readiness</h3>

            <div className="evidenceVaultGrid">
              {forensicEvidenceTypes.map((item) => (
                <motion.div className="evidenceVaultCard" key={item.type} whileHover={{ y: -5 }}>
                  <div className="vaultTop">
                    <Database size={18} />
                    <span className={`pill ${item.readiness < 45 ? "danger" : item.readiness < 65 ? "warning" : "success"}`}>
                      {item.readiness}% ready
                    </span>
                  </div>

                  <h3>{item.type}</h3>
                  <p>{item.purpose}</p>

                  <div className="vaultDetail">
                    <strong>Required for</strong>
                    <span>{item.requiredFor}</span>
                  </div>

                  <div className="vaultDetail">
                    <strong>Weakness detected</strong>
                    <span>{item.weaknessDetected}</span>
                  </div>

                  <button
                    onClick={() => {
                      launchWorkflow(
                        item.type.includes("Payment") ? "freeze" :
                        item.type.includes("Citizen") ? "whistleblower" :
                        "inspect",
                        selectedProject
                      );
                    }}
                  >
                    Launch evidence workflow <ChevronRight size={15} />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="glass forensicPanel">
            <h3>Ghost and duplicate project detector</h3>

            {ghostProjectSignals.map((item) => (
              <div className="ghostSignal" key={item.signal}>
                <div>
                  <strong>{item.signal}</strong>
                  <p>{item.evidence}</p>
                </div>
                <b>{item.severity}</b>
                <span>{item.action}</span>
              </div>
            ))}
          </div>

          <div className="glass forensicPanel">
            <h3>Substandard construction checklist</h3>

            <div className="qualityChecklist">
              {constructionQualityChecks.map((item, index) => (
                <div key={item}>
                  <span>{index + 1}</span>
                  <p>{item}</p>
                </div>
              ))}
            </div>

            <button
              className="primary fullButton"
              onClick={() => launchWorkflow("inspect", selectedProject)}
            >
              <Satellite size={17} />
              Launch quality inspection
            </button>
          </div>

          <div className="glass forensicPanel wideForensic">
            <h3>Procurement and ownership network</h3>
            <p className="hint">
              This simplified network shows how contracts, contractors, districts, ownership gaps, duplicate funding,
              and variation-order anomalies can be linked into an investigation graph.
            </p>

            <div className="networkCanvas">
              {procurementNetwork.map((edge, index) => (
                <motion.div
                  className={`networkEdge risk${edge.risk >= 85 ? "High" : edge.risk >= 70 ? "Med" : "Low"}`}
                  key={`${edge.from}-${edge.to}`}
                  whileHover={{ scale: 1.03 }}
                >
                  <div className="networkNode from">{edge.from}</div>
                  <div className="networkLine">
                    <span>{edge.type}</span>
                  </div>
                  <div className="networkNode to">{edge.to}</div>
                  <b>{edge.risk}</b>
                </motion.div>
              ))}
            </div>

            <div className="forensicActions">
              <button onClick={() => scrollToSection("#contractors")}>
                <Building2 size={16} />
                Open contractor registry
              </button>

              <button onClick={() => launchWorkflow("recover", selectedProject)}>
                <Scale size={16} />
                Start asset recovery
              </button>

              <button
                onClick={() => {
                  const content = `Forensic Evidence Package

Selected Project: ${selectedProject.name}
Contractor: ${selectedProject.contractor}
Decision Score: ${scoreProject(selectedProject)}/100

Evidence Types:
${forensicEvidenceTypes.map((x) => `- ${x.type}: ${x.readiness}% ready, ${x.weaknessDetected}`).join("\\n")}

Ghost/Duplicate Signals:
${ghostProjectSignals.map((x) => `- ${x.signal}: severity ${x.severity}, action: ${x.action}`).join("\\n")}

Construction Quality Checks:
${constructionQualityChecks.map((x, i) => `${i + 1}. ${x}`).join("\\n")}

Recommended Next Step:
Launch field inspection, freeze payment if physical evidence is missing, and prepare asset recovery review if overpayment is detected.
`;
                  downloadTextFile(`${selectedProject.name.replaceAll(" ", "_")}_forensic_package.txt`, content);
                  setLastExport(`${selectedProject.name} forensic package downloaded`);
                }}
              >
                <Download size={16} />
                Download forensic package
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="warroom" className="section">
        <div className="sectionHead">
          <p className="eyebrow">Live decision war room</p>
          <h2>Move cases from suspicion to recovery and reform</h2>
          <p>
            This layer turns project-level red flags into an operational command board, so leaders can
            see which cases require field inspection, legal escalation, payment freeze, asset recovery,
            or public briefing.
          </p>
        </div>

        <div className="warKpiGrid">
          {[
            ["Cases under triage", "64", AlertTriangle],
            ["Field teams active", "18", Users],
            ["Payments frozen", "₱7.4B", Siren],
            ["Recovery pipeline", "₱9.3B", Scale],
            ["Briefings pending", "27", FileText],
            ["Public-risk cases", "41", Waves]
          ].map(([label, value, Icon]) => (
            <div className="warKpi glass" key={label}>
              <Icon size={20} />
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>

        <div className="warGrid">
          <div className="glass warPanel wideWar">
            <h3>Investigation pipeline</h3>

            <div className="kanban">
              {casePipeline.map((column) => (
                <div className="kanbanColumn" key={column.stage}>
                  <div className="kanbanHead" style={{ borderColor: column.color }}>
                    <span style={{ background: column.color }}></span>
                    <strong>{column.stage}</strong>
                  </div>

                  {column.cases.map((item) => (
                    <motion.div className="caseCard" key={item.id} whileHover={{ y: -4 }}>
                      <div className="caseTop">
                        <span>{item.id}</span>
                        <b>{item.risk}</b>
                      </div>
                      <h4>{item.title}</h4>
                      <p>{item.project}</p>
                      <div className="caseActions">
                        <button onClick={() => launchWorkflow("freeze", projectData.find((p) => item.project.includes(p.name)) || selectedProject)}>
                          Freeze
                        </button>
                        <button onClick={() => launchWorkflow("inspect", projectData.find((p) => item.project.includes(p.name)) || selectedProject)}>
                          Inspect
                        </button>
                        <button onClick={() => launchWorkflow("brief", projectData.find((p) => item.project.includes(p.name)) || selectedProject)}>
                          Brief
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="glass warPanel">
            <h3>Priority matrix</h3>
            <ResponsiveContainer width="100%" height={320}>
              <ScatterChart>
                <CartesianGrid opacity={0.16} />
                <XAxis dataKey="risk" name="Corruption risk" />
                <YAxis dataKey="urgency" name="Public safety urgency" />
                <Tooltip cursor={{ strokeDasharray: "3 3" }} />
                <Scatter data={projectData} fill="#fb7185" />
              </ScatterChart>
            </ResponsiveContainer>
            <p className="hint">
              Upper-right projects combine high corruption risk with high public-safety urgency.
            </p>
          </div>

          <div className="glass warPanel">
            <h3>Budget leakage simulator</h3>
            <ResponsiveContainer width="100%" height={320}>
              <ComposedChart data={leakageScenarios}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.16} />
                <XAxis dataKey="label" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="leakage" name="Leakage %" fill="#fb7185" radius={[8, 8, 0, 0]} />
                <Line dataKey="recovered" name="Recovery effectiveness" stroke="#22d3ee" strokeWidth={3} />
                <Line dataKey="protected" name="Public protection" stroke="#22c55e" strokeWidth={3} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          <div className="glass warPanel">
            <h3>Asset recovery tracker</h3>
            <div className="recoveryList">
              {recoveryItems.map((item) => (
                <div className="recoveryItem" key={item.source}>
                  <div>
                    <strong>{item.source}</strong>
                    <span>₱{item.amount.toLocaleString()}M potential</span>
                  </div>
                  <b>{item.confidence}%</b>
                  <div className="bar">
                    <i style={{ width: `${item.confidence}%` }}></i>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


      <section id="publicportal" className="section">
        <div className="sectionHead">
          <p className="eyebrow">Public transparency portal</p>
          <h2>Make every flood-control project visible, understandable, and challengeable</h2>
          <p>
            The public portal translates technical audit data into citizen-readable evidence. It allows
            residents, journalists, LGUs, universities, and civil society to verify whether projects exist,
            whether they were built properly, and whether they actually reduced flooding.
          </p>
        </div>

        <div className="portalHero glass">
          <div>
            <p className="eyebrow">National public trust score</p>
            <h2>68/100</h2>
            <p>
              Trust improves when project data, contractor ownership, inspection evidence, and complaint
              resolution are published in plain language.
            </p>
          </div>

          <div className="trustChart">
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={publicTrustTimeline}>
                <defs>
                  <linearGradient id="trustGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#22d3ee" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.16} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="trust" name="Public trust" stroke="#22d3ee" fill="url(#trustGradient)" />
                <Line type="monotone" dataKey="resolved" name="Resolved reports" stroke="#22c55e" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="publicGrid">
          <div className="glass publicPanel widePublic">
            <h3>Citizen-facing project verification cards</h3>

            <div className="citizenCards">
              {projectData.map((p) => {
                const score = scoreProject(p);
                const trust = Math.max(18, 100 - score + Math.round(p.impact / 4));
                return (
                  <motion.div className="citizenProjectCard" key={p.name} whileHover={{ y: -6 }}>
                    <div className="citizenTop">
                      <MapPinned size={18} />
                      <span className={`pill ${score >= 78 ? "danger" : score >= 62 ? "warning" : "success"}`}>
                        Trust {trust}
                      </span>
                    </div>

                    <h3>{p.name}</h3>
                    <p>{p.province} · {p.region}</p>

                    <div className="citizenFacts">
                      <span>Budget <b>₱{p.budget}M</b></span>
                      <span>Contractor <b>{p.contractor}</b></span>
                      <span>Completion <b>{p.completion}%</b></span>
                      <span>Impact <b>{p.impact}%</b></span>
                    </div>

                    <div className="validationChecklist">
                      <div>
                        {p.maturity > 60 ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                        Published evidence
                      </div>
                      <div>
                        {p.completion > 60 ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                        Completion proof
                      </div>
                      <div>
                        {p.impact > 60 ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                        Flood reduction signal
                      </div>
                    </div>

                    <div className="caseActions">
                      <button
                        onClick={() => {
                          setSelectedProject(p);
                          scrollToSection("#ledger");
                        }}
                      >
                        View in ledger
                      </button>
                      <button
                        onClick={() => {
                          setBriefProject(p);
                          launchWorkflow("brief", p);
                          scrollToSection("#briefing");
                        }}
                      >
                        Create briefing
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="glass publicPanel">
            <h3>What citizens can verify</h3>

            {citizenVerification.map((item) => (
              <div className="verifyItem" key={item.title}>
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.detail}</p>
                </div>
                <b>{item.score}%</b>
                <div className="bar">
                  <i style={{ width: `${item.score}%` }}></i>
                </div>
              </div>
            ))}
          </div>

          <div className="glass publicPanel">
            <h3>Open-data exports</h3>
            <p className="hint">
              In production, each button downloads a machine-readable file and exposes an API endpoint.
            </p>

            <div className="exportButtons">
              {openDataExports.map((item) => (
                <button key={item} onClick={() => exportDataset(item)}>
                  <Download size={16} />
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="glass publicPanel">
            <h3>Community flood-impact report</h3>

            <form
              className="miniForm"
              onSubmit={(e) => {
                e.preventDefault();
                launchWorkflow("whistleblower", selectedProject);
              }}
            >
              <label>
                Location
                <input placeholder="Barangay, city, province" />
              </label>

              <label>
                Flood change after project
                <select>
                  <option>Flooding reduced</option>
                  <option>No visible improvement</option>
                  <option>Flooding became worse</option>
                  <option>Not enough evidence yet</option>
                </select>
              </label>

              <label>
                Observation
                <textarea placeholder="Describe flood depth, duration, road closure, damage, or evacuation." />
              </label>

              <button className="primary">
                <Send size={17} />
                Submit impact report
              </button>
            </form>
          </div>
        </div>
      </section>

      <section id="execution" className="section execution">
        <div className="executionCommandBanner glass">
          <div>
            <p className="eyebrow">100-day execution command</p>
            <h2>{hundredDayOperatingModel.title}</h2>
            <p>{hundredDayOperatingModel.mission}</p>
          </div>
          <div className="executionMiniStats">
            {hundredDayMilestones.map((m) => (
              <div key={m.day}>
                <strong>Day {m.day}</strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hundredGanttPanel executionGanttPanel glass">
          <div className="hundredGanttHeader">
            <div>
              <h3>Full implementation Gantt chart</h3>
              <p>Operational workstreams across the first 100 days.</p>
            </div>
            <div className="hundredGanttScale">
              {[1, 15, 30, 45, 60, 75, 90, 100].map((d) => (
                <span key={d}>Day {d}</span>
              ))}
            </div>
          </div>

          <div className="hundredGantt">
            {hundredDayGanttRows.map((row, index) => {
              const left = ((row.start - 1) / 100) * 100;
              const width = (row.duration / 100) * 100;

              return (
                <motion.div
                  className="hundredGanttRow"
                  key={`${row.lane}-${row.task}-execution`}
                  initial={{ opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.045 }}
                >
                  <div className="hundredGanttLabel">
                    <strong>{row.lane}</strong>
                    <span>{row.owner}</span>
                  </div>
                  <div className="hundredGanttTrack">
                    <motion.div
                      className={`hundredGanttBar ${row.colour}`}
                      style={{ left: `${left}%`, width: `${width}%` }}
                      initial={{ scaleX: 0, transformOrigin: "left" }}
                      whileInView={{ scaleX: 1 }}
                      transition={{ delay: 0.12 + index * 0.035, duration: 0.65 }}
                    >
                      <span>{row.task}</span>
                      <b>{row.progress}%</b>
                    </motion.div>
                  </div>
                  <div className="hundredGanttRisk">
                    <b>{row.risk}</b>
                    <span>risk</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="sectionHead">
          <p className="eyebrow">100-day command plan</p>
          <h2>From scandal response to permanent prevention</h2>
        </div>

        <div className="glass chartCard wide">
          <ResponsiveContainer width="100%" height={360}>
            <AreaChart data={timeline}>
              <defs>
                <linearGradient id="pub" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#22d3ee" stopOpacity={0.05} />
                </linearGradient>
                <linearGradient id="ins" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.05} />
                </linearGradient>
                <linearGradient id="rec" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#fb7185" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#fb7185" stopOpacity={0.05} />
                </linearGradient>
                <linearGradient id="ref" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#a78bfa" stopOpacity={0.05} />
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="3 3" opacity={0.16} />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="publish" name="Data publication" stroke="#22d3ee" fill="url(#pub)" />
              <Area type="monotone" dataKey="inspect" name="Field inspection" stroke="#f59e0b" fill="url(#ins)" />
              <Area type="monotone" dataKey="recover" name="Asset recovery" stroke="#fb7185" fill="url(#rec)" />
              <Area type="monotone" dataKey="reform" name="Permanent reform" stroke="#a78bfa" fill="url(#ref)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="flowGrid">
          {[
            ["1", "Ingest", "Budget, BOQ, GPS, contractor, photos, payment trail."],
            ["2", "Score", "AI flags procurement, engineering, ownership, and impact risk."],
            ["3", "Verify", "Drone, satellite, citizen, LGU, material tests, and engineer review."],
            ["4", "Decide", "Proceed, live audit, freeze payment, blacklist, or prosecute."],
            ["5", "Recover", "Freeze assets, attach bonds, file cases, publish accountability."],
            ["6", "Learn", "Update procurement model and redesign future budgets by flood risk."]
          ].map(([n, t, d]) => (
            <motion.div className="flowCard glass" key={n} whileHover={{ y: -6 }}>
              <span>{n}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {modalModule && (
          <motion.div
            className="modalBackdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalModule(null)}
          >
            <motion.div
              className="moduleModal glass"
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.96 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modalClose" onClick={() => setModalModule(null)}>
                <X size={20} />
              </button>

              <div className="modalHero">
                <div className={`iconBubble large ${modalModule.theme}`}>
                  {React.createElement(modalModule.icon, { size: 30 })}
                </div>

                <div>
                  <p className="eyebrow">Reform module {modalModule.id}</p>
                  <h2>{modalModule.title}</h2>
                  <p>{modalModule.summary}</p>
                </div>
              </div>

              <div className="modalScoreGrid">
                <div>
                  <strong>{82 - (modalModule.id % 5) * 6}%</strong>
                  <span>People readiness</span>
                </div>
                <div>
                  <strong>{76 - (modalModule.id % 4) * 5}%</strong>
                  <span>Process maturity</span>
                </div>
                <div>
                  <strong>{88 - (modalModule.id % 6) * 4}%</strong>
                  <span>Technology fit</span>
                </div>
                <div>
                  <strong>{91 - (modalModule.id % 3) * 8}%</strong>
                  <span>Public value</span>
                </div>
              </div>

              <div className="modalDeepGrid">
                <div className="modalBox">
                  <h3>People to mobilise</h3>
                  {modalModule.people.map((item) => (
                    <div className="modalListItem" key={item}>
                      <Users size={15} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="modalBox">
                  <h3>Process workflow</h3>
                  {modalModule.process.map((item, index) => (
                    <div className="modalListItem" key={item}>
                      <span className="stepNo">{index + 1}</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="modalBox">
                  <h3>Technology stack</h3>
                  {modalModule.technology.map((item) => (
                    <div className="modalListItem" key={item}>
                      <Brain size={15} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="modalBox">
                  <h3>Data to connect</h3>
                  {modalModule.data.map((item) => (
                    <div className="modalListItem" key={item}>
                      <Database size={15} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {modalModule.id === 1 && (
                <div className="commissionSpecialBox">
                  <p className="eyebrow">Independent Commission Design</p>
                  <h3>{commissionOperatingModel.title}</h3>
                  <p>{commissionOperatingModel.purpose}</p>

                  <div className="commissionColumns">
                    <div>
                      <h4>Expert composition</h4>
                      {commissionOperatingModel.expertComposition.map((item) => (
                        <div className="commissionLine" key={item}>
                          <Users size={15} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h4>Core mandate</h4>
                      {commissionOperatingModel.mandate.map((item) => (
                        <div className="commissionLine" key={item}>
                          <CheckCircle2 size={15} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h4>Public dashboard fields</h4>
                      {commissionOperatingModel.publicDashboard.map((item) => (
                        <div className="commissionLine" key={item}>
                          <Database size={15} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="commissionFlow">
                    <h4>Commission case flow</h4>
                    {commissionOperatingModel.caseFlow.map((step, index) => (
                      <div key={step}>
                        <span>{index + 1}</span>
                        <p>{step}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {modalModule.id === 2 && (
                <div className="freezeSpecialBox">
                  <p className="eyebrow">Risk-Based Freeze Design</p>
                  <h3>{riskFreezeOperatingModel.title}</h3>
                  <p>{riskFreezeOperatingModel.purpose}</p>

                  <div className="freezePrincipleBanner">
                    <AlertTriangle size={22} />
                    <div>
                      <strong>{riskFreezeOperatingModel.principle}</strong>
                      <span>Protect vulnerable communities while blocking suspicious payments.</span>
                    </div>
                  </div>

                  <div className="freezeColumns">
                    <div>
                      <h4>Pause projects with these red flags</h4>
                      {riskFreezeOperatingModel.redFlags.map((item) => (
                        <div className="freezeLine dangerLine" key={item}>
                          <AlertTriangle size={15} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h4>Protect urgent works only after validation</h4>
                      {riskFreezeOperatingModel.emergencyWorks.map((item) => (
                        <div className="freezeLine successLine" key={item}>
                          <Waves size={15} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h4>Validation requirements</h4>
                      {riskFreezeOperatingModel.validationRequirements.map((item) => (
                        <div className="freezeLine infoLine" key={item}>
                          <CheckCircle2 size={15} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="freezeDecisionCards">
                    {riskFreezeOperatingModel.decisionRoutes.map((route) => (
                      <div className={`freezeDecisionCard ${route.colour}`} key={route.route}>
                        <strong>{route.route}</strong>
                        <span>{route.threshold}</span>
                        <p>{route.action}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {modalModule.id === 3 && (
                <div className="ledgerSpecialBox">
                  <p className="eyebrow">National Digital Ledger Design</p>
                  <h3>{digitalLedgerOperatingModel.title}</h3>
                  <p>{digitalLedgerOperatingModel.purpose}</p>

                  <div className="ledgerPrincipleBanner">
                    <Database size={22} />
                    <div>
                      <strong>{digitalLedgerOperatingModel.principle}</strong>
                      <span>Public, searchable, tamper-evident, and linked to evidence, payments, audits, and citizen reports.</span>
                    </div>
                  </div>

                  <div className="ledgerColumns">
                    <div>
                      <h4>Required project fields</h4>
                      {digitalLedgerOperatingModel.ledgerFields.map((item) => (
                        <div className="ledgerLine" key={item}>
                          <CheckCircle2 size={15} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h4>Ghost-project detectors</h4>
                      {digitalLedgerOperatingModel.ghostProjectDetectors.map((item) => (
                        <div className="ledgerLine dangerLedgerLine" key={item}>
                          <AlertTriangle size={15} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h4>Traceability flow</h4>
                      {digitalLedgerOperatingModel.traceFlow.map((item, index) => (
                        <div className="ledgerFlowMini" key={item}>
                          <span>{index + 1}</span>
                          <p>{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {modalModule.id === 4 && (
                <div className="geoProofSpecialBox">
                  <p className="eyebrow">Payment Gate Evidence Design</p>
                  <h3>{geotaggedProofOperatingModel.title}</h3>
                  <p>{geotaggedProofOperatingModel.purpose}</p>

                  <div className="geoProofPrincipleBanner">
                    <MapPinned size={22} />
                    <div>
                      <strong>{geotaggedProofOperatingModel.principle}</strong>
                      <span>Release money only when physical progress is independently proven.</span>
                    </div>
                  </div>

                  <div className="geoProofColumns">
                    <div>
                      <h4>Required proof before payment</h4>
                      {geotaggedProofOperatingModel.requiredProof.map((item) => (
                        <div className="geoProofLine" key={item}>
                          <CheckCircle2 size={15} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h4>Material testing gate</h4>
                      {geotaggedProofOperatingModel.materialTests.map((item) => (
                        <div className="geoProofLine dangerGeoProofLine" key={item.test}>
                          <AlertTriangle size={15} />
                          <span><strong>{item.test}:</strong> {item.failureSignal}</span>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h4>Evidence flow</h4>
                      {geotaggedProofOperatingModel.evidenceFlow.map((item, index) => (
                        <div className="geoProofFlowMini" key={item}>
                          <span>{index + 1}</span>
                          <p>{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="geoProofRiskNote">
                    <AlertTriangle size={18} />
                    <p>{geotaggedProofOperatingModel.materialRisk}</p>
                  </div>
                </div>
              )}

              {modalModule.id === 5 && (
                <div className="technicalBudgetSpecialBox">
                  <p className="eyebrow">Technical Budget Prioritisation Design</p>
                  <h3>{technicalBudgetOperatingModel.title}</h3>
                  <p>{technicalBudgetOperatingModel.purpose}</p>

                  <div className="technicalBudgetPrincipleBanner">
                    <Landmark size={22} />
                    <div>
                      <strong>{technicalBudgetOperatingModel.policyRule}</strong>
                      <span>Funding must follow public-risk need, not political connection.</span>
                    </div>
                  </div>

                  <div className="technicalBudgetColumns">
                    <div>
                      <h4>Funding priority criteria</h4>
                      {technicalBudgetOperatingModel.fundingCriteria.map((item) => (
                        <div className="technicalBudgetLine" key={item}>
                          <CheckCircle2 size={15} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h4>Political insertion detectors</h4>
                      {technicalBudgetOperatingModel.insertionDetectors.map((item) => (
                        <div className="technicalBudgetLine dangerTechnicalBudgetLine" key={item}>
                          <AlertTriangle size={15} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h4>Technical score formula</h4>
                      {technicalBudgetOperatingModel.technicalScoreFormula.map((item, index) => (
                        <div className="technicalBudgetFlowMini" key={item}>
                          <span>{index + 1}</span>
                          <p>{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="technicalBudgetDecisionCards">
                    {technicalBudgetOperatingModel.budgetDecisionRoutes.map((route) => (
                      <div className={`technicalBudgetDecisionCard ${route.colour}`} key={route.route}>
                        <strong>{route.route}</strong>
                        <span>{route.threshold}</span>
                        <p>{route.action}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}


              {modalModule.id === 6 && (
                <div className="contractorIntegritySpecialBox">
                  <p className="eyebrow">Contractor Integrity Scoring Design</p>
                  <h3>{contractorIntegrityOperatingModel.title}</h3>
                  <p>{contractorIntegrityOperatingModel.purpose}</p>

                  <div className="contractorIntegrityPrinciple">
                    <Siren size={21} />
                    <p>{contractorIntegrityOperatingModel.principle}</p>
                  </div>

                  <div className="technicalBudgetColumns">
                    <div>
                      <h4>Public scoring criteria</h4>
                      {contractorIntegrityOperatingModel.scoringCriteria.map((item) => (
                        <div className="technicalBudgetLine" key={item}>
                          <CheckCircle2 size={15} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h4>Enforcement rules</h4>
                      {contractorIntegrityOperatingModel.enforcementRules.map((item) => (
                        <div className="technicalBudgetLine dangerTechnicalBudgetLine" key={item}>
                          <AlertTriangle size={15} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h4>Scoring flow</h4>
                      {contractorIntegrityOperatingModel.scoringFlow.map((item, index) => (
                        <div className="technicalBudgetFlowMini" key={item}>
                          <span>{index + 1}</span>
                          <p>{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="contractorIntegrityBands">
                    {contractorIntegrityOperatingModel.scoreBands.map((band) => (
                      <div className={`contractorBand ${band.colour}`} key={band.band}>
                        <strong>{band.band}</strong>
                        <span>{band.label}</span>
                        <p>{band.action}</p>
                      </div>
                    ))}
                  </div>

                  <div className="contractorIntegrityModalTable">
                    <h4>Example contractor scorecards</h4>
                    <div className="recommendationTable">
                      <table>
                        <thead>
                          <tr>
                            <th>Contractor</th>
                            <th>Score</th>
                            <th>Decision</th>
                            <th>Ownership</th>
                            <th>Quality</th>
                            <th>Safety</th>
                          </tr>
                        </thead>
                        <tbody>
                          {contractorIntegrityScorecards.map((item) => (
                            <tr key={item.contractor}>
                              <td>{item.contractor}</td>
                              <td>
                                <span className={`pill ${item.colour}`}>{item.score}</span>
                              </td>
                              <td>{item.decision}</td>
                              <td>{item.ownership}</td>
                              <td>{item.quality}</td>
                              <td>{item.safety}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="geoProofRiskNote">
                    <AlertTriangle size={18} />
                    <p>{contractorIntegrityOperatingModel.sourceNote}</p>
                  </div>
                </div>
              )}


              {modalModule.id === 7 && (
                <div className="beneficialOwnershipSpecialBox">
                  <p className="eyebrow">Beneficial Ownership Transparency Design</p>
                  <h3>{beneficialOwnershipOperatingModel.title}</h3>
                  <p>{beneficialOwnershipOperatingModel.purpose}</p>

                  <div className="ownershipPublicRule">
                    <Network size={22} />
                    <p><strong>{beneficialOwnershipOperatingModel.principle}</strong> {beneficialOwnershipOperatingModel.publicRule}</p>
                  </div>

                  <div className="technicalBudgetColumns">
                    <div>
                      <h4>Hidden corruption risks</h4>
                      {beneficialOwnershipOperatingModel.hiddenRiskTypes.map((item) => (
                        <div className="technicalBudgetLine dangerTechnicalBudgetLine" key={item}>
                          <AlertTriangle size={15} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h4>Required disclosures</h4>
                      {beneficialOwnershipOperatingModel.requiredDisclosures.map((item) => (
                        <div className="technicalBudgetLine" key={item}>
                          <CheckCircle2 size={15} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h4>Investigation flow</h4>
                      {beneficialOwnershipOperatingModel.investigationFlow.map((item, index) => (
                        <div className="technicalBudgetFlowMini" key={item}>
                          <span>{index + 1}</span>
                          <p>{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="ownershipRiskCardGrid modalOwnershipRiskGrid">
                    {beneficialOwnershipRiskCards.map((item) => (
                      <div className={`ownershipRiskCard ${item.colour}`} key={item.label}>
                        <div className="ownershipRiskTop">
                          <span>{item.label}</span>
                          <b>{item.risk}</b>
                        </div>
                        <p>{item.action}</p>
                      </div>
                    ))}
                  </div>

                  <div className="technicalBudgetDecisionCards">
                    {beneficialOwnershipOperatingModel.decisionRoutes.map((route) => (
                      <div className={`technicalBudgetDecisionCard ${route.colour}`} key={route.route}>
                        <strong>{route.route}</strong>
                        <span>{route.threshold}</span>
                        <p>{route.action}</p>
                      </div>
                    ))}
                  </div>

                  <div className="geoProofRiskNote">
                    <AlertTriangle size={18} />
                    <p>{beneficialOwnershipOperatingModel.dashboardOutput}</p>
                  </div>
                </div>
              )}


              {modalModule.id === 8 && (
                <div className="coaRealtimeSpecialBox">
                  <p className="eyebrow">Real-Time COA Audit Design</p>
                  <h3>{realtimeCoaAuditOperatingModel.title}</h3>
                  <p>{realtimeCoaAuditOperatingModel.purpose}</p>

                  <div className="coaAuditRule">
                    <ClipboardCheck size={22} />
                    <p><strong>{realtimeCoaAuditOperatingModel.auditRule}</strong> {realtimeCoaAuditOperatingModel.principle}</p>
                  </div>

                  <div className="coaAuditStageGrid modalCoaStageGrid">
                    {realtimeCoaAuditOperatingModel.auditStages.map((stage) => (
                      <div className={`coaAuditStageCard ${stage.colour}`} key={stage.stage}>
                        <div className="coaStageTop">
                          <span>{stage.icon}</span>
                          <b>{stage.score}</b>
                        </div>
                        <h3>{stage.stage}</h3>
                        <h4>{stage.title}</h4>
                        <p>{stage.control}</p>
                        <div className="coaStageDetail">
                          <strong>Evidence</strong>
                          <span>{stage.evidence}</span>
                        </div>
                        <div className="coaStageAction">
                          <strong>{stage.action}</strong>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="technicalBudgetColumns">
                    <div>
                      <h4>Audit data fields</h4>
                      {realtimeCoaAuditOperatingModel.auditDataFields.map((item) => (
                        <div className="technicalBudgetLine" key={item}>
                          <Database size={15} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h4>Live audit flow</h4>
                      {realtimeCoaAuditOperatingModel.auditFlow.map((item, index) => (
                        <div className="technicalBudgetFlowMini" key={item}>
                          <span>{index + 1}</span>
                          <p>{item}</p>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h4>High-severity alerts</h4>
                      {coaAuditAlerts.map((item) => (
                        <div className="technicalBudgetLine dangerTechnicalBudgetLine" key={item.alert}>
                          <AlertTriangle size={15} />
                          <span>{item.alert}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="technicalBudgetDecisionCards">
                    {realtimeCoaAuditOperatingModel.decisionRoutes.map((route) => (
                      <div className={`technicalBudgetDecisionCard ${route.colour}`} key={route.route}>
                        <strong>{route.route}</strong>
                        <span>{route.threshold}</span>
                        <p>{route.action}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}


              {modalModule.id === 9 && (
                <div className="assetRecoverySpecialBox">
                  <p className="eyebrow">Asset Recovery Design</p>
                  <h3>{assetRecoveryOperatingModel.title}</h3>
                  <p>{assetRecoveryOperatingModel.purpose}</p>

                  <div className="assetRecoveryRule">
                    <Scale size={22} />
                    <p><strong>{assetRecoveryOperatingModel.policyRule}</strong> {assetRecoveryOperatingModel.principle}</p>
                  </div>

                  <div className="assetRecoveryStageGrid modalAssetStageGrid">
                    {assetRecoveryOperatingModel.recoveryStages.map((stage) => (
                      <div className={`assetStageCard ${stage.colour}`} key={stage.stage}>
                        <div className="assetStageTop">
                          <span>{stage.icon}</span>
                          <b>{stage.score}</b>
                        </div>
                        <h3>{stage.stage}</h3>
                        <h4>{stage.title}</h4>
                        <p>{stage.control}</p>
                        <div className="assetStageOutput">
                          <strong>Output</strong>
                          <span>{stage.output}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="technicalBudgetColumns">
                    <div>
                      <h4>Recovery tools</h4>
                      {assetRecoveryOperatingModel.recoveryTools.map((item) => (
                        <div className="technicalBudgetLine" key={item}>
                          <Scale size={15} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h4>Legally justified scope</h4>
                      {assetRecoveryOperatingModel.legallyJustifiedScope.map((item) => (
                        <div className="technicalBudgetLine" key={item}>
                          <Users size={15} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h4>Asset red flags</h4>
                      {assetRecoveryRedFlags.map((item) => (
                        <div className="technicalBudgetLine dangerTechnicalBudgetLine" key={item.flag}>
                          <AlertTriangle size={15} />
                          <span>{item.flag}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="technicalBudgetDecisionCards">
                    {assetRecoveryOperatingModel.decisionRoutes.map((route) => (
                      <div className={`technicalBudgetDecisionCard ${route.colour}`} key={route.route}>
                        <strong>{route.route}</strong>
                        <span>{route.threshold}</span>
                        <p>{route.action}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}


              {modalModule.id === 10 && (
                <div className="whistleblowerProtectionSpecialBox">
                  <p className="eyebrow">Protected Disclosure Design</p>
                  <h3>{whistleblowerProtectionOperatingModel.title}</h3>
                  <p>{whistleblowerProtectionOperatingModel.purpose}</p>

                  <div className="whistleblowerPolicyRule">
                    <ShieldCheck size={22} />
                    <p><strong>{whistleblowerProtectionOperatingModel.policyRule}</strong> {whistleblowerProtectionOperatingModel.principle}</p>
                  </div>

                  <div className="protectionStageGrid modalProtectionStageGrid">
                    {whistleblowerProtectionOperatingModel.protectionStages.map((stage) => (
                      <div className={`protectionStageCard ${stage.colour}`} key={stage.stage}>
                        <div className="protectionStageTop">
                          <span>{stage.icon}</span>
                          <b>{stage.score}</b>
                        </div>
                        <h3>{stage.stage}</h3>
                        <p>{stage.control}</p>
                        <div className="protectionStageOutput">
                          <strong>Output</strong>
                          <span>{stage.output}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="technicalBudgetColumns">
                    <div>
                      <h4>Solution needs</h4>
                      {whistleblowerProtectionOperatingModel.solutionNeeds.map((item) => (
                        <div className="technicalBudgetLine" key={item}>
                          <LockKeyhole size={15} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h4>Protected groups</h4>
                      {whistleblowerProtectionOperatingModel.protectedGroups.map((item) => (
                        <div className="technicalBudgetLine" key={item}>
                          <Users size={15} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h4>Retaliation signals</h4>
                      {whistleblowerProtectionOperatingModel.retaliationSignals.map((item) => (
                        <div className="technicalBudgetLine dangerTechnicalBudgetLine" key={item.signal}>
                          <AlertTriangle size={15} />
                          <span>{item.signal}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="complaintOutcomeGrid">
                    {whistleblowerProtectionOperatingModel.complaintOutcomes.map((item) => (
                      <div className={`complaintOutcomeCard ${item.colour}`} key={item.outcome}>
                        <strong>{item.outcome}</strong>
                        <p>{item.meaning}</p>
                        <span>{item.publicStatus}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}


              {modalModule.id === 11 && (
                <div className="engineeringBoardSpecialBox">
                  <p className="eyebrow">Independent Technical Board Design</p>
                  <h3>{independentEngineeringBoardOperatingModel.title}</h3>
                  <p>{independentEngineeringBoardOperatingModel.purpose}</p>

                  <div className="engineeringPolicyRule">
                    <Landmark size={22} />
                    <p><strong>{independentEngineeringBoardOperatingModel.policyRule}</strong> {independentEngineeringBoardOperatingModel.vulnerability}</p>
                  </div>

                  <div className="boardCompositionCloud">
                    <h3>Board composition</h3>
                    <div>
                      {independentEngineeringBoardOperatingModel.boardComposition.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  </div>

                  <div className="engineeringStageGrid modalEngineeringStageGrid">
                    {independentEngineeringBoardOperatingModel.decisionStages.map((stage) => (
                      <div className={`engineeringStageCard ${stage.colour}`} key={stage.stage}>
                        <div className="engineeringStageTop">
                          <span>{stage.icon}</span>
                          <b>{stage.score}</b>
                        </div>
                        <h3>{stage.stage}</h3>
                        <p>{stage.control}</p>
                        <div className="engineeringStageOutput">
                          <strong>Output</strong>
                          <span>{stage.output}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="engineeringControlsGrid modalEngineeringControlsGrid">
                    <div>
                      <h3>Independence checks</h3>
                      {independentEngineeringBoardOperatingModel.independenceChecks.map((item) => (
                        <div className="engineeringControlLine" key={item}>
                          <ShieldCheck size={15} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h3>Technical criteria</h3>
                      {independentEngineeringBoardOperatingModel.technicalReviewCriteria.map((item) => (
                        <div className="engineeringControlLine" key={item}>
                          <ClipboardCheck size={15} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="engineeringRouteGrid">
                    {independentEngineeringBoardOperatingModel.decisionRoutes.map((route) => (
                      <div className={`engineeringRouteCard ${route.colour}`} key={route.route}>
                        <strong>{route.route}</strong>
                        <span>{route.threshold}</span>
                        <p>{route.action}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}


              {modalModule.id === 12 && (
                <div className="integratedFloodSpecialBox">
                  <p className="eyebrow">Integrated Flood Management Design</p>
                  <h3>{integratedFloodManagementOperatingModel.title}</h3>
                  <p>{integratedFloodManagementOperatingModel.purpose}</p>

                  <div className="integratedFloodRule">
                    <Leaf size={22} />
                    <p><strong>{integratedFloodManagementOperatingModel.policyRule}</strong></p>
                  </div>

                  <div className="integratedMeasuresCloud">
                    <h3>Integrated measures</h3>
                    <div>
                      {integratedFloodManagementOperatingModel.integratedMeasures.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  </div>

                  <div className="modalIntegratedLayerGrid">
                    {integratedFloodManagementOperatingModel.systemLayers.map((layer) => (
                      <div className={`modalIntegratedLayerCard ${layer.colour}`} key={layer.layer}>
                        <div>
                          <span>{layer.icon}</span>
                          <b>{layer.score}</b>
                        </div>
                        <h3>{layer.layer}</h3>
                        <p>{layer.role}</p>
                        <small>{layer.evidence}</small>
                      </div>
                    ))}
                  </div>

                  <div className="integratedRouteGrid">
                    {integratedFloodManagementOperatingModel.decisionRoutes.map((route) => (
                      <div className={`integratedRouteCard ${route.colour}`} key={route.route}>
                        <strong>{route.route}</strong>
                        <span>{route.threshold}</span>
                        <p>{route.action}</p>
                      </div>
                    ))}
                  </div>

                  <div className="integratedControlsGrid modalIntegratedControlsGrid">
                    <div>
                      <h3>Risk-reduction metrics</h3>
                      {integratedFloodManagementOperatingModel.riskReductionMetrics.map((item) => (
                        <div className="integratedControlLine" key={item}>
                          <Activity size={15} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h3>Anti-corruption controls</h3>
                      {integratedFloodManagementOperatingModel.antiCorruptionControls.map((item) => (
                        <div className="integratedControlLine" key={item}>
                          <ShieldCheck size={15} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="integratedWhyBox">
                    <Leaf size={22} />
                    <p>{integratedFloodManagementOperatingModel.whyItMatters}</p>
                  </div>
                </div>
              )}


              {modalModule.id === 13 && (
                <div className="citizenAuditSpecialBox">
                  <p className="eyebrow">Citizen Science Audit Design</p>
                  <h3>{citizenScienceAuditOperatingModel.title}</h3>
                  <p>{citizenScienceAuditOperatingModel.purpose}</p>

                  <div className="citizenAuditRule">
                    <Eye size={22} />
                    <p><strong>{citizenScienceAuditOperatingModel.publicRule}</strong></p>
                  </div>

                  <div className="citizenReportTypeGrid modalCitizenReportGrid">
                    {citizenAuditReportTypes.map((item) => (
                      <div className={`citizenReportTypeCard ${item.colour}`} key={item.type}>
                        <div className="citizenReportIcon">{item.icon}</div>
                        <div className="citizenReportTop">
                          <strong>{item.type}</strong>
                          <b>{item.severity}</b>
                        </div>
                        <p>{item.evidence}</p>
                        <span>{item.action}</span>
                      </div>
                    ))}
                  </div>

                  <div className="citizenModalColumns">
                    <div>
                      <h3>Evidence required</h3>
                      {citizenScienceAuditOperatingModel.evidenceRequired.map((item) => (
                        <div className="citizenModalLine" key={item}>
                          <CheckCircle2 size={15} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h3>Public safeguards</h3>
                      {citizenScienceAuditOperatingModel.publicSafeguards.map((item) => (
                        <div className="citizenModalLine" key={item}>
                          <ShieldCheck size={15} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="citizenTriageRouteGrid modalCitizenTriageGrid">
                    {citizenScienceAuditOperatingModel.triageRules.map((rule) => (
                      <div className={`citizenTriageRoute ${rule.colour}`} key={rule.route}>
                        <strong>{rule.route}</strong>
                        <span>{rule.trigger}</span>
                        <p>{rule.action}</p>
                      </div>
                    ))}
                  </div>

                  <div className="citizenAuditFlow">
                    {citizenScienceAuditOperatingModel.reportFlow.map((step, index) => (
                      <div className="citizenAuditFlowStep" key={step}>
                        <span>{index + 1}</span>
                        <p>{step}</p>
                      </div>
                    ))}
                  </div>

                  <div className="citizenLedgerBanner">
                    <Database size={22} />
                    <p>{citizenScienceAuditOperatingModel.ledgerConnection}</p>
                  </div>
                </div>
              )}


              {modalModule.id === 14 && (
                <div className="openContractingSpecialBox">
                  <p className="eyebrow">Open Contracting Data Design</p>
                  <h3>{openContractingOperatingModel.title}</h3>
                  <p>{openContractingOperatingModel.purpose}</p>

                  <div className="openContractingRule">
                    <Database size={22} />
                    <p><strong>{openContractingOperatingModel.publicRule}</strong></p>
                  </div>

                  <div className="openDataFieldGrid modalOpenDataFieldGrid">
                    {openContractingFieldMatrix.map((item) => (
                      <div className="openDataFieldCard" key={item.field}>
                        <div className="openDataFieldTop">
                          <strong>{item.field}</strong>
                          <b>{item.riskValue}</b>
                        </div>
                        <p>{item.use}</p>
                        <span>Completeness {item.completeness}%</span>
                        <div className="bar">
                          <i style={{ width: `${item.completeness}%` }}></i>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="openModalColumns">
                    <div>
                      <h3>Data standards</h3>
                      {openContractingOperatingModel.dataStandards.map((item) => (
                        <div className="openModalLine" key={item}>
                          <CheckCircle2 size={15} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h3>Governance rules</h3>
                      {openContractingOperatingModel.governanceRules.map((item) => (
                        <div className="openModalLine" key={item}>
                          <ShieldCheck size={15} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="openDataAnomalyGrid modalOpenAnomalyGrid">
                    {openContractingOperatingModel.anomalyUseCases.map((item) => (
                      <div className={`openDataAnomalyCard ${item.colour}`} key={item.pattern}>
                        <div>
                          <strong>{item.pattern}</strong>
                          <b>{item.severity}</b>
                        </div>
                        <p>{item.signal}</p>
                        <span>{item.users}</span>
                        <em>{item.action}</em>
                      </div>
                    ))}
                  </div>

                  <div className="openDataFlow">
                    {openContractingOperatingModel.openDataFlow.map((step, index) => (
                      <div className="openDataFlowStep" key={step}>
                        <span>{index + 1}</span>
                        <p>{step}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}


              {modalModule.id === 15 && (
                <div className="aiCorruptionSpecialBox">
                  <p className="eyebrow">AI Corruption Pattern Detection Design</p>
                  <h3>{aiCorruptionOperatingModel.title}</h3>
                  <p>{aiCorruptionOperatingModel.purpose}</p>

                  <div className="aiOversightRule">
                    <ShieldCheck size={22} />
                    <p><strong>{aiCorruptionOperatingModel.humanOversightRule}</strong></p>
                  </div>

                  <div className="aiFlagGrid modalAiFlagGrid">
                    {aiCorruptionOperatingModel.aiFlags.map((flag, index) => (
                      <div className="aiFlagCard" key={flag}>
                        <span>{index + 1}</span>
                        <p>{flag}</p>
                      </div>
                    ))}
                  </div>

                  <div className="aiModelLayerGrid modalAiLayerGrid">
                    {aiCorruptionOperatingModel.modelLayers.map((layer, index) => (
                      <div className={`aiModelLayerCard ${layer.colour}`} key={layer.layer}>
                        <div className="aiModelLayerTop">
                          <Brain size={18} />
                          <span>Layer {index + 1}</span>
                        </div>
                        <h3>{layer.layer}</h3>
                        <p><strong>Method:</strong> {layer.method}</p>
                        <p><strong>Detects:</strong> {layer.detects}</p>
                      </div>
                    ))}
                  </div>

                  <div className="aiModalColumns">
                    <div>
                      <h3>Analytics flow</h3>
                      {aiCorruptionOperatingModel.analyticsFlow.map((item, index) => (
                        <div className="aiModalLine" key={item}>
                          <span>{index + 1}</span>
                          <p>{item}</p>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h3>Governance controls</h3>
                      {aiCorruptionOperatingModel.governanceControls.map((item) => (
                        <div className="aiModalGuard" key={item}>
                          <ShieldCheck size={15} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="aiAlertGrid modalAiAlertGrid">
                    {aiCorruptionAlerts.slice(0, 4).map((item) => (
                      <div className={`aiAlertCard ${item.colour}`} key={item.alert}>
                        <div className="aiAlertTop">
                          <span>{item.model}</span>
                          <b>{item.severity}</b>
                        </div>
                        <h3>{item.alert}</h3>
                        <p>{item.signal}</p>
                        <em>Affected: {item.affected}</em>
                      </div>
                    ))}
                  </div>
                </div>
              )}


              {modalModule.id === 16 && (
                <div className="floodImpactSpecialBox">
                  <p className="eyebrow">Flood-Control Impact Measurement Design</p>
                  <h3>{floodImpactOperatingModel.title}</h3>
                  <p>{floodImpactOperatingModel.purpose}</p>

                  <div className="impactFundingRule">
                    <AlertTriangle size={22} />
                    <p><strong>{floodImpactOperatingModel.fundingRule}</strong></p>
                  </div>

                  <div className="impactMetricGrid modalImpactMetricGrid">
                    {floodImpactOperatingModel.impactMetrics.map((metric, index) => (
                      <div className="impactMetricCard" key={metric}>
                        <span>{index + 1}</span>
                        <p>{metric}</p>
                      </div>
                    ))}
                  </div>

                  <div className="impactDecisionGrid">
                    {floodImpactOperatingModel.decisionRules.map((rule) => (
                      <div className={`impactDecisionCard ${rule.colour}`} key={rule.route}>
                        <strong>{rule.route}</strong>
                        <span>{rule.threshold}</span>
                        <p>{rule.action}</p>
                      </div>
                    ))}
                  </div>

                  <div className="impactModalColumns">
                    <div>
                      <h3>Measurement flow</h3>
                      {floodImpactOperatingModel.measurementFlow.map((item, index) => (
                        <div className="impactModalLine" key={item}>
                          <span>{index + 1}</span>
                          <p>{item}</p>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h3>Evidence checklist</h3>
                      {floodImpactEvidenceChecklist.map((item) => (
                        <div className="impactModalEvidence" key={item.evidence}>
                          <Activity size={15} />
                          <span><strong>{item.evidence}:</strong> {item.readiness}% ready</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="impactProjectGrid modalImpactProjectGrid">
                    {floodImpactProjects.slice(0, 4).map((item) => (
                      <div className={`impactProjectCard ${item.colour}`} key={item.project}>
                        <div className="impactProjectTop">
                          <span>{item.decision}</span>
                          <b>{item.impactScore}</b>
                        </div>
                        <h3>{item.project}</h3>
                        <p>{item.reason}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}


              {modalModule.id === 17 && (
                <div className="prosecuteUpwardSpecialBox">
                  <p className="eyebrow">Upward Prosecution Design</p>
                  <h3>{prosecuteUpwardOperatingModel.title}</h3>
                  <p>{prosecuteUpwardOperatingModel.purpose}</p>

                  <div className="upwardWarning">
                    <AlertTriangle size={22} />
                    <p>{prosecuteUpwardOperatingModel.warning}</p>
                  </div>

                  <div className="upwardLayerGrid modalUpwardLayerGrid">
                    {prosecuteUpwardOperatingModel.escalationLayers.map((layer, index) => (
                      <div className={`upwardLayerCard ${layer.colour}`} key={layer.layer}>
                        <div className="upwardLayerTop">
                          <span>{index + 1}</span>
                          <b>{layer.risk}</b>
                        </div>
                        <h3>{layer.layer}</h3>
                        <p><strong>Actors:</strong> {layer.actors}</p>
                        <p><strong>Evidence:</strong> {layer.evidence}</p>
                      </div>
                    ))}
                  </div>

                  <div className="upwardPathwayGrid">
                    {prosecuteUpwardOperatingModel.casePathways.map((pathway) => (
                      <div className={`upwardPathwayCard ${pathway.colour}`} key={pathway.route}>
                        <strong>{pathway.route}</strong>
                        <span>{pathway.threshold}</span>
                        <p>{pathway.action}</p>
                      </div>
                    ))}
                  </div>

                  <div className="upwardModalColumns">
                    <div>
                      <h3>Prosecution logic</h3>
                      {prosecuteUpwardOperatingModel.prosecutionLogic.map((item, index) => (
                        <div className="upwardModalLine" key={item}>
                          <span>{index + 1}</span>
                          <p>{item}</p>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h3>Evidence flow</h3>
                      {prosecuteUpwardOperatingModel.evidenceFlow.map((item, index) => (
                        <div className="upwardModalLine" key={item}>
                          <span>{index + 1}</span>
                          <p>{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="upwardDueProcess">
                    <ShieldCheck size={22} />
                    <p>{prosecuteUpwardOperatingModel.dueProcessRule}</p>
                  </div>
                </div>
              )}


              {modalModule.id === 18 && (
                <div className="hundredDaySpecialBox">
                  <p className="eyebrow">100-Day Execution Design</p>
                  <h3>{hundredDayOperatingModel.title}</h3>
                  <p>{hundredDayOperatingModel.purpose}</p>

                  <div className="hundredMission">
                    <GanttChart size={22} />
                    <p>{hundredDayOperatingModel.mission}</p>
                  </div>

                  <div className="hundredPhaseGrid modalHundredPhaseGrid">
                    {hundredDayOperatingModel.phases.map((phase) => (
                      <div className={`hundredPhaseCard ${phase.colour}`} key={phase.phase}>
                        <div className="hundredPhaseTop">
                          <span>{phase.phase}</span>
                          <b>{phase.progress}%</b>
                        </div>
                        <h3>{phase.title}</h3>
                        <p>{phase.action}</p>

                        <div className="hundredOwner">
                          <Users size={15} />
                          <span>{phase.owner}</span>
                        </div>

                        <h4>Deliverables</h4>
                        {phase.deliverables.slice(0, 4).map((item) => (
                          <div className="hundredModalLine" key={item}>
                            <CheckCircle2 size={15} />
                            <span>{item}</span>
                          </div>
                        ))}

                        <h4>Blockers</h4>
                        {phase.blockers.slice(0, 3).map((item) => (
                          <div className="hundredModalLine warning" key={item}>
                            <AlertTriangle size={15} />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>

                  <div className="hundredGanttPanel modalHundredGantt">
                    <h3>Modal Gantt overview</h3>
                    <div className="hundredGantt">
                      {hundredDayGanttRows.map((row, index) => {
                        const left = ((row.start - 1) / 100) * 100;
                        const width = (row.duration / 100) * 100;

                        return (
                          <div className="hundredGanttRow" key={`${row.lane}-${row.task}-modal`}>
                            <div className="hundredGanttLabel">
                              <strong>{row.lane}</strong>
                              <span>{row.owner}</span>
                            </div>
                            <div className="hundredGanttTrack">
                              <div
                                className={`hundredGanttBar ${row.colour}`}
                                style={{ left: `${left}%`, width: `${width}%` }}
                              >
                                <span>{row.task}</span>
                                <b>{row.progress}%</b>
                              </div>
                            </div>
                            <div className="hundredGanttRisk">
                              <b>{row.risk}</b>
                              <span>risk</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="hundredRiskControls">
                    {hundredDayOperatingModel.riskControls.map((control, index) => (
                      <div className="hundredRiskControl" key={control.control}>
                        <span>{index + 1}</span>
                        <h3>{control.control}</h3>
                        <p><strong>Trigger:</strong> {control.trigger}</p>
                        <p><strong>Action:</strong> {control.action}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {reformBlueprint.find((b) => b.id === modalModule.id) && (
                <div className="modalBlueprintBox">
                  <h3>Policy blueprint</h3>
                  <p>{reformBlueprint.find((b) => b.id === modalModule.id).principle}</p>

                  <h4>Operational mandate</h4>
                  {(
                    reformBlueprint.find((b) => b.id === modalModule.id).mandate ||
                    reformBlueprint.find((b) => b.id === modalModule.id).redFlags ||
                    reformBlueprint.find((b) => b.id === modalModule.id).requiredFields ||
                    reformBlueprint.find((b) => b.id === modalModule.id).paymentRequirements ||
                    reformBlueprint.find((b) => b.id === modalModule.id).fundingCriteria ||
                    reformBlueprint.find((b) => b.id === modalModule.id).scoringCriteria ||
                    reformBlueprint.find((b) => b.id === modalModule.id).protections ||
                    reformBlueprint.find((b) => b.id === modalModule.id).integratedMeasures ||
                    reformBlueprint.find((b) => b.id === modalModule.id).aiFlags ||
                    reformBlueprint.find((b) => b.id === modalModule.id).impactMetrics ||
                    reformBlueprint.find((b) => b.id === modalModule.id).timeline ||
                    []
                  ).map((x) => (
                    <div className="modalBlueprintItem" key={x}>
                      <CheckCircle2 size={15} />
                      <span>{x}</span>
                    </div>
                  ))}

                  <h4>Dashboard output</h4>
                  <p>{reformBlueprint.find((b) => b.id === modalModule.id).dashboard}</p>
                </div>
              )}

              <div className="riskActionMatrix">
                <h3>Risk-to-action matrix</h3>

                <div className="matrixRow matrixHead">
                  <span>Signal</span>
                  <span>Interpretation</span>
                  <span>Required action</span>
                </div>

                <div className="matrixRow">
                  <span>High anomaly score</span>
                  <span>Possible procurement or delivery manipulation</span>
                  <span>Freeze payment and inspect</span>
                </div>

                <div className="matrixRow">
                  <span>Low evidence maturity</span>
                  <span>Weak proof that public money produced real protection</span>
                  <span>Require geotagged proof and engineering audit</span>
                </div>

                <div className="matrixRow">
                  <span>High public urgency</span>
                  <span>Community remains exposed to flooding</span>
                  <span>Continue only verified emergency works</span>
                </div>
              </div>

              <div className="modalRoadmap">
                <h3>Implementation roadmap</h3>

                {[
                  ["0-15 days", "Create responsible team, preserve records, define data fields, publish initial dashboard."],
                  ["16-45 days", "Run risk scoring, inspect priority cases, validate evidence, block suspicious payments."],
                  ["46-75 days", "Recover funds, blacklist repeat offenders, publish audit results, protect whistleblowers."],
                  ["76-100 days", "Institutionalise the workflow through law, budget rules, audit standards, and open data."]
                ].map(([phase, task]) => (
                  <div className="roadmapItem" key={phase}>
                    <strong>{phase}</strong>
                    <p>{task}</p>
                  </div>
                ))}
              </div>

              <div className="modalActions">
                {modalModule.links.map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    onClick={(e) => {
                      e.preventDefault();
                      setModalModule(null);
                      scrollToSection(href);
                      if (label.toLowerCase().includes("brief") || label.toLowerCase().includes("memo")) {
                        launchWorkflow("brief");
                      } else if (label.toLowerCase().includes("report")) {
                        launchWorkflow("whistleblower");
                      } else if (label.toLowerCase().includes("recover") || label.toLowerCase().includes("asset")) {
                        launchWorkflow("recover");
                      } else if (label.toLowerCase().includes("inspect") || label.toLowerCase().includes("verification")) {
                        launchWorkflow("inspect");
                      }
                    }}
                  >
                    {label} <ChevronRight size={16} />
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>


      <AnimatePresence>
        {workflow && (
          <motion.div
            className="workflowBackdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setWorkflow(null)}
          >
            <motion.div
              className="workflowModal glass"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modalClose" onClick={() => setWorkflow(null)}>
                <X size={20} />
              </button>

              <div className="modalHero">
                <div className="iconBubble large cyan">
                  {React.createElement(workflow.icon, { size: 30 })}
                </div>

                <div>
                  <p className="eyebrow">Activated workflow · {workflow.token}</p>
                  <h2>{workflow.title}</h2>
                  <p>{workflow.summary}</p>
                </div>
              </div>

              <div className="workflowProjectBox">
                <strong>{workflow.project.name}</strong>
                <span>
                  {workflow.project.province} · {workflow.project.contractor} · Risk score {workflow.score}/100
                </span>
              </div>

              <div className="workflowSteps">
                {workflow.steps.map((step, index) => (
                  <div className="workflowStep" key={step}>
                    <span>{index + 1}</span>
                    <p>{step}</p>
                  </div>
                ))}
              </div>

              <div className="modalActions">
                <a
                  href={workflow.section}
                  onClick={(e) => {
                    e.preventDefault();
                    setWorkflow(null);
                    scrollToSection(workflow.section);
                  }}
                >
                  Open linked section <ChevronRight size={16} />
                </a>

                <a
                  href="#briefing"
                  onClick={(e) => {
                    e.preventDefault();
                    setBriefProject(workflow.project);
                    setWorkflow(null);
                    scrollToSection("#briefing");
                  }}
                >
                  Open briefing generator <ChevronRight size={16} />
                </a>

                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    exportBriefing(workflow.project);
                  }}
                >
                  Download workflow memo <Download size={16} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {lastExport && (
          <motion.div
            className="toastExport"
            initial={{ opacity: 0, y: 20, x: 20 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={() => setLastExport(null)}
          >
            <CheckCircle2 size={18} />
            <span>{lastExport}</span>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
