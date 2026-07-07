const quizData = [
{
question: "Which URL is the legitimate one?",
options: [
"https://amaz0n-login.com",
"https://www.amazon.com",
"https://secure-amazon.xyz",
"https://amazon-login.net"
],
answer: 1
},
{
question: "What is phishing?",
options: [
"A cyber attack to steal sensitive information",
"An antivirus program",
"A firewall",
"A programming language"
],
answer: 0
},
{
question: "Which is a sign of a phishing email?",
options: [
"Professional grammar and verified sender",
"Urgent request for passwords or OTP",
"Official company website",
"Expected email attachment"
],
answer: 1
},
{
question: "HTTPS indicates:",
options: [
"Encrypted and secure connection",
"A virus",
"A fake website",
"An email protocol"
],
answer: 0
},
{
question: "Smishing is phishing through:",
options: [
"SMS Messages",
"Phone Calls",
"WiFi",
"USB"
],
answer: 0
},
{
question: "Vishing is phishing through:",
options: [
"Phone Calls",
"Emails",
"SMS",
"Bluetooth"
],
answer: 0
},
{
question: "What should you never share?",
options: [
"OTP",
"Wallpaper",
"Calculator",
"Music Playlist"
],
answer: 0
},
{
question: "Which helps protect your account?",
options: [
"Multi-Factor Authentication",
"Sharing Passwords",
"Using 123456 Password",
"Turning off Antivirus"
],
answer: 0
},
{
question: "Before clicking a link you should:",
options: [
"Verify the URL",
"Click Immediately",
"Ignore HTTPS",
"Forward to Friends"
],
answer: 0
},
{
question: "If you clicked a phishing link, what should you do first?",
options: [
"Change your passwords immediately",
"Ignore it",
"Delete your browser",
"Restart your computer"
],
answer: 0
}
];

let currentQuestion = 0;
let score = 0;

const question = document.getElementById("question");
const answers = document.getElementById("answers");
const progressBar = document.getElementById("progressBar");
const scoreText = document.getElementById("score");

function loadQuestion() {

progressBar.style.width = `${(currentQuestion / quizData.length) * 100}%`;

question.innerText = quizData[currentQuestion].question;

answers.innerHTML = "";

quizData[currentQuestion].options.forEach((option, index) => {

answers.innerHTML += `
<label class="block bg-slate-700 hover:bg-cyan-600 p-4 rounded-lg cursor-pointer">
<input type="radio" name="answer" value="${index}" class="mr-3">
${option}
</label>
`;

});

}

loadQuestion();

function nextQuestion() {

const selected = document.querySelector('input[name="answer"]:checked');

if (!selected) {
alert("Please select an answer.");
return;
}

if (parseInt(selected.value) === quizData[currentQuestion].answer) {
score++;
}

currentQuestion++;

if (currentQuestion < quizData.length) {

loadQuestion();

} else {

progressBar.style.width = "100%";

question.innerHTML = "🎉 Quiz Completed Successfully!";

answers.innerHTML = "";

scoreText.innerHTML = `Your Score: ${score} / ${quizData.length}`;

document.querySelector("#quiz button").style.display = "none";

if (score >= 7) {
document.getElementById("certificate").classList.remove("hidden");
}

}

}