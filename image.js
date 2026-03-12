const albums = [
  [
    "images/WishYouWereHere.png",
    "images/AtomHeartMother.webp",
    "images/DarkSideOfTheMoon.png",
    "images/Animals.jpg",
  ],
  [
    "images/DarkSideOfTheMoon.png",
    "images/Meddle.jpg",
    "images/MomentrayLapseOfReason.jpg",
    "images/AtomHeartMother.webp",
  ],
  [
    "images/TheFinalCut.jpg",
    "images/TheWall.jpg",
    "images/WishYouWereHere.png",
    "images/TheWall.jpg",
  ],
  [
    "images/MomentrayLapseOfReason.jpg",
    "images/Animals.jpg",
    "images/TheFinalCut.jpg",
    "images/Meddle.jpg",
  ],
];

//global variables

let firstCell = null; //stores the firts click <td> element
let firstRow = -1;
let firstCol = -1;
let matches = 0
let attempts = 0

function playGame() {
  let html = `<table border="1">`;
  for (let i = 0; i < albums.length; i++) {
    html += `<tr>`;
    for (let j = 0; j < albums[i].length; j++) {
      html += `<td  onclick= "cellClicked(this, ${i},${j})" >?</td>`;
    }
    html += `</tr>`;
  }
  html += `</table>`;
  document.getElementById("grid").innerHTML = html;
  firstCell = null;
  firstRow = -1;
  firstCol = -1;
  //document.getElementById('grid').innerHTML = ""
}

// function display(){
//     let displayHTML=document.getElementById('grid')
//     let html = `<table border="1">`

//     for(let i=0; i<albums.length; i++){
//         html+=`<tr>`
//         for (let j=0; j<albums.length; j++){
//             html+=`<td id="cell-${i}-${j}">
//             <button onclick="handleOption(${[i],[j]})">${albums[i],[j]}</button>
//             </td>`
//         }
//         html+=`</tr>`
//     }
//     html+=`</table>`
//     displayHTML.innerHTML=html
// }

function cellClicked(cell, row, col) {
  if (cell.innerHTML !== "?") {
    return;
  }
  cell.innerHTML = `<img src="${albums[row][col]}">`;

  if (firstRow === -1) {
    //first click
    firstCell = cell;
    firstRow = row;
    firstCol = col;
  } else {
    //second click
    attempts++
    if (albums[firstRow][firstCol] === albums[row][col]) {
      //match - leave both revealed
      matches++
      document.getElementById("message").innerHTML = "Match Found!";
    } else {
      firstCell.innerHTML = "?";
      cell.innerHTML = "?";
      document.getElementById("message").innerHTML = "Try Again!";
    }
    firstCell = null;
    firstRow = -1;
    firstCol = -1;

    displayStats()
  }
}

function displayStats(){
    document.getElementById("stats").innerHTML = `Matches: ${matches} | Attempts: ${attempts}`
}

/* display() */
