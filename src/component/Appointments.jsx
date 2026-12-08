
import React, { useCallback, useEffect, useState } from "react";

import ViewAppointments from "./ViewAppointments";
import { getAppointments } from "./appointmentApi";

export default function Appointments() {

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch appointments
  const fetchAppointments = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAppointments();

      setAppointments(data);
        console.log(data);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial API call
  useEffect(() => {
    fetchAppointments();
  }, [fetchAppointments]);

  return (
    <ViewAppointments
      appointments={appointments}
      loading={loading}
      error={error}
      onRefresh={fetchAppointments}
    />
  );
}
