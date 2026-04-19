function waveData(w){
  const types=['basic'];
  if(w>=2)types.push('fast');if(w>=3)types.push('zigzag','fast');
  if(w>=5)types.push('tank');if(w>=6)types.push('sniper','zigzag');if(w>=8)types.push('tank','sniper');
  return{count:Math.min(5+Math.floor(w*1.6),20),interval:Math.max(22,65-w*3),types};
}
function startWave(w){ wave=w;waveConfig=waveData(w);waveSpawned=0;waveSpawnTimer=80;waveComplete=false;bossRef=null;snd('levelup'); }
function nextStage(){
  score+=8000*stage;
  snd('victory');
  state=ST.STAGECLEAR;
  stageClearTimer=0;
  // auto-resume after 4 seconds (handled in game.js update)
}
function checkWave(){
  if(waveComplete)return;
  if(wave>MAX_WAVE)return;
  if(waveSpawned>=waveConfig.count&&enemies.length===0){
    waveComplete=true;
    if(wave<MAX_WAVE) setTimeout(()=>startWave(wave+1),1200);
    else setTimeout(()=>{wave=MAX_WAVE+1;waveComplete=false;bossRef=new Boss();},1500);
  }
}
