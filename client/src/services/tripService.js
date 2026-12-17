import { API_BASE_URL } from "../config/api";

/*
  services/tripService.js — ชั้นที่ "คุยกับ Server" เรื่องสถานที่ท่องเที่ยว

  ใช้ที่: src/hooks/useTrips.js → fetchTrips(keyword)
  [SRP]  ไฟล์นี้มีหน้าที่เดียว: ส่ง HTTP request แล้วคืนข้อมูลที่ใช้ได้ทันที (ไม่ยุ่งกับ React state/UI)
  [Loose Coupling] hook และ component ไม่ต้องรู้ URL, query string หรือหน้าตา Response ของ Server
                   ถ้า API เปลี่ยน (เช่น เปลี่ยนไปใช้ axios หรือ path ใหม่) แก้แค่ไฟล์นี้

  ข้อมูลที่ Server ส่งกลับ (ดู server/app.js → app.get("/trips")):
    { data: [ { title, eid, url, description, photos, tags }, ... ] }
*/
export async function fetchTrips(keyword) {
  // Server บังคับว่าต้องมี query "keywords" เสมอ (ไม่งั้นตอบ 400)
  // keyword = "" (ยังไม่ได้พิมพ์) → ?keywords= ค่าว่าง
  //   → Server สร้าง RegExp จากค่าว่างซึ่ง match ทุกรายการ → ได้ข้อมูล "ทั้งหมด" (Requirement 1)
  // encodeURIComponent แปลงภาษาไทย/ช่องว่างให้ส่งผ่าน URL ได้
  const response = await fetch(
    `${API_BASE_URL}/trips?keywords=${encodeURIComponent(keyword)}`
  );

  if (!response.ok) {
    throw new Error(`Server ตอบกลับด้วยสถานะ ${response.status}`);
  }

  const result = await response.json();
  // อยากดูโครงสร้าง Response จริงใน DevTools ให้เปิดบรรทัดนี้
  // console.log(result);

  // คืนเฉพาะ array ของสถานที่ท่องเที่ยว → คนเรียกใช้ไม่ต้องรู้ว่าห่ออยู่ใน key "data"
  return result.data;
}
