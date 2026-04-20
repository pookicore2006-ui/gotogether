import React, { useState } from "react";

export default function OfferRide({ setPage, rides, setRides }) {
  const [ride, setRide] = useState({
    pickup: "",
    destination: "",
    time: "",
    seats: "",
    price: ""
  });

  const handleSubmit = () => {
    if (!ride.pickup || !ride.destination) return;

    setRides([...rides, { ...ride, seats: Number(ride.seats) }]);
    setPage("find");
  };

  return (
    <div>
      <h2>🚗 Offer a Ride</h2>

      <input placeholder="📍 Pickup Location"
        onChange={e => setRide({ ...ride, pickup: e.target.value })} />

      <input placeholder="🎯 Destination"
        onChange={e => setRide({ ...ride, destination: e.target.value })} />

      <input placeholder="⏰ Time"
        onChange={e => setRide({ ...ride, time: e.target.value })} />

      <input placeholder="💺 Seats"
        onChange={e => setRide({ ...ride, seats: e.target.value })} />

      <input placeholder="💸 Price per seat"
        onChange={e => setRide({ ...ride, price: e.target.value })} />

      <button onClick={handleSubmit}>✨ Post Ride</button>
    </div>
  );
}