
import React, { useState } from "react";
import "../css/Booking.css";

const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbz_sTMIUIat4koZ6Wr1wgYolh6jSdSslrLU1yHa0a74VZmidTZP8MkG6XQfSGLP7eQs/exec";

const visitTypes = ["First visit", "Follow-up", "Virtual"];

const services = [
  "Primary Care",
  "Skin",
  "Health Checkups",
  "Laboratory Tests",
  "Diabetes Care",
  "Wound Care & Dressing"
];

const timeSlots = [
  "09:30 AM",
  "10:45 AM",
  "11:30 AM",
  "01:15 PM",
  "02:30 PM",
  "03:00 PM",
];

export default function Booking() {
  const [visitType, setVisitType] = useState("");
  const [service, setService] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [submitStatus, setSubmitStatus] = useState("");

  const [patient, setPatient] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  // Generate the next five days
  const nextFiveDays = Array.from({ length: 5 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() + index + 1);

    return {
      value: [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0"),
      ].join("-"),
      day: date.toLocaleDateString("en-US", {
        weekday: "short",
      }),
      number: date.getDate(),
      month: date.toLocaleDateString("en-US", {
        month: "short",
      }),
    };
  });

  // Visit type handler
  const handleVisitTypeChange = (type) => {
    setVisitType(type);
    setSubmitMessage("");
  };

  // Service handler
  const handleServiceChange = (event) => {
    setService(event.target.value);
    setSubmitMessage("");
  };

  // Date handler
  const handleDateChange = (date) => {
    setSelectedDate(date);
    setSelectedTime("");
    setSubmitMessage("");
  };

  // Time handler
  const handleTimeChange = (time) => {
    setSelectedTime(time);
    setSubmitMessage("");
  };

  // Patient details handler
  const handlePatientChange = (event) => {
    const { name, value } = event.target;

    setPatient((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSubmitMessage("");
  };

  // Form submit handler
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting) return;

    // Validate appointment selections
    if (!visitType || !service || !selectedDate || !selectedTime) {
      setSubmitStatus("error");
      setSubmitMessage("Please complete all appointment selections.");
      return;
    }

    const appointmentData = {
      name: patient.name.trim(),
      email: patient.email.trim(),
      phone: patient.phone.trim(),
      message: patient.message.trim(),
      visitType,
      service,
      selectedDate,
      selectedTime,
    };

    try {
      setIsSubmitting(true);
      setSubmitMessage("");
      setSubmitStatus("");

      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(appointmentData),
      });

      // no-cors does not allow reading the Apps Script response.
      setSubmitStatus("success");
      setSubmitMessage(
        "Your appointment request has been submitted. The clinic will contact you."
      );

      // Reset form
      setVisitType("");
      setService("");
      setSelectedDate("");
      setSelectedTime("");

      setPatient({
        name: "",
        email: "",
        phone: "",
        message: "",
      });

    } catch (error) {
      console.error("Appointment submission error:", error);

      setSubmitStatus("error");
      setSubmitMessage(
        "Unable to submit your appointment. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="booking-page">

      {/* Header */}
      <header className="booking-header">
        <a href="/" className="booking-logo">
          HAVEN <span>/ APPOINTMENTS</span>
        </a>

        <a href="tel:+919342179799" className="booking-help">
          Need help? <strong>Contact us</strong>
        </a>
      </header>

      {/* Introduction */}
      <section className="booking-intro">
        <span className="booking-eyebrow">
          A GOOD FIRST STEP
        </span>

        <h1>Let's find a time for you.</h1>

        <p>
          A few details help us match you with the right clinician.
          Usually takes less than two minutes.
        </p>
      </section>

      {/* Booking Form */}
      <section className="booking-content">

        <form className="booking-form" onSubmit={handleSubmit}>

          {/* 01 - Visit Type */}
          <div className="booking-section-heading">
            <span className="booking-step">01 / YOUR VISIT</span>
            <h2>What brings you in?</h2>
            <p>Choose the visit type that suits you.</p>
          </div>

          <div className="visit-options">
            {visitTypes.map((type) => (
              <button
                type="button"
                key={type}
                className={`visit-option ${
                  visitType === type ? "selected" : ""
                }`}
                onClick={() => handleVisitTypeChange(type)}
              >
                <span className="visit-option-title">
                  {type}
                </span>
              </button>
            ))}
          </div>

          {/* 02 - Service */}
          <div className="booking-section-heading service-heading">
            <span className="booking-step">02 / SERVICE</span>
            <h2>How can we help?</h2>
          </div>

          <div className="booking-field service-field">
            <label htmlFor="booking-service">
              CHOOSE A SERVICE
            </label>

            <select
              id="booking-service"
              value={service}
              onChange={handleServiceChange}
              required
            >
              <option value="">Select a service</option>

              {services.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* 03 - Date */}
          <div className="booking-section-heading date-heading">
            <span className="booking-step">03 / DATE & TIME</span>
            <h2>When works for you?</h2>
          </div>

          <div className="booking-dates">
            {nextFiveDays.map((date) => (
              <button
                type="button"
                key={date.value}
                className={`booking-date ${
                  selectedDate === date.value ? "selected" : ""
                }`}
                onClick={() => handleDateChange(date.value)}
              >
                <span className="booking-date-day">
                  {date.day}
                </span>

                <span className="booking-date-number">
                  {date.number}
                </span>

                <span className="booking-date-month">
                  {date.month}
                </span>
              </button>
            ))}
          </div>

          <span className="booking-available-label">
            AVAILABLE TIMES
          </span>

          <div className="booking-times">
            {timeSlots.map((time) => (
              <button
                type="button"
                key={time}
                disabled={!selectedDate}
                className={`booking-time ${
                  selectedTime === time ? "selected" : ""
                }`}
                onClick={() => handleTimeChange(time)}
              >
                {time}
              </button>
            ))}
          </div>

          {/* 04 - Patient Details */}
          <div className="booking-section-heading details-heading">
            <span className="booking-step">04 / YOUR DETAILS</span>
            <h2>A little about you.</h2>
          </div>

          <div className="booking-details-grid">
            <div className="booking-field">
              <label htmlFor="booking-name">FULL NAME</label>

              <input
                id="booking-name"
                type="text"
                name="name"
                placeholder="Your name"
                value={patient.name}
                onChange={handlePatientChange}
                required
              />
            </div>

            <div className="booking-field">
              <label htmlFor="booking-email">EMAIL ADDRESS</label>

              <input
                id="booking-email"
                type="email"
                name="email"
                placeholder="you@example.com"
                value={patient.email}
                onChange={handlePatientChange}
                required
              />
            </div>
          </div>

          <div className="booking-field">
            <label htmlFor="booking-phone">PHONE NUMBER</label>

            <input
              id="booking-phone"
              type="tel"
              name="phone"
              placeholder="+91 00000 00000"
              value={patient.phone}
              onChange={handlePatientChange}
              required
            />
          </div>

          <div className="booking-field">
            <label htmlFor="booking-message">
              ADDITIONAL NOTES (OPTIONAL)
            </label>

            <textarea
              id="booking-message"
              name="message"
              placeholder="Anything you'd like us to know?"
              value={patient.message}
              onChange={handlePatientChange}
              rows="3"
            />
          </div>

          {/* Submission Status */}
          {submitMessage && (
            <p
              className={`booking-submit-message ${submitStatus}`}
              role="status"
            >
              {submitMessage}
            </p>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="booking-submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting..." : "Request appointment"}
            {!isSubmitting && <span>→</span>}
          </button>

        </form>

      </section>
    </main>
  );
}
