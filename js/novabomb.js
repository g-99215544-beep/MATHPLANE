class NovaBomb {
  constructor(x, y, level, dmg) {
    this.x = x; this.y = y;
    this.vy = -5; // fires upward toward enemies
    this.level = level;
    this.r = 14 + level * 2;
    this.explodeRadius = 70 + level * 22; // lv1=92 … lv5=180
    this.dmg = dmg * (2.5 + level * 0.5);
    this.dead = false;
    this.exploding = false;
    this.et = 0; this.eMax = 35; // explosion animation frames
    this.t = 0;
  }
  update() {
    this.t++;
    if (this.exploding) { this.et++; if (this.et >= this.eMax) this.dead = true; return; }
    this.y += this.vy;
    // Explode on first enemy contact
    let hit = false;
    enemies.forEach(e => { if (Math.hypot(e.x - this.x, e.y - this.y) < this.r + e.w / 2) hit = true; });
    if (bossRef && !bossRef.entering && Math.hypot(bossRef.x - this.x, bossRef.y - this.y) < this.r + 55) hit = true;
    if (hit || this.y < -this.r) this._explode();
  }
  _explode() {
    if (this.exploding) return;
    this.exploding = true;
    snd('explo'); snd('explo');
    burst(this.x, this.y, '#ff4400', 45); burst(this.x, this.y, '#ffaa00', 30); burst(this.x, this.y, '#ffffff', 18);
    enemies.forEach(e => { if (Math.hypot(e.x - this.x, e.y - this.y) < this.explodeRadius) e.takeDmg(this.dmg); });
    if (bossRef && !bossRef.entering && Math.hypot(bossRef.x - this.x, bossRef.y - this.y) < this.explodeRadius) bossRef.takeDmg(this.dmg);
  }
  draw() {
    ctx.save();
    if (this.exploding) {
      const a = 1 - this.et / this.eMax;
      const r = this.r + this.explodeRadius * (this.et / this.eMax);
      // Shockwave ring
      ctx.strokeStyle = `rgba(255,100,0,${a})`; ctx.lineWidth = 4; ctx.shadowBlur = 35 * a; ctx.shadowColor = '#ff4400';
      ctx.beginPath(); ctx.arc(this.x, this.y, r, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = `rgba(255,220,0,${a * .6})`; ctx.lineWidth = 8;
      ctx.beginPath(); ctx.arc(this.x, this.y, r * .55, 0, Math.PI * 2); ctx.stroke();
      // Inner core flash
      ctx.fillStyle = `rgba(255,180,0,${a * .4})`;
      ctx.beginPath(); ctx.arc(this.x, this.y, r * .3, 0, Math.PI * 2); ctx.fill();
    } else {
      // Falling bomb body
      const wobble = Math.sin(this.t * 0.25) * 2;
      ctx.shadowBlur = 20; ctx.shadowColor = '#ff2200';
      ctx.fillStyle = '#bb1100';
      ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ff3300';
      ctx.beginPath(); ctx.arc(this.x + wobble - 3, this.y - 3, this.r * .5, 0, Math.PI * 2); ctx.fill();
      // Fuse spark
      ctx.fillStyle = `rgba(255,200,0,${.6 + Math.random() * .4})`;
      ctx.beginPath(); ctx.arc(this.x, this.y - this.r, 3, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
}
