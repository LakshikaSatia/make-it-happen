import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  CircleAlert,
  FileSearch,
  Fingerprint,
  LockKeyhole,
  ScanSearch,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "JobShield AI — Verify Before You Apply" },
      { name: "description", content: "A clearer read on job and internship postings before you apply." },
      { property: "og:title", content: "JobShield AI — Verify Before You Apply" },
      { property: "og:description", content: "A clearer read on job and internship postings before you apply." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-copy">
          <div className="hero-kicker"><Sparkles aria-hidden="true" /> A smarter first check for your next move</div>
          <h1 className="hero-title">Don’t let fake jobs <span>steal your future.</span></h1>
          <p className="hero-lede">Your intelligent safety layer against fraudulent jobs, misleading internships and recruitment scams.</p>
          <div className="hero-actions">
            <Link to="/analyze" className="hero-primary">Analyse a job <ArrowRight aria-hidden="true" /></Link>
            <Link to="/dashboard" className="hero-secondary">Explore the demo <ArrowUpRight aria-hidden="true" /></Link>
          </div>
          <p className="hero-note"><LockKeyhole aria-hidden="true" /> Prototype preview. No real job data is being assessed yet.</p>
        </div>

        <div className="preview-stage" aria-label="Illustrative JobShield analysis dashboard preview">
          <div className="preview-glow" />
          <div className="preview-card">
            <div className="preview-card-top">
              <div className="preview-app-name"><span className="preview-app-mark"><ShieldCheck aria-hidden="true" /></span> JobShield AI</div>
              <span className="preview-chip">ILLUSTRATIVE PREVIEW</span>
            </div>
            <div className="preview-body">
              <span className="preview-label">Example listing</span>
              <div className="preview-listing">
                <span className="preview-company-icon"><BriefcaseBusiness aria-hidden="true" /></span>
                <div><h3>Remote Data Entry Associate</h3><p>BrightPath Staffing · Remote</p></div>
              </div>
              <div className="preview-result">
                <div className="preview-result-head">
                  <div className="preview-result-title"><ShieldAlert aria-hidden="true" /> Needs careful review</div>
                  <span className="preview-risk">HIGH RISK · EXAMPLE</span>
                </div>
                <div className="preview-indicators">
                  <div className="preview-indicator"><CircleAlert aria-hidden="true" /> Payment requested</div>
                  <div className="preview-indicator"><Fingerprint aria-hidden="true" /> Unverified contact</div>
                </div>
              </div>
              <div className="preview-foot"><BadgeCheck aria-hidden="true" /> Example interface only — not a model prediction</div>
            </div>
          </div>
          <div className="floating-note"><span><FileSearch aria-hidden="true" /></span> Understand the signals, not just a label</div>
        </div>
      </section>

      <section className="sample-strip" aria-label="Demonstration data notice">
        <div><strong>Illustrative interface · live classification is not connected</strong><p>All listings and counts shown here are examples, not user activity or verified statistics.</p></div>
        <div className="sample-counts" aria-label="Example indicators">
          <div className="sample-count"><b>01</b>example report</div>
          <div className="sample-count"><b>02</b>sample signals</div>
          <div className="sample-count"><b>0</b>real analyses</div>
        </div>
      </section>

      <section className="landing-section">
        <div className="landing-section-heading">
          <div><span className="eyebrow">A little more certainty</span><h2 className="page-title">Your next opportunity deserves a closer look.</h2></div>
          <p>Recruitment scams can look polished. JobShield helps make unusual requests easier to spot and explains what to check next.</p>
        </div>
        <div className="feature-grid">
          <article className="feature-card"><span className="feature-icon"><ScanSearch aria-hidden="true" /></span><h3>Read the whole posting</h3><p>Bring together the description and key details instead of relying on one keyword or a gut feeling.</p></article>
          <article className="feature-card"><span className="feature-icon"><ShieldAlert aria-hidden="true" /></span><h3>See specific warning signs</h3><p>Understand why payment requests, vague company details or unusual contact methods may deserve a second look.</p></article>
          <article className="feature-card"><span className="feature-icon"><BadgeCheck aria-hidden="true" /></span><h3>Choose a safer next step</h3><p>Get practical checks to do yourself. An AI assessment is a starting point, never a guarantee.</p></article>
        </div>
      </section>

      <section className="landing-section">
        <div className="landing-section-heading">
          <div><span className="eyebrow">How JobShield works</span><h2 className="page-title">Three steps before you apply.</h2></div>
          <Link to="/about" className="text-link">Learn about the model <ArrowRight aria-hidden="true" /></Link>
        </div>
        <div className="steps-grid">
          <article className="step-card"><span className="step-number">01 / SHARE</span><h3>Paste a job description</h3><p>Add the posting and any details that seem important, like the company or recruiter contact.</p></article>
          <article className="step-card"><span className="step-number">02 / REVIEW</span><h3>Look for suspicious patterns</h3><p>The planned analysis will point out signals to verify rather than promise a certain outcome.</p></article>
          <article className="step-card"><span className="step-number">03 / VERIFY</span><h3>Make an informed choice</h3><p>Check the employer through independent channels before sharing money or personal information.</p></article>
        </div>
      </section>

      <section className="trust-panel">
        <span><ShieldCheck aria-hidden="true" /></span>
        <div><h2>Built to help you pause, verify and decide.</h2><p>JobShield AI is being prepared for a custom-trained classifier. The current preview contains examples only.</p></div>
        <Link to="/analyze" className="text-link">See the analysis screen <ArrowRight aria-hidden="true" /></Link>
      </section>
    </>
  );
}