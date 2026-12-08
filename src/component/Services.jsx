
import React from "react";
import "../css/Services.css";

const services = [
  {
    number: "01",
    icon: "✳",
    title: "Primary Care",
    description:
      "Your first step towards better health. We provide personalised medical attention for everyday health concerns.",
    features: ["General consultations", "Routine health checks"],
    link: "Explore primary care",
  },
  {
    number: "02",
    icon: "♡",
    title: "Women's Health",
    description:
      "Thoughtful, compassionate care designed to support women through every stage of life.",
    features: ["Women's wellness", "Preventive screenings"],
    link: "Explore women's health",
  },
  {
    number: "03",
    icon: "✧",
    title: "Mental Wellbeing",
    description:
      "A supportive space to discuss your mental health, find balance and build healthier habits.",
    features: ["Mental health support", "Wellbeing guidance"],
    link: "Explore mental wellbeing",
  },
  {
    number: "04",
    icon: "⌕",
    title: "Diagnostics",
    description:
      "Reliable diagnostic services to help you understand your health and make informed decisions.",
    features: ["Health screenings", "Diagnostic testing"],
    link: "Explore diagnostics",
  },
];

export default function Services() {
  return (
    <section className="clinic-services" id="services">
      <div className="clinic-services-container">

        <div className="clinic-services-heading">
          <div className="clinic-services-title">
            <span className="clinic-services-eyebrow">
              <span className="services-eyebrow-line"></span>
              CARE THAT CONNECTS THE DOTS
            </span>

            <h2>
              One place for your
              <br />
              whole-health <em>journey.</em>
            </h2>
          </div>

          <div className="clinic-services-intro">
            <p>
              Healthcare is more than treating symptoms.
              It's about understanding you, supporting your
              wellbeing and helping you feel your best.
            </p>

            <a href="#appointment-form" className="services-main-link">
              Find the care you need
              <span>↗</span>
            </a>
          </div>
        </div>

        <div className="clinic-services-grid">
          {services.map((service) => (
            <article className="clinic-service-card" key={service.number}>

              <div className="service-card-top">
                <span className="service-card-icon">
                  {service.icon}
                </span>

                <span className="service-card-number">
                  {service.number}
                </span>
              </div>

              <div className="service-card-content">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>

              <ul className="service-card-features">
                {service.features.map((feature) => (
                  <li key={feature}>
                    <span className="service-feature-dot"></span>
                    {feature}
                  </li>
                ))}
              </ul>

              <a href="#appointment-form" className="clinic-service-link">
                {service.link}
                <span className="service-link-arrow">↗</span>
              </a>

              <span className="service-card-decoration"></span>
            </article>
          ))}
        </div>

        <div className="services-bottom-note">
          <span className="services-note-icon">✳</span>
          <p>
            Not sure where to start?
            <strong> We're here to help you find the right care.</strong>
          </p>
          <a href="#appointment-form">Talk to us ↗ comming soon...</a>
        </div>

      </div>
    </section>
  );
}
