from datetime import time, timedelta, datetime
from typing import List, Optional
import math
from pydantic import BaseModel
from ..services.opentripmap import opentripmap_service
from ..services.google_maps import google_maps_service

class ItineraryActivity(BaseModel):
    time: str
    place: str
    duration: str
    transport: Optional[str] = None
    description: Optional[str] = None
    lat: Optional[float] = None
    lng: Optional[float] = None

class ItineraryEngine:
    def __init__(self):
        pass

    def generate_itinerary(self, destination: str, days: int, interests: List[str]):
        # 1. Get destination coordinates
        geo_data = opentripmap_service.get_places_by_name(destination)
        if "error" in geo_data:
            return geo_data
        
        lat = geo_data.get("lat")
        lon = geo_data.get("lon")

        # 2. Fetch attractions based on interests
        # Mapping interests to OpenTripMap kinds
        kinds_map = {
            "nature": "nature_reserves,beaches",
            "culture": "museums,historic_architecture",
            "food": "cafes,restaurants",
            "nightlife": "nightclubs,bars",
            "shopping": "shops",
            "adventure": "sport"
        }
        kinds = ",".join([kinds_map.get(i.lower(), "interesting_places") for i in interests])
        
        attractions = opentripmap_service.get_interesting_places(lon, lat, radius=5000, kinds=kinds)
        
        if not attractions:
            # Fallback to general interesting places
            attractions = opentripmap_service.get_interesting_places(lon, lat, radius=10000)

        # 3. Simple clustering algorithm (K-means style or basic proximity)
        # For simplicity in this v1, we'll sort by rating/popularity and group by distance
        ranked_attractions = sorted(attractions, key=lambda x: x.get("rate", 0), reverse=True)
        
        # Limit attractions to avoid overwhelming the itinerary (e.g., 4 per day)
        total_needed = days * 4
        selected_attractions = ranked_attractions[:total_needed]

        # 4. Distribute attractions over days
        # We can use a simple spatial partitioning: divide the set into N groups
        itinerary_days = []
        for i in range(days):
            day_attractions = selected_attractions[i::days]
            itinerary_days.append(self._create_day_schedule(i + 1, day_attractions))

        return itinerary_days

    def _create_day_schedule(self, day_num, attractions):
        activities = []
        start_time = datetime.combine(date.today(), time(9, 0)) # Start at 9 AM
        
        for idx, attr in enumerate(attractions):
            # Fetch full details for the attraction
            details = opentripmap_service.get_place_details(attr.get("xid"))
            
            # Estimate duration (default 2 hours for landmarks, 1 for cafes)
            duration = 120 if "museums" in attr.get("kinds", "") else 60
            
            end_time = start_time + timedelta(minutes=duration)
            
            activity = {
                "time": start_time.strftime("%I:%M %p"),
                "place": attr.get("name") or "Unknown Attraction",
                "duration": f"{duration // 60} hours",
                "transport": "Walking" if idx == 0 else "Metro/Taxi",
                "description": details.get("info", {}).get("descr", "No description available"),
                "lat": attr.get("point", {}).get("lat"),
                "lng": attr.get("point", {}).get("lon")
            }
            activities.append(activity)
            
            # Add travel time (30 mins buffer)
            start_time = end_time + timedelta(minutes=30)
            
            if start_time.hour >= 20: # Stop at 8 PM
                break

        return {"day": day_num, "activities": activities}

itinerary_engine = ItineraryEngine()
