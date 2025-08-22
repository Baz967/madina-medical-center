import React, { useEffect, useState } from "react";
import axios from "axios";
import { useTranslation } from "react-i18next";

export default function EMRRecords({ patientId }: { patientId: number }) {
  const { t } = useTranslation();
  const [records, setRecords] = useState<any[]>([]);
  useEffect(() => {
    axios.get(`/api/emr/${patientId}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    }).then(res => setRecords(res.data));
  }, [patientId]);
  return (
    <div>
      <h2>{t("emr_records")}</h2>
      {records.map(emr => (
        <div key={emr.id} style={{ border: "1px solid #ccc", margin: "1em", padding: "1em" }}>
          <div>{t("doctor")}: {emr.doctor_id}</div>
          <div>{t("created_at")}: {emr.created_at}</div>
          <div>{t("data")}: {JSON.stringify(emr.data)}</div>
          <div>{t("version")}: {emr.version}</div>
          <div>{t("signed_off")}: {emr.signed_off ? "✔️" : "❌"}</div>
        </div>
      ))}
    </div>
  );
}