import { useEffect, useState } from "react";
import { fetchTrips } from "../services/tripService";

/*
  hooks/useTrips.js — custom hook ที่ "ดูแล state ของรายการสถานที่ท่องเที่ยว" (Requirement 1, 2)

  ใช้ที่: src/App.jsx → const trips = useTrips(keyword);
  [SRP] hook นี้ดูแลแค่ "เมื่อไหร่ต้องขอข้อมูล และเก็บผลลัพธ์ลง state"
        ส่วน "ขอข้อมูลยังไง" ส่งต่อให้ src/services/tripService.js
  [Loose Coupling] App ไม่ต้องรู้ว่าข้อมูลมาจากไหน แค่ส่ง keyword เข้ามาแล้วได้ trips กลับไป

  ลำดับการทำงาน (ต่อจาก ① ใน App.jsx):
  ② useEffect ทำงานตอนเปิดเว็บครั้งแรก และทุกครั้งที่ keyword เปลี่ยน → fetchTrips(keyword)
  ③ ได้ข้อมูล → setTrips(...) → return trips กลับไปให้ App ส่งต่อให้ TripList (④)
*/
export function useTrips(keyword) {
  const [trips, setTrips] = useState([]);

  useEffect(() => {
    // isLatestRequest กันกรณีพิมพ์เร็ว ๆ แล้ว Response ของคำเก่ามาถึงทีหลังคำใหม่
    // → cleanup ด้านล่างตั้งเป็น false ทุกครั้งที่ keyword เปลี่ยน ผลลัพธ์เก่าจึงไม่ทับผลลัพธ์ใหม่
    let isLatestRequest = true;

    fetchTrips(keyword)
      .then((data) => {
        if (isLatestRequest) setTrips(data); // ③
      })
      .catch((error) => console.error("ขอข้อมูลจาก Server ไม่สำเร็จ:", error));

    return () => {
      isLatestRequest = false;
    };
  }, [keyword]);

  return trips;
}
