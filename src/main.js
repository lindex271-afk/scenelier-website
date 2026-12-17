import * as THREE from 'three';
import {EffectComposer} from 'three/examples/jsm/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/examples/jsm/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/examples/jsm/postprocessing/OutputPass.js';

/* ---------- content ---------- */
const src=p=>String(p||'').replace(/^\/+/,'');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const get=(o,k)=>k.split('.').reduce((a,b)=>a?.[b],o);
const D=await fetch('content/site.json',{cache:'no-cache'}).then(r=>r.json());
document.querySelectorAll('[data-k]').forEach(e=>{const v=get(D,e.dataset.k);if(v!=null)e.textContent=v});
document.querySelectorAll('img[data-src]').forEach(e=>{e.src=src(get(D,e.dataset.src))});
if(D.meta?.title)document.title=D.meta.title;
document.getElementById('manifesto').innerHTML=(D.act1.manifesto||[]).map(p=>`<p>${esc(p)}</p>`).join('');
document.getElementById('emails').innerHTML=(D.finale.emails||[]).map(e=>`<a href="mailto:${esc(e)}">${esc(e)}</a>`).join('<br>');
document.getElementById('merci').style.backgroundImage=`url("${src(D.finale.background)}")`;
const CASES=D.act3.cases||[];
let SCN_play=()=>{};
{

 const works=CASES.flatMap(c=>(c.images||[]).map(im=>[src(im),c.name]));
 const s=document.getElementById('strip');
 s.innerHTML=works.map(([f,n],i)=>`<figure><img src="${esc(f)}" alt="${esc(n)}" loading="lazy"><figcaption><span>${esc(n)}</span><span>${String(i+1).padStart(2,'0')}A</span></figcaption></figure>`).join('');
 const step=d=>s.scrollBy({left:d*(s.querySelector('figure')?.offsetWidth||300),behavior:'smooth'});
 document.getElementById('prev').onclick=()=>step(-1);
 document.getElementById('next').onclick=()=>step(1);
 s.addEventListener('keydown',e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
 const tc=document.getElementById('tc'),r0=performance.now();
 setInterval(()=>{const f=Math.floor((performance.now()-r0)/1000*24),p=n=>String(n).padStart(2,'0');tc.textContent=`REEL 1 · ${p(Math.floor(f/86400))}:${p(Math.floor(f/1440)%60)}:${p(Math.floor(f/24)%60)}:${p(f%24)}`},42);

// esc defined above
 const _esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const services=(D.act2.services||[]).map(s=>[s.name,s.items||[]]);
 const menu=document.getElementById('menu');
 menu.innerHTML=services.map(([n,items],i)=>`<div class="dish"><h3><span class="no">0${i+1}</span><span class="t" data-t="${esc(n.toUpperCase())}">${esc(n.toUpperCase())}</span><span class="dots"></span></h3><ul>${items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`).join('');
 const A='ABCDEFGHIJKLMNOPQRSTUVWXYZ&';
 menu.querySelectorAll('.dish').forEach(d=>d.addEventListener('mouseenter',()=>{const el=d.querySelector('.t'),T=el.dataset.t;let f=0;clearInterval(el._i);el._i=setInterval(()=>{f++;el.textContent=[...T].map((c,i)=>c===' '||i<f*1.4?c:A[Math.random()*A.length|0]).join('');if(f*1.4>T.length){clearInterval(el._i);el.textContent=T}},30)}));
 const formats=(D.act2.formats||[]).map(f=>f.toUpperCase()).join(' / ')+' / ';
 document.getElementById('tick').textContent=formats+formats;

 const team=(D.act4.team||[]).map(t=>[t.name,(t.role||"").toUpperCase(),src(t.photo),t.tags,t.bio]);
 const desk=document.getElementById('desk');
 desk.innerHTML=team.map(([n,r,f,tags,bio],i)=>`<article class="win"><div class="bar"><i></i><span>${esc(n.toUpperCase().replace(/\s+/g,'_'))}.DAT</span></div><div class="ph" tabindex="0"><canvas width="160" height="120" data-src="${esc(f)}"></canvas><img src="${esc(f)}" alt="${esc(n)}"></div><div class="body"><h3>${esc(n)}</h3><div class="role">${esc(r)}</div><div class="bio" data-bio="${esc(bio)}"></div><div class="tags">${esc(tags)}</div></div></article>`).join('');
 desk.querySelectorAll('canvas').forEach(c=>{const im=new Image();im.onload=()=>{const g=c.getContext('2d'),w=c.width,h=c.height,s=Math.max(w/im.width,h/im.height);g.drawImage(im,(w-im.width*s)/2,(h-im.height*s)/2,im.width*s,im.height*s);
  const d=g.getImageData(0,0,w,h),p=d.data,L=new Float32Array(w*h);for(let i=0;i<w*h;i++)L[i]=(p[i*4]*.3+p[i*4+1]*.59+p[i*4+2]*.11)*1.1;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,o=L[i],nv=o<128?0:255,e=o-nv;L[i]=nv;if(x+1<w)L[i+1]+=e*7/16;if(y+1<h){if(x)L[i+w-1]+=e*3/16;L[i+w]+=e*5/16;if(x+1<w)L[i+w+1]+=e/16}}
  for(let i=0;i<w*h;i++){const on=L[i]>127;p[i*4]=on?233:27;p[i*4+1]=on?225:22;p[i*4+2]=on?207:18;p[i*4+3]=255}g.putImageData(d,0,0)};im.src=c.dataset.src});
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const b=e.target,T=b.dataset.bio;let i=0;const step=()=>{i+=3;b.textContent=T.slice(0,i);if(i<T.length)setTimeout(step,16);else b.classList.add('done')};step()}),{threshold:.4});
 desk.querySelectorAll('.bio').forEach(b=>io.observe(b));

 const fin=document.getElementById('finale'),stub=document.getElementById('stub');
 const tear=()=>fin.classList.add('torn');stub.onclick=tear;stub.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tear()}};

 // player
 const SCN_CASES=CASES.map(c=>[c.name.toUpperCase(),(c.images||[]).map(src)]);
 const pl=document.getElementById('player'),pimg=document.getElementById('pimg'),crt=document.getElementById('crt'),pt=document.getElementById('ptitle'),pc=document.getElementById('pctr');
 let cur=0,idx=0,timer,t0;
 const show=()=>{const [n,ims]=SCN_CASES[cur];pimg.src=ims[idx%ims.length];pt.textContent=n;crt.classList.remove('glitch');void crt.offsetWidth;crt.classList.add('glitch')};
 SCN_play=i=>{cur=i;idx=0;show();pl.classList.add('on');t0=performance.now();clearInterval(timer);timer=setInterval(()=>{const s=(performance.now()-t0)/1000|0;pc.textContent=`SP 0:${String(s/60|0).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`},500);document.getElementById('pej').focus()};
 const close=()=>{pl.classList.remove('on');clearInterval(timer)};
 document.getElementById('pff').onclick=()=>{idx++;show()};
 document.getElementById('prw').onclick=()=>{idx=(idx+SCN_CASES[cur][1].length-1);show()};
 document.getElementById('pej').onclick=close;
 pl.addEventListener('click',e=>{if(e.target===pl)close()});
 addEventListener('keydown',e=>{if(!pl.classList.contains('on'))return;if(e.key==='Escape')close();if(e.key==='ArrowRight'){idx++;show()}if(e.key==='ArrowLeft'){idx=idx+1;show()}});

}


