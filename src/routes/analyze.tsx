import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, CircleAlert, FileSearch, Info, LockKeyhole, ShieldAlert } from "lucide-react";

export const Route = createFileRoute("/analyze")({
  head: () => ({
    meta: [
      { title: "Analyse a job | JobShield AI" },
      { name: "description", content: "Review the JobShield AI analysis form and explore a clearly labeled sample report." },
      { property: "og:title", content: "Analyse a job | JobShield AI" },
      { property: "og:description", content: "Review the JobShield AI analysis form and explore a clearly labeled sample report." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AnalyzePage,
});

function AnalyzePage() {
  const [showExample, setShowExample] = useState(false);

  return (
    <div className="page-wrap">
      <span className="eyebrow"><FileSearch aria-hidden="true" /> Job assessment</span>
      <h1 className="page-title">Check before you apply.</h1>
      <p className="page-intro">Share the details you want to review. Live classification will be available once the trained model is connected.</p>

      <div className="demo-banner" style={{ marginTop: 22 }}><Info aria-hidden="true" /><div><strong>Live analysis is not enabled yet</strong><p>This screen is a prototype. Nothing you enter is analyzed or saved in this preview. The example report is fictional and does not respond to your input.</p></div></div>

      <div className="analyze-grid">
        <section className="surface-card form-card">
          <h2>Job or internship details</h2>
          <p>These fields preview the planned analysis form. Avoid entering sensitive personal information.</p>
          <form onSubmit={(event) => { event.preventDefault(); setShowExample(false); }}>
            <div className="form-grid">
              <div className="field full"><label htmlFor="job-description">Full job description</label><textarea id="job-description" placeholder="Paste the complete job or internship description here…" minLength={30} required /></div>
              <div className="field"><label htmlFor="company-name">Company name</label><input id="company-name" placeholder="e.g. Northstar Labs" /></div>
              <div className="field"><label htmlFor="recruiter-email">Recruiter email</label><input id="recruiter-email" type="email" placeholder="recruiter@company.com" /></div>
              <div className="field"><label htmlFor="advertised-salary">Advertised salary</label><input id="advertised-salary" placeholder="e.g. $24 / hour" /></div>
              <div className="field"><label htmlFor="application-url">Application URL</label><input id="application-url" type="url" placeholder="https://…" /></div>
            </div>
            <div className="form-actions">
              <button type="button" className="form-action-primary" disabled><LockKeyhole aria-hidden="true" /> Analyse Job · model not connected</button>
              <button type="button" className="form-action-secondary" onClick={() => setShowExample((visible) => !visible)}><FileSearch aria-hidden="true" /> {showExample ? "Hide example" : "View example report"}</button>
            </div>
          </form>
        </section>

        <aside className="surface-card example-card" aria-live="polite">
          <h2>{showExample ? "Illustrative sample report" : "What you’ll see here"}</h2>
          <p>{showExample ? "A fictional example to show how warning signs and next steps could be explained." : "A clear category, plain-language indicators and practical verification steps—without unsupported confidence claims."}</p>
          {showExample ? <ExampleReport /> : <div className="disclaimer-card">No risk score or model confidence is shown in this prototype. The custom-trained classifier has not been connected.</div>}
          <div className="example-label">AI screening can be wrong or miss context. Verify the company and opportunity independently before taking action.</div>
          <Link to="/about" className="text-link" style={{ marginTop: 14 }}>How the planned model works <ArrowRight aria-hidden="true" /></Link>
        </aside>
      </div>
    </div>
  );
}

function ExampleReport() {
  return <div className="example-verdict">
    <div className="example-verdict-top"><strong>Remote Data Entry Associate</strong><span className="risk-pill risk-high">High risk</span></div>
    <p>Illustrative sample: several details in this fictional listing would merit independent verification before applying.</p>
    <div className="indicator-list">
      <div className="indicator-item"><CircleAlert aria-hidden="true" /><div><strong>Upfront payment language</strong><p>The sample asks applicants to pay for equipment before employment is confirmed.</p></div></div>
      <div className="indicator-item"><ShieldAlert aria-hidden="true" /><div><strong>Contact details are difficult to verify</strong><p>The listed address does not clearly match the example company's public domain.</p></div></div>
    </div>
  </div>;
}