from pydantic import BaseModel
from datetime import date
from typing import List, Optional

class TripBase(BaseModel):
    destination: str
    start_date: date
    end_date: date
    budget: str
    interests: List[str]
    travel_type: str

class TripCreate(TripBase):
    pass

class Trip(TripBase):
    id: int
    user_id: int

    class Config:
        from_attributes = True

class ItineraryActivity(BaseModel):
    time: str
    place: str
    duration: str
    transport: Optional[str] = None
    description: Optional[str] = None
    lat: Optional[float] = None
    lng: Optional[float] = None

class DayItinerary(BaseModel):
    day: int
    activities: List[ItineraryActivity]

class FullItinerary(BaseModel):
    trip_id: int
    days: List[DayItinerary]
