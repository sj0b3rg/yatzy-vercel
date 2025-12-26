import { useState } from "react";
import Dice from "../components/Dice";
import ScoreTable from "../components/ScoreTable";
import GameControls from "../components/GameControls";
import { saveGame } from "../utils/storage";

export default function Game(){
  const [dice,setDice]=useState([1,1,1,1,1]);
  const [held,setHeld]=useState([false,false,false,false,false]);
  const [rollsLeft,setRollsLeft]=useState(3);
  const [scores,setScores]=useState({});

  const rollDice=()=>{
    if(rollsLeft===0) return;
    setDice(dice.map((d,i)=>held[i]?d:Math.ceil(Math.random()*6)));
    setRollsLeft(rollsLeft-1);
  }

  const toggleHold=i=>{
    const newHeld=[...held]; newHeld[i]=!newHeld[i]; setHeld(newHeld);
  }

  const endGame=()=>{
    const total=Object.values(scores).reduce((a,b)=>a+(b||0),0);
    saveGame({scores,total,date:Date.now()});
    alert("Spelet slut! Total poäng: "+total);
    setDice([1,1,1,1,1]);
    setHeld([false,false,false,false,false]);
    setRollsLeft(3);
    setScores({});
  }

  return (
    <div>
      <h2>Yatzy</h2>
      <div style={{display:"flex"}}>
        {dice.map((d,i)=> <Dice key={i} value={d} held={held[i]} onClick={()=>toggleHold(i)}/>)}
      </div>
      <GameControls rollDice={rollDice} rollsLeft={rollsLeft}/>
      <ScoreTable dice={dice} scores={scores} setScores={setScores}/>
      <button onClick={endGame}>Avsluta Spel</button>
    </div>
  )
}
