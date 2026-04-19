function initStars(){ stars=Array.from({length:130},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.4+.3,sp:Math.random()*1.8+.3,b:Math.random()})); }
function updateStars(){ stars.forEach(s=>{ s.y+=s.sp; if(s.y>H){s.y=-2;s.x=Math.random()*W;} }); }
function drawStars(){ stars.forEach(s=>{ ctx.fillStyle=`rgba(255,255,255,${.35+s.b*.65})`; ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,Math.PI*2); ctx.fill(); }); }
