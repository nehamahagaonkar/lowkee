import Image from "next/image";
import { WaitlistForm } from "@/components/WaitlistForm";

const problems = [
  ["Customers slip away", "People stop buying and nobody notices until revenue is already gone."],
  ["Ad money, wrong people", "Spend keeps flowing to audiences that cost more than they return."],
  ["Prices set by gut feel", "Products are priced too low and margin is left on the table."],
  ["Stock that's stuck or short", "Too much inventory ties up cash. Too little means missed sales."],
  ["Cash you can't see", "No clear picture of margins, cash flow or runway."],
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="container-shell header-inner">
          <a href="#top" aria-label="Lowkee home">
            <Image src="/logo-lockup.png" alt="lowkee" width={210} height={57} priority />
          </a>
          <nav className="nav-links" aria-label="Primary">
            <a href="#how">How it works</a>
            <a href="#platform">Platform</a>
            <a href="#impact">Impact</a>
            <a href="#roadmap">Roadmap</a>
            <a className="button brand-button" href="#waitlist">Join the waitlist</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero butter-section" aria-labelledby="hero-title">
          <div className="container-shell hero-grid">
            <div>
              <h1 id="hero-title" className="section-title">The AI business manager for D2C brands.</h1>
              <p className="hero-subhead">It watches your numbers, finds where money is slipping away, and drafts the fix. You just approve.</p>
              <WaitlistForm compact />
              <span className="tagline">the leak Lowkee is on it</span>
            </div>
            <Image className="hero-mark" src="/logo-mark.png" alt="" width={280} height={280} priority />
          </div>
        </section>

        <section className="section blue-section" aria-labelledby="problem-title">
          <div className="container-shell">
            <span className="eyebrow">The problem</span>
            <h2 id="problem-title" className="section-title">Businesses lose money quietly.</h2>
            <div className="card-grid">
              {problems.map(([title, copy]) => (
                <article className="card" key={title}><h3>{title}</h3><p>{copy}</p></article>
              ))}
            </div>
            <div className="plain-block">
              <h2 className="display" style={{ fontSize: "clamp(2rem,4vw,3.5rem)", margin: "0 0 16px" }}>Why today's AI tools don't fix it</h2>
              <div className="two-column">
                <p><strong>Insight, then nothing.</strong><br />They tell you something is wrong, but the work remains with you.</p>
                <p><strong>Too many pings.</strong><br />So many alerts that owners tune them out.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="how" className="section butter-section" aria-labelledby="how-title">
          <div className="container-shell">
            <span className="eyebrow">How it works</span>
            <h2 id="how-title" className="section-title">From number to action.</h2>
            <div className="steps">
              {[["01","Connect","Bring your store, ads and other business data together."],["02","Understand","Lowkee checks the numbers and finds the exception."],["03","Recommend","It explains why it matters and drafts the next step."],["04","Act with your OK","You approve. Lowkee executes and records the result."]].map(([n,title,copy]) => (
                <article className="step" key={n}><span className="step-number">{n}</span><h3>{title}</h3><p>{copy}</p></article>
              ))}
            </div>
            <div className="example">
              <div className="example-copy"><span className="eyebrow">Restock example</span><h3 className="display" style={{ fontSize:"1.8rem", margin:"0 0 12px" }}>Lowkee drafts the order.</h3><p>It contacts the manufacturer with the proposed quantity. Your whole job is to approve and pay.</p></div>
              <div className="example-draft"><strong>Suggested action</strong><p style={{ margin:"10px 0" }}>Reorder 240 units based on current sell-through and supplier lead time.</p><button type="button" className="button brand-button">Approve draft</button></div>
            </div>
          </div>
        </section>

        <section className="section chocopie-section" aria-labelledby="trust-title">
          <div className="container-shell">
            <span className="eyebrow">Built-in trust</span>
            <h2 id="trust-title" className="section-title">Your business. Your approval.</h2>
            <div className="trust-grid">
              <article className="trust-card"><h3>Owner approval gateway</h3><p>Nothing is sent or changed until the owner approves it.</p></article>
              <article className="trust-card"><h3>Guardrails on the AI</h3><p>Checks catch made-up answers and inconsistent findings before they reach you.</p></article>
              <article className="trust-card"><h3>Exceptions only</h3><p>Routine work stays quiet. Lowkee speaks up when action is needed.</p></article>
            </div>
          </div>
        </section>

        <section id="platform" className="section blue-section" aria-labelledby="platform-title">
          <div className="container-shell">
            <span className="eyebrow">Platform</span>
            <h2 id="platform-title" className="section-title">Four connected layers.</h2>
            <div className="platform-grid">
              <article className="platform-card"><h3>Business Intelligence</h3><ul><li>Health monitoring</li><li>Review mining</li><li>Competitor analysis</li></ul></article>
              <article className="platform-card featured"><h3>Business Analysis</h3><ul><li><strong>Churn reduction</strong></li><li>LTV &amp; CAC</li><li>Customer value</li></ul></article>
              <article className="platform-card"><h3>AI Forecasting</h3><ul><li>Cash flow and runway</li><li>Launch risk</li><li>Demand signals</li></ul></article>
              <article className="platform-card"><h3>Business Operations</h3><ul><li>Approval gateway</li><li>Inventory planning</li><li>Pricing agent</li></ul></article>
            </div>
            <div className="addon-strip" aria-label="Add-ons"><span>customer support automation</span><span>trend analysis</span><span>repetitive office tasks</span><span>post-purchase messaging</span><span>influencer matching</span></div>
          </div>
        </section>

        <section id="impact" className="section butter-section" aria-labelledby="impact-title">
          <div className="container-shell impact-grid">
            <div>
              <span className="illustrative">Illustrative only</span>
              <h2 id="impact-title" className="display" style={{ fontSize:"clamp(2.2rem,5vw,4.5rem)", margin:"0 0 22px" }}>Your business this month</h2>
              <div className="impact-card">
                <div className="impact-stat"><strong>$18,400</strong><span>Revenue kept from churn</span></div>
                <div className="impact-stat"><strong>-23%</strong><span>Inventory waste reduced</span></div>
                <div className="impact-stat"><strong>$9,100</strong><span>Margin protected</span></div>
                <div className="impact-stat"><strong>$6,300</strong><span>Ad spend redirected</span></div>
              </div>
            </div>
            <div>
              <h3 className="display" style={{ fontSize:"clamp(2rem,4vw,3.5rem)", lineHeight:"1", margin:"0 0 18px" }}>Make the money you already have work harder.</h3>
              <p>We won't promise overnight revenue growth. <strong>Where the AI stops:</strong> marketing, creative, content and new products stay with your human team.</p>
            </div>
          </div>
        </section>

        <section id="roadmap" className="section chocopie-section" aria-labelledby="roadmap-title">
          <div className="container-shell">
            <span className="eyebrow">Roadmap</span>
            <h2 id="roadmap-title" className="section-title">A careful path to ship.</h2>
            <div className="roadmap">
              <div className="roadmap-item"><strong>Validate</strong><span>Now to Nov 2026</span></div>
              <div className="roadmap-item"><strong>Build</strong><span>Core platform</span></div>
              <div className="roadmap-item"><strong>Pilot</strong><span>About 3 months</span></div>
              <div className="roadmap-item"><strong>Case studies</strong><span>Mar 2027</span></div>
              <div className="roadmap-item"><strong>Grow</strong><span>Jan 2028 to mid 2029</span></div>
            </div>
          </div>
        </section>

        <section id="waitlist" className="section blue-section" aria-labelledby="waitlist-title">
          <div className="container-shell">
            <span className="eyebrow">Join Lowkee</span>
            <h2 id="waitlist-title" className="section-title">Put the leaks on notice.</h2>
            <WaitlistForm compact />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container-shell footer-inner">
          <a href="#top" aria-label="Lowkee home"><Image className="footer-logo" src="/logo-lockup.png" alt="lowkee" width={180} height={49} /></a>
          <nav className="footer-links" aria-label="Legal"><a href="/privacy">Privacy</a><a href="/terms">Terms</a></nav>
          <span>© 2026 Lowkee</span>
        </div>
      </footer>
    </>
  );
}
