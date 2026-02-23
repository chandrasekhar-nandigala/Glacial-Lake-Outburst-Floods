export default function DailyRiskCard({ day }) {
  const getIcon = () => {
    if (day.rain_mm > 5) return "🌧️";
    if (day.temperature_c > 5) return "🌤️";
    if (day.temperature_c > 0) return "☁️";
    return "❄️";
  };

  return (
    <div className={`day-card ${day.risk_level.toLowerCase()}`}>
      <div className="day-header">
        <span className="day-number">Day {day.day}</span>
        <span className="weather-icon">{getIcon()}</span>
      </div>

      <div className="day-info">
        <p>🌡 {day.temperature_c} °C</p>
        <p>🌧 {day.rain_mm} mm</p>
      </div>

      <div className={`risk-label ${day.risk_level.toLowerCase()}`}>
        {day.risk_level}
      </div>
    </div>
  );
}