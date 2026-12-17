/*
  config/api.js — ค่าตั้งค่าของ Server ที่ Frontend ต้องคุยด้วย (เก็บไว้ที่เดียว)

  ใช้ที่: src/services/tripService.js
  [Loose Coupling] ถ้าวันหนึ่ง Server ย้าย host/port แก้ที่ไฟล์นี้ไฟล์เดียว
  ไม่ต้องไล่แก้ใน hook หรือ component

  ค่านี้ตรงกับ server/app.js → const port = 4001
*/
export const API_BASE_URL = "http://localhost:4001";
