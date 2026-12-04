 // Getters 
let titleScreen = document.getElementById("titleScreen");
let startButton = document.getElementById("startButton");


let clueBox = document.getElementById("clue");
let clueList = document.getElementById("clueList");
let accuseButton = document.getElementById("accuseButton")

let objective = document.getElementById("objective");
let actionLabel = document.getElementById("actionLabel");

let dialogueBox = document.getElementById("dialogueBox");
let characterName = document.getElementById("characterName");
let dialogueText = document.getElementById("dialogueText");
let questionButtons = document.getElementById("questionButtons");
let closeDialogue = document.getElementById("closeDialogue");

let characters = document.querySelectorAll(".npc");

// Variables 

let gameStarted = false;
let clues = []
let currentCharacter = null;
let imposter = "red";

let characterRooms = {
    pink: "cafeteria",
    orange: "storage",
    yellow: "electrical",
    blue: "admin",
    red: "security"
};

let unlockedRooms = ["cafeteria"];
let talkedTo = [];
let questionsAsked = {};

let dialogue = {

 
 pink: {
        name: "Pink",
        questions: [
            {
                question: "Do you know what happened to Purple?",
                answer: "That’s a sensitive subject... I don’t know what happened to him."
            },
            {
                question: "Where were you before this?",
                answer: "I was in the med bay, treating a wound."
            },
            {
                question: "What are you doing right now?",
                answer: "On a break right now. I was supposed to meet Blue here."
            },
            {
                question: "Who did you last speak to?",
                answer: "Orange. I needed supplies because I ran out of antiseptic."
            }
        ],
        clue: "Pink was in Med Bay treating a wound and needed antiseptic from Orange.",
        unlock: "storage"
    },

    orange: {
        name: "Orange",
        questions: [
            {
                question: "Do you know what happened to Purple?",
                answer: "Hell am I supposed to know? Nor do I care."
            },
            {
                question: "Where were you before this?",
                answer: "Security. I wanted to check the cameras. Someone keeps taking my goldfish."
            },
            {
                question: "What are you doing right now?",
                answer: "Grabbing more goldfish."
            },
            {
                question: "Who did you last speak to?",
                answer: "Yellow. She's been pretty stressed about everything. I also suspect her of taking my goldfish."
            }
        ],
        clue: "Orange claims he was checking the Security cameras.",
        unlock: "electrical"
    },

    yellow: {
        name: "Yellow",
        questions: [
            {
                question: "Do you know what happened to Purple?",
                answer: "It was all so sudden... one moment we were playing Mario Kart and then the next he's gone. The last place I remember him being was the lower engine."
            },
            {
                question: "Where were you before this?",
                answer: "At the cafeteria, eating."
            },
            {
                question: "What are you doing right now?",
                answer: "Red asked me for a favor. I can't tell you. Red said it was private."
            },
            {
                question: "Who did you last speak to?",
                answer: "Blue."
            }
        ],
        clue: "Yellow says Red asked her to do a private favor.",
        unlock: "admin"
    },

    blue: {
        name: "Blue",
        questions: [
            {
                question: "Do you know what happened to Purple?",
                answer: "I haven't seen Purple since earlier."
            },
            {
                question: "Where were you before this?",
                answer: "I was in Admin checking the ship's records."
            },
            {
                question: "What are you doing right now?",
                answer: "Waiting for Pink. We were supposed to meet in the cafeteria."
            },
            {
                question: "Who did you last speak to?",
                answer: "I spoke to Yellow earlier."
            }
        ],
        clue: "Blue confirms that he was supposed to meet Pink.",
        unlock: "security"
    },

    red: {
        name: "Red",
        questions: [
            {
                question: "Do you know what happened to Purple?",
                answer: "No. I have no idea what happened to Purple."
            },
            {
                question: "Where were you before this?",
                answer: "I was working in Security."
            },
            {
                question: "What are you doing right now?",
                answer: "Making sure the ship is safe."
            },
            {
                question: "Who did you last speak to?",
                answer: "Yellow. I asked her to do something for me."
            }
        ],
        clue: "Red admits he asked Yellow to do a private favor.",
        unlock: "finished"
    }

};
 
