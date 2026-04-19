// ── UPGRADE SCREEN ──
function drawUpgrade(){
  ctx.fillStyle='rgba(0,2,18,.92)';ctx.fillRect(0,0,W,H);
  ctx.textAlign='center';
  ctx.font='bold 13px monospace';ctx.fillStyle='#44ffdd';ctx.shadowBlur=15;ctx.shadowColor='#44ffdd';
  ctx.fillText(`✦  LEVEL UP!  LVL ${player.level}  ✦`,W/2,H/2-172);
  ctx.font='bold 26px monospace';ctx.fillStyle='#ffffff';ctx.shadowColor='#00ffcc';ctx.shadowBlur=18;
  ctx.fillText('— PILIH UPGRADE —',W/2,H/2-140);
  ctx.font='12px monospace';ctx.fillStyle='rgba(200,240,255,.5)';ctx.shadowBlur=0;
  ctx.fillText('Pilih satu untuk teruskan permainan',W/2,H/2-114);

  const CW=132,CH=205,gap=18,totalW=CW*3+gap*2,sx=W/2-totalW/2;
  upgradeChoices.forEach((u,i)=>{
    const cx=sx+i*(CW+gap)+CW/2,cy=H/2+5,hov=(hoveredCard===i);
    ctx.save();ctx.translate(cx,cy);if(hov)ctx.scale(1.07,1.07);
    const g2=ctx.createLinearGradient(0,-CH/2,0,CH/2);
    g2.addColorStop(0,hov?'rgba(40,40,80,.98)':'rgba(18,18,40,.95)');
    g2.addColorStop(1,hov?'rgba(20,20,60,.98)':'rgba(10,10,25,.95)');
    ctx.fillStyle=g2;ctx.shadowBlur=hov?38:20;ctx.shadowColor=u.col;ctx.strokeStyle=u.col;ctx.lineWidth=hov?2.5:1.5;
    const r=10;
    ctx.beginPath();ctx.moveTo(-CW/2+r,-CH/2);ctx.lineTo(CW/2-r,-CH/2);ctx.arcTo(CW/2,-CH/2,CW/2,-CH/2+r,r);ctx.lineTo(CW/2,CH/2-r);ctx.arcTo(CW/2,CH/2,CW/2-r,CH/2,r);ctx.lineTo(-CW/2+r,CH/2);ctx.arcTo(-CW/2,CH/2,-CW/2,CH/2-r,r);ctx.lineTo(-CW/2,-CH/2+r);ctx.arcTo(-CW/2,-CH/2,-CW/2+r,-CH/2,r);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle=u.col;ctx.globalAlpha=.4;ctx.fillRect(-CW/2+3,-CH/2+3,CW-6,6);ctx.globalAlpha=1;
    ctx.font='bold 9px monospace';ctx.fillStyle=u.col;ctx.shadowBlur=8;ctx.shadowColor=u.col;
    ctx.fillText(RARITY_LABEL[u.rarity]||u.rarity.toUpperCase(),0,-CH/2+17);
    ctx.font='34px serif';ctx.fillStyle=u.col;ctx.shadowBlur=22;ctx.shadowColor=u.col;
    ctx.fillText(u.icon,0,-CH/2+68);
    ctx.font='bold 12px monospace';ctx.fillStyle='#ffffff';ctx.shadowBlur=6;ctx.shadowColor=u.col;
    ctx.fillText(u.name,0,-CH/2+96);
    ctx.strokeStyle='rgba(255,255,255,.15)';ctx.lineWidth=1;ctx.shadowBlur=0;
    ctx.beginPath();ctx.moveTo(-CW/2+12,-CH/2+106);ctx.lineTo(CW/2-12,-CH/2+106);ctx.stroke();
    const descStr=typeof u.desc==='function'?u.desc():u.desc;
    ctx.font='10.5px monospace';ctx.fillStyle='rgba(200,200,220,.85)';
    const words=descStr.split(' ');let line='',ly=-CH/2+124;
    words.forEach(w=>{const t=line+w+' ';if(ctx.measureText(t).width>CW-22&&line){ctx.fillText(line.trim(),0,ly);line=w+' ';ly+=17;}else line=t;});ctx.fillText(line.trim(),0,ly);
    if(['p1','p2','p3','p5'].includes(u.id)){
      ctx.font='9px monospace';ctx.fillStyle='rgba(170,255,220,.65)';
      ctx.fillText(`Sekarang: ${player.projectiles} → ${player.projectiles+(u.id==='p1'?1:u.id==='p2'?2:u.id==='p3'?3:5)}`,0,CH/2-32);
    }
    if(u.id==='laser'){
      const lvAfter=Math.min(5,(player.laserLevel||0)+1);
      ctx.font='9px monospace';ctx.fillStyle='rgba(255,240,150,.7)';
      ctx.fillText(`Laser: ${player.laserLevel===0?'TIADA':player.laserLevel} → ${lvAfter}`,0,CH/2-32);
    }
    if(u.id==='hmg'){ ctx.font='9px monospace';ctx.fillStyle='rgba(255,150,255,.7)';ctx.fillText(`Homing: Lv${player.homingLevel} → Lv${player.homingLevel+1}${player.homingLevel>=4?' (BOOMERANG!)':''}`,0,CH/2-32); }
    if(u.id==='chain'){ ctx.font='9px monospace';ctx.fillStyle='rgba(100,180,255,.7)';ctx.fillText(`Jumps: ${player.chainLightningLevel+1} → ${player.chainLightningLevel+2}`,0,CH/2-32); }
    if(u.id==='drone'){ ctx.font='9px monospace';ctx.fillStyle='rgba(0,200,255,.7)';ctx.fillText(`Drones: ${player.droneLevel} → ${player.droneLevel+1}`,0,CH/2-32); }
    if(u.id==='nova'){ ctx.font='9px monospace';ctx.fillStyle='rgba(255,120,0,.7)';const c=player.novaBombLevel<=1?1:player.novaBombLevel<=3?2:3;const c2=player.novaBombLevel+1<=2?1:player.novaBombLevel+1<=4?2:3;ctx.fillText(`Bombs: ${c} → ${c2===c?c+' (bigger)':c2}`,0,CH/2-32); }
    if(u.id==='void'){ ctx.font='9px monospace';ctx.fillStyle='rgba(180,100,255,.7)';ctx.fillText(`Pull radius: ${65+(player.voidSingularityLevel)*22}px → ${65+(player.voidSingularityLevel+1)*22}px`,0,CH/2-32); }
    if(hov){ctx.font='bold 11px monospace';ctx.fillStyle=u.col;ctx.shadowBlur=12;ctx.shadowColor=u.col;ctx.fillText('[ PILIH ]',0,CH/2-16);}
    ctx.restore();
  });
  ctx.textAlign='left';ctx.shadowBlur=0;
}

