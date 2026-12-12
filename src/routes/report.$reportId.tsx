import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CircleCheck, CircleHelp, CircleX, ShieldAlert } from "lucide-react";

const sampleReports = {
  brightpath: {
    company: "BrightPath Staffing",
    title: "Remote Data Entry Associate",
    classification: "Potentially fraudulent",
    risk: "high",
    reason: "Illustrative example: this fictional posting includes requests and contact details that should be verified before an applicant proceeds.",
    indicators: [
      { title: "Upfront payment request", detail: "The sample listing asks for an equipment fee before employment is confirmed. Legitimate employers generally do not require applicants to pay to secure a role." },
      { title: "Contact method is difficult to verify", detail: "The example recruiter address does not clearly match a public company domain. Confirm the recruiter using contact details from the employer’s official site." },
    ],
  },
  northstar: {
    company: "Northstar Labs",
    title: "Junior Product Designer",
    classification: "Needs additional review",
    risk: "medium",
    reason: "Illustrative example: the listing has mixed signals and leaves important details unclear. Verify the role and recruiter through independent channels.",
    indicators: [
      { title: "Vague interview process", detail: "The sample does not explain who will interview candidates or what the next hiring stage involves." },
      { title: "Compensation needs context", detail: "The advertised range is broad. Confirm the expected hours, employment type and pay structure directly with the employer." },
    ],
  },
  juniper: {
    company: "Juniper Works",
    title: "Campus UX Intern",
    classification: "No obvious red flags in this example",
    risk: "low",
    reason: "Illustrative example only: a lower-risk label does not prove a listing is legitimate. Independently confirm the role before sharing personal information.",
    indicators: [
      { title: "Application path appears ordinary", detail: "This sample uses a careers page and describes a conventional interview process, but the employer and URL still need verification." },
    ],
  },
} as const;

export const Route = createFileRoute("/report/$reportId")({
  head: () => ({
    meta: [
      { title: "Sample report | JobShield AI" },
      { name: "description", content: "Illustrative JobShield AI report with example indicators and safer next steps." },
      { property: "og:title", content: "Sample report | JobShield AI" },
      { property: "og:description", content: "Illustrative JobShield AI report with example indicators and safer next steps." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ReportPage,
});

function ReportPage() {
  const { reportId } = Route.useParams();
  const report = sampleReports[reportId as keyof typeof sampleReports];
  if (!report) throw notFound();
  const riskClass = report.risk === "high" ? "risk-high" : report.risk === "medium" ? "risk-medium" : "risk-low";
  const ClassificationIcon = report.risk === "high" ? CircleX : report.risk === "medium" ? CircleHelp : CircleCheck;

  return (
    <div className="page-wrap">
      <Link to="/history" className="text-link"><ArrowLeft aria-hidden="true" /> Back to sample history</Link>
      <div style={{ marginTop: 21 }}><span className="eyebrow">Illustrative report · not a prediction</span><h1 className="page-title">{report.title}</h1><p className="page-intro">{report.company} · fictional example</p></div>
      <div className="report-layout">
        <section className="surface-card report-summary">
          <div className="report-result-header"><div><h2>Example assessment</h2><p>Sample explanation only · no trained model was used</p></div><span className={`risk-pill ${riskClass}`}>{report.risk} risk</span></div>
          <div className="example-verdict" style={{ marginTop: 20 }}><div className="example-verdict-top"><strong><ClassificationIcon aria-hidden="true" style={{ verticalAlign: "middle", marginRight: 7, width: 15 }} />{report.classification}</strong></div><p>{report.reason}</p></div>
          <div className="report-section"><h3>Example indicators</h3>{report.indicators.map((indicator) => <div className="report-indicator" key={indicator.title}><ShieldAlert aria-hidden="true" /><div><strong>{indicator.title}</strong><p>{indicator.detail}</p></div></div>)}</div>
        </section>
        <aside>
          <section className="surface-card report-guidance"><h3>Safer next steps</h3><ul><li><CircleCheck aria-hidden="true" /><span>Find the employer’s official website independently and confirm the role is listed there.</span></li><li><CircleCheck aria-hidden="true" /><span>Contact the company using a phone number or email published on its official site.</span></li><li><CircleCheck aria-hidden="true" /><span>Do not pay application, equipment or training fees to secure a job.</span></li><li><CircleCheck aria-hidden="true" /><span>Pause before sending identity documents or banking information.</span></li></ul></section>
          <div className="disclaimer-card">This is a fictional example, not a live analysis. AI assessments can miss context and should not replace independent verification.</div>
          <Link to="/analyze" className="header-cta" style={{ marginTop: 14, width: "100%" }}>Explore the analysis form <ArrowRight aria-hidden="true" /></Link>
        </aside>
      </div>
    </div>
  );
}