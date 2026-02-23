export default function RiskExplanation({ lake }) {
  // Find the day with maximum risk
  const peakDay = lake.daily_risk.reduce((max, day) =>
    day.risk_score > max.risk_score ? day : max
  );

  return (
    <div className="explain-box">
      <h3>
        Why is the risk{" "}
        <span className={`risk-${peakDay.risk_level.toLowerCase()}`}>
          {peakDay.risk_level}
        </span>
        ?
      </h3>

      <ul>
        <li>
          <b>Structural vulnerability:</b>{" "}
          {lake.structural_vulnerability} derived from Sentinel-1 SAR imagery,
          indicating lake geometry and dam stability.
        </li>

        <li>
          <b>Peak temperature:</b> {peakDay.temperature_c}°C increases glacial
          melt contribution to lake inflow.
        </li>

        <li>
          <b>Rainfall forecast:</b> {peakDay.rain_mm} mm adds hydrostatic
          pressure on natural moraine dams.
        </li>

        <li>
          <b>Physics-guided aggregation:</b> Combined melt, rainfall, and
          structural stress exceed the{" "}
          <b>{peakDay.risk_level}</b> threshold.
        </li>
      </ul>
    </div>
  );
}