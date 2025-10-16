const navToggle = document.getElementById("navToggle");
const siteNav = document.getElementById("siteNav");

navToggle.addEventListener("click", () => {
  navToggle.classList.toggle("open");
  siteNav.classList.toggle("active");

  // Percikan listrik acak ekstra
  for (let i = 0; i < 6; i++) {
    // lebih banyak percikan
    const spark = document.createElement("span");
    spark.classList.add("spark");

    // posisi acak di sekitar hamburger
    spark.style.top = `${Math.random() * 40 - 10}px`;
    spark.style.left = `${Math.random() * 40 - 10}px`;
    spark.style.opacity = 1;

    // tambahkan ke DOM sementara
    navToggle.appendChild(spark);

    // animasi hilang
    setTimeout(() => {
      spark.style.opacity = 0;
      spark.remove();
    }, 500 + Math.random() * 300); // durasi acak
  }
});

// login
const neonButtons = document.querySelectorAll(".neon-btn");

neonButtons.forEach((btn) => {
  btn.addEventListener("mouseenter", () => {
    const spark = document.createElement("span");
    spark.classList.add("spark");
    spark.style.position = "absolute";
    spark.style.width = "6px";
    spark.style.height = "6px";
    spark.style.background = "#0ff";
    spark.style.borderRadius = "50%";
    spark.style.top = `${Math.random() * 100}%`;
    spark.style.left = `${Math.random() * 100}%`;
    spark.style.opacity = 1;
    spark.style.filter = "drop-shadow(0 0 8px #0ff) drop-shadow(0 0 16px #00f)";
    btn.appendChild(spark);
    setTimeout(() => spark.remove(), 400 + Math.random() * 200);
  });
});

/* =========================
   NEON AUDIO ON HOVER
========================= */
// Neon click + sound effect untuk seluruh website
const neonSound = document.getElementById("neon-sound");

document.addEventListener("click", (e) => {
  // Mainkan suara neon
  neonSound.currentTime = 0;
  neonSound.play();

  // Buat efek neon visual
  const neonCircle = document.createElement("div");
  neonCircle.classList.add("neon-click");

  // Posisi klik
  neonCircle.style.left = `${e.pageX - 10}px`;
  neonCircle.style.top = `${e.pageY - 10}px`;

  document.body.appendChild(neonCircle);

  // Hapus setelah animasi selesai
  neonCircle.addEventListener("animationend", () => {
    neonCircle.remove();
  });
});

// ========== GAME FILTER ==========
const filterButtons = document.querySelectorAll(".provider-btn");
const gameCards = document.querySelectorAll(".game-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const category = btn.dataset.provider;
    gameCards.forEach((card) => {
      card.style.display = category === "all" || card.dataset.provider === category ? "block" : "none";
    });
  });
});

// ========== POPUP ==========
const popup = document.querySelector(".popup");
const popupImg = popup.querySelector("img");
const popupTitle = popup.querySelector("h3");
const popupDesc = popup.querySelector("p");
const popupClose = popup.querySelector(".close");

const popupPlay = popup.querySelector(".play-btn");
const popupDemo = popup.querySelector(".demo-btn");

gameCards.forEach((card) => {
  card.addEventListener("click", () => {
    const imgSrc = card.querySelector("img").src;
    const title = card.querySelector("h3").innerText;

    popupImg.src = imgSrc;
    popupTitle.innerText = title;
    popupDesc.innerText = "Nikmati pengalaman bermain slot " + title + " dengan grafik neon futuristik, RTP tinggi, dan fitur bonus yang spektakuler!";
    popup.style.display = "flex";

    popupPlay.onclick = () => {
      window.open("https://togel-rrtoto.site/", "_blank");
    };
    popupDemo.onclick = () => {
      alert("Demo mode " + title + " belum tersedia.");
    };
  });
});

// Tutup popup
popupClose.addEventListener("click", () => {
  popup.style.display = "none";
});

// Tutup popup jika klik luar area
window.addEventListener("click", (e) => {
  if (e.target === popup) popup.style.display = "none";
});

// ========== ANIMASI MUNCUL SATU PER SATU ==========
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add("visible");
        }, i * 120);
      }
    });
  },
  { threshold: 0.1 }
);

gameCards.forEach((card) => {
  card.classList.add("hidden");
  observer.observe(card);
});

