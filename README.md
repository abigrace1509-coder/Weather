# SkyCast – Location-Based Smart Weather Forecast Application

SkyCast is a beginner-friendly, full-stack MERN weather application built for a final-year college project. It includes JWT authentication, location-aware weather search, forecast visualizations, favorites, and weather history.

## Features
- User registration and login with JWT
- Password hashing with bcryptjs
- Protected weather endpoints
- Search weather by city
- Detect weather by current geolocation
- Current weather cards (temperature, condition, humidity, wind, sunrise/sunset, icon)
- 5-day forecast + chart-based temperature/humidity trends
- Save favorite cities
- Search history stored in MongoDB
- Unit switch (°C / °F)

## Tech Stack
- **Frontend:** React.js, Axios, Bootstrap, Recharts
- **Backend:** Node.js, Express.js
- **Database:** MongoDB + Mongoose
- **Auth:** JWT, bcryptjs
- **External API:** OpenWeatherMap API

## Project Structure

```bash
/server
 ├── config/db.js
 ├── controllers/authController.js
 ├── controllers/weatherController.js
 ├── middleware/authMiddleware.js
 ├── models/User.js
 ├── models/WeatherHistory.js
 ├── routes/authRoutes.js
 ├── routes/weatherRoutes.js
 ├── .env.example
 ├── package.json
 └── server.js

/client
 ├── public/index.html
 ├── src/components/Login.jsx
 ├── src/components/Register.jsx
 ├── src/components/Navbar.jsx
 ├── src/components/WeatherCard.jsx
 ├── src/components/Forecast.jsx
 ├── src/pages/Dashboard.jsx
 ├── src/pages/Profile.jsx
 ├── src/services/api.js
 ├── src/context/AuthContext.js
 ├── src/App.js
 ├── src/index.js
 ├── .env.example
 └── package.json
```

## Installation Steps

### 1) Clone and open project
```bash
git clone <your-repo-url>
cd Weather
```

### 2) Setup backend
```bash
cd server
npm install
cp .env.example .env
```
Update `.env`:
- `MONGO_URI`
- `JWT_SECRET`
- `OPENWEATHER_API_KEY`

Example:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/skycast
JWT_SECRET=replace_with_a_strong_secret
OPENWEATHER_API_KEY=your_api_key_here
```

Run backend:
```bash
npm run dev
```

### 3) Setup frontend
```bash
cd ../client
npm install
cp .env.example .env
npm start
```

Frontend: `http://localhost:3000`  
Backend: `http://localhost:5000`

## Quick Run (from project root)

If you prefer starting both frontend and backend from one terminal:

```bash
# from project root
npm install
npm run install-all
npm run dev
```

This uses root scripts to run server and client together.

## Common Issues

- **MongoDB connection error**: ensure MongoDB is running and `MONGO_URI` is correct.
- **401 Unauthorized on weather endpoints**: login first and make sure token is present in `localStorage`.
- **OpenWeather errors**: verify `OPENWEATHER_API_KEY` in `server/.env`.

## API Endpoints

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`

### Weather (protected)
- `GET /api/weather/current?city=Delhi`
- `GET /api/weather/current?lat=12.9&lon=77.5`
- `GET /api/weather/forecast?city=Delhi`
- `POST /api/weather/save`
- `GET /api/weather/history`

### Sample request body
`POST /api/auth/register`
```json
{
  "name": "Asha",
  "email": "asha@example.com",
  "password": "123456"
}
```

`POST /api/weather/save`
```json
{
  "city": "Mumbai"
}
```

## Authentication Flow
1. Register or login.
2. Backend returns JWT token.
3. Frontend stores token in `localStorage`.
4. Axios interceptor automatically sends `Authorization: Bearer <token>`.
5. Protected backend routes validate token in `authMiddleware`.

## Screenshots (placeholders)
- `docs/screenshots/login-page.png`
- `docs/screenshots/dashboard-page.png`
- `docs/screenshots/forecast-graph.png`

## Viva Notes (Quick Explanation)
See [VIVA_NOTES.md](./VIVA_NOTES.md) for project explanation points and common viva questions.

## Future Enhancements
- Dark/light theme toggle
- Email weather alerts
- Admin role management and analytics
- PWA support for offline weather snapshots
