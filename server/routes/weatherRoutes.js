const express = require('express');
const {
  getCurrentWeather,
  getForecastWeather,
  saveFavoriteCity,
  getWeatherHistory,
} = require('../controllers/weatherController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/current', protect, getCurrentWeather);
router.get('/forecast', protect, getForecastWeather);
router.post('/save', protect, saveFavoriteCity);
router.get('/history', protect, getWeatherHistory);

module.exports = router;
