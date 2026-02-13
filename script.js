let currentQuestion = 0;

const questions = [
  {
    question: "Who fell in love first? 😂",
    options: ["You, obviously 💅🤣", "Me… but you deny it 😌🔥"],
    image: "images/img1.jpeg"
  },
  {
    question: "What is the best date we went on together? 😏",
    options: ["Maredumilli Candle Night 🙃", "Guntur Movie Date 😇"],
    image: "images/img2.jpeg"
  },
  {
    question: "Will you be my Valentine? 💖",
    options: ["Yes 💘", "No 😏"],
    image: "images/img3.jpeg"
  }
];

function startQuiz() {
  currentQuestion = 0;
  showQuestion();
}

function showQuestion() {
  const title = document.getElementById("title");
  const message = document.getElementById("message");
  const optionsDiv = document.getElementById("options");
  const photo = document.getElementById("photo");

  optionsDiv.innerHTML = "";

  const q = questions[currentQuestion];

  title.innerText = `Question ${currentQuestion + 1} 😍`;
  message.innerText = q.question;

  // SHOW IMAGE FOR EVERY QUESTION
  photo.src = q.image;
  photo.style.display = "block";

  q.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.className = "btn";
    btn.innerText = option;
    btn.onclick = () => handleAnswer(index);
    optionsDiv.appendChild(btn);
  });
}

function handleAnswer(index) {
  if (currentQuestion === questions.length - 1) {
    launchConfetti();

    if (index === 0) {
      alert("I knew you’d say YES 😌💖");
    } else {
      alert("Oops you don't have that option😏💘");
    }

    setTimeout(showFinalPage, 800);
    return;
  }

  currentQuestion++;
  showQuestion();
}

function showFinalPage() {
  const title = document.getElementById("title");
  const message = document.getElementById("message");
  const optionsDiv = document.getElementById("options");
  const photo = document.getElementById("photo");

  title.innerText = "YAYYY 💘";
  message.innerText = "Happy Valentine’s Day Dinesh ❤️";
  optionsDiv.innerHTML = "";

  photo.src = "images/img5.jpeg";
  photo.style.display = "block";
}

// 🎉 CONFETTI
function launchConfetti() {
  for (let i = 0; i < 40; i++) {
    const confetti = document.createElement("div");
    confetti.className = "confetti";
    confetti.innerText = "❤️";
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.animationDuration = Math.random() * 2 + 2 + "s";
    document.body.appendChild(confetti);

    setTimeout(() => confetti.remove(), 4000);
  }
}
