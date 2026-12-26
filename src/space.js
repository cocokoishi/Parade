/* Projective scenes. All vertices are in model space until the final divide.
   A curved conduit and a tilted, rotating armillary use the same pinhole lens. */
'use strict';
const Space = (() => {
  const { PI, TAU, sin, cos, sqrt, pow, min, max, abs, floor, mix, clamp, fract, smooth,
    random, BLACK: K, PAPER: W, RED: R, line, circle, poly, box, oval, arc, at,
    ticks, cross, radial, aperture, flakes } = Ink;
  const { cached, rays, compass, field, lettering, orbit } = Stage;
  const lens = (d,x,y,z) => {
    const k=d/max(1,d-z);
    return [x*k,y*k,z,k];
  };
  function spin(yaw,pitch,roll) {
    const a=cos(yaw),b=sin(yaw),c=cos(pitch),d=sin(pitch),e=cos(roll),f=sin(roll);
    return (x,y,z) => {
      const u=x*a-z*b, v=z*a+x*b, w=y*c-v*d;
      return [u*e-w*f,u*f+w*e,y*d+v*c];
    };
  }
  function ribbon(g, a,b,c,d,paint) {
    poly(g,[a[0],a[1],b[0],b[1],c[0],c[1],d[0],d[1]],paint);
  }
  function cable(g,a,b,width,color) { line(g,a[0],a[1],b[0],b[1],width,color); }
  function ring(g, pts, width, color, close = true) {
    g.beginPath(); g.moveTo(pts[0][0],pts[0][1]);
    for(let i=1;i<pts.length;i++)g.lineTo(pts[i][0],pts[i][1]);
    if(close)g.closePath();
    g.strokeStyle=color;g.lineWidth=width;g.stroke();
  }
  function conduit(s) {
    const {g,w,h,cx,cy,t,u,kick,beat,still,v,p:[paper,ink,red,mist,mid,gold]}=s;
    const n = v===2 ? 8 : v===1 ? 6 : 12;
    const speed = still?.27:(v===1?2.5:5/3);
    const phase = t*speed, swerve = (still?0:1)*(v===2?202:133);
    const turn = (v===1 ? -.32 : .24) * t;
    const f=623 + 16*kick;
    const aperture=331;
    const slice=(i,radius=1)=>{
      const k=i-fract(phase);
      const z=84+max(0,k)*214;
      const bend=smooth(0,6.7,k)*swerve;
      const x=bend*cos(.82*t+k*.33), y=bend*sin(.69*t+k*.29);
      const roll=turn + (v===0 ? .032 : .124) * k + .133*cos(.45*k+.68*t);
      const pts=Ink.range(n,j=>{
        const a=roll+TAU*j/n;
        const r=radius*aperture*(v===1 && j%2 ? 1.14 : 1);
        return lens(f,x+r*cos(a),y+r*sin(a),f-z);
      });
      pts.push(pts[0]);
      return pts;
    };
    at(g,cx,cy,1,1);
    const end = slice(22);
    const x=(end[0][0]+end[n/2][0])*.5,y=(end[0][1]+end[n/2][1])*.5;
    circle(g,x,y,94,v===1?gold:red); circle(g,x,y,44,ink);
    circle(g,x,y,31,paper);circle(g,x,y,12,red);
    let back=end;
    for(let i=21;i>=0;i--){
      const part = i+floor(phase), a=slice(i), rim=slice(i,.934);
      const size=a[0][3];
      const theme=part%4, on=theme===0;
      for(let j=0;j<n;j++){
        const b=a[j], c=a[j+1], d=back[j+1], e=back[j];
        const side=j%2;
        ribbon(g,b,c,d,e,side ? mist : paper);
        if(v===2 || side) {
          const off=v===2?.24:.17;
          const a1=[mix(b[0],c[0],off),mix(b[1],c[1],off)];
          const a2=[mix(e[0],d[0],off),mix(e[1],d[1],off)];
          const a3=[mix(b[0],c[0],1-off),mix(b[1],c[1],1-off)];
          const a4=[mix(e[0],d[0],1-off),mix(e[1],d[1],1-off)];
          ribbon(g,a1,a3,a4,a2,v===2?mid:on?red:mid);
          if(i<10) {
            cable(g,a1,a2,2*size,ink);
            cable(g,a3,a4,2*size,ink);
          }
        }
        cable(g,b,e,(side?4:8)*size,side?gold:mid);
        const w=(v===2 ? 11 : 3)*size;
        if(i<11 && (j+part)%3===0) {
          cable(g,b,d,w*.67,v===2?ink:red);
          if(v!==1)cable(g,c,e,w*.57,v===2?ink:red);
        }
        ribbon(g,b,c,rim[j+1],rim[j],on?red:side?mid:mist);
        if(i<8) {
          const u=(b[0]+c[0])*.5, v=(b[1]+c[1])*.5;
          circle(g,u,v,9*size,paper);circle(g,u,v,5*size,ink);
        }
      }
      ring(g,a,2.4*size,ink);
      ring(g,rim,2.8*size,on?gold:mid);
      for (let j=0;j<n;j+=2) {
        const [x,y]=a[j];
        circle(g,x,y,11*size,red);
        circle(g,x,y,5*size,ink);
        if(i<9 && (j+part*2)%n===0 && !still) {
          const angle=Math.atan2(y,x)+PI*.5;
          at(g,x,y,size,size,angle);
          if(v===1) March.walker(g,0,0,123,beat*.5+j,j%5,1,ink,paper,red);
          else {
            City.horn(g,0,0,93,.88,-1,ink,paper,red);
            City.horn(g,0,0,93,-.88,1,ink,paper,red);
          }
          g.restore();
        }
      }
      back=a;
    }
    g.restore();field(s,gold,127,.66,2.11);
  }
  function globe(g,rotate,dist,r,colors,t,mode) {
    const [paper,ink,red,mist,mid,gold]=colors, n=44, m=22;
    const sphere = r * dist/sqrt(dist*dist-r*r);
    circle(g,0,0,sphere,paper);
    circle(g,0,0,sphere,ink,3);
    let last;
    for (let j=0;j<=m;j++) {
      const a=j/m*PI;
      const pts=[];
      for(let i=0;i<n;i++){
        const b=i*TAU/n;
        const p=rotate(r*cos(b)*sin(a),r*cos(a),r*sin(b)*sin(a));
        pts.push(lens(dist,...p));
        if(j===0||i===0) continue;
        const u=last[i-1],v=last[i],x=pts[i],y=pts[i-1];
        if((u[2]+v[2]+x[2]+y[2])*.25<r*r/dist)continue;
        const active = sin(4*b-6*a)+sin(3*a+b*7)+.7*cos(7*a-b*2)>.37;
        if ((active && !mode) || (mode && j%3===0)) ribbon(g,u,v,x,y,mode?red:mid);
        if (i%2===0 || mode) cable(g,u,y,1.4,ink);
        cable(g,u,v,1.33,j%3===0?gold:ink);
        if(i%4===0 && j%4===0)circle(g,x[0],x[1],5*x[3],gold);
      }
      pts.push(pts[0]);last=pts;
    }
    arc(g,0,0,sphere+6,-2.3+t*.21,.3+t*.21,5,gold);
    ticks(g,sphere+13,108,18,2,ink,6);
  }
  function armillary(s) {
    const {g,cx,cy,w,h,u,t,v,still,beat,kick,down,p:[paper,ink,red,mist,mid,gold]}=s;
    const scale=still ? .91 : v ? 1.25-.65*sin(PI*u) : .66+.54*smooth(.02,.98,u)+kick*.024;
    const a=still?0:.25*sin(t*.71);
    const dx=still?0:sin(t*.81)*141,dy=still?0:cos(t*1.14)*53;
    field(s,ink,264,.53,.7);
    at(g,cx+dx,cy+dy,scale,scale,a);
    const dist=1249;
    rays(g,74,264,4200,.034,t*.023,mid);
    for(let i=0;i<3;i++) circle(g,0,0,751+63*i,mist,1.6);
    for(let i=0;i<6;i++){
      const a = i*TAU/6+t*.2;
      cross(g,722*cos(a),722*sin(a),12,ink,2);
    }
    const view=spin(t*.6,.56*sin(t*.62)+.23,.28*t);
    const pieces=[];
    const path=(i,r,thickness,azimuth,incline,color)=>{
      const rot=spin(azimuth,incline,(i*.69+t*.22));
      const count=80;
      let a,b;
      for(let j=0;j<=count;j++){
        const phase=TAU*j/count+t*((i%2===0?.67:-.45)+i*.1);
        const pt=radius=>lens(dist,...rot(radius*cos(phase),0,radius*sin(phase)));
        const x=pt(r),y=pt(r+thickness);
        if(j)pieces.push({z:(x[2]+a[2])*.5, a,b,x,y,color,j,i});
        a=x;b=y;
      }
    };
    path(0,329,20,0,.51*sin(t*.96)+.65,red);
    path(1,431,8,.81,t*.37,gold);
    path(2,526,17,-.96,t*.48+.85,ink);
    path(3,654,4,1.63,.62*sin(t),mid);
    path(4,791,36,-.31,.55*cos(t*.65),red);
    pieces.sort((a,b)=>a.z-b.z);
    function drawHalf(front) {
      for(const {z,a,b,x,y,color,j,i} of pieces) {
        if((z>0)!==front)continue;
        ribbon(g,a,b,y,x,j%10 ? color : paper);
        cable(g,a,x,1.4*x[3],ink);cable(g,b,y,1.4*y[3],gold);
        if(j%5===0)cable(g,x,y,2.1*x[3],paper);
        if(j%20!==0)continue;
        const r=(i===4?17:10)*x[3];
        circle(g,x[0],x[1],r*1.5,paper);
        circle(g,x[0],x[1],r*1.38,color,3.3);
        circle(g,x[0],x[1],r,ink);
        circle(g,x[0]+r*.31,x[1]-r*.36,r*.46,red);
        if(i%2===0) {
          const tilt=Math.atan2(x[1]-a[1],x[0]-a[0]);
          at(g,x[0],x[1],x[3],x[3],tilt);
          for (const sign of [-1,1]) {
            box(g,sign*14,-6,sign*37,12,color);
            for(let k=0;k<5;k++)box(g,sign*(18+k*7),-6,sign*2,12,paper);
          }
          g.restore();
        }
      }
    }
    drawHalf(false);
    globe(g,view,dist,228+down*4,s.p,t,v);
    if(v) {
      at(g,0,0,1,1,-a);
      Tide.fish(g,0,0,519,t*.8,-.24,1,1);
      g.restore();
    }
    drawHalf(true);
    g.restore();
    field(s,gold,54,.67,3);
  }
  return { lens, spin, cable, ribbon, ring, conduit, globe, armillary };
})();
