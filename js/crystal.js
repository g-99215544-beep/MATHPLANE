function expRequired(lvl){ return Math.floor((lvl+1)/2)+2; }

class ExpCrystal{
  constructor(x,y){ this.x=x;this.y=y;this.vx=(Math.random()-.5)*2.5;this.vy=-(Math.random()*2+1);this.grav=.055;this.dead=false;this.age=0;this.r=7;this.spin=Math.random()*Math.PI*2;this.spinSpd=(Math.random()-.5)*.08;this.life=600; }
  update(){
    this.age++;this.life--;
    if(this.life<=0){this.dead=true;return;}
    const dx=player.x-this.x,dy=player.y-this.y,dist=Math.hypot(dx,dy);
    if(dist<100){
      const spd=5*(1-dist/100)+2;
      this.vx+=dx/dist*spd;this.vy+=dy/dist*spd;
      if(dist<15){this.dead=true;collectCrystal();return;}
    } else { this.vy+=this.grav; }
    this.vx*=.91;this.vy*=.91;this.x+=this.vx;this.y+=this.vy;this.spin+=this.spinSpd;
    if(this.y>H+20) this.dead=true;
  }
  draw(){
    const a=this.life<60?this.life/60:1;
    ctx.save();ctx.globalAlpha=a;ctx.translate(this.x,this.y);ctx.rotate(this.spin);
    const p=0.8+Math.sin(this.age*.15)*.2;
    ctx.shadowBlur=14;ctx.shadowColor='#44ffdd';ctx.strokeStyle='#44ffdd';ctx.lineWidth=1.5;
    ctx.fillStyle=`rgba(68,255,221,${.35*p})`;
    ctx.beginPath();ctx.moveTo(0,-this.r*p);ctx.lineTo(this.r*.65*p,0);ctx.lineTo(0,this.r*p);ctx.lineTo(-this.r*.65*p,0);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.restore();
  }
}
function collectCrystal(){
  snd('crystal');player.exp++;burst(player.x,player.y,'#44ffdd',6);score+=10*combo;
  if(player.exp>=player.expToNext){
    player.exp-=player.expToNext;player.level++;player.expToNext=expRequired(player.level);
    snd('levelup');burst(player.x,player.y,'#ffffff',40);burst(player.x,player.y,'#44ffdd',30);
    upgradeChoices=pickUpgrades();hoveredCard=-1;state=ST.UPGRADE;
  }
}
