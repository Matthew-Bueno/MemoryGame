const emotions = [
  ["😀", "😍", "🤩", "🤔"],
  ["😂", "😎", "😍", "🥲"],
  ["🥲", "🤔", "😭", "😀"],
  ["😎", "😂", "🤩", "😭"],
];

// global var
let firstCell = null; //stores the first click td element
let firstRow = -1;
let firstCol = -1;
let matches = 0;
let attempts = 0;

function playGame() {
  let html = "<table>";

  for (let i = 0; i < emotions.length; i++) {
    html += "<tr>";

    for (let j = 0; j < emotions.length; j++) {
      html += ` <td onclick = "cellClicked(this, ${i}, ${j})">?</td>`;
    }
    html += "</tr>";
  }
  html += "</table>";
  document.getElementById("grid").innerHTML = html;
  // Reset counters/state
  firstCell = null;
  firstRow = -1;
  firstCol = -1;
  matches = 0;
  attempts = 0;
  displayStats();
  document.getElementById("message").innerHTML = "";
}

function cellClicked(cell, row, col) {
  if (cell.innerHTML !== "?") {
    return;
  }
  cell.innerHTML = emotions[row][col];

  if (firstRow === -1) {
    firstCell = cell;
    firstRow = row;
    firstCol = col;
    console.log(firstCell, firstRow, firstCol);
    document.getElementById("message").innerHTML = "";
  } else {
    //second click
    attempts++;
    if (emotions[firstRow][firstCol] === emotions[row][col]) {
      // match - leave both revealed
      matches++;
      document.getElementById("message").innerHTML = "✅ Match Found!";
    } else {
      //No matc Found - try again
      firstCell.innerHTML = "?";
      cell.innerHTML = "?";
      document.getElementById("message").innerHTML = "❌ Try Again";
    }
    // Reset for next turn
    firstCell = null;
     firstRow = -1;
    firstCol = -1;
    displayStats();
  }
}

function displayStats() {
  document.getElementById("stats").innerHTML =
    `Matches: ${matches} | Attempts: ${attempts}`;
}