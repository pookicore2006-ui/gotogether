import React from "react";

export default function Login({ setPage }) {
  return (
    <div>
      <h1>GoTogether</h1>
      <p>✨ Travel Together. Save Together ✨</p>
      <input placeholder="College Email" />
      <input placeholder="Password" type="password" />
      <button onClick={() => setPage("dashboard")}>Login</button>
    
    </div>
  );
}