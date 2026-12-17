import ExternalLink from "../common/ExternalLink";
import RoundedImage from "../common/RoundedImage";
import TripTags from "./TripTags";
import TripPhotos from "./TripPhotos";
import { truncateText } from "../../utils/truncateText";

/*
  components/trip/TripCard.jsx — การ์ดสถานที่ท่องเที่ยว 1 รายการ

  ใช้ที่: src/components/trip/TripList.jsx → <TripCard trip={trip} onTagClick={onTagClick} />
  [SRP] TripCard ทำหน้าที่ "จัดวาง layout ของการ์ด และเลือกข้อมูลส่งให้ส่วนย่อย"
        ส่วนย่อยแต่ละชิ้นแยกไปเป็น component ของตัวเอง:
          - ลิงก์เปิด Tab ใหม่   → common/ExternalLink.jsx
          - รูปขอบมน            → common/RoundedImage.jsx
          - หมวดหมู่            → trip/TripTags.jsx
          - รูปเล็ก             → trip/TripPhotos.jsx
          - ตัดข้อความ          → utils/truncateText.js

  prop "trip" คือ object 1 ตัวจาก Response ของ Server (ดู src/services/tripService.js):
  {
    title, eid,
    url,          ← Requirement 3 (อ่านต่อ) และ 4 (ลิงก์ที่ชื่อ)
    description,  ← Requirement 2 (ไม่เกิน 100 ตัวอักษร)
    photos,       ← Requirement 2 (รูปใหญ่ = photos[0], รูปเล็ก = photos[1..3])
    tags          ← Requirement 5
  }

  prop "onTagClick" มาจาก App.jsx (ผ่าน TripList) — TripCard ไม่ได้ใช้เอง แค่ส่งต่อให้ TripTags
  (Optional Requirement 1: คลิกหมวดหมู่ → ต่อคำในช่องค้นหา)
*/

// ค่าคงที่ตั้งชื่อให้สื่อความหมาย แทนการเขียนเลข 100 / 3 ลงไปตรง ๆ (Magic number)
const MAX_DESCRIPTION_LENGTH = 100;
const SMALL_PHOTO_COUNT = 3;

function TripCard({ trip, onTagClick }) {
  const { title, url, description, photos, tags } = trip;

  // รูปใหญ่ = ค่าแรกของ array photos (index 0)
  const mainPhoto = photos[0];
  // รูปเล็ก 3 รูป = index 1, 2, 3 (ไม่ซ้ำกับรูปใหญ่)
  const smallPhotos = photos.slice(1, 1 + SMALL_PHOTO_COUNT);

  // layout ตาม UI: รูปใหญ่อยู่ซ้าย / รายละเอียดอยู่ขวา (จอเล็กเรียงบน-ล่าง)
  return (
    <article className="flex flex-col gap-8 md:flex-row">
      {/* [Requirement 2] รูปใหญ่ — ส่งแค่ขนาด สไตล์ขอบมนอยู่ใน RoundedImage */}
      <RoundedImage
        src={mainPhoto}
        alt={title}
        className="h-60 w-full shrink-0 md:w-80"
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

        {/* [Requirement 5] หมวดหมู่ + [Optional 1] คลิกเพื่อค้นหา */}
        <TripTags tags={tags} onTagClick={onTagClick} />

        {/* [Requirement 2] รูปเล็ก 3 รูป */}
        <TripPhotos photos={smallPhotos} alt={title} />
      </div>
    </article>
  );
}

export default TripCard;
