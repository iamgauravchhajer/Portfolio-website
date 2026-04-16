import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const logo = 'https://yt3.googleusercontent.com/GA-yGIQn8hQGBcxajY4LIIgjo_P9uwRMoNgFEqSRdGxSCx6MNyED2IZblOp3OmpbgzTHyb-Ypg=s160-c-k-c0x00ffffff-no-rj';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [mobileMenuOpen]);

  return (
    <div className="navbar-wrapper">
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="logo">
          <div className="logo-icon">
            <img src={logo} alt="Logo" width="32" height="32" />
          </div>
          <span className="logo-text">
            Anmol Anuragi<span className="logo-suffix"></span>
          </span>
        </div>

        <ul className="nav-links">
          <li>
            <a href={isHome ? "#home" : "/#home"}>Home</a>
          </li>
          <li>
            <a href={isHome ? "#work" : "/#work"}>Work</a>
          </li>
          <li>
            <a href={isHome ? "#process" : "/#process"}>Process</a>
          </li>
          <li>
            <a href={isHome ? "#testimonials" : "/#testimonials"}>Testimonials</a>
          </li>
          <li>
            <Link to="/releases">Releases</Link>
          </li>
        </ul>

        <a href={isHome ? "#contact" : "/#contact"} className="contact-btn desktop-only">Contact us</a>

        <button
          className="mobile-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <div className={`hamburger ${mobileMenuOpen ? "open" : ""}`}>
            <span></span>
            <span></span>
          </div>
        </button>
      </nav>

      <div className={`mobile-menu ${mobileMenuOpen ? "open" : ""}`}>
        <ul className="mobile-links">
          <li>
            <a href={isHome ? "#home" : "/#home"} onClick={() => setMobileMenuOpen(false)}>
              Home
            </a>
          </li>
          <li>
            <a href={isHome ? "#work" : "/#work"} onClick={() => setMobileMenuOpen(false)}>
              Work
            </a>
          </li>
          <li>
            <a href={isHome ? "#process" : "/#process"} onClick={() => setMobileMenuOpen(false)}>
              Process
            </a>
          </li>
          <li>
            <a href={isHome ? "#testimonials" : "/#testimonials"} onClick={() => setMobileMenuOpen(false)}>
              Testimonials
            </a>
          </li>
          <li>
            <Link to="/releases" onClick={() => setMobileMenuOpen(false)}>
              Releases
            </Link>
          </li>
        </ul>
        <a href={isHome ? "#contact" : "/#contact"} className="contact-btn mobile-btn" onClick={() => setMobileMenuOpen(false)}>Contact us</a>
      </div>

      <style>{`

.navbar-wrapper {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000;
  padding-top: 20px;
  display: flex;
  justify-content: center;
}

.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 90%;
  max-width: 1100px;
  padding: 14px 28px;
  background: rgba(20, 20, 20, 0.6);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 9999px;
  transition: all 0.3s ease;
}

.navbar.scrolled {
  background: rgba(10, 10, 10, 0.85);
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.2);
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
  font-size: 1.1rem;
}

.logo-icon {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  overflow: hidden;
}

.logo-icon img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.nav-links {
  display: flex;
  gap: 32px;
}

.nav-links a {
  font-size: 0.95rem;
  color: #ccc;
  text-decoration: none;
  transition: color 0.2s;
}

.nav-links a:hover {
  color: #ffb944;
}

.contact-btn {
  background: #ffb944;
  color: #000;
  padding: 10px 24px;
  border-radius: 9999px;
  font-weight: 500;
  text-decoration: none;
  display: inline-block;
  transition: transform 0.2s;
}

.contact-btn:hover {
  transform: scale(1.05);
}


.mobile-toggle {
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  z-index: 1002;
  position: relative;
}

.hamburger {
  width: 22px;
  height: 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}


.hamburger.open span:nth-child(1) {
  transform: rotate(45deg) translate(5px, 6px);
}

.hamburger.open span:nth-child(2) {
  opacity: 0;
}

.hamburger span {
  height: 2px;
  background: #fff;
  border-radius: 2px;
  transition: 0.3s;
  transform-origin: center;
}

.hamburger.open span:nth-child(1) {
  transform: translateY(8px) rotate(45deg);
}

.hamburger.open span:nth-child(2) {
  transform: translateY(-8px) rotate(-45deg);
}


.mobile-menu {
  position: fixed;
  inset: 0;
  background: #0e0e0e;
  padding-top: 120px;
  transform: translateY(-100%);
  transition: transform 0.35s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 32px;
  z-index: 999;
}

.mobile-menu.open {
  transform: translateY(0);
}

.mobile-links {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 28px;
  font-size: 1.4rem;
}

.mobile-links a {
  color: #fff;
  text-decoration: none;
}


@media (max-width: 767px) {
  .nav-links,
  .contact-btn.desktop-only {
    display: none;
  }

  .contact-btn.mobile-btn {
    display: inline-block;
  }

  .mobile-toggle {
    display: flex;
  }

  .navbar {
    padding: 10px 18px;
    width: 92%;
    border-color: #ffb944;
  }

  .logo {
    font-size: 1rem;
  }
}


@media (min-width: 768px) and (max-width: 1023px) {
  .navbar {
    max-width: 85%;
    padding: 12px 24px;
    border-color: #ffb944;
  }

  .nav-links {
    gap: 16px;
  }

  .contact-btn {
    padding: 8px 20px;
    font-size: 0.9rem;
  }
}


@media (min-width: 1024px) {
  .navbar {
    max-width: 60%;
    border-color: #ffb944;
  }

  .nav-links {
    gap: 24px;
  }

  .nav-links a {
    font-size: 0.9rem;
  }
}

      `}</style>
    </div>
  );
};

export default Navbar;
