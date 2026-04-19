class ChainLightning {
  constructor(points) {
    this.life = 20; this.max = 20;
    // Pre-bake 3 jitter frames so lightning flickers without re-randomising every draw
    this.segs = [];
    for (let i = 0; i < points.length - 1; i++) {
      const p1 = points[i], p2 = points[i + 1];
      const frames = [];
      for (let f = 0; f < 3; f++) {
        const dx = p2.x - p1.x, dy = p2.y - p1.y;
        frames.push([
          { x: p1.x + dx * .3 + (Math.random() - .5) * 22, y: p1.y + dy * .3 + (Math.random() - .5) * 22 },
          { x: p1.x + dx * .6 + (Math.random() - .5) * 22, y: p1.y + dy * .6 + (Math.random() - .5) * 22 },
        ]);
      }
      this.segs.push({ p1, p2, frames });
    }
  }
  update() { this.life--; }
  draw() {
    const a = this.life / this.max;
    const fi = Math.floor(frame / 3) % 3;
    ctx.save();
    ctx.shadowColor = '#44aaff'; ctx.shadowBlur = 20 * a;
    this.segs.forEach(({ p1, p2, frames }) => {
      const j = frames[fi];
      // Outer glow
      ctx.strokeStyle = `rgba(100,180,255,${a * .7})`; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(j[0].x, j[0].y); ctx.lineTo(j[1].x, j[1].y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
      // Bright core
      ctx.strokeStyle = `rgba(200,230,255,${a})`; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(j[0].x, j[0].y); ctx.lineTo(j[1].x, j[1].y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
      // Impact circle at each target node
      ctx.fillStyle = `rgba(100,180,255,${a * .9})`; ctx.shadowBlur = 25 * a;
      ctx.beginPath(); ctx.arc(p2.x, p2.y, 9 * a, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();
  }
}
