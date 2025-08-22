import React, { useEffect, useState } from "react";
import axios from "axios";

export default function PatientList() {
  const [patients, setPatients] = useState<any[]>([]);
  useEffect(() => {
    axios.get("/api/users?role=patient", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    }).then(res => setPatients(res.data));
  }, []);
  return (
    <div>
      <h2>قائمة المرضى</h2>
      <table>
        <thead>
          <tr>
            <th>الاسم</th>
            <th>البريد الإلكتروني</th>
            <th>رقم الهاتف</th>
          </tr>
        </thead>
        <tbody>
          {patients.map(p => (
            <tr key={p.id}>
              <td>{p.name || p.email}</td>
              <td>{p.email}</td>
              <td>{p.phone}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}