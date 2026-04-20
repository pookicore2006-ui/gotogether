import React from "react";

export default function Dashboard({ setPage }) {
  return (
    <div>
      <h2>✨ Welcome to GoTogether</h2>

      <button onClick={() => setPage("offer")}>
        🚗 Offer a Ride
      </button>

      <button onClick={() => setPage("find")}>
        🔍 Find a Ride
      </button>
    </div>
  );
}