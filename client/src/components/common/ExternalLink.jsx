/*
  components/common/ExternalLink.jsx — ลิงก์ที่เปิดใน Tab ใหม่ของ Browser

  ใช้ที่: src/components/trip/TripCard.jsx
    - ชื่อสถานที่ท่องเที่ยว (Requirement 4)
    - ปุ่ม "อ่านต่อ" (Requirement 3)
  [DRY] ทั้งสองที่ต้องเปิด url ใน Tab ใหม่เหมือนกัน → รวมไว้ที่นี่ ไม่ต้องเขียน target/rel ซ้ำ
  อยู่ใน common/ เพราะไม่ผูกกับเรื่อง trip — ลิงก์ภายนอกที่ไหนก็ใช้ได้ (Reusable)

  target="_blank"           : เปิดใน Tab ใหม่
  rel="noopener noreferrer" : กันไม่ให้หน้าเว็บปลายทางเข้าถึงหน้าเว็บเราผ่าน window.opener (ความปลอดภัย)
*/
function ExternalLink({ href, className, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

export default ExternalLink;