// ── HUD ──
function drawHUD(){
  ctx.save();
  ctx.font='bold 18px monospace';ctx.fillStyle='#ffffff';ctx.shadowBlur=8;ctx.shadowColor='rgba(255,255,255,.5)';
  ctx.fillText(`${score.toLocaleString()}`,10,28);
  ctx.textAlign='center';
  const isBoss=wave>MAX_WAVE&&bossRef&&!bossRef.dead;
  ctx.fillStyle=isBoss?'#ff44ff':'#aaeeff';ctx.shadowColor=isBoss?'#ff00ff':'#00ffff';ctx.shadowBlur=isBoss?18:8;
  ctx.font='bold 15px monospace';
  ctx.fillText(isBoss?`⚠ STAGE ${stage} BOSS ⚠`:`STAGE ${stage}  —  OMBAK ${Math.min(wave,MAX_WAVE)} / ${MAX_WAVE}`,W/2,28);
  ctx.textAlign='left';
  for(let i=0;i<player.maxHp;i++){ctx.font='20px monospace';ctx.fillStyle=i<player.hp?'#ff3355':'#2a0010';ctx.shadowColor='#ff3355';ctx.shadowBlur=i<player.hp?12:0;ctx.fillText('♥',W-28-i*25,28);}
  for(let i=0;i<player.shield;i++){ctx.font='16px monospace';ctx.fillStyle='#00ccff';ctx.shadowColor='#00ccff';ctx.shadowBlur=10;ctx.fillText('◎',W-28-i*22,50);}
  const bx=10,by=38,bw=160,bh=8;
  ctx.shadowBlur=0;ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(bx,by,bw,bh);
  const eg=ctx.createLinearGradient(bx,by,bx+bw,by);eg.addColorStop(0,'#00ffcc');eg.addColorStop(1,'#00aaff');
  ctx.fillStyle=eg;ctx.fillRect(bx,by,bw*(player.exp/player.expToNext),bh);
  ctx.strokeStyle='rgba(0,255,200,.3)';ctx.lineWidth=1;ctx.strokeRect(bx,by,bw,bh);
  ctx.font='10px monospace';ctx.fillStyle='rgba(200,255,240,.8)';
  ctx.fillText(`LVL ${player.level}  ${player.exp} / ${player.expToNext} ◆`,bx,by+bh+12);
  ctx.font='10px monospace';ctx.fillStyle='rgba(180,255,220,.6)';
  ctx.fillText(`💠 ×${player.projectiles}`,bx,by+bh+26);
  if(player.laserLevel>0){
    const laserPct=1-(player.laserFt/player.laserRate);
    ctx.fillStyle=laserPct>=1?'#ffee44':'rgba(200,180,80,.6)';
    ctx.fillText(`⚡ Laser Lv${player.laserLevel} ${laserPct>=1?'[READY]':'['+Math.floor(laserPct*100)+'%]'}`,bx+42,by+bh+26);
  }
  // New weapon cooldown indicators
  ctx.font='10px monospace'; ctx.shadowBlur=0;
  let wi=0;
  function weaponBar(label,ft,rate,col){
    const pct=ft>0?1-ft/rate:1;
    const ready=pct>=1;
    ctx.fillStyle=ready?col:'rgba(100,100,120,.5)';
    ctx.fillText(`${label} ${ready?'[READY]':'['+Math.floor(pct*100)+'%]'}`,bx,by+bh+26+13*wi);
    wi++;
  }
  if(player.chainLightningLevel>0) weaponBar(`⚡Lv${player.chainLightningLevel}`,player.chainLightningFt,player.chainLightningRate,'#44aaff');
  if(player.droneLevel>0){ ctx.fillStyle='#00ccff';ctx.fillText(`🔵×${player.droneLevel} drones`,bx,by+bh+26+13*wi);wi++; }
  if(player.novaBombLevel>0) weaponBar(`💣Lv${player.novaBombLevel}`,player.novaBombFt,player.novaBombRate,'#ff6600');
  if(player.voidSingularityLevel>0) weaponBar(`🔮Lv${player.voidSingularityLevel}`,player.voidSingularityFt,player.voidSingularityRate,'#cc66ff');
  if(crystals.length>0){ctx.textAlign='right';ctx.font='11px monospace';ctx.fillStyle='#44ffdd';ctx.shadowColor='#44ffdd';ctx.shadowBlur=8;ctx.fillText(`◆ ×${crystals.length}`,W-10,50);ctx.textAlign='left';}
  if(comboTimer>0&&combo>2){ctx.save();ctx.globalAlpha=Math.min(1,comboTimer/25);ctx.textAlign='center';ctx.font=`bold ${Math.min(32,18+combo)}px monospace`;ctx.fillStyle='#ffff44';ctx.shadowColor='#ffff00';ctx.shadowBlur=20;ctx.fillText(`×${combo} COMBO!`,W/2,H/2-60);ctx.textAlign='left';ctx.globalAlpha=1;ctx.restore();}
  if(player.upgrades.length>0){ctx.font='13px serif';ctx.fillStyle='rgba(255,255,255,.4)';ctx.shadowBlur=0;ctx.fillText([...new Set(player.upgrades)].map(id=>UPGRADES.find(u=>u.id===id)?.icon||'?').join(' '),8,H-10);}
  ctx.restore();
}

