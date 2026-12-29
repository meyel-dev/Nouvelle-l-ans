  /* --- 1. COMPTE À REBOURS --- */
    const targetDate = new Date("January 1, 2027 00:00:00").getTime();

    function updateCountdown() {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance <= 0) {
        document.getElementById("countdown").innerHTML =
          "<div class='time-box' style='grid-column: 1 / -1; padding: 1.5rem;'><span>🎉 2027 EST LÀ ! 🎉</span></div>";
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      document.getElementById("days").innerText = String(days).padStart(2, '0');
      document.getElementById("hours").innerText = String(hours).padStart(2, '0');
      document.getElementById("minutes").innerText = String(minutes).padStart(2, '0');
      document.getElementById("seconds").innerText = String(seconds).padStart(2, '0');
    }
    setInterval(updateCountdown, 1000);
    updateCountdown();

    /* --- 2. PERSONNALISATION & PARTAGE WHATSAPP --- */
    const defaultWish = "Je vous souhaite une merveilleuse année 2027 remplie de joie, d'audace et de grands succès !";

    function updateWish(showFirework = true) {
      const name = document.getElementById("senderName").value.trim();
      const display = document.getElementById("wishDisplay");

      if (name) {
        display.innerText = `« ${name} vous souhaite une merveilleuse année 2027 remplie de joie, d'audace et de grands succès ! ✨ »`;
        if (showFirework) {
          launchFirework(window.innerWidth / 2, window.innerHeight / 3);
        }
      } else {
        display.innerText = `« ${defaultWish} »`;
      }
    }

    function shareWhatsApp() {
      const text = document.getElementById("wishDisplay").innerText + "\n\n🎆 Bonne Année 2027 !";
      const url = "https://wa.me/?text=" + encodeURIComponent(text);

      const openedWindow = window.open(url, "_blank", "noopener,noreferrer");
      if (!openedWindow) {
        window.location.href = url;
      }
    }

    document.getElementById("senderName").addEventListener("input", () => updateWish(false));

    /* --- 3. FEUX D'ARTIFICE CANVAS --- */
    const canvas = document.getElementById("fireworksCanvas");
    const ctx = canvas.getContext("2d");
    let particles = [];

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    class Particle {
      constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 1.5;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.alpha = 1;
        this.decay = Math.random() * 0.015 + 0.012;
      }

      update() {
        this.vx *= 0.98;
        this.vy *= 0.98;
        this.vy += 0.04; // gravité légère
        this.x += this.vx;
        this.y += this.vy;
        this.alpha -= this.decay;
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = Math.max(this.alpha, 0);
        ctx.beginPath();
        ctx.arc(this.x, this.y, 2.3, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.fill();
        ctx.restore();
      }
    }

    function launchFirework(x, y) {
      const colors = ["#fde047", "#f59e0b", "#38bdf8", "#f472b6", "#a78bfa", "#ffffff"];
      const color = colors[Math.floor(Math.random() * colors.length)];
      for (let i = 0; i < 65; i++) {
        particles.push(new Particle(x, y, color));
      }
    }

    function animate() {
      ctx.fillStyle = "rgba(6, 8, 20, 0.2)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles = particles.filter(p => p.alpha > 0);
      particles.forEach(p => {
        p.update();
        p.draw();
      });

      requestAnimationFrame(animate);
    }
    animate();

    // Lancement automatique régulier
    setInterval(() => {
      const x = Math.random() * canvas.width * 0.8 + canvas.width * 0.1;
      const y = Math.random() * canvas.height * 0.45 + 60;
      launchFirework(x, y);
    }, 1600);

    // Lancement interactif au clic
    window.addEventListener("click", (e) => {
      if (e.target.tagName !== "INPUT" && e.target.tagName !== "BUTTON") {
        launchFirework(e.clientX, e.clientY);
      }
    });