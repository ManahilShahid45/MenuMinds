import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import dashboardPreview from "../assets/executive_dashboard_preview.png";

export default function Landing() {
  const [activeSection, setActiveSection] = useState("home");
  const [showStats, setShowStats] = useState(false);
  const [stats, setStats] = useState({
    restaurants: 0,
    margin: 0,
    reports: 0,
    faster: 0
  });
  const statsDone = useRef(false);

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
            if (entry.target.id === "impact") setShowStats(true);
          }
        });
      },
      { threshold: 0.3 }
    );

    elements.forEach((element) => observer.observe(element));
    sections.forEach((section) => sectionObserver.observe(section));
    return () => {
      observer.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!showStats || statsDone.current) return;
    statsDone.current = true;
    const duration = 2000;
    const start = performance.now();
    const targets = {
      restaurants: 450,
      margin: 22,
      reports: 95,
      faster: 68
    };

    function animate(now) {
      const progress = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 4);
      setStats({
        restaurants: Math.floor(targets.restaurants * ease),
        margin: Math.floor(targets.margin * ease),
        reports: Math.floor(targets.reports * ease),
        faster: Math.floor(targets.faster * ease)
      });
      if (progress < 1) requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
  }, [showStats]);

  function navClass(id) {
    return activeSection === id ? "active-anchor" : "";
  }

  return (
    <div className="landing-container">
      <div className="container">
        <header className="landing-nav">
          <h2 className="brand" style={{ fontFamily: 'var(--heading)', color: 'var(--accent)', margin: 0 }}>MenuMinds.</h2>
          <nav className="landing-nav-links">
            <a className={navClass("home")} href="#home">Philosophy</a>
            <a className={navClass("intelligence")} href="#intelligence">Intelligence</a>
            <a className={navClass("modules")} href="#modules">Operations</a>
            <a className={navClass("impact")} href="#impact">Strategic Impact</a>
          </nav>
          <div className="landing-actions">
            <Link to="/login" className="btn btn-outline" style={{ fontSize: '0.85rem' }}>Log In</Link>
            <Link to="/register" className="btn btn-gold" style={{ fontSize: '0.85rem' }}>Get Started</Link>
          </div>
        </header>

        <main>
          <section id="home" className="hero-layout">
            <div className="hero-left reveal">
              <div className="hero-tag">EXECUTIVE RESTAURANT INTELLIGENCE</div>
              <h1 style={{ fontSize: 'clamp(2.5rem, 4.5vw, 4.8rem)', lineHeight: '1.1', fontWeight: '900', letterSpacing: '-0.03em', marginBottom: '24px' }}>
                Precision in Every <span className="gold">Plate.</span><br />
                Clarity in Every <span className="gold">Cent.</span>
              </h1>
              <p className="hero-copy" style={{ fontSize: '1.15rem', color: 'var(--muted)', maxWidth: '540px', lineHeight: '1.6', marginBottom: '40px' }}>
                MenuMinds distills complex restaurant operations into a singular executive workflow, 
                empowering high-end establishments with data-driven operational discipline.
              </p>
              <div className="cta-row" style={{ display: 'flex', gap: '16px' }}>
                <Link className="btn btn-gold" to="/register" style={{ padding: '16px 40px', fontSize: '1rem' }}>Initialize Account</Link>
                <Link className="btn btn-outline" to="/login" style={{ padding: '16px 40px', fontSize: '1rem' }}>Access Suite</Link>
              </div>
              
              <div style={{ marginTop: '80px', display: 'flex', gap: '64px', borderTop: '1px solid var(--border)', paddingTop: '32px' }}>
                <div>
                  <div style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--accent)' }}>95%</div>
                  <div className="muted" style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.15em', fontWeight: '700' }}>Report Velocity</div>
                </div>
                <div>
                  <div style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--accent)' }}>22%</div>
                  <div className="muted" style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.15em', fontWeight: '700' }}>Margin Uplift</div>
                </div>
              </div>
            </div>

            <div className="hero-right reveal">
              <div className="dashboard-preview">
                <img src={dashboardPreview} alt="Executive Dashboard" />
                <span className="float-pill" style={{ top: '10%', left: '-5%' }}>High-Fidelity Data</span>
                <span className="float-pill" style={{ bottom: '15%', right: '-5%' }}>Live Performance</span>
              </div>
            </div>
          </section>

          <section id="intelligence" className="reveal" style={{ padding: '120px 0' }}>
            <div style={{ textAlign: 'center', marginBottom: '80px' }}>
              <h2 className="gold" style={{ fontSize: '3rem' }}>The Executive Philosophy</h2>
              <p className="muted" style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.2rem' }}>
                Operational silos are the enemy of profitability. We unify your most critical data points 
                into a cohesive strategic narrative.
              </p>
            </div>
            <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
              <article className="panel">
                <h3 className="gold">Unified Data Core</h3>
                <p className="muted">Eliminate fragmentation. Every dish, ingredient, and transaction is synthesized into one central intelligence hub.</p>
              </article>
              <article className="panel">
                <h3 className="gold">Decision Velocity</h3>
                <p className="muted">Transform raw order data into immediate strategic actions. Optimize pricing and menus with surgical precision.</p>
              </article>
              <article className="panel">
                <h3 className="gold">Executive Clarity</h3>
                <p className="muted">Generate professional, board-ready documentation for operations meetings and high-stakes stakeholder review.</p>
              </article>
            </div>
          </section>

          <section id="modules" className="reveal" style={{ padding: '120px 0' }}>
            <div style={{ textAlign: 'center', marginBottom: '80px' }}>
              <h2 className="gold" style={{ fontSize: '3rem' }}>Operational Sovereignty</h2>
              <p className="muted" style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.2rem' }}>
                A comprehensive suite of intelligence modules designed for the modern restaurateur.
              </p>
            </div>
            <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
              {[
                { title: "Restaurant Onboarding", desc: "Secure multi-factor authentication and profile management." },
                { title: "Menu Orchestration", desc: "Digital management of items, categories, and dynamic pricing." },
                { title: "Order Intelligence", desc: "Real-time tracking and deep historical data retention." },
                { title: "Popularity Audit", desc: "Identify performance trends and dish velocity in real-time." },
                { title: "Recipe Economics", desc: "Automated cost calculation and ingredient margin tracking." },
                { title: "Strategy Engine", desc: "AI-driven recommendations for pricing and inventory optimization." },
                { title: "Executive Dashboard", desc: "High-fidelity visualizations of total revenue and performance." },
                { title: "Report Generation", desc: "Automated professional PDF/CSV exports for deep-dive analysis." }
              ].map((mod, i) => (
                <article key={i} className="panel stagger" style={{ borderLeft: '1px solid var(--accent)' }}>
                  <h4 className="gold" style={{ fontSize: '1.2rem', marginBottom: '12px' }}>{mod.title}</h4>
                  <p className="muted" style={{ fontSize: '0.95rem' }}>{mod.desc}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="impact" className="reveal" style={{ padding: '120px 0' }}>
            <div style={{ textAlign: 'center', marginBottom: '80px' }}>
              <h2 className="gold" style={{ fontSize: '3rem' }}>Strategic Benchmarks</h2>
              <p className="muted" style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.2rem' }}>
                Measuring the tangible impact of MenuMinds across our premium partner network.
              </p>
            </div>
            <div className="stats-grid">
              <article className="panel stat-card" style={{ textAlign: 'center' }}>
                <h3>{stats.restaurants}+</h3>
                <p className="muted">Premium entities optimized</p>
              </article>
              <article className="panel stat-card" style={{ textAlign: 'center' }}>
                <h3>{stats.margin}%</h3>
                <p className="muted">Potential margin uplift</p>
              </article>
              <article className="panel stat-card" style={{ textAlign: 'center' }}>
                <h3>{stats.reports}%</h3>
                <p className="muted">Faster reporting cycles</p>
              </article>
              <article className="panel stat-card" style={{ textAlign: 'center' }}>
                <h3>{stats.faster}%</h3>
                <p className="muted">Quicker strategic pivots</p>
              </article>
            </div>
          </section>
        </main>

        <footer className="reveal" style={{ padding: '80px 0', borderTop: '1px solid var(--border)', textAlign: 'center' }}>
          <h2 className="gold" style={{ fontSize: '2.5rem', marginBottom: '24px' }}>Ready for Orchestration?</h2>
          <div className="cta-row" style={{ justifyContent: 'center', marginBottom: '64px' }}>
            <Link className="btn btn-gold" to="/register" style={{ padding: '16px 48px' }}>Initialize Account</Link>
            <Link className="btn btn-outline" to="/login" style={{ padding: '16px 48px' }}>Member Login</Link>
          </div>
          <p className="muted" style={{ fontSize: '0.8rem', letterSpacing: '0.2em' }}>© 2026 MENUMINDS - EXECUTIVE RESTAURANT INTELLIGENCE</p>
        </footer>
      </div>
    </div>
  );
}
