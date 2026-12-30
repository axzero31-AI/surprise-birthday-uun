export function fireConfetti(canvas, durationMs = 2200, palette) {
  if (!canvas) return;

  if (canvas._birthdayAnimationFrame) cancelAnimationFrame(canvas._birthdayAnimationFrame);
  const context = canvas.getContext('2d');
  if (!context) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const isMobile = window.matchMedia('(max-width: 640px), (pointer: coarse)').matches;
  const colors = palette ?? ['#f43f5e', '#fb7185', '#f59e0b', '#fbbf24', '#ec4899', '#a855f7', '#ffffff'];
  const particles = Array.from({ length: isMobile ? 36 : 130 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * -canvas.height * 0.4,
    size: Math.random() * 6 + 4,
    speed: Math.random() * 4 + 2,
    color: colors[Math.floor(Math.random() * colors.length)],
    tiltAngle: 0,
    tiltSpeed: Math.random() * 0.08 + 0.04,
    horizontalSpeed: Math.random() * 3 - 1.5,
  }));

  const end = Date.now() + (isMobile ? Math.min(durationMs, 1600) : durationMs);
  let previousTime = 0;
  const draw = (now) => {
    if (isMobile && previousTime && now - previousTime < 33) {
      canvas._birthdayAnimationFrame = requestAnimationFrame(draw);
      return;
    }
    const frameScale = isMobile && previousTime
      ? Math.min(2.2, Math.max(.5, (now - previousTime) / 16.67))
      : 1;
    previousTime = now;
    context.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((particle) => {
      particle.tiltAngle += particle.tiltSpeed * frameScale;
      particle.y += particle.speed * frameScale;
      particle.x += (Math.sin(particle.tiltAngle) * 1.2 + particle.horizontalSpeed) * frameScale;
      context.beginPath();
      context.fillStyle = particle.color;
      context.save();
      context.translate(particle.x, particle.y);
      context.rotate(particle.tiltAngle);
      context.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size * 1.6);
      context.restore();
    });

    if (Date.now() < end || particles.some((particle) => particle.y < canvas.height)) {
      canvas._birthdayAnimationFrame = requestAnimationFrame(draw);
    } else {
      context.clearRect(0, 0, canvas.width, canvas.height);
      canvas._birthdayAnimationFrame = null;
    }
  };
  canvas._birthdayAnimationFrame = requestAnimationFrame(draw);
}
