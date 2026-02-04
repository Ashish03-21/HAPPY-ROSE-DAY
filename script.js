let started = false;
let bgMusic;

function startExperience() {
  if (started) return;
  started = true;

  const startScreen = document.getElementById("startScreen");
  const scene = document.querySelector(".scene");
  const person = document.querySelector(".person");

  startScreen.style.display = "none";
  scene.classList.remove("hidden");

  bgMusic = new Audio("music.mp3");
  bgMusic.loop = true;
  bgMusic.volume = 0.6;
  bgMusic.play();

  setTimeout(() => splitPerson(person), 5200);
  startPetals();
}

function splitPerson(person) {
  const rect = person.getBoundingClientRect();

  for (let i = 0; i < 20; i++) {
    const piece = document.createElement("img");
    piece.src = "petal.png";
    piece.className = "person-piece";

    piece.style.left = rect.left + Math.random() * rect.width + "px";
    piece.style.top = rect.top + Math.random() * rect.height + "px";
    piece.style.animationDuration = 3 + Math.random() * 2 + "s";

    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 5000);
  }

  person.style.display = "none";
}

function startPetals() {
  setInterval(() => {
    const petal = document.createElement("img");
    petal.src = "petal.png";
    petal.className = "petal";

    petal.style.left = Math.random() * window.innerWidth + "px";
    petal.style.animationDuration = 4 + Math.random() * 4 + "s";

    document.body.appendChild(petal);
    setTimeout(() => petal.remove(), 9000);
  }, 120);
}
