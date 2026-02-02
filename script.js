// Elements
const envelope = document.getElementById("envelope-container");
const letter = document.getElementById("letter-container");
const letterWindow = document.querySelector(".letter-window");
const noBtn = document.querySelector(".no-btn");
const yesBtn = document.querySelector(".yes-btn");
const title = document.getElementById("letter-title");
const catImg = document.getElementById("letter-cat");
const buttons = document.getElementById("letter-buttons");
const finalText = document.getElementById("final-text");
const heartsBg = document.getElementById("hearts-bg");

envelope.addEventListener("click", () => {
    envelope.style.display = "none";
    letter.style.display = "flex";
    setTimeout(() => letterWindow.classList.add("open"), 50);
});

noBtn.addEventListener("mouseover", () => {
    catImg.src = "cat_shy.gif";

    const distance = 220;
    const angle = Math.random() * Math.PI * 2;
    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;

    noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

yesBtn.addEventListener("click", () => {
    title.textContent = "She said YES!!! 💕";
    catImg.src = "cat_dance.gif";
    letterWindow.classList.add("final");
    buttons.style.display = "none";
    finalText.style.display = "block";

    for (let i = 0; i < 30; i++) {
        setTimeout(spawnHeart, i * 120);
    }
});

function spawnHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.textContent = "💖";
    heart.style.left = Math.random() * 100 + "vw";
    // size and duration for burst
    const size = 20 + Math.random() * 28;
    heart.style.fontSize = size + "px";
    const duration = 3 + Math.random() * 2;
    heart.style.animationDuration = duration + "s";
    (heartsBg || document.body).appendChild(heart);
    setTimeout(() => heart.remove(), duration * 1000 + 200);
}

// Continuous background spawning (subtle)
function spawnBackgroundHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.textContent = "💗";
    heart.style.left = Math.random() * 100 + "vw";
    const size = 12 + Math.random() * 36;
    heart.style.fontSize = size + "px";
    heart.style.opacity = (0.25 + Math.random() * 0.7).toString();
    const duration = 6 + Math.random() * 6;
    heart.style.animationDuration = duration + "s";
    (heartsBg || document.body).appendChild(heart);
    setTimeout(() => heart.remove(), duration * 1000 + 500);
}

// start background heart spawning at random intervals
setInterval(() => {
    spawnBackgroundHeart();
}, 900);
