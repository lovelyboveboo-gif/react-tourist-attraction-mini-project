/*
  SearchBar — ช่องค้นหาสถานที่ท่องเที่ยว (Requirement 1)

  ใช้ที่: src/App.jsx → <SearchBar keyword={keyword} onKeywordChange={setKeyword} />
  component นี้ "ไม่เก็บ state เอง" แค่แสดงค่า keyword และแจ้ง App ผ่าน onKeywordChange เมื่อผู้ใช้พิมพ์
  → state อยู่ที่ App ที่เดียว แล้ว App ส่งต่อให้ useTrips ไปขอข้อมูล (Loose Coupling)
*/
function SearchBar({ keyword, onKeywordChange }) {
  return (
    <div className="mx-auto mb-10 max-w-3xl">
      {/* htmlFor="trip-search" ผูกกับ id ของ input → คลิก label แล้ว focus ช่องค้นหา */}
      <label htmlFor="trip-search" className="text-sm">
        ค้นหาที่เที่ยว
      </label>
      <input
        id="trip-search"
        type="text"
        value={keyword}
        // ทุกครั้งที่พิมพ์ → ส่งค่าใหม่กลับไปให้ App (setKeyword) → useTrips ขอข้อมูลใหม่
        onChange={(event) => onKeywordChange(event.target.value)}
        placeholder="หาที่เที่ยวแล้วไปกัน ..."
        className="block w-full border-b border-gray-300 py-1 text-center text-sm outline-none placeholder:text-gray-400"
      />
    </div>
  );
}

export default SearchBar;
