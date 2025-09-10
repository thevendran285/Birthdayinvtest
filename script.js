// Card flip with complex flip-back
const card = document.getElementById('inviteCard');
card.addEventListener('click', () => {
  const isFlipped = card.classList.contains('flipped');
  card.classList.toggle('flipped');

  if (isFlipped) {
    triggerFlipBackEffects();
  }
});

// Countdown
const countdownEl = document.getElementById("countdown");
const targetDate = new Date("Nov 15, 2025 19:00:00").getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const distance = targetDate - now;

  if (distance < 0) {
    countdownEl.innerHTML = "🎉 It's Party Time! 🎉";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  countdownEl.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
}
setInterval(updateCountdown, 1000);

// Confetti
const confettiCanvas = document.getElementById("confetti");
const ctx = confettiCanvas.getContext("2d");
confettiCanvas.width = window.innerWidth;
confettiCanvas.height = window.innerHeight;

const confetti = Array.from({ length: 100 }).map(() => ({
  x: Math.random() * confettiCanvas.width,
  y: Math.random() * confettiCanvas.height,
  r: Math.random() * 6 + 4,
  d: Math.random() * 10,
  color: `hsl(${Math.random() * 360}, 70%, 70%)`
}));

function drawConfetti() {
  ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  confetti.forEach(c => {
    ctx.fillStyle = c.color;
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2, true);
    ctx.fill();
  });
  updateConfetti();
}

function updateConfetti() {
  confetti.forEach(c => {
    c.y += Math.cos(c.d) + 1;
    c.x += Math.sin(c.d);
    if (c.y > confettiCanvas.height) {
      c.x = Math.random() * confettiCanvas.width;
      c.y = -10;
    }
  });
}
setInterval(drawConfetti, 30);

// Balloons
const balloons = document.getElementById("balloons");
function createBalloon() {
  const balloon = document.createElement("div");
  balloon.classList.add("balloon");
  balloon.style.left = Math.random() * 100 + "vw";
  balloon.style.background = `radial-gradient(circle at 30% 30%, hsl(${Math.random()*360},70%,80%), hsl(${Math.random()*360},70%,50%))`;
  balloon.style.animationDuration = Math.random() * 5 + 7 + "s";
  balloons.appendChild(balloon);
  setTimeout(() => balloon.remove(), 12000);
}
setInterval(createBalloon, 1500);

// QR Code
new QRCode(document.getElementById("qrcode"), {
  text: "https://waze.com/ul",
  width: 120,
  height: 120
});

// Music toggle
const musicToggle = document.getElementById("musicToggle");
const musicPlayer = document.getElementById("musicPlayer");

let musicOn = true;
musicToggle.addEventListener("click", () => {
  if (musicOn) {
    musicPlayer.src = "";
    musicToggle.textContent = "🔇";
  } else {
    musicPlayer.src = "https://www.youtube.com/embed/Ho32Oh6b4jc?autoplay=1&loop=1&playlist=Ho32Oh6b4jc";
    musicToggle.textContent = "🎵";
  }
  musicOn = !musicOn;
});

// Complex Flip-back Effects
function triggerFlipBackEffects() {
  const cardFace = card.querySelector('.card-face');

  // Glow Pulse
  cardFace.classList.add('card-glow');
  setTimeout(() => cardFace.classList.remove('card-glow'), 600);

  // Trailing Confetti Burst
  for (let i = 0; i < 20; i++) {
    const x = card.offsetLeft + card.offsetWidth / 2;
    const y = card.offsetTop + card.offsetHeight / 2;
    const c = { x, y, r: Math.random() * 4 + 2, dX: Math.random() * 6 - 3, dY: Math.random() * -6 - 2, color: `hsl(${Math.random()*360},70%,80%)` };
    burstConfetti.push(c);
  }
}

let burstConfetti = [];
function animateBurstConfetti() {
  burstConfetti.forEach((c, index) => {
    ctx.fillStyle = c.color;
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    ctx.fill();
    c.x += c.dX;
    c.y += c.dY;
    c.r *= 0.95;
    if (c.r < 0.5) burstConfetti.splice(index,1);
  });
  requestAnimationFrame(animateBurstConfetti);
}
animateBurstConfetti();
