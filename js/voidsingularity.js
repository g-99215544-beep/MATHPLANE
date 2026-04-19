class VoidSingularity {
  constructor(x, y, level, dmg) {
    this.x = x; this.y = y;
    this.vy = -5.5;
    this.level = level;
    this.pullRadius = 65 + level * 22; // lv1=87 … lv5=175
    this.dmg = dmg * (4 + level);
    this.r = 10 + level * 3;
    this.phase = 'travel'; // travel → pull → explode
    this.t = 0;
    this.pullDuration = 120;
    this.dead = false;
    this._explodeDone = false;
  }
  update() {
    this.t++;
    if (this.phase === 'travel') {
      this.y += this.vy;
      // Anchor after reaching upper third of screen or 55 frames
      if (this.y < H / 3.5 || this.t > 55) { this.phase = 'pull'; this.t = 0; snd('shield'); }
      if (this.y < -30) this.dead = true;
    } else if (this.phase === 'pull') {
      const str = 2.5 + this.level * 0.5;
      enemies.forEach(e => {
        const dx = this.x - e.x, dy = this.y - e.y, d = Math.hypot(dx, dy) || 1;
        if (d < this.pullRadius) { e.x += (dx / d) * str; e.y += (dy / d) * str; }
      });
      if (this.t >= this.pullDuration) { this.phase = 'explode'; this.t = 0; this._doExplosion(); }
    } else {
      if (this.t > 45) this.dead = true;
    }
  }
  _doExplosion() {
    burst(this.x, this.y, '#aa44ff', 70); burst(this.x, this.y, '#ffffff', 40); burst(this.x, this.y, '#ff88ff', 30);
    snd('explo'); snd('explo');
    const r = this.pullRadius * 1.25;
    enemies.forEach(e => { if (Math.hypot(e.x - this.x, e.y - this.y) < r) e.takeDmg(this.dmg); });
    if (bossRef && !bossRef.entering && Math.hypot(bossRef.x - this.x, bossRef.y - this.y) < r) bossRef.takeDmg(this.dmg);
  }
  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    if (this.phase === 'explode') {
      const a = Math.max(0, 1 - this.t / 45);
      const r = this.pullRadius * (1 - this.t / 45) * 1.4;
      ctx.rotate(frame * 0.08);
      ctx.strokeStyle = `rgba(180,80,255,${a})`; ctx.lineWidth = 5; ctx.shadowBlur = 50 * a; ctx.shadowColor = '#aa44ff';
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = `rgba(255,150,255,${a * .5})`; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(0, 0, r * .6, 0, Math.PI * 2); ctx.stroke();
    } else {
      ctx.rotate(-frame * 0.06);
      // Black hole core
      ctx.fillStyle = '#000'; ctx.shadowBlur = 0;
      ctx.beginPath(); ctx.arc(0, 0, this.r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = `rgba(160,60,255,.9)`; ctx.lineWidth = 2.5; ctx.shadowBlur = 28; ctx.shadowColor = '#aa44ff';
      ctx.beginPath(); ctx.arc(0, 0, this.r, 0, Math.PI * 2); ctx.stroke();
      // Swirling outer rings
      for (let i = 1; i <= 3; i++) {
        const ri = this.r + i * 9 + Math.sin(frame * 0.12 + i * 1.5) * 3;
        ctx.strokeStyle = `rgba(180,70,255,${.45 / i})`; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(0, 0, ri, 0, Math.PI * 2); ctx.stroke();
      }
      if (this.phase === 'pull') {
        // Dashed pull-radius ring
        ctx.strokeStyle = `rgba(120,0,220,${.3 + Math.sin(frame * .12) * .1})`; ctx.lineWidth = 1;
        ctx.setLineDash([6, 10]);
        ctx.beginPath(); ctx.arc(0, 0, this.pullRadius, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);
        // Progress arc showing pull timer
        const pct = this.t / this.pullDuration;
        ctx.strokeStyle = `rgba(200,100,255,.7)`; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(0, 0, this.pullRadius + 8, -Math.PI / 2, -Math.PI / 2 + pct * Math.PI * 2); ctx.stroke();
      }
    }
    ctx.restore();
  }
}