// ── TITLE ──
function drawTitle(){
  ctx.fillStyle='rgba(0,2,15,.72)';ctx.fillRect(0,0,W,H);ctx.textAlign='center';
  ctx.font='bold 58px monospace';ctx.shadowBlur=40;ctx.shadowColor='#00ffcc';ctx.fillStyle='#00ffcc';ctx.fillText('VOID RIFT',W/2,H/2-120);
  ctx.font='bold 16px monospace';ctx.fillStyle='#ff44ff';ctx.shadowColor='#ff44ff';ctx.shadowBlur=15;ctx.fillText('ROGUELITE  ×  SHMUP',W/2,H/2-78);
  ctx.shadowBlur=0;ctx.font='12px monospace';ctx.fillStyle='rgba(180,220,255,.65)';
  ctx.fillText('Kutip ◆ crystal → Level Up → Pilih Upgrade',W/2,H/2-8);
  ctx.fillText('8 ombak musuh → Boss Terakhir → Kemenangan',W/2,H/2+14);
  ctx.fillText('WASD / Arrows  •  Auto-Fire  •  Auto-Laser',W/2,H/2+38);
  const blink=Math.floor(frame/28)%2;
  ctx.font='bold 16px monospace';ctx.fillStyle=blink?'#ffffff':'#444';ctx.shadowBlur=blink?14:0;ctx.shadowColor='#ffffff';
  ctx.fillText('[ CLICK  atau  ENTER  untuk  MULA ]',W/2,H/2+95);
  ctx.font='11px monospace';ctx.fillStyle='rgba(150,180,255,.4)';ctx.shadowBlur=0;ctx.fillText('Mobile: Sentuh & seret untuk gerak',W/2,H-25);
  ctx.textAlign='left';
}

