import LinkIcon from "../icons/LinkIcon";
import { copyToClipboard } from "../../utils/copyToClipboard";

/*
  components/common/CopyLinkButton.jsx — ปุ่มสีฟ้ารูปโซ่ กดแล้ว Copy ลิงก์ลง Clipboard
                                         (Optional Requirement 2)

  ใช้ที่: src/components/trip/TripCard.jsx → <CopyLinkButton url={url} />
  url มาจาก Property "url" ใน Response ของ Server (ลิงก์เดียวกับชื่อสถานที่ / "อ่านต่อ")

  [SRP] ปุ่มนี้ดูแลแค่ "หน้าตาปุ่ม + เมื่อกดให้คัดลอก"
        วิธีคัดลอกจริงอยู่ที่ utils/copyToClipboard.js, ไอคอนอยู่ที่ icons/LinkIcon.jsx
  อยู่ใน common/ เพราะไม่ผูกกับเรื่อง trip — ส่ง url อะไรมาก็คัดลอกได้ (Reusable)
*/
function CopyLinkButton({ url }) {
  const handleCopyClick = () => {
    copyToClipboard(url).catch((error) =>
      console.error("คัดลอกลิงก์ไม่สำเร็จ:", error)
    );
  };

  return (
    <button
      type="button"
      onClick={handleCopyClick}
      // aria-label/title บอกว่าปุ่มนี้ทำอะไร เพราะปุ่มมีแค่ไอคอน ไม่มีข้อความ
      aria-label="คัดลอกลิงก์"
      title="คัดลอกลิงก์"
      className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-sky-400 text-sky-400 hover:bg-sky-50"
    >
      <LinkIcon className="h-6 w-6" />
    </button>
  );
}

export default CopyLinkButton;
