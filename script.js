const micBtn = document.getElementById("micBtn");
const speechText = document.getElementById("speechText");
const responseText = document.getElementById("responseText");

const SpeechRecognition =
window.SpeechRecognition ||
window.webkitSpeechRecognition;

const recognition = new SpeechRecognition();

recognition.onresult = function(event){

let text = event.results[0][0].transcript;

speechText.innerText = text;

let response = "";

if(text.toLowerCase().includes("hello")){
response = "Hello Sanket";
}
else if(text.toLowerCase().includes("time")){
response = "Please check your device clock";
}
else{
response = "I heard: " + text;
}

responseText.innerText = response;

const speech = new SpeechSynthesisUtterance(response);

speechSynthesis.speak(speech);
};

micBtn.addEventListener("click",()=>{
recognition.start();
});