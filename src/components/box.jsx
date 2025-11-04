import React from "react";
import '../App.css'
import myimage from "../assets/clouds.png"
import search from "../assets/search.png"
import LocationFetcher from './location'
import Weather from "./weather";

function Box(){
    return(
        <Weather />
    );
}

export default Box;













































// import React, { useState } from "react";
// import "../App.css";
// import myimage from "../assets/clouds.png";
// import search from "../assets/search.png";
// import LocationFetcher from "./location";

// function WeatherApp() {
//   const [city, setCity] = useState("");
//   const [weather, setWeather] = useState(null);
//   const API_KEY = "59d75863c7f94fb53e9e75f3283fa7b1";

//   // Fetch by city name
//   const getWeather = async () => {
//     if (!city) return alert("Please enter a city name");

//     try {
//       const res = await fetch(
//         `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
//       );
//       const data = await res.json();

//       if (data.cod !== 200) {
//         alert(data.message);
//         return;
//       }

//       setWeather(data);
//     } catch (error) {
//       console.error("Error fetching weather data:", error);
//       alert("Failed to fetch weather data.");
//     }
//   };

//   // Fetch by user’s coordinates (from LocationFetcher)
//   const getWeatherByCoords = async (lat, lon) => {
//     try {
//       const res = await fetch(
//         `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
//       );
//       const data = await res.json();
//       if (data.cod !== 200) {
//         alert(data.message);
//         return;
//       }
//       setWeather(data);
//     } catch (error) {
//       console.error("Error fetching weather data:", error);
//     }
//   };

//   return (
//     <div className="main">
//       <div className="small">
//         <h3>Weather App</h3>
//         <img src={myimage} alt="clouds" height={120} width={120} />

//         <h3>Find weather of your city</h3>
//         <div className="form">
//           <input
//             type="search"
//             placeholder="City"
//             className="search"
//             value={city}
//             onChange={(e) => setCity(e.target.value)}
//           />
//           <button className="searchb" onClick={getWeather}>
//             <img src={search} alt="search" height={20} width={20} />
//           </button>
//         </div>

//         <h3>Or</h3>
//         <LocationFetcher onLocation={(lat, lon) => getWeatherByCoords(lat, lon)} />

//         {weather && (
//           <div className="weather-info">
//             <h2>{weather.name}</h2>
//             <p>🌡 {weather.main.temp} °C</p>
//             <p>💧 Humidity: {weather.main.humidity}%</p>
//             <p>🌥 {weather.weather[0].description}</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default WeatherApp;