const glOK=(()=>{try{const c=document.createElement('canvas');return !!(c.getContext('webgl2')||c.getContext('webgl'))}catch(e){return false}})();
const fallback=()=>{document.body.classList.add('nogl');const l=document.getElementById('loader');if(l)l.remove()};
if(!glOK)fallback();else try{
const $=id=>document.getElementById(id);
const canvas=$('gl'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const renderer=new THREE.WebGLRenderer({canvas,antialias:true});
const mobile=matchMedia('(pointer: coarse)').matches||innerWidth<760;
renderer.setPixelRatio(Math.min(devicePixelRatio,mobile?1.5:2));
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
const scene=new THREE.Scene();scene.background=new THREE.Color(0x050303);scene.fog=new THREE.Fog(0x050303,12,30);
const cam=new THREE.PerspectiveCamera(42,1,.05,80);

const cv=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
const smooth=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const loadImg=src=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});

await document.fonts.load('80px Gloock');await document.fonts.load('40px VT323');

/* lights */
scene.add(new THREE.AmbientLight(0x3a2018,.6));
const foot=new THREE.PointLight(0xff9a5a,14,14,1.6);foot.position.set(0,.6,5);scene.add(foot);
const key=new THREE.SpotLight(0xffd2a0,60,30,.42,.6,1.4);key.position.set(0,9,6);key.target.position.set(0,1,-1);scene.add(key,key.target);
const follow=new THREE.SpotLight(0xfff0dc,40,25,.16,.5,1.2);follow.position.set(0,5,13);scene.add(follow,follow.target);

