import { useState, useEffect, useCallback, type CSSProperties } from "react";
import { useLocation, Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

type CSSVars = CSSProperties & { [key: `--${string}`]: string | number };

function Navbar() {
  const location = useLocation();
  const isHome = location.pathname === "/";

  const [isOpen, setIsOpen] = useState(false);
  const [showBg, setShowBg] = useState(false);
  const [shrinkLogo, setShrinkLogo] = useState(false);

  const toggleMenu = useCallback(() => setIsOpen((prev) => !prev), []);
  const closeMenu = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    const handleScroll = () => {
      if (isHome) {
        const heroHeight = window.innerHeight;
        setShowBg(window.scrollY > heroHeight);
      } else {
        setShowBg(true);
      }
      setShrinkLogo(window.scrollY > 100);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  useEffect(() => {
    setIsOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    setShowBg(!isHome);
    setShrinkLogo(!isHome);
  }, [isHome]);

  const linkStyle = (i: number): CSSVars => ({ "--i": i });

  return (
    <nav className={`navbar ${showBg ? "navbar-bg" : ""}`}>
      <Link
        to="/"
        className={`logo ${shrinkLogo ? "shrink" : ""}`}
        onClick={closeMenu}
      >
        <img
          src="/images/ASTERIX%20PRIMARY%20LOGO.png"
          alt="Asterix Primary Logo"
          className="logo-img"
        />
      </Link>

      <ul className="nav-links">
        <li><Link to="/" onClick={closeMenu}>Home</Link></li>
        <li><Link to="/services" onClick={closeMenu}>Services</Link></li>
        <li><Link to="/listings" onClick={closeMenu}>Listings</Link></li>
        <li><Link to="/join" onClick={closeMenu}>Find a Team</Link></li>
        <li><Link to="/about" onClick={closeMenu}>About</Link></li>
        <li><Link to="/portfolio" onClick={closeMenu}>Portfolio</Link></li>
        <li><Link to="/contact" onClick={closeMenu}>Contact</Link></li>
      </ul>

      <div className="nav-actions">
        <Link to="/contact" className="nav-cta" onClick={closeMenu}>
          Get Started
        </Link>

        <button
          className="hamburger"
          onClick={toggleMenu}
          aria-label="Toggle menu"
          type="button"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <div
        className={`mobile-overlay ${isOpen ? "active" : ""}`}
        onClick={closeMenu}
        role="button"
        aria-label="Close menu overlay"
        tabIndex={-1}
      />

      <div className={`mobile-menu ${isOpen ? "active" : ""}`}>
        <Link to="/" onClick={closeMenu} style={linkStyle(0)}>Home</Link>
        <Link to="/services" onClick={closeMenu} style={linkStyle(1)}>Services</Link>
        <Link to="/listings" onClick={closeMenu} style={linkStyle(2)}>Listings</Link>
        <Link to="/join" onClick={closeMenu} style={linkStyle(3)}>Find a Team</Link>
        <Link to="/about" onClick={closeMenu} style={linkStyle(4)}>About</Link>
        <Link to="/portfolio" onClick={closeMenu} style={linkStyle(5)}>Portfolio</Link>
        <Link to="/contact" onClick={closeMenu} style={linkStyle(6)}>Contact</Link>
        <Link 
        to="/contact" 
        onClick={closeMenu} 
        className="mobile-menu-button"
    >
        Get Started
    </Link>
      </div>
    </nav>
  );
}

export default Navbar;