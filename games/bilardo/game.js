// BILARDO (8 top) — TAILLESS FOX
// Masa: Blender ile modellenmis assets/pool-table.glb (kece yuzeyi y=0, qu alan 2.54 x 1.27 m)
// Modlar: ayni cihazda 2 oyuncu / bilgisayara karsi / online oda (host otoriter, server/ relay)
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const $ = id => document.getElementById(id);
const HL = 1.27, HW = 0.635, R = 0.0286;
const POCKETS = [
  {x:-HL, z:-HW, r:0.068}, {x:HL, z:-HW, r:0.068}, {x:-HL, z:HW, r:0.068}, {x:HL, z:HW, r:0.068},
  {x:0, z:-HW, r:0.060}, {x:0, z:HW, r:0.060},
];
const BALL_COLORS = {0:'#f5f2ea',1:'#f7d117',2:'#2450c8',3:'#d62222',4:'#5b2a86',5:'#ef7d1a',6:'#177245',7:'#7a1f1f',8:'#161616'};
for (let n=9;n<=15;n++) BALL_COLORS[n]=BALL_COLORS[n-8];

// ---------- top dokulari (canvas) ----------
function ballTexture(num){
  const c=document.createElement('canvas'); c.width=256; c.height=128;
  const g=c.getContext('2d'); const col=BALL_COLORS[num];
  g.fillStyle=col; g.fillRect(0,0,256,128);
  if(num===0){ /* beyaz */ }
  else if(num>8){ g.fillStyle='#f5f2ea'; g.fillRect(0,36,256,56); }
  if(num>0){
    for(const cx of [64,192]){
      g.beginPath(); g.arc(cx,64,21,0,7); g.fillStyle='#f8f6ef'; g.fill();
      g.fillStyle='#151515'; g.font='bold 26px system-ui'; g.textAlign='center'; g.textBaseline='middle';
      g.fillText(String(num),cx,66);
    }
  }
  const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; return t;
}

// ---------- sahne ----------
const canvas=$('game');
const renderer=new THREE.WebGLRenderer({canvas, antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.05;
const scene=new THREE.Scene(); scene.background=new THREE.Color(0x060a07);
const camera=new THREE.PerspectiveCamera(42, 1.6, 0.05, 60);
const camViews={ '3b':{pos:new THREE.Vector3(0,1.72,2.42), tgt:new THREE.Vector3(0,0,0)},
                 'top':{pos:new THREE.Vector3(0,3.55,0.02), tgt:new THREE.Vector3(0,0,0)} };
let camMode='3b', camPos=camViews['3b'].pos.clone();
camera.position.copy(camPos); camera.lookAt(0,0,0);
scene.add(new THREE.AmbientLight(0xffffff,0.95));
const key=new THREE.DirectionalLight(0xfff4dd,2.1); key.position.set(0.4,3.2,1.2);
key.castShadow=true; key.shadow.mapSize.set(2048,2048);
key.shadow.camera.left=-2; key.shadow.camera.right=2; key.shadow.camera.top=2; key.shadow.camera.bottom=-2;
scene.add(key);
const rim=new THREE.PointLight(0x88ffaa,6,9); rim.position.set(0,1.4,-2.4); scene.add(rim);

// Blender masasi; yuklenemezse prosedurel yedek masa
function fallbackTable(){
  const grp=new THREE.Group();
  const felt=new THREE.Mesh(new THREE.BoxGeometry(2.66,0.03,1.39), new THREE.MeshStandardMaterial({color:0x14632f,roughness:.95}));
  felt.position.y=-0.016; felt.receiveShadow=true; grp.add(felt);
  const wood=new THREE.MeshStandardMaterial({color:0x4a2410,roughness:.5});
  const mk=(w,d,x,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,0.05,d),wood);m.position.set(x,0.012,z);m.castShadow=true;grp.add(m);};
  mk(2.98,0.14,0,-(HW+0.13)); mk(2.98,0.14,0,HW+0.13); mk(0.14,1.67,-(HL+0.13),0); mk(0.14,1.67,HL+0.13,0);
  scene.add(grp);
}
new GLTFLoader().load('assets/pool-table.glb',
  gltf=>{ scene.add(gltf.scene); },
  undefined, ()=>fallbackTable());

