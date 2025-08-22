import React, { useEffect, useState } from "react";
import axios from "axios";

export default function DoctorList() {
  const [doctors, setDoctors] = useState<any[]>([]);
  useEffect(() => {
    axios.get("/api/users?role=doctor", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    }).then(res => setDoctors(res.data));
  }, []);
  return (
    <div>
      <h2>قائمة الأطباء</h2>
      <table>
        <thead>
          <tr>
            <th>الاسم</th>
            <th>البريد الإلكتروني</th>
            <th>رقم الهاتف</th>
          </tr>
        </thead>
        <tbody>
          {doctors.map(d => (
            <tr key={d.id}>
              <td>{d.name || d.email}</td>
              <td>{d.email}</td>
              <td>{d.phone}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}