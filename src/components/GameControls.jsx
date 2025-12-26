export default function GameControls({rollDice,rollsLeft}) {
  return (
    <div>
      <button onClick={rollDice} disabled={rollsLeft===0}>Kasta Tärningar ({rollsLeft} kvar)</button>
    </div>
  )
}
