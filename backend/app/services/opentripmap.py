import requests
from ..core.config import settings

class OpenTripMapService:
    BASE_URL = "https://api.opentripmap.com/0.1/en"

    def __init__(self):
        self.api_key = settings.OPEN_TRIP_MAP_API_KEY

    def get_places_by_name(self, name):
        if not self.api_key:
            return {"error": "OpenTripMap API key not configured"}
        
        url = f"{self.BASE_URL}/places/geoname?name={name}&apikey={self.api_key}"
        response = requests.get(url)
        return response.json()

    def get_interesting_places(self, lon, lat, radius=1000, kinds="interesting_places", limit=50):
        if not self.api_key:
            return {"error": "OpenTripMap API key not configured"}
        
        url = (f"{self.BASE_URL}/places/radius?radius={radius}&lon={lon}&lat={lat}"
               f"&kinds={kinds}&limit={limit}&format=json&apikey={self.api_key}")
        response = requests.get(url)
        return response.json()

    def get_place_details(self, xid):
        if not self.api_key:
            return {"error": "OpenTripMap API key not configured"}
        
        url = f"{self.BASE_URL}/places/xid/{xid}?apikey={self.api_key}"
        response = requests.get(url)
        return response.json()

opentripmap_service = OpenTripMapService()
