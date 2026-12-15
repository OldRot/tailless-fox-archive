// RUS RULETI PARTISI — 2-12 oyuncu, 3B (Blender revolver.glb), sanal parti oyunu.
// Modlar: ayni cihazda gecisli / botlarla / online oda (host otoriter, bilardo relay sunucusu).
// Her cekiste 1/6 sans: bos = sira gecer, dolu = oyuncu elenir. Son kalan kazanir.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const $ = id => document.getElementById(id);
const BOT_NAMES = ['Vural','Sıla','Kaan','Elif','Bor','Deniz','Umut','Lale','Tayfun','Pelin','Rüzgar','Sude'];

// ---------- sahne ----------
const canvas = $('game');
const renderer = new THREE.WebGLRenderer({canvas, antialias:true, alpha:true});
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, 1.6, 0.05, 50);
camera.position.set(0.72, 0.78, 1.30); camera.lookAt(0, 0.06, 0);
scene.add(new THREE.AmbientLight(0xffffff, 1.15));
const key = new THREE.DirectionalLight(0xfff1dd, 2.4);
key.position.set(0.5, 1.2, 0.7); key.castShadow = true; scene.add(key);
const rim = new THREE.PointLight(0xff8866, 5, 6); rim.position.set(-0.7, 0.5, -0.6); scene.add(rim);
const flashLight = new THREE.PointLight(0xffcc55, 0, 3); scene.add(flashLight);

// masa (disk)
const table = new THREE.Mesh(new THREE.CylinderGeometry(0.50, 0.54, 0.045, 48),
  new THREE.MeshStandardMaterial({color:0x1d4a26, roughness:.95}));
table.position.y = -0.023; table.receiveShadow = true; scene.add(table);
const tableRim = new THREE.Mesh(new THREE.TorusGeometry(0.50, 0.014, 12, 64),
  new THREE.MeshStandardMaterial({color:0x8a6a20, roughness:.35, metalness:.8}));
tableRim.rotation.x = Math.PI/2; tableRim.position.y = 0.002; scene.add(tableRim);

// revolver grubu (Blender GLB; yuklenemezse prosedurel yedek)
const gun = new THREE.Group(); gun.position.set(0, 0.10, 0); gun.rotation.y = -0.35; scene.add(gun);
let spinPart = null, muzzleRef = null;
function fallbackGun(){
  const chrome = new THREE.MeshStandardMaterial({color:0xc8ccd4, metalness:.9, roughness:.25});
  const gripM = new THREE.MeshStandardMaterial({color:0xc75b21, roughness:.6});
  const frame = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.07, 0.05), chrome); frame.castShadow = true; gun.add(frame);
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.30, 20), chrome);
  barrel.rotation.z = Math.PI/2; barrel.position.x = 0.28; barrel.castShadow = true; gun.add(barrel);
  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.20, 0.045), gripM);
  grip.position.set(-0.20, -0.10, 0); grip.rotation.z = 0.35; grip.castShadow = true; gun.add(grip);
}
new GLTFLoader().load('assets/revolver.glb', gltf => {
  gltf.scene.scale.setScalar(1.55);
  gltf.scene.traverse(o => { if (o.isMesh && o.material && 'metalness' in o.material) { o.material.metalness = Math.min(o.material.metalness, 0.35); o.material.roughness = Math.max(o.material.roughness, 0.32); } });
  gun.add(gltf.scene);
  spinPart = gltf.scene.getObjectByName('CylinderSpin');
  muzzleRef = gltf.scene.getObjectByName('Muzzle');
  if (!spinPart) { const c = gltf.scene.getObjectByName('CylinderBody'); spinPart = c || null; }
}, undefined, () => fallbackGun());

// patlama parlamasi (sprite)
const flash = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.22),
  new THREE.MeshBasicMaterial({color:0xffd23f, transparent:true, opacity:0, blending:THREE.AdditiveBlending, depthWrite:false}));
flash.visible = false;
scene.add(flash);

