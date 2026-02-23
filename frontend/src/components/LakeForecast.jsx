import RiskChart from "./RiskChart";
import RiskExplanation from "./RiskExplanation";
import DailyRiskCard from "./DailyRiskCard";

export default function LakeForecast({ lake }) {
  return (
    <section className="lake-forecast">
      <div className="lake-header">
        <h2>{lake.name}</h2>
        <span className="state">{lake.state}</span>
        <span className={`badge ${lake.trend.toLowerCase()}`}>
          {lake.trend}
        </span>
      </div>

      {/* Graph */}
      <RiskChart dailyRisk={lake.daily_risk} />

      {/* Why this risk */}
      <RiskExplanation lake={lake} />

      {/* Daily cards */}
      <div className="daily-grid">
        {lake.daily_risk.map(day => (
          <DailyRiskCard key={day.day} day={day} />
        ))}
      </div>
    </section>
  );
}