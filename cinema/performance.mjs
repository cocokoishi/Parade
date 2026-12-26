// A score names the instruments active in a phrase. Only audio analysis
// decides whether a notated stroke is present, its onset and its intensity.
// Times here are the visual edit grid, in beats, never stored sound samples.
export function phrasing() {
  return {
    first:1.5324, beat:.6, end:344.067,
    // [start beat, end beat (exclusive), beats per bass stroke]
    drums:[[32,240,2],[244,308,1],[344,452,2],[456,520,1],[520,566,2]],
    stops:[240,452], bridge:[308,327],anticipated:[275,487,519]
  };
}

// Also used without PCM for the independent widget. Those cues are a
// rehearsal of the choreography and are never labelled as measured hits.
export function positions(form) {
  const slots=[];
  const add=(beat,part,role,power)=>{
    const at=form.first+beat*form.beat;
    if(at<form.end)slots.push({at,part,role,power});
  };
  for(const [start,end,cycle] of form.drums){
    for(let p=start;p<end;p+=cycle){
      add(p,'low',cycle===2?'deep':'march',p%4===0?1:.89);
      const early=form.anticipated.includes(p);
      if(p===32 || (cycle===1 && (p-start)%8===0) || early)
        add(p,'mid','unison',p===start?1:.77);
      if(!early)add(p+cycle*.5,'mid',cycle===2?'answer':'reply',.78);
      if(cycle===2){
        add(p+.5,'high','open',.91);
        add(p+1.5,'high','closed',.59);
        for(const k of [.25,.75,1.25,1.75])add(p+k,'extra','tick',.38);
      }else{
        add(p,'high','open',.71);
        for(const k of [.25,.75])add(p+k,'extra','tick',.44);
      }
    }
  }
  for(const t of form.stops)add(t,'high','open',1);
  add(form.bridge[0],'low','march',1);
  for(let i=form.bridge[0];i<form.bridge[1];i++){
    add(i,'high','open',.78);
    add(i+.25,'extra','tick',.4);
    if(i+1<form.bridge[1]){
      add(i+.5,'extra','spark',.47);
      add(i+.75,'extra','spark',i%4===1?.23:.4);
    }
  }
  return slots.sort((a,b)=>a.at-b.at);
}

