export default function Dice({value, held, onClick}){
  return (
    <div 
      onClick={onClick} 
      style={{
        width:"50px",height:"50px",
        border:"2px solid black",
        borderRadius:"8px",
        background:held?"#f0a":"#fff",
        display:"flex",alignItems:"center",justifyContent:"center",
        margin:"5px",cursor:"pointer"
      }}>
      {value}
    </div>
  )
}
