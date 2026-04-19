const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');
const BASE_W = 480, BASE_H = 720;
let scale = 1;
function resize() {
  scale = Math.min(window.innerWidth/BASE_W, window.innerHeight/BASE_H);
  canvas.width = BASE_W; canvas.height = BASE_H;
  canvas.style.width = (BASE_W*scale)+'px'; canvas.style.height = (BASE_H*scale)+'px';
}
resize(); window.addEventListener('resize', resize);
const W=BASE_W, H=BASE_H;

const ST = { TITLE:0, PLAYING:1, UPGRADE:2, GAMEOVER:3, VICTORY:4, STAGECLEAR:5 };
let state = ST.TITLE;
const keys = {};
let touchActive=false, touchX=W/2, touchY=H*0.75;
let mouseX=W/2, mouseY=H*0.75;

let player, enemies, pBullets, eBullets, particles, crystals, laserBeams, stars;
let chainLightnings=[], drones=[], novaBombs=[], voidSingularities=[];
let wave=1, stage=1, score=0, combo=1, comboTimer=0, frame=0;
let stageClearTimer=0;
let upgradeChoices=[], hoveredCard=-1;
let bossRef=null;
let waveSpawned=0, waveSpawnTimer=0, waveComplete=false, waveConfig=null;
const MAX_WAVE=8;
