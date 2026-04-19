class LaserBeam{
  constructor(x, hits, dmg){
    this.x=x; this.hits=hits; this.dmg=dmg;
    this.life=22; this.max=22;
    this.width=14+hits*4;
    this.hitEnemies=new Set();
    this._applyDamage();
  }
  _applyDamage(){
    const hw=this.width/2+5;
    const targets=[];
    enemies.forEach(e=>{ if(Math.abs(e.x-this.x)<hw+e.w/2) targets.push(e); });
    if(bossRef&&!bossRef.entering) if(Math.abs(bossRef.x-this.x)<hw+bossRef.w/2) targets.push(bossRef);
    for(const t of targets){
      for(let i=0;i<this.hits;i++) t.takeDmg(this.dmg);
    }
  }
  update(){ this.life--; }
  draw(){
    const a=this.life/this.max;
    ctx.save();
    const grad=ctx.createLinearGradient(this.x,0,this.x+this.width*.5,0);
    grad.addColorStop(0,`rgba(255,255,100,${a})`);
    grad.addColorStop(.5,`rgba(255,220,50,${a*.8})`);
    grad.addColorStop(1,`rgba(255,150,0,${a*.3})`);
    ctx.fillStyle=`rgba(255,240,80,${a*.9})`;
    ctx.shadowBlur=30*a;ctx.shadowColor='#ffee44';
    ctx.fillRect(this.x-this.width/2,0,this.width,player.y);
    ctx.fillStyle=`rgba(255,255,255,${a})`;
    ctx.fillRect(this.x-2,0,4,player.y);
    ctx.fillStyle=`rgba(255,255,150,${a*.6})`;
    ctx.beginPath();ctx.arc(this.x,player.y,20*a,0,Math.PI*2);ctx.fill();
    ctx.restore();
  }
}
