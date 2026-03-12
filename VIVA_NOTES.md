# SkyCast Viva Explanation Notes

## 1. Problem Statement
People need quick, accurate weather details for their current location and planned cities. SkyCast solves this with a responsive app that shows current weather, forecasts, and history.

## 2. Why MERN?
- **MongoDB:** Flexible schema for user and weather history data.
- **Express + Node:** Fast REST API development.
- **React:** Component-based, beginner-friendly frontend.
- **Single language (JavaScript):** Easier full-stack learning.

## 3. Architecture Used
- RESTful API
- Backend follows MVC-style organization
- JWT authentication middleware for secure routes
- External weather provider integration (OpenWeatherMap)

## 4. Core Modules
1. Authentication module
2. Weather module (current + forecast)
3. Favorites module
4. History module
5. Dashboard UI and charts

## 5. Database Schema Summary
- **User**: name, email, password hash, favorites, role
- **WeatherHistory**: user id, city, temperature, humidity, condition, searched timestamp

## 6. Security Implemented
- Hashed passwords using bcryptjs
- JWT token authentication
- Protected routes via middleware
- Environment variables for secrets/API keys

## 7. Optional Features Implemented
- Unit conversion (°C/°F)
- Geolocation support
- Chart visualization

## 8. Common Viva Questions
- **Q: Why bcrypt and not plain passwords?**
  - To securely store passwords as hashes.
- **Q: Why JWT?**
  - Stateless authentication, scalable for APIs.
- **Q: How do you protect routes?**
  - Middleware validates token and user before controller logic.
- **Q: Why store weather history in DB if OpenWeather provides data?**
  - For personalized recent searches and user analytics.

## 9. Limitations
- Depends on third-party API availability.
- Free API tier may have request limits.

## 10. Future Scope
- Push/email alerts
- AI-based recommendations
- Multi-language support
