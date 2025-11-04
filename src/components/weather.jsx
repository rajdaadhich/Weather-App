import { useState } from "react";
import myimage from "../assets/clouds.png";
import search from "../assets/search.png";
import search2 from "../assets/search2.png"
import haze from "../assets/haze.png"






function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const API_KEY = "59d75863c7f94fb53e9e75f3283fa7b1";

  const getWeather = async () => {
    if (!city) return alert("Please enter a city name");

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await res.json();

       console.log("Full JSON received:", data);

      if (data.cod !== 200) {
        alert(data.message);
        return;
      }

      setWeather(data);
    } catch (error) {
      console.error("Error fetching weather data:", error);
      alert("Failed to fetch weather data.");
    }
  };

  return (
    <div className="main">
      <div className="small">
        {!weather ? (

          <>
            <h3>Weather App</h3>
            <img src={myimage} alt="clouds" height={120} width={120} />

            <h3>Find weather of your city</h3>
            <div className="form">
              <input
                type="search"
                placeholder="City"
                className="search"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
              <button className="searchb" onClick={getWeather}>
                <img src={search} alt="search" height={20} width={20} />
              </button>
            </div>

            <h3>Or</h3>
          </>
        ) : (

          <div className="weather-info">
            <h4>Weather App</h4>
            <h4><img src= {haze} alt="" height={80} width={80}/></h4>
            <h2>{weather.name},{weather.sys.country}</h2>
            <div className="smallbox">
                <p>{weather.name},{weather.sys.country}</p>
                <p>🌡 {weather.main.temp} °C</p>
                <p>💧 Humidity: {weather.main.humidity}%</p>
                <p>🌥 {weather.weather[0].description}</p>
                <p> Pressure : {weather.main.pressure}</p>
                <p> Wind : {weather.wind.speed}</p>
            </div>

            <button onClick={() => setWeather(null)} className="search2" > <img src= {search2} alt="" height={25} width={25}/> Search Again</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Weather;
