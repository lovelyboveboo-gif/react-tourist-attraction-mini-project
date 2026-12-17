import { useState } from "react";
import "./App.css";
import SearchBar from "./components/SearchBar";
import TripList from "./components/TripList";
import { useTrips } from "./hooks/useTrips";

/*
  App — หน้าหลัก ประกอบ component ต่าง ๆ เข้าด้วยกัน

  ภาพรวมการไหลของข้อมูล (อ่านตามลำดับ ①→④):
  ① ผู้ใช้พิมพ์ใน SearchBar        → onKeywordChange → setKeyword อัปเดต state "keyword"
                                      (src/components/SearchBar.jsx)
  ② keyword ถูกส่งให้ useTrips     → ขอข้อมูลจาก Server ตามคำค้นหา
                                      (src/hooks/useTrips.js)
  ③ Server ตอบกลับ                 → useTrips คืนค่า trips กลับมา
  ④ trips ส่งให้ TripList          → วนแสดง TripCard ทีละรายการ
                                      (src/components/TripList.jsx → TripCard.jsx)

  ตอนเปิดเว็บครั้งแรก keyword = "" → useTrips ได้ข้อมูลทั้งหมด (Requirement 1)
*/
function App() {
  // ① state คำค้นหา — เก็บที่ App ที่เดียว แล้วส่งต่อให้ SearchBar (แสดงผล) และ useTrips (ขอข้อมูล)
  const [keyword, setKeyword] = useState("");
  // ②③ ขอข้อมูลจาก Server ทุกครั้งที่ keyword เปลี่ยน
  const trips = useTrips(keyword);

  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="mb-8 text-center text-5xl font-bold text-sky-500">
        เที่ยวไหนดี
      </h1>

      <SearchBar keyword={keyword} onKeywordChange={setKeyword} />

      {/* ④ */}
      <TripList trips={trips} />
    </main>
  );
}

export default App;
