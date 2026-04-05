import {
  Phone,
  Mail,
  MapPin,
  Clock3,
  Upload,
  Send,
} from "lucide-react";


export default function Contact() {
  return (
    <section className="contact-page">
      <div className="contact-wrapper">
        {/* LEFT CONTENT */}
        <div className="contact-left">
          <div className="sticky-contact-text">
            <span className="contact-label">GET IN TOUCH</span>
            <h1>
              We <span>Respond</span>
              <br />
              Within 24 Hours.
            </h1>
            <p>
              Reach us by WhatsApp, phone, or email using whichever channel is
              easiest for you.
            </p>
          </div>

          <div className="whatsapp-banner">
            <a
  href="https://wa.me/message/I64ZEMBGDJK7A1"
  target="_blank"
  rel="noopener noreferrer"
  className="whatsapp-contact"
>
  <div className="whatsapp-icon2">
    <img src="images/whatsapp_1051374.png" alt="WhatsApp" />
  </div>
  <div className="whatsapp-text">
    <h3>Chat With Us on WhatsApp</h3>
    <p>Fast replies during business hours</p>
  </div>
</a>
          </div>

          <div className="contact-grid">
            <div className="contact-card">
              <Phone size={18} />
              <h4>Phone</h4>
              <p>+234 xxx xxx xxxx</p>
              <p>Emergency: +234 xxx xxx xxxx</p>
            </div>

            <div className="contact-card">
              <Mail size={18} />
              <h4>Email</h4>
              <p>hello@asterix.properties</p>
              <p>info@asterix.properties</p>
            </div>

            <div className="contact-card">
              <MapPin size={18} />
              <h4>Office</h4>
              <p>Abuja, FCT, Nigeria</p>
            </div>

            <div className="contact-card">
              <Clock3 size={18} />
              <h4>Business Hours</h4>
              <p>Monday to Friday: 8am to 6pm</p>
              <p>Saturday: 9am to 2pm</p>
            </div>
          </div>

          <div className="map-card">
            <MapPin size={20} />
            <div>
              <h4>Astérix Realty HQ</h4>
              <p>Abuja, FCT, Nigeria</p>
            </div>
            <button>Get Directions</button>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="contact-form-box">
          <h2>Send Us a Message</h2>
          <p>Complete the form below and we will get back to you within 24 hours.</p>

          <form className="contact-form">
            <div className="form-row">
              <input type="text" placeholder="Your full name" />
              <input type="text" placeholder="+234 xxx xxx xxxx" />
            </div>

            <input type="email" placeholder="your@email.com" />

    <div className="form-group">
  <label htmlFor="subject">Subject</label>
  <select id="subject" name="subject" defaultValue="">
    <option value="" disabled>
      Select enquiry type
    </option>
    <option value="general">General Enquiry</option>
    <option value="property-management">Property Management</option>
    <option value="tenant-support">Tenant Support</option>
    <option value="landlord-services">Landlord Services</option>
  </select>
</div>

            <textarea rows={5} placeholder="How can we help you?" />

            <label className="upload-box">
              <Upload size={16} />
              <span>Attach a document (optional)</span>
              <input type="file" hidden />
            </label>

            <button type="submit" className="send-btn">
              Send Message
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}