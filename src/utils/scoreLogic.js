export function calculateScore(dice, category) {
  switch(category) {
    case "ones": return dice.filter(d=>d===1).length;
    case "twos": return dice.filter(d=>d===2).length*2;
    case "threes": return dice.filter(d=>d===3).length*3;
    case "fours": return dice.filter(d=>d===4).length*4;
    case "fives": return dice.filter(d=>d===5).length*5;
    case "sixes": return dice.filter(d=>d===6).length*6;
    case "threeOfKind": return hasOfKind(dice,3)?sum(dice):0;
    case "fourOfKind": return hasOfKind(dice,4)?sum(dice):0;
    case "fullHouse": return isFullHouse(dice)?25:0;
    case "smallStraight": return isSmallStraight(dice)?30:0;
    case "largeStraight": return isLargeStraight(dice)?40:0;
    case "yatzy": return dice.every(d=>d===dice[0])?50:0;
    case "chance": return sum(dice);
    default: return 0;
  }
}

function sum(dice){ return dice.reduce((a,b)=>a+b,0); }
function hasOfKind(dice,n){return Object.values(count(dice)).some(v=>v>=n);}
function count(dice){return dice.reduce((a,d)=>{a[d]=(a[d]||0)+1;return a},{})}
function isFullHouse(d){const c=Object.values(count(d));return c.includes(3)&&c.includes(2);}
function isSmallStraight(d){const s=[1,2,3,4,5];return s.every(n=>d.includes(n));}
function isLargeStraight(d){const s=[2,3,4,5,6];return s.every(n=>d.includes(n));}