/* floor + back */
const floor=new THREE.Mesh(new THREE.PlaneGeometry(40,30),new THREE.MeshStandardMaterial({color:0x2a160c,roughness:.35,metalness:.1}));
floor.rotation.x=-Math.PI/2;scene.add(floor);
const back=new THREE.Mesh(new THREE.PlaneGeometry(40,20),new THREE.MeshStandardMaterial({color:0x0e0605,roughness:1}));back.position.set(0,8,-5);scene.add(back);

/* proscenium */
const gold=new THREE.MeshStandardMaterial({color:0x6b4a1e,roughness:.45,metalness:.7});
const blackRed=new THREE.MeshStandardMaterial({color:0x1a0605,roughness:.8});
[[-4.9,3.2,.6,6.4],[4.9,3.2,.6,6.4]].forEach(([x,y,w,h])=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,.6),blackRed);m.position.set(x,y,2.2);scene.add(m);const t=new THREE.Mesh(new THREE.BoxGeometry(.08,h,.62),gold);t.position.set(x+(x<0?.3:-.3),y,2.2);scene.add(t)});
const lip=new THREE.Mesh(new THREE.BoxGeometry(10.4,.35,1),gold);lip.position.set(0,.17,2.4);scene.add(lip);

/* marquee */
const mq=new THREE.Group();mq.position.set(0,7.25,2.4);scene.add(mq);
const W=8.2,H=1.9;
const face=cv(2048,476,(g,w,h)=>{g.fillStyle='#140403';g.fillRect(0,0,w,h);g.fillStyle='#2a0806';g.fillRect(26,26,w-52,h-52);
 g.textAlign='center';const O=D.opening;g.fillStyle='#ffe9c9';g.font='54px VT323';g.fillText(O.marqueeTop||'',w/2,96);
 let fs=212;g.font=fs+'px Gloock';while(g.measureText(O.marqueeTitle||'').width>w-140&&fs>80){fs-=6;g.font=fs+'px Gloock'}g.fillText(O.marqueeTitle||'',w/2,318);g.font='50px VT323';g.fillStyle='#ffb46b';g.fillText(O.marqueeBottom||'',w/2,410)});
const board=new THREE.Mesh(new THREE.BoxGeometry(W,H,.35),[blackRed,blackRed,blackRed,blackRed,new THREE.MeshStandardMaterial({map:face,emissive:0xffffff,emissiveMap:face,emissiveIntensity:.0,roughness:.6}),blackRed]);
mq.add(board);
const bulbPos=[];const sp=.2;
for(let x=-W/2+.12;x<=W/2-.1;x+=sp){bulbPos.push([x,H/2+.12],[x,-H/2-.12])}
for(let y=-H/2+.1;y<=H/2-.05;y+=sp){bulbPos.push([-W/2-.12,y],[W/2+.12,y])}
bulbPos.sort((a,b)=>Math.atan2(a[1],a[0]*.3)-Math.atan2(b[1],b[0]*.3));
const bulbs=new THREE.InstancedMesh(new THREE.SphereGeometry(.055,12,8),new THREE.MeshBasicMaterial({color:0xffffff,toneMapped:false}),bulbPos.length);
const M=new THREE.Matrix4(),C=new THREE.Color();
bulbPos.forEach(([x,y],i)=>{M.setPosition(x,y,.2);bulbs.setMatrixAt(i,M);bulbs.setColorAt(i,C.setRGB(.05,.03,.02))});
mq.add(bulbs);

