import TripCard from "./TripCard";

/*
  components/trip/TripList.jsx — แสดงรายการสถานที่ท่องเที่ยวทั้งหมด (Requirement 2)

  ใช้ที่: src/App.jsx → <TripList trips={trips} onTagClick={handleTagClick} />
         (trips มาจาก src/hooks/useTrips.js)
  [SRP] หน้าที่เดียว: วน .map() แล้วจัดระยะห่างระหว่างการ์ด
        ส่วนหน้าตาของการ์ดแต่ละใบเป็นหน้าที่ของ TripCard.jsx
  key ใช้ trip.eid ซึ่งเป็น id ไม่ซ้ำกันที่ได้มาจาก Server
  onTagClick แค่ส่งผ่านลงไปให้ TripCard → TripTags (Optional Requirement 1)
*/
function TripList({ trips, onTagClick }) {
  return (
    <div className="flex flex-col gap-12">
      {trips.map((trip) => (
        <TripCard key={trip.eid} trip={trip} onTagClick={onTagClick} />
      ))}
    </div>
  );
}

export default TripList;
