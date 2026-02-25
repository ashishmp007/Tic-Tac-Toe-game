let boxes = document.querySelectorAll(".box");
let resetButton = document.querySelector("#reset-game");
let newGameButton = document.querySelector("#new-game");
let messageContainer = document.querySelector(".message-container");
let message = document.querySelector("#message");

let turnO = true;
let count = 0;
let isWinner = false;

const winpatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
const resetGame = () => {
  turnO = true;
  count = 0;
  isWinner = false;
  enablebuttons();
  messageContainer.classList.add("hide");
};
boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnO) {
      //playerO
      box.innerText = "O";
      turnO = false;
    } else {
      //playerX
      box.innerText = "X";
      turnO = true;
    }
    box.disabled = true;
    count++;
    checkwin();
  });
});
const disablebuttons = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};
const enablebuttons = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};
const showWinner = (winner) => {
  showWinner.isWinner = true;
  message.innerText = winner + " wins!";
  messageContainer.classList.remove("hide");
  disablebuttons();
};
const showDraw = () => {
  message.innerText = "It's a draw!";
  messageContainer.classList.remove("hide");
  disablebuttons();
};
const checkwin = () => {
  for (let pattern of winpatterns) {
    let pos1val = boxes[pattern[0]].innerText;
    let pos2val = boxes[pattern[1]].innerText;
    let pos3val = boxes[pattern[2]].innerText;

    if (pos1val != "" && pos2val != "" && pos3val != "") {
      if (pos1val == pos2val && pos2val == pos3val) {
        showWinner(pos1val);
        return;
      }
    }
  }
  if (count == 9 && !isWinner) {
    showDraw();
  }
};
newGameButton.addEventListener("click", resetGame);
resetButton.addEventListener("click", resetGame);
