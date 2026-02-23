# GLOF Early Warning System — React Frontend

## Project Structure

```
glof-frontend/
├── index.html
├── vite.config.js          ← Proxy: /api → localhost:8000
├── package.json
├── .env.example
└── src/
    ├── main.jsx            ← React entry point
    ├── App.jsx             ← Root component & routing
    ├── index.css           ← Global CSS variables & animations
    ├── api.js              ← API fetch functions
    ├── utils.js            ← Risk level/color helpers
    ├── hooks/
    │   └── useLakesForecast.js   ← Data fetching hook
    └── components/
        ├── Navbar.jsx / .module.css
        ├── Hero.jsx / .module.css
        ├── Dashboard.jsx / .module.css   ← Main live table
        ├── LakeModal.jsx / .module.css   ← Detail view
        ├── Challenge.jsx / .module.css   ← GLOF explainer
        ├── Pipeline.jsx / .module.css    ← Architecture steps
        └── Starfield.jsx                 ← Background animation
```

## Quick Start

### 1. Start the FastAPI Backend

```bash
# From your backend folder
pip install -r requirements.txt

# Make sure data/indian_glacial_lakes.csv exists
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Backend will be live at: http://localhost:8000
Test it: http://localhost:8000/api/lakes/forecast

### 2. Start the React Frontend

```bash
cd glof-frontend
npm install
npm run dev
```

Frontend runs at: http://localhost:3000

### How the connection works

Vite's dev server proxies all `/api/*` requests to `http://localhost:8000`.
No CORS issues, no hardcoded URLs needed in development.

```
Browser → http://localhost:3000/api/lakes/forecast
          ↓ (Vite proxy)
Backend → http://localhost:8000/api/lakes/forecast
```

### 3. Build for Production

```bash
npm run build   # outputs to dist/
```

For production, set your backend URL in `.env`:
```
VITE_API_BASE=https://your-backend-url.com
```

## CSV Format

`data/indian_glacial_lakes.csv` must have these columns:
```
lake_id, name, state, latitude, longitude, area_km2
```

Example:
```csv
lake_id,name,state,latitude,longitude,area_km2
IND-001,Gepang Gath,Himachal Pradesh,32.21,77.45,0.8
IND-002,South Lhonak Lake,Sikkim,27.85,88.22,1.35
```
