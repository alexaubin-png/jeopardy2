
let startButton= document.getElementById('start-Btn')
let guessButton = document.getElementById('guess-Button')
let passButton = document.getElementById('pass-Button')
let nextRound = document.getElementById('next-Round')
let switchPlayers1 = document.getElementById('switchPlayers1')
let passButton1 = document.getElementById('Passto1')
let finalAnswer = document.getElementById('finalAnswer')
let finalBet = document.getElementById('finalBet')



let points;
//state machine to keep track of if were adding points to on or another
const questions = [//questions [q].questions.find(q=>q.question)

{ category: 'Sports', value: 100, question: "What sport uses a bat and a mitt?", answer: "baseball" },
{ category: 'Sports', value: 200, question: "When is baseball season?", answer: "spring" },
{ category: 'Sports', value: 300, question: "What play is made when a player gets hit by a ball (IN DEVELOPMENT)?", answer: "a walk" },
{ category: 'Sports', value: 400, question: "What is the biggest sports rivalry in baseball?", answer: "red sox vs. yankees" },
{ category: 'Sports', value: 500, question: "What is the nickname everyone called David Ortiz?", answer: "big papi" },

{ category: 'When', value: 100, question: "In what month is Christmas?", answer: "december" },
{ category: 'When', value: 200, question: "What day is Christmas?", answer: "december 25th" },
{ category: 'When', value: 300, question: "When does Santa eat the cookies and drink the milk?", answer: "christmas eve" },
{ category: 'When', value: 400, question: "In what month is Valentine's Day?", answer: "february" },
{ category: 'When', value: 500, question: "True or false: Valentine's Day is about love?", answer: "true" },

{ category: 'Video games', value: 100, question: "What does CS:GO stand for?", answer: "counter strike global offensive" },
{ category: 'Video games', value: 200, question: "Minecraft is now owned by which major tech company?", answer: "microsoft" },
{ category: 'Video games', value: 300, question: "How much did Skyrim cost to develop?", answer: "100 million" },
{ category: 'Video games', value: 400, question: "What is the most anticipated game of 2026?", answer: "gta 6" },
{ category: 'Video games', value: 500, question: "FaZe Clan competes most in which game?", answer: "cs:go" },

{ category: "Spanish", value: 100, question: "What is the English translation of 'Hola'?", answer: "hello" },
{ category: "Spanish", value: 200, question: "What is the English translation of 'Cómo estás'?", answer: "how are you" },
{ category: "Spanish", value: 300, question: "What is the English translation of 'manzana'?", answer: "apple" },
{ category: "Spanish", value: 400, question: "What is the English translation of 'vaso'?", answer: "glass" },
{ category: "Spanish", value: 500, question: "What is the English translation of 'trabaja mañana'?", answer: "work tomorrow" },

{ category: "Religion", value: 100, question: "What is the name of the Christian religion?", answer: "christianity" },
{ category: "Religion", value: 200, question: "What is the name of the Jewish religion?", answer: "judaism" },
{ category: "Religion", value: 300, question: "Which religion originated in Nepal and India?", answer: "hinduism" },
{ category: "Religion", value: 400, question: "Which religion originated in the Arabian Peninsula?", answer: "islam" },
{ category: "Religion", value: 500, question: "Which religion originated in India and spread throughout East Asia?", answer: "buddhism" },


  ]

//create variables of the current player and the starting scores
let currentPlayer = 1
let scores = { player1: 0, player2: 0 }
let turns = {player1: 5, player2: 5}
let selectedCardId;

// console.log(questions.find(q => q.question.toLowerCase() === document.getElementById("for200").innerText.toLowerCase()).answer.toLowerCase())

   
function loadScores() {
  const savedScores = JSON.parse(localStorage.getItem('scores'));
  if (savedScores) {
    scores = savedScores;
    document.getElementById("player1-score").textContent = scores.player1;
    document.getElementById("player2-score").textContent = scores.player2;
  }
}

function submitAnswer() {

  const userAnswer = document.getElementById('answer').value.trim().toLowerCase();
  const correctAnswer = questions.find(q => q.question.toLowerCase() === document.getElementById(selectedCardId).textContent.toLowerCase()).answer.toLowerCase();
  selectedCardId = " ";
  
  if (userAnswer === correctAnswer) {
    alert('Correct Answer');
    scores[`player${currentPlayer}`] += points;
    document.getElementById("player" + currentPlayer + "-score").textContent = scores[`player${currentPlayer}`];

    // Save scores to local storage

  } else {
    scores[`player${currentPlayer}`] -= points;
    document.getElementById("player" + currentPlayer + "-score").textContent = scores[`player${currentPlayer}`];
    alert(`Incorrect Answer was ${correctAnswer}`);
    switchPlayers();
  }
  localStorage.setItem('scores', JSON.stringify(scores));
}

