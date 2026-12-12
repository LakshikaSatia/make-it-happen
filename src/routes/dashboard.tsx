import { createFileRoute, Link } from "@tanstack/react-router";
import { Activity, ArrowRight, BriefcaseBusiness, CircleCheck, CircleHelp, ShieldAlert, ShieldCheck, Sparkles } from "lucide-react";

const sampleActivity = [
  { id: "northstar", title: "Junior Product Designer", company: "Northstar Labs", initials: "N", risk: "medium", label: "Needs review" },
  { id: "brightpath", title: "Remote Data Entry Associate", company: "BrightPath Staffing", initials: "B", risk: "high", label: "High risk" },
  { id: "juniper", title: "Campus UX Intern", company: "Juniper Works", initials: "J", risk: "low", label: "Lower risk" },
] as const;

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Demo dashboard | JobShield AI" },
      { name: "description", content: "Explore JobShield AI's illustrative dashboard and sample recruitment-risk reports." },
      { property: "og:title", content: "Demo dashboard | JobShield AI" },
      { property: "og:description", content: "Explore JobShield AI's illustrative dashboard and sample recruitment-risk reports." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DashboardPage,
});

function DashboardPage() {
  return (
    <div className="page-wrap">
      <div className="dashboard-heading">
        <div><span className="eyebrow"><Activity aria-hidden="true" /> Overview · sample workspace</span><h1 className="page-title">Your safety snapshot</h1><p className="page-intro">A preview of the dashboard using fictional examples. No actual user activity is included.</p></div>
        <Link to="/analyze" className="header-cta">Analyse a job <ArrowRight aria-hidden="true" /></Link>
      </div>
      <div className="demo-banner" style={{ marginTop: 22 }}><Sparkles aria-hidden="true" /><div><strong>Demonstration data only</strong><p>The counts, companies and reports below are examples created to preview the experience—not real users, activity or verified fraud rates.</p></div></div>

      <section className="metric-grid" aria-label="Illustrative dashboard metrics">
        <article className="metric-card"><div className="metric-top">Sample analyses <span className="metric-icon"><FileSearchIcon /></span></div><div className="metric-value">18</div><div className="metric-note">Example records only</div></article>
        <article className="metric-card"><div className="metric-top">High-risk examples <span className="metric-icon"><ShieldAlert aria-hidden="true" /></span></div><div className="metric-value">7</div><div className="metric-note">Illustrative labels</div></article>
        <article className="metric-card"><div className="metric-top">Lower-risk examples <span className="metric-icon"><CircleCheck aria-hidden="true" /></span></div><div className="metric-value">6</div><div className="metric-note">Not model-verified</div></article>
        <article className="metric-card"><div className="metric-top">Needs review <span className="metric-icon"><CircleHelp aria-hidden="true" /></span></div><div className="metric-value">5</div><div className="metric-note">Example records only</div></article>
      </section>

      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel-head"><div><h2 className="section-title">Example risk distribution</h2><p>Share of the 18 illustrative records</p></div></div>
          <div className="distribution-list">
            <DistributionRow kind="high" label="High risk" count="7 examples" percentage="39%" width="39%" />
            <DistributionRow kind="medium" label="Needs review" count="5 examples" percentage="28%" width="28%" />
            <DistributionRow kind="low" label="Lower risk" count="6 examples" percentage="33%" width="33%" />
          </div>
          <p className="subtle-copy" style={{ marginTop: 21, fontSize: 10 }}>This chart demonstrates the layout; it does not represent a measured scam rate.</p>
        </section>
        <section className="panel">
          <div className="panel-head"><div><h2 className="section-title">Recent sample reports</h2><p>Example listings only</p></div><Link to="/history" className="text-link">View all <ArrowRight aria-hidden="true" /></Link></div>
          <div className="sample-activity">{sampleActivity.map((item) => <ActivityRow key={item.id} {...item} />)}</div>
        </section>
      </div>
      <div className="dashboard-bottom"><span>Custom-trained model status: not connected in this preview.</span><Link to="/about" className="text-link">See the planned model workflow <ArrowRight aria-hidden="true" /></Link></div>
    </div>
  );
}

function FileSearchIcon() {
  return <BriefcaseBusiness aria-hidden="true" />;
}

function DistributionRow({ kind, label, count, percentage, width }: { kind: "high" | "medium" | "low"; label: string; count: string; percentage: string; width: string }) {
  return <div className={`distribution-row ${kind}`}><span className="distribution-label"><span className="distribution-dot" />{label}</span><span className="distribution-value">{count} · {percentage}</span><div className="distribution-bar"><span style={{ width }} /></div></div>;
}

function ActivityRow({ id, title, company, initials, risk, label }: (typeof sampleActivity)[number]) {
  return <div className="activity-row"><div className="activity-main"><span className="activity-company-mark">{initials}</span><div className="activity-text"><strong>{title}</strong><span>{company} · sample report</span></div></div><Link to="/report/$reportId" params={{ reportId: id }} className={`risk-pill risk-${risk}`} aria-label={`${label}, open sample report`}>{label}</Link></div>;
}