/* curtains */
const velvet=cv(512,64,(g,w,h)=>{const gr=g.createLinearGradient(0,0,w,0);for(let i=0;i<=16;i++){gr.addColorStop(i/16,i%2?'#8e1410':'#3a0605')}g.fillStyle=gr;g.fillRect(0,0,w,h)});
velvet.wrapS=THREE.RepeatWrapping;
const curtMat=new THREE.MeshStandardMaterial({map:velvet,roughness:.75,side:THREE.DoubleSide});
const CW=4.6,CH=6.4,SX=70,SY=12;
const mkCurtain=side=>{const g=new THREE.PlaneGeometry(CW,CH,SX,SY);const m=new THREE.Mesh(g,curtMat);m.position.set(side*CW/2,CH/2,1.9);m.userData={side,base:g.attributes.position.array.slice()};scene.add(m);return m};
const curtains=[mkCurtain(-1),mkCurtain(1)];
const valance=new THREE.Mesh(new THREE.PlaneGeometry(10.4,.9,80,2),curtMat);valance.position.set(0,6.1,2.05);scene.add(valance);
{const a=valance.geometry.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i);a.setZ(i,Math.sin(x*7)*.08);a.setY(i,y-(y<0?Math.abs(Math.sin(x*1.2))*.35:0))}valance.geometry.computeVertexNormals()}
const updCurtains=(open,t)=>{for(const m of curtains){const {side,base}=m.userData,a=m.geometry.attributes.position;
 for(let i=0;i<a.count;i++){const bx=base[i*3],by=base[i*3+1];const u=side<0?(bx+CW/2)/CW:(CW/2-bx)/CW;const lift=(by+CH/2)/CH;
  const nu=u*(1-open*(.68+.16*(1-lift)));const x=side<0?-CW/2+nu*CW:CW/2-nu*CW;
  const z=Math.sin(u*CW*7.5+side*.7)*(.08+open*.18)+Math.sin(t*.8+by)*.015;
  const yy=by+open*u*u*(1-lift)*1.3;a.setXYZ(i,x,yy,z)}
 a.needsUpdate=true;m.geometry.computeVertexNormals()}};

/* retro TV */
const tv=new THREE.Group();tv.position.set(0,0,-.6);scene.add(tv);
const wood=cv(256,256,(g,w,h)=>{g.fillStyle='#5a3418';g.fillRect(0,0,w,h);for(let i=0;i<70;i++){g.strokeStyle=`rgba(${30+Math.random()*30},${15+Math.random()*12},5,${.25+Math.random()*.3})`;g.lineWidth=1+Math.random()*2;g.beginPath();const y=Math.random()*h;g.moveTo(0,y);g.bezierCurveTo(w*.3,y+Math.random()*10-5,w*.7,y+Math.random()*10-5,w,y+Math.random()*6-3);g.stroke()}});
const woodMat=new THREE.MeshStandardMaterial({map:wood,roughness:.5});
const cab=new THREE.Mesh(new THREE.BoxGeometry(2.3,1.75,1.5),woodMat);cab.position.y=1.42;tv.add(cab);
const bezel=new THREE.Mesh(new THREE.BoxGeometry(1.62,1.24,.06),new THREE.MeshStandardMaterial({color:0xd8cdb8,roughness:.4}));bezel.position.set(-.27,1.45,.76);tv.add(bezel);
const panel=new THREE.Mesh(new THREE.BoxGeometry(.42,1.5,.04),new THREE.MeshStandardMaterial({color:0x2b2118,roughness:.5,metalness:.3}));panel.position.set(.88,1.42,.76);tv.add(panel);
[1.85,1.45].forEach(y=>{const k=new THREE.Mesh(new THREE.CylinderGeometry(.11,.12,.1,24),new THREE.MeshStandardMaterial({color:0xc9b48e,metalness:.6,roughness:.3}));k.rotation.x=Math.PI/2;k.position.set(.88,y,.82);tv.add(k)});
for(let i=0;i<6;i++){const s=new THREE.Mesh(new THREE.BoxGeometry(.3,.025,.02),gold);s.position.set(.88,.95+i*.06,.79);tv.add(s)}
[-.9,.9].forEach(x=>[-.55,.55].forEach(z=>{const l=new THREE.Mesh(new THREE.CylinderGeometry(.035,.025,.55,10),gold);l.position.set(x,.27,z);l.rotation.z=x*.15;tv.add(l)}));
[-1,1].forEach(s=>{const a=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,1.3,6),new THREE.MeshStandardMaterial({color:0xcccccc,metalness:.9,roughness:.2}));a.position.set(s*.3,2.85,-.1);a.rotation.z=-s*.5;tv.add(a);const b=new THREE.Mesh(new THREE.SphereGeometry(.03),a.material);b.position.set(s*.62,3.42,-.1);tv.add(b)});
const ant=new THREE.Mesh(new THREE.SphereGeometry(.12,16,10,0,Math.PI*2,0,Math.PI/2),gold);ant.position.set(0,2.3,-.1);tv.add(ant);

