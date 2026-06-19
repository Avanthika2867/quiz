const questions=[
    {
        question:"Which HTML tag is ued to create a hyperlink?",
        answers:[
            {text:"<link>", correct:false},
            {text:"<href>", correct:false},
            {text:"<a>", correct:true},
            {text:"<url>", correct:false},
        ]
    },
    {
        question:"Which tag is ued to display an image?",
        answers:[
            {text:"<image>", correct:false},
            {text:"<img>", correct:true},
            {text:"<picture>", correct:false},
            {text:"<src>", correct:false},
        ]
    },
    {
        question:"Which CSS property changes text color?",
        answers:[
            {text:"font-color", correct:false},
            {text:"text-color", correct:false},
            {text:"color", correct:true},
            {text:"text-style", correct:false},
        ]
    },
    {
        question:"Which CSS property is ued to make elements appear side by side using Flexbox?",
        answers:[
            {text:"display:flex", correct:true},
            {text:"position:flex", correct:false},
            {text:"flex:row", correct:false},
            {text:"align:flex", correct:false},
        ]
    },
    {
        question:"Which keyword is ued to declare a variable?",
        answers:[
            {text:"variable", correct:false},
            {text:"var", correct:true},
            {text:"int", correct:false},
            {text:"string", correct:false},
        ]
    },
    {
        question:"Which symbol is used for comments in Python?",
        answers:[
            {text:"//", correct:false},
            {text:"/**/", correct:false},
            {text:"#", correct:true},
            {text:"**", correct:false},
        ]
    },
    {
        question:"Which command creates a new Django project?",
        answers:[
            {text:"django createproject", correct:false},
            {text:"django-admin startproject", correct:true},
            {text:"python createproject", correct:false},
            {text:"django new", correct:false},
        ]
    },
    {
        question:"Which file contains installed apps in Django?",
        answers:[
            {text:"urls.py", correct:false},
            {text:"views.py", correct:false},
            {text:"settings.py", correct:true},
            {text:"admin.py", correct:false},
        ]
    },
    {
        question:"Which HTTP status code means \"Page Not Found\"?",
        answers:[
            {text:"200", correct:false},
            {text:"403", correct:false},
            {text:"404", correct:true},
            {text:"500", correct:false},
        ]
    },
    {
        question:"Which company owns GitHub?",
        answers:[
            {text:"Google", correct:false},
            {text:"Microsoft", correct:true},
            {text:"Amazon", correct:false},
            {text:"Meta", correct:false},
        ]
    },
];

const questionElement = document.getElementById("question");
const answerButton = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score= 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    nextButton.style.display = "none";
    showQuestion();
}

function showQuestion(){
    answerButton.innerHTML = "";

    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;

    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");

        button.textContent = answer.text;
        button.classList.add("btn");

        if(answer.correct){
            button.dataset.correct = answer.correct;
        }

        button.addEventListener("click", selectAnswer);

        answerButton.appendChild(button);
    });
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";

    if(isCorrect){
        selectedBtn.style.backgroundColor = "green";
        score++;
    } else {
        selectedBtn.style.backgroundColor = "red";
    }

    Array.from(answerButton.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.style.backgroundColor = "green";
        }
        button.disabled = true;
    });

    nextButton.style.display = "block";
}

nextButton.addEventListener("click", () => {

    if(nextButton.innerHTML === "Restart Quiz"){
        startQuiz();
        return;
    }

    currentQuestionIndex++;

    if(currentQuestionIndex < questions.length){
        nextButton.style.display = "none";
        showQuestion();
    } else {
        questionElement.innerHTML =
            `Quiz Finished! Your score is ${score}/${questions.length}`;

        answerButton.innerHTML = "";

        nextButton.innerHTML = "Restart Quiz";
        nextButton.style.display = "block";
    }
});



startQuiz();



