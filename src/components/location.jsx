import React, { useState } from "react";

function LocationFetcher() {
  const [location, setLocation] = useState(null);
  const [error, setError] = useState("");

  const getLocation = () => {
    if (!navigator.geolocation) {
      return setError("Geolocation not supported by your browser.");
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLocation({ lat: coords.latitude, lon: coords.longitude });
        setError("");
      },
      (err) => setError(err.message)
    );
  };

  return (
    <div>
      <button onClick={getLocation}>Get My Location</button>

      {location && (
        <p>
          Latitude: {location.lat}, Longitude: {location.lon}
        </p>
      )}

      {error && <p style={{ color: "red" }}>Error: {error}</p>}
    </div>
  );
}

export default LocationFetcher;
