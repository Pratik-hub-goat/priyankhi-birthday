/* ===== CONFIG – edit here ===== */
const NAME = "Priyankhi";
const AGE = 15;
/* ============================== */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

/* ---------- Background: butterflies + sparkles ---------- */
const bg = $('#bg'), bx = bg.getContext('2d');
let W, H;
function resize(){ W = bg.width = innerWidth; H = bg.height = innerHeight; const c = $('#confetti'); c.width = W; c.height = H; }
addEventListener('resize', resize); resize();
const cols = ['#ff8fbf','#c9a8ff','#ffd1e6','#e0334f','#b79cf0','#ffc2a8'];
const flies = Array.from({length: 16}, () => ({x: Math.random()*W, y: Math.random()*H, a: Math.random()*6.28, s: .6+Math.random()*1.1, p: Math.random()*6, c: cols[Math.random()*cols.length|0], z: 10+Math.random()*14}));
const sparks = Array.from({length: 45}, () => ({x: Math.random()*W, y: Math.random()*H, r: 2+Math.random()*5, p: Math.random()*6, v: .3+Math.random()*.7}));
function star(x, y, r, a){ bx.save(); bx.globalAlpha = a; bx.fillStyle = '#fff'; bx.shadowColor = '#ffb7d5'; bx.shadowBlur = 12; bx.translate(x, y); bx.beginPath();
  for(let i = 0; i < 8; i++){ const rr = i%2 ? r*.25 : r; bx.lineTo(Math.cos(i*Math.PI/4)*rr, Math.sin(i*Math.PI/4)*rr); } bx.fill(); bx.restore(); }
function butterfly(f, t){
  const flap = Math.abs(Math.sin(t*.008*f.s + f.p));
  bx.save(); bx.translate(f.x, f.y); bx.rotate(f.a + Math.PI/2); bx.fillStyle = f.c; bx.shadowColor = f.c; bx.shadowBlur = 10; bx.globalAlpha = .85;
  for(const d of [-1, 1]){
    bx.save(); bx.scale(d*(.25+.75*flap), 1);
    bx.beginPath(); bx.ellipse(f.z*.7, -f.z*.4, f.z*.75, f.z*.5, -.5, 0, 7); bx.fill();
    bx.beginPath(); bx.ellipse(f.z*.5, f.z*.5, f.z*.5, f.z*.38, .6, 0, 7); bx.fill(); bx.restore();
  }
  bx.fillStyle = '#6a3a5a'; bx.fillRect(-1.5, -f.z*.6, 3, f.z*1.2); bx.restore();
}
function loop(t){
  bx.clearRect(0, 0, W, H);
  sparks.forEach(s => { s.y -= s.v*.3; if(s.y < -10){ s.y = H+10; s.x = Math.random()*W; } star(s.x, s.y, s.r, .35+.65*Math.abs(Math.sin(t*.002+s.p))); });
  flies.forEach(f => { f.a += (Math.random()-.5)*.12; f.x += Math.cos(f.a)*f.s; f.y += Math.sin(f.a)*f.s - .15;
    if(f.x < -30) f.x = W+30; if(f.x > W+30) f.x = -30; if(f.y < -30) f.y = H+30; if(f.y > H+30) f.y = -30; butterfly(f, t); });
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

/* ---------- Music: synthesized music-box "Happy Birthday" ---------- */
let ac, master, playing = false, loopTimer;
const N = {C4:261.63,D4:293.66,E4:329.63,F4:349.23,G4:392,A4:440,B4:493.88,C5:523.25,D5:587.33,E5:659.25,F5:698.46,G5:783.99};
const tune = [['G4',.75],['G4',.25],['A4',1],['G4',1],['C5',1],['B4',2],['G4',.75],['G4',.25],['A4',1],['G4',1],['D5',1],['C5',2],
  ['G4',.75],['G4',.25],['G5',1],['E5',1],['C5',1],['B4',1],['A4',2],['F5',.75],['F5',.25],['E5',1],['C5',1],['D5',1],['C5',2.5]];
function tone(f, t, d, vol){
  [[1,'sine',vol],[2,'triangle',vol*.35],[3,'sine',vol*.12]].forEach(([m, type, v]) => {
    const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f*m;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t+.012); g.gain.exponentialRampToValueAtTime(.0008, t+d+.9);
    o.connect(g); g.connect(master); o.start(t); o.stop(t+d+1);
  });
}
function playSong(){
  if(!playing) return; const beat = .55; let t = ac.currentTime+.1;
  tune.forEach(([n, b]) => { tone(N[n], t, b*beat, .16); tone(N[n]/2, t, b*beat, .05); t += b*beat; });
  [[N.C4,0],[N.F4,8],[N.C4,12],[N.G4,16],[N.C4,20]].forEach(([f, off]) => tone(f/2, ac.currentTime+.1+off*beat, 3*beat, .05));
  loopTimer = setTimeout(playSong, (t-ac.currentTime+2)*1000);
}
function initAudio(){
  ac = new (window.AudioContext || window.webkitAudioContext)(); master = ac.createGain(); master.gain.value = .9;
  const dl = ac.createDelay(); dl.delayTime.value = .28; const fb = ac.createGain(); fb.gain.value = .35; const wet = ac.createGain(); wet.gain.value = .4;
  master.connect(ac.destination); master.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(wet); wet.connect(ac.destination);
}
function music(on){ if(!ac) initAudio(); if(ac.state === 'suspended') ac.resume(); playing = on; clearTimeout(loopTimer);
  $('#musicBtn').classList.toggle('off', !on); if(on) playSong(); }