// Tambahkan animasi fade dari CSS
const style = document.createElement("style");
style.textContent = `
.game-card.hidden {opacity: 0; transform: translateY(30px);}
.game-card.visible {opacity: 1; transform: translateY(0); transition: all 0.5s ease;}
`;
document.head.appendChild(style);

/* =========================
   CANVAS BACKGROUND
========================= */
const bgCanvas = document.getElementById("bg-canvas");
const fogCanvas = document.getElementById("fog-canvas");
const lightningCanvas = document.getElementById("lightning-canvas");

[bgCanvas, fogCanvas, lightningCanvas].forEach((c) => {
  c.width = window.innerWidth;
  c.height = window.innerHeight;
});

const bgCtx = bgCanvas.getContext("2d");
const fogCtx = fogCanvas.getContext("2d");
const lightningCtx = lightningCanvas.getContext("2d");

/* PARTICLE BACKGROUND */
let particles = [];
for (let i = 0; i < 120; i++) {
  particles.push({
    x: Math.random() * bgCanvas.width,
    y: Math.random() * bgCanvas.height,
    r: Math.random() * 2 + 1,
    speed: Math.random() * 0.7,
  });
}

function animateParticles() {
  bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
  particles.forEach((p) => {
    p.y -= p.speed;
    if (p.y < 0) p.y = bgCanvas.height;
    bgCtx.beginPath();
    bgCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    bgCtx.fillStyle = "#0ff";
    bgCtx.fill();
  });
  requestAnimationFrame(animateParticles);
}
animateParticles();

/* FOG EFFECT */
let fogParticles = [];
for (let i = 0; i < 60; i++) {
  fogParticles.push({
    x: Math.random() * fogCanvas.width,
    y: Math.random() * fogCanvas.height,
    r: Math.random() * 50 + 20,
    alpha: Math.random() * 0.05,
  });
}

function animateFog() {
  fogCtx.clearRect(0, 0, fogCanvas.width, fogCanvas.height);
  fogParticles.forEach((f) => {
    f.y -= 0.2;
    if (f.y < -f.r) f.y = fogCanvas.height + f.r;
    fogCtx.beginPath();
    fogCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    fogCtx.fillStyle = `rgba(0,255,255,${f.alpha})`;
    fogCtx.fill();
  });
  requestAnimationFrame(animateFog);
}
animateFog();

/* LIGHTNING EFFECT */
function lightningFlash() {
  lightningCtx.clearRect(0, 0, lightningCanvas.width, lightningCanvas.height);
  if (Math.random() < 0.02) {
    // 2% chance
    let x = Math.random() * lightningCanvas.width;
    lightningCtx.strokeStyle = "#0ff";
    lightningCtx.lineWidth = 2;
    lightningCtx.beginPath();
    lightningCtx.moveTo(x, 0);
    lightningCtx.lineTo(x + Math.random() * 20 - 10, lightningCanvas.height);
    lightningCtx.stroke();
  }
  requestAnimationFrame(lightningFlash);
}
lightningFlash();

/* =========================
   WINDOW RESIZE HANDLER
========================= */
window.addEventListener("resize", () => {
  [bgCanvas, fogCanvas, lightningCanvas].forEach((c) => {
    c.width = window.innerWidth;
    c.height = window.innerHeight;
  });
});

// Live Wins Scroll
const liveWinsList = document.getElementById("liveWinsList");

// Avatar pool
const avatars = [
  "https://i.pravatar.cc/42?img=1",
  "https://i.pravatar.cc/42?img=2",
  "https://i.pravatar.cc/42?img=3",
  "https://i.pravatar.cc/42?img=4",
  "https://i.pravatar.cc/42?img=5",
  "https://i.pravatar.cc/42?img=6",
  "https://i.pravatar.cc/42?img=7",
];

// Game list
const games = ["Gates of Olympus", "Starlight Princess", "Sweet Bonanza", "Sugar Rush", "Wild West Gold", "Aztec Gems", "Great Rhino", "Power of Thor", "Bonanza Gold"];

function randomName() {
  const names = ["Andi", "Budi", "Sari", "Rina", "Tono", "Lina", "Joko", "Nina", "Dimas", "Putri"];
  return names[Math.floor(Math.random() * names.length)];
}