// Call loadScores when your game initializes
loadScores();

// Function to load scores from local storage when the game starts

// Call loadScores when your game initializes





// Function to update the score and save it to local storage


guessButton.addEventListener('click', function(e){
e.preventDefault()
disableButtons()
   submitAnswer()
})
function switchPlayers(){
  if(currentPlayer === 1) {
    currentPlayer == 2
  }else{
    currentPlayer = 1
  }
  switchPlayers1.textContent = "Player " + currentPlayer + " Please pick a card";
    guessButton.disabled = true;
    passButton.disabled = true;
    nextRound.disabled = true;
    passButton1.disabled = true;
}
function passingAnswer(){
  switchPlayers()
}
passingAnswer();
function disableButtons(){//Disables Buttons because of Globalization(when the page loads)
   guessButton.disabled = true;
   passButton.disabled = true;
   nextRound.disabled = true;
   passButton1.disabled = true;
}
disableButtons()
function enablesButtons(){//enables buttons when called upon in our event Listeners
  guessButton.disabled = false;
  passButton.disabled = false;
   nextRound.disabled = false;
  passButton1.disabled = false;
}
function renderNextRound(){
  
}
 
 //eventListener with prevent default because its a button event
 passButton.addEventListener('click', (e)=>{
   e.preventDefault()
  
  switchPlayers1.textContent = "player2 " + "please pick a card"//update the text on click/function of passButton
  nextRound.disabled = false;//enable passButton
  passButton1.disabled = false;
 })
 
 nextRound.addEventListener('click', (e)=>{
submitAnswer()
  })
  function clearScore(event) {
    if (event) {
        event.preventDefault(); // Prevent default action if an event is passed
    }
    localStorage.removeItem('scores'); // Remove the score from local storage
    window.location.reload()
}

  function clearBoard(){
    guessButton.disabled = true;
    passButton.disabled = true;
    nextRound.disabled = true;
    window.location.reload()
  }

 //TODO: remove commented code, add a function that disables submit and pass, add function that enables submit and pass. add empty event listeners for each card, addEventListener for submit and pass, fill out logic for each card very similar to below, test to see if it works, then add next round functionality with next round button(perhaps query params), add final jeopardy
for100.addEventListener('click', (e)=>{
points = 100; selectedCardId = for100.id
let currentQuestion = questions.find(q=> q.value === points).question
for100.textContent = currentQuestion
enablesButtons()
}),

  for200.addEventListener('click', (e)=>{
     points = 200; selectedCardId = for200.id //points per card and change selected card ID based on selected card
    let currentQuestion = questions.find(q=> q.value === points).question
      for200.textContent = currentQuestion
      enablesButtons()
  }),
  for300.addEventListener('click', (e)=>{
    points = 300; selcetedCardId = for300.id
    let currentQuestion = questions.find(q=> q.value === points).question
    for300.textContent = currentQuestion
    console.log(questions.category)
    enablesButtons()
  }),
  for400.addEventListener('click', (e)=>{
    points = 400; selectedCardId = for400.id
    let currentQuestion = questions.find(q=> q.value === points).question
    for400.textContent = currentQuestion
    enablesButtons()
  })
  for500.addEventListener('click', (e)=>{
points = 500; selectedCardId = for500.id
let currentQuestion = questions.find(q=> q.value === points).question
for500.textContent = currentQuestion
enablesButtons()
    
  })
  score100.addEventListener('click', (e)=>{
    points = 100; selectedCardId = score100.id
    let categoryQuestions = questions.filter(q=>q.category === "When")
    let currentQuestion = categoryQuestions.find(q=> q.value === points).question
    score100.textContent = currentQuestion
    enablesButtons()
  })
  score200.addEventListener('click', (e)=>{
points = 200; selectedCardId = score200.id
let categoryQuestions = questions.filter(q=>q.category === "When")
let currentQuestion = categoryQuestions.find(q=> q.value === points).question
    score200.textContent = currentQuestion
    enablesButtons()
  })
  score300.addEventListener('click', (e)=>{
    points = 300; selectedCardId = score300.id
    let categoryQuestions = questions.filter(q=>q.category === "When")
    let currentQuestion = categoryQuestions.find(q=> q.value === points).question
   
    score300.textContent = currentQuestion
    enablesButtons()
  })
  score400.addEventListener('click', (e)=>{
    points = 400; selectedCardId = score400.id
    let categoryQuestions = questions.filter(q=>q.category === "When")
    let currentQuestion = categoryQuestions.find(q=> q.value === points).question
    score400.textContent = currentQuestion
    enablesButtons()
  })
  score500.addEventListener('click', (e)=>{
    points = 500; selectedCardId = score500.id
    let currentQuestion = questions.find(q=> q.value === points).question
    score500.textContent = currentQuestion
    enablesButtons()
  })
