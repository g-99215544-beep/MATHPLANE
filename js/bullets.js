class PBullet{
  constructor(x,y,vx,vy,owner){
    this.x=x;this.y=y;this.vx=vx;this.vy=vy;
    this.w=owner.pierce?7:4;this.h=14;
    this.dmg=owner.dmg;this.pierce=owner.pierce;
    this.homingLevel=owner.homingLevel||0;this.homing=this.homingLevel>0||(owner.homing||false);
    this.explosive=owner.explosive;
    this.dead=false;this.hits=new Set();this.age=0;
  }
  update(){
    this.age++;
    if(this.homing){
      // turn rate and speed scale with homingLevel (legacy homing treated as lv1)
      const lv=this.homingLevel||1;
      const TURN=[0,.4,.7,1.1,1.7,3.0];
      const SPD= [0,11,12,13,14,15];
      let ne=null,nd=9e9;
      enemies.forEach(e=>{const d=Math.hypot(e.x-this.x,e.y-this.y);if(d<nd){nd=d;ne=e;}});
      if(bossRef&&!bossRef.entering){const d=Math.hypot(bossRef.x-this.x,bossRef.y-this.y);if(d<nd)ne=bossRef;}
      if(ne){
        const a=Math.atan2(ne.y-this.y,ne.x-this.x);
        this.vx+=Math.cos(a)*TURN[lv]; this.vy+=Math.sin(a)*TURN[lv];
        const sp=Math.hypot(this.vx,this.vy);
        this.vx=this.vx/sp*SPD[lv]; this.vy=this.vy/sp*SPD[lv];
      }
    }
    this.x+=this.vx;this.y+=this.vy;
    // lv5 homing bullets get a longer leash (can reverse back on-screen)
    const yBound=this.homingLevel>=5?300:20;
    if(this.y<-yBound||this.y>H+20||this.x<-20||this.x>W+20) this.dead=true;
    if(this.homingLevel>=5&&this.age>240) this.dead=true; // safety timeout
  }
  draw(){
    ctx.save();ctx.shadowBlur=10;ctx.translate(this.x,this.y);
    if(this.homing){
      ctx.rotate(Math.atan2(this.vy,this.vx)+Math.PI/2);
      const lv=this.homingLevel||1;
      const col=lv>=5?'#00eeff':lv>=3?'#ff88ff':'#ff44ff';
      const sz=6+lv*0.8;
      ctx.shadowColor=col;ctx.fillStyle=col;
      ctx.beginPath();ctx.moveTo(0,-sz);ctx.lineTo(-sz*.45,sz);ctx.lineTo(sz*.45,sz);ctx.closePath();ctx.fill();
    } else if(this.pierce){
      ctx.shadowColor='#ffff00';ctx.fillStyle='#ffff44';ctx.fillRect(-3,-10,6,20);
    } else {
      ctx.shadowColor='#00ffcc';ctx.fillStyle='#00ffcc';ctx.fillRect(-2,-7,4,14);
    }
    ctx.restore();
  }
}

class EBullet{
  constructor(x,y,vx,vy,homing=false){
    this.x=x;this.y=y;this.vx=vx;this.vy=vy;this.r=5;this.dead=false;this.homing=homing;
  }
  update(){
    if(this.homing&&player){
      const dx=player.x-this.x,dy=player.y-this.y,d=Math.hypot(dx,dy)||1;
      this.vx+=dx/d*.13; this.vy+=dy/d*.13;
      const sp=Math.hypot(this.vx,this.vy);
      if(sp>5.5){this.vx=this.vx/sp*5.5;this.vy=this.vy/sp*5.5;}
    }
    this.x+=this.vx;this.y+=this.vy;
    if(this.y>H+20||this.x<-20||this.x>W+20||this.y<-30)this.dead=true;
  }
  draw(){
    ctx.save();ctx.shadowBlur=12;
    if(this.homing){
      ctx.shadowColor='#ff8800';ctx.fillStyle='#ffaa44';
      ctx.beginPath();ctx.arc(this.x,this.y,this.r+1,0,Math.PI*2);ctx.fill();
      ctx.fillStyle='rgba(255,200,80,.35)';
      ctx.beginPath();ctx.arc(this.x,this.y,this.r+5,0,Math.PI*2);ctx.fill();
    } else {
      ctx.shadowColor='#ff4444';ctx.fillStyle='#ff6666';
      ctx.beginPath();ctx.arc(this.x,this.y,this.r,0,Math.PI*2);ctx.fill();
    }
    ctx.restore();
  }
}
