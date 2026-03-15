-- Database Schema for AI Trip Planner

-- Users Table
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Trips Table
CREATE TABLE IF NOT EXISTS trips (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    destination VARCHAR(255) NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    budget VARCHAR(50),
    interests TEXT[], -- Array of interests
    travel_type VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Places Table (Cache for attraction details)
CREATE TABLE IF NOT EXISTS places (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    rating DECIMAL(3, 2),
    latitude DOUBLE PRECISION,
    longitude DOUBLE PRECISION,
    category VARCHAR(100),
    description TEXT,
    address TEXT,
    photo_url TEXT,
    opening_hours JSONB,
    ticket_price VARCHAR(100),
    duration_minutes INTEGER DEFAULT 60
);

-- Itinerary Table
CREATE TABLE IF NOT EXISTS itinerary (
    id SERIAL PRIMARY KEY,
    trip_id INTEGER REFERENCES trips(id) ON DELETE CASCADE,
    day INTEGER NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    activity VARCHAR(255) NOT NULL,
    location_id INTEGER REFERENCES places(id),
    transport_mode VARCHAR(100),
    transport_details JSONB,
    recommendations TEXT[]
);

-- Indexing for performance
CREATE INDEX idx_user_trips ON trips(user_id);
CREATE INDEX idx_trip_itinerary ON itinerary(trip_id);
