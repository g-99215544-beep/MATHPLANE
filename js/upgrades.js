const RARITY = { common:'#aaaaaa', rare:'#4488ff', epic:'#cc44ff', legendary:'#ffaa00' };
const RARITY_WEIGHT = { common:55, rare:30, epic:12, legendary:3 };
const RARITY_LABEL = { common:'COMMON', rare:'RARE', epic:'EPIC', legendary:'LEGENDARY ✦' };

const UPGRADES = [
  { id:'p1',  name:'+1 Projectile',  desc:'Add 1 more bullet per shot',           icon:'◆',  rarity:'common',    col:RARITY.common,
    apply:p=>{ p.projectiles+=1; } },
  { id:'p2',  name:'+2 Projectiles', desc:'Add 2 more bullets per shot',          icon:'◆◆', rarity:'rare',      col:RARITY.rare,
    apply:p=>{ p.projectiles+=2; } },
  { id:'p3',  name:'+3 Projectiles', desc:'Add 3 more bullets per shot',          icon:'◆◆◆',rarity:'epic',      col:RARITY.epic,
    apply:p=>{ p.projectiles+=3; } },
  { id:'p5',  name:'+5 Projectiles', desc:'Add 5 more bullets per shot!',         icon:'★',   rarity:'legendary', col:RARITY.legendary,
    apply:p=>{ p.projectiles+=5; } },

  { id:'laser',name:'Laser Cannon',  desc:()=>`${player&&player.laserLevel>0?'Laser Level '+player.laserLevel+' → '+(player.laserLevel+1):'Unlock Laser!'}  Fires ${player&&player.laserLevel>0?player.laserLevel+1:1}× instant beam`,
    icon:'⚡',  rarity:'rare', col:'#ffee44',
    canShow:()=> !player || player.laserLevel<5,
    apply:p=>{ p.laserLevel=Math.min(5,p.laserLevel+1); p.laserFt=0; } },

  { id:'rfire',name:'Rapid Fire',    desc:'Fire rate +45%',      icon:'⚡', rarity:'common', col:RARITY.common,  apply:p=>{ p.fireRate=Math.max(6,Math.floor(p.fireRate*.6)); } },
  { id:'core', name:'Power Core',    desc:'Bullet damage +70%',  icon:'◈',  rarity:'rare',   col:RARITY.rare,    apply:p=>{ p.dmg=Math.floor(p.dmg*1.7); } },
  { id:'burn', name:'Afterburner',   desc:'Move speed +35%',     icon:'▶▶', rarity:'common', col:RARITY.common,  apply:p=>{ p.speed=Math.min(14,p.speed*1.35); } },
  { id:'shld', name:'Energy Shield', desc:'Absorbs 1 hit (stackable)',icon:'◎',rarity:'common',col:RARITY.common, apply:p=>{ p.shield+=1; } },
  { id:'prc',  name:'Piercing Rounds',desc:'Bullets pierce all enemies',icon:'→→',rarity:'epic',col:RARITY.epic, apply:p=>{ p.pierce=true; } },
  { id:'hmg', name:'Homing Missiles',
    desc:()=>`${player&&player.homingLevel>0?'Homing Lv'+player.homingLevel+' → '+(player.homingLevel+1):'Unlock Homing!'}${player&&player.homingLevel>=4?' — Lv5: boleh patah balik!':''}`,
    icon:'⊛', rarity:'epic', col:RARITY.epic,
    canShow:()=>!player||player.homingLevel<5,
    apply:p=>{ p.homingLevel=Math.min(5,(p.homingLevel||0)+1); p.homing=true; } },
  { id:'hp1',  name:'Repair Kit',    desc:'Restore 1 HP',        icon:'♥',  rarity:'common', col:RARITY.common,  apply:p=>{ p.hp=Math.min(p.maxHp,p.hp+1); } },
  { id:'mxhp', name:'Reinforced Hull',desc:'+1 Max HP & restore 1 HP',icon:'❤',rarity:'rare',col:RARITY.rare,   apply:p=>{ p.maxHp++;p.hp=Math.min(p.maxHp,p.hp+2); } },
  { id:'expup',name:'Explosive Rounds',desc:'Bullets explode on impact',icon:'💥',rarity:'epic',col:RARITY.epic, apply:p=>{ p.explosive=true; } },

  // ── STAGE 2+ WEAPONS ──
  { id:'chain', name:'Chain Lightning',
    desc:()=>`${player&&player.chainLightningLevel>0?'Chain Lv'+player.chainLightningLevel+' → '+(player.chainLightningLevel+1):'Unlock Chain Lightning!'}  Jumps ${player&&player.chainLightningLevel>0?player.chainLightningLevel+2:2}× enemies`,
    icon:'⚡', rarity:'epic', col:'#44aaff',
    canShow:()=>stage>=2&&(!player||player.chainLightningLevel<5),
    apply:p=>{ p.chainLightningLevel=Math.min(5,(p.chainLightningLevel||0)+1); p.chainLightningFt=0; } },

  { id:'drone', name:'Orbit Drone',
    desc:()=>`${player&&player.droneLevel>0?player.droneLevel+' drone → '+(player.droneLevel+1)+' drones':'Spawn 1 orbiting drone!'}  Auto-aims + absorbs 1 bullet`,
    icon:'🔵', rarity:'epic', col:'#00ccff',
    canShow:()=>stage>=3&&(!player||player.droneLevel<5),
    apply:p=>{
      p.droneLevel=Math.min(5,(p.droneLevel||0)+1);
      const total=p.droneLevel;
      drones.push(new Drone(p,(drones.length/total)*Math.PI*2));
      drones.forEach((d,i)=>{ d.baseOffset=(i/total)*Math.PI*2; });
    } },

  { id:'nova', name:'Nova Bomb',
    desc:()=>`${player&&player.novaBombLevel>0?'Nova Lv'+player.novaBombLevel+' → '+(player.novaBombLevel+1):'Unlock Nova Bomb!'}  AoE explosion, big damage`,
    icon:'💣', rarity:'legendary', col:'#ff4400',
    canShow:()=>stage>=4&&(!player||player.novaBombLevel<5),
    apply:p=>{ p.novaBombLevel=Math.min(5,(p.novaBombLevel||0)+1); p.novaBombFt=0; } },

  { id:'void', name:'Void Singularity',
    desc:()=>`${player&&player.voidSingularityLevel>0?'Void Lv'+player.voidSingularityLevel+' → '+(player.voidSingularityLevel+1):'Unlock Void Singularity!'}  Pulls + destroys all nearby enemies`,
    icon:'🔮', rarity:'legendary', col:'#aa44ff',
    canShow:()=>stage>=5&&(!player||player.voidSingularityLevel<5),
    apply:p=>{ p.voidSingularityLevel=Math.min(5,(p.voidSingularityLevel||0)+1); p.voidSingularityFt=0; } },
];

function pickUpgrades(){
  const pool=UPGRADES.filter(u=>!u.canShow||u.canShow());
  const weighted=[];
  pool.forEach(u=>{ const w=RARITY_WEIGHT[u.rarity]||20; for(let i=0;i<w;i++) weighted.push(u); });
  const chosen=[];const seen=new Set();
  for(let tries=0;tries<200&&chosen.length<3;tries++){
    const u=weighted[Math.floor(Math.random()*weighted.length)];
    if(!seen.has(u.id)){seen.add(u.id);chosen.push(u);}
  }
  return chosen;
}

function applyUpgrade(u){ u.apply(player); player.upgrades.push(u.id); snd('upgrade'); state=ST.PLAYING; }
