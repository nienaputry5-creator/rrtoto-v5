// ====== FILTER PROVIDER (khusus Slot) ======
const providerButtons = document.querySelectorAll(".provider-filter button");
const gameCards = document.querySelectorAll("#slot .game-card");

providerButtons.forEach((button) => {
  button.addEventListener("click", () => {
    providerButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const provider = button.getAttribute("data-provider");
    gameCards.forEach((card) => {
      if (provider === "all" || card.dataset.provider === provider) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// ====== BACKGROUND PARTICLE (GELEMBUNG MELAYANG) ======
const canvas = document.getElementById("bg-canvas");
const ctx = canvas.getContext("2d");
let w, h;
let stars = [],
  fogs = [],
  sparks = [];

function resize() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
  init();
}
window.addEventListener("resize", resize);
resize();

function init() {
  stars = [];
  fogs = [];
  sparks = [];

  // 🌌 Spiral Partikel
  for (let i = 0; i < 120; i++) {
    stars.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2,
      a: Math.random() * 360,
      speed: 0.02 + Math.random() * 0.05,
    });
  }

  // 🌫 Kabut Neon
  for (let i = 0; i < 6; i++) {
    fogs.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 400 + Math.random() * 300,
      dx: (Math.random() - 0.5) * 0.3,
      dy: (Math.random() - 0.5) * 0.3,
      color: `hsla(${200 + i * 20}, 80%, 60%, 0.06)`,
    });
  }

  // ⚡ Petir Digital
  for (let i = 0; i < 80; i++) {
    sparks.push({
      x: Math.random() * w,
      y: Math.random() * h,
      size: Math.random() * 2,
      speed: Math.random() * 0.4 + 0.2,
    });
  }
}

function lightning() {
  if (Math.random() < 0.008) {
    ctx.strokeStyle = "rgba(255,255,200,0.8)";
    ctx.lineWidth = Math.random() * 2;
    ctx.beginPath();
    let x = Math.random() * w,
      y = 0;
    ctx.moveTo(x, y);
    while (y < h && Math.random() > 0.05) {
      x += (Math.random() - 0.5) * 40;
      y += 20 + Math.random() * 30;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
}

function draw() {
  // Efek transparan lembut
  ctx.fillStyle = "rgba(0,0,0,0.25)";
  ctx.fillRect(0, 0, w, h);

  // 🌌 Spiral
  stars.forEach((s) => {
    s.a += s.speed;
    s.x += Math.cos(s.a) * 0.3;
    s.y += Math.sin(s.a) * 0.3;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `hsl(${200 + Math.sin(s.a) * 100},100%,70%)`;
    ctx.fill();
  });

  // 🌫 Kabut Neon
  fogs.forEach((f) => {
    f.x += f.dx;
    f.y += f.dy;
    const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
    g.addColorStop(0, f.color);
    g.addColorStop(1, "transparent");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.fill();
  });

  // ⚡ Petir Digital + Partikel
  sparks.forEach((p) => {
    p.y -= p.speed;
    if (p.y < 0) p.y = h;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(0,200,255,0.8)";
    ctx.fill();
  });
  lightning();

  requestAnimationFrame(draw);
}
draw();

// ====== KATEGORI UTAMA (Slot, Live, Arcade, Fishing, Sports) ======
const categoryButtons = document.querySelectorAll(".cat-btn");
const categories = document.querySelectorAll(".game-category");

categoryButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    // ubah tombol aktif
    categoryButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    // tampilkan kategori sesuai data-target
    const target = btn.getAttribute("data-target");
    categories.forEach((cat) => {
      if (cat.id === target) {
        cat.classList.add("active");
      } else {
        cat.classList.remove("active");
      }
    });
  });
});

/* ===== POPUP DETAIL GAME ===== */
const popup = document.querySelector(".popup-overlay");
const popupImg = document.getElementById("popup-img");
const popupTitle = document.getElementById("popup-title");
const popupRtp = document.getElementById("popup-rtp");
const popupDesc = document.getElementById("popup-desc");
const closePopup = document.querySelector(".close-popup");

document.querySelectorAll(".game-card").forEach((card) => {
  card.addEventListener("click", () => {
    popupImg.src = card.dataset.img;
    popupTitle.textContent = card.dataset.title;
    popupRtp.textContent = "🎯 RTP: " + card.dataset.rtp;
    popupDesc.textContent = card.dataset.desc;
    popup.style.display = "flex";
  });
});

closePopup.addEventListener("click", () => {
  popup.style.display = "none";
});

popup.addEventListener("click", (e) => {
  if (e.target === popup) popup.style.display = "none";
});

// ====== SWITCH ANTAR KATEGORI ======
const sections = document.querySelectorAll(".game-section");
const navButtons = document.querySelectorAll(".nav-category button");

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.target;
    sections.forEach((sec) => {
      sec.classList.add("hidden");
    });
    document.getElementById(target).classList.remove("hidden");
    // efek fade in
    document.getElementById(target).style.opacity = 0;
    setTimeout(() => {
      document.getElementById(target).style.opacity = 1;
    }, 100);
  });
});

// ====== SLIDESHOW OTOMATIS ======
let slideIndex = 0;
let slideTimer;

function showSlides(n) {
  const slides = document.querySelectorAll(".banner-slide");
  const dots = document.querySelectorAll(".dot");

  if (n >= slides.length) slideIndex = 0;
  if (n < 0) slideIndex = slides.length - 1;

  slides.forEach((slide) => (slide.style.display = "none"));
  dots.forEach((dot) => dot.classList.remove("active"));

  slides[slideIndex].style.display = "block";
  dots[slideIndex].classList.add("active");
}

function plusSlides(n) {
  clearInterval(slideTimer);
  showSlides((slideIndex += n));
  startAutoSlide();
}

function currentSlide(n) {
  clearInterval(slideTimer);
  showSlides((slideIndex = n));
  startAutoSlide();
}

function startAutoSlide() {
  slideTimer = setInterval(() => {
    slideIndex++;
    showSlides(slideIndex);
  }, 4000); // Ganti slide setiap 4 detik
}

// Inisialisasi awal
document.addEventListener("DOMContentLoaded", () => {
  const dotsContainer = document.getElementById("bannerDots");
  const slides = document.querySelectorAll(".banner-slide");

  // buat titik otomatis
  slides.forEach((_, i) => {
    const dot = document.createElement("span");
    dot.classList.add("dot");
    dot.addEventListener("click", () => currentSlide(i));
    dotsContainer.appendChild(dot);
  });

  showSlides(slideIndex);
  startAutoSlide();
});
