/* particles.js — Partículas mágicas doradas/azules flotantes */

(function () {
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');

  let W, H, particles = [];
  const PARTICLE_COUNT = 55;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  const COLORS = [
    'rgba(200,169,81,',
    'rgba(240,208,120,',
    'rgba(11,196,227,',
    'rgba(93,222,245,',
  ];

  class Particle {
    constructor() { this.reset(true); }
    reset(initial = false) {
      this.x  = Math.random() * W;
      this.y  = initial ? Math.random() * H : H + 10;
      this.r  = Math.random() * 2.5 + 0.5;
      this.vy = -(Math.random() * 0.5 + 0.2);
      this.vx = (Math.random() - 0.5) * 0.3;
      this.alpha = 0;
      this.maxAlpha = Math.random() * 0.55 + 0.15;
      this.fadeSpeed = Math.random() * 0.008 + 0.003;
      this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
      this.phase = initial ? Math.random() * Math.PI * 2 : 0;
      this.waveAmp = Math.random() * 0.8 + 0.3;
      this.waveFreq = Math.random() * 0.02 + 0.008;
      this.fadingOut = false;
    }
    update() {
      this.phase += this.waveFreq;
      this.x  += this.vx + Math.sin(this.phase) * this.waveAmp * 0.04;
      this.y  += this.vy;
      if (!this.fadingOut && this.alpha < this.maxAlpha) this.alpha += this.fadeSpeed;
      if (this.y < H * 0.3 || this.fadingOut) {
        this.fadingOut = true;
        this.alpha -= this.fadeSpeed * 1.4;
      }
      if (this.alpha <= 0 || this.y < -10) this.reset();
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = Math.max(0, this.alpha);
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.color + '1)';
      ctx.fill();
      // Glow halo
      const grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.r * 3.5);
      grad.addColorStop(0, this.color + '0.35)');
      grad.addColorStop(1, this.color + '0)');
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r * 3.5, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();
    }
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(loop);
  }
  loop();
})();
