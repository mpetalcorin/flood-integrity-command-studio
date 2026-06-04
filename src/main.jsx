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
