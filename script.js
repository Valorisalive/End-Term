document.body.className = "bg-default";

const app = document.getElementById("app");

/* ========================= */
/* QUESTION BANK */
/* ========================= */

const questionBank = [

/* ========================= */
/* SHOWS & MOVIES */
/* ========================= */
{
  q: "Who pilots Eva Unit-01?",
  options: ["Rei Ayanami", "Asuka Langley", "Shinji Ikari", "Kaworu Nagisa"],
  answer: 2,
  category: "Shows & Movies"
},
{
  q: "What organization opposes the Angels in Evangelion?",
  options: ["SEELE", "NERV", "GEHIRN", "WILLE"],
  answer: 1,
  category: "Shows & Movies"
},
{
  q: "Which Gundam series belongs to the Universal Century timeline?",
  options: ["Wing", "Iron-Blooded Orphans", "Mobile Suit Gundam", "G Gundam"],
  answer: 2,
  category: "Shows & Movies"
},
{
  q: "What is RX-78-2?",
  options: ["A Zaku", "A Gundam", "A Mobile Armor", "A Battleship"],
  answer: 1,
  category: "Shows & Movies"
},
{
  q: "Lucifer Morningstar is based on a comic from which publisher?",
  options: ["Marvel", "Image", "DC", "Dark Horse"],
  answer: 2,
  category: "Shows & Movies"
},
{
  q: "Which city does Batman protect?",
  options: ["Metropolis", "Central City", "Gotham", "Star City"],
  answer: 2,
  category: "Shows & Movies"
},
{
  q: "Who directed The Dark Knight trilogy?",
  options: ["Zack Snyder", "Christopher Nolan", "Tim Burton", "James Gunn"],
  answer: 1,
  category: "Shows & Movies"
},
{
  q: "What metal is bonded to Wolverine’s skeleton?",
  options: ["Vibranium", "Adamantium", "Titanium", "Carbonadium"],
  answer: 1,
  category: "Shows & Movies"
},
{
  q: "Who is the Winter Soldier?",
  options: ["Steve Rogers", "Sam Wilson", "Bucky Barnes", "Clint Barton"],
  answer: 2,
  category: "Shows & Movies"
},
{
  q: "Which Marvel hero uses the Eye of Agamotto?",
  options: ["Iron Man", "Doctor Strange", "Thor", "Loki"],
  answer: 1,
  category: "Shows & Movies"
},

/* ========================= */
/* MUSIC */
/* ========================= */
{
  q: "Which Kanye West album features 'Stronger'?",
  options: ["Graduation", "Yeezus", "Donda", "808s & Heartbreak"],
  answer: 0,
  category: "Music"
},
{
  q: "Yoko Takahashi is best known for which song?",
  options: ["Cruel Angel’s Thesis", "Tank!", "Fly Me to the Moon", "Blue Bird"],
  answer: 0,
  category: "Music"
},
{
  q: "Which genre is Armin van Buuren associated with?",
  options: ["House", "Trance", "Techno", "Dubstep"],
  answer: 1,
  category: "Music"
},
{
  q: "Which Martin Garrix track launched his career?",
  options: ["Animals", "Forbidden Voices", "Virus", "Scared to Be Lonely"],
  answer: 0,
  category: "Music"
},
{
  q: "David Guetta is primarily known for which genre?",
  options: ["Hip-Hop", "EDM", "Rock", "Jazz"],
  answer: 1,
  category: "Music"
},
{
  q: "Which DJ co-founded Armada Music?",
  options: ["Tiësto", "Armin van Buuren", "Hardwell", "Deadmau5"],
  answer: 1,
  category: "Music"
},
{
  q: "Which Kanye album marked a darker, minimal sound?",
  options: ["Graduation", "Yeezus", "Late Registration", "College Dropout"],
  answer: 1,
  category: "Music"
},
{
  q: "Which festival is strongly associated with EDM?",
  options: ["Coachella", "Tomorrowland", "Woodstock", "Glastonbury"],
  answer: 1,
  category: "Music"
},

/* ========================= */
/* GENERAL KNOWLEDGE */
/* ========================= */
{
  q: "Which planet has the most moons?",
  options: ["Jupiter", "Saturn", "Uranus", "Neptune"],
  answer: 1,
  category: "General Knowledge"
},
{
  q: "Who was the first woman in space?",
  options: ["Sally Ride", "Valentina Tereshkova", "Mae Jemison", "Kalpana Chawla"],
  answer: 1,
  category: "General Knowledge"
},
{
  q: "Which country first landed a rover on the Moon’s far side?",
  options: ["USA", "Russia", "China", "India"],
  answer: 2,
  category: "General Knowledge"
},
{
  q: "Which civilization built Machu Picchu?",
  options: ["Aztec", "Maya", "Inca", "Olmec"],
  answer: 2,
  category: "General Knowledge"
},
{
  q: "Which spice gives paella its signature color?",
  options: ["Paprika", "Turmeric", "Saffron", "Cumin"],
  answer: 2,
  category: "General Knowledge"
},
{
  q: "Which element has the symbol Fe?",
  options: ["Fluorine", "Iron", "Fermium", "Lead"],
  answer: 1,
  category: "General Knowledge"
},

/* ========================= */
/* CARS & MOTORCYCLES */
/* ========================= */
{
  q: "Which motorcycle brand uses the Ninja name?",
  options: ["Yamaha", "Kawasaki", "Suzuki", "Honda"],
  answer: 1,
  category: "Cars & Motorcycles"
},
{
  q: "Which company revived Bimota?",
  options: ["Ducati", "Kawasaki", "Honda", "BMW"],
  answer: 1,
  category: "Cars & Motorcycles"
},
{
  q: "Which engine layout is common in MotoGP?",
  options: ["V-Twin", "Inline-4", "Single Cylinder", "Boxer"],
  answer: 1,
  category: "Cars & Motorcycles"
},
{
  q: "What does VTEC stand for?",
  options: [
    "Variable Timing Engine Control",
    "Valve Timing Electronic Control",
    "Variable Valve Timing and Lift Electronic Control",
    "Variable Torque Engine Control"
  ],
  answer: 2,
  category: "Cars & Motorcycles"
},
{
  q: "Which brand produces the Hayabusa?",
  options: ["Yamaha", "Suzuki", "Kawasaki", "Honda"],
  answer: 1,
  category: "Cars & Motorcycles"
},

/* ========================= */
/* TECHNOLOGY */
/* ========================= */
{
  q: "Which company manufactures chips for Apple?",
  options: ["Intel", "Samsung", "TSMC", "Qualcomm"],
  answer: 2,
  category: "Technology"
},
{
  q: "Which company designs ARM processors?",
  options: ["Intel", "AMD", "ARM Holdings", "Qualcomm"],
  answer: 2,
  category: "Technology"
},
{
  q: "What does CPU stand for?",
  options: [
    "Central Processing Unit",
    "Core Performance Unit",
    "Control Processing Unit",
    "Central Power Utility"
  ],
  answer: 0,
  category: "Technology"
},
{
  q: "Which company leads EUV lithography?",
  options: ["TSMC", "ASML", "Intel", "Samsung"],
  answer: 1,
  category: "Technology"
},
{
  q: "What does RAM stand for?",
  options: [
    "Read Access Memory",
    "Random Access Memory",
    "Rapid Allocation Module",
    "Runtime Active Memory"
  ],
  answer: 1,
  category: "Technology"
}
];

