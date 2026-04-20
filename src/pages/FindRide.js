import React from "react";
import RideCard from "../components/RideCard";

export default function FindRide({ rides, setRides }) {

  const joinRide = (index) => {
    let updated = [...rides];

    if (updated[index].seats > 0) {
      updated[index].seats -= 1;
      setRides(updated);
    }
  };

  return (
    <div>
      <h2>🔍 Available Rides</h2>

      {rides.length === 0 && (
        <p className="empty">No rides available 😢</p>
      )}

      {rides.map((ride, index) => (
        <RideCard
          key={index}
          ride={ride}
          joinRide={() => joinRide(index)}
        />
      ))}
    </div>
  );
}