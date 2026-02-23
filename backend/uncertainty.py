def estimate_confidence(has_satellite, forecast):
    """
    Confidence decreases without satellite and with volatile forecast
    """
    base = 0.8 if has_satellite else 0.6

    temps = [d["temp_c"] for d in forecast]
    variability = max(temps) - min(temps)

    penalty = min(variability / 20.0, 0.3)
    return round(max(0.4, base - penalty), 2)