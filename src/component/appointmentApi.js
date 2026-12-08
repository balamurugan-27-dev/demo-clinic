
const API_URL = "https://script.google.com/macros/s/AKfycbz_sTMIUIat4koZ6Wr1wgYolh6jSdSslrLU1yHa0a74VZmidTZP8MkG6XQfSGLP7eQs/exec";

export async function getAppointments() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Failed to fetch appointments");
    }

    const data = await response.json();

    if (!data.success) {
      throw new Error(
        data.message || "Unable to retrieve appointments"
      );
    }

    return data.appointments;

  } catch (error) {
    console.error("Appointment API Error:", error);
    throw error;
  }
}
