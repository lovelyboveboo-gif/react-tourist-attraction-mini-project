/*
  components/trip/TripTags.jsx — แสดงหมวดหมู่ของสถานที่ท่องเที่ยว (Requirement 5)
                                 และคลิกหมวดหมู่เพื่อค้นหา (Optional Requirement 1)

  ใช้ที่: src/components/trip/TripCard.jsx → <TripTags tags={tags} onTagClick={onTagClick} />
  tags มาจาก Property "tags" ใน Response ของ Server (ดู src/services/tripService.js)
  [SRP] หน้าที่เดียว: แสดงหมวดหมู่ และ "แจ้ง" ว่าหมวดไหนถูกคลิก
  [Loose Coupling] ไม่รู้ว่าคลิกแล้วจะเกิดอะไร (เอาไปต่อคำค้นหา) — เรื่องนั้นเป็นของ App.jsx
                   แค่เรียก onTagClick(tag) ส่งต่อขึ้นไป

  เส้นทางของการคลิก (Optional Requirement 1):
    TripTags (คลิก) → TripCard → TripList → App.jsx handleTagClick → appendKeyword → setKeyword
    → ช่อง Input เปลี่ยน และ useTrips ค้นหาใหม่

  รูปแบบตาม UI: "หมวด tag1 tag2 และ tag3"
  → tag ตัวสุดท้าย (ถ้ามีมากกว่า 1 ตัว) มีคำว่า "และ" นำหน้า
*/
function TripTags({ tags, onTagClick }) {
  const lastIndex = tags.length - 1;

  return (
    <p className="mt-1 text-sm text-gray-500">
      หมวด
      {tags.map((tag, index) => {
        const isLastOfMany = index === lastIndex && tags.length > 1;
        return (
          <span key={index}>
            {isLastOfMany ? " และ " : " "}
            {/* ใช้ <button> เพราะเป็น "การกระทำ" ในหน้าเดิม ไม่ใช่การไปหน้าอื่น
                → กด Tab / Enter จากคีย์บอร์ดได้ด้วย */}
            <button
              type="button"
              onClick={() => onTagClick(tag)}
              className="cursor-pointer text-gray-700 underline hover:text-sky-500"
            >
              {tag}
            </button>
          </span>
        );
      })}
    </p>
  );
}

export default TripTags;
