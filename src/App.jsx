import { useState } from 'react'
import './App.css'

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY

function App() {
  const [city, setCity] = useState('')
  const [weather, setWeather] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  async function fetchWeather() {
    if (!city.trim()) return
    setLoading(true)
    setError(null)
    setWeather(null)

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=imperial`
    const response = await fetch(url)
    const data = await response.json()

    if (!response.ok) {
      setError(data.message)
    } else {
      setWeather(data)
    }
    setLoading(false)
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') fetchWeather()
  }

  return (
    <div className="card">
      <h1>Weather App</h1>
      <div className="search-row">
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Enter city name"
        />
        <button onClick={fetchWeather}>Search</button>
      </div>

      {loading && <p className="status">Loading...</p>}
      {error && <p className="status">Error: {error}</p>}
      {weather && (
        <div className="weather-info">
          <p className="city-name">{weather.name}</p>
          <p className="description">{weather.weather[0].description}</p>
          <p className="temp">{Math.round(weather.main.temp)}°F</p>
          <div className="details">
            <div className="detail-item">
              <span>Humidity</span>
              <span>{weather.main.humidity}%</span>
            </div>
            <div className="detail-item">
              <span>Wind</span>
              <span>{Math.round(weather.wind.speed)} mph</span>
            </div>
            <div className="detail-item">
              <span>Feels Like</span>
              <span>{Math.round(weather.main.feels_like)}°F</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App