
let questions=[];
let current=0;
let score=0;
let flashIndex=0;

let flashcards=[
{front:"Trà Đào",back:"Hồng trà + syrup đào + 3 miếng đào"},
{front:"Olong Sen Nhãn",back:"Trà + nước sen + hạt sen"},
{front:"Cà phê cốt dừa",back:"Cà phê + cốt dừa + sữa"}
];

fetch("questions.json").then(r=>r.json()).then(d=>questions=d);

function showScreen(id){
document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active"));
document.getElementById(id).classList.add("active");
}

function backHome(){showScreen("home");}

function startQuiz(){
score=0;current=0;
questions=questions.sort(()=>Math.random()-0.5).slice(0,10);
showScreen("quiz");
showQuestion();
}

function showQuestion(){
let q=questions[current];
document.getElementById("question").innerText=q.q;
let box=document.getElementById("answers");
box.innerHTML="";
q.a.forEach((a,i)=>{
let b=document.createElement("button");
b.innerText=a;
b.onclick=()=>check(i);
box.appendChild(b);
});
document.getElementById("progress").innerText=`${current+1}/${questions.length}`;
}

function check(i){
let q=questions[current];
let btns=document.querySelectorAll("#answers button");
if(i===q.correct){btns[i].classList.add("correct");score++;}
else{btns[i].classList.add("wrong");btns[q.correct].classList.add("correct");}
}

function nextQuestion(){
current++;
if(current>=questions.length){alert(score+"/"+questions.length);backHome();return;}
showQuestion();
}

function startFlashcard(){
flashIndex=0;showScreen("flashcard");showCard();
}

function showCard(){
let c=flashcards[flashIndex];
document.getElementById("cardFront").innerText=c.front;
document.getElementById("cardBack").innerText=c.back;
}

function flipCard(){
document.getElementById("cardBack").classList.toggle("hidden");
}

function nextCard(){
flashIndex=(flashIndex+1)%flashcards.length;
showCard();
}

function startStudy(){
showScreen("study");
let box=document.getElementById("studyList");
box.innerHTML=flashcards.map(c=>`<div class='card'><b>${c.front}</b><br>${c.back}</div>`).join("");
}

function showStats(){
showScreen("stats");
document.getElementById("score").innerText=`Điểm: ${score}`;
}
