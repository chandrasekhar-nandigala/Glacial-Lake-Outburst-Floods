from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime

from lake_inventory import load_lakes
from sentinel_service import fetch_sentinel1_sar
from satellite_features import compute_structural_vulnerability
from weather_service import get_15_day_forecast
from risk_engine import generate_risk_forecast
from uncertainty import estimate_confidence

app = FastAPI(title="GLOF Early Warning Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"status": "running"}

@app.get("/api/lakes/forecast")
def forecast_all_lakes():
    results = []

    for lake in load_lakes():
        try:
            try:
                sar = fetch_sentinel1_sar(
                    lake["latitude"], lake["longitude"]
                )
                structural_vulnerability = compute_structural_vulnerability(
                    sar, lake["area_km2"]
                )
                has_satellite = True
            except:
                structural_vulnerability = min(lake["area_km2"] / 2.0, 0.7)
                has_satellite = False

            lake["structural_vulnerability"] = structural_vulnerability

            forecast = get_15_day_forecast(
                lake["latitude"], lake["longitude"]
            )

            risk = generate_risk_forecast(lake, forecast)
            risk["confidence"] = estimate_confidence(has_satellite, forecast)
            risk["generated_at"] = datetime.utcnow().isoformat() + "Z"

            results.append(risk)

        except Exception as e:
            results.append({
                "lake_id": lake.get("lake_id"),
                "error": str(e)
            })

    return results