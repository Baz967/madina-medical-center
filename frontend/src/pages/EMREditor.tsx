import React, { useEffect, useState } from "react";
import axios from "axios";

export default function EMREditor({ emrId }: { emrId: number }) {
  const [emr, setEMR] = useState<any>(null);
  const [editData, setEditData] = useState<any>({});
  const [status, setStatus] = useState("");
  useEffect(() => {
    axios.get(`/api/emr/${emrId}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    }).then(res => {
      setEMR(res.data);
      setEditData(res.data.data);
    });
  }, [emrId]);
  
  const handleChange = (e: any) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };
  const handleSave = () => {
    axios.put(`/api/emr/${emrId}`, { data: editData }, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    }).then(() => setStatus("تم الحفظ")).catch(() => setStatus("خطأ"));
  };
  const handleSignoff = () => {
    axios.post(`/api/emr/${emrId}/signoff`, {}, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    }).then(() => setStatus("تم التوقيع")).catch(() => setStatus("خطأ"));
  };
  if (!emr) return <div>...تحميل</div>;
  return (
    <div>
      <h2>تحرير السجل الطبي</h2>
      <div>المريض: {emr.patient_id}</div>
      <div>الطبيب: {emr.doctor_id}</div>
      <div>الإصدار: {emr.version}</div>
      <div>تاريخ الإنشاء: {emr.created_at}</div>
      <div>
        <label>التشخيص</label>
        <input name="diagnosis" value={editData.diagnosis || ""} onChange={handleChange} />
      </div>
      <div>
        <label>ملاحظات</label>
        <textarea name="notes" value={editData.notes || ""} onChange={handleChange} />
      </div>
      <button onClick={handleSave}>حفظ</button>
      <button onClick={handleSignoff}>توقيع الطبيب</button>
      <div>{status}</div>
      <div>
        <h3>تاريخ التعديلات</h3>
        <pre>{JSON.stringify(emr.edit_history, null, 2)}</pre>
      </div>
    </div>
  );
}