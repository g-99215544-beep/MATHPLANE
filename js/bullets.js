class PBullet{
  constructor(x,y,vx,vy,owner){
    this.x=x;this.y=y;this.vx=vx;this.vy=vy;
    this.w=owner.pierce?7:4;this.h=14;
    this.dmg=owner.dmg;this.pierce=owner.pierce;
    this.homing=owner.homing;this.explosive=owner.explosive;
    this.dead=false;this.hits=new Set();
  }
  update(){
    if(this.homing&&enemies.length>0){
      let ne=null,nd=9e9;
      enemies.forEach(e=>{const d=Math.hypot(e.x-this.x,e.y-this.y);if(d<nd){nd=d;ne=e;}});
      if(ne){const a=Math.atan2(ne.y-this.y,ne.x-this.x);this.vx+=Math.cos(a)*.6;this.vy+=Math.sin(a)*.6;const sp=Math.hypot(this.vx,this.vy);this.vx=this.vx/sp*13;this.vy=this.vy/sp*13;}
    }
    this.x+=this.vx;this.y+=this.vy;
    if(this.y<-20||this.x<-20||this.x>W+20) this.dead=true;
  }
  draw(){
    ctx.save();ctx.shadowBlur=10;ctx.translate(this.x,this.y);
    if(this.homing){
      ctx.rotate(Math.atan2(this.vy,this.vx)+Math.PI/2);
      ctx.shadowColor='#ff44ff';ctx.fillStyle='#ff44ff';
      ctx.beginPath();ctx.moveTo(0,-8);ctx.lineTo(-3,8);ctx.lineTo(3,8);ctx.closePath();ctx.fill();
    } else if(this.pierce){
      ctx.shadowColor='#ffff00';ctx.fillStyle='#ffff44';ctx.fillRect(-3,-10,6,20);
    } else {
      ctx.shadowColor='#00ffcc';ctx.fillStyle='#00ffcc';ctx.fillRect(-2,-7,4,14);
    }
    ctx.restore();
  }
}

class EBullet{
  constructor(x,y,vx,vy){this.x=x;this.y=y;this.vx=vx;this.vy=vy;this.r=5;this.dead=false;}
  update(){this.x+=this.vx;this.y+=this.vy;if(this.y>H+20||this.x<-20||this.x>W+20||this.y<-30)this.dead=true;}
  draw(){ctx.save();ctx.shadowBlur=10;ctx.shadowColor='#ff4444';ctx.fillStyle='#ff6666';ctx.beginPath();ctx.arc(this.x,this.y,this.r,0,Math.PI*2);ctx.fill();ctx.restore();}
}
