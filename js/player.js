class Player{
  constructor(){
    this.x=W/2;this.y=H-110;
    this.w=34;this.h=34;this.speed=6.3;
    this.hp=3;this.maxHp=3;
    this.fireRate=18;this.ft=0;
    this.dmg=10;this.shield=0;this.invt=0;
    this.projectiles=1;
    this.pierce=false;this.homing=false;this.homingLevel=0;this.explosive=false;
    this.laserLevel=0;
    this.laserFt=0;this.laserRate=75;
    this.chainLightningLevel=0; this.chainLightningFt=0; this.chainLightningRate=80;
    this.droneLevel=0;
    this.novaBombLevel=0; this.novaBombFt=0; this.novaBombRate=250;
    this.voidSingularityLevel=0; this.voidSingularityFt=0; this.voidSingularityRate=320;
    this.upgrades=[];this.trail=[];
    this.exp=0;this.level=1;this.expToNext=expRequired(1);
  }
  update(){
    let dx=0,dy=0;
    if(keys['ArrowLeft']||keys['a']||keys['A']) dx-=1;
    if(keys['ArrowRight']||keys['d']||keys['D']) dx+=1;
    if(keys['ArrowUp']||keys['w']||keys['W']) dy-=1;
    if(keys['ArrowDown']||keys['s']||keys['S']) dy+=1;
    if(touchActive){ const tdx=touchX-this.x,tdy=touchY-this.y,dist=Math.hypot(tdx,tdy); if(dist>3){dx=tdx/dist;dy=tdy/dist;} }
    if(dx&&dy){dx*=.707;dy*=.707;}
    this.x=Math.max(this.w/2,Math.min(W-this.w/2,this.x+dx*this.speed));
    this.y=Math.max(this.h/2,Math.min(H-this.h/2,this.y+dy*this.speed));
    this.trail.unshift({x:this.x,y:this.y+14});
    if(this.trail.length>12) this.trail.pop();
    this.ft--;
    if(this.ft<=0){this.shoot();this.ft=this.fireRate;}
    if(this.laserLevel>0){
      this.laserFt--;
      if(this.laserFt<=0){ this.fireLaser(); this.laserFt=this.laserRate; }
    }
    if(this.chainLightningLevel>0){ this.chainLightningFt--; if(this.chainLightningFt<=0){this.fireChainLightning();this.chainLightningFt=this.chainLightningRate;} }
    if(this.novaBombLevel>0){ this.novaBombFt--; if(this.novaBombFt<=0){this.fireNovaBomb();this.novaBombFt=this.novaBombRate;} }
    if(this.voidSingularityLevel>0){ this.voidSingularityFt--; if(this.voidSingularityFt<=0){this.fireVoidSingularity();this.voidSingularityFt=this.voidSingularityRate;} }
    if(this.invt>0) this.invt--;
  }
  shoot(){
    snd('shoot');
    const n=this.projectiles;
    for(let i=0;i<n;i++){
      const offset=(n===1)?0:(i-(n-1)/2)*14;
      pBullets.push(new PBullet(this.x+offset,this.y-12,0,-14,this));
    }
  }
  fireLaser(){
    snd('laser');
    laserBeams.push(new LaserBeam(this.x, this.laserLevel, this.dmg*2.5));
    burst(this.x,this.y-20,'#ffee44',10);
  }
  fireChainLightning(){
    const jumps=this.chainLightningLevel+1; // lv1=2 jumps, lv5=6 jumps
    const dmg=this.dmg*1.3, range=170;
    const pts=[{x:this.x,y:this.y}];
    const hit=new Set();
    let cur={x:this.x,y:this.y};
    for(let j=0;j<jumps;j++){
      let ne=null,nd=range;
      enemies.forEach(e=>{if(hit.has(e))return;const d=Math.hypot(e.x-cur.x,e.y-cur.y);if(d<nd){nd=d;ne=e;}});
      if(!ne&&bossRef&&!bossRef.entering&&!hit.has(bossRef)){const d=Math.hypot(bossRef.x-cur.x,bossRef.y-cur.y);if(d<nd)ne=bossRef;}
      if(!ne)break;
      ne.takeDmg(dmg);hit.add(ne);pts.push({x:ne.x,y:ne.y});cur=ne;
    }
    if(pts.length>1){chainLightnings.push(new ChainLightning(pts));snd('chain');}
  }
  fireNovaBomb(){
    const count=this.novaBombLevel<=2?1:this.novaBombLevel<=4?2:3;
    const spread=40;
    for(let i=0;i<count;i++){
      const ox=count===1?0:(i-(count-1)/2)*spread;
      novaBombs.push(new NovaBomb(this.x+ox,this.y-20,this.novaBombLevel,this.dmg));
    }
    snd('nova');
  }
  fireVoidSingularity(){
    voidSingularities.push(new VoidSingularity(this.x,this.y-24,this.voidSingularityLevel,this.dmg));
    snd('void');
  }
  hit(){
    if(this.invt>0) return;
    if(this.shield>0){this.shield--;this.invt=70;snd('shield');burst(this.x,this.y,'#00eeff',18);return;}
    this.hp--;this.invt=90;snd('hurt');burst(this.x,this.y,'#ff3344',25);
    if(this.hp<=0) endGame();
  }
  draw(){
    this.trail.forEach((p,i)=>{
      ctx.save();ctx.globalAlpha=(1-i/this.trail.length)*.35;ctx.fillStyle='#00ffcc';
      ctx.beginPath();ctx.arc(p.x,p.y,3*(1-i/this.trail.length),0,Math.PI*2);ctx.fill();ctx.restore();
    });
    ctx.save();
    if(this.invt>0&&Math.floor(this.invt/5)%2===0) ctx.globalAlpha=.35;
    ctx.translate(this.x,this.y);
    const fl=.6+Math.sin(frame*.3)*.4;
    ctx.fillStyle=`rgba(255,${120+Math.random()*80},0,${fl*.8})`;
    ctx.beginPath();ctx.moveTo(-7,14);ctx.lineTo(0,14+12*fl);ctx.lineTo(7,14);ctx.closePath();ctx.fill();
    ctx.shadowBlur=18;ctx.shadowColor='#00ffcc';ctx.fillStyle='#00ffcc';
    ctx.beginPath();ctx.moveTo(0,-17);ctx.lineTo(-13,12);ctx.lineTo(-5,7);ctx.lineTo(0,11);ctx.lineTo(5,7);ctx.lineTo(13,12);ctx.closePath();ctx.fill();
    ctx.fillStyle='rgba(0,200,180,.5)';
    ctx.beginPath();ctx.moveTo(-5,0);ctx.lineTo(-14,12);ctx.lineTo(-8,4);ctx.closePath();ctx.fill();
    ctx.beginPath();ctx.moveTo(5,0);ctx.lineTo(14,12);ctx.lineTo(8,4);ctx.closePath();ctx.fill();
    ctx.shadowColor='#ffffff';ctx.shadowBlur=10;ctx.fillStyle='#aaffee';
    ctx.beginPath();ctx.ellipse(0,-4,4,7,0,0,Math.PI*2);ctx.fill();
    if(this.laserLevel>0){
      const pct=1-(this.laserFt/this.laserRate);
      ctx.strokeStyle=`rgba(255,240,80,${.4+pct*.6})`;ctx.lineWidth=2;ctx.shadowColor='#ffee44';ctx.shadowBlur=10;
      ctx.beginPath();ctx.arc(0,0,31,-Math.PI/2,-Math.PI/2+pct*Math.PI*2);ctx.stroke();
    }
    if(this.shield>0){
      ctx.strokeStyle=`rgba(0,200,255,${.5+Math.sin(frame*.12)*.25})`;ctx.lineWidth=2.5;ctx.shadowColor='#00ccff';ctx.shadowBlur=20;
      ctx.beginPath();ctx.arc(0,0,27,0,Math.PI*2);ctx.stroke();
    }
    ctx.restore();
  }
}