// ---------- toplar ----------
const ballGeo=new THREE.SphereGeometry(R,40,28);
const balls=[]; // {num, mesh, x,z,vx,vz, pocketed}
function makeBall(num,x,z){
  const m=new THREE.Mesh(ballGeo,new THREE.MeshStandardMaterial({map:ballTexture(num),roughness:.16,metalness:0}));
  m.position.set(x,R,z); m.castShadow=true; scene.add(m);
  const b={num,mesh:m,x,z,vx:0,vz:0,pocketed:false}; balls.push(b); return b;
}
function rack(seedPositions){
  for(const b of balls) scene.remove(b.mesh);
  balls.length=0;
  if(seedPositions){ for(const s of seedPositions) makeBall(s.n,s.x,s.z); return; }
  makeBall(0,-HL*0.72,0);
  const order=[1,10,2,3,8,12,4,13,5,14,6,15,7,9,11]; // 8 tam ortada (3. sira merkez)
  const apexX=HL*0.5; let i=0;
  for(let row=0;row<5;row++) for(let k=0;k<=row;k++){
    makeBall(order[i++], apexX+row*(2*R*0.866+0.0012), (k-row/2)*(2*R+0.0012));
  }
}
const cueBall=()=>balls.find(b=>b.num===0);

// ---------- durуm ----------
let mode='cpu';                 // local | cpu | online
let current=0, groups=[null,null], winner=null, busy=false, placing=false;
let aimAngle=0, firstHit=null, hitCushion=false, myRole=null, isHost=false, ws=null, roomCode=null, guestPresent=false;
let names=['Sen','Bilgisayar'];

const groupOf=n=> n===8?'eight':(n<8?'solid':'stripe');
const legalBallsFor=p=>{
  const g=groups[p];
  return balls.filter(b=>!b.pocketed&&b.num!==0&&groupOf(b.num)!=='eight'&&(!g||groupOf(b.num)===g));
};

// ---------- ses (WebAudio tik) ----------
let audioCtx=null, soundOn=true;
$('soundBtn').onclick=()=>{soundOn=!soundOn;$('soundBtn').textContent=soundOn?'🔊':'🔇';};
// Destek Ol: gercek bagis URL'i sabah buraya tek noktadan baglanacak (SUPPORT_URL).
const SUPPORT_URL="";
{ const sl=$('supportLink');
  if(SUPPORT_URL){ sl.href=SUPPORT_URL; sl.target='_blank'; sl.rel='noopener noreferrer'; }
  else sl.addEventListener('click',e=>{ e.preventDefault(); showToast('Destek sayfası yakında — hazır olunca bağlantı buraya gelecek.',2800); }); }
function click(intensity=0.5, freq=1800){
  if(!soundOn) return;
  try{
    audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();
    const t=audioCtx.currentTime, o=audioCtx.createOscillator(), g=audioCtx.createGain();
    o.type='square'; o.frequency.value=freq;
    g.gain.setValueAtTime(Math.min(.25,intensity),t); g.gain.exponentialRampToValueAtTime(.001,t+.07);
    o.connect(g).connect(audioCtx.destination); o.start(t); o.stop(t+.08);
  }catch(e){}
}

