# AI Trip Planner 🌍

A production-ready AI-powered travel assistant that creates personalized day-by-day itineraries.

## Tech Stack
- **Frontend**: React (Vite), Tailwind CSS, Framer Motion, Google Maps API
- **Backend**: FastAPI, SQLAlchemy, JWT, Itinerary Engine
- **Database**: PostgreSQL
- **APIs**: Google Maps, OpenTripMap, OpenWeatherMap, Rome2Rio

## Features
- **Smart Itinerary Engine**: Clusters attractions and optimizes travel time.
- **Dynamic Timeline**: Day-by-day visualization of activities.
- **Interactive Maps**: Real-time markers and route visualization.
- **Transport Suggestions**: Metro, Taxi, and Walking options.
- **Weather Alerts**: Forecast-aware planning.

## Getting Started

### Prerequisites
- Node.js & npm
- Python 3.11+
- PostgreSQL
- API Keys: Google Maps, OpenTripMap

### Installation

1. **Clone the project**
   ```bash
   git clone <repo-url>
   cd trip-planner
   ```

2. **Backend Setup**
   ```bash
   cd backend
   pip install -r requirements.txt
   # Setup .env with DATABASE_URL and API keys
   uvicorn app.main:app --reload
   ```

3. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   # Setup .env with VITE_GOOGLE_MAPS_API_KEY
   npm run dev
   ```

### Running with Docker
```bash
docker-compose up --build
```

## Environment Variables
Create a `.env` file in the root:
```env
GOOGLE_MAPS_API_KEY=your_key
OPEN_TRIP_MAP_API_KEY=your_key
OPEN_WEATHER_MAP_API_KEY=your_key
ROME2RIO_API_KEY=your_key
```
