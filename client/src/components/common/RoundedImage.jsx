/*
  components/common/RoundedImage.jsx — รูปภาพขอบมนตามสไตล์ของ UI

  ใช้ที่: src/components/trip/TripCard.jsx (รูปใหญ่) และ src/components/trip/TripPhotos.jsx (รูปเล็ก)
  [DRY] รูปทั้งสองแบบใช้ขอบมน + crop ให้เต็มกรอบ (rounded-3xl object-cover) เหมือนกัน
        → รวมสไตล์ที่ซ้ำไว้ที่นี่ แล้วให้คนเรียกส่งแค่ "ขนาด" ที่ต่างกันผ่าน className
        ถ้าอยากเปลี่ยนความมนของรูปทั้งเว็บ แก้ที่นี่ที่เดียว
  อยู่ใน common/ เพราะไม่ผูกกับเรื่อง trip — หน้าอื่นนำไปใช้ซ้ำได้ (Reusable)
*/
function RoundedImage({ src, alt, className = "" }) {
  return (
    <img
      src={src}
      alt={alt}
      className={`rounded-3xl object-cover ${className}`}
    />
  );
}

export default RoundedImage;
