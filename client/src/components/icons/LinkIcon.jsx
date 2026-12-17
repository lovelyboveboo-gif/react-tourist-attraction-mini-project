/*
  components/icons/LinkIcon.jsx — ไอคอนรูปโซ่ (ลิงก์) แบบ SVG

  ใช้ที่: src/components/common/CopyLinkButton.jsx
  [High Cohesion] เก็บไอคอนไว้ในโฟลเดอร์ icons/ แยกจาก component ที่มี logic
  เขียนเป็น SVG เอง ไม่ต้องติดตั้ง library ไอคอนเพิ่ม
  stroke="currentColor" → สีของไอคอนตามสีตัวอักษร (text-...) ของคนที่เรียกใช้
*/
function LinkIcon({ className = "" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}

export default LinkIcon;
