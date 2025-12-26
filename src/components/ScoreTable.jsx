import { calculateScore } from "../utils/scoreLogic";

export default function ScoreTable({dice,scores,setScores}){
  const categories=["ones","twos","threes","fours","fives","sixes","threeOfKind","fourOfKind","fullHouse","smallStraight","largeStraight","yatzy","chance"];
  
  const handleSelect=cat=>{
    const value=calculateScore(dice,cat);
    setScores({...scores,[cat]:value});
  }

  return (
    <table>
      <tbody>
        {categories.map(cat=>(
          <tr key={cat} onClick={()=>handleSelect(cat)} style={{cursor:"pointer"}}>
            <td>{cat}</td>
            <td>{scores[cat]??"-"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
