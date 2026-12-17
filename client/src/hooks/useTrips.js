import { useEffect, useState } from "react";

/*
  useTrips — custom hook สำหรับ "ขอข้อมูลสถานที่ท่องเที่ยวจาก Server" (Requirement 1, 2)

  ใช้ที่: src/App.jsx → const trips = useTrips(keyword);
  แยกการดึงข้อมูลออกมาจาก UI (SRP): component ไม่ต้องรู้ว่าดึงข้อมูลยังไง แค่ส่ง keyword มา แล้วได้ trips กลับไป

  ลำดับการทำงาน:
  ① App ส่ง keyword มา (ค่าที่ผู้ใช้พิมพ์ใน SearchBar)
  ② useEffect ทำงานตอนเปิดเว็บครั้งแรก และทุกครั้งที่ keyword เปลี่ยน → fetchTrips(keyword)
  ③ Server ตอบกลับ → setTrips(...) → return trips กลับไปให้ App แสดงผล
*/

// URL ของ Server (ดูได้ที่ server/app.js → app.get("/trips", ...) และ port = 4001)
const TRIPS_API_URL = "http://localhost:4001/trips";

// ② ฟังก์ชันขอข้อมูลจาก Server ตามคำค้นหา
async function fetchTrips(keyword) {
  // Server บังคับว่าต้องมี query "keywords" เสมอ (ไม่งั้นตอบ 400 — ดู server/app.js)
  // ถ้า keyword เป็น "" (ยังไม่ได้พิมพ์) → ส่ง ?keywords= ค่าว่าง
  //   → Server สร้าง RegExp จากค่าว่างซึ่ง match ทุกรายการ → ได้ข้อมูล "ทั้งหมด" (Requirement 1)
  // encodeURIComponent แปลงภาษาไทย/ช่องว่างให้ส่งผ่าน URL ได้
  const response = await fetch(
    `${TRIPS_API_URL}?keywords=${encodeURIComponent(keyword)}`
  );
  const result = await response.json();

  // โครงสร้าง Response: { data: [ { title, eid, url, description, photos, tags }, ... ] }
  // อยากดูโครงสร้างจริงใน DevTools ให้เปิดบรรทัดนี้
  // console.log(result);

  return result.data;
}

export function useTrips(keyword) {
  const [trips, setTrips] = useState([]);

  useEffect(() => {
    // isLatestRequest กันกรณีพิมพ์เร็ว ๆ แล้ว Response ของคำเก่ามาถึงทีหลังคำใหม่
    // → cleanup ด้านล่างจะตั้งเป็น false ทุกครั้งที่ keyword เปลี่ยน ทำให้ผลลัพธ์เก่าไม่ทับผลลัพธ์ใหม่
    let isLatestRequest = true;

    fetchTrips(keyword)
      .then((data) => {
        // ③ เก็บผลลัพธ์ลง state → App render ใหม่
        if (isLatestRequest) setTrips(data);
      })
      .catch((error) => console.error("ขอข้อมูลจาก Server ไม่สำเร็จ:", error));

    return () => {
      isLatestRequest = false;
    };
  }, [keyword]);

  return trips;
}
