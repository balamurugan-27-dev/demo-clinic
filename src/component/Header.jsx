import React, { useState } from "react";
import { Link } from "react-router";
import "../css/Header.css";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Our approach", path: "/about" },
    { name: "Care & services", path: "/services" },
    { name: "Our clinicians", path: "/doctors" },
    { name: "Patient stories", path: "/testimonials" },
  ];

  return (
    <>
      <div className="clinic-announcement">
        A calmer kind of healthcare · Now welcoming new patients
      </div>

      <header className="clinic-header">
        <div className="clinic-header-container">

          <Link to="/" className="clinic-brand">
            <span className="clinic-brand-name">N U N V A N </span>
            <span className="clinic-brand-subtitle">
              CLINIC / WELLNESS
            </span>
          </Link>

          <button
            className="clinic-menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            <i className={`bi ${menuOpen ? "bi-x-lg" : "bi-list"}`}></i>
          </button>

          <nav className={`clinic-navigation ${menuOpen ? "open" : ""}`}>
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <Link
            to="/appointment"
            className="clinic-appointment-btn"
            onClick={() => setMenuOpen(false)}
          >
            Book an appointment
          </Link>

        </div>
      </header>
    </>
  );
}