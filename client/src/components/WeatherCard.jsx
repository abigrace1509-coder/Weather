const WeatherCard = ({ weather, unit, onSave }) => {
  if (!weather) {
    return null;
  }

  return (
    <div className="glass-card p-3 mb-3">
      <div className="d-flex justify-content-between align-items-center">
        <div>
          <h3 className="fw-bold mb-0">{weather.name}</h3>
          <p className="mb-1 text-muted text-capitalize">{weather.weather[0].description}</p>
          <h2 className="weather-temp mb-1">
            {Math.round(weather.main.temp)}°{unit === 'metric' ? 'C' : 'F'}
          </h2>
        </div>
        <img
          src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
          alt="weather icon"
        />
      </div>

      <div className="row text-center mt-2">
        <div className="col">Humidity: {weather.main.humidity}%</div>
        <div className="col">Wind: {weather.wind.speed} m/s</div>
      </div>
      <div className="row text-center mt-2">
        <div className="col">Sunrise: {new Date(weather.sys.sunrise * 1000).toLocaleTimeString()}</div>
        <div className="col">Sunset: {new Date(weather.sys.sunset * 1000).toLocaleTimeString()}</div>
      </div>
      <button className="btn btn-outline-primary mt-3 pill-btn" onClick={() => onSave(weather.name)}>
        Save to Favorites
      </button>
    </div>
  );
};

export default WeatherCard;
