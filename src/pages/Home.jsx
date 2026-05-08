import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock, HardHat, ShieldCheck, TrendingUp } from 'lucide-react';
import './Home.css';

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="container hero-container">
          <div className="hero-content">
            <div className="hero-eyebrow">MEPF Turnkey Execution Partner</div>
            <h1 className="hero-title">Engineering Excellence. Building Trust.</h1>
            <p className="hero-subtitle">
              Your trusted execution partner for Mechanical, Electrical, Plumbing, and Fire Fighting systems. Built with precision, delivered with accountability.
            </p>
            <div className="hero-ctas">
              <Link to="/services" className="btn btn-primary">Explore Services <ArrowRight size={18} /></Link>
              <Link to="/contact" className="btn btn-outline">Get in Touch</Link>
            </div>
            <div className="hero-proof">
              <span><CheckCircle2 size={18} /> Quality-first execution</span>
              <span><CheckCircle2 size={18} /> Safety-led site teams</span>
            </div>
          </div>
          <div className="hero-capability-panel">
            <span>Turnkey MEPF</span>
            <strong>From drawings and planning to testing, commissioning, and handover.</strong>
          </div>
        </div>
      </section>

      <section className="section overview-section">
        <div className="container overview-grid">
          <div>
            <span className="section-kicker">What we deliver</span>
            <h2 className="section-title">End-to-end MEPF execution with site-ready discipline.</h2>
          </div>
          <p className="section-description">
            Rudraksha Enterprises is a premier turnkey execution partner specializing in Mechanical, Electrical, Plumbing, and Fire Fighting systems. We bridge the gap between design intent and on-ground reality.
          </p>
        </div>
      </section>

      <section className="metrics-banner">
        <div className="container grid grid-3">
          <div className="metric-card">
            <h3 className="metric-value">100+</h3>
            <p className="metric-label">Expert Team Members</p>
          </div>
          <div className="metric-card">
            <h3 className="metric-value">100+</h3>
            <p className="metric-label">Projects Executed</p>
          </div>
          <div className="metric-card">
            <h3 className="metric-value">1M+</h3>
            <p className="metric-label">Sq. Ft. Executed</p>
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <div className="text-center section-heading">
            <span className="section-kicker">Why clients choose us</span>
            <h2 className="section-title">Our Core Strengths</h2>
          </div>
          <div className="grid grid-4">
            <div className="elevated-card text-center strength-card">
              <div className="icon-wrapper"><ShieldCheck size={40} /></div>
              <h3>Quality Assured</h3>
              <p className="text-muted">Uncompromising standards from material inspection to final handover.</p>
            </div>
            <div className="elevated-card text-center strength-card">
              <div className="icon-wrapper"><HardHat size={40} /></div>
              <h3>Safety First</h3>
              <p className="text-muted">Disciplined site protocols, supervision, and team accountability.</p>
            </div>
            <div className="elevated-card text-center strength-card">
              <div className="icon-wrapper"><Clock size={40} /></div>
              <h3>On-Time Delivery</h3>
              <p className="text-muted">Planned execution cycles built around real site dependencies.</p>
            </div>
            <div className="elevated-card text-center strength-card">
              <div className="icon-wrapper"><TrendingUp size={40} /></div>
              <h3>Value Driven</h3>
              <p className="text-muted">Optimized systems that balance performance, durability, and cost.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
