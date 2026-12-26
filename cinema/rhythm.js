import {phrasing,positions,detect} from './performance.mjs';

const form=phrasing();
const rehearsal=detect(null,0,form,positions(form));
const decay={low:.117,mid:.082,high:.086,extra:.052,accent:.108};

// All queries are stateless. A cut, seek, pause or dropped frame needs no
// history of the poses that preceded it. The next strike drives the windup.
export function cursor(list,seconds,release=.1){
  let lo=0,hi=list.length;
  while(lo<hi){
    const m=(lo+hi)>>>1;
    if(list[m].time<=seconds)lo=m+1;else hi=m;
  }
  const last=list[lo-1],next=list[lo];
  const time=last?.time??-Infinity,nextTime=next?.time??Infinity;
  const age=seconds-time,due=nextTime-seconds,strength=last?.strength??0;
  return {time,nextTime,age,due,index:lo-1,strength,nextStrength:next?.strength??0,
    hit:strength*Math.exp(-age/release)};
}

// Keep travel and gait continuous between measured downbeats. In the quiet
// passage only the travelling phase advances. No strike occurs by inference.
function musicalTime(t,low,mid){
  const a=low.time>mid.time?low.time:mid.time;
  const b=low.nextTime<mid.nextTime?low.nextTime:mid.nextTime;
  const phase=time=>(time-form.first)/form.beat;
  const align=time=>Math.round(phase(time)*2)*.5;
  if(b-a<1.35&&align(b)>align(a)){
    return align(a)+(align(b)-align(a))*(t-a)/(b-a);
  }
  const c=t-a<b-t?a:b;
  if(!Number.isFinite(c))return phase(t);
  return phase(t)+(align(c)-phase(c))*Math.max(0,1-Math.abs(t-c)/.6);
}

export function readStrikes(t,tracks){
  const sheet=tracks||rehearsal;
  const result={measured:!!tracks};
  for(const part in decay)result[part]=cursor(sheet[part],t,decay[part]);
  result.beat=musicalTime(t,result.low,result.mid);
  return result;
}