// ---------- ses ----------
let audioCtx = null, soundOn = true, spinTimer = null;
$('soundBtn').onclick = () => { soundOn = !soundOn; $('soundBtn').textContent = soundOn ? '🔊' : '🔇'; };
// Destek Ol: gercek bagis URL'i sabah buraya tek noktadan baglanacak (SUPPORT_URL).
const SUPPORT_URL = "";
{ const sl = $('supportLink');
  if (SUPPORT_URL) { sl.href = SUPPORT_URL; sl.target = '_blank'; sl.rel = 'noopener noreferrer'; }
  else sl.addEventListener('click', e => { e.preventDefault(); showToast('Destek sayfası yakında — hazır olunca bağlantı buraya gelecek.', 2800); }); }
function beep(freq, dur=0.06, gain=0.18, type='square'){
  if (!soundOn) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const t = audioCtx.currentTime, o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
    o.connect(g).connect(audioCtx.destination); o.start(t); o.stop(t + dur + .02);
  } catch(e) {}
}
function bangSound(){
  if (!soundOn) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const t = audioCtx.currentTime, len = audioCtx.sampleRate * .25;
    const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) ch[i] = (Math.random()*2-1) * Math.pow(1 - i/len, 2);
    const src = audioCtx.createBufferSource(); src.buffer = buf;
    const f = audioCtx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900;
    const g = audioCtx.createGain(); g.gain.value = .8;
    src.connect(f).connect(g).connect(audioCtx.destination); src.start(t);
  } catch(e) {}
}

// ---------- animasyonlar ----------
let spinning = 0, kick = 0;
function animateSpin(ms=900){
  spinning = Math.max(spinning, ms/1000);
  clearInterval(spinTimer);
  spinTimer = setInterval(()=>beep(2400, .015, .05), 45);
  setTimeout(()=>clearInterval(spinTimer), ms);
}
function shotFx(isBang){
  kick = 1;
  if (isBang) {
    bangSound();
    if (muzzleRef) {
      const p = new THREE.Vector3(); muzzleRef.getWorldPosition(p);
      flash.position.copy(p).add(new THREE.Vector3(0.10, 0.03, 0));
    } else flash.position.set(0.55, 0.28, 0);
    flash.visible = true; flash.material.opacity = .95; flashLight.position.copy(flash.position); flashLight.intensity = 30;
    const fx = $('bangFx'); fx.classList.remove('hidden');
    setTimeout(()=>fx.classList.add('hidden'), 1100);
  } else beep(1500, .07, .25);
}

// ---------- oyun durumu ----------
let mode = 'local';
let players = []; // {name, alive, bot}
let current = 0, winner = null, busy = false, started = false;
let myIndex = null, isHost = false, ws = null, roomCode = null;
let peers = new Map(); // online: role -> name (host koleksiyonu)

const alivePlayers = () => players.filter(p => p.alive);
const myTurn = () => started && winner===null && !busy && players[current] &&
  (mode !== 'online' ? !players[current].bot : current === myIndex);
const nextAlive = from => { let i = from; do { i = (i+1) % players.length; } while (players.length && !players[i].alive && alivePlayers().length > 1); return i; };

function showToast(msg, ms=3200){
  const t = $('toast'); t.textContent = msg; t.classList.remove('hidden');
  clearTimeout(showToast._t); showToast._t = setTimeout(()=>t.classList.add('hidden'), ms);
}
function updateUI(){
  const box = $('playerChips'); box.innerHTML = '';
  if (!players.length) { box.innerHTML = '<span class="empty-note">Oyuncu ekle ve oyunu başlat →</span>'; }
  players.forEach((p, i) => {
    const c = document.createElement('span');
    c.className = 'chip' + (p.alive ? '' : ' dead') + (started && current === i && winner===null ? ' current' : '');
    c.textContent = (i + 1) + '. ' + p.name + (p.bot ? ' 🤖' : '') + (p.alive ? '' : ' 💀');
    box.appendChild(c);
  });
  $('turnLabel').textContent = !started ? '—'
    : winner !== null ? `🏆 Kazanan: ${players[winner].name}!`
    : busy ? '…' : `${players[current].name} tetiği çekiyor${players[current].bot ? ' 🤖' : ''}`;
  const can = myTurn();
  $('pullBtn').disabled = !can;
  $('spinBtn').disabled = !can;
  $('pullBtn').textContent = mode === 'online' && myIndex === current ? 'TETİĞİ ÇEK 🔫' : 'TETİĞİ ÇEK 🔫';
}

