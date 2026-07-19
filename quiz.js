let q = 0;

const questions = [

{
question:"What is priscilla's favourite colour?",
options:["Brown","Black","Blue","Violet"],
answer:3
},

{
question:" Who is my favourite Actor?",
options:["Sivakarthikeyan","Arjundas","Sandeep","Hasheer"],
answer:0
},

{
question:"Coffee or Tea?",
options:["Coffee","Tea","Boost","Milk"],
answer:2
},

{
question:"My favourite season?",
options:["Summer","Winter","Rainy","Spring"],
answer:1
},

{
question:"Beach or Mountains?",
options:["Beach","Mountains","Forest","City"],
answer:1
},
{
    question:"if i disappear for a while, what will i do?",
    options:["Sleep","Eat","Study","taking photos"],
    answer:3
},
{
    question:"what is most common photo pose of priscilla?",
    options:["Smile","Peace","Vogue","thumbs up"],
    answer:3
},
{
    question:"what is my favourite non-veg food?",
    options:["amma's chicken curry","prawn","mutton briyani","squid"],
    answer:0
},{ question:"what is my favourite veg food?",
    options:["sambar rice","curd rice","lemon rice","tomato rice"],
    answer:1

},{
    question:"who has the biggest place in priscilla's childhood memory?",
    options:["amma","appa","jeroooo","friends"], 
    answer:2
}
];

function showQuestion(){

document.getElementById("question").innerHTML=questions[q].question;

document.getElementById("op4").innerHTML=questions[q].options[3];

document.getElementById("op1").innerHTML=questions[q].options[0];

document.getElementById("op3").innerHTML=questions[q].options[2];

document.getElementById("op2").innerHTML=questions[q].options[1];

document.getElementById("op2").innerHTML=questions[q].options[1];

document.getElementById("op4").innerHTML=questions[q].options[3];

document.getElementById("op4").innerHTML=questions[q].options[3];

document.getElementById("op1").innerHTML=questions[q].options[0];

document.getElementById("op2").innerHTML=questions[q].options[1];

document.getElementById("op3").innerHTML=questions[q].options[2];



document.getElementById("result").innerHTML="";
}

function checkanswer(option){

if(option==questions[q].answer){

document.getElementById("result").innerHTML="✅ Correct!";

}
else{

document.getElementById("result").innerHTML="❌ Wrong!";

}

}

function nextquestion(){

q++;

if(q<questions.length){

showQuestion();

}
else{
    alert("Quiz Completed! Thanks for visiting my website ❤️");

document.querySelector(".box").innerHTML="<h1>🎉 Quiz Completed!</h1><h2>Thanks for visiting my website ❤️</h2>";

}


}
showQuestion()

























