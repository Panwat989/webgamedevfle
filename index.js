function uip() {
  uip = document.getElementById("choice").value;
  console.log(uip);
}

function rand() {
  rand = Math.floor((Math.random() * 100) % 3);
  console.log(rand);
}

function uacip() {
  if (uip == rand) {
    console.log("Draw");
  } else if (uip == 0 && rand == 2) {
    console.log("You Win");
  } else if (uip == 1 && rand == 0) {
    console.log("You Win");
  } else if (uip == 2 && rand == 1) {
    console.log("You Win");
  } else {
    console.log("You Lose");
  }
}

function play() {
  uip = parseInt(document.getElementById("choice").value, 10);
  console.log(uip);
 
  rand = Math.floor((Math.random() * 100) % 3);
  console.log(rand);
 
  if (uip == rand) {
    console.log("Draw");
  } else if (uip == 0 && rand == 2) {
    console.log("You Win");
  } else if (uip == 1 && rand == 0) {
    console.log("You Win");
  } else if (uip == 2 && rand == 1) {
    console.log("You Win");
  } else {
    console.log("You Lose");
  }
  
  console.log(resultText);
  document.getElementById("result").innerHTML = resultText;
}