// ---------- cekis cozumu ----------
function resolveOutcome(byIdx){
  const isBang = Math.random() < 1/6;
  return isBang;
}
function applyOutcome(byIdx, isBang){
  if (isBang) players[byIdx].alive = false;
  const alive = alivePlayers();
  if (alive.length === 1) {
    winner = players.indexOf(alive[0]);
    showToast(`🏆 ${players[winner].name} kazandı!`, 8000);
  } else {
    current = nextAlive(byIdx);
    showToast(isBang ? `💥 ${players[byIdx].name} elendi!` : `Klik… boş! Sıra ${players[current].name}'de.`, 2600);
  }
  busy = false; updateUI();
  if (mode === 'online' && isHost) sendState();
  maybeBot();
}
function doShot(byIdx, isBang, done){
  busy = true; updateUI();
  animateSpin(850);
  setTimeout(() => {
    shotFx(isBang);
    setTimeout(() => {
      if (done) done();
      applyOutcome(byIdx, isBang);
    }, isBang ? 650 : 350);
  }, 900);
}
// host otoriter yol: once herkese 'shot' yayinla, sonra uygula
function hostResolve(byIdx){
  const isBang = resolveOutcome(byIdx);
  send({t:'shot', by:byIdx, bang:isBang});
  doShot(byIdx, isBang);
}
function playerPull(){
  if (!myTurn()) return;
  if (mode === 'online') {
    if (isHost) hostResolve(myIndex);
    else { busy = true; updateUI(); send({t:'pull', by:myIndex}); showToast('Ev sahibine iletildi…', 1200); }
  } else doShot(current, resolveOutcome(current));
}
$('pullBtn').onclick = playerPull;
$('spinBtn').onclick = () => { if (myTurn()) { animateSpin(1000); beep(900,.05,.12); if (mode==='online') send({t:'spin',by:myIndex}); showToast('Silindir çevrildi! Şans yenilendi 🌀',1500); } };

function maybeBot(){
  if (started && winner===null && !busy && mode !== 'online' && players[current]?.bot) {
    setTimeout(() => {
      if (!started || winner!==null || busy || !players[current]?.bot) return;
      if (Math.random() < 0.35) { animateSpin(800); setTimeout(()=>doShot(current, resolveOutcome(current)), 950); }
      else doShot(current, resolveOutcome(current));
    }, 1100);
  }
}

// ---------- baslatma ----------
function startGame(list){
  players = list.map(p => ({name:p.name, alive:true, bot:!!p.bot}));
  current = 0; winner = null; busy = false; started = true;
  updateUI(); showToast(`Oyun başladı! İlk sıra ${players[0].name}'de 🔫`, 2800);
  animateSpin(900); maybeBot();
}
function collectLocal(){
  const names = $('localNames').value.split('\n').map(s=>s.trim()).filter(Boolean).slice(0,12);
  let list = names.map(n => ({name:n}));
  if ($('botsFill').checked) {
    let i = 0;
    while (list.length < 6 && i < BOT_NAMES.length) list.push({name:BOT_NAMES[i++], bot:true});
  }
  return list;
}
function collectBots(){
  const mine = $('myName').value.trim() || 'Sen';
  const n = parseInt($('botCount').value, 10) || 5;
  const list = [{name:mine}];
  for (let i = 0; i < n && i < BOT_NAMES.length; i++) list.push({name:BOT_NAMES[i], bot:true});
  return list;
}
$('startBtn').onclick = () => {
  if (mode === 'online') { showToast('Online modda oyunu ev sahibi başlatır (Oda Kur → oyuncu topla → Başlat).', 3200); return; }
  const list = mode === 'bots' ? collectBots() : collectLocal();
  if (list.length < 2) { showToast('En az 2 oyuncu gerekli!', 2200); return; }
  startGame(list);
};

