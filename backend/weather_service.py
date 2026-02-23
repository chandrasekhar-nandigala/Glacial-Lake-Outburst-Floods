import requests
from config import OPENWEATHER_API_KEY, FORECAST_DAYS

def get_15_day_forecast(lat, lon):
    url = (
        "https://api.openweathermap.org/data/2.5/forecast"
        f"?lat={lat}&lon={lon}&appid={OPENWEATHER_API_KEY}&units=metric"
    )

    r = requests.get(url, timeout=10)
    r.raise_for_status()
    data = r.json()["list"]

    days = {}

    for item in data:
        day = item["dt_txt"].split(" ")[0]
        if day not in days:
            days[day] = {"temps": [], "rains": []}

        days[day]["temps"].append(item["main"]["temp"])
        days[day]["rains"].append(item.get("rain", {}).get("3h", 0.0))

    forecast = []
    for day in sorted(days.keys())[:FORECAST_DAYS]:
        forecast.append({
            "temp_c": sum(days[day]["temps"]) / len(days[day]["temps"]),
            "rain_mm": sum(days[day]["rains"])
        })

    # Conservative extrapolation to 15 days
    while len(forecast) < FORECAST_DAYS:
        forecast.append(forecast[-1])

    return forecast