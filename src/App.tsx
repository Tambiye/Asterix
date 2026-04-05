import { Routes, Route } from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbar";
import Home from "./components/pages/Home";
import Services from "./components/pages/Services";
import Listings from "./components/pages/Listings";
import Join from "./components/pages/Join";
import About from "./components/pages/About";
import Portfolio from "./components/pages/Portfolio";
import Contact from "./components/pages/Contact";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <>
      <Navbar />
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/listings" element={<Listings />} />
        <Route path="/join" element={<Join />} />
        <Route path="/about" element={<About />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
<div className="whatsapp-icon idle">
    <a href="https://wa.me/message/I64ZEMBGDJK7A1" target="_blank" rel="noopener noreferrer">
        <img src="images/whatsapp_1051374.png" alt="WhatsApp" />
    </a>
</div>
      <Footer />
    </>
  );
}

export default App;