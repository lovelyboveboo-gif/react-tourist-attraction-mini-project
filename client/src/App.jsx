import { useState } from "react";
import SearchBar from "./components/search/SearchBar";
import TripList from "./components/trip/TripList";
import { useTrips } from "./hooks/useTrips";

/*
  App.jsx — หน้าหลัก ประกอบส่วนต่าง ๆ เข้าด้วยกัน

  ── โครงสร้างโฟลเดอร์ (High Cohesion: จัดไฟล์ตามหน้าที่) ─────────────────────
  src/
  ├─ App.jsx                 หน้าหลัก ถือ state keyword และประกอบ component
  ├─ config/api.js           ค่าตั้งค่า Server (URL)
  ├─ services/tripService.js คุยกับ Server (fetch ข้อมูล)
  ├─ hooks/useTrips.js       ดูแล state ของรายการ trips
  ├─ utils/truncateText.js   ฟังก์ชันช่วยทั่วไป (ไม่ผูกกับ UI)
  └─ components/
     ├─ common/              ใช้ซ้ำได้ทั้งเว็บ ไม่ผูกกับเรื่องใด (ExternalLink, RoundedImage)
     ├─ search/              เรื่องการค้นหา (SearchBar)
     └─ trip/                เรื่องสถานที่ท่องเที่ยว (TripList, TripCard, TripTags, TripPhotos)

  ── การไหลของข้อมูล (อ่านตามลำดับ ①→④) ───────────────────────────────────
  ① ผู้ใช้พิมพ์ใน SearchBar  → onKeywordChange → setKeyword        (components/search/SearchBar.jsx)
  ② keyword ส่งให้ useTrips  → fetchTrips(keyword)                (hooks/useTrips.js → services/tripService.js)
  ③ Server ตอบกลับ           → useTrips คืนค่า trips
  ④ trips ส่งให้ TripList    → วนแสดง TripCard ทีละรายการ          (components/trip/TripList.jsx → TripCard.jsx)

  ตอนเปิดเว็บครั้งแรก keyword = "" → ได้ข้อมูลทั้งหมด (Requirement 1)

  [SRP] App ไม่ได้ fetch เอง และไม่ได้วาดการ์ดเอง — แค่ถือ state แล้วส่งต่อ
  [Loose Coupling] SearchBar กับ TripList ไม่รู้จักกัน คุยกันผ่าน App ด้วย props เท่านั้น
*/
function App() {
  // ① state คำค้นหา — เก็บที่ App ที่เดียว ส่งต่อให้ SearchBar (แสดงผล) และ useTrips (ขอข้อมูล)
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
