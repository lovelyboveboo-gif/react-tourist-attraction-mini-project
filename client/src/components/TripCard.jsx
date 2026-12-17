import ExternalLink from "./ExternalLink";
import TripTags from "./TripTags";
import TripPhotos from "./TripPhotos";
import { truncateText } from "../utils/truncateText";

/*
  TripCard — การ์ดสถานที่ท่องเที่ยว 1 รายการ

  ใช้ที่: src/components/TripList.jsx → trips.map((trip) => <TripCard trip={trip} />)

  prop "trip" คือ object 1 ตัวจาก Response ของ Server (ดู src/hooks/useTrips.js):
  {
    title: "ชื่อสถานที่",
    eid: "1",
    url: "https://...",            ← Requirement 3 (อ่านต่อ) และ 4 (ลิงก์ที่ชื่อ) → ExternalLink.jsx
    description: "รายละเอียด...",   ← Requirement 2 (ไม่เกิน 100 ตัวอักษร) → utils/truncateText.js
    photos: ["รูป0", "รูป1", ...], ← Requirement 2 (รูปใหญ่ = photos[0], รูปเล็ก = photos[1..3]) → TripPhotos.jsx
    tags: ["หมวด1", ...]           ← Requirement 5 → TripTags.jsx
  }
*/

// จำนวนตัวอักษรสูงสุดของ description (Requirement 2)
const MAX_DESCRIPTION_LENGTH = 100;
// จำนวนรูปเล็ก (Requirement 2)
const SMALL_PHOTO_COUNT = 3;

function TripCard({ trip }) {
  const { title, url, description, photos, tags } = trip;

  // รูปใหญ่ = ค่าแรกของ array photos (index 0)
  const mainPhoto = photos[0];
  // รูปเล็ก 3 รูป = index 1, 2, 3 (ไม่ซ้ำกับรูปใหญ่)
  const smallPhotos = photos.slice(1, 1 + SMALL_PHOTO_COUNT);

  // layout ตาม UI: รูปใหญ่อยู่ซ้าย / รายละเอียดอยู่ขวา (จอเล็กเรียงบน-ล่าง)
  return (
    <article className="flex flex-col gap-8 md:flex-row">
      {/* [Requirement 2] รูปใหญ่ (photos[0]) */}
      <img
        src={mainPhoto}
        alt={title}
        className="h-60 w-full shrink-0 rounded-3xl object-cover md:w-80"
      />

      <div className="flex min-w-0 flex-col">
        {/* [Requirement 4] ชื่อสถานที่เป็นลิงก์ → เปิด url ใน Tab ใหม่ */}
        <ExternalLink href={url} className="text-xl font-bold">
          {title}
        </ExternalLink>

        {/* [Requirement 2] description ไม่เกิน 100 ตัวอักษร */}
        <p className="mt-1 text-sm text-gray-500">
          {truncateText(description, MAX_DESCRIPTION_LENGTH)}
        </p>

        {/* [Requirement 3] ปุ่ม "อ่านต่อ" → เปิด url ใน Tab ใหม่ */}
        <ExternalLink href={url} className="w-fit text-sm text-sky-500 underline">
          อ่านต่อ
        </ExternalLink>

        {/* [Requirement 5] หมวดหมู่ */}
        <TripTags tags={tags} />

        {/* [Requirement 2] รูปเล็ก 3 รูป */}
        <TripPhotos photos={smallPhotos} alt={title} />
      </div>
    </article>
  );
}

export default TripCard;
