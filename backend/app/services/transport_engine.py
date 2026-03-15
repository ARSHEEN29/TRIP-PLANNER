from .google_maps import google_maps_service
from .rome2rio import rome2rio_service

class TransportEngine:
    def get_best_transport(self, origin_lat, origin_lng, dest_lat, dest_lng):
        # 1. Try Google Maps for real-time transit/walking/driving
        origin = f"{origin_lat},{origin_lng}"
        destination = f"{dest_lat},{dest_lng}"
        
        gmaps_info = google_maps_service.get_directions(origin, destination)
        
        if "error" not in gmaps_info and len(gmaps_info) > 0:
            best_leg = gmaps_info[0]["legs"][0]
            return {
                "distance": best_leg["distance"]["text"],
                "duration": best_leg["duration"]["text"],
                "mode": "transit",
                "options": [
                    {"type": "Metro/Bus", "time": best_leg["duration"]["text"]},
                    {"type": "Taxi", "time": "12 mins"}, # Mocked price/time comparison
                ]
            }
        
        # 2. Fallback to Rome2Rio for long distance or if Gmaps fails
        # rome_info = rome2rio_service.search_routes(...)
        
        return {
            "distance": "Unknown",
            "duration": "20 mins",
            "mode": "Walking",
            "options": [{"type": "Walking", "time": "20 mins"}]
        }

transport_engine = TransportEngine()
