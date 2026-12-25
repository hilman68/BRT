document.addEventListener("DOMContentLoaded", () => {
  // ===== KONFIGURASI =====
  const NOMOR_WA = "6285697602283"; // Ganti dengan nomor WhatsApp kamu (format 62...)

  const openBtn = document.getElementById("openBtn");
  const envelopeWrapper = document.getElementById("envelopeWrapper");
  const cover = document.getElementById("cover");
  const mainContent = document.getElementById("mainContent");
  const scrollProgress = document.getElementById("scrollProgress");

  // Audio & tombol musik mengambang
  const bgMusic = document.getElementById("bgMusic");
  const musicToggle = document.getElementById("musicToggle");
  const musicIcon = document.getElementById("musicIcon");

  // Typewriter
  const letterSection = document.getElementById("letterSection");
  const typewriterText = document.getElementById("typewriterText");
  const letterSign = document.getElementById("letterSign");
  let typewriterStarted = false;

  // Confetti canvas
  const canvas = document.getElementById("confettiCanvas");
  const ctx = canvas.getContext("2d");
  let confettiPieces = [];
  let confettiAnimId = null;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  function launchConfetti(count = 110) {
    const colors = ["#FFF8F2", "#FCE4EC", "#E8A2B8", "#D4849E", "#F7D9C4"];
    for (let i = 0; i < count; i++) {
      confettiPieces.push({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * canvas.height * 0.25,
        w: 6 + Math.random() * 5,
        h: 7 + Math.random() * 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        vx: (Math.random() - 0.5) * 3.2,
        vy: 2.6 + Math.random() * 3.5,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.14,
      });
    }
    if (!confettiAnimId) animateConfetti();
  }

  function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confettiPieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.rotSpeed;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    confettiPieces = confettiPieces.filter((p) => p.y < canvas.height + 30);
    if (confettiPieces.length > 0) {
      confettiAnimId = requestAnimationFrame(animateConfetti);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      confettiAnimId = null;
    }
  }

  function syncPlayerUI(isPlaying) {
    if (isPlaying) {
      musicToggle.classList.add("playing");
      musicIcon.textContent = "♫";
    } else {
      musicToggle.classList.remove("playing");
      musicIcon.textContent = "▶";
    }
  }

  function toggleAudio() {
    if (!bgMusic) return;
    if (bgMusic.paused) {
      bgMusic.play().then(() => syncPlayerUI(true)).catch(() => {});
    } else {
      bgMusic.pause();
      syncPlayerUI(false);
    }
  }

  // Buka amplop + konfeti + musik otomatis
  openBtn.addEventListener("click", () => {
    envelopeWrapper.classList.add("opened");
    launchConfetti(110);

    if (bgMusic) {
      bgMusic.volume = 0.7;
      bgMusic.play()
        .then(() => {
          musicToggle.classList.remove("hidden");
          syncPlayerUI(true);
        })
        .catch(() => {
          musicToggle.classList.remove("hidden");
          syncPlayerUI(false);
        });
    }

    setTimeout(() => {
      cover.classList.add("fade-out");
      setTimeout(() => {
        cover.style.display = "none";
        mainContent.classList.remove("hidden");
        window.scrollTo({ top: 0, behavior: "instant" });
        observeSections();
      }, 550);
    }, 550);
  });

  if (musicToggle) musicToggle.addEventListener("click", toggleAudio);

  // Animasi typewriter di "A Little Letter"
  function startTypewriter() {
    if (typewriterStarted || !typewriterText) return;
    typewriterStarted = true;
    const text = typewriterText.dataset.text || "";
    let idx = 0;
    const timer = setInterval(() => {
      typewriterText.textContent += text.charAt(idx);
      idx++;
      if (idx >= text.length) {
        clearInterval(timer);
        if (letterSign) letterSign.classList.remove("hidden-sign");
      }
    }, 32);
  }

  // Kue ulang tahun tiup lilin
  const cakeBtn = document.getElementById("cakeBtn");
  const candleFlame = document.getElementById("candleFlame");
  const candleSmoke = document.getElementById("candleSmoke");
  const cakeHint = document.getElementById("cakeHint");
  let candleBlown = false;

  if (cakeBtn) {
    cakeBtn.addEventListener("click", () => {
      if (!candleBlown) {
        candleBlown = true;
        candleFlame.classList.add("out");
        candleSmoke.classList.add("puff");
        cakeHint.textContent = "Make a wish! Semoga semua doa baikmu terkabul.";
        launchConfetti(55);
      } else {
        candleBlown = false;
        candleFlame.classList.remove("out");
        candleSmoke.classList.remove("puff");
        cakeHint.textContent = "Tap lilinnya buat tiup & make a wish!";
      }
    });
  }

  // Tombol kirim pesan lewat WhatsApp
  const waSendBtn = document.getElementById("waSendBtn");
  const waMessage = document.getElementById("waMessage");
  if (waSendBtn) {
    waSendBtn.addEventListener("click", () => {
      const msg = (waMessage.value || "").trim() || "Makasih banyak ya ucapannya!";
      const url = `https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(msg)}`;
      window.open(url, "_blank");
    });
  }

  // Scroll reveal + trigger typewriter
  function observeSections() {
    const reveals = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            if (entry.target === letterSection) {
              startTypewriter();
            }
          }
        });
      },
      { threshold: 0.14 }
    );
    reveals.forEach((el) => observer.observe(el));
  }

  // Bintang berkelip
  const starsLayer = document.getElementById("starsLayer");
  if (starsLayer) {
    for (let i = 0; i < 42; i++) {
      const star = document.createElement("span");
      star.className = "star-dot";
      const size = Math.random() * 2.4 + 1;
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      star.style.top = `${Math.random() * 100}%`;
      star.style.left = `${Math.random() * 100}%`;
      star.style.animationDelay = `${Math.random() * 3}s`;
      starsLayer.appendChild(star);
    }
  }

  // Scroll progress bar & parallax bulan
  const moonSection = document.getElementById("moonSection");
  const moonGraphic = document.getElementById("moonGraphic");
  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress && docHeight > 0) {
      scrollProgress.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
    }

    if (moonSection && moonGraphic && !mainContent.classList.contains("hidden")) {
      const rect = moonSection.getBoundingClientRect();
      const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      const offset = Math.max(-32, Math.min(32, (progress - 0.5) * 64));
      moonGraphic.style.transform = `translateY(${offset}px)`;
    }
  });
});
