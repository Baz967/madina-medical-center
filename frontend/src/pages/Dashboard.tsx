import React, { useEffect, useState } from "react";
import axios from "axios";
import { useTranslation } from "react-i18next";

export default function Dashboard() {
  const { t } = useTranslation();
  const [data, setData] = useState<any>({});
  useEffect(() => {
    axios.get("/api/dashboard", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    }).then(res => setData(res.data));
  }, []);
  return (
    <div>
      <h2>{t("dashboard")}</h2>
      <div>{t("appointments")}: {data.appointments}</div>
      <div>{t("emr_records")}: {data.emr_records}</div>
      <div>{t("patients")}: {data.patients}</div>
      <div>{t("doctors")}: {data.doctors}</div>
      {/* Add charts/graphs as needed */}
    </div>
  );
}