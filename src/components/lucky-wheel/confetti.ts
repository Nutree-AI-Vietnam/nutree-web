const COLORS = ['#ffc53d', '#d8342b', '#fff6e3', '#29b6a1', '#a3e635'];
const LIFE_MS = 2600;

/** One burst of paper from the middle of the canvas, gone after LIFE_MS. */
export function burstConfetti(canvas: HTMLCanvasElement): void {
  const context = canvas.getContext('2d');
  if (!context || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ratio = Math.min(2, window.devicePixelRatio || 1);
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  canvas.width = width * ratio;
  canvas.height = height * ratio;

  const pieces = Array.from({ length: 120 }, (_, index) => {
    const direction = Math.random() * Math.PI * 2;
    const speed = 160 + Math.random() * 460;
    return {
      vx: Math.cos(direction) * speed,
      vy: Math.sin(direction) * speed - 260,
      turn: Math.random() * 12 - 6,
      size: 6 + Math.random() * 7,
      color: COLORS[index % COLORS.length],
    };
  });

  const start = performance.now();
  const draw = (now: number) => {
    const elapsed = Math.max(0, now - start);
    const t = elapsed / 1000;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, width, height);
    if (elapsed >= LIFE_MS || !canvas.isConnected) return;
    context.globalAlpha = Math.min(1, (LIFE_MS - elapsed) / 600);
    for (const piece of pieces) {
      const drag = (1 - Math.exp(-1.6 * t)) / 1.6;
      context.save();
      context.translate(width / 2 + piece.vx * drag, height * 0.45 + piece.vy * drag + 210 * t * t);
      context.rotate(piece.turn * t);
      context.fillStyle = piece.color;
      context.fillRect(-piece.size / 2, -piece.size / 4, piece.size, piece.size / 2);
      context.restore();
    }
    requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
}
