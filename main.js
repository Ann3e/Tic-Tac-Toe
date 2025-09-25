let cell = document.querySelectorAll('.cell');
// let board = document.querySelectorAll('.board');

let reset= document.querySelector("#reset-btn");
let msg= document.querySelector(".msg-container");

let currentPlayer='X';
let cross=true; //for alternate turn
let gameOver = false;

let winningCombinations = [
  [0,1,2], [3,4,5], [6,7,8], // rows
  [0,3,6], [1,4,7], [2,5,8], // columns
  [0,4,8], [2,4,6]           // diagonals
];


reset.addEventListener("click",()=>{
    cell.forEach(box => {
        box.textContent="";
        box.className = "cell";           // <-- THIS LINE resets all classes
    });
    currentPlayer='X';
    cross=true;
    gameOver = false;
    msg.classList.add("hide"); // hide the message
})

const disableCells=()=>{
    // for(let c of cell){
    //     c.disabled= true;
    // Only works on form elements like <button>, <input>, <textarea>.
    // }
    gameOver = true;

}
cell.forEach(box => {
    box.addEventListener("click",()=>{
        if(gameOver || box.textContent!="") return;
        box.textContent = currentPlayer;// add class for color
        //adds class so now its div class="cell X" useful if u wanna do different colour for x and o
        box.classList.add(currentPlayer);
        cross=!cross;
        currentPlayer=cross?"X":"O";
        checkWinner()
    })
});

const showResults = (winner)=> {
    if(winner) msg.textContent= `Congratulations ${winner} !!!`;
    else msg.textContent= `Its a draw!!!`;
    msg.classList.remove("hide"); 
}

const checkWinner = () => {
    let winnerFound = false;
  for (let combo of winningCombinations) {
    let [a, b, c] = combo;

    // check textContent of cells
    if (
      cell[a].textContent &&
      cell[a].textContent === cell[b].textContent &&
      cell[a].textContent === cell[c].textContent
    ) {
        winnerFound = true;

      console.log(cell[a].textContent + " wins!");
      
      //game ends no further chance to anyone
      disableCells();
      showResults(cell[a].textContent);
      break;
    }
  }

  if (!winnerFound && [...cell].every(c => c.textContent !== "")) {
    console.log("It's a draw!");
    showResults();
  }
};
