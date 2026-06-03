from pathlib import Path
import re

p = Path("src/main.jsx")
text = p.read_text()

# 1. Clean Recharts import, prevents duplicate ResponsiveContainer or Radar imports.
recharts_import = '''import {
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
} from "recharts";'''

text = re.sub(
    r'import\s*\{[\s\S]*?\}\s*from\s*["\\']recharts["\\'];',
    recharts_import,
    text,
    count=1
)

# 2. Add compact combined operational core data after commissionOperatingModel.
marker = "const reformBlueprint = ["
if "const combinedOperationalCores =" not in text:
    combined = r'''
const combinedOperationalCores = [
  {
    id: 1,
    label: "Module 1 operational core",
    title: commissionOperatingModel.title,
    purpose: commissionOperatingModel.purpose,
    principle: "Independent, time-limited, subpoena-enabled, technical, legal, audit, GIS, and citizen-observer commission.",
    icon: ShieldCheck,
    theme: "cyan",
    metrics: [
      ["Audit scope", "2016-2026", Landmark],
      ["Power", "Subpoena", Scale],
      ["Team", "Engineers + auditors", Users],
      ["Evidence", "GIS + photos", MapPinned],
      ["Recovery", "Funds + assets", Database],
      ["Output", "Public findings", Eye]
    ],
    lists: [
      ["Expert composition", commissionOperatingModel.expertComposition, Users],
      ["Core mandate", commissionOperatingModel.mandate, CheckCircle2],
      ["Public dashboard", commissionOperatingModel.publicDashboard, Database],
      ["Case flow", commissionOperatingModel.caseFlow, Activity]
    ],
    flow: commissionOperatingModel.caseFlow
  },
  {
    id: 2,
    label: "Module 2 operational core",
    title: riskFreezeOperatingModel.title,
    purpose: riskFreezeOperatingModel.purpose,
    principle: riskFreezeOperatingModel.principle,
    icon: Siren,
    theme: "rose",
    metrics: [
      ["Decision", "Risk-based", AlertTriangle],
      ["Urgency", "Emergency works protected", Waves],
      ["Control", "Payment gate", Gauge],
      ["Evidence", "Geotags + hydrology", MapPinned],
      ["Audit", "COA live check", ClipboardCheck],
      ["Public output", "Freeze status", Eye]
    ],
    lists: [
      ["Pause red flags", riskFreezeOperatingModel.redFlags, AlertTriangle],
      ["Emergency works", riskFreezeOperatingModel.emergencyWorks, Waves],
      ["Validation requirements", riskFreezeOperatingModel.validationRequirements, CheckCircle2],
      ["Decision routes", riskFreezeOperatingModel.decisionRoutes.map((x) => `${x.route}: ${x.action}`), Activity]
    ],
    flow: riskFreezeOperatingModel.animatedFlow
  },
  {
    id: 3,
    label: "Module 3 operational core",
    title: digitalLedgerOperatingModel.title,
    purpose: digitalLedgerOperatingModel.purpose,
    principle: digitalLedgerOperatingModel.principle,
    icon: Database,
    theme: "violet",
    metrics: [
      ["Traceability", "Every peso", Database],
      ["Location", "GPS-linked", MapPinned],
      ["Evidence", "Photos + satellite", Satellite],
      ["Procurement", "Bidder + owner", Building2],
      ["Audit", "COA findings", ClipboardCheck],
      ["Citizens", "Complaints linked", Users]
    ],
    lists: [
      ["Ledger fields", digitalLedgerOperatingModel.ledgerFields, Database],
      ["Ledger layers", digitalLedgerOperatingModel.ledgerLayers.map((x) => `${x.layer}: ${x.description}`), Network],
      ["Ghost-project detectors", digitalLedgerOperatingModel.ghostProjectDetectors, AlertTriangle],
      ["Traceability flow", digitalLedgerOperatingModel.traceFlow, Activity]
    ],
    flow: digitalLedgerOperatingModel.traceFlow
  },
  {
    id: 4,
    label: "Module 4 operational core",
    title: geotaggedProofOperatingModel.title,
    purpose: geotaggedProofOperatingModel.purpose,
    principle: geotaggedProofOperatingModel.principle,
    icon: MapPinned,
    theme: "blue",
    metrics: [
      ["Photos", "Before/during/after", Eye],
      ["Drone", "Aerial proof", Satellite],
      ["Satellite", "Change detection", MapPinned],
      ["Engineer", "Independent sign-off", Users],
      ["COA", "Random field check", ClipboardCheck],
      ["Materials", "Concrete + steel", Activity]
    ],
    lists: [
      ["Required proof", geotaggedProofOperatingModel.requiredProof, CheckCircle2],
      ["Payment milestones", geotaggedProofOperatingModel.paymentMilestones.map((x) => `${x.payment}, ${x.milestone}: ${x.proof}`), Gauge],
      ["Material tests", geotaggedProofOperatingModel.materialTests.map((x) => `${x.test}: ${x.failureSignal}`), AlertTriangle],
      ["Evidence flow", geotaggedProofOperatingModel.evidenceFlow, Activity]
    ],
    flow: geotaggedProofOperatingModel.evidenceFlow
  },
  {
    id: 5,
    label: "Module 5 operational core",
    title: technicalBudgetOperatingModel.title,
    purpose: technicalBudgetOperatingModel.purpose,
    principle: technicalBudgetOperatingModel.policyRule,
    icon: Landmark,
    theme: "amber",
    metrics: [
      ["Hazard", "Flood risk", Waves],
      ["Exposure", "People protected", Users],
      ["Poverty", "Vulnerability", Eye],
      ["Food security", "Agriculture risk", Leaf],
      ["Cost-benefit", "Value for money", BarChart3],
      ["Maintenance", "Feasibility", Activity]
    ],
    lists: [
      ["Funding criteria", technicalBudgetOperatingModel.fundingCriteria, CheckCircle2],
      ["Insertion detectors", technicalBudgetOperatingModel.insertionDetectors, AlertTriangle],
      ["Decision routes", technicalBudgetOperatingModel.budgetDecisionRoutes.map((x) => `${x.route}: ${x.action}`), Gauge],
      ["Reranking flow", technicalBudgetOperatingModel.rerankFlow, Activity]
    ],
    flow: technicalBudgetOperatingModel.rerankFlow
  }
];

function CombinedOperationalCore({ core }) {
  const Icon = core.icon;

  return (
    <motion.div
      className={`combinedCoreDashboard glass combined-${core.theme}`}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="combinedCoreHeader">
        <div>
          <p className="eyebrow">{core.label}</p>
          <h2>{core.title}</h2>
          <p>{core.purpose}</p>
        </div>

        <div className={`combinedCoreOrb ${core.theme}`}>
          <div className="combinedCoreRing ringA"></div>
          <div className="combinedCoreRing ringB"></div>
          <Icon size={34} />
          <strong>{String(core.id).padStart(2, "0")}</strong>
          <span>Operational core</span>
        </div>
      </div>

      <div className="combinedPrinciple">
        <AlertTriangle size={20} />
        <p>{core.principle}</p>
      </div>

      <div className="combinedMetricGrid">
        {core.metrics.map(([label, value, MetricIcon]) => (
          <motion.div key={label} whileHover={{ y: -5 }}>
            <MetricIcon size={19} />
            <strong>{value}</strong>
            <span>{label}</span>
          </motion.div>
        ))}
      </div>

      <div className="combinedListGrid">
        {core.lists.map(([title, items, ListIcon]) => (
          <div className="combinedListBox" key={title}>
            <h3>{title}</h3>
            {items.slice(0, 8).map((item) => (
              <div className="combinedLine" key={item}>
                <ListIcon size={15} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="combinedFlow">
        {core.flow.slice(0, 11).map((step, index) => (
          <motion.div
            key={step}
            initial={{ opacity: 0, scale: 0.88 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.035 }}
          >
            <span>{index + 1}</span>
            <p>{step}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function CombinedModuleModalPanel({ moduleId }) {
  const core = combinedOperationalCores.find((item) => item.id === moduleId);
  if (!core) return null;

  return (
    <div className={`combinedModalPanel combined-${core.theme}`}>
      <p className="eyebrow">{core.label}</p>
      <h3>{core.title}</h3>
      <p>{core.purpose}</p>

      <div className="combinedPrinciple">
        <AlertTriangle size={18} />
        <p>{core.principle}</p>
      </div>

      <div className="combinedListGrid compact">
        {core.lists.map(([title, items, ListIcon]) => (
          <div className="combinedListBox" key={title}>
            <h4>{title}</h4>
            {items.slice(0, 8).map((item) => (
              <div className="combinedLine" key={item}>
                <ListIcon size={14} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

'''
    text = text.replace(marker, combined + marker)