// ---------- fizik ----------
function stepPhysics(dt){
  const sub=8, h=dt/sub;
  let anyMoving=false;
  for(let s=0;s<sub;s++){
    for(const b of balls){
      if(b.pocketed) continue;
      b.x+=b.vx*h; b.z+=b.vz*h;
      // cep?
      let eaten=false;
      for(const p of POCKETS){
        const dx=b.x-p.x, dz=b.z-p.z;
        if(dx*dx+dz*dz < p.r*p.r){ b.pocketed=true; b.vx=0; b.vz=0; b.mesh.visible=false; eaten=true; if(b.num>0){onPocket(b);} else {onScratch();} click(.5,300); break; }
      }
      if(eaten) continue;
      // cep agzi: bant cizgisini cep genisligi icinde gecen top banda carpmadan cepte sayilir
      let mouth=false;
      for(const p of POCKETS){
        const pastZ = p.z<0 ? b.z < -HW+R : b.z > HW-R;
        const pastX = p.x<0 ? b.x < -HL+R : b.x > HL-R;
        const outZ = p.z<0 ? b.vz<0 : b.vz>0;
        const outX = p.x<0 ? b.vx<0 : b.vx>0;
        const nearMouth = Math.hypot(b.x-p.x, b.z-p.z) < p.r + 0.03;
        if(nearMouth && ((pastZ && outZ) || (pastX && outX))){
          b.pocketed=true; b.vx=0; b.vz=0; b.mesh.visible=false; mouth=true; if(b.num>0){onPocket(b);} else {onScratch();} click(.5,300); break;
        }
      }
      if(mouth) continue;
      if(b.x<-HL+R){b.x=-HL+R; if(b.vx<0){b.vx*=-0.82; hitCushion=true; click(.16,500);}}
      if(b.x> HL-R){b.x= HL-R; if(b.vx>0){b.vx*=-0.82; hitCushion=true; click(.16,500);}}
      if(b.z<-HW+R){b.z=-HW+R; if(b.vz<0){b.vz*=-0.82; hitCushion=true; click(.16,500);}}
      if(b.z> HW-R){b.z= HW-R; if(b.vz>0){b.vz*=-0.82; hitCushion=true; click(.16,500);}}
      // surtunme
      const sp=Math.hypot(b.vx,b.vz);
      if(sp>0){
        const ns=Math.max(0,sp-0.55*h); const f=sp?ns/sp:0; b.vx*=f; b.vz*=f;
        if(ns<0.02){b.vx=0;b.vz=0;} else anyMoving=true;
      }
    }
    // top-top carpismasi
    for(let i=0;i<balls.length;i++) for(let j=i+1;j<balls.length;j++){
      const a=balls[i],c=balls[j]; if(a.pocketed||c.pocketed) continue;
      const dx=c.x-a.x, dz=c.z-a.z, d2=dx*dx+dz*dz, min=2*R;
      if(d2<min*min&&d2>1e-12){
        const d=Math.sqrt(d2), nx=dx/d, nz=dz/d, overlap=(min-d)/2;
        a.x-=nx*overlap; a.z-=nz*overlap; c.x+=nx*overlap; c.z+=nz*overlap;
        const rvx=c.vx-a.vx, rvz=c.vz-a.vz, vn=rvx*nx+rvz*nz;
        if(vn<0){
          const e=0.96;
          a.vx+=e*vn*nx; a.vz+=e*vn*nz; c.vx-=e*vn*nx; c.vz-=e*vn*nz;
          if(!firstHit&& (a.num===0||c.num===0)) firstHit=(a.num===0?c.num:a.num);
          click(Math.min(.3,Math.abs(vn)*.35),1900);
        }
      }
    }
  }
  for(const b of balls){ b.mesh.position.set(b.x,R,b.z);
    // yuvarlanma donusu
    const sp=Math.hypot(b.vx,b.vz);
    if(sp>0){ const ax=new THREE.Vector3(b.vz,0,-b.vx).normalize(); b.mesh.rotateOnWorldAxis(ax, sp*dt/R); }
  }
  return anyMoving;
}

// atis sonrasi istatistikler (bir atis icin)
let shotStats=null;
function onPocket(b){ if(shotStats) shotStats.pocketed.push(b.num); }
function onScratch(){ if(shotStats) shotStats.scratched=true; }

