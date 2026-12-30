const FIREWORK_COLORS = ['#fde68a', '#fbbf24', '#fb7185', '#f472b6', '#c084fc', '#ffffff'];

export function fireFireworks(canvas, durationMs = 5200, intensity = 1) {
  if (!canvas) return;
  if (canvas._birthdayAnimationFrame) cancelAnimationFrame(canvas._birthdayAnimationFrame);
  const context = canvas.getContext('2d');
  if (!context) return;

  const isMobile = window.matchMedia('(max-width: 640px), (pointer: coarse)').matches;
  const particleScale = isMobile ? Math.max(.2, intensity * .36) : intensity;
  const animationDuration = isMobile ? Math.min(durationMs, 2100) : durationMs;
  const resize = () => {
    const pixelRatio = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = window.innerWidth * pixelRatio;
    canvas.height = window.innerHeight * pixelRatio;
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  };
  resize();

  const fullBursts = [
    { at: 0, x: .20, y: .34 },
    { at: 380, x: .76, y: .27 },
    { at: 920, x: .50, y: .23 },
    { at: 1580, x: .31, y: .43 },
    { at: 2240, x: .70, y: .39 },
    { at: 3020, x: .50, y: .31 },
    { at: 3780, x: .18, y: .27 },
    { at: 4380, x: .82, y: .39 },
  ];
  const bursts = isMobile
    ? [
        { at: 0, x: .24, y: .34 },
        { at: 440, x: .76, y: .27 },
        { at: 980, x: .50, y: .23 },
        { at: 1520, x: .32, y: .40 },
      ]
    : fullBursts;
  const particles = [];
  const flashes = [];
  const startedAt = performance.now();
  let nextBurst = 0;
  let lastMobileFrame = 0;
  let lastFrameTime = startedAt;

  const frame = (now) => {
    if (isMobile && now - lastMobileFrame < 33) {
      canvas._birthdayAnimationFrame = requestAnimationFrame(frame);
      return;
    }
    const frameScale = isMobile ? Math.min(2.2, Math.max(.5, (now - lastFrameTime) / 16.67)) : 1;
    lastFrameTime = now;
    lastMobileFrame = now;
    const elapsed = now - startedAt;
    const width = window.innerWidth;
    const height = window.innerHeight;
    context.clearRect(0, 0, width, height);

    while (nextBurst < bursts.length && elapsed >= bursts[nextBurst].at) {
      const burst = bursts[nextBurst++];
      const centerX = width * burst.x;
      const centerY = height * burst.y;
      const color = FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
      flashes.push({ x: centerX, y: centerY, color, life: 1 });
      const count = isMobile
        ? Math.round((24 + Math.floor(Math.random() * 7)) * particleScale)
        : Math.round((46 + Math.floor(Math.random() * 18)) * particleScale);
      for (let index = 0; index < count; index += 1) {
        const angle = (Math.PI * 2 * index) / count + (Math.random() - .5) * .12;
        const speed = (1.7 + Math.random() * 3.4) * Math.sqrt(particleScale);
        particles.push({
          x: centerX,
          y: centerY,
          previousX: centerX,
          previousY: centerY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          gravity: .025 + Math.random() * .02,
          life: .85 + Math.random() * .35,
          decay: isMobile ? .024 + Math.random() * .012 : .008 + Math.random() * .008,
          radius: (1.3 + Math.random() * 1.5) * Math.sqrt(particleScale),
          color,
        });
      }
    }

    for (let index = flashes.length - 1; index >= 0; index -= 1) {
      const flash = flashes[index];
      const radius = 12 + (1 - flash.life) * (isMobile ? 44 : 70);
      context.globalAlpha = flash.life * .58;
      if (isMobile) {
        context.fillStyle = flash.color;
      } else {
        const glow = context.createRadialGradient(flash.x, flash.y, 0, flash.x, flash.y, radius);
        glow.addColorStop(0, '#ffffff');
        glow.addColorStop(.18, flash.color);
        glow.addColorStop(1, 'rgba(255,255,255,0)');
        context.fillStyle = glow;
      }
      context.beginPath();
      context.arc(flash.x, flash.y, radius, 0, Math.PI * 2);
      context.fill();
      flash.life -= .065 * frameScale;
      if (flash.life <= 0) flashes.splice(index, 1);
    }

    for (let index = particles.length - 1; index >= 0; index -= 1) {
      const particle = particles[index];
      particle.previousX = particle.x;
      particle.previousY = particle.y;
      particle.x += particle.vx * frameScale;
      particle.y += particle.vy * frameScale;
      particle.vx *= Math.pow(.986, frameScale);
      particle.vy = particle.vy * Math.pow(.986, frameScale) + particle.gravity * frameScale;
      particle.life -= particle.decay * frameScale;

      if (particle.life <= 0) {
        particles.splice(index, 1);
        continue;
      }

      context.globalAlpha = Math.min(1, particle.life * 1.5);
      context.fillStyle = particle.color;
      if (!isMobile) {
        context.strokeStyle = particle.color;
        context.lineWidth = particle.radius;
        context.shadowColor = particle.color;
        context.shadowBlur = 8 * particle.life;
        context.beginPath();
        context.moveTo(particle.previousX, particle.previousY);
        context.lineTo(particle.x, particle.y);
        context.stroke();
      }
      context.beginPath();
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      context.fill();
    }

    context.globalAlpha = 1;
    context.shadowBlur = 0;
    if (elapsed < animationDuration || particles.length > 0 || flashes.length > 0) canvas._birthdayAnimationFrame = requestAnimationFrame(frame);
    else {
      context.clearRect(0, 0, width, height);
      canvas._birthdayAnimationFrame = null;
    }
  };

  canvas._birthdayAnimationFrame = requestAnimationFrame(frame);
}