// Game Start 

startButton.addEventListener("click", function() {

   gameStarted = true;
   titleScreen.style.display = "none";
   objective.textContent = "Find the imposter! Talk to the crew."; 

});

// Interaction 

characters.forEach(function(character) {

    character.addEventListener("click", function() {

        if (gameStarted === false) {
            return;
        }

        if (character.id === "green") {
            return;
        }

        if (character.id === "cyan") {
            currentCharacter = "blue";
        }
        else {
            currentCharacter = character.id;
        }

        if (dialogue[currentCharacter] === undefined) {
            return;
        }

        let room = characterRooms[currentCharacter];

        if (unlockedRooms.includes(room) === false) {
            objective.textContent = "This room is still locked!";
            return;
        }

        openDialogue(currentCharacter);

    });

});

// Hover 

characters.forEach(function(character) {

    character.addEventListener("mouseenter", function() {

        if (gameStarted === false) {
            return;
        }

        actionLabel.textContent = "Talk to " + character.id;
        actionLabel.classList.remove("hidden");

    });

    character.addEventListener("mouseleave", function() {
        actionLabel.classList.add("hidden");
    });

});

// Open Dialogue 

function openDialogue(character) {
 
    currentCharacter = character;
    characterName.textContent = dialogue[character].name;
    dialogueText.textContent = "Hey, I'm going to ask you a few questions.";
    questionButtons.innerHTML = "";

    dialogue[character].questions.forEach(function(question, index) {
     
        let button = document.createElement("button");
        button.textContent = question.question;

        button.addEventListener("click", function() {
            askQuestion(index);
        });

        questionButtons.appendChild(button);

    });

    dialogueBox.showModal();

}

// Ask Question 

function askQuestion(index) {

    let question = dialogue[currentCharacter].questions[index];

    dialogueText.textContent = question.answer;

    if (questionsAsked[currentCharacter] === undefined) {
        questionsAsked[currentCharacter] = [];
    }

    if (questionsAsked[currentCharacter].includes(index) === false) {
        questionsAsked[currentCharacter].push(index);
    }

    if (questionsAsked[currentCharacter].length === 4) {

        if (talkedTo.includes(currentCharacter) === false) {

            talkedTo.push(currentCharacter);

            addClue(dialogue[currentCharacter].clue);

            unlockNextRoom(currentCharacter);

        }
    }
}

// Unlock Rooms 

function unlockNextRoom(character) {
    let room = dialogue[character].unlock;
    if (room === "finished") {
        objective.textContent = "You have questioned everyone. Find the imposter!";
        return;
    }
    if (unlockedRooms.includes(room) === false) {
        unlockedRooms.push(room);
        objective.textContent = room + " has been unlocked!";
    }
}

// Close Dialogue 
closeDialogue.addEventListener("click", function() {
    dialogueBox.close();
});

// Clues 
function addClue(newClue) {

    if (clues.includes(newClue)) {
        return;
    }
    clues.push(newClue);

    let listItem = document.createElement("li");
    listItem.textContent = newClue;

    clueList.appendChild(listItem);
}
<<<<<<< HEAD

=======
accuseButton.addEventListener("click", function() {
 let accusation = prompt("who do you think the imposter is?);
   if (accusation === null) {
  return;
 }
 accusation = accusation.toLowerCase();

 if (accusation === imposter) {
  objective.textContent = "Correct! Red was the imposter! you solved the mystery!";
 }
 else {
  objetive.textContent = "wrong! " + accusation + "was not the imposter. Keep investigating!";
 }
});
>>>>>>> 56ce32c82ac4c856ccdf8aa2bd38163b4051c601