function resolveShot(){
  const st=shotStats; shotStats=null; if(!st) return;
  const p=current; let msg='', keep=false;
  const eightPocketed=st.pocketed.includes(8);
  // gruplari ata
  if(!groups[p]&&!eightPocketed){
    const first=st.pocketed.find(n=>groupOf(n)!=='eight');
    if(first!==undefined){ groups[p]=groupOf(first); groups[1-p]=groups[p]==='solid'?'stripe':'solid'; msg=`${names[p]}, ${groups[p]==='solid'?'katılar':'şeritliler'} senin!`; }
  }
  if(eightPocketed){
    const cleared=groups[p]&&balls.filter(b=>groupOf(b.num)===groups[p]&&!b.pocketed).length===0;
    winner=(cleared&&!st.scratched)?p:1-p;
    msg= winner===p?`🏆 ${names[p]} kazandı! (8 top)`:`💥 ${names[p]} erken 8 attı — ${names[winner]} kazandı!`;
    showToast(msg,6000); updateHUD(); busy=false; return;
  }
  const legallyPocketed=st.pocketed.filter(n=>groupOf(n)===groups[p]);
  // ilk temas faulu: grup belliyken once rakip gruba (ya da 8'e erken) vurmak
  let wrongFirst=false;
  if(firstHit!==null){
    if(st.onEightBefore) wrongFirst = firstHit!==8;
    else if(st.groupBefore) wrongFirst = groupOf(firstHit)!==st.groupBefore;
    else wrongFirst = firstHit===8; // acik masa: once 8'e vurmak faul
  }
  keep=legallyPocketed.length>0&&!st.scratched&&!wrongFirst;
  if(st.scratched){ placing=true; } // sira asagida rakibe gecer; topu o koyar (ball in hand)
  else if(wrongFirst){ msg='Faul: önce yanlış topa vurdu!'; }
  else if(firstHit===null){ msg='Faul: topa vurulmadı!'; }
  else if(!keep){ msg=`${names[p]} sokamadı.`; }
  else { msg=`Güzel atış! Sıra yine ${names[p]}'de 🎱`; }
  if(!keep) current=1-p;
  if(st.scratched){ msg=`Faul! Beyaz düştü — ${names[current]} topu koyacak.`; $('placeHint').classList.remove('hidden'); }
  if(eightPending()) msg+=` Sıradaki: 8 top!`;
  if(mode==='online'&&isHost&&!guestPresent&&current===1) current=0; // atis surerken ayrilan konugun sirasi hosta doner
  showToast(msg,3400); updateHUD();
  busy=false;
  if(mode==='online'&&isHost) sendState();
  maybeCPU();
}
const eightPending=()=> groups[current]&&legalBallsFor(current).length===0;

// ---------- atis ----------
function applyShot(angle,power01){
  const cb=cueBall(); if(!cb||cb.pocketed) return;
  shotStats={pocketed:[],scratched:false, groupBefore:groups[current], onEightBefore:!!(groups[current]&&legalBallsFor(current).length===0)}; firstHit=null; hitCushion=false;
  const speed=0.7+power01*2.9;
  cb.vx=Math.cos(angle)*speed; cb.vz=Math.sin(angle)*speed;
  busy=true;
  click(.2,900);
  if(mode==='online'&&myRole!==null&&!isHost) { /* guest vurunca hosta bildirildi, host state gonderecek */ }
}

// cue (istaka) gosterimi
const cueMesh=(()=>{
  const grp=new THREE.Group();
  const shaft=new THREE.Mesh(new THREE.CylinderGeometry(0.006,0.013,1.45,14),
    new THREE.MeshStandardMaterial({color:0xc89a5e,roughness:.35}));
  shaft.castShadow=true; grp.add(shaft); scene.add(grp); return grp;
})();
const aimLine=(()=>{
  const geo=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),new THREE.Vector3(0,0,1)]);
  const l=new THREE.Line(geo,new THREE.LineDashedMaterial({color:0xffffff,dashSize:.08,gapSize:.05,transparent:true,opacity:.85}));
  l.position.y=0.032; scene.add(l); return l;
})();
function updateAimVisual(){
  const cb=cueBall(); const show=!busy&&!placing&&cb&&!cb.pocketed&&winner===null&&canShoot();
  cueMesh.visible=show; aimLine.visible=show;
  if(!show) return;
  const dir=new THREE.Vector3(Math.cos(aimAngle),0,Math.sin(aimAngle));
  const pull=0.28+($('power').value/100)*0.35;
  const tip=new THREE.Vector3(cb.x,R,cb.z).addScaledVector(dir,-(0.03+pull*0.12));
  cueMesh.position.copy(tip).addScaledVector(dir,-0.72); cueMesh.position.y=R+0.01;
  cueMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0), dir.clone().negate());
  // nisan cizgisi: ilk carpana kadar
  let end=dir.clone().multiplyScalar(2.6).add(new THREE.Vector3(cb.x,0,cb.z));
  for(const b of balls){ if(b.num===0||b.pocketed) continue;
    // top merkezinden gecen dik uzaklik
    const rel=new THREE.Vector3(b.x-cb.x,0,b.z-cb.z);
    const t=rel.dot(dir); if(t<0) continue;
    const perp=rel.clone().addScaledVector(dir,-t).length();
    if(perp<2*R){ end=new THREE.Vector3(cb.x,0,cb.z).addScaledVector(dir,t); break; }
  }
  const pos=aimLine.geometry.attributes.position;
  pos.setXYZ(0,cb.x,0,cb.z); pos.setXYZ(1,end.x,0,end.z); pos.needsUpdate=true;
  aimLine.computeLineDistances();
}
function canShoot(){
  if(winner!==null||placing||busy) return false;
  if(mode==='cpu'&&current===1) return false;
  if(mode==='online'){
    if(myRole===null) return false;
    return current===myRole;
  }
  return true;
}
$('shootBtn').onclick=()=>{
  if(!canShoot()) { if(mode==='online'&&myRole===null) showToast('Önce oda kur ya da koda katıl.',2500); return; }
  const power01=$('power').value/100;
  if(mode==='online'){
    if(isHost){ applyShot(aimAngle,power01); }
    else { send({t:'shot',by:myRole,angle:aimAngle,power:power01}); applyShot(aimAngle,power01); }
  } else applyShot(aimAngle,power01);
};
$('power').oninput=e=>$('powerVal').textContent=e.target.value+'%';
$('rotL').onclick=()=>aimAngle-=0.008;
$('rotR').onclick=()=>aimAngle+=0.008;

