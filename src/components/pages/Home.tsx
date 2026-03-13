import { Building2, BadgeCheck, KeyRound, BarChart3 } from "lucide-react";

export default function Home() {
  return (<>
    <main className="home">
      <section className="hero">
        <div className="hero-grain"></div>
        <div className="hero-blur hero-blur-one"></div>
        <div className="hero-blur hero-blur-two"></div>

        <div className="container hero-inner">
          <div className="hero-content">
            <p className="hero-eyebrow">Nigeria's Verified Property Managers</p>

            <h1 className="hero-h1">
              
              We Provide
              <br />
             Professional
Management.
              <br />
             Maximised
Returns.
            </h1>
<p className="hero-sub">
  Property management done right: transparent,
   professional, and powered by trusted technology. Verified properties,
    published fees, guaranteed performance.
</p>
<div className="hero-btn-group">
  <a href="/contact" className="hero-btn hero-btn-primary">
    List your Property <span className="arrow">→</span>
  </a>

  <a href="/contact" className="hero-btn hero-btn-secondary">
    Find a Property <span className="arrow">→</span>
  </a>
</div>
            <div className="hero-stats">
              <div className="hero-stat">
                <span className="stat-num">60<span className="addition">+</span></span>
                <span className="stat-label">Min. PRS Score</span>
              </div>

              <div className="hero-stat">
                <span className="stat-num">7–10<span className="addition">%</span></span>
                <span className="stat-label">Management Fee</span>
              </div>
                 <div className="hero-stat">
                <span className="stat-num">4<span className="addition"></span></span>
                <span className="stat-label">States Active</span>
              </div>

            </div>
          </div>

          <div className="hero-visual">
            <img
            
              src="/images/white-building-removebg-preview.png"
              alt="Modern white building"
              className="hero-building"
            />

            <div className="hero-card">
             <p className="hero-card-kicker">Guarantee</p>

              <div className="hero-card-main">
                <h3>48hr</h3>
                <span>Rent Disbursement</span>
              </div>

             <p className="hero-card-text">
 ✓ Minimum PRS 60 required for all Astérix-managed properties.
</p>
            </div>
          </div>
        </div>

        <div className="hero-brands">
          <div className="container hero-brands-inner">
            <span>ADIRA</span>
            <span>ADMIN KHC</span>
            <span>Holcim</span>
            <span>MNC</span>
            <span>TELKOMSEL</span>
          </div>
        </div>
      </section>

    
    </main>
<section className="services">
  <div className="services-overlay" />

  <div className="services-header">
    <p className="services-kicker">* What We Do</p>

    <h2 className="services-title">
      Full-Spectrum <span>Property Services</span>
    </h2>
<p className="services-subtitle">
  From onboarding to ongoing management, our team manages every aspect of your property with care and precision.
</p>
  </div>

  <div className="services-grid">
    <div className="service-card card-left">
      <div className="service-media">
        <img
          src="/images/high-view-hands-stationery-items.jpg"
          alt="Property Management"
          className="service-image"
        />
      </div>

      <div className="service-content">
        <div className="service-icon">
          <Building2 size={28} strokeWidth={2.2} />
        </div>

        <h3 className="service-title">Property Management</h3>

       <p className="service-description">
  Rent collection, tenant screening, maintenance coordination, and financial reporting.
</p>

        <a href="#" className="service-link">
          LEARN MORE →
        </a>
      </div>
    </div>

    <div className="service-card card-up">
      <div className="service-media">
        <img
          src="/images/selective-focus-design-architecture.jpg"
          alt="VeriCheck Verification"
          className="service-image"
        />
      </div>

      <div className="service-content">
        <div className="service-icon">
          <BadgeCheck size={28} strokeWidth={2.2} />
        </div>

        <h3 className="service-title">VeriCheck™ Verification</h3>

      <p className="service-description">
  On-demand property verification with a five-pillar scoring system. PRS 60 minimum.
</p>

        <a href="#" className="service-link">
          SEE PROPERTIES →
        </a>
      </div>
    </div>

    <div className="service-card card-up">
      <div className="service-media">
        <img
          src="/images/happy-couple-planning-redecorating-house.jpg"
          alt="Tenant Placement"
          className="service-image"
        />
      </div>

      <div className="service-content">
        <div className="service-icon">
          <KeyRound size={28} strokeWidth={2.2} />
        </div>

        <h3 className="service-title">Tenant Placement</h3>
<p className="service-description">
  Rigorous tenant screening, guarantor checks, NIN validation, and secure lease execution.
</p>
        <a href="#" className="service-link">
          BROWSE LISTINGS →
        </a>
      </div>
    </div>

    <div className="service-card card-right">
      <div className="service-media">
        <img
          src="/images/eden-constantino-ZdqbVNg1ptc-unsplash.jpg"
          alt="Property Intelligence"
          className="service-image"
        />
      </div>

      <div className="service-content">
        <div className="service-icon">
          <BarChart3 size={28} strokeWidth={2.2} />
        </div>

        <h3 className="service-title">Property Intelligence</h3>

        <p className="service-description">
  Real-time landlord dashboard with occupancy, rent history, maintenance updates, and performance insights.
</p>

        <span className="coming-soon">COMING SOON</span>
      </div>
    </div>
  </div>
</section>
    
    </>
  );
}