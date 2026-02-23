from pydantic import BaseModel


class SatelliteData(BaseModel):
    image_base64: str
    acquired_at: str


class WeatherData(BaseModel):
    temperature: float
    humidity: int
    rain_1h: float
    weather: str


class MonitorResponse(BaseModel):
    satellite: SatelliteData
    weather: WeatherData
    last_updated: str