// ---------- yonlendirme (fare/telefon) ----------
const ray=new THREE.Raycaster(), ndc=new THREE.Vector2(), feltPlane=new THREE.Plane(new THREE.Vector3(0,1,0),0);
function pointerToFelt(e){
  const r=canvas.getBoundingClientRect();
  ndc.set(((e.clientX-r.left)/r.width)*2-1, -((e.clientY-r.top)/r.height)*2+1);
  ray.setFromCamera(ndc,camera);
  const hit=new THREE.Vector3();
  return ray.ray.intersectPlane(feltPlane,hit)?hit:null;
}
let dragging=false,lastX=0;
canvas.addEventListener('pointermove',e=>{
  const cb=cueBall(); if(!cb) return;
  if(e.pointerType==='mouse'&&!placing){
    const p=pointerToFelt(e);
    if(p&&(Math.abs(p.x-cb.x)+Math.abs(p.z-cb.z)>0.03)) aimAngle=Math.atan2(p.z-cb.z,p.x-cb.x);
  } else if(dragging){
    aimAngle+=(e.clientX-lastX)*0.004; lastX=e.clientX;
  }
});
canvas.addEventListener('pointerdown',e=>{
  dragging=true; lastX=e.clientX;
  if(placing&&canPlaceMode()){
    const p=pointerToFelt(e); if(p) tryPlaceCue(p.x,p.z);
  }
});
addEventListener('pointerup',()=>dragging=false);
const canPlaceMode=()=>placing&&!busy&&winner===null&&(mode!=='online'||current===myRole||(isHost&&current===myRole));
function tryPlaceCue(x,z){
  x=Math.max(-HL+R,Math.min(HL-R,x)); z=Math.max(-HW+R,Math.min(HW-R,z));
  if(balls.some(b=>!b.pocketed&&b.num!==0&&Math.hypot(b.x-x,b.z-z)<2*R+0.005)) { showToast('Top üst üste konamaz!',1800); return; }
  const cb=cueBall(); cb.pocketed=false; cb.x=x; cb.z=z; cb.vx=cb.vz=0; cb.mesh.visible=true;
  placing=false; $('placeHint').classList.add('hidden');
  // current zaten topu koyacak oyuncuda (faul rakibe gecti)
  updateHUD(); showToast('Top konuldu. Sıra sende!',1600);
  if(mode==='online'){ if(isHost) sendState(); else send({t:'place',x,z}); }
  maybeCPU();
}

// ---------- HUD ----------
function ballDot(n){
  const s=document.createElement('span'); s.className='dot';
  s.style.background=BALL_COLORS[n]; if(n>8){s.style.background=`linear-gradient(180deg,#f5f2ea 25%,${BALL_COLORS[n]} 25%,${BALL_COLORS[n]} 75%,#f5f2ea 75%)`;}
  s.title=String(n); return s;
}
function updateHUD(){
  for(let p=0;p<2;p++){
    $('p'+p+'card').classList.toggle('active',current===p&&winner===null);
    $('p'+p+'label').textContent=names[p];
    $('p'+p+'group').textContent=groups[p]?(groups[p]==='solid'?'⚪ Katılar':'🟡 Şeritler'):(winner!==null?'':'🎱 Açık masa');
    const box=$('p'+p+'balls'); box.innerHTML='';
    // sokulan toplar: topun grubu oyuncunun grubuyla eslesenler
    balls.filter(b=>b.pocketed&&b.num>0&&b.num!==8&&groupOf(b.num)===groups[p]).forEach(b=>box.appendChild(ballDot(b.num)));
  }
  $('turnLabel').textContent=winner!==null?`🏆 ${names[winner]}`:(busy?'…':(eightPending()?'🎱 8 top!':`${names[current]} atıyor`));
  $('shootBtn').disabled=!canShoot();
}
let toastTimer=null;
function showToast(msg,ms=3000){ const t=$('toast'); t.textContent=msg; t.classList.remove('hidden'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>t.classList.add('hidden'),ms); }