$('#musicBtn').onclick = () => music(!playing);
/* Optional: to use your own file instead, add <audio src="music.mp3" loop> and play it here. */

function sing(){
  if(!('speechSynthesis' in window)) return; speechSynthesis.cancel();
  ['Happy birthday to you','Happy birthday to you','Happy birthday dear '+NAME,'Happy birthday to you'].forEach((l, i) => {
    const u = new SpeechSynthesisUtterance(l); u.rate = .7; u.pitch = 1.7+(i===2?.2:0); u.volume = 1;
    const v = speechSynthesis.getVoices().find(v => /female|zira|samantha|google uk english female|google us english/i.test(v.name)); if(v) u.voice = v;
    speechSynthesis.speak(u);
  });
}

/* ---------- Screen flow ---------- */
let cur = 0;
function show(i){
  $$('.screen').forEach((s, k) => s.classList.toggle('active', k === i)); cur = i;
  if(i === 1) startReveal(); else stopLollies();
  if(i === 4) startGame(); else clearInterval(gameTimer);
  if(i === 5) finale();
}
$('#enterBtn').onclick = () => { music(true); $('#musicBtn').classList.remove('hidden'); $('#frame').classList.remove('hidden'); show(1); };
$$('[data-next]').forEach(b => b.onclick = () => show(cur+1));

/* ---------- Reveal + lollipops (only here) ---------- */
let lolTimer;
function letters(el, text, delay){ el.innerHTML = [...text].map((c, i) => `<span style="animation-delay:${delay+i*.14}s">${c}</span>`).join(''); }
function startReveal(){
  letters($('#nameEl'), NAME, .6); $('#ageEl').textContent = AGE;
  const L = $('#lollies'); const em = ['🍭','🍭','🍬','🍭'];
  clearInterval(lolTimer);
  lolTimer = setInterval(() => { const e = document.createElement('div'); e.className = 'lolly'; e.textContent = em[Math.random()*em.length|0];
    e.style.left = Math.random()*100+'vw'; e.style.fontSize = 22+Math.random()*26+'px'; e.style.animationDuration = 4+Math.random()*4+'s'; L.appendChild(e); setTimeout(() => e.remove(), 8500); }, 260);
}
function stopLollies(){ clearInterval(lolTimer); }

/* ---------- Cake ---------- */
let blown = 0;
$$('.candle').forEach(c => c.onclick = () => {
  if(c.classList.contains('out')) return; c.classList.add('out'); blown++; burst(c.getBoundingClientRect().left+7, c.getBoundingClientRect().top, 20);
  if(blown === 3){ $('#msg2').textContent = 'Wish made! 🌟'; burst(W/2, H/2, 160); $('#cakeNext').classList.remove('hidden'); }
});

/* ---------- Gift ---------- */
$('#box').onclick = function(){
  this.classList.add('open'); $('#giftHint').textContent = ''; burst(W/2, H*.6, 120);
  setTimeout(() => $('#scarfWrap').classList.add('show'), 100); setTimeout(() => $('#giftNext').classList.remove('hidden'), 2200);
};

