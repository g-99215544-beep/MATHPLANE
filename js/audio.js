let ac;
function getAC(){ if(!ac) ac=new(window.AudioContext||window.webkitAudioContext)(); return ac; }
function snd(type){
  try{
    const a=getAC(),o=a.createOscillator(),g=a.createGain();
    o.connect(g); g.connect(a.destination);
    const n=a.currentTime;
    const P={
      shoot:   ['square',  700, 300,.05,.07],
      laser:   ['sawtooth',1200,200,.15,.18],
      explo:   ['sawtooth',220,  50,.2, .25],
      hurt:    ['sawtooth',280,  80,.25,.35],
      crystal: ['sine',    900,1400,.1, .18],
      levelup: ['sine',    500,2200,.25,.5 ],
      upgrade: ['sine',    350,1800,.22,.35],
      boss:    ['sawtooth',450,  40,.3, 1.2],
      shield:  ['sine',    500,1200,.18,.2 ],
      victory: ['sine',    600,2400,.3, .8 ],
      chain:   ['square',  900,1800,.1, .12],
      nova:    ['sawtooth',300, 80, .28,.4 ],
      void:    ['sine',    150, 60, .3, .9 ],
    };
    const [tp,f1,f2,vol,dur]=P[type]||P.shoot;
    o.type=tp;
    o.frequency.setValueAtTime(f1,n);
    o.frequency.exponentialRampToValueAtTime(f2,n+dur);
    g.gain.setValueAtTime(vol,n);
    g.gain.exponentialRampToValueAtTime(0.001,n+dur);
    o.start(n); o.stop(n+dur);
  }catch(e){}
}
