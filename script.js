let playerMove = '';
let computerChoice = '';

function rock() {
    computerChoice = computerMove();
    playerMove = 'Rock';

    let result = '';
    if(computerChoice === 'Rock'){
        result = 'Tie';
    }
    else if(computerChoice === 'Paper'){
        result = 'You lose.';
    }
    else{
        result = 'You win.';
    }

    //console.log(`You picked ${playerMove}. Computer picked ${computerChoice}. ${result}`)

    scoreTracker(result);
    moves();
}

function paper(){
    computerChoice = computerMove();
    playerMove = 'Paper';

    let result = '';
    if(computerChoice === 'Rock'){
        result = 'You win.';
    }
    else if(computerChoice === 'Paper'){
        result = 'Tie';
    }
    else{
        result = 'You lose.';
    }

    //console.log(`You picked ${playerMove}. Computer picked ${computerChoice}. ${result}`)

    scoreTracker(result);
    moves();
}

function scissors(){
    computerChoice = computerMove();
    playerMove = 'Scissors';

    let result = '';
    if(computerChoice === 'Rock'){
        result = 'You lose.';
    }
    else if(computerChoice === 'Paper'){
        result = 'You win.';
    }
    else{
        result = 'Tie';
    }


    //console.log(`You picked ${playerMove}. Computer picked ${computerChoice}. ${result}`)

    scoreTracker(result);
    moves();
    
}

function scoreButton(){
    console.log('Current Score:');
    console.log(`Wins:${score.wins}`);
    console.log(`Losses:${score.losses}`);
    console.log(`Ties:${score.ties}`);
}

function resetScoreButton(){
    score.wins = 0;
    score.losses = 0;
    score.ties = 0;
    localStorage.removeItem('score');
    updateScoreElement();
}

let score =JSON.parse(localStorage.getItem('score')) || {
                wins:0,
                losses:0,
                ties:0
            };

document.querySelector('.js-score').innerHTML = `Wins:${score.wins}, Losses:${score.losses}, Ties:${score.ties}`; 

image.png


function computerMove(){
    let comp = '';
    const randomNumber = Math.random();
    if(randomNumber>=0 && randomNumber < 1/3){
        comp = 'Rock';
    }
    else if(randomNumber >=1/3 && randomNumber < 2/3){
        comp = 'Paper';
    }
    else{
        comp = 'Scissors';
    }
    return comp;
    }
    
function scoreTracker(result){
    if(result === 'You win.'){
        score.wins += 1;
    }
    else if(result === 'You lose.'){
        score.losses += 1;
    }
    else{
        score.ties +=1;
    }

    localStorage.setItem('score',JSON.stringify(score));
    
    document.querySelector('.js-score').innerHTML = `Wins:${score.wins}, Losses:${score.losses}, Ties:${score.ties}`;
    
    console.log(`Wins:${score.wins}`);
    console.log(`Losses:${score.losses}`);
    console.log(`Ties:${score.ties}`);
    
}
function moves(){
    // First, remove 'active' class from ALL move images
    const allImages = document.querySelectorAll('.move-img');
    allImages.forEach(img => {
        img.classList.remove('active');
    });

    // Then, add 'active' class to the player's move image
    if (playerMove === 'Rock') {
        document.querySelector('.player-rock').classList.add('active');
    }
    else if (playerMove === 'Paper') {
        document.querySelector('.player-paper').classList.add('active');
    }
    else if (playerMove === 'Scissors') {
        document.querySelector('.player-scissors').classList.add('active');
    }

    // Add 'active' class to the computer's move image
    if (computerChoice === 'Rock') {
        document.querySelector('.computer-rock').classList.add('active');
    }
    else if (computerChoice === 'Paper') {
        document.querySelector('.computer-paper').classList.add('active');
    }
    else if (computerChoice === 'Scissors') {
        document.querySelector('.computer-scissors').classList.add('active');
    }
}
/*function moves(){
    const movesElement = document.querySelector('.js-moves');
    movesElement.innerHTML = `You ${playerMove} : ${computerChoice} Computer`; // Put the TEXT here, not movesElement!

    function pics() {
        if (playerMove === 'Rock') {
            movesElement.classList.add('moves-pic-rock')
        }
        else if (playerMove === 'Paper') {
            movesElement.classList.add('moves-pic-paper')
        }
        else {
            movesElement.classList.add('moves-pic-scissors')
        }
    }

    pics()
}

my version
function moves(){
    const movesElement = document.querySelector('.js-moves');
    movesElement.innerHTML = `You ${playerMove} : ${computerChoice} Computer`;
    document.querySelector('.js-moves').innerHTML = movesElement;

    function pics() {
        if (playerMove === 'Rock') {
            movesElement.classList.add('moves-pic-rock')
        }
        else if (playerMove === 'Paper') {
            movesElement.classList.add('moves-pic-paper')
        }
        else {
            movesElement.classList.add('moves-pic-scissors')
        }
    }

    pics()
}
    */

function updateScoreElement(){
    document.querySelector('.js-score').innerHTML = `Wins:${score.wins}, Losses:${score.losses}, Ties:${score.ties}`;
}

            
