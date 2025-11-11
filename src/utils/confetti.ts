// Simple confetti implementation without external dependencies
export function triggerConfetti(options?: {
  particleCount?: number;
  spread?: number;
  origin?: { x: number; y: number };
  startVelocity?: number;
  ticks?: number;
  zIndex?: number;
}) {
  const defaults = {
    particleCount: 100,
    spread: 70,
    origin: { x: 0.5, y: 0.5 },
    startVelocity: 30,
    ticks: 60,
    zIndex: 10000,
  };

  const config = { ...defaults, ...options };

  // Create canvas for confetti
  const canvas = document.createElement('canvas');
  canvas.style.position = 'fixed';
  canvas.style.top = '0';
  canvas.style.left = '0';
  canvas.style.width = '100vw';
  canvas.style.height = '100vh';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = config.zIndex.toString();
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const particles: Array<{
    x: number;
    y: number;
    vx: number;
    vy: number;
    rotation: number;
    rotationSpeed: number;
    color: string;
    size: number;
    life: number;
  }> = [];

  const colors = ['#10B981', '#14B8A6', '#06B6D4', '#3B82F6', '#8B5CF6', '#EC4899'];

  // Create particles
  for (let i = 0; i < config.particleCount; i++) {
    const angle = (Math.random() * config.spread - config.spread / 2) * (Math.PI / 180);
    const velocity = Math.random() * config.startVelocity + config.startVelocity / 2;
    
    particles.push({
      x: window.innerWidth * config.origin.x,
      y: window.innerHeight * config.origin.y,
      vx: Math.cos(angle) * velocity,
      vy: Math.sin(angle) * velocity - Math.random() * 10,
      rotation: Math.random() * 360,
      rotationSpeed: Math.random() * 10 - 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: Math.random() * 8 + 4,
      life: config.ticks,
    });
  }

  let frame = 0;
  const animate = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((particle, index) => {
      // Update position
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vy += 0.5; // Gravity
      particle.rotation += particle.rotationSpeed;
      particle.life--;

      // Draw particle
      ctx.save();
      ctx.translate(particle.x, particle.y);
      ctx.rotate((particle.rotation * Math.PI) / 180);
      ctx.fillStyle = particle.color;
      ctx.globalAlpha = particle.life / config.ticks;
      ctx.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size);
      ctx.restore();

      // Remove dead particles
      if (particle.life <= 0) {
        particles.splice(index, 1);
      }
    });

    frame++;
    if (particles.length > 0 && frame < config.ticks * 2) {
      requestAnimationFrame(animate);
    } else {
      document.body.removeChild(canvas);
    }
  };

  animate();
}