// Self-contained for the file:// analysis worker. No decoded PCM leaves the
// analysis context. Tables returned to the renderer contain times and gains.
export function detect(pcm,rate,form,slots,side) {
  const tracks={low:[],mid:[],high:[],extra:[],accent:[]};
  const clip=x=>Math.min(1,Math.max(0,x));
  const q=(x,n=10000)=>Math.round(x*n)/n;
  const event=(time,strength)=>({time:q(time),strength:q(clip(strength),1000)});
  if(!pcm){
    for(const note of slots){
      const delay=note.part==='high'||note.role==='spark'?.018:.004;
      tracks[note.part].push(event(note.at+delay,note.power));
    }
    tracks.accent=tracks.low.concat(tracks.mid,tracks.high).sort((a,b)=>a.time-b.time)
      .filter((e,i,list)=>!i||e.time-list[i-1].time>.08);
    return tracks;
  }
  // 1 ms acoustic evidence. The short paths measure the crack of a stick
  // before the low resonant body reaches maximum amplitude.
  const hz=1000, length=pcm.length/rate,n=Math.ceil(length*hz);
  const energy=Array.from({length:5},()=>new Float32Array(n));
  const alpha=f=>1-Math.exp(-2*Math.PI*f/rate);
  const a=alpha(133),b=alpha(560),c=alpha(1810);
  let l=0,ll=0,lm=0,m=0,prev=0,dprev=0,k=0;
  for(let i=0;i<n;i++){
    let bass=0,punch=0,edge=0,metal=0,full=0;
    const start=k,end=Math.min(pcm.length,Math.round((i+1)*rate/hz));
    for(;k<end;k++){
      const x=pcm[k],d=x-prev,dd=d-dprev;prev=x;dprev=d;
      l+=a*(x-l);ll+=a*(l-ll);lm+=b*(x-lm);m+=c*(x-m);
      bass+=ll*ll;punch+=(lm-ll)*(lm-ll);
      edge+=(m-lm)*(m-lm);metal+=dd*dd;full+=d*d;
    }
    const inv=1/Math.max(1,k-start);
    energy[0][i]=Math.sqrt(bass*inv);energy[1][i]=Math.sqrt(punch*inv);
    energy[2][i]=Math.sqrt(edge*inv);energy[3][i]=Math.sqrt(metal*inv);
    energy[4][i]=Math.sqrt(full*inv);
  }
  const reference=energy.map(x=>Math.max(.00025,x.slice().sort()[Math.floor(.993*n)]||0));
  const levels=[],flux=[];
  // No look-ahead envelope release on these lanes. An attack is the rise,
  // and never the louder sustained resonance that follows.
  for(let j=0;j<5;j++){
    const w=[11,6,4,3,3][j],f=new Float32Array(n),amp=new Float32Array(n);
    const data=energy[j],scale=1/reference[j];
    let sum=0;
    for(let i=0;i<n;i++){
      sum+=data[i]-(data[i-w]||0);
      amp[i]=Math.max(0,sum*scale/w);
    }
    for(let i=0;i<n;i++){
      const at=Math.min(n-1,i+w-1);
      const short=amp[at],before=amp[i-1]||0;
      const prior=.5*before+.3*(amp[i-1-w]||0)+.2*(amp[i-1-2*w]||0);
      f[i]=Math.max(0,short-prior)*Math.min(1,short*4.2);
    }
    levels.push(amp);flux.push(f);
  }
  const [bass,body,edge,metal,wide]=flux;
  const broadband=new Float32Array(n);
  for(let i=0;i<n;i++)broadband[i]=wide[i]*.8+metal[i]*.49+edge[i]*.35;
  const maxIn=(x,i,w0,w1)=>{
    let peak=0;
    for(let j=Math.max(0,i+w0);j<=Math.min(n-1,i+w1);j++)peak=Math.max(peak,x[j]);
    return peak;
  };
  const put=(part,t,s)=>{
    const list=tracks[part],last=list[list.length-1];
    if(s<.004 || t<0 || t>=length)return;
    if(last&&t-last.time<.074){
      if(s>last.strength)list[list.length-1]=event(t,s);
    }else list.push(event(t,s));
  };
  const downbeats=slots.filter(e=>e.role==='deep'&&e.at<260);
  // Seek the common attack phase in the loaded recording. Different
  // encoders can introduce leading silence at the start of a file.
  let origin=0,best=0,mean=0;
  if(Math.abs(length-form.end)<1.2){
    for(let delta=-240;delta<=240;delta++){
      let vote=0;
      for(const beat of downbeats){
        const i=Math.round(beat.at*hz)+delta;
        vote+=(broadband[i]||0)+.65*(bass[i+3]||0)+.31*(body[i+1]||0);
      }
      mean+=vote;
      if(vote>best){best=vote;origin=delta;}
    }
  }
  const locked=best>0&&best>1.65*mean/481;
  // Find repeated wide responses with a reference learned exclusively
  // from the imported stereo difference channel. This separates a return
  // buried under a bass impact from the similar crack of the bass itself.
  // Neither samples nor this temporary reference enter the returned table.
  function learnAnswers(){
    if(!locked||!side)return null;
    const exemplars=slots.filter(x=>x.role==='answer'&&x.at<form.end-20);
    if(exemplars.length<12)return null;
    const size=Math.round(.055*rate),ref=new Float32Array(size);
    const start=t=>Math.round((t+(origin+24)/hz)*rate);
    const hp=i=>side[i]-2*side[i-1]+side[i-2];
    for(const note of exemplars){
      const j=start(note.at);
      for(let i=0;i<size;i++)ref[i]+=hp(j+i)/exemplars.length;
    }
    let total=0;
    for(const x of ref)total+=x*x;
    if(!(total>.00001))return null;
    function fit(time){
      const j=start(time);
      let best=0;
      for(let d=-1;d<=1;d++){
        let dot=0,power=0;
        for(let i=0;i<size;i++){
          const h=hp(j+i+d);
          dot+=h*ref[i];power+=h*h;
        }
        if(dot>.31*Math.sqrt(power*total))best=Math.max(best,dot/total);
      }
      return best;
    }
    const good=exemplars.filter(x=>fit(x.at)>.35).length;
    return good>.83*exemplars.length?fit:null;
  }
  const answers=learnAnswers();
  // The phase vote above locks to the body of the sound. Refine with
  // short windows on the leading edge instead. Weight and onset are
  // deliberately independent: a slowly blooming cymbal still lands early.
  function edgeAt(center,width,peak){
    const d=energy[4],m=energy[3];
    const sq=i=>d[i]*d[i]+.25*m[i]*m[i];
    let found=center,value=-Infinity;
    for(let i=Math.max(3,center-width);i<=Math.min(n-3,center+width);i++){
      const pre=(sq(i-3)+sq(i-2)+sq(i-1))/3;
      const post=(sq(i)+sq(i+1))*.5;
      const change=(Math.sqrt(post)-Math.sqrt(pre))/(1+.4*((i-center)/width)**2);
      if(change>value){value=change;found=i;}
    }
    return value>0?found:peak;
  }
  function rms(band,pos,count){
    let sum=0;
    for(let i=pos;i<Math.min(n,pos+count);i++)sum+=energy[band][i]**2;
    return Math.sqrt(sum/count)/reference[band];
  }
  // When the regular phrase is present, resolve every voice separately.
  // The guide supplies search windows, never unconditional triggers.
  if(locked) {
    for(const note of slots){
      const j=Math.round(note.at*hz)+origin;
      const low=note.part==='low',mid=note.part==='mid',high=note.part==='high';
      const ringing=high||note.role==='spark';
      const delay=ringing?11:0,range=ringing?11:low?15:12;
      let peak=0,pos=0;
      for(let i=j+delay-range;i<=j+delay+range;i++){
        if(i<0||i>=n)continue;
        const raw=low?broadband[i]+.39*body[i]+.23*(bass[i+3]||0)
          :mid?1.24*wide[i]+.67*edge[i]+.29*metal[i]
          :high?1.57*metal[i]+.56*wide[i]
          :wide[i]+.37*metal[i]+.41*edge[i];
        const distance=(i-j-delay)/range;
        const v=raw/(1+distance*distance*(high?1.3:3.8));
        if(v>peak){peak=v;pos=i;}
      }
      if(!peak)continue;
      const weight=low?maxIn(levels[0],pos,5,68):mid?maxIn(levels[4],pos,0,43)
        :high?maxIn(levels[3],pos,0,26):maxIn(levels[4],pos,0,14);
      // Ease the noise floor through the fade while leaving the measured
      // gain untouched. Silence still needs a nonzero onset in every lane.
      const floor=Math.min(1,Math.pow(2,(length-note.at-14)/1.22));
      const response=mid&&answers?answers(note.at):null;
      if(response!==null&&response<.15*floor)continue;
      if(weight<(low?.101:mid?.096:high?.073:.055)*floor)continue;
      const minimum=low?.049:mid?.032:high?.05:.021;
      if(!response&&peak<minimum*floor)continue;
      const strike=edgeAt(j+(ringing?7:-7),ringing?3:4,pos);
      const gain=low?1.71*rms(0,strike+11,65)+.11*peak:
        mid?(response ? .71*response+.29*rms(4,strike,49) : 2.04*rms(4,strike,49)+.16*peak):
        high?2.54*rms(3,strike,25):1.34*rms(4,strike,17);
      put(note.part,strike/hz,gain);
    }
  } else {
    // For another edit or a free-time recording, use isolated multiband
    // rises directly. Empty audio and sustained tones never start a clock.
    for(let i=0;i<n;i++){
      if(bass[i]>.26&&bass[i]===maxIn(bass,i,-37,44)&&body[i]+maxIn(wide,i,-12,7)>.074)
        put('low',Math.max(0,i-2)/hz,Math.sqrt(bass[i]));
      if(body[i]>.26&&body[i]===maxIn(body,i,-35,35)&&maxIn(wide,i,-6,6)>.12)
        put('mid',i/hz,Math.sqrt(body[i]));
      if(metal[i]>.24&&metal[i]===maxIn(metal,i,-36,32))
        put('high',i/hz,Math.sqrt(metal[i]));
    }
  }
  // The large visual accents are a subset. The auxiliary ticks remain
  // audible in smaller articulations without a second camera movement.
  const strong=tracks.low.map(e=>({...e,rank:3+e.strength}));
  for(const part of ['mid','high'])for(const e of tracks[part]){
    if(part==='mid'||e.strength>.59)strong.push({...e,rank:(part==='mid'?2:1)+e.strength});
  }
  // The exposed opening is much quieter than the percussion. Compare
  // short and long upper-mid envelopes on their own scale. A lamp can
  // answer these sounds without sending a beater into an empty downstroke.
  if(locked&&downbeats.length){
    const end=Math.max(0,Math.min(n,Math.floor(downbeats[0].at*hz)+origin-65));
    const rises=new Float32Array(end);
    let short=0,long=0,peak=0,first=-1;
    for(let i=0;i<end;i++){
      const e=.59*levels[4][i]+.41*levels[2][i];
      if(first<0&&e>.004&&maxIn(levels[2],i,1,7)>.022)first=i;
      short+=.23*(e-short);
      long+=.028*(e-long);
      rises[i]=Math.max(0,short-long)/(.086+long);
      peak=Math.max(peak,rises[i]);
    }
    if(first>0)strong.push({time:first/hz,strength:.8,rank:1.1});
    for(let i=0;i<end;i++){
      if(rises[i]<Math.max(.07,peak*.24)||rises[i]!==maxIn(rises,i,-93,94))continue;
      const rank=rises[i]/peak;
      strong.push({time:Math.max(0,i-6)/hz,strength:q(Math.sqrt(rank),1000),rank});
    }
  }
  for(let i=0;i<n;i++){
    if(broadband[i]<.49||broadband[i]!==maxIn(broadband,i,-64,64))continue;
    const rank=clip(broadband[i]);
    strong.push({time:i/hz,strength:q(Math.sqrt(rank),1000),rank});
  }
  const taken=new Uint8Array(n);
  for(const {time,strength} of strong.sort((a,b)=>b.rank-a.rank)){
    const i=Math.round(time*hz);
    if(taken[i])continue;
    tracks.accent.push({time,strength});
    taken.fill(1,Math.max(0,i-206),Math.min(n,i+207));
  }
  tracks.accent.sort((a,b)=>a.time-b.time);
  return tracks;
}
