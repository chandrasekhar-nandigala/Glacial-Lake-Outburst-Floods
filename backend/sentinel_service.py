import requests
from sentinel_auth import get_sentinel_token
from config import SENTINEL_PROCESS_URL

def fetch_sentinel1_sar(lat, lon):
    token = get_sentinel_token()

    evalscript = """
    //VERSION=3
    function setup() {
      return { input:["VV"], output:{ bands:1 } };
    }
    function evaluatePixel(s){ return [s.VV]; }
    """

    payload = {
        "input": {
            "bounds": {
                "bbox": [lon-0.01, lat-0.01, lon+0.01, lat+0.01]
            },
            "data": [{
                "type": "sentinel-1-grd",
                "dataFilter": {
                    "timeRange": {
                        "from": "2025-01-01T00:00:00Z",
                        "to": "2026-12-31T23:59:59Z"
                    }
                }
            }]
        },
        "output": {
            "width": 256,
            "height": 256,
            "responses": [{
                "identifier": "default",
                "format": {"type": "image/png"}
            }]
        },
        "evalscript": evalscript
    }

    r = requests.post(
        SENTINEL_PROCESS_URL,
        headers={"Authorization": f"Bearer {token}"},
        json=payload,
        timeout=30,
    )
    r.raise_for_status()
    return r.content  # PNG bytes