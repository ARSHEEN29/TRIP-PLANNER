from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from ..models.trip import Trip
from ..models.itinerary import Itinerary
from ..schemas.trip import TripCreate, Trip as TripSchema, FullItinerary
from ..itinerary_engine.engine import itinerary_engine
from .auth import router as auth_router # Just for reference, we'll use a dependency for user

router = APIRouter()

# Mock get_current_user for now or implement properly
def get_current_user_id():
    return 1 # TODO: Connect to JWT auth

@router.post("/generate", response_model=FullItinerary)
def generate_trip(trip_in: TripCreate, db: Session = Depends(get_db)):
    user_id = get_current_user_id()
    
    # 1. Create Trip Record
    new_trip = Trip(
        user_id=user_id,
        destination=trip_in.destination,
        start_date=trip_in.start_date,
        end_date=trip_in.end_date,
        budget=trip_in.budget,
        interests=trip_in.interests,
        travel_type=trip_in.travel_type
    )
    db.add(new_trip)
    db.commit()
    db.refresh(new_trip)

    # 2. Run Itinerary Engine
    duration = (trip_in.end_date - trip_in.start_date).days + 1
    days_data = itinerary_engine.generate_itinerary(trip_in.destination, duration, trip_in.interests)

    # 3. Save Itinerary to DB (Simplified for now)
    # In a full version, we'd iterate and create Itinerary objects
    
    return {"trip_id": new_trip.id, "days": days_data}

@router.get("/my-trips", response_model=List[TripSchema])
def get_my_trips(db: Session = Depends(get_db)):
    user_id = get_current_user_id()
    return db.query(Trip).filter(Trip.user_id == user_id).all()
