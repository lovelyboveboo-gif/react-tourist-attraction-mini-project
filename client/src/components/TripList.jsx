import TripCard from "./TripCard";

/*
  TripList — แสดงรายการสถานที่ท่องเที่ยวทั้งหมด (Requirement 2)

  ใช้ที่: src/App.jsx → <TripList trips={trips} />
  trips มาจาก src/hooks/useTrips.js (ข้อมูลจาก Server)
  วน .map() แล้วส่งแต่ละรายการให้ TripCard แสดงผล
  key ใช้ trip.eid ซึ่งเป็น id ไม่ซ้ำกันที่ได้มาจาก Server
*/
function TripList({ trips }) {
  return (
    <div className="flex flex-col gap-12">
      {trips.map((trip) => (
        <TripCard key={trip.eid} trip={trip} />
      ))}
    </div>
  );
}

export default TripList;
