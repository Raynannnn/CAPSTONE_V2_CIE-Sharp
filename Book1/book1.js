/* =========================
   CHARACTER DATA
========================= */

var selectedCharacter =
    localStorage.getItem("selectedWitch") || "Logic Witch";


var characters = {

    "Logic Witch": {

        name: "Logic Witch",

        role: "The Problem Solver",

        emoji: "🧠",

        attackVideo: "videos/logic-witch-attack.mp4"

    },

    "Data Witch": {

        name: "Data Witch",

        role: "The Keeper of Knowledge",

        emoji: "📊",

        attackVideo: "videos/data-witch-attack.mp4"

    },

    "Codeweaver Witch": {

        name: "Codeweaver Witch",

        role: "The Master of Syntax",

        emoji: "⚙️",

        attackVideo: "videos/codeweaver-witch-attack.mp4"

    },

    "Ember Witch": {

        name: "Ember Witch",

        role: "The Challenge Master",

        emoji: "🔥",

        attackVideo: "videos/ember-witch-attack.mp4"

    },

    "Logicraft Witch": {

        name: "Logicraft Witch",

        role: "The Creative Builder",

        emoji: "✨",

        attackVideo: "videos/logicraft-witch-attack.mp4"

    }

};


var player = characters[selectedCharacter] ||
             characters["Logic Witch"];


/* =========================
   PLAYER DISPLAY
========================= */

document.getElementById("playerName").textContent =
    player.name;

document.getElementById("playerRole").textContent =
    player.role;

document.getElementById("playerCharacter").textContent =
    player.emoji;


/* =========================
   GAME VARIABLES
========================= */

var playerHP = 100;

var enemyHP = 100;

var score = 0;

var essence = 0;

var currentQuestion = 0;

var answered = false;


/* =========================
   QUESTIONS
========================= */

var questions = [

    {
        type: "SYNTAX REPAIR",

        question: "What symbol is missing?",

        code: "int age = 20__",

        answers: [";", ":", ",", "."],

        correct: 0
    },


    {
        type: "SYNTAX REPAIR",

        question: "What symbol is missing?",

        code: 'Console.WriteLine("Hello World"__);',

        answers: [";", ":", ",", "."],

        correct: 0
    },


    {
        type: "SYNTAX REPAIR",

        question: "What symbol is missing?",

        code: 'Console.WriteLine("Hello World"__);',

        answers: [";", ":", ",", "."],

        correct: 0
    },


    {
        type: "CODE ASSEMBLY",

        question: "Arrange the code blocks in the correct order.",

        code:
`Console.WriteLine("Welcome!");
{
static void Main()
}`,

        answers: [

            "static void Main() → { → Console.WriteLine(\"Welcome!\"); → }",

            "{ → static void Main() → Console.WriteLine(\"Welcome!\"); → }",

            "Console.WriteLine(\"Welcome!\"); → static void Main() → { → }",

            "static void Main() → Console.WriteLine(\"Welcome!\"); → { → }"

        ],

        correct: 0
    },


    {
        type: "CODE ASSEMBLY",

        question: "Arrange the code blocks in the correct order.",

        code:
`int score = 100;
{
static void Main()
}`,

        answers: [

            "static void Main() → { → int score = 100; → }",

            "int score = 100; → static void Main() → { → }",

            "{ → static void Main() → int score = 100; → }",

            "static void Main() → int score = 100; → { → }"

        ],

        correct: 0
    },


    {
        type: "CODE ASSEMBLY",

        question: "Arrange the code blocks in the correct order.",

        code:
`Console.WriteLine(score);
int score = 50;
}`,

        answers: [

            "int score = 50; → Console.WriteLine(score); → }",

            "Console.WriteLine(score); → int score = 50; → }",

            "} → int score = 50; → Console.WriteLine(score);",

            "int score = 50; → } → Console.WriteLine(score);"

        ],

        correct: 0
    },


    {
        type: "SPELL FORMATTING",

        question: "Which code is properly formatted?",

        code:
`A.

if (score > 50)
{
Console.WriteLine("Win");
}

B.

if (score > 50)
{
    Console.WriteLine("Win");
}`,

        answers: [

            "A",

            "B",

            "Both are incorrect",

            "Both are correct"

        ],

        correct: 1
    },


    {
        type: "SPELL FORMATTING",

        question: "Which code is properly formatted?",

        code:
`A.

{
int score = 10;
}

B.

{
    int score = 10;
}`,

        answers: [

            "A",

            "B",

            "Both are incorrect",

            "Both are correct"

        ],

        correct: 1
    },


    {
        type: "SPELL FORMATTING",

        question: "Which code is properly formatted?",

        code:
`A.

if (age >= 18)
{
    Console.WriteLine("Adult");
}

B.

if age >= 18
{
Console.WriteLine("Adult")
}`,

        answers: [

            "A",

            "B",

            "Both are incorrect",

            "Both are correct"

        ],

        correct: 0
    }

];


/* =========================
   ELEMENTS
========================= */

var questionNumber =
    document.getElementById("questionNumber");

var questionType =
    document.getElementById("questionType");

var questionText =
    document.getElementById("questionText");

var codeDisplay =
    document.getElementById("codeDisplay");