// ── GAMEOVER ──
function drawGameOver(){
  ctx.fillStyle='rgba(0,0,0,.82)';ctx.fillRect(0,0,W,H);ctx.textAlign='center';
  ctx.font='bold 46px monospace';ctx.fillStyle='#ff3344';ctx.shadowBlur=30;ctx.shadowColor='#ff0022';ctx.fillText('GAME OVER',W/2,H/2-100);
  ctx.font='18px monospace';ctx.fillStyle='#ffffff';ctx.shadowBlur=8;
  ctx.fillText(`SKOR: ${score.toLocaleString()}`,W/2,H/2-55);
  ctx.fillText(`STAGE ${stage}  |  OMBAK: ${Math.min(wave,MAX_WAVE)} / ${MAX_WAVE}`,W/2,H/2-28);
  ctx.fillText(`LEVEL: ${player.level}  |  PROJEK: ×${player.projectiles}  |  LASER: ${player.laserLevel>0?'Lv'+player.laserLevel:'Tiada'}`,W/2,H/2+2);
  const blink=Math.floor(frame/28)%2;
  ctx.font='bold 15px monospace';ctx.fillStyle=blink?'#ffffff':'#444';ctx.shadowBlur=blink?12:0;ctx.fillText('[ CLICK  atau  ENTER  untuk  CUBA SEMULA ]',W/2,H/2+75);
  ctx.textAlign='left';
}

