// Maskot dibangun sebagai permukaan halus (signed distance + surface nets), bukan tumpukan bola dan silinder
import * as THREE from 'three';
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
export const C={skin:0x1C93DA,fin:0x35A6E6,rib:0x14589F,white:0xF1F5FC,stripe:0x1B55B8,navy:0x2A4A8C,horn:0x97A3BA,muzzle:0xA7B9D6,pink:0xF493B4,mouth:0x14264A,yellow:0xF4C843,ink:0x0B2A52,hair:0x1668B8};
const grad=(()=>{const t=new THREE.DataTexture(new Uint8Array([150,150,215,255,255]),5,1,THREE.RedFormat);t.needsUpdate=true;return t})();
const mats={};const M=c=>mats[c]||(mats[c]=new THREE.MeshToonMaterial({color:c,gradientMap:grad,side:THREE.DoubleSide}));
const inks={};function ink(w){if(inks[w])return inks[w];const m=new THREE.MeshBasicMaterial({color:C.ink,side:THREE.BackSide});
 m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>\ntransformed+=normalize(normal)*${w.toFixed(4)};`)};m.customProgramCacheKey=()=>'ink'+w;return inks[w]=m}
function mesh(p,geo,c,w=.02){const m=new THREE.Mesh(geo,M(c));p.add(m);if(w)m.add(new THREE.Mesh(geo,ink(w)));return m}

/* primitif jarak: kapsul meruncing dan elipsoid */
const cap=(a,b,r1,r2=r1)=>{const d=b.clone().sub(a),L=d.lengthSq()||1e-9,R=Math.max(r1,r2);
 return{min:a.clone().min(b).subScalar(R),max:a.clone().max(b).addScalar(R),f:(x,y,z)=>{let t=((x-a.x)*d.x+(y-a.y)*d.y+(z-a.z)*d.z)/L;t=t<0?0:t>1?1:t;
  return Math.hypot(x-a.x-d.x*t,y-a.y-d.y*t,z-a.z-d.z*t)-(r1+(r2-r1)*t)}}};
const ell=(c,rx,ry=rx,rz=rx)=>{const R=Math.max(rx,ry,rz);return{min:c.clone().subScalar(R),max:c.clone().addScalar(R),f:(x,y,z)=>{const X=x-c.x,Y=y-c.y,Z=z-c.z,k0=Math.hypot(X/rx,Y/ry,Z/rz),k1=Math.hypot(X/(rx*rx),Y/(ry*ry),Z/(rz*rz));return k1?k0*(k0-1)/k1:-Math.min(rx,ry,rz)}}};

function part(parent,color,prims,{k=.06,res=.03,w=.02,cut=null}={}){
 const f=(x,y,z)=>{let d=1e9;for(const p of prims){const e=p.f(x,y,z),h=Math.max(k-Math.abs(d-e),0)/(k||1);d=Math.min(d,e)-h*h*k*.25}return cut?Math.max(d,cut(x,y,z)):d};
 const lo=V(1e9,1e9,1e9),hi=V(-1e9,-1e9,-1e9);prims.forEach(p=>{lo.min(p.min);hi.max(p.max)});lo.subScalar(res*3);hi.addScalar(res*3);
 const nx=Math.ceil((hi.x-lo.x)/res)+1,ny=Math.ceil((hi.y-lo.y)/res)+1,nz=Math.ceil((hi.z-lo.z)/res)+1,val=new Float32Array(nx*ny*nz),id=(i,j,l)=>i+nx*(j+ny*l);
 for(let l=0;l<nz;l++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)val[id(i,j,l)]=f(lo.x+i*res,lo.y+j*res,lo.z+l*res);
 const grd=(x,y,z)=>{const e=.006;return V(f(x+e,y,z)-f(x-e,y,z),f(x,y+e,z)-f(x,y-e,z),f(x,y,z+e)-f(x,y,z-e)).normalize()};
 const vid=new Int32Array(nx*ny*nz).fill(-1),pos=[],nor=[],idx=[];
 for(let l=0;l<nz-1;l++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){let sx=0,sy=0,sz=0,n=0;
  const c=[];for(let q=0;q<8;q++)c.push(val[id(i+(q&1),j+(q>>1&1),l+(q>>2))]);
  for(let a=0;a<8;a++)for(const bit of[1,2,4]){if(a&bit)continue;const b=a|bit;if((c[a]<0)===(c[b]<0))continue;const t=c[a]/(c[a]-c[b]);
   sx+=(a&1)+((b&1)-(a&1))*t;sy+=(a>>1&1)+((b>>1&1)-(a>>1&1))*t;sz+=(a>>2)+((b>>2)-(a>>2))*t;n++}
  if(!n)continue;const x=lo.x+(i+sx/n)*res,y=lo.y+(j+sy/n)*res,z=lo.z+(l+sz/n)*res;vid[id(i,j,l)]=pos.length/3;pos.push(x,y,z);const g=grd(x,y,z);nor.push(g.x,g.y,g.z)}
 const step=[[1,0,0],[0,1,0],[0,0,1]];
 for(let l=1;l<nz-1;l++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++)for(let ax=0;ax<3;ax++){const s=step[ax],a=val[id(i,j,l)],b=val[id(i+s[0],j+s[1],l+s[2])];if((a<0)===(b<0))continue;
  const u=step[(ax+1)%3],v=step[(ax+2)%3],at=(p,q)=>vid[id(i-u[0]*p-v[0]*q,j-u[1]*p-v[1]*q,l-u[2]*p-v[2]*q)];
  const q=[at(1,1),at(0,1),at(0,0),at(1,0)];if(q.includes(-1))continue;if(!(a<0))q.reverse();idx.push(q[0],q[1],q[2],q[0],q[2],q[3])}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));geo.setIndex(idx);
 const m=mesh(parent,geo,color,w);
 // tempelkan titik ke permukaan bagian ini
 const snap=(p,off=0)=>{const q=p.clone();for(let n=0;n<14;n++){const d=f(q.x,q.y,q.z)-off;if(Math.abs(d)<.002)break;q.addScaledVector(grd(q.x,q.y,q.z),-d*.9)}return q};
 return{m,f,snap,normal:p=>grd(p.x,p.y,p.z)}}

/* garis yang menempel di permukaan: strip seragam, kelopak mata, motif sisik */
function deco(parent,surf,pts,r,color,off=.004,closed=false){const c=new THREE.CatmullRomCurve3(pts,closed),n=Math.max(12,pts.length*10);
 const s=[];for(let i=0;i<(closed?n:n+1);i++)s.push(surf.snap(c.getPoint(i/n),off));
 const cc=new THREE.CatmullRomCurve3(s,closed);mesh(parent,new THREE.TubeGeometry(cc,n,r,8,closed),color,0);
 if(!closed)for(const p of[s[0],s[s.length-1]])mesh(parent,new THREE.SphereGeometry(r,8,6),color,0).position.copy(p)}
function ring(parent,surf,center,axis,rad,r,color){const a=axis.clone().normalize(),u=V(1,0,0).cross(a);if(u.lengthSq()<.01)u.set(0,0,1).cross(a);u.normalize();const v=a.clone().cross(u);
 const pts=[];for(let i=0;i<20;i++){const t=i/20*Math.PI*2;pts.push(center.clone().addScaledVector(u,Math.cos(t)*rad).addScaledVector(v,Math.sin(t)*rad))}deco(parent,surf,pts,r,color,.004,true)}
/* bentuk meruncing melengkung: tanduk, jambul, ekor */
function sweep(parent,pts,rf,color,w=.02){const c=new THREE.CatmullRomCurve3(pts),N=36,S=16,fr=c.computeFrenetFrames(N,false),pos=[],idx=[];
 for(let i=0;i<=N;i++){const p=c.getPointAt(i/N),r=rf(i/N);for(let j=0;j<=S;j++){const t=j/S*Math.PI*2;const d=fr.normals[i].clone().multiplyScalar(Math.cos(t)).addScaledVector(fr.binormals[i],Math.sin(t));pos.push(p.x+d.x*r,p.y+d.y*r,p.z+d.z*r)}}
 for(let i=0;i<N;i++)for(let j=0;j<S;j++){const a=i*(S+1)+j,b=a+S+1;idx.push(a,a+1,b,a+1,b+1,b)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return mesh(parent,g,color,w)}
/* sirip bergelombang dengan tulang sirip */
function fin(parent,pos,x,y,size,lobes=3){const X=x.clone().normalize(),Z=X.clone().cross(y).normalize(),Y=Z.clone().cross(X);
 const g=new THREE.Group();g.position.copy(pos);g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X,Y,Z));g.scale.setScalar(size);parent.add(g);
 const tips=[],a0=-.85,a1=.95;for(let i=0;i<=lobes;i++){const a=a1+(a0-a1)*i/lobes,R=1-.16*Math.abs(i-lobes*.4)/lobes;tips.push([Math.cos(a)*R,Math.sin(a)*R])}
 const s=new THREE.Shape();s.moveTo(-.04,.1);s.quadraticCurveTo(.15,.75,...tips[0]);
 for(let i=1;i<=lobes;i++){const p=tips[i-1],q=tips[i];s.quadraticCurveTo((p[0]+q[0])*.6,(p[1]+q[1])*.6,q[0],q[1])}
 s.quadraticCurveTo(.2,-.45,-.04,-.1);s.closePath();
 const geo=new THREE.ExtrudeGeometry(s,{depth:.05,curveSegments:16,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:3});geo.translate(0,0,-.025);
 mesh(g,geo,C.fin,0);const edge=s.getPoints(18).map(p=>V(p.x,p.y,0));
 mesh(g,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(edge,true,'catmullrom',0),160,.038,6,true),C.ink,0);
 for(let i=0;i<lobes;i++){const tx=(tips[i][0]+tips[i+1][0])/2,ty=(tips[i][1]+tips[i+1][1])/2;for(const z of[.058,-.058])
  mesh(g,new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(V(.12,ty*.12,z),V(tx*.5,ty*.62,z),V(tx*.95,ty*.95,z)),20,.022,6),C.rib,0)}
 return g}
/* mata kartun menghadap arah tertentu di permukaan kepala */
function eye(parent,head,at,r,{look=V(0,0,0),lash=false,lid=0}={}){const p=head.snap(at,0),n=head.normal(p).add(V(0,0,.55)).normalize();
 const g=new THREE.Group();g.position.copy(p).addScaledVector(n,-r*.12);g.quaternion.setFromUnitVectors(V(0,0,1),n);parent.add(g);
 const disc=(rad,c,x,y,z,sx=1,sy=1,sz=.42,w=0)=>{const m=mesh(g,new THREE.SphereGeometry(rad,32,20),c,w);m.position.set(x,y,z);m.scale.set(sx,sy,sz);return m};
 disc(r,C.white,0,0,0,1,1.12,.5,.03);const lx=look.x*r,ly=look.y*r;
 disc(r*.6,C.ink,lx,ly,r*.34,1,1.12,.45);disc(r*.34,0x06152E,lx,ly,r*.54,1,1.12,.35);
 disc(r*.19,0xffffff,lx+r*.2,ly+r*.24,r*.66,1,1,.4);disc(r*.09,0xffffff,lx-r*.18,ly-r*.22,r*.66,1,1,.4);
 const arc=[];for(let i=0;i<=8;i++){const t=Math.PI*(.95-i/8*.9);arc.push(V(Math.cos(t)*r*1.04,Math.sin(t)*r*1.16-lid*r,r*.38))}
 mesh(g,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(arc),24,r*.1,8),C.ink,0);
 if(lash){const s=Math.sign(p.x)||1;for(let i=0;i<3;i++){const t=Math.PI/2-s*(.55+i*.3),a=V(Math.cos(t)*r,Math.sin(t)*r*1.12,r*.38);
   sweep(g,[a,a.clone().multiplyScalar(1.22).add(V(0,r*.05,0)),a.clone().multiplyScalar(1.38).add(V(s*r*.1,r*.18,0))],u=>r*.075*(1-u*.8),C.ink,0)}}}
/* dekal elips pada permukaan: pipi, mulut, lidah */
function patch(parent,surf,at,rx,ry,color,off=.006,tilt=0){const c=surf.snap(at,0),n=surf.normal(c),u=V(0,1,0).cross(n).normalize(),v=n.clone().cross(u);
 u.applyAxisAngle(n,tilt);v.applyAxisAngle(n,tilt);const R=8,S=40,pos=[],idx=[];
 for(let i=0;i<=R;i++)for(let j=0;j<=S;j++){const t=j/S*Math.PI*2,k=i/R;const p=surf.snap(c.clone().addScaledVector(u,Math.cos(t)*rx*k).addScaledVector(v,Math.sin(t)*ry*k),off);pos.push(p.x,p.y,p.z)}
 for(let i=0;i<R;i++)for(let j=0;j<S;j++){const a=i*(S+1)+j,b=a+S+1;idx.push(a,b,a+1,a+1,b,b+1)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();mesh(parent,g,color,0)}
const rimOf=(parent,surf,at,rx,ry,r,off)=>{const c=surf.snap(at,0),n=surf.normal(c),u=V(0,1,0).cross(n).normalize(),v=n.clone().cross(u),pts=[];
 for(let i=0;i<18;i++){const t=i/18*Math.PI*2;pts.push(c.clone().addScaledVector(u,Math.cos(t)*rx).addScaledVector(v,Math.sin(t)*ry))}deco(parent,surf,pts,r,C.ink,off,true)};

function shoe(parent,ankle,pitch,yaw=0){const g=new THREE.Group();g.position.copy(ankle);g.rotation.set(pitch,yaw,0,'YXZ');parent.add(g);
 const up=part(g,C.white,[ell(V(0,-.07,0),.17,.17,.19),ell(V(0,-.14,.19),.175,.125,.23),ell(V(0,-.15,.33),.155,.1,.14)],{k:.09,res:.022,w:.022,cut:(x,y)=>-(y+.215)});
 part(g,0xC9D6EE,[cap(V(0,-.232,-.08),V(0,-.232,.32),.18,.165)],{res:.022,w:.02,cut:(x,y)=>Math.abs(y+.228)-.037});
 for(let i=0;i<3;i++){const z=.1+i*.085;deco(g,up,[V(-.09,0,z),V(0,.04,z+.02),V(.09,0,z)],.016,0x9FB4DA,.012)}
 for(const s of[-1,1])deco(g,up,[V(s*.2,-.17,-.02),V(s*.2,-.15,.13),V(s*.2,-.07,.24)],.026,C.stripe,.006)}
function leg(parent,hip,knee,ankle,r,pitch,{shorts=.62,scales=false,side=1,yaw=0}={}){
 const mid=hip.clone().lerp(knee,shorts),shin=knee.clone().lerp(ankle,.55),kn=knee.clone().lerp(ankle,.02);
 const skin=part(parent,C.skin,[cap(hip,knee,r*1.25,r*.95),cap(knee,ankle,r,r*.68),ell(knee.clone().lerp(ankle,.3),r*.98)],{k:.07});
 const sh=part(parent,C.white,[cap(hip,mid,r*1.5,r*1.36)],{});ring(parent,sh,hip.clone().lerp(knee,shorts*.93),knee.clone().sub(hip),r*1.5,.018,0xBFD0EE);
 deco(parent,sh,[0,.35,.7,1].map(t=>hip.clone().lerp(mid,t).add(V(side*r*2.2,0,0))),.04,C.stripe);
 const dir=ankle.clone().sub(hip),fwd=knee.clone().sub(hip.clone().addScaledVector(dir,.5)).normalize();
 part(parent,C.navy,[ell(kn.clone().addScaledVector(fwd,r*.18),r*1.22,r*1.34,r*1.22)],{res:.025});
 const sock=part(parent,C.white,[cap(shin,ankle,r*.86,r*.76)],{});for(const t of[.12,.26])ring(parent,sock,shin.clone().lerp(ankle,t),ankle.clone().sub(shin),r,.017,C.stripe);
 if(scales){const c=hip.clone().lerp(knee,shorts+.16),ax=knee.clone().sub(hip).normalize(),out=V(side,0,.35).normalize(),t=ax.clone().cross(out).normalize();
  for(const [du,dv] of[[0,-.07],[0,.03],[.09,-.02]]){const o=c.clone().addScaledVector(out,r*1.6).addScaledVector(ax,du).addScaledVector(t,dv);
   deco(parent,skin,[o.clone().addScaledVector(t,-.04),o.clone().addScaledVector(ax,.05),o.clone().addScaledVector(t,.04)],.012,C.yellow,.006)}}
 shoe(parent,ankle,pitch,yaw)}
/* lengan: lengan baju, kulit, dan tangan berjari, berputar di bahu */
function arm(parent,shoulder,elbow,wrist,r,{hand,scales=false,side=1}={}){
 const g=new THREE.Group();g.position.copy(shoulder);parent.add(g);const e=elbow.clone().sub(shoulder),w=wrist.clone().sub(shoulder),o=V(0,0,0),mid=e.clone().multiplyScalar(.56);
 const skin=part(g,C.skin,[cap(o,e,r*1.08,r*.9),cap(e,w,r*.95,r*.62),ell(e.clone().lerp(w,.28),r*.98)],{k:.05,res:.024});
 const sl=part(g,C.white,[cap(o,mid,r*1.6,r*1.34)],{res:.026});
 for(const t of[.66,.86])ring(g,sl,mid.clone().multiplyScalar(t),e,r*1.7,.022,C.stripe);
 if(scales){const c=e.clone().lerp(w,.5),ax=w.clone().sub(e).normalize(),out=V(-side*.4,.2,1).normalize(),t=ax.clone().cross(out).normalize();
  for(const [du,dv] of[[0,-.05],[0,.04],[.08,-.005]]){const q=c.clone().addScaledVector(out,r).addScaledVector(ax,du).addScaledVector(t,dv);
   deco(g,skin,[q.clone().addScaledVector(t,-.035),q.clone().addScaledVector(ax,.045),q.clone().addScaledVector(t,.035)],.011,C.yellow,.005)}}
 const dir=w.clone().sub(e).normalize();hand(g,w,dir,r);
 const tip=new THREE.Object3D();tip.position.copy(w).addScaledVector(dir,r*1.5);g.add(tip);return{g,tip}}
const openHand=(flex,thumb)=>(g,w,dir,r)=>{const up=Math.abs(dir.y)>.9?V(0,0,1):V(0,1,0),a=dir.clone().cross(up).normalize(),n=a.clone().cross(dir).normalize(),
  palm=w.clone().addScaledVector(dir,r*.75),pr=[cap(w,palm,r*.62,r*.85)];
 [-1.5,-.5,.5,1.5].forEach((i,k)=>{const b=palm.clone().addScaledVector(a,i*r*.38),len=r*(1.25-Math.abs(i)*.14),m=b.clone().addScaledVector(dir,len*.6).addScaledVector(a,i*r*.14),t=m.clone().addScaledVector(dir,len*.55).addScaledVector(n,flex*r).addScaledVector(a,i*r*.1);
  pr.push(cap(b,m,r*.25,r*.22),cap(m,t,r*.22,r*.17))});
 const tb=w.clone().addScaledVector(dir,r*.4).addScaledVector(a,thumb*r*.6),tt=tb.clone().addScaledVector(dir,r*.7).addScaledVector(a,thumb*r*.75);pr.push(cap(tb,tt,r*.32,r*.22));
 part(g,C.skin,pr,{k:.035,res:.017,w:.017})};
const fist=(side)=>(g,w,dir,r)=>{const c=w.clone().addScaledVector(dir,r*.75),h=part(g,C.skin,[cap(w,c,r*.72,r*.95),ell(c,r*1.02,r*1.02,r*1.1),cap(c.clone().add(V(side*r*.1,r*.75,-r*.2)),c.clone().add(V(-side*r*.45,r*.7,r*.7)),r*.36,r*.3)],{k:.05,res:.019});
 for(let i=-1;i<=1;i++){const o=c.clone().add(V(side*r*1.1,i*r*.38,0));deco(g,h,[o.clone().add(V(0,0,-r*.5)),o.clone().add(V(0,0,r*.3)),o.clone().add(V(-side*r*.5,-r*.05,r*1.1))],.011,C.ink,.003)}};

/* badan berkaus dan bercelana, w = lebar bahu, waist = lebar pinggang */
function body(g,sw,waist,belly){
 const sh=part(g,C.white,[ell(V(0,.74,0),.47*sw,.34,.31*sw),cap(V(0,.7,0),V(0,.22,0),.34*sw,.3*waist),ell(V(0,.2,0),.34*waist,.2,.27*waist),cap(V(-.3*sw,.84,0),V(.3*sw,.84,0),.17*sw)],{k:.16,res:.028,cut:(x,y)=>-(y-.06)});
 const pants=part(g,C.white,[ell(V(0,-.14,0),.4*belly,.25,.31*belly),cap(V(0,.02,0),V(0,-.1,0),.31*waist,.34*belly),ell(V(-.17*belly,-.24,0),.21*belly),ell(V(.17*belly,-.24,0),.21*belly)],{k:.12,res:.028});
 ring(g,sh,V(0,.1,0),V(0,1,0),.4*sw,.02,0xBFD0EE);ring(g,pants,V(0,0,0),V(0,1,0),.45*sw,.024,0xBFD0EE);
 for(const s of[-1,1]){deco(g,sh,[V(s*.55*sw,.66,.02),V(s*.44*sw,.5,.14),V(s*.5*sw,.38,.14),V(s*.4*sw,.16,.18)],.048,C.stripe);
  deco(g,pants,[V(s*.55*belly,.02,.1),V(s*.56*belly,-.14,.12),V(s*.52*belly,-.3,.14)],.048,C.stripe);
  // kerah
  const c=new THREE.Shape();c.moveTo(0,0);c.lineTo(s*.2,.035);c.quadraticCurveTo(s*.2,-.1,s*.11,-.17);c.closePath();
  const cg=new THREE.ExtrudeGeometry(c,{depth:.025,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:2});
  const m=mesh(g,cg,C.white,0);m.position.copy(sh.snap(V(s*.02,1.02,.3*sw),.03));m.rotation.x=-.38;m.add(new THREE.LineSegments(new THREE.EdgesGeometry(cg,40),new THREE.LineBasicMaterial({color:C.ink})))}
 deco(g,sh,[V(0,.98,.5),V(0,.87,.5),V(0,.76,.5)],.012,C.ink,.006);
 return sh}

export function fish(){
 const g=new THREE.Group();body(g,.86,.74,.9);
 part(g,C.skin,[cap(V(0,.9,0),V(0,1.22,.04),.15,.14)],{});
 part(g,C.skin,[cap(V(0,.14,0),V(0,-.04,0),.24,.25)],{});
 const h=new THREE.Group();h.position.set(0,1.56,.06);h.rotation.x=-.16;g.add(h);
 const hd=part(h,C.skin,[ell(V(0,.02,0),.56,.55,.55),ell(V(0,-.12,.24),.4,.34,.4),ell(V(0,-.2,.47),.22,.17,.2)],{k:.2,res:.022,w:.024});
 for(const s of[-1,1]){eye(h,hd,V(s*.29,.11,.56),.168,{look:V(-s*.14,.08,0),lash:true});
  patch(h,hd,V(s*.45,-.13,.4),.11,.072,C.pink,.006,s*.2);
  deco(h,hd,[V(s*.14,.36,.5),V(s*.26,.385,.49),V(s*.4,.31,.42)],.017,C.ink,.006);
  fin(h,V(s*.47,-.03,-.06),V(s*.62,.04,-.78),V(0,1,0),.66,3)}
 const mc=V(0,-.3,.66);patch(h,hd,mc,.105,.135,C.mouth,.008);patch(h,hd,V(0,-.37,.66),.07,.05,C.pink,.014);rimOf(h,hd,mc,.115,.145,.026,.014);
 [[V(0,.48,.16),V(0,.95,-.3),.46],[V(0,.5,-.12),V(0,.62,-.8),.55],[V(0,.34,-.4),V(0,.14,-1),.52]].forEach(([p,d,s])=>fin(h,p,d,V(0,d.z<-.9?1:.3,d.z<-.9?0:1),s,2).scale.z*=2.6);
 fin(g,V(0,.02,-.26),V(0,.1,-1),V(0,1,0),.82,3);
 const hit=arm(g,V(.38,.85,0),V(.74,1.3,.12),V(.9,1.82,.38),.125,{hand:openHand(.12,-1),scales:true,side:1});
 arm(g,V(-.38,.85,0),V(-.86,.5,-.08),V(-.66,.83,.36),.125,{hand:openHand(.28,1),scales:true,side:-1});
 leg(g,V(-.19,-.26,0),V(-.3,-.82,.42),V(-.42,-1.16,-.32),.15,.95,{shorts:.6,scales:true,side:-1});
 leg(g,V(.19,-.26,0),V(.27,-.98,.24),V(.3,-1.5,-.36),.15,.6,{shorts:.6,scales:true,side:1});
 return{g,hit,head:h}
}
export function bull(){
 const g=new THREE.Group();body(g,1.3,1.02,1.1);
 part(g,C.skin,[cap(V(0,.9,0),V(0,1.2,.1),.28,.26)],{});
 const h=new THREE.Group();h.position.set(0,1.5,.17);h.rotation.x=.07;g.add(h);
 const hd=part(h,C.skin,[ell(V(0,.08,0),.55,.53,.5),ell(V(0,-.14,.18),.46,.34,.4),ell(V(-.25,-.12,.14),.27),ell(V(.25,-.12,.14),.27)],{k:.18,res:.022,w:.024});
 const mz=part(h,C.muzzle,[ell(V(0,-.17,.55),.36,.195,.23),ell(V(-.18,-.16,.6),.18),ell(V(.18,-.16,.6),.18)],{k:.12,res:.02,w:.022});
 const jaw=part(h,C.skin,[ell(V(0,-.46,.32),.29,.14,.26)],{res:.022});
 patch(h,mz,V(-.17,-.11,.85),.045,.062,C.mouth,.006,-.5);patch(h,mz,V(.17,-.11,.85),.045,.062,C.mouth,.006,.5);
 part(h,C.mouth,[ell(V(0,-.385,.56),.2,.105,.11)],{res:.018,w:.018});part(h,C.pink,[ell(V(.02,-.435,.63),.12,.05,.09)],{res:.015,w:.012});
 for(const s of[-1,1]){eye(h,hd,V(s*.25,.15,.55),.128,{look:V(-s*.15,-.05,0),lid:.12});
  sweep(h,[V(s*.07,.24,.55),V(s*.24,.33,.55),V(s*.43,.39,.4)],u=>.052*(1-u*.45),C.ink,0);
  patch(h,hd,V(s*.45,-.03,.34),.095,.062,C.pink,.006);
  const ear=new THREE.Group();ear.position.set(s*.48,.14,-.08);ear.rotation.z=s*.16;h.add(ear);
  sweep(ear,[V(0,0,0),V(s*.24,.04,0),V(s*.46,.13,.02)],u=>.035+.13*Math.sin(Math.PI*(.18+u*.82))*(1-u*.35),C.skin);
  sweep(ear,[V(s*.11,.035,.13),V(s*.24,.065,.14),V(s*.36,.11,.09)],u=>.05*Math.sin(Math.PI*u)+.008,C.rib,0);
  sweep(h,[V(s*.28,.45,0),V(s*.58,.56,0),V(s*.75,.82,.02),V(s*.69,1.09,.07),V(s*.5,1.22,.12)],u=>.165*Math.pow(1-u,.65)+.008,C.horn,.024)}
 [[-.19,.54,.22,-.16],[-.05,.58,.29,-.1],[.1,.57,.29,.03],[.21,.53,.21,.13]].forEach(([x,y,z,d],i)=>sweep(h,[V(x,y-.08,z-.1),V(x+d*.4,y+.13,z),V(x+d,y+.2-(i%2)*.03,z+.16)],u=>.085*(1-u)+.004,C.hair,.018));
 const hit=arm(g,V(-.56,.8,.02),V(-.45,.25,.43),V(-.13,.0,.86),.17,{hand:fist(-1),side:-1});
 arm(g,V(.56,.8,.02),V(.45,.25,.43),V(.13,.0,.86),.17,{hand:fist(1),side:1});
 leg(g,V(-.27,-.25,0),V(-.66,-.76,.4),V(-.8,-1.48,.1),.19,0,{shorts:.72,side:-1,yaw:-.35});
 leg(g,V(.27,-.25,0),V(.66,-.76,.4),V(.8,-1.48,.1),.19,0,{shorts:.72,side:1,yaw:.35});
 const tail=[V(0,-.18,-.3),V(.45,-.5,-.62),V(.92,-.45,-.55),V(1.12,-.08,-.38)];
 sweep(g,tail,u=>.075-.025*u,C.skin);sweep(g,[V(1.1,-.12,-.39),V(1.22,.08,-.34),V(1.13,.24,-.3),V(1.0,.34,-.3)],u=>.13*Math.sin(Math.PI*(.12+u*.88))+.008,C.horn);
 return{g,hit,head:h}
}