C100.addEventListener('click', (e)=>{
  points = 100; selectedCardId = C100.id
  let categoryQuestions = questions.filter(q=>q.category === "Video games")
    let currentQuestion = categoryQuestions.find(q=> q.value === points).question
  C100.textContent = currentQuestion
  enablesButtons()
  console.log("im listening..." + currentQuestion)
})
C200.addEventListener("click", (e)=>{
  points = 200; selectedCardId = C200.id
  let categoryQuestions = questions.filter(q=>q.category === "Video games")
  let currentQuestion = categoryQuestions.find(q=> q.value === points).question
  C200.textContent = currentQuestion
  enablesButtons()
  console.log("im listening..." + currentQuestion)
})
C300.addEventListener('click', (e)=>{
  points = 300; selectedCardId = C300.id
  let categoryQuestions = questions.filter(q=>q.category === "Video games")
  let currentQuestion = categoryQuestions.find(q=> q.value === points).question
  C300.textContent = currentQuestion
  enablesButtons()
  console.log("im listening..." + currentQuestion)
})
C400.addEventListener("click", (e)=>{
  points = 400; selectedCardId = C400.id
  let categoryQuestions = questions.filter(q=>q.category === "Video games")
  let currentQuestion = categoryQuestions.find(q=> q.value === points).question
  C400.textContent = currentQuestion
  enablesButtons()
  console.log("im listening..." + currentQuestion)
})
C500.addEventListener("click", (e)=>{
  points = 500; selectedCardId = C500.id
  let categoryQuestions = questions.filter(q=>q.category === "Video games")
  let currentQuestion = categoryQuestions.find(q=> q.value === points).question
  C500.textContent = currentQuestion
  enablesButtons()
  console.log("im listening..." + currentQuestion)
})
div100.addEventListener('click', (e)=>{
  points = 100; selectedCardId = div100.id
  let categoryQuestions = questions.filter(q=>q.category === "Spanish")
  let currentQuestion = categoryQuestions.find(q=> q.value === points).question
  div100.textContent = currentQuestion
  enablesButtons()
})
div200.addEventListener("click", (e)=>{
  points = 200; selectedCardId = div200.id
  let categoryQuestions = questions.filter(q=>q.category === "Spanish")
  let currentQuestion = categoryQuestions.find(q=> q.value === points).question
  div200.textContent = currentQuestion
  enablesButtons()
})
div300.addEventListener("click", (e)=>{
  points = 300; selectedCardId = div300.id
  let categoryQuestions = questions.filter(q=>q.category === "Spanish")
  let currentQuestion = categoryQuestions.find(q=> q.value === points).question
  div300.textContent = currentQuestion
  enablesButtons()
})
div400.addEventListener("click", () =>{
  points = 400; selectedCardId = div400.id
  let categoryQuestions = questions.filter(q=>q.category === "Spanish")
  let currentQuestion = categoryQuestions.find(q=> q.value === points).question
  div400.textContent = currentQuestion
  enablesButtons()
})
  div500.addEventListener("click", (e)=>{
    points = 500; selectedCardId = div500.id
    let categoryQuestions = questions.filter(q=>q.category === "Spanish")
    let currentQuestion = categoryQuestions.find(q=> q.value === points).question
    div500.textContent = currentQuestion
    enablesButtons()
  })
  ca100.addEventListener('click', (e)=>{
    points = 100; selectedCardId = ca100.id
    let categoryQuestions = questions.filter(q=>q.category === "Religion")
    let currentQuestion = categoryQuestions.find(q=> q.value === points).question
    ca100.textContent = currentQuestion
    enablesButtons()
  })
  ca200.addEventListener('click', (e)=>{
    points = 200; selectedCardId = ca200.id
    let categoryQuestions = questions.filter(q=>q.category === "Religion")
    let currentQuestion = categoryQuestions.find(q=> q.value === points).question
    ca200.textContent = currentQuestion
    enablesButtons()
  })
  ca300.addEventListener('click', (e)=>{
    points = 300; selectedCardId = ca300.id
    let categoryQuestions = questions.filter(q=>q.category === "Religion")
    let currentQuestion = categoryQuestions.find(q=> q.value === points).question
    ca300.textContent = currentQuestion
    enablesButtons()
  })
  ca400.addEventListener('click', (e)=>{
    points = 400; selectedCardId = ca400.id
    let categoryQuestions = questions.filter(q=>q.category === "Religion")
    let currentQuestion = categoryQuestions.find(q=> q.value === points).question
    ca400.textContent = currentQuestion
    enablesButtons()
  })
  ca500.addEventListener('click', (e)=>{
   points = 500; selectedCardId = ca500.id
   let categoryQuestions = questions.filter(q=>q.category === "Religion")
   let currentQuestion = categoryQuestions.find(q=> q.value === points).question
   ca500.textContent = currentQuestion
   enablesButtons()  
  })
 
  