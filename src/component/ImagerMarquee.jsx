
import React, { useEffect, useRef, useState } from "react";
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
  const containerRef = useRef(null);
  const trackRef = useRef(null);

  const positionRef = useRef(0);
  const loopWidthRef = useRef(0);
  const draggingRef = useRef(false);
  const startXRef = useRef(0);
  const startPositionRef = useRef(0);

  const [isDragging, setIsDragging] = useState(false);

  // Measure the width of one complete image group
  useEffect(() => {
    const track = trackRef.current;

    if (!track) return;

    const updateWidth = () => {
      const halfLength = clinicImages.length;
      const firstDuplicate = track.children[halfLength];

      if (firstDuplicate) {
        loopWidthRef.current = firstDuplicate.offsetLeft;
        positionRef.current %= loopWidthRef.current;
      }
    };

    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(track);

    return () => observer.disconnect();
  }, []);

  // Automatic infinite animation
  useEffect(() => {
    let animationFrame;
    let previousTime = 0;

    const speed = 35; // Seconds for one complete loop

    const animate = (time) => {
      if (!previousTime) previousTime = time;

      const delta = time - previousTime;
      previousTime = time;

      if (!draggingRef.current && loopWidthRef.current > 0) {
        const distance = loopWidthRef.current;
        const pixelsPerMs = distance / (speed * 1000);

        positionRef.current += pixelsPerMs * delta;
        positionRef.current %= distance;
      }

      if (trackRef.current) {
        trackRef.current.style.transform =
          `translate3d(-${positionRef.current}px, 0, 0)`;
      }

      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, []);

  // Start manual dragging
  const handlePointerDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;

    draggingRef.current = true;
    setIsDragging(true);

    startXRef.current = e.clientX;
    startPositionRef.current = positionRef.current;

    e.currentTarget.setPointerCapture(e.pointerId);
  };

  // Move images with pointer
  const handlePointerMove = (e) => {
    if (!draggingRef.current) return;

    const movement = e.clientX - startXRef.current;
    const distance = loopWidthRef.current;

    if (distance <= 0) return;

    let newPosition = startPositionRef.current - movement;

    newPosition = ((newPosition % distance) + distance) % distance;

    positionRef.current = newPosition;

    if (trackRef.current) {
      trackRef.current.style.transform =
        `translate3d(-${newPosition}px, 0, 0)`;
    }
  };

  // Resume automatic animation
  const handlePointerUp = (e) => {
    if (!draggingRef.current) return;

    draggingRef.current = false;
    setIsDragging(false);

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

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

      <div
        className={`clinic-marquee ${isDragging ? "is-dragging" : ""}`}
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <div className="clinic-marquee-track" ref={trackRef}>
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
                draggable="false"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