/* ========================= */
/* APP STATE */
/* ========================= */

let questions = [];
let index = 0;
let score = 0;
let currentPoints = 10;
let time = 10;
let interval;

/* ========================= */
/* START SCREEN */
/* ========================= */

function startScreen() {
  const best = localStorage.getItem("bestScore") || 0;

  app.innerHTML = `
    <h1>Trivia Quiz</h1>
    <p style="text-align:center">Best Score: ${best}</p>

    <div class="categories">
      <button data-cat="Shows & Movies">Shows & Movies</button>
      <button data-cat="Music">Music</button>
      <button data-cat="General Knowledge">General Knowledge</button>
      <button data-cat="Cars & Motorcycles">Cars & Motorcycles</button>
      <button data-cat="Technology">Technology</button>
      <button data-cat="Surprise">🎲 Surprise Me!</button>
    </div>
  `;

  document.querySelectorAll(".categories button").forEach(btn => {
    btn.addEventListener("click", () =>
      startQuizWithCategory(btn.dataset.cat)
    );
  });
}

/* ========================= */
/* START QUIZ */
/* ========================= */

function startQuizWithCategory(category) {
  index = 0;
  score = 0;
  currentPoints = 10;

  const pool =
    category === "Surprise"
      ? questionBank
      : questionBank.filter(q => q.category === category);

  questions = [...pool].sort(() => Math.random() - 0.5).slice(0, 10);
  showQuestion();
}

