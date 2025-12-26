import { useState } from "react";
import Game from "./pages/Game";
import StatisticsPage from "./pages/StatisticsPage";

export default function App(){
  const [page,setPage]=useState("game");
  return (
    <div>
      <button onClick={()=>setPage("game")}>Spela</button>
      <button onClick={()=>setPage("stats")}>Statistik</button>
      {page==="game"?<Game/>:<StatisticsPage/>}
    </div>
  )
}