// ---------- online (host otoriter) ----------
function send(obj){ if (ws && ws.readyState === 1) ws.send(JSON.stringify(obj)); }
function sendState(){
  send({t:'state', players:players.map(p=>({name:p.name,alive:p.alive,bot:p.bot})), current, winner});
}
function applyState(s){
  players = s.players; current = s.current; winner = s.winner; started = true; busy = false;
  updateUI();
}
function connectWS(url){
  try { ws = new WebSocket(url); } catch(e){ showToast('Sunucu adresi geçersiz.', 2800); return; }
  ws.onopen = () => showToast('Sunucuya bağlanıldı.', 1600);
  ws.onerror = () => showToast('Sunucuya bağlanılamadı. Adresi kontrol et.', 3600);
  ws.onmessage = ev => {
    let m; try { m = JSON.parse(ev.data); } catch(e){ return; }
    if (m.t === 'joined') {
      roomCode = m.room; myIndex = m.role; isHost = (m.role === 0);
      if (isHost) peers.set(0, $('myName').value.trim() || 'Ev Sahibi');
      $('roomInfo').textContent = `Oda: ${m.room} (sen: ${m.role + 1}. oyuncu)`;
      const btn = $('onlineStartBtn');
      btn.classList.toggle('hidden', !isHost);
      btn.disabled = !(isHost && peers.size >= 1);
      showToast(isHost ? `Oda kuruldu: ${m.room} — arkadaşların katılsın, sonra Başlat'a bas.` : 'Odaya katıldın! Ev sahibinin başlatmasını bekle.', 3200);
    }
    if (m.t === 'peer-joined') {
      peers.set(m.role, m.name || ('Oyuncu ' + (m.role + 1)));
      if (isHost) {
        const btn = $('onlineStartBtn');
        btn.disabled = peers.size < 2;
        showToast(`${m.name} katıldı (${peers.size} oyuncu)`, 2000);
      }
    }
    if (m.t === 'peer-left') {
      const leftRole = m.role;
      peers.delete(leftRole);
      busy = false;
      if (mode === 'online' && started && !isHost && leftRole === 0) {
        // Ev sahibi ayrildi: konuk oyunu guvenle sifirla (kilitli kalma yok)
        started = false; winner = null; players = []; current = 0;
        showToast('Ev sahibi ayrıldı — oyun sıfırlandı. Yeni oda kurabilirsin.', 4000);
      } else if (mode === 'online' && started && isHost && players[leftRole]) {
        // Host tarafi: ayrilan oyuncuyu dusur, sirayi ve kazanan durumunu guncelle
        players[leftRole].alive = false;
        const aliveNow = alivePlayers();
        if (aliveNow.length === 1) {
          winner = players.indexOf(aliveNow[0]);
          showToast(`${m.name || 'Bir oyuncu'} ayrıldı. 🏆 ${players[winner].name} kazandı!`, 4000);
        } else {
          if (current === leftRole) current = nextAlive(leftRole);
          showToast(`${m.name || 'Bir oyuncu'} ayrıldı.`, 2400);
        }
        sendState();
      } else {
        showToast(`${m.name || 'Bir oyuncu'} ayrıldı.`, 2400);
      }
      updateUI();
      const btn = $('onlineStartBtn'); if (isHost) btn.disabled = peers.size < 2;
    }
    if (m.t === 'start') {
      players = m.players.map(p => ({name:p.name, alive:true, bot:!!p.bot}));
      current = 0; winner = null; busy = false; started = true;
      updateUI(); animateSpin(900);
      showToast(`Oyun başladı! İlk sıra ${players[0].name}'de`, 2800);
    }
    if (m.t === 'spin') animateSpin(900);
    if (m.t === 'pull' && isHost) { if (started && winner===null && !busy && current === m.by) hostResolve(m.by); }
    if (m.t === 'shot' && !isHost) {
      busy = true; updateUI();
      animateSpin(850);
      setTimeout(() => shotFx(m.bang), 900);
      // gercek durum host'un state mesajiyla gelecek
    }
    if (m.t === 'state') applyState(m);
    if (m.t === 'error') showToast(m.message || 'Hata', 3000);
  };
}
$('createRoomBtn').onclick = () => {
  const url = $('serverUrl').value.trim() || localStorage.getItem('oyunServer') || '';
  if (!url) { showToast('Önce online sunucu adresini gir (bilardo server wss adresi).', 3600); return; }
  localStorage.setItem('oyunServer', url);
  peers = new Map();
  connectWS(url);
  setTimeout(()=>{ if (ws && ws.readyState === 1) send({t:'create', name:$('myName').value.trim() || 'Ev Sahibi'}); }, 250);
};
$('joinRoomBtn').onclick = () => {
  const url = $('serverUrl').value.trim() || localStorage.getItem('oyunServer') || '';
  const code = $('roomCode').value.trim().toUpperCase();
  if (!url) { showToast('Önce online sunucu adresini gir.', 3000); return; }
  if (code.length < 4) { showToast('Geçerli oda kodu gir.', 2200); return; }
  localStorage.setItem('oyunServer', url);
  connectWS(url);
  setTimeout(()=>{ if (ws && ws.readyState === 1) send({t:'join', room:code, name:$('myName').value.trim() || 'Oyuncu'}); }, 250);
};
$('onlineStartBtn').onclick = () => {
  if (!isHost || peers.size < 2) return;
  const list = [...peers.entries()].sort((a,b)=>a[0]-b[0]).map(([,name]) => ({name}));
  send({t:'start', players:list});
  players = list.map(p => ({name:p.name, alive:true, bot:false}));
  current = 0; winner = null; busy = false; started = true;
  updateUI(); animateSpin(900);
  showToast(`Oyun başladı! İlk sıra ${players[0].name}'de`, 2800);
};
$('shareBtn').onclick = async () => {
  const url = location.origin + location.pathname + (roomCode ? `?room=${roomCode}` : '');
  try { if (navigator.share) { await navigator.share({title:'Rus Ruleti Partisi', url}); return; } throw 0; }
  catch(e){ try { await navigator.clipboard.writeText(url); showToast('Davet linki kopyalandı 🔗', 2200); } catch(_){ showToast(url, 5000); } }
};

