import requests
from ..core.config import settings

class WeatherService:
    BASE_URL = "https://api.openweathermap.org/data/2.5"

    def __init__(self):
        self.api_key = settings.OPEN_WEATHER_MAP_API_KEY

    def get_forecast(self, lat, lon):
        if not self.api_key:
            return {"error": "OpenWeatherMap API key not configured"}
        
        url = f"{self.BASE_URL}/forecast?lat={lat}&lon={lon}&units=metric&appid={self.api_key}"
        response = requests.get(url)
        return response.json()

weather_service = WeatherService()
