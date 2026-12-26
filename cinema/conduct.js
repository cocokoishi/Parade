// Small, set-specific camera reactions. Distances are fractions of the
// existing focus distance. Each take keeps its own blocking and focal point.
// Near the players, the instruments already carry the accents on their own.
const inertia={
  tram:[.019,.004],carriage:[.005,-.007],arcade:[.006,.006],spire:[.013,.002],
  soundings:[.012,.006],drift:[.006,-.002],library:[.004,.003],mangrove:[.006,.001],
  hart:[.009,-.005],salt:[.024,.007],pilgrims:[.006,.004],kites:[.015,-.009],
  bridge:[.022,.009],cage:[.016,.004],sanctum:[.009,.001],shackle:[.013,-.004],
  rupture:[.032,.012],inundation:[.014,-.009],breach:[.012,.005],uplift:[.009,-.003]
};
const colour={
  rooftop:.16,hawser:.21,tram:.29,carriage:.22,arcade:.41,flotilla:.16,spire:.34,
  gates:.28,soundings:.25,drift:.12,library:.36,medusae:.43,mangrove:.31,hart:.27,
  salt:.23,pilgrims:.26,kites:.21,bridge:.27,fall:.28,breath:.08,cage:.29,
  furnace:.22,loom:.21,sanctum:.27,cocoon:.12,shackle:.24,rupture:.4,
  inundation:.36,breach:.24,uplift:.29,firmament:.17,prairie:.11,seed:.09
};
const ring=(e,w,d)=>e.age<.68?e.strength*Math.sin(e.age*w)*Math.exp(-e.age*d):0;
export function conduct(s,set){
  if(s.still||s.poster)return;
  const {low,mid,high,accent}=s.rhythm;
  const scale=colour[set];
  if(scale){
    const u=s.f.u;
    const trim=scale*(.8*high.hit+.41*accent.hit);
    u.sunLux.value.multiplyScalar(1+trim*.67);
    u.groundLux.value.multiplyScalar(1+scale*mid.hit);
    s.fx.bloom*=1+trim;
    s.fx.shaft*=1+trim*.57;
    // Longer vowel sounds lift the sky between percussive changes.
    u.skyLux.value.multiplyScalar(1+scale*.44*(s.audio.voice-.42));
  }
  const response=inertia[set];
  if(!response)return;
  const [forward,side]=response;
  const push=ring(low,25,10),yaw=ring(mid,22,12);
  const brake=low.due<.16?low.nextStrength*Math.sin(Math.PI*low.due/.16)**2:0;
  const distance=s.fx.focus;
  const dolly=distance*forward*(push-.16*brake);
  const c=s.camera;
  c.translateZ(-dolly);
  c.translateX(distance*side*yaw);
  c.translateY(.24*dolly);
  c.rotateZ(-side*(.8*push-1.36*yaw));
  s.fx.focus-=dolly;
  c.updateMatrixWorld();
}