// ---------- CPU ----------
function cpuTakeShot(){
  if(winner!==null||mode!=='cpu'||current!==1||busy||placing) return;
  const cb=cueBall(); if(!cb) return;
  const targets=eightPending()?balls.filter(b=>b.num===8&&!b.pocketed):legalBallsFor(1);
  if(!targets.length) return;
  const err={easy:0.055,normal:0.028,hard:0.012}[$('difficulty').value];
  let best=null;
  for(const t of targets) for(const p of POCKETS){
    const toPocket=Math.atan2(p.z-t.z,p.x-t.x);
    const ghost={x:t.x-Math.cos(toPocket)*2*R, z:t.z-Math.sin(toPocket)*2*R};
    const dir=Math.atan2(ghost.z-cb.z,ghost.x-cb.x);
    const dist=Math.hypot(ghost.x-cb.x,ghost.z-cb.z);
    const score=Math.hypot(p.x-t.x,p.z-t.z)+dist*0.25;
    if(!best||score<best.score) best={score,angle:dir,dist:dist+Math.hypot(p.x-t.x,p.z-t.z)};
  }
  let angle=best.angle+(Math.random()*2-1)*err;
  // engel kontrolu kabaca: hedef topun onunde baska top varsa aciyi boz
  const power01=Math.max(.25,Math.min(.95,best.dist/3.4));
  aimAngle=angle; $('power').value=Math.round(power01*100); $('powerVal').textContent=Math.round(power01*100)+'%';
  setTimeout(()=>{ if(mode==='cpu'&&current===1&&winner===null) applyShot(angle,power01); },650);
}
function maybeCPU(){
  if(mode!=='cpu'||current!==1||winner!==null||busy) return;
  if(placing){
    setTimeout(()=>{
      if(mode!=='cpu'||current!==1||!placing) return;
      // bilgisayarin hedef topuna yakin, gecerli bir yer bul (nokta doluysa adaylari dene, takilma)
      const targets=legalBallsFor(1);
      const t=targets[0];
      const bx=t?Math.max(-HL+R,Math.min(HL-R,t.x-0.35)):0, bz=t?t.z:0;
      const spots=[[bx,bz],[bx-0.2,bz+0.25],[bx-0.2,bz-0.25],[bx+0.25,bz+0.3],[bx+0.25,bz-0.3],[0,0],[-0.6,0],[0.6,0.3]];
      for(const [x,z] of spots){ tryPlaceCue(x,z); if(!placing) break; }
    },500);
    return;
  }
  setTimeout(cpuTakeShot,450);
}

