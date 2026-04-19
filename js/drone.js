class Drone {
  constructor(player, baseOffset) {
    this.player = player;
    this.baseOffset = baseOffset; // evenly-spaced starting angle
    this.radius = 58;
    this.orbitSpeed = 0.045;
    this.ft = 20 + Math.random() * 30;
    this.fireRate = 55;
    this.respawn = 0; // >0 = respawning, invisible
    this.x = player.x; this.y = player.y;
  }
  get active() { return this.respawn <= 0; }
  update() {
    if (this.respawn > 0) { this.respawn--; return; }
    this.x = this.player.x + Math.cos(frame * this.orbitSpeed + this.baseOffset) * this.radius;
    this.y = this.player.y + Math.sin(frame * this.orbitSpeed + this.baseOffset) * this.radius;
    // Absorb 1 enemy bullet then respawn
    for (const b of eBullets) {
      if (b.dead) continue;
      if (Math.hypot(b.x - this.x, b.y - this.y) < 16) {
        b.dead = true;
        burst(this.x, this.y, '#00ccff', 12);
        snd('shield');
        this.respawn = 200;
        return;
      }
    }
    this.ft--;
    if (this.ft <= 0) { this._fire(); this.ft = this.fireRate; }
  }
  _fire() {
    let ne = null, nd = 420;
    enemies.forEach(e => { const d = Math.hypot(e.x - this.x, e.y - this.y); if (d < nd) { nd = d; ne = e; } });
    if (bossRef && !bossRef.entering) { const d = Math.hypot(bossRef.x - this.x, bossRef.y - this.y); if (d < nd) ne = bossRef; }
    if (!ne) return;
    const dx = ne.x - this.x, dy = ne.y - this.y, dist = Math.hypot(dx, dy) || 1;
    pBullets.push(new PBullet(this.x, this.y, dx / dist * 11, dy / dist * 11,
      { dmg: this.player.dmg * 0.7, pierce: false, homing: false, explosive: false }));
  }
  draw() {
    if (!this.active) return;
    const pulse = 0.85 + Math.sin(frame * 0.18 + this.baseOffset) * 0.15;
    ctx.save(); ctx.translate(this.x, this.y);
    ctx.shadowBlur = 18 * pulse; ctx.shadowColor = '#00ccff';
    ctx.fillStyle = 'rgba(0,200,255,.28)';
    ctx.beginPath(); ctx.arc(0, 0, 14 * pulse, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#00eeff';
    ctx.beginPath(); ctx.arc(0, 0, 7 * pulse, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(-2, -2, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
}
