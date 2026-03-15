import requests
from ..core.config import settings

class Rome2RioService:
    BASE_URL = "https://rome2rio1.p.rapidapi.com" # Example for RapidAPI version or direct

    def __init__(self):
        self.api_key = settings.ROME2RIO_API_KEY

    def search_routes(self, o_name, d_name):
        if not self.api_key:
            return {"error": "Rome2Rio API key not configured"}
        
        # This is a placeholder for the actual API call structure which varies by provider
        # Assuming RapidsAPI or direct implementation
        url = f"{self.BASE_URL}/search?oName={o_name}&dName={d_name}"
        headers = {"X-RapidAPI-Key": self.api_key}
        response = requests.get(url, headers=headers)
        return response.json()

rome2rio_service = Rome2RioService()
