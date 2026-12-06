
import React from "react";
import "../css/ImageMarquee.css";

const clinicImages = [
  {
    src: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=700",
    alt: "Modern clinic interior",
  },
  {
    src: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=700",
    alt: "Doctor providing patient care",
  },
  {
    src: "https://images.unsplash.com/photo-1551076805-e1869033e561?w=700",
    alt: "Medical consultation",
  },
  {
    src: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=700",
    alt: "Modern healthcare facility",
  },
  {
    src: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=700",
    alt: "Healthcare professionals",
  },
];

export default function ImageMarquee() {
  return (
    <section className="clinic-gallery">
      <div className="clinic-gallery-header">
        <span className="section-eyebrow">OUR CLINIC</span>

        <h2>Care That Feels Different</h2>

        <p>
          A welcoming space designed around your health,
          comfort and well-being.
        </p>
      </div>

      <div className="clinic-marquee">
        <div className="clinic-marquee-track">

          {[...clinicImages, ...clinicImages].map((image, index) => (
            <div
              className="clinic-marquee-item"
              key={index}
              aria-hidden={index >= clinicImages.length}
            >
              <img
                src={image.src}
                alt={index >= clinicImages.length ? "" : image.alt}
                loading="lazy"
              />
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
