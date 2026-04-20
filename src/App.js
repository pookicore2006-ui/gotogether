import React, { useState } from "react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import OfferRide from "./pages/OfferRide";
import FindRide from "./pages/FindRide";
import "./App.css";

function App() {
  const [page, setPage] = useState("login");
  const [rides, setRides] = useState([]);

  return (
    <div className="container">
      
      {page === "login" && (
        <Login setPage={setPage} />
      )}

      {page === "dashboard" && (
        <Dashboard setPage={setPage} />
      )}

      {page === "offer" && (
        <OfferRide 
          setPage={setPage} 
          rides={rides} 
          setRides={setRides} 
        />
      )}

      {page === "find" && (
        <FindRide 
          rides={rides} 
          setRides={setRides} 
        />
      )}

    </div>
  );
}

export default App;