const chNums=[3,7,11,21,33,45,52,61,72,88];
const chans=(D.opening.tvChannels||[]).map((c,i)=>[src(c.image),'CH '+String(chNums[i%chNums.length]).padStart(2,'0'),c.label||'']);
if(!chans.length)chans.push(['','CH 03','SCÉNELIER']);
const drawCh=([,ch,lab],im)=>(g,w,h)=>{g.fillStyle='#111';g.fillRect(0,0,w,h);
 if(im){const s=Math.max(w/im.width,h/im.height);g.drawImage(im,(w-im.width*s)/2,(h-im.height*s)/2,im.width*s,im.height*s)}
 g.font='64px VT323';g.fillStyle='#7dff9a';g.shadowColor='#2f7';g.shadowBlur=12;g.textAlign='left';g.fillText(ch,70,110);g.fillText('▶ PLAY',70,170);
 g.textAlign='right';g.font='52px VT323';g.fillText(lab,w-70,h-70)};
const chTex=chans.map(c=>cv(1024,768,drawCh(c,null)));
chans.forEach((c,i)=>loadImg(c[0]).then(im=>{if(!im)return;const t=chTex[i],g=t.image.getContext('2d');g.save();drawCh(c,im)(g,t.image.width,t.image.height);g.restore();t.needsUpdate=true}));
const scr=new THREE.ShaderMaterial({uniforms:{a:{value:chTex[0]},st:{value:0},t:{value:0},on:{value:0}},
 vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`uniform sampler2D a;uniform float st,t,on;varying vec2 vUv;
 float r(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
 vec2 cu(vec2 u){u=u*2.-1.;vec2 o=abs(u.yx)/vec2(4.2,3.6);u+=u*o*o;return u*.5+.5;}
 void main(){vec2 u=cu(vUv);if(u.x<0.||u.y<0.||u.x>1.||u.y>1.){gl_FragColor=vec4(0,0,0,1);return;}
  float j=(r(vec2(floor(u.y*90.),floor(t*20.)))-.5)*st*.06;u.x+=j;
  vec3 c=vec3(texture2D(a,u+vec2(.003,0)).r,texture2D(a,u).g,texture2D(a,u-vec2(.003,0)).b);
  c=pow(c,vec3(1.1))*1.25;
  c*=.82+.18*sin(u.y*720.+t*6.);
  c*=1.-.06*sin(u.y*3.+t*2.);
  float n=r(u*vec2(640.,480.)+t);c=mix(c,vec3(n),st);
  float v=u.x*u.y*(1.-u.x)*(1.-u.y);c*=pow(v*16.,.35);
  c=mix(vec3(0.),c,on);c+=vec3(.02,.03,.025)*on;
  gl_FragColor=vec4(c,1.);}`});
const sg=new THREE.PlaneGeometry(1.46,1.1,24,18);{const a=sg.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i)/.73,y=a.getY(i)/.55;a.setZ(i,.05*(1-x*x)*(1-y*y))}}
const screen=new THREE.Mesh(sg,scr);screen.position.set(-.27,1.45,.79);tv.add(screen);
const glow=new THREE.PointLight(0x9fd0ff,0,5,2);glow.position.set(-.27,1.45,1.5);tv.add(glow);

