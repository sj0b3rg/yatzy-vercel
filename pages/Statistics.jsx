import { getStats } from "../utils/storage";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

// Registrera Chart.js-komponenter
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function StatisticsPage() {
  const games = getStats();

  // Skapa labels och data för diagram
  const labels = games.map((g, i) => `Match ${i + 1}`);
  const totalScores = games.map(g => g.total);

  const data = {
    labels,
    datasets: [
      {
        label: "Poäng",
        data: totalScores,
        borderColor: "#4caf50",
        backgroundColor: "rgba(76, 175, 80, 0.2)",
        fill: true,
      },
    ],
  };

  const average =
    games.length > 0
      ? Math.round(totalScores.reduce((a, b) => a + b, 0) / games.length)
      : 0;

  // Räkna antal Yatzy
  const totalYatzy = games.reduce((count, g) => {
    const yatzyCount = Object.values(g.scores).filter(v => v === 50).length;
    return count + yatzyCount;
  }, 0);

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "auto" }}>
      <h2>Statistik</h2>
      <div style={{ marginBottom: "20px" }}>
        <p>Antal spel: {games.length}</p>
        <p>Snittpoäng: {average}</p>
        <p>Totalt antal Yatzy: {totalYatzy}</p>
      </div>
      {games.length > 0 ? (
        <Line data={data} />
      ) : (
        <p>Inga spel registrerade ännu.</p>
      )}
    </div>
  );
}