/* ========================= */
/* QUESTION FLOW */
/* ========================= */

function showQuestion() {
  clearInterval(interval);
  time = 10;

  const q = questions[index];
  app.innerHTML = `
    <div style="text-align:center;font-size:14px;margin-bottom:6px;">
      Score: <strong>${score}</strong> |
      Question ${index + 1}/${questions.length} |
      Points: ${currentPoints}
    </div>
    <h2>${q.q}</h2>
    <div class="timer">Time: <span id="time">${time}</span>s</div>
    ${q.options.map((o, i) =>
      `<div class="option" data-i="${i}">${o}</div>`
    ).join("")}
  `;

  document.querySelectorAll(".option").forEach(opt =>
    opt.addEventListener("click", selectAnswer)
  );

  interval = setInterval(() => {
    time--;
    document.getElementById("time").innerText = time;
    if (time === 0) nextQuestion();
  }, 1000);
}

function selectAnswer(e) {
  clearInterval(interval);
  const selected = Number(e.target.dataset.i);
  const correct = questions[index].answer;

  document.querySelectorAll(".option").forEach((opt, i) => {
    opt.classList.add(i === correct ? "correct" : "wrong");
    opt.style.pointerEvents = "none";
  });

  if (selected === correct) score += currentPoints;
  currentPoints += 10;

  setTimeout(nextQuestion, 1000);
}

function nextQuestion() {
  index++;
  index < questions.length ? showQuestion() : showResult();
}

/* ========================= */
/* RESULT */
/* ========================= */

function showResult() {
  const totalQuestions = questions.length;

  const maxPossibleScore = totalQuestions * (totalQuestions + 1) * 5;
  const accuracy = score / maxPossibleScore;

  const best = Math.max(score, localStorage.getItem("bestScore") || 0);
  localStorage.setItem("bestScore", best);

  document.body.classList.add("show-result");

  document.body.classList.remove("bg-default");
  if (accuracy > 0.5) {
    document.body.classList.add("bg-success");
  } else {
    document.body.classList.add("bg-failure");
  }
  const resultMessage =
    accuracy > 0.5 ? "Well Done!" : "Better Luck Next Time!";
  app.innerHTML = `
    <div class="result-screen">
      <div class="result-minimal">
        <h1>${resultMessage}</h1>
        <p>
          Final Score: <strong>${score}</strong> ·
          Accuracy: <strong>${Math.round(accuracy * 100)}%</strong>
        </p>
        <button onclick="resetGame()">Restart</button>
      </div>
    </div>
  `;
}


function resetGame() {
  document.body.className = "bg-default";
  document.body.classList.remove("show-result");
  startScreen();
}

startScreen();
