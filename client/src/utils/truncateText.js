/*
  truncateText — ตัดข้อความให้ยาวไม่เกิน maxLength ตัวอักษร
  ถ้ายาวเกินจะต่อท้ายด้วย "..." ให้รู้ว่ายังมีข้อความต่อ

  ใช้ที่: src/components/TripCard.jsx → ตัด description ให้ไม่เกิน 100 ตัวอักษร (Requirement 2)
  แยกเป็น util เพราะเป็นฟังก์ชันทั่วไปที่ไม่ผูกกับ UI (Loose Coupling) และนำไปใช้ซ้ำที่อื่นได้ (DRY)
*/
export function truncateText(text, maxLength) {
  if (text.length <= maxLength) {
    return text;
  }
  return text.slice(0, maxLength) + "...";
}
