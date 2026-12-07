"use client";
import { useEffect, useState } from "react";

// ใช้สีเขียวกับรายงานที่ "ผ่านได้/ไม่มีด่าน" ตัดกับรายงานมีด่าน (ส้ม)
const isPass = (t) => /ผ่านได้|ไม่มี|เลิก(แล้ว)?|หายไปแล้ว/.test(t || "");

export default function Home() {
  const [data, setData] = useState(null);
  const [err, setErr] = useState(false);
  const [at, setAt] = useState(null);

  const load = async () => {
    try {
      const res = await fetch("/api/dan");
      if (!res.ok) throw new Error("bad status");
      setData(await res.json());
      setErr(false);
      setAt(new Date().toLocaleTimeString("th-TH"));
    } catch {
      setErr(true);
    }
  };

  useEffect(() => {
    load();
    const t = setInterval(load, 60000); // refresh ทุก 1 นาที (ข้อมูลจริง cache ที่ API 5 นาที)
    return () => clearInterval(t);
  }, []);

  return (
    <main>
      <h1 style={{ fontSize: 22 }}>🚧 มีด่านบอกด้วย — นครราชสีมา</h1>
      <p style={{ color: "#888", fontSize: 13 }}>
        ข้อมูลจากรายงานของผู้ใช้ (ชุดเดียวกับแอป มีด่านบอกด้วย/ด่านตรวจ) อัปเดตทุก 1 นาที
        {at && ` • โหลดล่าสุด ${at}`}
      </p>
      {err && <p style={{ color: "#f66" }}>ดึงข้อมูลไม่สำเร็จ ลองรอสักครู่แล้วรีเฟรช</p>}
      {!data && !err && <p>กำลังโหลด…</p>}
      {data?.map((p) => (
        <div
          key={p.point_id}
          style={{
            padding: "10px 12px",
            margin: "8px 0",
            borderRadius: 8,
            background: "#181b22",
            borderLeft: `4px solid ${isPass(p.point_title) ? "#3fb96b" : "#e08a3c"}`,
          }}
        >
          <div style={{ fontSize: 14, fontWeight: 700, color: isPass(p.point_title) ? "#3fb96b" : "#e08a3c" }}>
            {p.point_title}
          </div>
          <div style={{ marginTop: 4, fontSize: 14 }}>{p.point_location}</div>
          <div style={{ marginTop: 4, fontSize: 12, color: "#777" }}>{p.point_date}</div>
        </div>
      ))}
    </main>
  );
}
