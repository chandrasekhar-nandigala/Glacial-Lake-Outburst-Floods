import numpy as np
from PIL import Image
import io

def compute_structural_vulnerability(image_bytes, fallback_area_km2):
    """
    Estimate vulnerability using SAR-derived water extent.
    Returns value between 0.2 and 0.9
    """
    try:
        img = Image.open(io.BytesIO(image_bytes)).convert("L")
        arr = np.array(img)

        water_mask = arr < 40
        water_pixels = water_mask.sum()

        pixel_area_km2 = 0.0001
        lake_area = water_pixels * pixel_area_km2

        # Normalize vulnerability
        vulnerability = min(max(lake_area / 2.0, 0.2), 0.9)
        return round(vulnerability, 2)

    except Exception:
        return min(max(fallback_area_km2 / 2.0, 0.3), 0.7)