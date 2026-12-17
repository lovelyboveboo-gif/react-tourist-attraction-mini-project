/*
  utils/copyToClipboard.js — คัดลอกข้อความลง Clipboard (Optional Requirement 2)

  ใช้ที่: src/components/common/CopyLinkButton.jsx
  อ้างอิงวิธี: https://stackoverflow.com/questions/39501289/in-reactjs-how-to-copy-text-to-clipboard
    → ใช้ navigator.clipboard.writeText(text) ซึ่งเป็น API มาตรฐานของ Browser
      (ใช้ได้บน https หรือ localhost เท่านั้น)

  [SRP / Loose Coupling] แยก "วิธีคัดลอก" ออกจากปุ่ม
    ถ้าวันหนึ่งต้องเปลี่ยนวิธี (เช่น รองรับ Browser เก่า) แก้แค่ไฟล์นี้ ปุ่มไม่ต้องเปลี่ยน
*/
export function copyToClipboard(text) {
  // writeText คืนค่าเป็น Promise → คนเรียกใช้ .then / .catch ต่อได้
  return navigator.clipboard.writeText(text);
}