# 3. Replace the five long operational dashboard blocks with a reusable map.
start = '<div className="commissionCommandDashboard glass">'
end = '<div className="blueprintGrid">'
if start in text and end in text:
    before, rest = text.split(start, 1)
    middle, after = rest.split(end, 1)
    replacement = '''<div className="combinedCoresStack">
          {combinedOperationalCores.map((core) => (
            <CombinedOperationalCore core={core} key={core.id} />
          ))}
        </div>

        <div className="blueprintGrid">'''
    text = before + replacement + after
else:
    print("Warning: Could not find operational dashboard block. It may already be refactored.")

# 4. Replace repeated module 1-5 special modal panels with one generic modal panel.
modal_start = '{modalModule.id === 1 && ('
modal_end = '{reformBlueprint.find((b) => b.id === modalModule.id) && ('
if modal_start in text and modal_end in text:
    before, rest = text.split(modal_start, 1)
    middle, after = rest.split(modal_end, 1)
    replacement = '''{modalModule.id <= 5 && (
                <CombinedModuleModalPanel moduleId={modalModule.id} />
              )}

              {reformBlueprint.find((b) => b.id === modalModule.id) && ('''
    text = before + replacement + after
else:
    print("Warning: Could not find repeated modal block. It may already be refactored.")

# 5. Remove excessive empty lines.
text = re.sub(r'\n{4,}', '\n\n\n', text)

p.write_text(text)
print("Refactor complete: imports cleaned, module 1-5 dashboards combined, modal panels combined.")
