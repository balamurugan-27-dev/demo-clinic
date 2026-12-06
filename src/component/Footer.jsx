
import React from "react";
import "../css/Footer.css";

export default function Footer() {
  return (
    <>
      {/* Green Appointment CTA */}
      <section className="footer-cta">
        <div className="footer-cta-container">
          <div className="footer-cta-content">
            <span className="footer-cta-eyebrow">
              YOUR NEXT CHAPTER STARTS HERE
            </span>

            <h2>Let's make time for your health.</h2>

            <p>
              Choose a time that works. We'll take it from there.
            </p>
          </div>

          <a href="#appointment-form" className="footer-cta-button">
            Book your visit <span>→</span>
          </a>
        </div>
      </section>

      {/* Bottom Footer */}
      <footer className="clinic-footer">
        <div className="clinic-footer-brand">
          HAVEN CLINIC © 2026
        </div>

        <nav className="clinic-footer-links">
          <a href="#patient-resources">Patient resources</a>
          <a href="#contact">Contact</a>
          <a href="#privacy">Privacy</a>
          <a href="#instagram">Instagram</a>
        </nav>
      </footer>
    </>
  );
}
