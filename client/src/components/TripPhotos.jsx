/*
  TripPhotos — แสดงรูปภาพประกอบรูปเล็ก (Requirement 2)

  ใช้ที่: src/components/TripCard.jsx → <TripPhotos photos={smallPhotos} alt={title} />
  TripCard เป็นคนเลือกว่าจะส่งรูปไหนมา (photos[1], photos[2], photos[3])
  component นี้มีหน้าที่แค่ "แสดงรูปที่ได้รับมา" (SRP)
*/
function TripPhotos({ photos, alt }) {
  return (
    <div className="mt-4 flex gap-6">
      {photos.map((photo) => (
        <img
          key={photo}
          src={photo}
          alt={alt}
          className="h-24 w-24 rounded-3xl object-cover"
        />
      ))}
    </div>
  );
}

export default TripPhotos;
