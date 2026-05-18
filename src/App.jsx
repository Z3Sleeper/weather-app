import { useState } from 'react'
import './App.css'

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY

function App() {
  const [city, setCity] = useState('')
  const [weather, setWeather] = useState(null)
  const [forecast, setForecast] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  async function fetchWeather() {
    if (!city.trim()) return
    setLoading(true)
    setError(null)
    setWeather(null)
    setForecast(null)

    const base = `https://api.openweathermap.org/data/2.5`
    const params = `q=${city}&appid=${API_KEY}&units=imperial`

    const [currentRes, forecastRes] = await Promise.all([
      fetch(`${base}/weather?${params}`),
      fetch(`${base}/forecast?${params}`),
    ])

    const currentData = await currentRes.json()
    const forecastData = await forecastRes.json()

    if (!currentRes.ok) {
      setError(currentData.message)
    } else {
      setWeather(currentData)
      const daily = forecastData.list.filter((entry) =>
        entry.dt_txt.includes('12:00:00')
      )
      setForecast(daily)
    }
    setLoading(false)
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') fetchWeather()
  }

  function formatDay(dtTxt) {
    const date = new Date(dtTxt)
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
  }

  return (
    <div className="container">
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

      {forecast && (
        <div className="forecast">
          {forecast.map((day) => (
            <div className="forecast-card" key={day.dt}>
              <p className="forecast-day">{formatDay(day.dt_txt)}</p>
              <p className="forecast-desc">{day.weather[0].description}</p>
              <p className="forecast-temp">{Math.round(day.main.temp)}°F</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default App