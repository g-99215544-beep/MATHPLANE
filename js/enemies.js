const ETYPES={
  basic: {hp:20,w:30,h:28,sp:1.3,sc:100,col:'#ff3399',ft:85,drop:1},
  fast:  {hp:12,w:22,h:22,sp:3.2,sc:150,col:'#ff8800',ft:110,drop:1},
  tank:  {hp:65,w:44,h:40,sp:0.65,sc:300,col:'#aa44ff',ft:55,drop:2},
  zigzag:{hp:18,w:26,h:26,sp:2.0,sc:130,col:'#44ffaa',ft:95,drop:1},
  sniper:{hp:15,w:24,h:28,sp:0.8,sc:180,col:'#ff44ff',ft:150,drop:1},
};

class Enemy{
  constructor(x,y,type){
    this.x=x;this.y=y;this.type=type;
    const d=ETYPES[type];
    const ws=1+(wave-1)*.18;
    const sm=Math.pow(3,stage-1);          // stat ×3 per stage
    const speedM=Math.pow(1.5,stage-1);    // speed ×1.5 per stage
    this.hp=this.maxHp=Math.floor(d.hp*ws*sm);
    this.w=d.w;this.h=d.h;this.sp=d.sp*speedM;this.sc=Math.floor(d.sc*sm);this.col=d.col;this.drop=d.drop;
    this.ft=d.ft+Math.random()*40;this.t=0;this.xBase=x;this.dead=false;
  }
  update(){
    this.t++;
    switch(this.type){
      case 'basic': this.y+=this.sp;break;
      case 'fast':  this.y+=this.sp;break;
      case 'tank':  this.y+=this.sp;break;
      case 'zigzag':this.y+=this.sp;this.x=this.xBase+Math.sin(this.t*.055)*90;break;
      case 'sniper':this.y+=this.sp*.5;break;
    }
    this.ft--;if(this.ft<=0){this.shoot();this.ft=ETYPES[this.type].ft+Math.random()*30;}
    if(this.y>H+60) this.dead=true;
  }
  shoot(){
    if(!player)return;
    const dx=player.x-this.x,dy=player.y-this.y,d=Math.hypot(dx,dy)||1,spd=4.5;
    if(this.type==='sniper') eBullets.push(new EBullet(this.x,this.y+this.h/2,dx/d*7,dy/d*7));
    else if(this.type==='tank'){ eBullets.push(new EBullet(this.x,this.y+this.h/2,dx/d*spd,dy/d*spd));eBullets.push(new EBullet(this.x,this.y+this.h/2,-1.8,3.8));eBullets.push(new EBullet(this.x,this.y+this.h/2,1.8,3.8)); }
    else eBullets.push(new EBullet(this.x,this.y+this.h/2,dx/d*spd,dy/d*spd));
  }
  takeDmg(d){
    this.hp-=d;burst(this.x,this.y,this.col,5);
    if(this.hp<=0){
      this.dead=true;score+=this.sc*combo;combo++;comboTimer=110;
      burst(this.x,this.y,this.col,22);snd('explo');
      for(let i=0;i<this.drop;i++) crystals.push(new ExpCrystal(this.x+(Math.random()-.5)*18,this.y+(Math.random()-.5)*10));
    }
  }
  draw(){
    ctx.save();ctx.translate(this.x,this.y);ctx.shadowBlur=14;ctx.shadowColor=this.col;ctx.fillStyle=this.col;
    if(this.hp<this.maxHp){
      ctx.fillStyle='#222';ctx.shadowBlur=0;ctx.fillRect(-this.w/2,-this.h/2-9,this.w,5);
      ctx.fillStyle=this.hp/this.maxHp>.5?'#ff4444':'#ff0000';
      ctx.fillRect(-this.w/2,-this.h/2-9,this.w*(this.hp/this.maxHp),5);
      ctx.shadowBlur=14;ctx.shadowColor=this.col;ctx.fillStyle=this.col;
    }
    switch(this.type){
      case 'basic': ctx.beginPath();ctx.moveTo(0,14);ctx.lineTo(-13,-11);ctx.lineTo(0,-5);ctx.lineTo(13,-11);ctx.closePath();ctx.fill();break;
      case 'fast':  ctx.beginPath();ctx.moveTo(0,-11);ctx.lineTo(11,0);ctx.lineTo(0,11);ctx.lineTo(-11,0);ctx.closePath();ctx.fill();break;
      case 'tank':
        ctx.beginPath();for(let i=0;i<6;i++){const a=i/6*Math.PI*2-Math.PI/6;ctx[i?'lineTo':'moveTo'](Math.cos(a)*20,Math.sin(a)*20);}ctx.closePath();ctx.fill();
        ctx.fillStyle='rgba(0,0,0,.45)';ctx.beginPath();ctx.arc(0,0,10,0,Math.PI*2);ctx.fill();break;
      case 'zigzag':
        ctx.beginPath();for(let i=0;i<5;i++){const a1=i/5*Math.PI*2-Math.PI/2,a2=(i+.5)/5*Math.PI*2-Math.PI/2;ctx[i?'lineTo':'moveTo'](Math.cos(a1)*13,Math.sin(a1)*13);ctx.lineTo(Math.cos(a2)*6,Math.sin(a2)*6);}ctx.closePath();ctx.fill();break;
      case 'sniper':
        ctx.beginPath();ctx.moveTo(0,-14);ctx.lineTo(-8,14);ctx.lineTo(0,8);ctx.lineTo(8,14);ctx.closePath();ctx.fill();
        ctx.fillStyle='#fff';ctx.shadowColor='#fff';ctx.shadowBlur=8;ctx.beginPath();ctx.arc(0,-5,3,0,Math.PI*2);ctx.fill();break;
    }
    ctx.restore();
  }
}
