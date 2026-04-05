
import {
  Users,
  HandCoins,
  Wrench,
  ClipboardList,
  FileText,
  Siren,
} from "lucide-react";
import {
  Scale,
  TrendingUp,
  HardHat,
  CreditCard,
  Handshake,
} from "lucide-react";
import { AlertTriangle } from "lucide-react";

const ServicesIntro = () => {
  return (<>
    <section className="services-intro">
  <div className="services-intro__content">
   <h1 className="services-intro__title">
          Full-Spectrum <br />
          Property Management
        </h1>

    <p className="services-intro__text">
      We manage every detail from acquisition to daily operations with
      transparent pricing, clear communication, and results you can rely on.
    </p>

    <a href="/contact" className="services-intro__button">
      Book a Free Consultation →
    </a>
  </div>
</section>
 <section className="services-grid-section">
      <div className="services-grid-container">
      <h2 className="services-grid-heading">
  Everything Your Property Needs, <br />
  Managed Through <span>One Service</span>
</h2>

        <div className="services-grid">

          {/* 1 */}
          <article className="service-card">
            <Users className="service-card__icon" strokeWidth={1.6} />
            <h3 className="service-card__title">
              Tenant Screening & Placement
            </h3>
            <p className="service-card__text">
              Background checks, employment verification, NIN validation,
              guarantor screening, and credit assessment. We find the right
              tenant, not just any tenant.
            </p>
          </article>

          {/* 2 */}
          <article className="service-card">
            <HandCoins className="service-card__icon" strokeWidth={1.6} />
            <h3 className="service-card__title">
              Rent Collection & Disbursement
            </h3>
            <p className="service-card__text">
              Digital payment processing via Paystack and Flutterwave. Rent is
              disbursed to the landlord within 48 hours of collection. Every
              transaction is documented.
            </p>
          </article>

          {/* 3 */}
          <article className="service-card">
            <Wrench className="service-card__icon" strokeWidth={1.6} />
            <h3 className="service-card__title">
              Maintenance Coordination
            </h3>
            <p className="service-card__text">
              24-hour response for urgent issues. Vetted vendor network and
              competitive quotes. You approve before any work begins.
            </p>
          </article>

          {/* 4 */}
          <article className="service-card">
            <ClipboardList className="service-card__icon" strokeWidth={1.6} />
            <h3 className="service-card__title">
              Financial Reporting
            </h3>
            <p className="service-card__text">
              Monthly financial reports delivered by the 5th of each month,
              covering income, expenses, outstanding balances, and property
              performance.
            </p>
          </article>

          {/* 5 */}
          <article className="service-card">
            <FileText className="service-card__icon" strokeWidth={1.6} />
            <h3 className="service-card__title">
              Legal Documentation
            </h3>
            <p className="service-card__text">
              Tenancy agreements, addenda, notices, and dispute documentation
              prepared and managed with consistency and accuracy.
            </p>
          </article>

          {/* 6 */}
          <article className="service-card">
            <Siren className="service-card__icon" strokeWidth={1.6} />
            <h3 className="service-card__title">
              Emergency Response
            </h3>
            <p className="service-card__text">
              24/7 emergency support for existing clients with rapid response
              for fire, flood, structural issues, and urgent tenant concerns.
            </p>
          </article>

        </div>
      </div>
    </section>
     <section className="pricing-section">
      <div className="pricing-container">
        <div className="pricing-header">
           <div className="pricing-text">
          <span className="pricing-label">TRANSPARENT PRICING</span>
          <h2>
            Clear Pricing. <span>No Surprises.</span>
          </h2>
<p>
  We keep our pricing open and easy to understand, so you always know what you’re paying for.
</p> </div>  
<img src="/images/guy-scared-stare-with-panic-shock-touching-face-cant-recognize-himself-removebg-preview.png" 
alt="Transparent Pricing Illustration" className="pricing-image" />
  </div>

        <div className="pricing-package">
          <div className="package-top">
            <div>
              <span className="package-label">STANDARD PACKAGE</span>
              <h3>Property Management Services</h3>
            </div>
            <div className="published-rate">PUBLISHED RATE</div>
          </div>

          <div className="pricing-grid">
            <div className="pricing-card">
              <h4>Management Fee</h4>
            <p>
  A monthly fee for managing your property and handling daily operations before rent is paid out.
</p>
              <span className="price-value">7–10%</span>
            </div>

            <div className="pricing-card">
              <h4>Setup / Onboarding Fee</h4>
             <p>
  A one-time fee paid at the start to set up, document, and prepare your property for management.
</p>
              <span className="price-value">₦75K–₦100K</span>
            </div>

            <div className="pricing-card">
              <h4>Tenant Placement Fee</h4>
           <p>
  A one-time fee charged when a new tenant is secured, equal to one month’s rent.
</p>
              <span className="price-value">1 Month</span>
            </div>

            <div className="pricing-card">
              <h4>Lease Renewal Fee</h4>
           <p>
  A fee is charged for each successful lease renewal we negotiate for you.
</p>
              <span className="price-value">₦25K</span>
            </div>

            <div className="pricing-card">
              <h4>Monthly Financial Report</h4>
           <p>
  Receive a clear monthly report of rent, deductions, and key financial updates at no extra cost.
</p>
              <span className="price-value">Free</span>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="verification-section">
      <div className="verification-container">
        <h2 className="verification-heading">
          Every Property <span>Verified</span> Before We Manage It
        </h2>

      <p className="verification-subtext">
  VeriCheck™ is our independent system. Every property must pass a strict five-pillar assessment for quality, safety, and reliability.
</p>

        <div className="verification-grid">
          {/* Pillar 1 */}
          <div className="verification-card">
            <Scale className="icon" />
            <span className="pillar">Pillar 1</span>
            <h3>Legal Clarity</h3>
            <p>
              We review ownership documents, surveys, and legal records to ensure
              there are no disputes, encumbrances, or hidden risks.
            </p>
          </div>

          {/* Pillar 2 */}
          <div className="verification-card">
            <TrendingUp className="icon" />
            <span className="pillar">Pillar 2</span>
            <h3>Market Viability</h3>
            <p>
              We assess rental demand, pricing trends, and location strength to
              ensure your property performs competitively.
            </p>
          </div>

          {/* Pillar 3 */}
          <div className="verification-card">
            <HardHat className="icon" />
            <span className="pillar">Pillar 3</span>
            <h3>Physical Condition</h3>
            <p>
              From structure to finishes, we inspect the property to confirm it
              meets livability and maintenance standards.
            </p>
          </div>

          {/* Pillar 4 */}
          <div className="verification-card">
            <CreditCard className="icon" />
            <span className="pillar">Pillar 4</span>
            <h3>Financial Soundness</h3>
            <p>
              We check for outstanding levies, service charges, and any financial
              obligations tied to the property.
            </p>
          </div>

          {/* Pillar 5 */}
          <div className="verification-card">
            <Handshake className="icon" />
            <span className="pillar">Pillar 5</span>
            <h3>Landlord Credibility</h3>
            <p>
              Identity verification and ownership confirmation ensure we work
              only with credible and trustworthy landlords.
            </p>
          </div>
        </div>
      </div>
    </section><section className="prs-section">
      <div className="prs-container">
        <div className="prs-header">
          <span className="prs-label">PRS SCORE BANDS</span>
        </div>

        <div className="prs-grid">
          {/* Excellent */}
          <div className="prs-card excellent">
            <h3>90–100</h3>
            <span className="status">Excellent</span>
            <p>Premium asset, ready for immediate management.</p>
          </div>

          {/* Good */}
          <div className="prs-card good">
            <h3>75–89</h3>
            <span className="status">Good</span>
            <p>Strong property with minimal concerns.</p>
          </div>

          {/* Fair */}
          <div className="prs-card fair">
            <h3>60–74</h3>
            <span className="status">Fair</span>
            <p>Meets minimum requirement, manageable with conditions.</p>
          </div>

          {/* Caution */}
          <div className="prs-card caution">
            <h3>45–59</h3>
            <span className="status">Caution</span>
            <p>Key issues must be resolved before management.</p>
          </div>

          {/* Poor */}
          <div className="prs-card poor">
            <h3>0–44</h3>
            <span className="status">Poor</span>
            <p>This property does not qualify for management.</p>
          </div>
        </div>

        <div className="prs-warning">
          <AlertTriangle className="warning-icon" />
          <p>
            <strong>Minimum PRS 60 — Non-Negotiable.</strong> We do not manage
            properties below this score. This ensures safety, protects landlord
            investments, and guarantees better living standards for tenants.
          </p>
        </div>
      </div>
    </section>
    </>
  );
};

export default ServicesIntro;