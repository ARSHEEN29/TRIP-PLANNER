import googlemaps
from ..core.config import settings

class GoogleMapsService:
    def __init__(self):
        self.client = googlemaps.Client(key=settings.GOOGLE_MAPS_API_KEY) if settings.GOOGLE_MAPS_API_KEY else None

    def get_directions(self, origin, destination, mode="transit"):
        if not self.client:
            return {"error": "Google Maps API key not configured"}
        
        try:
            directions_result = self.client.directions(
                origin, 
                destination, 
                mode=mode,
                departure_time="now"
            )
            return directions_result
        except Exception as e:
            return {"error": str(e)}

    def get_distance_matrix(self, origins, destinations, mode="transit"):
        if not self.client:
            return {"error": "Google Maps API key not configured"}
        
        try:
            matrix = self.client.distance_matrix(origins, destinations, mode=mode)
            return matrix
        except Exception as e:
            return {"error": str(e)}

google_maps_service = GoogleMapsService()
