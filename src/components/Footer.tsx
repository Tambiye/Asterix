import React from "react";
import { Twitter, Linkedin, Facebook, Camera } from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Brand */}
        <div className="footer-brand">
          <div className="footer-brand-top">
            <img
              src="/images/FOOTER_LOGO-removebg-preview.png"
              alt="Asterix Primary Logo"
              className="footer-logo"
            />
           
          </div>
 <h2 className="footer-brand-name">Astérix Realty</h2>
          <p className="tagline">
            "Professional Management.<br />
            Maximised Returns.<br />
            Peace of Mind."
          </p>

          <div className="socials">
            <a href="#" aria-label="Twitter"><Twitter size={18} /></a>
            <a href="#" aria-label="LinkedIn"><Linkedin size={18} /></a>
            <a href="#" aria-label="Instagram"><Camera size={18} /></a>
            <a href="#" aria-label="Facebook"><Facebook size={18} /></a>
          </div>
        </div>

        {/* Services */}
        <div className="footer-col">
          <h3>Services</h3>
          <ul>
            <li><a href="#">Property Management</a></li>
            <li><a href="#">Property Listings</a></li>
            <li><a href="#">VeriCheck™</a></li>
            <li><a href="#" className="coming-seen">Investment <span>Coming Soon</span></a></li>
          </ul>
        </div>

        {/* Company */}
        <div className="footer-col">
          <h3>Company</h3>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Portfolio</a></li>
            <li><a href="#">Find a Team</a></li>
            <li><a href="#">Articles</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-col">
          <h3>Contact</h3>
          <ul>
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">WhatsApp</a></li>
            <li>
              <a href="mailto:hello@asterix.properties">
                hello@asterix.properties
              </a>
            </li>
            <li className="location">Abuja, Nigeria</li>
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p>
          © 2026 Astérix Realty & Property Management Ltd. &nbsp;•&nbsp; asterix.properties &nbsp;•&nbsp; CAC Reg. No. RC000000
        </p>
        <div className="footer-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;