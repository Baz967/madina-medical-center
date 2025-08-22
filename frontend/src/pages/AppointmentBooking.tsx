import React, { useState } from "react";
import axios from "axios";
import { useTranslation } from "react-i18next";

export default function AppointmentBooking() {
  const { t } = useTranslation();
  const [doctorId, setDoctorId] = useState("");
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      await axios.post("/api/appointments/", {
        doctor_id: doctorId,
        start_time: `${date}T${startTime}`,
        end_time: `${date}T${endTime}`,
        notes,
      });
      setStatus("تم الحجز بنجاح");
    } catch {
      setStatus("حدث خطأ");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{t("appointment")}</h2>
      <label>{t("doctor")}</label>
      <input value={doctorId} onChange={e => setDoctorId(e.target.value)} required />
      <label>{t("date")}</label>
      <input type="date" value={date} onChange={e => setDate(e.target.value)} required />
      <label>{t("start_time")}</label>
      <input type="time" value={startTime} onChange={e => setStartTime(e.target.value)} required />
      <label>{t("end_time")}</label>
      <input type="time" value={endTime} onChange={e => setEndTime(e.target.value)} required />
      <label>{t("notes")}</label>
      <input value={notes} onChange={e => setNotes(e.target.value)} />
      <button type="submit">{t("book")}</button>
      <div>{status}</div>
    </form>
  );
}