/* light cone + dust */
const cone=new THREE.Mesh(new THREE.ConeGeometry(2.6,9,40,1,true),new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,
 uniforms:{o:{value:0}},vertexShader:`varying float h;void main(){h=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`uniform float o;varying float h;void main(){gl_FragColor=vec4(1.,.78,.55,1.)*h*h*.07*o;}`}));
cone.position.set(0,5,-.3);scene.add(cone);
const dn=mobile?220:500,dp=new Float32Array(dn*3);for(let i=0;i<dn;i++){dp[i*3]=(Math.random()-.5)*5;dp[i*3+1]=Math.random()*8;dp[i*3+2]=(Math.random()-.5)*4-.3}
const dust=new THREE.Points(new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(dp,3)),new THREE.PointsMaterial({color:0xffd9b0,size:.025,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}));scene.add(dust);

/* post */
const comp=new EffectComposer(renderer);comp.addPass(new RenderPass(scene,cam));
const bloom=new UnrealBloomPass(new THREE.Vector2(1,1),.55,.45,.86);comp.addPass(bloom);comp.addPass(new OutputPass());
const resize=()=>{const w=canvas.clientWidth,h=canvas.clientHeight;renderer.setSize(w,h,false);comp.setSize(w,h);cam.aspect=w/h;cam.fov=w/h<1?58:42;mq.scale.setScalar(w/h<1?Math.max(.5,Math.min(1,w/h*1.3)):1);mq.position.y=w/h<1?7:7.25;cam.updateProjectionMatrix()};
const ro=new ResizeObserver(resize);ro.observe(canvas);resize();

/* input */
const mouse=new THREE.Vector2(),sm=new THREE.Vector2(),ray=new THREE.Raycaster();
let ch=0,stat=0,lastSwitch=0;
const switchCh=(n)=>{stat=1;setTimeout(()=>{ch=n??(ch+1)%chans.length;scr.uniforms.a.value=chTex[ch]},140)};
addEventListener('pointermove',e=>{mouse.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1)});
const hitTV=e=>{const r=canvas.getBoundingClientRect();ray.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1),cam);return ray.intersectObjects([cab,screen,bezel,panel]).length>0};
canvas.addEventListener('click',e=>{if(hitTV(e)&&P>.2&&P<.6){switchCh();lastSwitch=clock.elapsedTime}});
canvas.addEventListener('pointermove',e=>{canvas.style.cursor=hitTV(e)&&P>.2&&P<.6?'pointer':'default'});

/* scroll */
const stage=$('stage'),burn=$('burn'),hint=$('hint'),cap=$('cap');
let P=0,Ps=0,post=0;
const onScroll=()=>{const span=stage.offsetHeight-innerHeight;P=Math.min(1,Math.max(0,scrollY/span));post=(scrollY-span)/innerHeight};
addEventListener('scroll',onScroll,{passive:true});onScroll();

const camA={p:new THREE.Vector3(0,4.3,14.5),l:new THREE.Vector3(0,4.1,0)},camB={p:new THREE.Vector3(.6,1.9,4.6),l:new THREE.Vector3(-.15,1.25,-.6)};
const tmpP=new THREE.Vector3(),tmpL=new THREE.Vector3();
const clock=new THREE.Clock();
document.body.classList.remove('nogl');document.body.classList.add('gl-on');$('loader').classList.add('gone');setTimeout(()=>$('loader').remove(),900);
const lightStart=performance.now();

let frameErr=false;
renderer.setAnimationLoop(()=>{if(frameErr)return;try{frame()}catch(e){frameErr=true;console.error(e);fallback()}});
function frame(){
 const dt=Math.min(clock.getDelta(),.05),t=clock.elapsedTime;
 Ps+=(P-Ps)*(reduce?1:.08);sm.lerp(mouse,.06);
 const open=smooth(.03,.26,Ps),mv=smooth(.22,.58,Ps),dive=smooth(.62,.96,Ps);
 // bulbs: light-up then chase
 const lit=Math.min(1,(performance.now()-lightStart)/1800);
 for(let i=0;i<bulbPos.length;i++){const on=i/bulbPos.length<lit;const chase=reduce?1:(.55+.45*(((i+Math.floor(t*8))%4)===0?1:.25));const v=on?chase*2.4:.04;bulbs.setColorAt(i,C.setRGB(v,v*.78,v*.5))}
 bulbs.instanceColor.needsUpdate=true;
 board.material[4].emissiveIntensity=lit*(.85+(reduce?0:.05*Math.sin(t*23)*Math.sin(t*7)));
 updCurtains(open,t);valance.position.y=6.1+open*.15;
 // camera path
 tmpP.lerpVectors(camA.p,camB.p,mv);tmpL.lerpVectors(camA.l,camB.l,mv);
 const tvWorld=new THREE.Vector3(-.27,1.45,-.6+.79);
 const dP=new THREE.Vector3(tvWorld.x,tvWorld.y,tvWorld.z+.34),dL=new THREE.Vector3(tvWorld.x,tvWorld.y,tvWorld.z-2);
 tmpP.lerp(dP,dive);tmpL.lerp(dL,dive);
 const par=(1-dive)*.35;tmpP.x+=sm.x*par;tmpP.y+=sm.y*par*.5;
 cam.position.copy(tmpP);cam.lookAt(tmpL);
 // follow spot on curtain / tv
 follow.target.position.set(sm.x*4,3+sm.y*2.5,1.9);follow.intensity=(1-mv)*40;foot.intensity=(1-mv)*14;
 key.intensity=10+open*55;cone.material.uniforms.o.value=open;dust.material.opacity=open*.7;
 const pa=dust.geometry.attributes.position;for(let i=0;i<dn;i++){let y=pa.getY(i)+dt*.08;if(y>8)y=0;pa.setY(i,y);pa.setX(i,pa.getX(i)+Math.sin(t+i)*.0008)}pa.needsUpdate=true;
 // tv
 const tvOn=smooth(.18,.3,Ps);scr.uniforms.on.value=tvOn;glow.intensity=tvOn*2.5;
 if(dive>.05&&ch!==0&&stat<.1){switchCh(0)}
 if(!reduce&&Ps>.3&&Ps<.6&&t-lastSwitch>3.2){switchCh();lastSwitch=t}
 stat=Math.max(0,stat-dt*3.2);scr.uniforms.st.value=Math.min(1,stat*1.4+(1-tvOn)*.0);scr.uniforms.t.value=t;
 // overlays
 hint.style.opacity=1-smooth(.01,.06,P);
 cap.style.opacity=smooth(.36,.42,Ps)*(1-smooth(.56,.62,Ps));
 burn.style.opacity=smooth(.9,.995,P)*(1-smooth(0,.55,post));
 burn.style.transform=`scale(${.6+smooth(.9,1,P)*1.2+Math.max(0,post)})`;
 if(post<1.2)comp.render();
}

/* ===== ACT III: 3D VHS shelf ===== */
{
const vc=document.getElementById('vhs');
const vr=new THREE.WebGLRenderer({canvas:vc,antialias:true,alpha:false});
vr.setPixelRatio(Math.min(devicePixelRatio,mobile?1.5:2));vr.toneMapping=THREE.ACESFilmicToneMapping;
const vs=new THREE.Scene();vs.background=new THREE.Color(0x0a0807);
const vcam=new THREE.PerspectiveCamera(32,1,.1,50);vcam.position.set(0,1.2,9.5);vcam.lookAt(0,.9,0);
vs.add(new THREE.AmbientLight(0x50382a,1.2));
const vk=new THREE.SpotLight(0xffe2c0,90,25,.6,.5,1.3);vk.position.set(2,7,7);vk.target.position.set(0,.8,0);vs.add(vk,vk.target);
const neonL=new THREE.PointLight(0xff3020,8,10,1.5);neonL.position.set(-3,3,2);vs.add(neonL);
const shelfM=new THREE.MeshStandardMaterial({map:wood,roughness:.55});
const plank=new THREE.Mesh(new THREE.BoxGeometry(9,.18,1.6),shelfM);plank.position.set(0,-.09,0);vs.add(plank);
const backP=new THREE.Mesh(new THREE.PlaneGeometry(14,8),new THREE.MeshStandardMaterial({color:0x1a0f0b,roughness:1}));backP.position.set(0,2,-1.2);vs.add(backP);
const sign=cv(1024,160,(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);g.font='96px Gloock';g.textAlign='center';g.fillStyle='#ffd6d0';g.shadowColor='#ff2a1a';g.shadowBlur=30;g.fillText(D.act3.shelfSign||'',w/2,118)});
const signM=new THREE.Mesh(new THREE.PlaneGeometry(5,.78),new THREE.MeshBasicMaterial({map:sign,toneMapped:false,transparent:true,blending:THREE.AdditiveBlending}));signM.position.set(0,3.25,-1.1);vs.add(signM);
const light=hex=>{const n=parseInt(String(hex).replace('#',''),16);return((n>>16)*.3+((n>>8)&255)*.59+(n&255)*.11)>160};
const cols=CASES.map((c,i)=>/^#[0-9a-f]{6}$/i.test(c.color||'')?c.color:['#c8231c','#1d1d1d','#e3d4b6','#ff7a1a'][i%4]);
const tapes=await Promise.all(CASES.map(async(c,i)=>{const name=c.name.toUpperCase();
 const im=await loadImg(src((c.images||[])[0]));
 const front=cv(512,900,(g,w,h)=>{g.fillStyle=cols[i];g.fillRect(0,0,w,h);
  if(im){const bw=w-48,bh=560,s=Math.max(bw/im.width,bh/im.height);g.save();g.beginPath();g.rect(24,150,bw,bh);g.clip();g.drawImage(im,24+(bw-im.width*s)/2,150+(bh-im.height*s)/2,im.width*s,im.height*s);g.restore()}
  const ink=light(cols[i])?'#2a0806':'#fff4e6';g.fillStyle=ink;g.font='40px VT323';g.fillText('SCÉNELIER HOME VIDEO',24,60);
  let fs=64;g.font=fs+'px Gloock';while(g.measureText(name).width>w-48&&fs>34){fs-=2;g.font=fs+'px Gloock'}g.fillText(name,24,128);
  g.font='34px VT323';g.fillText('VHS · HI-FI STEREO',24,760);g.fillText('A SCÉNELIER EXPERIENCE',24,800);
  g.fillStyle='#ffe14d';g.beginPath();g.arc(w-80,820,56,0,7);g.fill();g.fillStyle='#2a0806';g.font='26px VT323';g.textAlign='center';g.fillText('BE KIND',w-80,815);g.fillText('REWIND',w-80,840)});
 const side=new THREE.MeshStandardMaterial({color:cols[i],roughness:.5});
 const m=new THREE.Mesh(new THREE.BoxGeometry(1.15,2,.3),[side,side,side,side,new THREE.MeshStandardMaterial({map:front,roughness:.35}),side]);
 m.rotation.y=(i%2?-.12:.1);m.userData={i,x:0,y:1,ry:m.rotation.y,h:0};vs.add(m);return m}));
const plank2=plank.clone();plank2.position.y=2.55;vs.add(plank2);
const vsize=()=>{const w=vc.clientWidth,h=vc.clientHeight,nar=w/h<1;vr.setSize(w,h,false);vcam.aspect=w/h;vcam.fov=nar?44:32;
 tapes.forEach((m,i)=>{const u=m.userData;if(nar){u.x=(i%2?.72:-.72);u.y=3.65-Math.floor(i/2)*2.65}else{u.x=(i-(tapes.length-1)/2)*Math.min(1.7,7.6/Math.max(1,tapes.length-1||1));u.y=1}});plank2.visible=nar;plank.scale.x=plank2.scale.x=nar?.4:1;
 signM.position.y=nar?5.2:3.25;signM.scale.setScalar(nar?.6:1);
 const cy=nar?2.6:1.2;vcam.position.set(0,cy,nar?11.5:9.5);vcam.lookAt(0,nar?2.5:.9,0);vcam.updateProjectionMatrix()};
const vro=new ResizeObserver(vsize);vro.observe(vc);vsize();
const vray=new THREE.Raycaster(),vm=new THREE.Vector2(-9,-9);let hov=-1,vis=false;
const pick=e=>{const r=vc.getBoundingClientRect();vm.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);vray.setFromCamera(vm,vcam);const h=vray.intersectObjects(tapes)[0];return h?h.object.userData.i:-1};
vc.addEventListener('pointermove',e=>{hov=pick(e);vc.style.cursor=hov>=0?'pointer':'default'});
vc.addEventListener('pointerleave',()=>{hov=-1});
vc.addEventListener('click',e=>{const i=pick(e);if(i>=0)SCN_play(i)});
const vio=new IntersectionObserver(es=>{vis=es[0].isIntersecting},{rootMargin:'100px'});vio.observe(vc);
const vclock=new THREE.Clock();
const vloop=()=>{requestAnimationFrame(vloop);if(!vis)return;const t=vclock.getElapsedTime();
 for(const m of tapes){const u=m.userData,target=hov===u.i?1:0;u.h+=(target-u.h)*.12;
  m.position.set(u.x,u.y+u.h*.55+(reduce?0:Math.sin(t*1.3+u.i)*.03),u.h*1.4);m.rotation.y=u.ry*(1-u.h)+u.h*Math.sin(t*2)*.08;m.rotation.x=-u.h*.08}
 signM.material.opacity=reduce?1:(Math.sin(t*9)>-.95?1:.4);
 vr.render(vs,vcam)};
vloop();
}

}catch(err){console.error(err);fallback()}
