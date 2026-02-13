let currentScene = 1;
let yesScale = 1;
let noClicks = 0;
let currentPhotoIndex = 1;
const totalPhotos = 71;
let giftsOpened = 0;

function nextScene() {
  if (currentScene === 1) {
    document.getElementById("bgMusic").play().catch(e => console.log("Music play blocked"));
  }

  const sceneFlow = { 
    1: "scene1", 2: "scene2", 3: "scene3", 4: "scene4", 
    4.2: "sceneNotes", 4.5: "sceneGallery", 5: "sceneGifts", 
    5.5: "sceneLetter", 5.8: "sceneFinalMessage", 6: "scene6" 
  };

  const currentID = sceneFlow[currentScene];
  
  if (currentScene === 4) { currentScene = 4.2; }
  else if (currentScene === 4.2) { currentScene = 4.5; updateSlide(); }
  else if (currentScene === 4.5) { currentScene = 5; }
  else if (currentScene === 5) { currentScene = 5.5; }
  else if (currentScene === 5.5) { currentScene = 5.8; }
  else if (currentScene === 5.8) { currentScene = 6; }
  else { currentScene++; }

  document.getElementById(currentID).classList.remove("active");
  document.getElementById(sceneFlow[currentScene]).classList.add("active");
}

function openGift(id, element) {
  if (!element.classList.contains('open')) {
    element.classList.add('open');
    giftsOpened++;
    if (giftsOpened === 3) {
      document.getElementById('to-letter').style.display = 'block';
    }
  }
}

function updateSlide() {
  const img = document.getElementById("current-slide");
  const counter = document.getElementById("slide-counter");
  const finishBtn = document.getElementById("finish-gallery");
  const num = currentPhotoIndex.toString().padStart(3, '0');
  img.style.opacity = 0;
  setTimeout(() => {
    img.src = `assets/photos/${num}.jpeg`;
    img.onerror = function() { if (!this.src.endsWith('.jpg')) this.src = `assets/photos/${num}.jpg`; };
    img.style.opacity = 1;
    counter.innerText = `${currentPhotoIndex} / ${totalPhotos}`;
    if (currentPhotoIndex >= 5) finishBtn.style.display = "block";
  }, 200);
}

function nextSlide() { if (currentPhotoIndex < totalPhotos) { currentPhotoIndex++; updateSlide(); } }
function prevSlide() { if (currentPhotoIndex > 1) { currentPhotoIndex--; updateSlide(); } }

const noBtn = document.getElementById("noBtn");
const yesBtn = document.querySelector(".yes");
const phrases = ["Are you sure? 🥺", "Think again! 🐧", "Puchuuu please? ✨", "Surely not... 💔", "I'll be very sad... 😭"];

if (noBtn) {
  noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * (window.innerWidth - 150);
    const y = Math.random() * (window.innerHeight - 100);
    noBtn.style.position = "absolute";
    noBtn.style.left = `${x}px`; noBtn.style.top = `${y}px`;
    yesScale += 0.4; yesBtn.style.transform = `scale(${yesScale})`;
    document.getElementById("warning").innerText = phrases[noClicks % phrases.length];
    noClicks++;
  });
}

function yesClicked() { nextScene(); setInterval(createHeart, 150); }

function createHeart() {
  const container = document.getElementById("hearts-container");
  const heart = document.createElement("div");
  heart.classList.add("heart"); heart.innerHTML = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 20 + 10 + "px";
  heart.style.animationDuration = Math.random() * 3 + 2 + "s";
  container.appendChild(heart);
  setTimeout(() => heart.remove(), 5000);
}
setInterval(createHeart, 400);