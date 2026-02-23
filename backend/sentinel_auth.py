import requests
from config import SENTINEL_CLIENT_ID, SENTINEL_CLIENT_SECRET, SENTINEL_TOKEN_URL

_token = None

def get_sentinel_token():
    global _token
    if _token:
        return _token

    r = requests.post(
        SENTINEL_TOKEN_URL,
        data={
            "grant_type": "client_credentials",
            "client_id": SENTINEL_CLIENT_ID,
            "client_secret": SENTINEL_CLIENT_SECRET,
        },
        timeout=10,
    )
    r.raise_for_status()
    _token = r.json()["access_token"]
    return _token