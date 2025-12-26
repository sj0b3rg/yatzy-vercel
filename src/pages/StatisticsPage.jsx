import { getStats } from "../utils/storage";
import { Line } from "react-chartjs-2";

export default function StatisticsPage(){
  const games=getStats();
  const totalScores=games.map(g=>g.total);
  const labels=games.map((g,i)=>`Match ${i+1}`);

  const data={
    labels,
    datasets:[{
      label:"Poäng",
      data:totalScores,
      borderColor:"#4caf50",
      fill:false,
    }]
  }

  const average=Math.round(totalScores.reduce((a,b)=>a+b,0)/(totalScores.length||1));

  return (
    <div>
      <h2>Statistik</h2>
      <p>Antal spel: {games.length}</p>
      <p>Snittpoäng: {average}</p>
      <Line data={data}/>
    </div>
  )
}
