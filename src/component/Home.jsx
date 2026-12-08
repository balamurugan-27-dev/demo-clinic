import React from "react";
import "../css/Home.css";
import { Link } from "react-router";

export default function Home() {
  return (
    <section className="clinic-hero" id="home">
      <div className="container clinic-hero-container">

        {/* Left column */}
        <div className="clinic-hero-content">

          <span className="section-eyebrow">
            YOUR HEALTH, OUR PRIORITY
          </span>

          <h1 className="clinic-hero-title">
            Thoughtful care.
            <br />
            <span>Better health.</span>
            <br />
            Brighter living.
          </h1>

          <p className="clinic-hero-description">
            Your health deserves more than an appointment.
            Experience compassionate, personalised healthcare
            designed around you and your family.
          </p>

          <div className="clinic-hero-actions">
            <Link  to="/viewappointments" className="btn btn-primary">
              Book an Appointment
              <span aria-hidden="true">↗</span>
            </Link>

            <a href="/#services" className="btn btn-secondary">
              Explore Our Services
            </a>
          </div>

          <div className="clinic-hero-note">
            <span className="clinic-hero-note-dot"></span>
            <span>Here for you and your family, every step of the way.</span>
          </div>

        </div>

        {/* Right column */}
        <div className="clinic-hero-visual">

          <div className="clinic-hero-image-wrap">
            <img
              src="/clinic-doctors.png "
              alt="Doctor providing compassionate patient care"
              className="clinic-hero-image"
            />
          </div>

          {/* Floating testimonial card */}
          <div className="clinic-hero-quote">
            <div className="clinic-hero-quote-stars" aria-label="5 out of 5 stars">
              ★★★★★
            </div>

            <p>
              "The care and attention I received made
              all the difference."
            </p>

            <span>— A happy patient</span>
          </div>

        </div>

      </div>
    </section>
  );
}