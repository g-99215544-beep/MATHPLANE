function initGame(){
  player=new Player();enemies=[];pBullets=[];eBullets=[];particles=[];crystals=[];laserBeams=[];
  bossRef=null;score=0;combo=1;comboTimer=0;frame=0;stage=1;stageClearTimer=0;
  chainLightnings=[];drones=[];novaBombs=[];voidSingularities=[];
  initStars();startWave(1);state=ST.PLAYING;
}
function endGame(){ state=ST.GAMEOVER; }
function rOv(ax,ay,aw,ah,bx,by,bw,bh){ return Math.abs(ax-bx)<(aw+bw)/2&&Math.abs(ay-by)<(ah+bh)/2; }

// ── UPDATE ──
function update(){
  frame++;updateStars();
  if(state===ST.STAGECLEAR){
    stageClearTimer++;
    if(stageClearTimer>=240){ stage++; startWave(1); state=ST.PLAYING; }
    return;
  }
  if(state!==ST.PLAYING)return;
  player.update();
  if(comboTimer>0){comboTimer--;if(comboTimer<=0)combo=1;}
  if(wave<=MAX_WAVE&&!waveComplete){
    waveSpawnTimer--;
    if(waveSpawnTimer<=0&&waveSpawned<waveConfig.count){
      const t=waveConfig.types[Math.floor(Math.random()*waveConfig.types.length)];
      enemies.push(new Enemy(45+Math.random()*(W-90),-45,t));waveSpawned++;waveSpawnTimer=waveConfig.interval;
    }
  }
  enemies.forEach(e=>e.update());enemies=enemies.filter(e=>!e.dead);
  if(bossRef){bossRef.update();if(bossRef.dead)bossRef=null;}
  pBullets.forEach(b=>b.update());pBullets=pBullets.filter(b=>!b.dead);
  eBullets.forEach(b=>b.update());eBullets=eBullets.filter(b=>!b.dead);
  particles.forEach(p=>p.update());particles=particles.filter(p=>p.life>0);
  crystals.forEach(c=>c.update());crystals=crystals.filter(c=>!c.dead);
  laserBeams.forEach(l=>l.update());laserBeams=laserBeams.filter(l=>l.life>0);
  chainLightnings.forEach(c=>c.update());chainLightnings=chainLightnings.filter(c=>c.life>0);
  drones.forEach(d=>d.update());
  novaBombs.forEach(b=>b.update());novaBombs=novaBombs.filter(b=>!b.dead);
  voidSingularities.forEach(v=>v.update());voidSingularities=voidSingularities.filter(v=>!v.dead);

  pBullets.forEach(b=>{
    enemies.forEach(e=>{
      if(b.hits.has(e)||b.dead)return;
      if(rOv(b.x,b.y,b.w,b.h,e.x,e.y,e.w,e.h)){
        e.takeDmg(b.dmg);b.hits.add(e);if(!b.pierce)b.dead=true;
        if(b.explosive){enemies.forEach(e2=>{if(Math.hypot(e2.x-b.x,e2.y-b.y)<65&&e2!==e)e2.takeDmg(b.dmg*.55);});burst(b.x,b.y,'#ff8800',18);}
      }
    });
    if(bossRef&&!bossRef.entering&&!b.hits.has(bossRef)){
      if(rOv(b.x,b.y,b.w,b.h,bossRef.x,bossRef.y,bossRef.w,bossRef.h)){bossRef.takeDmg(b.dmg);if(!b.pierce)b.dead=true;else b.hits.add(bossRef);}
    }
  });
  eBullets.forEach(b=>{if(Math.hypot(b.x-player.x,b.y-player.y)<b.r+9){b.dead=true;player.hit();}});
  enemies.forEach(e=>{if(rOv(e.x,e.y,e.w*.65,e.h*.65,player.x,player.y,player.w*.65,player.h*.65)){e.takeDmg(e.hp);player.hit();}});
  checkWave();
}

