export function saveGame(result){
  const games=JSON.parse(localStorage.getItem("games")||"[]");
  games.push(result);
  localStorage.setItem("games",JSON.stringify(games));
}

export function getStats(){return JSON.parse(localStorage.getItem("games")||"[]");}
