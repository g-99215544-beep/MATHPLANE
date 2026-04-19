class Boss{
  constructor(){
    this.x=W/2;this.y=-100;this.w=110;this.h=90;
    const baseHp=Math.floor(6000*Math.pow(3,stage-1));
    this.hp=this.maxHp=baseHp;this.dead=false;this.phase=1;this.t=0;this.ft=0;this.pt=0;this.entering=true;this.victoryTriggered=false;
  }
  update(){
    this.t++;
    if(this.entering){this.y+=3;if(this.y>=130){this.y=130;this.entering=false;}return;}
    this.x=W/2+Math.sin(this.t*.022)*(W/2-90);
    if(this.hp<this.maxHp*.5&&this.phase===1){this.phase=2;burst(this.x,this.y,'#ff00ff',50);burst(this.x,this.y,'#fff',30);}
    this.ft--;if(this.ft<=0){this.fire();this.ft=this.phase===2?22:38;}
    if(this.hp<=0&&!this.victoryTriggered){
      this.victoryTriggered=true;this.dead=true;score+=8000;
      burst(this.x,this.y,'#ff00ff',80);burst(this.x,this.y,'#ffaa00',60);burst(this.x,this.y,'#fff',50);snd('boss');
      setTimeout(()=>nextStage(),1800);
    }
  }
  fire(){
    if(!player)return;
    const dx=player.x-this.x,dy=player.y-this.y,d=Math.hypot(dx,dy)||1;
    this.pt++;const p=this.pt%3;
    if(p===0) eBullets.push(new EBullet(this.x,this.y+45,dx/d*5.5,dy/d*5.5));
    else if(p===1){const cnt=this.phase===2?14:8;for(let i=0;i<cnt;i++){const a=i/cnt*Math.PI*2+this.t*.04;eBullets.push(new EBullet(this.x,this.y,Math.cos(a)*4.5,Math.sin(a)*4.5));}}
    else for(let i=-2;i<=2;i++) eBullets.push(new EBullet(this.x+i*22,this.y+45,i*.9,5.5));
    if(this.phase===2){const a=Math.sin(this.t*.035)*Math.PI;eBullets.push(new EBullet(this.x,this.y+45,Math.cos(a)*6.5,Math.sin(a)*6.5));}
  }
  takeDmg(d){ this.hp-=d;if(Math.random()<.25)burst(this.x+(Math.random()-.5)*60,this.y+(Math.random()-.5)*40,'#ff00ff',6); }
  draw(){
    ctx.save();ctx.translate(this.x,this.y);
    const pls=.8+Math.sin(this.t*.1)*.2;
    ctx.shadowBlur=35;ctx.shadowColor=this.phase===2?'#ff2200':'#ff00ff';ctx.fillStyle=this.phase===2?'#cc1100':'#aa00cc';
    ctx.beginPath();ctx.moveTo(0,-45);ctx.lineTo(-55,-10);ctx.lineTo(-45,45);ctx.lineTo(0,28);ctx.lineTo(45,45);ctx.lineTo(55,-10);ctx.closePath();ctx.fill();
    ctx.fillStyle=this.phase===2?'rgba(255,50,0,.4)':'rgba(255,0,255,.35)';
    ctx.beginPath();ctx.moveTo(-20,-10);ctx.lineTo(-55,-10);ctx.lineTo(-40,30);ctx.closePath();ctx.fill();
    ctx.beginPath();ctx.moveTo(20,-10);ctx.lineTo(55,-10);ctx.lineTo(40,30);ctx.closePath();ctx.fill();
    ctx.fillStyle=`rgba(255,255,255,${pls})`;ctx.shadowColor='#ffffff';ctx.shadowBlur=20;ctx.beginPath();ctx.arc(0,0,18,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle=this.phase===2?'rgba(255,100,0,.8)':'rgba(255,100,255,.8)';ctx.lineWidth=3;ctx.shadowBlur=10;
    ctx.beginPath();ctx.arc(0,0,30+Math.sin(this.t*.15)*5,0,Math.PI*2);ctx.stroke();
    const bw=220;ctx.shadowBlur=0;ctx.fillStyle='#111';ctx.fillRect(-bw/2,-68,bw,10);
    ctx.fillStyle=this.phase===2?'#ff2200':'#ff00ff';ctx.fillRect(-bw/2,-68,bw*Math.max(0,this.hp/this.maxHp),10);
    ctx.strokeStyle='rgba(255,255,255,.3)';ctx.lineWidth=1;ctx.strokeRect(-bw/2,-68,bw,10);
    ctx.textAlign='center';ctx.font='bold 10px monospace';ctx.fillStyle='rgba(255,255,255,.7)';
    ctx.fillText(`FINAL BOSS  ${Math.max(0,Math.ceil(this.hp))} / ${this.maxHp}`,0,-76);
    ctx.restore();
  }
}
