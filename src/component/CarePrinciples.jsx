
import React from "react";
import "../css/CarePrinciples.css";

const principles = [
  {
    number: "01",
    label: "LISTEN",
    title: "Time to be heard.",
    description:
      "Your health story matters. We take time to understand your concerns, your needs and what matters most to you.",
  },
  {
    number: "02",
    label: "PARTNER",
    title: "Care, together.",
    description:
      "Healthcare should be a conversation. We work with you to create a care plan that fits your life.",
  },
  {
    number: "03",
    label: "CONTINUE",
    title: "Here for the long run.",
    description:
      "Good health is an ongoing journey. We're here to support you through every stage of life.",
  },
];

export default function CarePrinciples() {
  return (
    <section className="care-principles">
      <div className="care-principles-container">

        <div className="care-principles-grid">

          {principles.map((principle) => (
            <article
              className="care-principle-card"
              key={principle.number}
            >
              <div className="care-principle-top">
                <span className="care-principle-number">
                  {principle.number}
                </span>

                <span className="care-principle-line"></span>
              </div>

              <span className="care-principle-label">
                {principle.label}
              </span>

              <h3>{principle.title}</h3>

              <p>{principle.description}</p>
            </article>
          ))}

        </div>

      </div>
    </section>
  );
}
