// Getters 
let titleScreen = document.getElementById("titleScreen");
let startButton = document.getElementById("startButton");


let clueBox = document.getElementById("clue");
let clueList = document.getElementById("clueList");
let accuseButton = document.getElementById("accuseButton")

let objective = document.get.ElementById("objective");
let actionLabel = document.get.ElementById("actionLabel");

let characters = document.querySelectorAll(".npc");

// Variables 

let gameStarted = false;
let clues = []
let currentCharacter = null;
let imposter = "red";

// Game Start 
 startButton.addEventListener("Click", function() {

   gameStarted = true;
   titleScreen.style.display = "none";
   objective.textContent = "Find the imposter! Talk to the crew."; 
 });

// Interaction 

Characters.forEach(function(character) {
  
  character.addEventListener("click", function() {
    if(gameStarted === false) {
      return;
    }

    console.log("You click on" + character.id);
  });

});

character.forEach(function(character) {
character.addEventListener("mouse enter", function() {

  if (gameStarted === false) {
    return 
  }
actionLabel.textContent = "Talk to" + character.id;
actionLabel.classList.remove("hidden");
});

  character.addEventListener("mouse leave", function() {
    actionLabel.classList.add("hidden");
  });
  
});

// Clues 

function addClue(newClue) {
  if (clues.includes(newClue)) {
    return;
  }

  clues.push(newClue);
  let listItem = document.createElement("li");
  listitem.textContent = newClue;
  clueList.appendChild(listitem);

}


