import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
} from "chart.js";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip
);

export default function RiskChart({ dailyRisk }) {
  const data = {
    labels: dailyRisk.map((d) => `Day ${d.day}`),
    datasets: [
      {
        label: "GLOF Risk Score",
        data: dailyRisk.map((d) => d.risk_score),
        borderColor: "#00d4ff",
        backgroundColor: "rgba(0,212,255,0.15)",
        fill: true,
        tension: 0.35,
        pointRadius: 4,
      },
    ],
  };

  return (
    <div className="chart-box">
      <h3>15-Day Risk Trend</h3>
      <Line
        data={data}
        options={{
          responsive: true,
          scales: {
            y: { min: 0, max: 1 },
          },
        }}
      />
    </div>
  );
}