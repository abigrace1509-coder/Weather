import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  BarChart,
  Bar,
} from 'recharts';

const Forecast = ({ forecast }) => {
  if (!forecast?.list?.length) {
    return null;
  }

  const everySixHours = forecast.list.filter((_, index) => index % 2 === 0).slice(0, 10);
  const chartData = everySixHours.map((item) => ({
    time: new Date(item.dt * 1000).toLocaleString([], { day: 'numeric', hour: '2-digit' }),
    temp: item.main.temp,
    humidity: item.main.humidity,
  }));

  return (
    <div className="glass-card p-3 mb-3">
      <h4 className="page-title">5-Day / 3-Hour Forecast</h4>
      <div className="row g-3 mt-2">
        {forecast.list.slice(0, 5).map((item) => (
          <div className="col-md-2 col-6" key={item.dt}>
            <div className="border rounded-3 p-2 text-center h-100 bg-white">
              <small>{new Date(item.dt * 1000).toLocaleString()}</small>
              <img
                alt="icon"
                src={`https://openweathermap.org/img/wn/${item.weather[0].icon}.png`}
              />
              <div>{Math.round(item.main.temp)}°</div>
            </div>
          </div>
        ))}
      </div>

      <h5 className="mt-4">Temperature Trend</h5>
      <div style={{ width: '100%', height: 250 }}>
        <ResponsiveContainer>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="temp" stroke="#0d6efd" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <h5 className="mt-3">Humidity Trend</h5>
      <div style={{ width: '100%', height: 250 }}>
        <ResponsiveContainer>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="humidity" fill="#20c997" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Forecast;
