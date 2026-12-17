/*
  utils/truncateText.js — ตัดข้อความให้ยาวไม่เกิน maxLength ตัวอักษร
  ถ้ายาวเกินจะต่อท้ายด้วย "..." ให้รู้ว่ายังมีข้อความต่อ

  ใช้ที่: src/components/trip/TripCard.jsx → ตัด description ให้ไม่เกิน 100 ตัวอักษร (Requirement 2)
  [Loose Coupling] เป็นฟังก์ชันล้วน (pure function) ไม่ผูกกับ React/UI → ทดสอบและแก้ไขแยกได้
  [DRY] ข้อความยาวที่ไหนในเว็บก็เรียกใช้ฟังก์ชันนี้ได้ ไม่ต้องเขียน logic ตัดคำซ้ำ
*/
export function truncateText(text, maxLength) {
  if (text.length <= maxLength) {
    return text;
  }
  return text.slice(0, maxLength) + "...";
}
