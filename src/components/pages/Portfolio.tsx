import {

  MapPin,
} from "lucide-react";


const portfolioItems = [
  {
   
    type: "Office Space",
    title: "Maitama Corporate Suites",
    location: "Maitama, Abuja",
    note: "94% occupancy since onboarding",
    image: "/images/portfolio-1.jpg",
  },
  {
    
    type: "Retail",
    title: "Wuse Retail Complex",
    location: "Wuse 2, Abuja",
    note: "100% occupied with secured rent",
    image: "/images/portfolio-2.jpg",
  },
  {
    
    type: "Residential",
    title: "Jabi Lake View Apartments",
    location: "Jabi, Abuja",
    note: "All units occupied",
    image: "/images/portfolio-3.jpg",
  },
  {
   
    type: "Industrial",
    title: "Kubwa Logistics Hub",
    location: "Kubwa, Abuja",
    note: "Long-term tenant secured",
    image: "/images/portfolio-4.jpg",
  },
  {
    
    type: "Commercial",
    title: "Victoria Island Portfolio",
    location: "Lagos",
    note: "Onboarding in progress",
    image: "/images/portfolio-5.jpg",
  },
  {
   
    type: "Luxury Homes",
    title: "Asokoro Premium Residences",
    location: "Asokoro, Abuja",
    note: "High-value landlord portfolio",
    image: "/images/portfolio-6.jpg",
  },
];

export default function Portfolio() {
  return (<>
    <section className="portfolio-section">
      <div className="portfolio-container">
        <div className="portfolio-header">
          {/* <span>OUR WORK</span> */}
     <h2>
  Explore Our Managed <span>Properties</span>
</h2>

          <div className="portfolio-stats">
            <div>
              <h3>12+</h3>
              <p>Properties</p>
            </div>
            <div>
              <h3>2</h3>
              <p>Cities Active</p>
            </div>
            <div>
              <h3>94%</h3>
              <p>Avg Occupancy</p>
            </div>
            <div>
              <h3>100%</h3>
              <p>Satisfied Landlords</p>
            </div>
          </div>
        </div>

        <div className="portfolio-grid">
          {portfolioItems.map((item, index) => (
            <div className="portfolio-card" key={index}>
              <div className="portfolio-image">
                {/* Add your image here later */}
                <img src={item.image} alt={item.title} />
              </div>

              <div className="portfolio-content">
              
                <span className="portfolio-type">{item.type}</span>
                <h3>{item.title}</h3>

                <p className="portfolio-location">
                  <MapPin size={14} />
                  {item.location}
                </p>

                <p className="portfolio-note">{item.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    <section className="case-study-section">
  <div className="case-study-container">
<div className="case-header">
  <span>CASE HIGHLIGHTS</span>
  <h2>
    Property <span>Transformations</span>
  </h2>
  <p>
    See how our management strategies improve occupancy rates, elevate tenant quality, and strengthen landlord confidence.
  </p>
</div>

    <div className="case-card">
  <div className="case-side">
    <span className="case-label">At Takeover</span>
    <h3>45%</h3>
    <p>
      Underperforming occupancy driven by weak tenant quality, delayed rent cycles, and poor operational visibility.
    </p>
  </div>

  <div className="case-arrow">→</div>

  <div className="case-side after">
    <span className="case-label">6 Months Later</span>
    <h3>94%</h3>
    <p>
      Optimized occupancy with vetted tenants, reliable income flow, and clear performance reporting.
    </p>
  </div>
</div>
  </div>
</section>

<section className="portfolio-cta">
  <div className="cta-box">
    <span>ADD YOUR PROPERTY</span>
    <h2>Interested in Being in Our Portfolio?</h2>
    <p>
      We accept premium properties that meet our management standards.
      Schedule a consultation to see if your asset qualifies.
    </p>
    <div className="case-buttons">

  <a
    href="https://wa.me/message/I64ZEMBGDJK7A1"
    target="_blank"
    rel="noopener noreferrer"
    className="cta-button secondary"
  >
    Chat on WhatsApp
  </a>
</div>
  </div>
</section>

</>
  );
}