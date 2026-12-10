
import React, { useMemo, useState } from "react";
import "../css/ViewAppointments.css";

export default function ViewAppointments({
  appointments = [],
  loading = false,
  error = "",
  onRefresh
}) {

   console.log(appointments); 
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");


  const filters = [
    "All",
    "Pending",
    "Confirmed",
    "Completed",
    "Cancelled"
  ];

  // Search and filter appointments
  const filteredAppointments = useMemo(() => {
    return appointments.filter((item) => {
      const searchValue = search.toLowerCase();
      const matchesSearch = [
        item["Booking ID"],
        item["Patient Name"],
        item["Phone"],
        item["Service"]
      ].some((value) =>
        String(value ?? "").toLowerCase().includes(searchValue)
      );

      const matchesStatus =
        activeFilter === "All" ||
        String(item["Status"] ?? "").toLowerCase() ===
          activeFilter.toLowerCase();

      return matchesSearch && matchesStatus;
    });
  }, [appointments, search, activeFilter]);

  // Status styling
  const getStatusClass = (status) => {
    switch (String(status).toLowerCase()) {
      case "confirmed":
        return "appointment-status appointment-status--confirmed";

      case "pending":
        return "appointment-status appointment-status--pending";

      case "completed":
        return "appointment-status appointment-status--completed";

      case "cancelled":
        return "appointment-status appointment-status--cancelled";

      default:
        return "appointment-status";
    }
  };

  // Format date
  const formatDate = (date) => {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return String(date);
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      timeZone: "UTC"
    });
  };
const [updatingId, setUpdatingId] = useState(null);

const handleStatusChange = async (appointment, newStatus) => {
  const bookingId = appointment["Booking ID"];

  try {
    setUpdatingId(bookingId);

    const response = await fetch(
      "https://script.google.com/macros/s/AKfycbz_sTMIUIat4koZ6Wr1wgYolh6jSdSslrLU1yHa0a74VZmidTZP8MkG6XQfSGLP7eQs/exec",
      {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify({
          action: "updateStatus",
          bookingId: bookingId,
          status: newStatus
        })
      }
    );

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.message || "Unable to update status");
    }

    await onRefresh();

  } catch (error) {
    console.error("Status update error:", error);
    alert(error.message || "Something went wrong");

    if (onRefresh) {
      await onRefresh();
    }

  } finally {
    setUpdatingId(null);
  }
};
  return (
    <section className="appointments-page">

      {/* Page heading */}
      <div className="appointments-header">
        <div>
          <span className="section-eyebrow">
            Patient Management
          </span>

          <h2>Appointments</h2>

          <p>
            View and manage all patient appointments.
          </p>
        </div>

        <button
          className="btn btn-primary appointments-refresh"
          onClick={onRefresh}
          disabled={loading || !onRefresh}
        >
          <i className="bi bi-arrow-clockwise"></i>
          Refresh
        </button>
      </div>

      {/* Summary cards */}
      <div className="appointment-summary">

        <div className="card appointment-summary-card">
          <div className="appointment-summary-icon">
            <i className="bi bi-calendar2-check"></i>
          </div>

          <div  className="appointment-summary-icon-text">
            <span>Total Appointments</span>
            <h3>{appointments.length}</h3>
          </div>
        </div>

        <div className="card appointment-summary-card">
          <div className="appointment-summary-icon appointment-icon--pending">
            <i className="bi bi-clock-history"></i>
          </div>

          <div className="appointment-summary-icon-text">
            <span>Pending</span>
            <h3>
              {appointments.filter(
                item => item["Status"]?.toLowerCase() === "pending"
              ).length}
            </h3>
          </div>
        </div>

        <div className="card appointment-summary-card">
          <div className="appointment-summary-icon appointment-icon--confirmed">
            <i className="bi bi-check-circle"></i>
          </div>

          <div className="appointment-summary-icon-text">
            <span>Confirmed</span>
            <h3>
              {appointments.filter(
                item => item["Status"]?.toLowerCase() === "confirmed"
              ).length}
            </h3>
          </div>
        </div>

      </div>

      {/* Appointment list */}
      <div className="card appointments-content">

        <div className="appointments-toolbar">

          <div className="appointments-toolbar-heading">
            <h3>All Appointments</h3>
            <span>{filteredAppointments.length} records</span>
          </div>

          <div className="appointments-search">
            <i className="bi bi-search"></i>

            <input
              type="search"
              placeholder="Search patient, phone or ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search appointments"
            />
          </div>

        </div>

        {/* Status filters */}
        <div className="appointments-filters">
          {filters.map((filter) => (
            <button
              key={filter}
              className={`appointment-filter ${
                activeFilter === filter ? "active" : ""
              }`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Loading */}
        {loading ? (
          <div className="appointments-message">
            <i className="bi bi-arrow-repeat"></i>
            <p>Loading appointments...</p>
          </div>
        ) : error ? (
          <div className="appointments-message appointments-error">
            <i className="bi bi-exclamation-circle"></i>
            <p>{error}</p>
          </div>
        ) : filteredAppointments.length === 0 ? (
          <div className="appointments-message">
            <i className="bi bi-calendar-x"></i>
            <h3>No appointments found</h3>
            <p>
              Try changing your search or filter.
            </p>
          </div>
        ) : (

          <div className="table-wrap appointments-table-wrap">
            <table className="table appointments-table">

              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Patient</th>
                  <th>Service</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Status</th>
                  <th>Change status</th>
                </tr>
              </thead>

              <tbody>
                {filteredAppointments.map((item, index) => (
                  <tr key={item["Booking ID"] || index}>

                    <td>
                      <span className="appointment-id">
                        {item["Booking ID"]} 
                      </span>
                    </td>

                    <td>
                      <div className="appointment-patient">
                        <strong>
                          {item["Patient Name"]}
                        </strong>

                        <span>{item["Phone"]}</span>
                      </div>
                    </td>

                    <td>{item["Service"] || "—"}</td>

                    <td>
                      {formatDate(item["Appointment Date"])}
                    </td>

                    <td>
                      {item["Appointment Time"] || "—"}
                    </td>

                    <td>
                      <span className={getStatusClass(item["Status"])}>
                        {item["Status"] || "Unknown"}
                      </span>
                    </td>
                    <td className=" change-status">
                      <select
                          value={item["Status"]}
                          disabled={updatingId === item["Booking ID"]}
                          onChange={(e) =>
                            handleStatusChange(item, e.target.value)
                          }
                        >
                          <option value="Pending">Pending</option>
                          <option value="Confirmed">Confirmed</option>
                          <option value="Completed">Completed</option>
                          <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>

        )}

      </div>

    </section>
  );
}