function randomAmount() {
  const num = Math.floor(Math.random() * 900000) + 100000;
  return "Rp " + num.toLocaleString("id-ID");
}

function createWinItem() {
  const li = document.createElement("li");
  li.classList.add("live-win-item");

  const avatar = document.createElement("img");
  avatar.src = avatars[Math.floor(Math.random() * avatars.length)];
  avatar.classList.add("live-win-avatar");

  const text = document.createElement("div");
  text.classList.add("live-win-text");
  const winner = randomName();
  const game = games[Math.floor(Math.random() * games.length)];
  text.innerHTML = `<span>${winner}</span> menang besar di <b>${game}</b>`;

  const amount = document.createElement("div");
  amount.classList.add("live-win-amount");
  amount.textContent = randomAmount();

  li.appendChild(avatar);
  li.appendChild(text);
  li.appendChild(amount);

  return li;
}

let wins = [];

// Update winners
function updateWins() {
  const newItem = createWinItem();
  liveWinsList.appendChild(newItem);
  wins.push(newItem);

  if (wins.length > 5) {
    const first = wins.shift();
    first.classList.add("fade-out");
    setTimeout(() => first.remove(), 600);
  }
}

// Initial 5 winners
for (let i = 0; i < 5; i++) {
  updateWins();
}

// Real-time update every 4.5s
setInterval(updateWins, 4500);

// ========== TESTIMONI OTOMATIS ==========

// Avatar & nama acak untuk simulasi pemain nyata
const avatarSources = [
  "https://randomuser.me/api/portraits/men/12.jpg",
  "https://randomuser.me/api/portraits/women/23.jpg",
  "https://randomuser.me/api/portraits/men/44.jpg",
  "https://randomuser.me/api/portraits/women/56.jpg",
  "https://randomuser.me/api/portraits/men/65.jpg",
  "https://randomuser.me/api/portraits/women/72.jpg",
  "https://randomuser.me/api/portraits/men/88.jpg",
  "https://randomuser.me/api/portraits/women/91.jpg",
];

const players = [
  { name: "Ardi", city: "Jakarta", text: "Bonus cepat cair dan service cepat banget!" },
  { name: "Sari", city: "Bandung", text: "Grafis neon dan efek slot-nya luar biasa keren 🔥" },
  { name: "Rizal", city: "Surabaya", text: "RRTOTO bikin menang terus, mantap banget!" },
  { name: "Dewi", city: "Medan", text: "Sensasi main futuristik — jackpot-nya sering keluar!" },
  { name: "Fajar", city: "Makassar", text: "UI modern banget, beda dari situs slot lain 😍" },
  { name: "Rina", city: "Yogyakarta", text: "Main tiap malam, selalu ada cashback dan promo baru!" },
];

// Membuat kartu testimoni
const grid = document.getElementById("testimoniGrid");

function createCard(player) {
  const avatar = avatarSources[Math.floor(Math.random() * avatarSources.length)];
  const card = document.createElement("div");
  card.className = "testimoni-card";
  card.innerHTML = `
    <div class="avatar">
      <img src="${avatar}" alt="${player.name}" />
    </div>
    <div class="testimoni-content">
      <p>“${player.text}”</p>
      <h4>${player.name} <span>• ${player.city}</span></h4>
    </div>
  `;
  return card;
}

// Menampilkan beberapa testimoni acak sekaligus
function showRandomTestimonials() {
  grid.innerHTML = "";
  const shuffled = players.sort(() => 0.5 - Math.random());
  const selected = shuffled.slice(0, 3);
  selected.forEach((p) => grid.appendChild(createCard(p)));
}

// Jalankan pertama kali
showRandomTestimonials();

// Update otomatis setiap 10 detik
setInterval(showRandomTestimonials, 10000);

