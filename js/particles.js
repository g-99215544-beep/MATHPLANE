class Particle{
  constructor(x,y,col){ this.x=x;this.y=y;this.col=col;this.vx=(Math.random()-.5)*7;this.vy=(Math.random()-.5)*7;this.life=this.max=25+Math.random()*25;this.r=1.5+Math.random()*2.5; }
  update(){ this.x+=this.vx;this.y+=this.vy;this.vx*=.91;this.vy*=.91;this.life--; }
  draw(){ const a=this.life/this.max;ctx.save();ctx.globalAlpha=a;ctx.shadowBlur=6;ctx.shadowColor=this.col;ctx.fillStyle=this.col;ctx.beginPath();ctx.arc(this.x,this.y,this.r,0,Math.PI*2);ctx.fill();ctx.restore(); }
}
function burst(x,y,col,n=15){ for(let i=0;i<n;i++) particles.push(new Particle(x,y,col)); }
