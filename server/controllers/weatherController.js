const axios = require('axios');
const User = require('../models/User');
const WeatherHistory = require('../models/WeatherHistory');

const WEATHER_API_BASE_URL = 'https://api.openweathermap.org/data/2.5';

const getCurrentWeather = async (req, res) => {
  try {
    const { city, lat, lon, units = 'metric' } = req.query;

    if (!city && (!lat || !lon)) {
      return res.status(400).json({ message: 'Provide city or lat/lon coordinates' });
    }

    const params = {
      appid: process.env.OPENWEATHER_API_KEY,
      units,
    };

    if (city) {
      params.q = city;
    } else {
      params.lat = lat;
      params.lon = lon;
    }

    const { data } = await axios.get(`${WEATHER_API_BASE_URL}/weather`, { params });

    if (req.user && data?.name) {
      await WeatherHistory.create({
        user: req.user._id,
        city: data.name,
        temperature: data.main?.temp,
        humidity: data.main?.humidity,
        condition: data.weather?.[0]?.main,
      });
    }

    return res.status(200).json(data);
  } catch (error) {
    const message = error.response?.data?.message || 'Failed to fetch current weather';
    return res.status(500).json({ message, error: error.message });
  }
};

const getForecastWeather = async (req, res) => {
  try {
    const { city, units = 'metric' } = req.query;

    if (!city) {
      return res.status(400).json({ message: 'City is required for forecast' });
    }

    const { data } = await axios.get(`${WEATHER_API_BASE_URL}/forecast`, {
      params: {
        q: city,
        appid: process.env.OPENWEATHER_API_KEY,
        units,
      },
    });

    return res.status(200).json(data);
  } catch (error) {
    const message = error.response?.data?.message || 'Failed to fetch forecast';
    return res.status(500).json({ message, error: error.message });
  }
};

const saveFavoriteCity = async (req, res) => {
  try {
    const { city } = req.body;

    if (!city) {
      return res.status(400).json({ message: 'City is required' });
    }

    const user = await User.findById(req.user._id);

    if (!user.favoriteCities.includes(city)) {
      user.favoriteCities.push(city);
      await user.save();
    }

    return res.status(200).json({
      message: 'City saved to favorites',
      favoriteCities: user.favoriteCities,
    });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to save city', error: error.message });
  }
};

const getWeatherHistory = async (req, res) => {
  try {
    const history = await WeatherHistory.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .limit(20);

    return res.status(200).json(history);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch history', error: error.message });
  }
};

module.exports = {
  getCurrentWeather,
  getForecastWeather,
  saveFavoriteCity,
  getWeatherHistory,
};