// ====== News Popup JS ======
document.addEventListener("DOMContentLoaded", () => {
  // Ambil semua news item
  const newsItems = document.querySelectorAll(".news-item");

  // Buat popup container
  let popup = document.createElement("div");
  popup.classList.add("news-popup");
  popup.innerHTML = `
    <span class="close-popup">&times;</span>
    <img src="" alt="News Image" id="popupImg" />
    <h3 id="popupTitle"></h3>
    <p id="popupDesc"></p>
    <a href="#gamesGrid" class="hero-btn">🎮 Main Sekarang</a>
  `;
  document.body.appendChild(popup);

  const popupImg = popup.querySelector("#popupImg");
  const popupTitle = popup.querySelector("#popupTitle");
  const popupDesc = popup.querySelector("#popupDesc");
  const closeBtn = popup.querySelector(".close-popup");

  // Fungsi buka popup
  newsItems.forEach((item) => {
    item.addEventListener("click", () => {
      const title = item.getAttribute("data-title") || item.querySelector(".news-title").innerText;
      const img = item.getAttribute("data-img") || item.querySelector(".thumb img").src;
      const desc = item.getAttribute("data-desc") || item.querySelector(".news-excerpt").innerText;

      popupImg.src = img;
      popupTitle.innerText = title;
      popupDesc.innerText = desc;

      popup.classList.add("active");
    });
  });

  // Fungsi tutup popup
  closeBtn.addEventListener("click", () => {
    popup.classList.remove("active");
  });

  // Tutup popup klik di luar
  popup.addEventListener("click", (e) => {
    if (e.target === popup) {
      popup.classList.remove("active");
    }
  });

  // Tutup dengan ESC
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      popup.classList.remove("active");
    }
  });
});

// === Toggle Chat ===
// Ambil elemen
const chatBubble = document.getElementById("chatBubble");
const liveChatWidget = document.getElementById("liveChatWidget");
const toggleChat = document.getElementById("toggleChat");
const chatBody = document.getElementById("chatBody");
const liveChatList = document.getElementById("liveChatList");
const chatMessage = document.getElementById("chatMessage");
const sendChat = document.getElementById("sendChat");
const promoLogo = document.getElementById("promoLogo");

// Toggle chat bubble
chatBubble.addEventListener("click", () => {
  liveChatWidget.classList.toggle("active");
});

// Toggle panel
toggleChat.addEventListener("click", () => {
  if (liveChatWidget.classList.contains("active")) {
    liveChatWidget.classList.remove("active");
    toggleChat.textContent = "+";
  } else {
    liveChatWidget.classList.add("active");
    toggleChat.textContent = "−";
  }
});

// Tambah pesan user/admin
function addChatMessage(sender, message) {
  const li = document.createElement("li");
  li.innerHTML = `<b>${sender}:</b> ${message}`;
  liveChatList.appendChild(li);
  chatBody.scrollTop = chatBody.scrollHeight;
}

// Admin mengetik per karakter
function typeAdminMessage(message, speed = 40) {
  const li = document.createElement("li");
  li.innerHTML = `<b>Admin:</b> <span class="typed-message"></span>`;
  liveChatList.appendChild(li);
  chatBody.scrollTop = chatBody.scrollHeight;

  const typedSpan = li.querySelector(".typed-message");
  let index = 0;

  function type() {
    if (index < message.length) {
      typedSpan.innerHTML += message[index];
      index++;
      chatBody.scrollTop = chatBody.scrollHeight;
      setTimeout(type, speed);
    }
  }
  type();
}

// Event tombol kirim
sendChat.addEventListener("click", () => {
  const msg = chatMessage.value.trim();
  if (!msg) return;

  addChatMessage("Anda", msg);
  chatMessage.value = "";

  if (neonSound) {
    neonSound.currentTime = 0;
    neonSound.play();
  }

  // Admin balas otomatis
  const responses = [
    "🎁 Promo hari ini: Bonus 100% + cashback 10% untuk member baru!",
    "🔥 Nikmati spin gratis di game slot terbaru!",
    "💎 Jackpot besar tersedia di Gates of Olympus!",
    "🎲 Game baru: Starlight Princess siap dimainkan!",
    "💥 Jangan lewatkan free spin harian sekarang!",
    "📢 Klik logo promo untuk info bonus eksklusif!",
  ];
  const randomResp = responses[Math.floor(Math.random() * responses.length)];
  typeAdminMessage(randomResp);
});

// Enter kirim
chatMessage.addEventListener("keydown", (e) => {
  if (e.key === "Enter") sendChat.click();
});

// Logo promo klik langsung muncul link
promoLogo.addEventListener("click", () => {
  const promoMessage = `<a href="https://rrtoto.com/promo" target="_blank">🎁 Klik disini untuk klaim bonus 100RB member baru!</a>`;
  typeAdminMessage(promoMessage);
});
