import { Building2, BadgeCheck, KeyRound, BarChart3 } from "lucide-react";
import {
  Landmark,
  ShieldCheck,
  CreditCard,
  
} from "lucide-react";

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
  <div className="hero-brands-container">
    <div className="hero-brands-grid">
      <div className="hero-brands-inner">
        <Landmark size={18} />
        <span>CAC Registered — RC Number on file</span>
      </div>

      <div className="hero-brands-inner">
        <BadgeCheck size={18} />
        <span>VeriCheck™ — Sister Company</span>
      </div>

      <div className="hero-brands-inner">
        <CreditCard size={18} />
        <span>Paystack & Flutterwave Integrated</span>
      </div>

      <div className="hero-brands-inner">
        <ShieldCheck size={18} />
        <span>NDPR Compliant Data Practices</span>
      </div>
    </div>
  </div>
</div>

      </section>

    
    </main>
<section className="services-home">
  <div className="services-overlay-home" />

  <div className="services-header-home">
    <p className="services-kicker-home">* What We Do</p>

    <h2 className="services-title-home">
      Full-Spectrum <span>Property Services</span>
    </h2>

    <p className="services-subtitle-home">
      From onboarding to ongoing management, our team manages every aspect of your property with care and precision.
    </p>
  </div>

  <div className="services-grid-home">
    <div className="service-card-home">
      <div className="service-media-home">
        <img
          src="/images/high-view-hands-stationery-items.jpg"
          alt="Property Management"
          className="service-image-home"
        />
      </div>

      <div className="service-content-home">
        <div className="service-icon-home">
          <Building2 size={28} strokeWidth={2.2} />
        </div>

        <h3 className="service-title-home">Property Management</h3>

        <p className="service-description-home">
          Rent collection, tenant screening, maintenance coordination, and financial reporting.
        </p>

        <a href="#" className="service-link-home">
          LEARN MORE →
        </a>
      </div>
    </div>

    <div className="service-card-home">
      <div className="service-media-home">
        <img
          src="/images/selective-focus-design-architecture.jpg"
          alt="VeriCheck Verification"
          className="service-image-home"
        />
      </div>

      <div className="service-content-home">
        <div className="service-icon-home">
          <BadgeCheck size={28} strokeWidth={2.2} />
        </div>

        <h3 className="service-title-home">VeriCheck™ Verification</h3>

        <p className="service-description-home">
          On-demand property verification with a five-pillar scoring system. PRS 60 minimum.
        </p>

        <a href="#" className="service-link-home">
          SEE PROPERTIES →
        </a>
      </div>
    </div>

    <div className="service-card-home">
      <div className="service-media-home">
        <img
          src="/images/happy-couple-planning-redecorating-house.jpg"
          alt="Tenant Placement"
          className="service-image-home"
        />
      </div>

      <div className="service-content-home">
        <div className="service-icon-home">
          <KeyRound size={28} strokeWidth={2.2} />
        </div>

        <h3 className="service-title-home">Tenant Placement</h3>

        <p className="service-description-home">
          Rigorous tenant screening, guarantor checks, NIN validation, and secure lease execution.
        </p>

        <a href="#" className="service-link-home">
          BROWSE LISTINGS →
        </a>
      </div>
    </div>

    <div className="service-card-home">
      <div className="service-media-home">
        <img
          src="/images/eden-constantino-ZdqbVNg1ptc-unsplash.jpg"
          alt="Property Intelligence"
          className="service-image-home"
        />
      </div>

      <div className="service-content-home">
        <div className="service-icon-home">
          <BarChart3 size={28} strokeWidth={2.2} />
        </div>

        <h3 className="service-title-home">Property Intelligence</h3>

     <p className="service-description-home">
  Landlord dashboard showing occupancy, rent history, maintenance updates, and performance insights.
</p>

        <span className="coming-soon-home">COMING SOON</span>
      </div>
    </div>
  </div>
</section>
        <section className="process-section">
      <div className="process-container">
        {/* Header */}
        <div className="process-header">
          <div className="process-kicker">
            <span className="process-kicker-line" />
            <span>THE PROCESS</span>
          </div>

          <h2 className="process-title">
            From Enquiry to <em>Excellent</em> Management
          </h2>
<p className="process-subtitle">
  We have designed a process that is thorough and fast.
   From first contact to first rent collection takes as little as 3 to 4 weeks.