var answers =
    document.getElementById("answers");

var feedback =
    document.getElementById("feedback");

var playerHp =
    document.getElementById("playerHp");

var enemyHp =
    document.getElementById("enemyHp");

var playerHpText =
    document.getElementById("playerHpText");

var enemyHpText =
    document.getElementById("enemyHpText");

var scoreDisplay =
    document.getElementById("score");

var essenceDisplay =
    document.getElementById("essence");

var trialStatus =
    document.getElementById("trialStatus");

var battleMessage =
    document.getElementById("battleMessage");

var attackAnimation =
    document.getElementById("attackAnimation");

var attackVideo =
    document.getElementById("attackVideo");

var attackVideoSource =
    document.getElementById("attackVideoSource");


/* =========================
   START BATTLE
========================= */

document
    .getElementById("startBattleButton")
    .addEventListener("click", function(){

        document
            .getElementById("storyIntro")
            .classList.add("hidden");

        loadQuestion();

    });


/* =========================
   LOAD QUESTION
========================= */

function loadQuestion(){

    answered = false;

    var q = questions[currentQuestion];

    questionNumber.textContent =
        (currentQuestion + 1) +
        " / " +
        questions.length;

    questionType.textContent =
        q.type;

    questionText.textContent =
        q.question;

    codeDisplay.textContent =
        q.code;

    feedback.textContent = "";

    feedback.className =
        "feedback";

    answers.innerHTML = "";


    for(var i = 0; i < q.answers.length; i++){

        var button =
            document.createElement("button");

        button.className =
            "answer-button";

        button.textContent =
            q.answers[i];

        button.dataset.index =
            i;

        button.addEventListener(
            "click",
            checkAnswer
        );

        answers.appendChild(button);

    }

    trialStatus.textContent =
        currentQuestion +
        " / " +
        questions.length;

    battleMessage.textContent =
        "Choose your answer...";

}


/* =========================
   CHECK ANSWER
========================= */

function checkAnswer(event){

    if(answered){
        return;
    }

    answered = true;

    var selected =
        Number(event.target.dataset.index);

    var correct =
        questions[currentQuestion].correct;

    var buttons =
        document.querySelectorAll(".answer-button");


    if(selected === correct){

        event.target.classList.add("correct");

        feedback.textContent =
            "✓ Correct! Your spell strikes the Syntax Imp!";

        feedback.classList.add("correct");

        battleMessage.textContent =
            player.name +
            " casts a spell!";

        score += 100;

        essence += 10;

        enemyHP -= 100 / questions.length;

        if(enemyHP < 0){
            enemyHP = 0;
        }

        playAttack();

    }

    else{

        event.target.classList.add("wrong");

        buttons[correct].classList.add("correct");

        feedback.textContent =
            "✗ Incorrect! The Syntax Imp corrupts your spell.";

        feedback.classList.add("wrong");

        battleMessage.textContent =
            "The Syntax Imp attacks!";

        playerHP -= 20;

        if(playerHP < 0){
            playerHP = 0;
        }

        updateHP();

    }


    scoreDisplay.textContent =
        score;

    essenceDisplay.textContent =
        essence;


    setTimeout(function(){

        if(playerHP <= 0){

            gameOver();

            return;

        }


        if(currentQuestion >= questions.length - 1){

            finishGame();

            return;

        }


        currentQuestion++;

        loadQuestion();

    }, 2200);

}


/* =========================
   ATTACK VIDEO
========================= */

function playAttack(){

    attackVideoSource.src =
        player.attackVideo;

    attackVideo.load();

    attackAnimation.classList.add("show");


    attackVideo.currentTime = 0;

    attackVideo.play().catch(function(){

        console.log(
            "Attack video is not available yet."
        );

    });


    updateHP();


    setTimeout(function(){

        attackAnimation.classList.remove("show");

        attackVideo.pause();

    }, 1800);

}


/* =========================
   UPDATE HP
========================= */

function updateHP(){

    playerHp.style.width =
        playerHP + "%";

    enemyHp.style.width =
        enemyHP + "%";


    playerHpText.textContent =
        Math.round(playerHP) +
        " / 100";


    enemyHpText.textContent =
        Math.round(enemyHP) +
        " / 100";

}


/* =========================
   GAME OVER
========================= */

function gameOver(){

    battleMessage.textContent =
        "The Syntax Imp has overwhelmed you.";

    feedback.textContent =
        "The trial has ended. Review the lesson and try again.";

    feedback.className =
        "feedback wrong";


    setTimeout(function(){

        location.reload();

    }, 2500);

}


/* =========================
   FINISH GAME
========================= */

function finishGame(){

    trialStatus.textContent =
        questions.length +
        " / " +
        questions.length;


    document
        .getElementById("finalScore")
        .textContent =
        score;


    document
        .getElementById("finalEssence")
        .textContent =
        essence;


    document
        .getElementById("resultScreen")
        .classList.add("show");


    saveBookProgress();

}


/* =========================
   SAVE PROGRESS
========================= */

function saveBookProgress(){

    localStorage.setItem(
        "book1Completed",
        "true"
    );


    localStorage.setItem(
        "book1Score",
        score
    );


    localStorage.setItem(
        "book1Essence",
        essence
    );

}