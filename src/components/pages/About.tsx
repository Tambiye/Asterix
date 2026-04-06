import {
  Landmark,
  ShieldCheck,
  CreditCard,
  BadgeCheck,
} from "lucide-react";

export default function About() {
    return (
        <>

    <section className="story">

      
      <div className="story-top">

        {/* IMAGE */}
      

        {/* TEXT */}
        <div className="story-text">
          <span className="story-label">Astérix</span>

          <h2 className="story-title">
            Built From Experience <br />
            <span>Guided By Honesty</span>
          </h2>

          <p className="story-desc">
            We combine real-world experience with a commitment to transparency,
            delivering property management services you can trust.
          </p>
        </div>
  <div className="story-image">
          <img
            src="/images/african-woman-working-psychology-clinic-waiving-saying-hello-happy-smiling-friendly-welcome-gesture.jpg"
            alt="Astérix story"
          />
        </div>
      </div>

      {/* ===================== */}
      {/* CARDS SECTION */}
      {/* ===================== */}
      <div className="story-container">
        <div className="story-cards-wrapper">

          <div className="story-cards">

            {/* CARD 1 */}
            <div className="story-card">
              <h3>Our Story</h3>
              <p>
                Astérix was created after experiencing the realities of the
                Nigerian property market firsthand. We set out to build something
                better.
              </p>
            </div>

            {/* CARD 2 */}
            <div className="story-card">
              <h3>Our Mission</h3>
              <p>
                Our mission is to bring clarity and professionalism to property
                management through thoughtful systems and reliable service.
              </p>
            </div>

            {/* CARD 3 */}
            <div className="story-card">
              <h3>Our Vision</h3>
              <p>
                Our vision is to become a trusted name across West Africa by
                setting a higher standard built on consistency and trust.
              </p>
            </div>

          </div>

        </div>
      </div>

    </section>

    <section className="founder-story">
  <div className="founder-story-container">
    {/* LEFT CONTENT */}
    <div className="founder-content">
      <span className="founder-label">THE FOUNDER'S JOURNEY</span>

      <h2 className="founder-title">
        Built on Experience,
        <br />
        <span>Not Theory</span>
      </h2>

      <p>
        With a background in civil engineering and two real estate startups
        already built, our founder encountered firsthand what Nigerian landlords
        endure daily informal agreements on scraps of paper, rent that
        disappears before reaching the landlord, property managers who cannot be
        reached, and tenants who were never properly screened.
      </p>

      <p>
        <strong>
          The problem was not a lack of real estate expertise.
        </strong>{" "}
        It was a systemic lack of professionalism, transparency, and technology
        in how properties were managed.
      </p>

      <p>
        Astérix Realty was founded in late 2025 to become the management
        company the Nigerian property market desperately needed one that combines
        the operational discipline of a professional services firm with
        technology that gives landlords real time visibility into their assets.
      </p>

      <p>
        We say no to properties that do not meet our verification standard. We
        publish our fees openly. We put performance commitments in writing.
        These are not marketing claims they are the foundation of how we
        operate.
      </p>
    </div>

    {/* RIGHT IMAGE CARD */}
    <div className="founder-profile-card">
      <div className="founder-image-wrap">
        {/* Replace with your image */}
        <img
          src="/founder.jpg"
          alt="Founder and CEO"
          className="founder-image"
        />
      </div>

      <div className="founder-profile-content">
        <h3>Founder & CEO</h3>
        <p className="company-name">
          Astérix Realty & Property Management Ltd.
        </p>

        <p className="founder-bio">
          Civil Engineer, Real Estate Entrepreneur, and MBA Candidate focused on
          bringing systems first thinking into Nigerian property management.
        </p>

        <div className="founder-tags">
          <span>Civil Engineering</span>
          <span>Real Estate</span>
          <span>MBA Candidate</span>
        </div>
      </div>
    </div>
  </div>
</section>
 <section className="milestone-section">
  <div className="milestone-container">
    <div className="milestone-header">
      <span className="milestone-label">THE JOURNEY</span>
      <h2>
        Company <span>Milestones</span>
      </h2>
      <p>
        A journey built on systems, trust, and strategic expansion across
        Nigeria’s property market.
      </p>
    </div>

    <div className="timeline">
      <div className="timeline-line"></div>

      <div className="timeline-item">
        <div className="timeline-dot"></div>
        <div className="timeline-card">
          <span className="timeline-date">Q4 2025</span>
          <h3>Company Incorporated</h3>
          <p>
            Astérix Realty & Property Management Ltd. registered with the CAC.
            VeriCheck system conceptualised.
          </p>
        </div>
      </div>

      <div className="timeline-item">
        <div className="timeline-dot"></div>
        <div className="timeline-card">
          <span className="timeline-date">January 2026</span>
          <h3>Official Launch — Abuja</h3>
          <p>
            Website live, first landlord consultations, and first properties
            onboarded with VeriCheck deployment.
          </p>
        </div>
      </div>

      <div className="timeline-item">
        <div className="timeline-dot"></div>
        <div className="timeline-card">
          <span className="timeline-date">Q2 2026</span>
          <h3>Lagos Expansion</h3>
          <p>
            Lagos State Coordinator onboarded. Commercial property management
            expanded into Lagos Island and Lekki.
          </p>
        </div>
      </div>

      <div className="timeline-item">
        <div className="timeline-dot"></div>
        <div className="timeline-card">
          <span className="timeline-date">Q3 2026</span>
          <h3>Rivers & Delta States</h3>
          <p>
            Phase 3 geographic expansion into Port Harcourt and Warri commercial
            markets.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>


<section className="credentials-section">
  <div className="credentials-container">
    <div className="credentials-header">
      <span className="credentials-label">CREDENTIALS</span>
      <h2>
        Verified & <span>Registered</span>
      </h2>
    </div>

    <div className="credentials-grid">
      <div className="credential-card">
        <Landmark size={18} />
        <span>CAC Registered — RC Number on file</span>
      </div>

      <div className="credential-card">
        <BadgeCheck size={18} />
        <span>VeriCheck™ — Sister Company</span>
      </div>

      <div className="credential-card">
        <CreditCard size={18} />
        <span>Paystack & Flutterwave Integrated</span>
      </div>

      <div className="credential-card">
        <ShieldCheck size={18} />
        <span>NDPR Compliant Data Practices</span>
      </div>
    </div>
  </div>
</section>
        </>
    );
}           