</p>
        </div>

        {/* Timeline */}
        <div className="process-timeline">
          <div className="process-line" />

         
{/* Step 1 */}
<article className="process-step">
  <div className="process-circle">01</div>
  <h3>Free Consultation</h3>
  <p>
    We review your property and goals to confirm the right fit. There is no pressure and no obligation at any stage.
  </p>
</article>

{/* Step 2 */}
<article className="process-step">
  <div className="process-circle">02</div>
  <h3>VeriCheck™</h3>
  <p>
    We verify legal documents, property condition, and market position. Each aspect is carefully assessed and scored.
  </p>
</article>

{/* Step 3 */}
<article className="process-step">
  <div className="process-circle">03</div>
  <h3>Onboarding</h3>
  <p>
    The agreement is finalized, setup is completed, and your property is listed. Your dedicated manager is assigned quickly.
  </p>
</article>

{/* Step 4 */}
<article className="process-step">
  <div className="process-circle">04</div>
  <h3>Tenant Placement</h3>
  <p>
    We source, screen, and place a qualified tenant. The lease is completed and keys are handed over with updates throughout.
  </p>
</article>

{/* Step 5 */}
<article className="process-step">
  <div className="process-circle">05</div>
  <h3>Ongoing Management</h3>
  <p>
    We provide monthly reports, handle maintenance, and ensure compliance. Rent is disbursed quickly and managed continuously.
  </p>
</article>
        </div>
      </div>
    </section>
    <section className="why-section">
      <div className="why-container">
        <div className="why-header">
          <div className="why-kicker">
            <span className="why-kicker-line" />
            <span>WHY ASTÉRIX</span>
          </div>

          
         <h2 className="why-title">
  Why We Do Things <em>Differently</em>
