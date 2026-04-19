class Boss {
  constructor() {
    this.x=W/2; this.y=-100; this.w=110; this.h=90;
    this.hp=this.maxHp=Math.floor(6000*Math.pow(3,stage-1));
    this.dead=false; this.phase=1; this.t=0; this.ft=0; this.pt=0;
    this.entering=true; this.victoryTriggered=false; this.frenzy=false;

    // Stage 2+: homing shots
    this.homingFt=160;

    // Stage 3+: minion spawns
    this.minionFt=480;

    // Stage 3+: horizontal dash
    this.dashing=false; this.dashVx=0; this.dashFt=360; this.dashTrailFt=0;

    // Stage 4+: invulnerable shield
    this.shieldActive=false; this.shieldFt=300;
  }

  update() {
    this.t++;
    if(this.entering){ this.y+=3; if(this.y>=130){this.y=130;this.entering=false;} return; }

    if(!this.dashing) this.x=W/2+Math.sin(this.t*.022)*(W/2-90);

    // Phase 2 trigger (stage 5+ triggers earlier at 60%)
    const phaseTrigger = stage>=5 ? 0.6 : 0.5;
    if(this.hp<this.maxHp*phaseTrigger&&this.phase===1){
      this.phase=2;
      burst(this.x,this.y,'#ff00ff',50); burst(this.x,this.y,'#fff',30);
    }

    // Frenzy (stage 5+, 25% HP)
    if(stage>=5&&!this.frenzy&&this.hp<this.maxHp*0.25){
      this.frenzy=true;
      burst(this.x,this.y,'#ff0000',90); burst(this.x,this.y,'#ffff00',60); snd('boss');
    }

    // Base fire rate
    const rate = this.frenzy?13 : this.phase===2?22 : 38;
    this.ft--; if(this.ft<=0){this.fire(); this.ft=rate;}

    // Stage 2+: homing salvos
    if(stage>=2){
      this.homingFt--;
      if(this.homingFt<=0){
        this._fireHoming();
        this.homingFt = this.frenzy?70 : this.phase===2?110 : 190;
      }
    }

    // Stage 3+: minion spawns
    if(stage>=3){
      this.minionFt--;
      if(this.minionFt<=0){ this._spawnMinions(); this.minionFt=this.frenzy?250:470; }
    }

    // Stage 3+: dash attack
    if(stage>=3){
      if(this.dashing){ this._updateDash(); }
      else{ this.dashFt--; if(this.dashFt<=0) this._startDash(); }
    }

    // Stage 4+: shield cycles
    if(stage>=4){
      this.shieldFt--;
      if(this.shieldFt<=0){
        if(!this.shieldActive){
          this.shieldActive=true;
          this.shieldFt=this.frenzy?45:75;
          snd('shield'); burst(this.x,this.y,'#00ccff',22);
        } else {
          this.shieldActive=false;
          this.shieldFt=this.frenzy?180:300;
        }
      }
    }

    // Death
    if(this.hp<=0&&!this.victoryTriggered){
      this.victoryTriggered=true; this.dead=true;
      burst(this.x,this.y,'#ff00ff',80); burst(this.x,this.y,'#ffaa00',60); burst(this.x,this.y,'#fff',50);
      snd('boss');
      setTimeout(()=>nextStage(), 1800);
    }
  }

  fire() {
    if(!player) return;
    const dx=player.x-this.x, dy=player.y-this.y, d=Math.hypot(dx,dy)||1;
    this.pt++;
    const mod=this.frenzy?4:3;
    const p=this.pt%mod;

    if(p===0){
      eBullets.push(new EBullet(this.x,this.y+45,dx/d*5.5,dy/d*5.5));
    } else if(p===1){
      const cnt=this.phase===2?14:8;
      for(let i=0;i<cnt;i++){
        const a=i/cnt*Math.PI*2+this.t*.04;
        eBullets.push(new EBullet(this.x,this.y,Math.cos(a)*4.5,Math.sin(a)*4.5));
      }
    } else if(p===2){
      for(let i=-2;i<=2;i++) eBullets.push(new EBullet(this.x+i*22,this.y+45,i*.9,5.5));
    } else {
      // Frenzy 4th pattern: 8-way burst
      for(let i=0;i<8;i++){
        const a=i/8*Math.PI*2+this.t*.02;
        eBullets.push(new EBullet(this.x,this.y,Math.cos(a)*6,Math.sin(a)*6));
      }
    }

    if(this.phase===2){
      const a=Math.sin(this.t*.035)*Math.PI;
      eBullets.push(new EBullet(this.x,this.y+45,Math.cos(a)*6.5,Math.sin(a)*6.5));
    }
  }

  _fireHoming() {
    if(!player) return;
    const count=this.frenzy?6 : this.phase===2?4 : 3;
    for(let i=0;i<count;i++){
      const ox=(i-(count-1)/2)*26;
      eBullets.push(new EBullet(this.x+ox,this.y+40,0,2.5,true));
    }
  }

  _spawnMinions() {
    const count=Math.min(2+Math.floor(stage/2),5);
    const pool=['fast','basic','zigzag','sniper'];
    for(let i=0;i<count;i++){
      const x=60+Math.random()*(W-120);
      const type=pool[Math.floor(Math.random()*(stage>=4?4:2))];
      enemies.push(new Enemy(x,-50,type));
      burst(x,25,'#ff44ff',18);
    }
    snd('boss');
  }

  _startDash() {
    this.dashing=true;
    this.dashVx=this.x<W/2?18:-18;
    this.dashTrailFt=0;
    burst(this.x,this.y,'#ffaa00',18);
  }

  _updateDash() {
    this.x+=this.dashVx;
    this.dashTrailFt++;
    if(this.dashTrailFt%3===0){
      eBullets.push(new EBullet(this.x,this.y+35,(Math.random()-.5)*2,5));
    }
    if((this.dashVx>0&&this.x>W-70)||(this.dashVx<0&&this.x<70)){
      this.dashing=false;
      this.dashFt=this.frenzy?180:360;
      burst(this.x,this.y,'#ffaa00',12);
    }
  }

  takeDmg(d) {
    if(this.shieldActive){
      burst(this.x+(Math.random()-.5)*40,this.y+(Math.random()-.5)*30,'#00ccff',5);
      snd('shield');
      return;
    }
    this.hp-=d;
    if(Math.random()<.25) burst(this.x+(Math.random()-.5)*60,this.y+(Math.random()-.5)*40,'#ff00ff',6);
  }

  draw() {
    ctx.save(); ctx.translate(this.x,this.y);
    const pls=.8+Math.sin(this.t*.1)*.2;

    const bodyCol = this.frenzy?'#cc0000' : this.phase===2?'#cc1100':'#aa00cc';
    const glowCol = this.frenzy?'#ff2200' : this.phase===2?'#ff2200':'#ff00ff';

    ctx.shadowBlur=35; ctx.shadowColor=glowCol; ctx.fillStyle=bodyCol;
    ctx.beginPath();ctx.moveTo(0,-45);ctx.lineTo(-55,-10);ctx.lineTo(-45,45);ctx.lineTo(0,28);ctx.lineTo(45,45);ctx.lineTo(55,-10);ctx.closePath();ctx.fill();

    const wingA = this.frenzy?'rgba(255,30,0,.5)' : this.phase===2?'rgba(255,50,0,.4)':'rgba(255,0,255,.35)';
    ctx.fillStyle=wingA;
    ctx.beginPath();ctx.moveTo(-20,-10);ctx.lineTo(-55,-10);ctx.lineTo(-40,30);ctx.closePath();ctx.fill();
    ctx.beginPath();ctx.moveTo(20,-10);ctx.lineTo(55,-10);ctx.lineTo(40,30);ctx.closePath();ctx.fill();

    // Core
    ctx.fillStyle=`rgba(255,255,255,${pls})`;ctx.shadowColor='#ffffff';ctx.shadowBlur=20;
    ctx.beginPath();ctx.arc(0,0,18,0,Math.PI*2);ctx.fill();

    // Orbit ring
    ctx.strokeStyle = this.frenzy?`rgba(255,50,0,${.7+pls*.3})` : this.phase===2?'rgba(255,100,0,.8)':'rgba(255,100,255,.8)';
    ctx.lineWidth=3; ctx.shadowBlur=10;
    ctx.beginPath();ctx.arc(0,0,30+Math.sin(this.t*.15)*5,0,Math.PI*2);ctx.stroke();

    // Shield bubble (stage 4+)
    if(this.shieldActive){
      const sa=.5+Math.sin(this.t*.25)*.3;
      ctx.strokeStyle=`rgba(0,200,255,${sa})`;ctx.lineWidth=5;ctx.shadowBlur=35;ctx.shadowColor='#00ccff';
      ctx.beginPath();ctx.arc(0,0,70,0,Math.PI*2);ctx.stroke();
      ctx.strokeStyle=`rgba(150,255,255,${sa*.4})`;ctx.lineWidth=10;
      ctx.beginPath();ctx.arc(0,0,62,0,Math.PI*2);ctx.stroke();
    }

    // Frenzy pulse aura
    if(this.frenzy&&Math.floor(this.t/5)%2===0){
      ctx.fillStyle='rgba(255,0,0,.12)';
      ctx.beginPath();ctx.arc(0,0,85,0,Math.PI*2);ctx.fill();
    }

    // HP bar
    const bw=220; ctx.shadowBlur=0; ctx.fillStyle='#111'; ctx.fillRect(-bw/2,-68,bw,10);
    ctx.fillStyle=this.frenzy?'#ff0000' : this.phase===2?'#ff2200':'#ff00ff';
    ctx.fillRect(-bw/2,-68,bw*Math.max(0,this.hp/this.maxHp),10);
    ctx.strokeStyle='rgba(255,255,255,.3)';ctx.lineWidth=1;ctx.strokeRect(-bw/2,-68,bw,10);
    ctx.textAlign='center';ctx.font='bold 10px monospace';ctx.fillStyle='rgba(255,255,255,.7)';
    const tag=this.frenzy?'!! FRENZY !!' : this.shieldActive?'[ PERISAI ]':`STAGE ${stage} BOSS`;
    ctx.fillText(`${tag}  ${Math.max(0,Math.ceil(this.hp))} / ${this.maxHp}`,0,-76);
    ctx.restore();
  }
}
