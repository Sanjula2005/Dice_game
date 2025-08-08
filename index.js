function rollDice() {
  var r1 = Math.floor(Math.random() * 6) + 1;
  var r2 = Math.floor(Math.random() * 6) + 1;

  document.querySelector(".img1").setAttribute("src", "images/dice" + r1 + ".png");
  document.querySelector(".img2").setAttribute("src", "images/dice" + r2+ ".png");

  if(r1>r2) document.querySelector("h1").innerHTML="Player 1 wins!";
  else if(r2>r1) document.querySelector("h1").innerHTML="Player 2 wins!";
  else document.querySelector("h1").innerHTML="It's a draw!!";
}
rollDice()