</h2>
         

          <p className="why-subtitle">
            Most property managers operate informally. We bring structure,
            transparency, and consistency to every stage of management.
          </p>
        </div>

        <div className="why-grid">
          <article className="why-card">
            <div className="why-image-wrap">
              <img src="images/portrait-confident-young-african-man-holding-credit-card-with-laptop-paying-via-internet.jpg" alt="Transparent pricing" className="why-image" />
              <span className="why-badge">01</span>
            </div>

            <div className="why-card-content">
              <h3>No Hidden Fees</h3>
              <p>
                Every cost is clearly outlined before you commit, so you always
                know what you are paying for from the start.
              </p>
            </div>
          </article>

          <article className="why-card">
            <div className="why-image-wrap">
              <img src="images/portrait-confident-african-young-businesswoman-looking-digital-tablet.jpg"alt="Property verification" className="why-image" />
              <span className="why-badge">02</span>
            </div>

            <div className="why-card-content">
              <h3>Strict Property Standards</h3>
              <p>
                We only manage properties that meet our verification standards,
                helping protect landlords, tenants, and long term value.
              </p>
            </div>
          </article>

          <article className="why-card">
            <div className="why-image-wrap">
              <img src="images/ceo-elegant-suit-glasses-pointing-pen-papers-table-front-him.jpg" alt="Performance reporting" className="why-image" />
              <span className="why-badge">03</span>
            </div>

            <div className="why-card-content">
              <h3>Performance In Writing</h3>
              <p>
                Reporting timelines, rent disbursement, and service commitments
                are clearly defined and managed with consistency.
              </p>
            </div>
          </article>

          <article className="why-card">
            <div className="why-image-wrap">
              <img src="images/architecture-real-estate-building-concept.jpg" alt="Digital operations" className="why-image" />
              <span className="why-badge">04</span>
            </div>

            <div className="why-card-content">
              <h3>Technology Driven</h3>
              <p>
                Secure payments, digital tracking, and organized cloud records
                replace slow manual processes and scattered communication.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
     <section className="testimonials-section">
      <div className="testimonials-container">
        <div className="testimonials-header">
          <div className="testimonials-kicker">
            <span className="testimonials-kicker-line" />
            <span>CLIENT VOICES</span>
          </div>

          <h2 className="testimonials-title">
            What Our <em>Clients</em> Say
          </h2>

          <p className="testimonials-subtitle">
            Real experiences from landlords, tenants, and portfolio owners who
            trust us to manage their properties with structure and care.
          </p>
        </div>

        <div className="testimonials-grid">
          <article className="testimonial-card">
            <div className="testimonial-stars">★★★★★</div>

            <p className="testimonial-quote">
              I had three properties managed informally for years and dealt with
              missed rents, maintenance issues, and unreliable tenants. Astérix
              changed everything. I now receive a report every month without
              asking.
            </p>

            <div className="testimonial-author">
              <div className="testimonial-avatar">CO</div>
              <div>
                <h3>Chukwuemeka Obi</h3>
                <span>Commercial Property Owner • Maitama, Abuja</span>
              </div>
            </div>
          </article>

          <article className="testimonial-card">
            <div className="testimonial-stars">★★★★★</div>

            <p className="testimonial-quote">
              The VeriCheck score gave me confidence before I moved in. The
              property matched the description, the lease was clear, and my
              maintenance requests have been handled promptly ever since.
            </p>

            <div className="testimonial-author">
              <div className="testimonial-avatar">AO</div>
              <div>
                <h3>Amaka Okonkwo</h3>
                <span>Residential Tenant • Jabi, Abuja</span>
              </div>
            </div>
          </article>

          <article className="testimonial-card">
            <div className="testimonial-stars">★★★★★</div>

            <p className="testimonial-quote">
              As someone managing a retail portfolio, I needed reliability.
              Astérix onboarded two of my properties and secured commercial
              tenants within six weeks. The experience was smooth from start to
              finish.
            </p>

            <div className="testimonial-author">
              <div className="testimonial-avatar">IB</div>
              <div>
                <h3>Ibrahim Bello</h3>
                <span>Retail Portfolio Owner • Wuse 2, Abuja</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
    <section className="consultation-section">
      <div className="consultation-container">

        {/* ✅ HEADER (now independent at the top) */}
        <div className="consultation-header">
          <div className="consultation-kicker">
            <span className="consultation-kicker-line" />
            <span>GET STARTED</span>
          </div>

          <h2 className="consultation-title">
            Tell Us About <em>Your Property</em>
          </h2>

          <p className="consultation-subtitle">
            Whether you have one apartment or a commercial portfolio, we offer
            a free consultation to every serious landlord. No pressure and no
            commitment.
          </p>
        </div>

        {/* ✅ GRID STARTS AFTER HEADER */}
        <div className="consultation-grid">
          {/* LEFT CONTENT */}
          <div className="consultation-left">
            <div className="consultation-points">
              <div className="consultation-point">
                <span className="consultation-check">✓</span>
                <div>
                  <h3>Free consultation</h3>
  <p>
    There is no cost and no obligation. We simply take time to understand your
    property, your goals, and how we can best support you.
  </p>
                </div>
              </div>

              <div className="consultation-point">
                <span className="consultation-check">✓</span>
                <div>
                  <h3>Response within 24 hours</h3>
                  <p>By phone or WhatsApp, based on your preference.</p>
                </div>
              </div>

              <div className="consultation-point">
                <span className="consultation-check">✓</span>
                <div>
                 <h3>Response within 24 hours</h3>
    <p>
      Once you reach out, we respond within 24 hours by phone or WhatsApp,
      depending on what works best for you.
    </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT FORM */}
          <div className="consultation-right">
            <form className="consultation-form">
               <h3>Clear from the first call</h3>
    <p>
      From the first conversation, we explain our process, fees, and next steps
      clearly so you always know exactly what to expect.
    </p>

              <div className="consultation-form-row">
                <div className="consultation-field">
                  <label htmlFor="name">Your Name</label>
                  <input
                    id="name"
                    type="text"
                    placeholder="e.g. Chukwuemeka Obi"
                  />
                </div>

                <div className="consultation-field">
                  <label htmlFor="phone">Phone / WhatsApp</label>
                  <input
                    id="phone"
                    type="text"
                    placeholder="+234 xxx xxx xxxx"
                  />
                </div>
              </div>

              <div className="consultation-field">
                <label htmlFor="location">Property Location</label>
                <input
                  id="location"
                  type="text"
                  placeholder="e.g. Maitama, Abuja"
                />
              </div>

              <div className="consultation-form-row">
                <div className="consultation-field">
                  <label htmlFor="type">Property Type</label>
                  <select id="type" defaultValue="">
                    <option value="" disabled>
                      Select type
                    </option>
                    <option>Apartment</option>
                    <option>Duplex</option>
                    <option>Commercial</option>
                    <option>Retail</option>
                    <option>Office</option>
                  </select>
                </div>

                <div className="consultation-field">
                  <label htmlFor="units">No. of Units</label>
                  <input id="units" type="text" placeholder="e.g. 1 unit" />
                </div>
              </div>

              <div className="consultation-field">
                <label htmlFor="info">Additional Information</label>
                <textarea
                  id="info"
                  rows={5}
                  placeholder="Tell us more about your property and what you need..."
                />
              </div>

              <button type="submit" className="consultation-button">
                Book Consultation
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}