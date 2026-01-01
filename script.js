document.addEventListener("DOMContentLoaded", () => {

  const page1 = document.getElementById("page1");
  const page2 = document.getElementById("page2");
  const btn = document.getElementById("nextBtn");
  const music = document.getElementById("bgMusic");

  const canvas = document.getElementById("fireworks");
  const ctx = canvas.getContext("2d");

  const slideText = document.getElementById("slideText");

  /* SLIDES */
  const messages = [
    "Thank you for being there for me in 2025,",
    "for standing by my side through everything,",
    "for the laughs, the support, and the patience,",
    "and for never letting me feel alone.",
    "I’m really grateful for you. 💙"
  ];

  let index = 0;

  function startSlideshow() {
    slideText.textContent = messages[index];
    slideText.classList.add("fadeText");

    setInterval(() => {
      slideText.classList.remove("fadeText");
      void slideText.offsetWidth; // reset animation
      index = (index + 1) % messages.length;
      slideText.textContent = messages[index];
      slideText.classList.add("fadeText");
    }, 3000);
  }

  /* CANVAS RESIZE */
  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  /* BUTTON CLICK */
  btn.addEventListener("click", () => {
    music.volume = 0.4;
    music.play();

    page1.classList.add("shatter");

    setTimeout(() => {
      page1.classList.remove("active");
      page2.classList.add("active");
      startSlideshow();
      startFireworks();
    }, 900);
  });

  /* FIREWORKS */
  let fireworks = [];
  let running = false;

  function Firework() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height * 0.5;
    this.parts = [];
    const colors = ["#ffd700", "#ff4b5c", "#4dd599", "#5dade2"];

    for (let i = 0; i < 40; i++) {
      this.parts.push({
        x: this.x,
        y: this.y,
        angle: Math.random() * Math.PI * 2,
        speed: Math.random() * 4 + 2,
        alpha: 1,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    fireworks.forEach((fw, i) => {
      fw.parts.forEach(p => {
        p.x += Math.cos(p.angle) * p.speed;
        p.y += Math.sin(p.angle) * p.speed;
        p.alpha -= 0.02;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${hex(p.color)},${p.alpha})`;
        ctx.fill();
      });
      fw.parts = fw.parts.filter(p => p.alpha > 0);
      if (!fw.parts.length) fireworks.splice(i, 1);
    });
    if (running) requestAnimationFrame(animate);
  }

  function startFireworks() {
    if (running) return;
    running = true;
    setInterval(() => fireworks.push(new Firework()), 800);
    animate();
  }

  function hex(hex) {
    const n = parseInt(hex.slice(1), 16);
    return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
  }

});