// ── VICTORY ──
function drawVictory(){
  ctx.fillStyle='rgba(0,5,20,.88)';ctx.fillRect(0,0,W,H);ctx.textAlign='center';
  const hue=(frame*1.2)%360;
  ctx.font='bold 52px monospace';ctx.shadowBlur=45;ctx.shadowColor=`hsl(${hue},100%,65%)`;ctx.fillStyle=`hsl(${hue},100%,70%)`;ctx.fillText('MENANG!',W/2,H/2-115);
  ctx.font='bold 15px monospace';ctx.fillStyle='#ffffff';ctx.shadowColor='#ffff44';ctx.shadowBlur=12;ctx.fillText('Boss terakhir berjaya dikalahkan!',W/2,H/2-72);
  ctx.shadowBlur=0;ctx.font='16px monospace';ctx.fillStyle='#ffff88';
  ctx.fillText(`SKOR AKHIR: ${score.toLocaleString()}`,W/2,H/2-32);
  ctx.fillText(`LVL ${player.level}  |  ${player.projectiles} Projectiles  |  Laser Lv${player.laserLevel}`,W/2,H/2-6);
  if(player.upgrades.length>0){ctx.font='20px serif';ctx.fillStyle='rgba(200,255,200,.8)';ctx.fillText([...new Set(player.upgrades)].map(id=>UPGRADES.find(u=>u.id===id)?.icon||'?').join(' '),W/2,H/2+26);}
  const blink=Math.floor(frame/28)%2;
  ctx.font='bold 14px monospace';ctx.fillStyle=blink?'#00ffcc':'#336655';ctx.shadowBlur=blink?14:0;ctx.shadowColor='#00ffcc';ctx.fillText('[ CLICK  atau  ENTER  untuk  MAIN SEMULA ]',W/2,H/2+80);
  ctx.textAlign='left';
}

// ── STAGE CLEAR ──
function drawStageClear(){
  const pct=Math.min(1,stageClearTimer/240); // 4-second fade
  ctx.fillStyle=`rgba(0,5,20,${.88*pct})`;ctx.fillRect(0,0,W,H);
  ctx.textAlign='center';
  const hue=(frame*2)%360;
  ctx.font='bold 20px monospace';ctx.fillStyle=`hsl(${hue},100%,65%)`;ctx.shadowBlur=20;ctx.shadowColor=`hsl(${hue},100%,65%)`;
  ctx.fillText(`✦  STAGE ${stage-1}  CLEARED  ✦`,W/2,H/2-130);
  ctx.font='bold 48px monospace';ctx.fillStyle='#ffffff';ctx.shadowColor='#00ffcc';ctx.shadowBlur=40;
  ctx.fillText(`STAGE ${stage}`,W/2,H/2-70);
  ctx.font='13px monospace';ctx.shadowBlur=0;ctx.fillStyle='rgba(200,255,240,.7)';
  const sm=Math.pow(3,stage-1).toFixed(0);
  const sp=(Math.pow(1.5,stage-1)*100).toFixed(0);
  ctx.fillText(`Musuh: ${sm}× HP  •  ${sp}% speed`,W/2,H/2-20);
  // New weapon unlocks
  const unlocks=[];
  if(stage===2)unlocks.push('⚡ Chain Lightning tersedia!');
  if(stage===3)unlocks.push('🔵 Orbit Drone tersedia!');
  if(stage===4)unlocks.push('💣 Nova Bomb tersedia!');
  if(stage===5)unlocks.push('🔮 Void Singularity tersedia!');
  ctx.fillStyle='rgba(100,255,200,.8)';
  unlocks.forEach((t,i)=>ctx.fillText(t,W/2,H/2+8+i*18));
  // Boss mechanic warnings
  const warn=[];
  if(stage===2)warn.push('⚠ Boss: Peluru homing baru!');
  if(stage===3)warn.push('⚠ Boss: Dash + spawn minion!');
  if(stage===4)warn.push('⚠ Boss: Perisai tak boleh ditembak!');
  if(stage===5)warn.push('⚠ Boss: FRENZY MODE — semua serangan!');
  if(stage>5)warn.push(`⚠ Boss: Semua serangan × lebih laju!`);
  ctx.fillStyle='rgba(255,200,100,.8)';
  const warnY=H/2+8+(unlocks.length*18)+8;
  warn.forEach((t,i)=>ctx.fillText(t,W/2,warnY+i*18));
  ctx.fillStyle='rgba(200,255,240,.5)';
  ctx.fillText(`Skor: ${score.toLocaleString()}`,W/2,H/2+90);
  const remain=Math.max(0,Math.ceil((240-stageClearTimer)/60));
  ctx.fillStyle='rgba(150,200,255,.5)';
  ctx.fillText(`Sambung dalam ${remain}s...`,W/2,H/2+116);
  ctx.textAlign='left';ctx.shadowBlur=0;
}
