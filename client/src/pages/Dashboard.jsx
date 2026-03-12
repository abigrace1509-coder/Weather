import { useEffect, useState } from 'react';
import Forecast from '../components/Forecast';
import WeatherCard from '../components/WeatherCard';
import {
  fetchCurrentWeather,
  fetchForecastWeather,
  fetchWeatherHistory,
  saveFavoriteCity,
} from '../services/api';

const Dashboard = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [history, setHistory] = useState([]);
  const [unit, setUnit] = useState('metric');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadHistory = async () => {
    try {
      const { data } = await fetchWeatherHistory();
      setHistory(data);
    } catch (err) {
      console.error('Failed to load history', err);
    }
  };

  const searchWeather = async (searchCity) => {
    if (!searchCity) return;

    setLoading(true);
    setError('');
    try {
      const [{ data: current }, { data: future }] = await Promise.all([
        fetchCurrentWeather({ city: searchCity, units: unit }),
        fetchForecastWeather({ city: searchCity, units: unit }),
      ]);

      setWeather(current);
      setForecast(future);
      loadHistory();
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to fetch weather data');
    } finally {
      setLoading(false);
    }
  };

  const detectLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      return;
    }

    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const { data } = await fetchCurrentWeather({ lat: latitude, lon: longitude, units: unit });
          setWeather(data);
          setCity(data.name);
          const forecastResponse = await fetchForecastWeather({ city: data.name, units: unit });
          setForecast(forecastResponse.data);
          loadHistory();
        } catch (err) {
          setError(err.response?.data?.message || 'Failed to detect location weather');
        } finally {
          setLoading(false);
        }
      },
      () => {
        setError('Location access denied by user');
        setLoading(false);
      }
    );
  };

  const handleSaveFavorite = async (favoriteCity) => {
    try {
      await saveFavoriteCity(favoriteCity);
      alert('City saved to favorites');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save favorite city');
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  return (
    <div className="container">
      <div className="d-flex flex-wrap gap-2 align-items-center mb-3">
        <input
          className="form-control"
          style={{ maxWidth: '320px' }}
          placeholder="Search city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button className="btn btn-primary" onClick={() => searchWeather(city)}>
          Search
        </button>
        <button className="btn btn-outline-secondary" onClick={detectLocation}>
          Use My Location
        </button>
        <button
          className="btn btn-outline-dark"
          onClick={() => setUnit((prev) => (prev === 'metric' ? 'imperial' : 'metric'))}
        >
          Switch to {unit === 'metric' ? '°F' : '°C'}
        </button>
      </div>

      {loading && <div className="alert alert-info">Loading weather...</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <WeatherCard weather={weather} unit={unit} onSave={handleSaveFavorite} />
      <Forecast forecast={forecast} />

      <div className="card p-3 shadow-sm mt-3">
        <h5>Recent Search History</h5>
        {history.length === 0 ? (
          <p className="text-muted">No history yet. Search weather to build history.</p>
        ) : (
          <ul className="list-group">
            {history.map((item) => (
              <li className="list-group-item d-flex justify-content-between" key={item._id}>
                <span>{item.city}</span>
                <span>
                  {Math.round(item.temperature)}° | {item.humidity}% humidity
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