// ---------- mod ----------
$('modeSel').onchange = e => {
  mode = e.target.value;
  $('localRow').classList.toggle('hidden-row', mode !== 'local');
  $('botsRow').classList.toggle('hidden-row', mode !== 'bots');
  $('onlineRow').classList.toggle('hidden-row', mode !== 'online');
  $('startBtn').style.display = mode === 'online' ? 'none' : '';
  if (mode === 'online') $('serverUrl').value = localStorage.getItem('oyunServer') || $('serverUrl').value;
  players = []; started = false; winner = null; busy = false; updateUI();
};

// ---------- dongu ----------
function resize(){
  const w = canvas.clientWidth || canvas.parentElement.clientWidth, h = w * 0.625;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
}
addEventListener('resize', resize);
let last = performance.now(), gunBaseY = -0.35;
function animate(now){
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  const t = now / 1000;
  if (spinPart) spinPart.rotation.x -= spinning > 0 ? 14 * dt * (0.3 + spinning) : 0;
  if (spinning > 0) spinning = Math.max(0, spinning - dt);
  gun.rotation.y = gunBaseY + Math.sin(t * 0.6) * 0.12;
  if (kick > 0) { kick = Math.max(0, kick - dt * 2.2); gun.rotation.z = -kick * 0.16; } else gun.rotation.z = 0;
  flash.material.opacity = Math.max(0, flash.material.opacity - dt * 4);
  if (flash.material.opacity <= 0) flash.visible = false;
  flashLight.intensity = Math.max(0, flashLight.intensity - dt * 120);
  renderer.render(scene, camera);
}

// baslangic
$('serverUrl').value = localStorage.getItem('oyunServer') || '';
const qRoom = new URLSearchParams(location.search).get('room');
if (qRoom) { $('roomCode').value = qRoom; $('modeSel').value = 'online'; $('modeSel').dispatchEvent(new Event('change')); showToast('Oda kodu hazır: ' + qRoom + ' — Katıl\'a bas!', 3800); }
updateUI(); resize(); requestAnimationFrame(animate); setTimeout(resize, 300);

// test kancasi
window.__rulet = {state:() => ({started, current, winner, alive:alivePlayers().length, players:players.map(p=>p.name + (p.alive?'':'💀'))}), start:() => $('startBtn').click(), pull:() => $('pullBtn').click(), spinRot:() => spinPart ? spinPart.rotation.x : null};
