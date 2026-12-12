import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpenCheck, CircleAlert, Database, GraduationCap, ShieldCheck, Sparkles } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About the model | JobShield AI" },
      { name: "description", content: "Learn about JobShield AI's planned model workflow, intended safeguards and limitations." },
      { property: "og:title", content: "About the model | JobShield AI" },
      { property: "og:description", content: "Learn about JobShield AI's planned model workflow, intended safeguards and limitations." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="page-wrap">
      <span className="eyebrow"><ShieldCheck aria-hidden="true" /> About JobShield AI</span>
      <h1 className="page-title">A useful signal, not a final verdict.</h1>
      <p className="page-intro">JobShield is designed to help job seekers notice suspicious recruitment patterns and decide what to verify independently.</p>

      <div className="demo-banner" style={{ marginTop: 22 }}><Sparkles aria-hidden="true" /><div><strong>Current status: demonstration interface</strong><p>The custom-trained classifier is not connected here. All dashboard metrics and sample reports are illustrative, not model results.</p></div></div>

      <div className="about-grid">
        <section className="surface-card about-card">
          <h2>Planned model workflow</h2>
          <p>Recruitment fraud can use professional-looking listings and familiar company names. JobShield aims to help students, new graduates and other job seekers pause when a posting contains details that deserve another check.</p>
          <div className="model-flow">
            <div className="model-flow-step"><span className="model-flow-icon"><Database aria-hidden="true" /></span><div><strong>Prepare a reviewable dataset</strong><p>The brief calls for dataset preparation using Adaption. Data quality, label definitions and careful review matter as much as model choice.</p></div></div>
            <div className="model-flow-step"><span className="model-flow-icon"><Sparkles aria-hidden="true" /></span><div><strong>Train and evaluate with Adaption AutoScientist</strong><p>The intended next step is to train and validate the custom classifier, then connect its deployed artifact to this app.</p></div></div>
            <div className="model-flow-step"><span className="model-flow-icon"><BookOpenCheck aria-hidden="true" /></span><div><strong>Explain signals in plain language</strong><p>The product should show what triggered concern and offer reasonable checks without claiming that a model can prove a job is genuine or fraudulent.</p></div></div>
          </div>
        </section>
        <aside className="surface-card about-card">
          <h2>Important limitations</h2>
          <p>AI-based recruitment assessment can be wrong, incomplete or affected by missing context.</p>
          <ul className="limits-list">
            <li><CircleAlert aria-hidden="true" /><span>A low-risk label is not a guarantee of safety.</span></li>
            <li><CircleAlert aria-hidden="true" /><span>A warning is not proof of fraud or wrongdoing.</span></li>
            <li><CircleAlert aria-hidden="true" /><span>Company names, email domains and web pages can be impersonated.</span></li>
            <li><GraduationCap aria-hidden="true" /><span>Verify openings through the employer’s official website and never pay to apply.</span></li>
          </ul>
          <div className="disclaimer-card">JobShield AI is an informational tool, not legal, financial or employment advice. Share personal information only with employers you have independently verified.</div>
        </aside>
      </div>
      <div className="trust-panel"><span><ShieldCheck aria-hidden="true" /></span><div><h2>Only show what the model can support.</h2><p>The interface intentionally omits risk scores and confidence values until a documented method and calibrated model are available.</p></div><Link to="/analyze" className="text-link">Open the analysis preview <ArrowRight aria-hidden="true" /></Link></div>
    </div>
  );
}