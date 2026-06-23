// ===============================
// OPENAI INTEGRATION
// ===============================

async function askOpenAI(){

const question =
document.getElementById("question").value;

const answer =
document.getElementById("answer");

if(question.trim() === ""){

answer.innerHTML =
"Please enter a question.";

return;

}

answer.innerHTML =
"🤖 Thinking...";

try{

const response =
await fetch(
"http://localhost:3000/ask-ai",
{
method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
question:question
})

}
);

const data =
await response.json();

answer.innerHTML =
data.answer;

}catch(error){

console.error(error);

answer.innerHTML =
"❌ Unable to connect to AI server.";

}

}