// ── DRAW ──
function draw(){
  ctx.fillStyle='#00030f';ctx.fillRect(0,0,W,H);
  drawStars();
  if(state===ST.TITLE){drawTitle();return;}
  if(state===ST.GAMEOVER){particles.forEach(p=>p.draw());drawGameOver();return;}
  if(state===ST.VICTORY){particles.forEach(p=>p.draw());drawVictory();return;}
  if(state===ST.STAGECLEAR){particles.forEach(p=>p.draw());drawStageClear();return;}
  laserBeams.forEach(l=>l.draw());
  chainLightnings.forEach(c=>c.draw());
  novaBombs.forEach(b=>b.draw());
  voidSingularities.forEach(v=>v.draw());
  drones.forEach(d=>d.draw());
  particles.forEach(p=>p.draw());
  crystals.forEach(c=>c.draw());
  enemies.forEach(e=>e.draw());
  if(bossRef)bossRef.draw();
  pBullets.forEach(b=>b.draw());
  eBullets.forEach(b=>b.draw());
  if(player&&player.hp>0)player.draw();
  drawHUD();
  if(state===ST.UPGRADE)drawUpgrade();
  ctx.fillStyle='rgba(0,0,0,.022)';for(let y=0;y<H;y+=3)ctx.fillRect(0,y,W,1);
  const vg=ctx.createRadialGradient(W/2,H/2,H*.28,W/2,H/2,H*.78);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,2,25,.52)');ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);
}

// ── INPUT ──
document.addEventListener('keydown',e=>{keys[e.key]=true;if(e.key===' '||e.key==='Enter'){if(state===ST.TITLE||state===ST.GAMEOVER||state===ST.VICTORY)initGame();}});
document.addEventListener('keyup',e=>{keys[e.key]=false;});
canvas.addEventListener('mousemove',e=>{
  const r=canvas.getBoundingClientRect();mouseX=(e.clientX-r.left)/scale;mouseY=(e.clientY-r.top)/scale;
  if(state===ST.UPGRADE){const CW=132,gap=18,totalW=CW*3+gap*2,sx=W/2-totalW/2;hoveredCard=-1;for(let i=0;i<3;i++){const cx=sx+i*(CW+gap)+CW/2,cy=H/2+5;if(Math.abs(mouseX-cx)<CW/2&&Math.abs(mouseY-cy)<205/2)hoveredCard=i;}}
});
canvas.addEventListener('click',e=>{
  if(state===ST.TITLE||state===ST.GAMEOVER||state===ST.VICTORY){initGame();return;}
  if(state===ST.UPGRADE&&hoveredCard>=0)applyUpgrade(upgradeChoices[hoveredCard]);
});
canvas.addEventListener('touchstart',e=>{
  e.preventDefault();
  if(state===ST.TITLE||state===ST.GAMEOVER||state===ST.VICTORY){initGame();return;}
  if(state===ST.UPGRADE){const t=e.touches[0],r=canvas.getBoundingClientRect();const tx=(t.clientX-r.left)/scale,ty=(t.clientY-r.top)/scale;const CW=132,gap=18,totalW=CW*3+gap*2,sx=W/2-totalW/2;for(let i=0;i<3;i++){const cx=sx+i*(CW+gap)+CW/2,cy=H/2+5;if(Math.abs(tx-cx)<CW/2&&Math.abs(ty-cy)<205/2){applyUpgrade(upgradeChoices[i]);return;}}return;}
  touchActive=true;const r=canvas.getBoundingClientRect();touchX=(e.touches[0].clientX-r.left)/scale;touchY=(e.touches[0].clientY-r.top)/scale;
},{passive:false});
canvas.addEventListener('touchmove',e=>{e.preventDefault();if(state!==ST.PLAYING)return;const r=canvas.getBoundingClientRect();touchX=(e.touches[0].clientX-r.left)/scale;touchY=(e.touches[0].clientY-r.top)/scale;},{passive:false});
canvas.addEventListener('touchend',e=>{e.preventDefault();touchActive=false;},{passive:false});

function loop(){update();draw();requestAnimationFrame(loop);}
initStars();loop();