// ---------- online (host otoriter relay) ----------
function send(obj){ if(ws&&ws.readyState===1) ws.send(JSON.stringify(obj)); }
function sendState(){
  send({t:'state', balls:balls.map(b=>({n:b.num,x:b.x,z:b.z,pocketed:b.pocketed})),
        current, groups, winner, placing});
}
function applyState(s){
  if(!s||!s.balls) return;
  for(const sb of s.balls){
    let b=balls.find(x=>x.num===sb.n);
    if(!b){ b=makeBall(sb.n,sb.x,sb.z); }
    b.x=sb.x; b.z=sb.z; b.vx=0; b.vz=0; b.pocketed=sb.pocketed; b.mesh.visible=!sb.pocketed;
    b.mesh.position.set(b.x,R,b.z);
  }
  current=s.current; groups=s.groups; winner=s.winner; placing=s.placing&&current===myRole;
  busy=false; shotStats=null;
  $('placeHint').classList.toggle('hidden',!(placing&&current===myRole));
  updateHUD();
}
function connectWS(url){
  try{ ws=new WebSocket(url); }catch(e){ showToast('Sunucu adresi geçersiz.',3000); return; }
  ws.onopen=()=>showToast('Sunucuya bağlanıldı.',2000);
  ws.onerror=()=>showToast('Sunucuya bağlanılamadı. Adresi ve sunucuyu kontrol et.',4000);
  ws.onmessage=ev=>{
    let m; try{m=JSON.parse(ev.data);}catch(e){return;}
    if(m.t==='joined'){ roomCode=m.room; $('roomInfo').textContent='Oda: '+m.room+(isHost?' (ev sahibi)':''); showToast(isHost?`Oda kuruldu: ${m.room} — linki paylaş!`:'Odaya katıldın!',3000); }
    if(m.t==='start'){ myRole=m.role; isHost=(m.role===0); names=[m.names?.[0]||$('name0').value||'1. Oyuncu',m.names?.[1]||'2. Oyuncu']; rack(m.rack); current=0;groups=[null,null];winner=null;placing=false;busy=false; updateHUD(); showToast('Oyun başladı! Sıra 1. oyuncuda.',3000); }
    if(m.t==='peer-joined'&&isHost){ guestPresent=true; names[1]=m.name||names[1]; showToast(`${names[1]} odaya katıldı! Oyun başlıyor 🎱`,3000); setTimeout(()=>newGame(),350); }
    if(m.t==='shot'&&isHost){ if(current===m.by) applyShot(m.angle,m.power); }
    if(m.t==='place'&&isHost){ const cb2=cueBall(); if(cb2){ cb2.pocketed=false; cb2.x=m.x; cb2.z=m.z; cb2.vx=cb2.vz=0; cb2.mesh.visible=true; cb2.mesh.position.set(m.x,R,m.z);} placing=false; sendState(); }
    if(m.t==='state'){ applyState(m); if(m.turnMsg) showToast(m.turnMsg,2600); }
    if(m.t==='peer-left'){
      const leftRole=m.role;
      if(mode==='online'&&!isHost&&(leftRole===0||leftRole===undefined)){
        // Ev sahibi ayrildi: konuk oyunu guvenle sifirla (taze dizilis, kilitsiz bekleme)
        busy=false; placing=false; winner=null; current=0; shotStats=null; groups=[null,null];
        rack();
        $('placeHint').classList.add('hidden');
        updateHUD();
        showToast('Ev sahibi ayrıldı — oyun sıfırlandı. Yeni oda kurabilirsin.',4000);
      } else if(mode==='online'&&isHost&&(leftRole===1||leftRole===undefined)){
        // Konuk ayrildi: atis suruyorsa dokunma (cozumde sira hosta doner); degilse sirayi geri al
        guestPresent=false;
        if(!busy){
          if(current===1) current=0;
          if(placing){
            // Konuk top koyma sirasindayken ayrildi: beyaz topu geri koy, bekleme durumunu kaldir
            placing=false;
            const cb=cueBall();
            if(cb){ cb.pocketed=false; cb.x=-HL*0.5; cb.z=0; cb.vx=0; cb.vz=0; cb.mesh.visible=true; cb.mesh.position.set(cb.x,R,cb.z); }
            $('placeHint').classList.add('hidden');
          }
        }
        updateHUD();
        showToast('Rakip ayrıldı.',3000);
      } else {
        showToast('Rakipten ayrıldı.',3000);
      }
    }
  };
}
$('createRoomBtn').onclick=()=>{
  const url=$('serverUrl').value.trim()||localStorage.getItem('bilardoServer')||'';
  if(!url){ showToast('Önce online sunucu adresini gir (bkz. server/README).',3800); return; }
  localStorage.setItem('bilardoServer',url);
  isHost=true; myRole=0; connectWS(url);
  setTimeout(()=>{ if(ws&&ws.readyState===1){ send({t:'create', name:$('name0').value||'1. Oyuncu'}); } },250);
};
$('joinRoomBtn').onclick=()=>{
  const url=$('serverUrl').value.trim()||localStorage.getItem('bilardoServer')||'';
  const code=$('roomCode').value.trim().toUpperCase();
  if(!url){showToast('Önce online sunucu adresini gir.',3000);return;}
  if(code.length<4){showToast('Geçerli bir oda kodu gir.',2500);return;}
  localStorage.setItem('bilardoServer',url);
  isHost=false; myRole=1; connectWS(url);
  setTimeout(()=>{ if(ws&&ws.readyState===1) send({t:'join',room:code,name:$('name0').value||'2. Oyuncu'}); },250);
};
$('shareBtn').onclick=async()=>{
  const url=location.origin+location.pathname+(roomCode?`?room=${roomCode}`:'');
  try{ if(navigator.share) await navigator.share({title:'Bilardo — TAILLESS FOX',url}); else throw 0; }
  catch(e){ try{ await navigator.clipboard.writeText(url); showToast('Davet linki kopyalandı 🔗',2500);}catch(_){ showToast(url,5000);} }
};