/* ---------- Mini game ---------- */
let gameTimer, score = 0;
function startGame(){
  score = 0; $('#score').textContent = 0; $('#gameNext').classList.add('hidden'); const a = $('#arena'); a.innerHTML = '';
  clearInterval(gameTimer);
  gameTimer = setInterval(() => {
    const s = document.createElement('div'); s.className = 'star'; s.textContent = ['✨','⭐','💖','🦋'][Math.random()*4|0];
    s.style.left = Math.random()*(a.clientWidth-50)+'px'; s.style.top = Math.random()*(a.clientHeight-50)+'px';
    s.onpointerdown = () => { s.remove(); score++; $('#score').textContent = Math.min(score, 10); const r = s.getBoundingClientRect(); burst(r.left+20, r.top+20, 10);
      if(score >= 10){ clearInterval(gameTimer); a.innerHTML = '<p class="msg" style="margin:40% auto 0">You did it! 🎉</p>'; $('#gameNext').classList.remove('hidden'); } };
    a.appendChild(s); setTimeout(() => s.remove(), 2400);
  }, 650);
}

/* ---------- Confetti ---------- */
const cx = $('#confetti').getContext('2d'); let parts = [], running = false;
function burst(x, y, n){
  for(let i = 0; i < n; i++) parts.push({x, y, vx: (Math.random()-.5)*10, vy: -Math.random()*10-2, g: .22, r: 3+Math.random()*5, c: cols[Math.random()*cols.length|0], a: Math.random()*6, va: (Math.random()-.5)*.3, life: 110+Math.random()*60});
  if(!running){ running = true; draw(); }
}
function draw(){
  cx.clearRect(0, 0, W, H);
  parts = parts.filter(p => p.life-- > 0 && p.y < H+20);
  parts.forEach(p => { p.vy += p.g; p.x += p.vx; p.y += p.vy; p.a += p.va; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.fillStyle = p.c; cx.globalAlpha = Math.min(1, p.life/40); cx.fillRect(-p.r, -p.r/2, p.r*2, p.r); cx.restore(); });
  if(parts.length) requestAnimationFrame(draw); else { running = false; cx.clearRect(0, 0, W, H); }
}

/* ---------- Finale ---------- */
function finale(){
  letters($('#nameEl2'), NAME, .5); let k = 0;
  const t = setInterval(() => { burst(Math.random()*W, H*.3, 70); if(++k > 6) clearInterval(t); }, 500);
}
$('#againBtn').onclick = () => { burst(W*.2, H, 90); burst(W*.8, H, 90); burst(W/2, H*.4, 120); };
$('#singBtn').onclick = sing;

/* ===== MUSIC STOP FIX (paste at end of script.js) ===== */
let bus = null, oscs = [];

function tone(f, t, d, vol){
  if(!bus) return;
  [[1,'sine',vol],[2,'triangle',vol*.35],[3,'sine',vol*.12]].forEach(([m, type, v]) => {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.value = f*m;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(v, t+.012);
    g.gain.exponentialRampToValueAtTime(.0008, t+d+.9);
    o.connect(g); g.connect(bus);
    o.onended = () => { oscs = oscs.filter(x => x !== o); };
    oscs.push(o); o.start(t); o.stop(t+d+1);
  });
}

function playSong(){
  if(!playing) return;
  const beat = .55; let t = ac.currentTime + .1;
  tune.forEach(([n, b]) => { tone(N[n], t, b*beat, .16); tone(N[n]/2, t, b*beat, .05); t += b*beat; });
  [[N.C4,0],[N.F4,8],[N.C4,12],[N.G4,16],[N.C4,20]].forEach(([f, off]) => tone(f/2, ac.currentTime + .1 + off*beat, 3*beat, .05));
  loopTimer = setTimeout(playSong, (t - ac.currentTime + 2) * 1000);
}

function music(on){
  if(!ac) initAudio();
  if(ac.state === 'suspended') ac.resume();
  clearTimeout(loopTimer);
  playing = on;
  $('#musicBtn').classList.toggle('off', !on);
  if(on){
    bus = ac.createGain(); bus.connect(master);
    playSong();
  } else {
    if('speechSynthesis' in window) speechSynthesis.cancel();
    if(bus){
      const b = bus; bus = null;
      b.gain.setTargetAtTime(0, ac.currentTime, .05);
      oscs.forEach(o => { try{ o.stop(); }catch(e){} });
      oscs = [];
      setTimeout(() => b.disconnect(), 400);
    }
  }
}
/* ===== END FIX ===== */
