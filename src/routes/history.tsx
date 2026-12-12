import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowRight, ChevronRight, Search } from "lucide-react";

const exampleReports = [
  { id: "brightpath", title: "Remote Data Entry Associate", company: "BrightPath Staffing", initials: "B", risk: "high", label: "High risk" },
  { id: "northstar", title: "Junior Product Designer", company: "Northstar Labs", initials: "N", risk: "medium", label: "Needs review" },
  { id: "juniper", title: "Campus UX Intern", company: "Juniper Works", initials: "J", risk: "low", label: "Lower risk" },
] as const;

export const Route = createFileRoute("/history")({
  head: () => ({
    meta: [
      { title: "Sample report history | JobShield AI" },
      { name: "description", content: "Search and filter fictional JobShield AI sample reports." },
      { property: "og:title", content: "Sample report history | JobShield AI" },
      { property: "og:description", content: "Search and filter fictional JobShield AI sample reports." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HistoryPage,
});

function HistoryPage() {
  const [query, setQuery] = useState("");
  const [riskFilter, setRiskFilter] = useState("all");
  const visibleReports = useMemo(() => exampleReports.filter((report) => {
    const matchesText = `${report.title} ${report.company}`.toLowerCase().includes(query.trim().toLowerCase());
    const matchesRisk = riskFilter === "all" || report.risk === riskFilter;
    return matchesText && matchesRisk;
  }), [query, riskFilter]);

  return (
    <div className="page-wrap">
      <span className="eyebrow">Illustrative history</span>
      <h1 className="page-title">Reports worth a second look.</h1>
      <p className="page-intro">Search and filter example reports. No personal analysis history exists in this preview.</p>
      <div className="demo-banner" style={{ marginTop: 22 }}><Search aria-hidden="true" /><div><strong>Fictional example reports</strong><p>These sample listings demonstrate the history layout and are not real employers or actual JobShield user analyses.</p></div></div>

      <div className="history-toolbar">
        <label className="search-wrap"><Search aria-hidden="true" /><input className="search-input" aria-label="Search sample reports" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search title or company…" /></label>
        <label><span className="sr-only">Filter by sample risk</span><select className="filter-select" aria-label="Filter by sample risk" value={riskFilter} onChange={(event) => setRiskFilter(event.target.value)}><option value="all">All example labels</option><option value="high">High risk</option><option value="medium">Needs review</option><option value="low">Lower risk</option></select></label>
      </div>

      <section className="surface-card history-list" aria-label="Sample reports">
        <div className="history-list-head"><span>Opportunity</span><span>Example label</span><span>Record date</span><span /></div>
        {visibleReports.map((report) => <div className="history-list-row" key={report.id}>
          <div className="history-company"><span>{report.initials}</span><span><strong>{report.title}</strong><small>{report.company} · illustrative sample</small></span></div>
          <span className={`risk-pill risk-${report.risk}`}>{report.label}</span>
          <span className="history-date">Example record</span>
          <Link to="/report/$reportId" params={{ reportId: report.id }} className="history-row-link" aria-label={`Open sample report: ${report.title}`}><ChevronRight aria-hidden="true" /></Link>
        </div>)}
        {visibleReports.length === 0 && <div className="empty-state">No sample reports match that search. Try another company or label.</div>}
      </section>
      <div className="dashboard-bottom"><span>Real report history will appear after analysis and sign-in are connected.</span><Link to="/analyze" className="text-link">View the analysis form <ArrowRight aria-hidden="true" /></Link></div>
    </div>
  );
}