// ---------- mod / yeni oyun ----------
function syncNames(){
  names[0]=$('name0').value.trim()||'1. Oyuncu';
  names[1]= mode==='cpu' ? 'Bilgisayar' : ($('name1').value.trim()||'2. Oyuncu');
}
function newGame(rackSeed){
  syncNames();
  rack(rackSeed); current=0; groups=[null,null]; winner=null; placing=false; busy=false; shotStats=null;
  $('placeHint').classList.add('hidden'); updateHUD();
  aimAngle=0; showToast('Yeni oyun! 🎱 '+names[0]+' başlıyor.',2400);
  if(mode==='online'&&isHost){
    send({t:'start', role:1, names, rack:balls.map(b=>({n:b.num,x:b.x,z:b.z}))});
    myRole=0;
  }
}
$('modeSel').onchange=e=>{
  mode=e.target.value;
  $('name1Wrap').style.display=mode==='cpu'?'none':'flex';
  $('diffWrap').style.display=mode==='cpu'?'flex':'none';
  $('onlineRow').classList.toggle('hidden-row',mode!=='online');
  if(mode==='online'){ $('serverUrl').value=localStorage.getItem('bilardoServer')||$('serverUrl').value; }
  newGame();
};
$('newGameBtn').onclick=()=>newGame();
$('name0').oninput=syncNames; $('name1').oninput=syncNames;
$('camBtn').onclick=()=>{ camMode=camMode==='3b'?'top':'3b'; $('camBtn').textContent=camMode==='3b'?'📷 3B':'📷 Üstten'; };

// ---------- PWA kurulum istemi ----------
let deferredInstall=null;
addEventListener('beforeinstallprompt',e=>{ e.preventDefault(); deferredInstall=e; $('installBtn').classList.remove('hidden'); });
$('installBtn').onclick=async()=>{ if(deferredInstall){ deferredInstall.prompt(); deferredInstall=null; $('installBtn').classList.add('hidden'); } };
if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(()=>{});

// ---------- ana dongu ----------
function resize(){
  const w=canvas.clientWidth||canvas.parentElement.clientWidth, h=w*0.625;
  renderer.setSize(w,h,false); camera.aspect=w/h; camera.updateProjectionMatrix();
}
addEventListener('resize',resize);
let last=performance.now(), settling=false;
function animate(now){
  requestAnimationFrame(animate);
  const dt=Math.min(0.05,(now-last)/1000); last=now;
  camPos.lerp(camViews[camMode].pos,0.06); camera.position.copy(camPos); camera.lookAt(0,0,0);
  if(busy){
    const moving=stepPhysics(dt);
    if(!moving&&balls.every(b=>b.pocketed||(b.vx===0&&b.vz===0))){ busy=false; resolveShot(); }
  }
  updateAimVisual();
  renderer.render(scene,camera);
}

// baslangic
$('serverUrl').value=localStorage.getItem('bilardoServer')||'';
const qRoom=new URLSearchParams(location.search).get('room');
if(qRoom){ $('roomCode').value=qRoom; $('modeSel').value='online'; $('modeSel').dispatchEvent(new Event('change')); showToast('Oda kodu hazır: '+qRoom+' — Katıl\'a bas!',4000); }
newGame();
resize(); requestAnimationFrame(animate);
// otomatik test: ?autoshot=1 ilk atisi kendiliginden yapar (headless dogrulama icin)
if(new URLSearchParams(location.search).has('autoshot')) setTimeout(()=>applyShot(0,0.75),1200);
// test/hata ayiklama kancasi
window.__bilardo={applyShot,state:()=>({busy,current,placing,winner,groups,
  cue:(()=>{const c=cueBall();return c?{x:+c.x.toFixed(3),z:+c.z.toFixed(3),pocketed:c.pocketed}:null;})(),
  balls:balls.map(b=>({n:b.num,x:+b.x.toFixed(3),z:+b.z.toFixed(3),p:b.pocketed,vis:b.mesh.visible}))})};
setTimeout(resize,300);
