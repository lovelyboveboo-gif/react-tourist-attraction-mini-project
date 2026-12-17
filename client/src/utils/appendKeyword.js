/*
  utils/appendKeyword.js — เอาคำใหม่ไปต่อท้ายคำค้นหาเดิม โดย "ไม่ให้ซ้ำ" (Optional Requirement 1)

  ใช้ที่: src/App.jsx → handleTagClick(tag) → setKeyword(appendKeyword(keyword, tag))
  [SRP]  ฟังก์ชันนี้ทำแค่ "คำนวณข้อความใหม่" ไม่ได้ไปแก้ state เอง (pure function)
  [Loose Coupling] ไม่ผูกกับ React → ทดสอบแยกได้ และเปลี่ยนกติกาการต่อคำได้โดยไม่ต้องแตะ component

  ตัวอย่าง:
    appendKeyword("", "เกาะ")           → "เกาะ"
    appendKeyword("เกาะ", "คาเฟ่")       → "เกาะ คาเฟ่"
    appendKeyword("เกาะ คาเฟ่", "เกาะ")  → "เกาะ คาเฟ่"   (มีอยู่แล้ว ไม่เพิ่มซ้ำ)
*/
export function appendKeyword(currentKeyword, newWord) {
  // แยกคำเดิมด้วยช่องว่าง แล้วตัดค่าว่างทิ้ง
  // (กันกรณีผู้ใช้พิมพ์เว้นวรรคเกิน เช่น "เกาะ  " → ["เกาะ"])
  const words = currentKeyword.split(" ").filter((word) => word !== "");

  // ถ้ามีคำนี้อยู่แล้ว → ไม่เพิ่มซ้ำ (เช่น ไม่ให้เป็น "เกาะ คาเฟ่ เกาะ")
  if (words.includes(newWord)) {
    return words.join(" ");
  }

  // ยังไม่มี → ต่อท้ายด้วยช่องว่าง 1 ช่อง
  return [...words, newWord].join(" ");
}
