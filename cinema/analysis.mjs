// Pure DSP shared by the one-file packer and a browser worker. No notes,
// samples or analysis results are stored in the source distribution.
export function measure(pcm, sampleRate) {
  const step = sampleRate / 200, count = Math.ceil(pcm.length / step);
  const bands = Array.from({ length: 5 }, () => new Float32Array(count));
  function filter(hz) {
    const k = Math.tan(Math.PI * hz / sampleRate);
    const n = 1 / (1 + Math.SQRT2 * k + k * k);
    const a = k * k * n, b = 2 * (k*k - 1) * n, c = (1 - Math.SQRT2*k + k*k) * n;
    let z1 = 0, z2 = 0;
    return x => {
      const v = x * a, y = v + z1;
      z1 = v * 2 + z2 - b*y; z2 = v - c*y;
      return y;
    };
  }
  const bass = filter(100), body = filter(315), presence = filter(1850), hiss = filter(5150);
  let pos = 0;
  for (let j = 0; j < count; j++) {
    const end = Math.min(pcm.length, Math.round((j+1)*step));
    let low=0, warm=0, mid=0, upper=0, high=0;
    for (; pos < end; pos++) {
      const x = pcm[pos];
      const a = bass(x), b = body(x), c = presence(x), d = hiss(x);
      low += a*a; warm += (b-a)*(b-a); mid += (c-b)*(c-b);
      upper += (d-c)*(d-c); high += (x-d)*(x-d);
    }
    bands[0][j] = Math.sqrt(low / step); bands[1][j] = Math.sqrt(warm / step);
    bands[2][j] = Math.sqrt(mid / step); bands[3][j] = Math.sqrt(upper / step);
    bands[4][j] = Math.sqrt(high / step);
  }
  const clamp = v => Math.max(0,Math.min(1,v));
  const norm = (lane, p) => Math.max(.0005, lane.slice().sort()[Math.floor(lane.length*p)]);
  // A short symmetric window removes rectifier ripple without adding group delay.
  const flux = new Float32Array(count), strike = new Float32Array(count), energy = new Float32Array(count);
  for (let b = 0; b < bands.length; b++) {
    const signal=bands[b], radius=[4,3,2,1,1][b];
    const smooth = new Float32Array(count);
    let sum = 0;
    for (let i=-radius; i<count; i++) {
      sum += (signal[i+radius] || 0) - (signal[i-radius-1] || 0);
      if(i>=0) smooth[i] = Math.max(0, sum/(2*radius+1));
    }
    const peak = norm(smooth,.993);
    let long=0;
    for(let i=0;i<count;i++) {
      const now = smooth[i]/peak;
      const rise = Math.max(0, now-long*1.12-.028);
      long += (now-long) * .079;
      flux[i] += rise * [1.15,.72,1.08,1.29,1.45][b];
      if (!b) strike[i] = rise;
      energy[i] += now * [.27,.24,.26,.14,.09][b];
      signal[i] = clamp(now);
    }
  }
  // Kick and attack have faster response and different release periods.
  const lanes=[...bands,strike,flux,energy];
  const bytes=new Uint8Array(count*8);
  for (let b=0;b<8;b++) {
    const input=lanes[b], peak=b>=5?norm(input,.991):1;
    const attack=[.53,.48,.67,.66,.77,1,1,.18][b];
    const release=[.089,.112,.114,.106,.119,.057,.083,.06][b];
    let y=0;
    for (let i=0;i<count;i++) {
      const n=clamp(input[i]/peak);
      y += (n-y)*(n>y?attack:release);
      bytes[8*i+b]=Math.round(255*y);
    }
  }
  return bytes;
}
