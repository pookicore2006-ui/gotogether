import React from "react";

export default function RideCard({ ride, joinRide }) {
  return (
    <div className="card">
      <h3>{ride.pickup} ➝ {ride.destination}</h3>
      <p>⏰ {ride.time}</p>
      <p>💺 Seats Left: {ride.seats}</p>
      <p>💸 ₹{ride.price}</p>

      {ride.seats > 0 ? (
        <button onClick={joinRide}>Join Ride</button>
      ) : (
        <p style={{color: "red"}}>Ride Full ❌</p>
      )}
    </div>
  );
}