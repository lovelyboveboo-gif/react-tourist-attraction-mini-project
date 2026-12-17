import RoundedImage from "../common/RoundedImage";

/*
  components/trip/TripPhotos.jsx — แสดงรูปภาพประกอบรูปเล็ก (Requirement 2)

  ใช้ที่: src/components/trip/TripCard.jsx → <TripPhotos photos={smallPhotos} alt={title} />
  [SRP] TripCard เป็นคนเลือกว่าจะส่งรูปไหนมา (photos[1..3])
        component นี้มีหน้าที่แค่ "เรียงรูปที่ได้รับมา" — ส่งมากี่รูปก็แสดงเท่านั้น
  ระยะห่างด้านบน (mt-4) ให้ TripCard เป็นคนจัด เพราะเป็นเรื่องการวาง layout ของการ์ด
  [DRY] ใช้ RoundedImage ร่วมกับรูปใหญ่ใน TripCard ส่งแค่ขนาดของรูปเล็ก
*/
function TripPhotos({ photos, alt }) {
  return (
    <div className="flex gap-6">
      {photos.map((photo) => (
        <RoundedImage key={photo} src={photo} alt={alt} className="h-24 w-24" />
      ))}
    </div>
  );
}

export default TripPhotos;
