/*
  components/search/SearchBar.jsx — ช่องค้นหาสถานที่ท่องเที่ยว (Requirement 1)

  ใช้ที่: src/App.jsx → <SearchBar keyword={keyword} onKeywordChange={setKeyword} />
  [SRP] หน้าที่เดียว: แสดงช่อง Input และแจ้งเมื่อผู้ใช้พิมพ์ (ไม่เก็บ state เอง ไม่ขอข้อมูลเอง)
  [Loose Coupling] ไม่รู้ว่าพิมพ์แล้วจะเอาไปค้นหาอะไร แค่เรียก onKeywordChange
                   → นำไปใช้ค้นหาเรื่องอื่นได้ หรือเปลี่ยนวิธีค้นหาได้โดยไม่ต้องแก้ไฟล์นี้

  ลำดับ ① ใน App.jsx: พิมพ์ → onKeywordChange → setKeyword → useTrips ขอข้อมูลใหม่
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
        onChange={(event) => onKeywordChange(event.target.value)}
        placeholder="หาที่เที่ยวแล้วไปกัน ..."
        className="block w-full border-b border-gray-300 py-1 text-center text-sm outline-none placeholder:text-gray-400"
      />
    </div>
  );
}

export default SearchBar;
