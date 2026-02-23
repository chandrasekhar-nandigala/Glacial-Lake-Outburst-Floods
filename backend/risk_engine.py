from typing import Dict, List

# --------------------------------------------------
# 1. Melt factor based on temperature (PHYSICS)
# --------------------------------------------------
def melt_factor(temp_c: float) -> float:
    """
    Only temperatures above 0°C contribute to melt.
    Normalized between 0 and 1.
    """
    if temp_c <= 0:
        return 0.0
    return min(temp_c / 10.0, 1.0)


# --------------------------------------------------
# 2. Rainfall pressure factor
# --------------------------------------------------
def rainfall_factor(rain_mm: float) -> float:
    """
    Rainfall increases hydrostatic pressure.
    """
    if rain_mm <= 0:
        return 0.0
    return min(rain_mm / 50.0, 1.0)


# --------------------------------------------------
# 3. Risk score computation (WEIGHTED, NOT MULTIPLY)
# --------------------------------------------------
def compute_risk_score(
    structural_vulnerability: float,
    temp_c: float,
    rain_mm: float,
    region: str
) -> float:
    """
    Physics-guided weighted risk aggregation.
    """

    melt = melt_factor(temp_c)
    rain = rainfall_factor(rain_mm)

    # Regional weight tuning
    if region in ["Ladakh"]:
        w_struct, w_melt, w_rain = 0.6, 0.25, 0.15
    elif region in ["Sikkim"]:
        w_struct, w_melt, w_rain = 0.45, 0.35, 0.20
    else:  # Uttarakhand, Himachal, J&K
        w_struct, w_melt, w_rain = 0.5, 0.3, 0.2

    risk = (
        w_struct * structural_vulnerability +
        w_melt * melt +
        w_rain * rain
    )

    return round(min(max(risk, 0.0), 1.0), 2)


# --------------------------------------------------
# 4. Risk label mapping
# --------------------------------------------------
def risk_level(score: float) -> str:
    if score < 0.25:
        return "SAFE"
    elif score < 0.5:
        return "WATCH"
    elif score < 0.75:
        return "WARNING"
    else:
        return "EMERGENCY"


# --------------------------------------------------
# 5. Generate 15-day risk forecast for a lake
# --------------------------------------------------
def generate_risk_forecast(
    lake: Dict,
    weather_forecast: List[Dict]
) -> Dict:

    daily_risk = []

    for i, day in enumerate(weather_forecast, start=1):
        score = compute_risk_score(
            structural_vulnerability=lake["structural_vulnerability"],
            temp_c=day["temp_c"],
            rain_mm=day["rain_mm"],
            region=lake["state"]
        )

        daily_risk.append({
            "day": i,
            "temperature_c": day["temp_c"],
            "rain_mm": day["rain_mm"],
            "risk_score": score,
            "risk_level": risk_level(score)
        })

    # Trend analysis
    scores = [d["risk_score"] for d in daily_risk]
    if max(scores) - min(scores) > 0.3:
        trend = "INCREASING"
    else:
        trend = "STABLE"

    confidence = round(
        0.6 + (0.4 * (1 - abs(max(scores) - min(scores)))), 2
    )

    return {
        "lake_id": lake["lake_id"],
        "name": lake["name"],
        "state": lake["state"],
        "structural_vulnerability": lake["structural_vulnerability"],
        "prediction_horizon_days": len(daily_risk),
        "trend": trend,
        "confidence": confidence,
        "daily_risk": daily_risk
    }