/*
  components/trip/TripTags.jsx — แสดงหมวดหมู่ของสถานที่ท่องเที่ยว (Requirement 5)

  ใช้ที่: src/components/trip/TripCard.jsx → <TripTags tags={tags} />
  tags มาจาก Property "tags" ใน Response ของ Server (ดู src/services/tripService.js)
  [SRP] หน้าที่เดียว: จัดรูปแบบการแสดงหมวดหมู่

  รูปแบบตาม UI: "หมวด tag1 tag2 และ tag3"
  → tag ตัวสุดท้าย (ถ้ามีมากกว่า 1 ตัว) มีคำว่า "และ" นำหน้า
*/
function TripTags({ tags }) {
  const lastIndex = tags.length - 1;

  return (
    <p className="mt-1 text-sm text-gray-500">
      หมวด
      {tags.map((tag, index) => {
        const isLastOfMany = index === lastIndex && tags.length > 1;
        return (
          <span key={index}>
            {isLastOfMany ? " และ " : " "}
            <span className="text-gray-700 underline">{tag}</span>
          </span>
        );
      })}
    </p>
  );
}

export default TripTags;
