/* ================================================================
   PIXELOVE CONSOLE — script.js
   State Machine + Mini Game + Animations
   ================================================================ */

'use strict';

/* ══════════════════════════════════════════════════════════════
   STATIC DATA
══════════════════════════════════════════════════════════════ */
const GALLERY = [
  { img: 'assets/img/1.jpg', emoji: '📸', caption: 'Senyum kamu bikin hari lebih cerah ☀️' },
  { img: 'assets/img/2.jpg', emoji: '✨', caption: 'Tatapan yang selalu bikin salah tingkah' },
  { img: 'assets/img/3.jpg', emoji: '🌸', caption: 'Cantiknya nggak pernah luntur' },
  { img: 'assets/img/4.jpg', emoji: '💖', caption: 'Selalu bersinar di mana pun berada' },
  { img: 'assets/img/5.jpg', emoji: '🦋', caption: 'Seperti kupu-kupu yang indah' },
  { img: 'assets/img/6.jpg', emoji: '🌟', caption: 'Bintang paling terang di malam hari' },
  { img: 'assets/img/7.jpg', emoji: '🌿', caption: 'Tumbuh bersama dalam setiap langkah hidup' },
  { img: 'assets/img/8.jpg', emoji: '🎀', caption: 'Momen manis yang selalu kuingat' },
  { img: 'assets/img/9.jpg', emoji: '🎈', caption: 'Merayakan hari bahagia bersamamu' },
  { img: 'assets/img/10.jpg', emoji: '💕', caption: 'Untuk selamanya, hanya kamu' }
];

const MOOD_PAGES = [
  {
    icon: '💝', title: 'Untuk Syifa',
    text: 'Kamu adalah seseorang yang membuat aku percaya bahwa hal-hal indah itu nyata. Terima kasih sudah hadir dan menjadi bagian dari ceritaku.',
  },
  {
    icon: '🌟', title: 'Kebangganku',
    text: 'Aku bangga melihat kamu bertumbuh setiap harinya. Setiap usahamu, setiap langkahmu — semuanya membuatku kagum, Syifa.',
  },
  {
    icon: '🌸', title: 'Kamu Kuat',
    text: 'Di hari-hari yang terasa berat, ingatlah: kamu sudah melewati banyak hal yang kamu pikir tidak bisa kamu lewati. Dan kamu selalu berhasil.',
  },
  {
    icon: '✨', title: 'Selalu Ada',
    text: 'Apapun yang terjadi, kamu tidak sendirian. Aku selalu di sini — untuk merayakan setiap kebahagiaan dan menemanimu di kala sedih.',
  },
  {
    icon: '💌', title: 'Pesan Kecil',
    text: 'Teruslah bermimpi besar, Syifa. Dunia ini lebih berwarna karena ada kamu. Tetap semangat, tetap cantik, tetap jadi dirimu! 🎉',
  },
];

const PLAYLIST = [
  { title: 'Birds of a Feather', artist: 'Billie Eilish', mood: '💕', src: 'audio/birds-of-a-feather-billie-ellish.mp3', desc: 'Untuk kamu yang selalu ada di pikiranku' },
  { title: 'Heat Waves', artist: 'Glass Animals', mood: '🌹', src: 'audio/heat-waves-glass-animals.mp3', desc: 'Karena kamu memang sempurna di mataku' },
  { title: 'Love Me Not', artist: 'Ravyn Lenae', mood: '🌿', src: 'audio/love-me-not-ravyn-lenae.mp3', desc: 'Janji yang selalu ingin kutepati' },
  { title: 'The Fate of Ophelia', artist: 'Taylor Swift', mood: '💛', src: 'audio/the-fate-of-ophelia-taylor-swift.mp3', desc: 'Berharap satu hati bersamamu selamanya' },
  { title: 'Rewrite The Stars', artist: 'James Arthur', mood: '☀️', src: 'audio/rewrite-the-stars-james-arthur.mp3', desc: 'Karena aku sangat beruntung mengenalmu' },
  { title: 'Love Story', artist: 'Taylor Swift', mood: '🌸', src: 'audio/love-story-taylor-swift.mp3', desc: 'Jika bisa, aku ingin selalu bersamamu' },
  { title: 'Night Changes', artist: 'One Direction', mood: '⭐', src: 'audio/night-changes-one-direction.mp3', desc: 'Satu waktu pun selalu cukup untuk mencintaimu' },
  { title: 'Spring Day', artist: 'BTS', mood: '🍃', src: 'audio/spring-day-bts.mp3', desc: 'Selalu jaga dirimu baik-baik ya, Fa 💚' },
];

const TIMELINE = [
  { date: '...', icon: '💬', event: 'Obrolan Pertama', desc: 'Kata-kata sederhana yang ternyata membekas jauh di dalam hati.' },
  { date: '...', icon: '😊', event: 'Senyum Itu', desc: 'Satu senyum darimu cukup untuk membuat seluruh hariku sempurna.' },
  { date: '...', icon: '💕', event: 'Momen Spesial', desc: 'Di sinilah aku sadar, kamu bukan orang biasa — kamu istimewa.' },
  { date: '...', icon: '🎉', event: 'Hari-Hari Kita', desc: 'Setiap momen bersamamu adalah kenangan yang ingin selalu kupegang erat.' },
  { date: 'Sekarang', icon: '🚀', event: 'Perjalanan Kita', desc: 'Masih banyak momen indah yang menunggu untuk kita ciptakan bersama.' },
  { date: 'Nanti', icon: '✨', event: 'Masa Depan', desc: 'Apapun yang terjadi, aku yakin perjalanan kita akan selalu bermakna dan indah.' },
];

const APPS = [
  { id: 'gallery', icon: '📸', label: 'Galeri', color: '#ff6b8e', rgb: '255,107,142' },
  { id: 'mood', icon: '💌', label: 'Untuk Syifa', color: '#a88fff', rgb: '168,143,255' },
  { id: 'game', icon: '🎮', label: 'Mini Game', color: '#ff4757', rgb: '255,71,87' },
  { id: 'playlist', icon: '🎵', label: 'Playlist', color: '#2ed573', rgb: '46,213,115' },
  { id: 'timeline', icon: '🌟', label: 'Moment Kita', color: '#ffd32a', rgb: '255,211,42' },
  { id: 'surprise', icon: '🎁', label: 'Surprise', color: '#ff6b35', rgb: '255,107,53' },
];

const SECRET_CODE = '150226';

/* ══════════════════════════════════════════════════════════════
   AUDIO PLAYER  (HTML5 Audio + Web Audio API AnalyserNode)
   Playlist songs: audio/01.mp3 … audio/08.mp3
   Ambient track:  audio/ambient.mp3
══════════════════════════════════════════════════════════════ */
class AudioPlayer {
  constructor() {
    this._el = new Audio();
    this._actx = null;
    this._analyser = null;
    this._srcNode = null;
    this._raf = null;
    this.isPlaying = false;
    this.trackIdx = -1;
    this.onVisual = null;  // callback(bands[5]) driven by AnalyserNode
    this.onEnded = null;

    this._el.addEventListener('ended', () => {
      this.isPlaying = false;
      cancelAnimationFrame(this._raf);
      if (this.onEnded) this.onEnded();
    });
    this._el.addEventListener('error', () => {
      this.isPlaying = false;
      cancelAnimationFrame(this._raf);
    });
  }

  _boot() {
    if (!this._actx) {
      this._actx = new (window.AudioContext || window.webkitAudioContext)();
      this._analyser = this._actx.createAnalyser();
      this._analyser.fftSize = 64;
      this._analyser.smoothingTimeConstant = 0.82;
      this._el.crossOrigin = 'anonymous';
      this._srcNode = this._actx.createMediaElementSource(this._el);
      this._srcNode.connect(this._analyser);
      this._analyser.connect(this._actx.destination);
    }
    if (this._actx.state === 'suspended') this._actx.resume();
  }

  play(idx, src) {
    this._boot();
    cancelAnimationFrame(this._raf);
    this._el.src = src;
    this._el.currentTime = 0;
    this.trackIdx = idx;
    this._el.play().then(() => {
      this.isPlaying = true;
      this._visualLoop();
    }).catch(err => {
      console.warn('[AudioPlayer] play failed:', err.message);
      this.isPlaying = false;
    });
  }

  pause() {
    this._el.pause();
    this.isPlaying = false;
    cancelAnimationFrame(this._raf);
  }

  resume() {
    if (!this._actx) return;
    this._actx.resume();
    this._el.play().then(() => {
      this.isPlaying = true;
      this._visualLoop();
    }).catch(() => { });
  }

  stop() {
    this._el.pause();
    this._el.currentTime = 0;
    this.isPlaying = false;
    cancelAnimationFrame(this._raf);
    this.trackIdx = -1;
  }

  get progress() {
    const d = this._el.duration;
    return (d && d > 0) ? this._el.currentTime / d : 0;
  }
  get currentTime() { return this._el.currentTime || 0; }
  get duration() { return this._el.duration || 0; }

  _visualLoop() {
    if (!this.isPlaying || !this._analyser) return;
    const buf = new Uint8Array(this._analyser.frequencyBinCount);
    this._analyser.getByteFrequencyData(buf);
    if (this.onVisual) {
      const step = Math.max(1, Math.floor(buf.length / 5));
      const bands = [0, 1, 2, 3, 4].map(i => buf[i * step] / 255);
      this.onVisual(bands);
    }
    this._raf = requestAnimationFrame(() => this._visualLoop());
  }
}

/* Ambient background audio — loops softly while console is open */
class AmbientPlayer {
  constructor(src) {
    this._el = new Audio(src);
    this._el.loop = true;
    this._el.volume = 0.18;
  }
  play() { this._el.play().catch(() => { }); }
  pause() { this._el.pause(); }
  stop() { this._el.pause(); this._el.currentTime = 0; }
  setVolume(v) { this._el.volume = Math.max(0, Math.min(1, v)); }
}

let Ambient = null;  // global instance

/* ══════════════════════════════════════════════════════════════
   STAR FIELD — Landing page canvas
══════════════════════════════════════════════════════════════ */
class StarField {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.stars = [];
    this.raf = null;
    this._onResize = () => this.resize();
    window.addEventListener('resize', this._onResize);
    this.resize();
    for (let i = 0; i < 220; i++) this.addStar();
    this.animate();
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  addStar() {
    this.stars.push({
      x: Math.random() * this.canvas.width,
      y: Math.random() * this.canvas.height,
      r: Math.random() * 1.4 + 0.2,
      speed: Math.random() * 0.25 + 0.06,
      op: Math.random() * 0.7 + 0.2,
      phase: Math.random() * Math.PI * 2,
      freq: Math.random() * 0.018 + 0.007,
      color: Math.random() < 0.08 ? '#e8a8ff' : Math.random() < 0.06 ? '#ffb0cc' : '#ffffff',
    });
  }

  animate() {
    const { ctx, canvas, stars } = this;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const s of stars) {
      s.phase += s.freq;
      const op = s.op * (0.45 + 0.55 * Math.sin(s.phase));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = s.color.replace(')', `,${op})`).replace('rgb', 'rgba') || `rgba(255,255,255,${op})`;
      // simpler:
      ctx.globalAlpha = op;
      ctx.fillStyle = s.color;
      ctx.fill();
      ctx.globalAlpha = 1;
      s.y -= s.speed;
      if (s.y < -2) { s.y = canvas.height; s.x = Math.random() * canvas.width; }
    }
    this.raf = requestAnimationFrame(() => this.animate());
  }

  destroy() {
    cancelAnimationFrame(this.raf);
    window.removeEventListener('resize', this._onResize);
  }
}

/* ══════════════════════════════════════════════════════════════
   PIXEL BG — Console page background canvas
══════════════════════════════════════════════════════════════ */
class PixelBG {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.pts = [];
    this._onResize = () => this.resize();
    window.addEventListener('resize', this._onResize);
    this.resize();
    this.init();
    this.animate();
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  init() {
    const colors = ['#e94560', '#4a9eff', '#2ed573', '#ffd32a', '#a88fff', '#ff6b35'];
    for (let i = 0; i < 55; i++) {
      this.pts.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        sz: (Math.floor(Math.random() * 3) + 1) * 2,
        color: colors[Math.floor(Math.random() * colors.length)],
        speed: Math.random() * 0.4 + 0.08,
        op: Math.random() * 0.3 + 0.05,
      });
    }
  }

  animate() {
    const { ctx, canvas, pts } = this;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of pts) {
      ctx.globalAlpha = p.op;
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, p.sz, p.sz);
      ctx.globalAlpha = 1;
      p.y -= p.speed;
      if (p.y < -p.sz) { p.y = canvas.height; p.x = Math.random() * canvas.width; }
    }
    requestAnimationFrame(() => this.animate());
  }
}

/* ══════════════════════════════════════════════════════════════
   HEART GAME
══════════════════════════════════════════════════════════════ */
class HeartGame {
  constructor(canvas, { onWin, onOver, onScore, onTime }) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.onWin = onWin;
    this.onOver = onOver;
    this.onScore = onScore;
    this.onTime = onTime;
    this.running = false;
    this._bgStars = Array.from({ length: 28 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 0.9 + 0.2,
      op: Math.random() * 0.5 + 0.15,
    }));
    this._click = (e) => this._handleClick(e.clientX, e.clientY);
    this._touch = (e) => { e.preventDefault(); this._handleClick(e.touches[0].clientX, e.touches[0].clientY); };
  }

  reset() {
    this.targets = [];
    this.particles = [];
    this.score = 0;
    this.WIN_SCORE = 15;
    this.timeLeft = 30;
    clearInterval(this._spawnId);
    clearInterval(this._tickId);
    cancelAnimationFrame(this._raf);
  }

  start() {
    this.reset();
    this.running = true;
    this._spawnId = setInterval(() => this._spawn(), 700);
    this._tickId = setInterval(() => {
      this.timeLeft--;
      this.onTime(this.timeLeft);
      if (this.timeLeft <= 0) this._over();
    }, 1000);
    this.canvas.addEventListener('click', this._click);
    this.canvas.addEventListener('touchstart', this._touch, { passive: false });
    this._loop();
  }

  stop() {
    this.running = false;
    clearInterval(this._spawnId);
    clearInterval(this._tickId);
    cancelAnimationFrame(this._raf);
    this.canvas.removeEventListener('click', this._click);
    this.canvas.removeEventListener('touchstart', this._touch);
  }

  _spawn() {
    if (!this.running || this.targets.length > 14) return;
    const emojis = ['💕', '💗', '💖', '💓', '⭐', '✨', '💫', '🌸', '🌟'];
    const sz = 13 + Math.random() * 12;
    const m = sz + 6;
    const w = this.canvas.width;
    const h = this.canvas.height;
    this.targets.push({
      x: m + Math.random() * (w - m * 2),
      y: m + Math.random() * (h - m * 2),
      sz,
      life: 1.0,
      decay: 0.003 + Math.random() * 0.005,
      scale: 0,
      emoji: emojis[Math.floor(Math.random() * emojis.length)],
    });
  }

  _handleClick(cx, cy) {
    if (!this.running) return;
    const rect = this.canvas.getBoundingClientRect();
    const sx = this.canvas.width / rect.width;
    const sy = this.canvas.height / rect.height;
    const x = (cx - rect.left) * sx;
    const y = (cy - rect.top) * sy;

    for (let i = this.targets.length - 1; i >= 0; i--) {
      const t = this.targets[i];
      const dist = Math.hypot(x - t.x, y - t.y);
      if (dist < t.sz + 10) {
        // Burst particles
        for (let j = 0; j < 9; j++) {
          const angle = (j / 9) * Math.PI * 2;
          const spd = 2.5 + Math.random() * 3.5;
          this.particles.push({
            x: t.x, y: t.y,
            vx: Math.cos(angle) * spd,
            vy: Math.sin(angle) * spd,
            life: 1.0,
            color: ['#ff4757', '#ffd32a', '#ff6b8e', '#a88fff'][j % 4],
            r: 1.5 + Math.random() * 2,
          });
        }
        this.targets.splice(i, 1);
        this.score++;
        this.onScore(this.score);
        if (this.score >= this.WIN_SCORE) this._win();
        return;
      }
    }
  }

  _loop() {
    if (!this.running) return;
    this._update();
    this._draw();
    this._raf = requestAnimationFrame(() => this._loop());
  }

  _update() {
    for (let i = this.targets.length - 1; i >= 0; i--) {
      const t = this.targets[i];
      t.scale = Math.min(1, t.scale + 0.07);
      t.life -= t.decay;
      if (t.life <= 0) this.targets.splice(i, 1);
    }
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx; p.y += p.vy;
      p.vx *= 0.93; p.vy *= 0.93;
      p.life -= 0.045;
      if (p.life <= 0) this.particles.splice(i, 1);
    }
  }

  _draw() {
    const { ctx, canvas } = this;
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Background gradient
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#04040e'); bg.addColorStop(1, '#090818');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

    // BG stars
    for (const s of this._bgStars) {
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${s.op})`; ctx.fill();
    }

    // Particles
    for (const p of this.particles) {
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.color; ctx.fill();
      ctx.globalAlpha = 1;
    }

    // Targets
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (const t of this.targets) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, t.life * 1.2);
      ctx.translate(t.x, t.y);
      ctx.scale(t.scale, t.scale);
      ctx.shadowBlur = 12; ctx.shadowColor = 'rgba(233,69,96,.45)';
      ctx.font = `${t.sz * 1.9}px serif`;
      ctx.fillText(t.emoji, 0, 0);
      ctx.restore();
    }

    // Progress bar
    const prog = this.score / this.WIN_SCORE;
    ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.fillRect(0, h - 5, w, 5);
    const bar = ctx.createLinearGradient(0, 0, w * prog, 0);
    bar.addColorStop(0, '#e94560'); bar.addColorStop(1, '#ffd32a');
    ctx.fillStyle = bar; ctx.fillRect(0, h - 5, w * prog, 5);
  }

  _win() { this.stop(); this.onWin(); }
  _over() { this.stop(); this.onOver(); }
}

/* ══════════════════════════════════════════════════════════════
   STATE CONTROLLER
══════════════════════════════════════════════════════════════ */
class StateController {
  constructor() {
    this.state = null;
    this.screenEl = document.getElementById('screen-content');
    this.homeIdx = 0;
    this.galleryIdx = 0;
    this.galleryTmr = null;
    this.moodIdx = 0;
    this.game = null;
    this.playlistIdx = 0;
    this.playingIdx = -1;          // currently playing track index
    this.player = new AudioPlayer();
    this.surpCode = [];
    this._bindButtons();
    this._bindKeyboard();

    // Auto-advance to next track when current ends
    this.player.onEnded = () => {
      const next = this.playingIdx + 1;
      if (next < PLAYLIST.length) {
        this.playingIdx = next;
        this.playlistIdx = next;
        this.player.play(next, PLAYLIST[next].src);
        this.player.onVisual = (b) => this._onVisual(b);
        if (this.state === 'playlist') this._syncPlaylistUI();
      } else {
        this.playingIdx = -1;
        if (this.state === 'playlist') this._syncPlaylistUI();
      }
    };
  }

  _bindButtons() {
    document.querySelectorAll('[data-btn]').forEach(btn => {
      btn.addEventListener('click', () => this._handleInput(btn.dataset.btn));
    });
  }

  _bindKeyboard() {
    document.addEventListener('keydown', e => {
      const map = {
        ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right',
        z: 'a', x: 'b', a: 'x', s: 'y',
        Enter: 'a', Backspace: 'b', h: 'home',
      };
      const action = map[e.key];
      if (action) { e.preventDefault(); this._handleInput(action); }
    });
  }

  _transition(newState) {
    this._cleanup();
    this.screenEl.classList.add('scr-out');
    setTimeout(() => {
      this.screenEl.innerHTML = '';
      this.screenEl.classList.remove('scr-out');
      this.state = newState;
      this._render(newState);
      this.screenEl.classList.add('scr-in');
      setTimeout(() => this.screenEl.classList.remove('scr-in'), 320);
    }, 200);
  }

  _cleanup() {
    if (this.galleryTmr) { clearInterval(this.galleryTmr); this.galleryTmr = null; }
    if (this.game) { this.game.stop(); this.game = null; }
    // Pause playlist audio when leaving the screen (keep playingIdx so it survives)
    if (this.state === 'playlist' && this.player.isPlaying) {
      this.player.pause();
    }
  }

  _render(s) {
    switch (s) {
      case 'boot': this._renderBoot(); break;
      case 'home': this._renderHome(); break;
      case 'gallery': this._renderGallery(); break;
      case 'mood': this._renderMood(); break;
      case 'game': this._renderGame(); break;
      case 'playlist': this._renderPlaylist(); break;
      case 'timeline': this._renderTimeline(); break;
      case 'surprise': this._renderSurprise(); break;
    }
  }

  _handleInput(action) {
    if (action === 'home') { this._transition('home'); return; }
    const routeToHome = () => this._transition('home');
    switch (this.state) {
      case 'boot':     /* no input during boot */ break;
      case 'home': this._homeInput(action); break;
      case 'gallery': this._galleryInput(action, routeToHome); break;
      case 'mood': this._moodInput(action, routeToHome); break;
      case 'game': this._gameInput(action, routeToHome); break;
      case 'playlist': this._playlistInput(action, routeToHome); break;
      case 'timeline': this._timelineInput(action, routeToHome); break;
      case 'surprise': this._surpriseInput(action, routeToHome); break;
      default:
        if (action === 'b') routeToHome();
    }
  }

  /* ───────── BOOT ───────── */
  _renderBoot() {
    const lines = [
      { t: 'PIXELOVE OS v1.0', cls: 'cl-accent', delay: 0 },
      { t: 'Initializing...', cls: '', delay: 200 },
      { t: '> Memory check... OK', cls: 'cl-dim', delay: 500 },
      { t: '> Heart module... OK', cls: 'cl-dim', delay: 800 },
      { t: '> Loading memories...', cls: 'cl-dim', delay: 1100 },
      { t: '> love.exe launched ♥', cls: '', delay: 1400 },
      { t: '', cls: '', delay: 1700 },
      { t: '>> DESTINATION: Syifa', cls: 'cl-accent', delay: 1900 },
      { t: '>> SYSTEM READY', cls: 'cl-white', delay: 2200 },
    ];
    this.screenEl.innerHTML = `
      <div class="boot-scr">
        ${lines.map(l =>
      `<div class="boot-line ${l.cls}" style="animation-delay:${l.delay}ms">${l.t}</div>`
    ).join('')}
        <div class="boot-line" style="animation-delay:2400ms"><span class="boot-cursor"></span></div>
      </div>`;
    setTimeout(() => this._transition('home'), 3400);
  }

  /* ───────── HOME ───────── */
  _renderHome() {
    const now = new Date();
    const time = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    const grid = APPS.map((app, i) => `
      <div class="home-app${i === this.homeIdx ? ' selected' : ''}"
           data-i="${i}" style="--app-color:${app.color};--app-rgb:${app.rgb};">
        <div class="app-icon-bg">${app.icon}</div>
        <span class="app-label">${app.label}</span>
      </div>`).join('');

    this.screenEl.innerHTML = `
      <div class="home-scr">
        <div class="home-header">
          <span class="home-greet">Hai, Syifa! 💕</span>
          <span class="home-clock">${time}</span>
        </div>
        <div class="home-grid" id="home-grid">${grid}</div>
        <div class="home-footer">
          <span class="home-hint">
            <span class="hint-key">A</span> Buka &nbsp;
            <span class="hint-key">B</span> Kembali &nbsp;
            ↕↔ Navigasi
          </span>
        </div>
      </div>`;

    this.screenEl.querySelectorAll('[data-i]').forEach(el => {
      el.addEventListener('click', () => {
        this.homeIdx = +el.dataset.i;
        this._openApp(this.homeIdx);
      });
    });
  }

  _homeInput(action) {
    const cols = 3, len = APPS.length;
    let i = this.homeIdx;
    if (action === 'right') i = Math.min(i + 1, len - 1);
    else if (action === 'left') i = Math.max(i - 1, 0);
    else if (action === 'down') i = Math.min(i + cols, len - 1);
    else if (action === 'up') i = Math.max(i - cols, 0);
    else if (action === 'a') { this._openApp(this.homeIdx); return; }
    this.homeIdx = i;
    // Fast update: just swap selected class
    this.screenEl.querySelectorAll('.home-app').forEach((el, idx) => {
      el.classList.toggle('selected', idx === this.homeIdx);
      if (idx === this.homeIdx) {
        el.style.setProperty('--app-color', APPS[idx].color);
        el.style.setProperty('--app-rgb', APPS[idx].rgb);
      }
    });
  }

  _openApp(idx) {
    const app = APPS[idx];
    if (app) this._transition(app.id);
  }

  /* ───────── GALLERY ───────── */
  _renderGallery() {
    this.galleryIdx = 0;
    const slides = GALLERY.map((g, i) => `
      <div class="g-slide${i === 0 ? ' active' : ''}" data-gi="${i}">
        <div class="g-photo">
          <img src="${g.img}?v=2" alt="Foto Syifa" style="width:100%;height:100%;object-fit:cover;border-radius:6px;position:absolute;top:0;left:0;z-index:0;">
          <span style="position:relative;z-index:1;text-shadow:0 2px 4px rgba(0,0,0,0.5);">${g.emoji}</span>
          <span class="g-photo-label" style="position:relative;z-index:1;background:rgba(0,0,0,0.5);padding:2px 6px;border-radius:4px;backdrop-filter:blur(4px);">Foto ${i + 1} / ${GALLERY.length}</span>
        </div>
        <div class="g-caption"><p class="g-caption-text">${g.caption}</p></div>
      </div>`).join('');

    const dots = GALLERY.map((_, i) =>
      `<span class="g-dot${i === 0 ? ' active' : ''}" data-gd="${i}"></span>`).join('');

    this.screenEl.innerHTML = `
      <div class="gallery-scr">
        <div class="gallery-header">
          <span class="gallery-title">📸 GALERI</span>
          <span class="gallery-counter" id="gctr">1 / ${GALLERY.length}</span>
        </div>
        <div class="gallery-slides" id="gslides">${slides}</div>
        <div class="gallery-dots" id="gdots">${dots}</div>
      </div>`;

    this.galleryTmr = setInterval(() => this._advGallery(1), 3200);

    this.screenEl.querySelectorAll('[data-gd]').forEach(d => {
      d.addEventListener('click', () => {
        this.galleryIdx = +d.dataset.gd;
        this._syncGallery();
      });
    });
  }

  _advGallery(dir) {
    this.galleryIdx = (this.galleryIdx + dir + GALLERY.length) % GALLERY.length;
    this._syncGallery();
  }

  _syncGallery() {
    const el = this.screenEl;
    el.querySelectorAll('.g-slide').forEach((s, i) => s.classList.toggle('active', i === this.galleryIdx));
    el.querySelectorAll('.g-dot').forEach((d, i) => d.classList.toggle('active', i === this.galleryIdx));
    const ctr = el.querySelector('#gctr');
    if (ctr) ctr.textContent = `${this.galleryIdx + 1} / ${GALLERY.length}`;
  }

  _galleryInput(action, back) {
    if (action === 'right') this._advGallery(1);
    else if (action === 'left') this._advGallery(-1);
    else if (action === 'b') back();
  }

  /* ───────── MOOD ───────── */
  _renderMood() {
    this.moodIdx = 0;
    const pages = MOOD_PAGES.map((p, i) => `
      <div class="mood-page${i === 0 ? ' active' : ''}" data-mp="${i}">
        <div class="mood-icon">${p.icon}</div>
        <div class="mood-title">${p.title}</div>
        <div class="mood-text">${p.text}</div>
      </div>`).join('');

    const dots = MOOD_PAGES.map((_, i) =>
      `<span class="mood-dot${i === 0 ? ' active' : ''}" data-md="${i}"></span>`).join('');

    const hearts = Array.from({ length: 10 }, (_, i) => `
      <span class="fheart" style="
        left:${5 + Math.random() * 85}%;
        --dur:${3.5 + Math.random() * 4}s;
        --dl:${Math.random() * 4}s;
        --fs:${0.45 + Math.random() * 0.5}rem;">❤️</span>`).join('');

    this.screenEl.innerHTML = `
      <div class="mood-scr">
        <div class="mood-hearts" aria-hidden="true">${hearts}</div>
        <div class="mood-body">${pages}</div>
        <div class="mood-nav">${dots}</div>
      </div>`;

    this.screenEl.querySelectorAll('[data-md]').forEach(d => {
      d.addEventListener('click', () => { this.moodIdx = +d.dataset.md; this._syncMood(); });
    });
  }

  _syncMood() {
    const el = this.screenEl;
    el.querySelectorAll('.mood-page').forEach((p, i) => p.classList.toggle('active', i === this.moodIdx));
    el.querySelectorAll('.mood-dot').forEach((d, i) => d.classList.toggle('active', i === this.moodIdx));
  }

  _moodInput(action, back) {
    if (action === 'right') { this.moodIdx = Math.min(this.moodIdx + 1, MOOD_PAGES.length - 1); this._syncMood(); }
    else if (action === 'left') { this.moodIdx = Math.max(this.moodIdx - 1, 0); this._syncMood(); }
    else if (action === 'b') back();
  }

  /* ───────── GAME ───────── */
  _renderGame() {
    this.screenEl.innerHTML = `
      <div class="game-scr">
        <div class="game-hud">
          <div class="hud-score-wrap">
            <span class="hud-label">POP </span>
            <span class="hud-val" id="g-score">0</span>
            <span class="hud-label"> / 15</span>
          </div>
          <span class="hud-timer" id="g-timer">30</span>
        </div>
        <canvas id="game-canvas"></canvas>

        <!-- Start overlay -->
        <div class="game-overlay" id="ov-start">
          <div class="ov-icon">💖</div>
          <div class="ov-title">CATCH THE HEARTS</div>
          <div class="ov-sub">Pop 15 hati sebelum waktu habis!<br>Klik / ketuk hati untuk menangkapnya 💘</div>
          <button class="ov-btn" id="g-play-btn">▶ MULAI</button>
        </div>

        <!-- Win overlay -->
        <div class="game-overlay hidden" id="ov-win">
          <div class="ov-icon">🎉</div>
          <div class="ov-title">KAMU MENANG!</div>
          <div class="ov-sub">Syifa berhasil menangkap semua hati! 💕<br>Aku bangga sama kamu~</div>
          <button class="ov-btn btn-gold" id="g-prize-btn">🎁 Ambil Hadiah</button>
          <div class="gift-box" id="gift-box">
            <div class="gift-emoji">🧋✨</div>
            <div class="gift-title">HADIAHMU:</div>
            <div class="gift-msg">Dibeliin minuman di FamilyMart! 🥤<br><br>Dan yang paling penting —<br><em>tetap semangat menjalani hari ya, Syifa! Kamu bisa! 💪</em></div>
          </div>
        </div>

        <!-- Game over overlay -->
        <div class="game-overlay hidden" id="ov-over">
          <div class="ov-icon">💔</div>
          <div class="ov-title">WAKTU HABIS!</div>
          <div class="ov-sub">Yah, hampir berhasil! Coba lagi dong 😊</div>
          <button class="ov-btn" id="g-retry-btn">🔄 COBA LAGI</button>
        </div>
      </div>`;

    /* Size canvas */
    const scrEl = this.screenEl.querySelector('.game-scr');
    const hudEl = this.screenEl.querySelector('.game-hud');
    const canvas = this.screenEl.querySelector('#game-canvas');
    canvas.width = scrEl.clientWidth || 280;
    canvas.height = (scrEl.clientHeight || 210) - (hudEl.clientHeight || 22);

    /* Init game */
    this.game = new HeartGame(canvas, {
      onWin: () => { const ov = document.getElementById('ov-win'); if (ov) ov.classList.remove('hidden'); },
      onOver: () => { const ov = document.getElementById('ov-over'); if (ov) ov.classList.remove('hidden'); },
      onScore: v => { const el = document.getElementById('g-score'); if (el) el.textContent = v; },
      onTime: v => {
        const el = document.getElementById('g-timer');
        if (el) { el.textContent = v; el.classList.toggle('urgent', v <= 8); }
      },
    });

    /* Button listeners */
    const $ = id => this.screenEl.querySelector(id);
    $('#g-play-btn')?.addEventListener('click', () => { $('#ov-start').classList.add('hidden'); this.game.start(); });
    $('#g-retry-btn')?.addEventListener('click', () => { $('#ov-over').classList.add('hidden'); this.game.start(); });
    $('#g-prize-btn')?.addEventListener('click', () => {
      const gb = document.getElementById('gift-box');
      if (gb) { gb.classList.add('visible'); $('#g-prize-btn').style.display = 'none'; }
    });
  }

  _gameInput(action, back) {
    if (action === 'a') {
      const ov = this.screenEl.querySelector('#ov-start');
      if (ov && !ov.classList.contains('hidden')) {
        ov.classList.add('hidden');
        if (this.game) this.game.start();
      }
    } else if (action === 'b') {
      if (this.game) this.game.stop();
      back();
    } else if (action === 'start') {
      /* pause placeholder */
    }
  }

  /* ───────── PLAYLIST ───────── */
  _renderPlaylist() {
    this.playlistIdx = this.playingIdx >= 0 ? this.playingIdx : 0;
    const isPlaying = this.player.isPlaying;
    const curTrack = this.playingIdx >= 0 ? PLAYLIST[this.playingIdx] : null;

    const items = PLAYLIST.map((t, i) => `
      <div class="p-item${i === this.playlistIdx ? ' selected' : ''}${(i === this.playingIdx && isPlaying) ? ' playing' : ''}" data-pi="${i}">
        <span class="p-num">${(i === this.playingIdx && isPlaying) ? '▶' : (i + 1)}</span>
        <div class="p-info">
          <div class="p-title">${t.title}</div>
          <div class="p-artist">${t.artist}</div>
        </div>
        <span class="p-mood">${t.mood}</span>
      </div>`).join('');

    this.screenEl.innerHTML = `
      <div class="playlist-scr">
        <div class="playlist-head">
          <div class="playlist-head-title">🎵 PLAYLIST SYIFA</div>
          <div class="playlist-head-sub">Lagu-lagu yang cocok buat kamu 🎧</div>
        </div>
        <div class="playlist-list" id="plist">${items}</div>
        <div class="playlist-now">
          <div class="wave-bars" id="wave-bars">
            <span class="w-bar" style="--h:5px;--spd:.38s"></span>
            <span class="w-bar" style="--h:9px;--spd:.55s"></span>
            <span class="w-bar" style="--h:7px;--spd:.44s"></span>
            <span class="w-bar" style="--h:11px;--spd:.32s"></span>
            <span class="w-bar" style="--h:6px;--spd:.62s"></span>
          </div>
          <span class="now-text" id="now-text">← Pilih lagu (klik / A)</span>
        </div>
      </div>`;

    this.screenEl.querySelectorAll('[data-pi]').forEach(el => {
      el.addEventListener('click', () => {
        this.playlistIdx = +el.dataset.pi;
        this._playlistInput('a');
      });
    });
  }

  _syncPlaylistUI() {
    this._renderPlaylist(); // re-render to update playing icons
  }

  _syncPlaylist() {
    const el = this.screenEl;
    el.querySelectorAll('.p-item').forEach((p, i) => p.classList.toggle('selected', i === this.playlistIdx));
    const sel = el.querySelector(`.p-item[data-pi="${this.playlistIdx}"]`);
    sel?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    const t = PLAYLIST[this.playlistIdx];
    const nt = el.querySelector('#now-text');
    if (nt && t) nt.textContent = `♪ ${t.title} — ${t.artist}`;
  }

  _playlistInput(action, back) {
    if (action === 'up') { this.playlistIdx = Math.max(0, this.playlistIdx - 1); this._syncPlaylist(); }
    else if (action === 'down') { this.playlistIdx = Math.min(PLAYLIST.length - 1, this.playlistIdx + 1); this._syncPlaylist(); }
    else if (action === 'a') {
      if (this.playingIdx === this.playlistIdx && this.player.isPlaying) {
        this.player.pause();
      } else {
        this.playingIdx = this.playlistIdx;
        this.player.play(this.playingIdx, PLAYLIST[this.playlistIdx].src);
        this.player.onVisual = (b) => this._onVisual(b);
      }
      this._syncPlaylistUI();
    }
    else if (action === 'b') back();
  }

  /* ───────── TIMELINE ───────── */
  _renderTimeline() {
    const items = TIMELINE.map((m, i) => `
      <div class="tl-item" style="animation-delay:${i * 80}ms">
        <div class="tl-line">
          <div class="tl-dot"></div>
          ${i < TIMELINE.length - 1 ? '<div class="tl-connector"></div>' : ''}
        </div>
        <div class="tl-content">
          <div class="tl-date">${m.date}</div>
          <div class="tl-event">${m.icon} ${m.event}</div>
          <div class="tl-desc">${m.desc}</div>
        </div>
      </div>`).join('');

    this.screenEl.innerHTML = `
      <div class="timeline-scr">
        <div class="timeline-head">
          <div class="timeline-head-title">🌟 MOMENT KITA</div>
        </div>
        <div class="timeline-body" id="tlbody">${items}</div>
      </div>`;
  }

  _timelineInput(action, back) {
    const el = document.getElementById('tlbody');
    if (action === 'up') el?.scrollBy({ top: -44, behavior: 'smooth' });
    else if (action === 'down') el?.scrollBy({ top: 44, behavior: 'smooth' });
    else if (action === 'b') back();
  }

  /* ───────── SURPRISE ───────── */
  _renderSurprise() {
    this.surpCode = [];
    const len = SECRET_CODE.length; // 6
    const cells = Array.from({ length: len }, (_, i) =>
      `<div class="code-cell" id="cc${i}">_</div>`).join('');

    const kpNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0, 'OK'];
    const keypad = kpNums.map(k => {
      const cls = (k === '⌫' || k === 'OK') ? ' kp-del' : '';
      return `<button class="kp-btn${cls}" data-k="${k}">${k}</button>`;
    }).join('');

    this.screenEl.innerHTML = `
      <div class="surprise-scr">

        <div class="surp-locked" id="surp-locked">
          <div class="surp-lock-icon">🔐</div>
          <div class="surp-lock-title">KONTEN TERKUNCI</div>
          <div class="surp-lock-sub">Masukkan kode rahasia (${len} digit)</div>
          <div class="code-display">${cells}</div>
          <div class="surp-keypad">${keypad}</div>
          <div class="kp-hint">Hint: tanggal spesial kita 🤫</div>
        </div>

        <div class="surp-unlocked" id="surp-unlocked">
          <div class="surp-stars">✨ 🎁 ✨</div>
          <div class="surp-big">KODE BENAR!</div>
          <div class="surp-msg">
            Syifa Sakinah Sofyan,<br>
            kamu luar biasa dan aku sangat bangga denganmu.<br><br>
            Hari ini kamu berhak mendapatkan:<br>
            <strong style="color:#ffd32a;font-size:1.05em">Apapun yang kamu mau — aku yang bayar! 🎁💕</strong><br><br>
            Terima kasih sudah jadi bagian yang paling indah dari hidupku.<br>
            <em style="color:rgba(255,255,255,.6)">Tetap semangat, tetap cantik, tetap jadi kamu. 🌟</em>
          </div>
          <button class="ov-btn" id="surp-back-btn">← Kembali ke Menu</button>
        </div>

      </div>`;

    this.screenEl.querySelectorAll('[data-k]').forEach(btn => {
      btn.addEventListener('click', () => this._kpInput(btn.dataset.k));
    });
    this.screenEl.querySelector('#surp-back-btn')?.addEventListener('click', () => this._transition('home'));
  }

  _kpInput(k) {
    const len = SECRET_CODE.length;
    if (k === '⌫') {
      this.surpCode.pop();
    } else if (k === 'OK') {
      this._checkCode();
      return;
    } else if (this.surpCode.length < len) {
      this.surpCode.push(k.toString());
    }
    // Sync display
    for (let i = 0; i < len; i++) {
      const cell = document.getElementById(`cc${i}`);
      if (!cell) continue;
      if (i < this.surpCode.length) { cell.textContent = '●'; cell.classList.add('filled'); }
      else { cell.textContent = '_'; cell.classList.remove('filled'); }
    }
    // Auto-check when full
    if (this.surpCode.length === len) setTimeout(() => this._checkCode(), 200);
  }

  _checkCode() {
    const entered = this.surpCode.join('');
    if (entered === SECRET_CODE) {
      this._unlockSurprise();
    } else {
      const disp = this.screenEl.querySelector('.code-display');
      if (disp) {
        disp.classList.add('shaking');
        setTimeout(() => {
          disp.classList.remove('shaking');
          this.surpCode = [];
          // Reset cells
          disp.querySelectorAll('.code-cell').forEach(c => { c.textContent = '_'; c.classList.remove('filled'); });
        }, 500);
      }
    }
  }

  _unlockSurprise() {
    const locked = document.getElementById('surp-locked');
    const unlocked = document.getElementById('surp-unlocked');
    if (locked) { locked.classList.add('hidden'); }
    if (unlocked) { unlocked.classList.add('visible'); }
  }

  _surpriseInput(action, back) {
    if (action === 'b') back();
  }
}

/* ══════════════════════════════════════════════════════════════
   BOOTSTRAP
══════════════════════════════════════════════════════════════ */
let App;

document.addEventListener('DOMContentLoaded', () => {
  /* Landing stars */
  const starsCanvas = document.getElementById('stars-canvas');
  const starField = starsCanvas ? new StarField(starsCanvas) : null;

  /* Start button handler */
  const startBtn = document.getElementById('start-btn');
  const landingPage = document.getElementById('landing-page');
  const consolePage = document.getElementById('console-page');

  startBtn.addEventListener('click', () => {
    startBtn.style.transform = 'scale(.88)';

    setTimeout(() => {
      // 1. Prepare Pixel Heart Wipe Transition
      const wrap = document.createElement('div');
      wrap.style.position = 'fixed';
      wrap.style.inset = '0';
      wrap.style.zIndex = '9999';
      wrap.style.display = 'flex';
      wrap.style.alignItems = 'center';
      wrap.style.justifyContent = 'center';
      wrap.style.pointerEvents = 'none';
      document.body.appendChild(wrap);

      const grid = document.createElement('div');
      grid.style.display = 'grid';
      grid.style.gridTemplateColumns = 'repeat(13, 1fr)';
      grid.style.width = 'min(90vw, 90vh)';
      grid.style.height = 'min(76vw, 76vh)';
      grid.style.maxWidth = '600px';
      grid.style.maxHeight = '500px';
      wrap.appendChild(grid);

      const pattern = [
        [0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0],
        [0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0],
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
        [0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0],
        [0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0],
        [0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0],
      ];

      const blocks = [];
      pattern.forEach((row, r) => {
        row.forEach((cell, c) => {
          const b = document.createElement('div');
          if (cell) {
            b.style.backgroundColor = '#ff2a5f';
            b.style.boxShadow = 'inset 0 0 10px rgba(0,0,0,0.1)';
            b.style.transition = 'transform 0.4s cubic-bezier(0.3, 2, 0.5, 1), opacity 0.3s';
            b.style.transform = 'scale(0)';
            b.style.opacity = '0';
            b.style.margin = '-1px'; // avoid gaps
            blocks.push({ el: b, r, c });
          }
          grid.appendChild(b);
        });
      });

      // Animate blocks IN
      requestAnimationFrame(() => {
        blocks.forEach(b => {
          // Calculate distance from top-center for a cascading pop-in
          const dist = Math.abs(b.r - 0) + Math.abs(b.c - 6);
          setTimeout(() => {
            b.el.style.transform = 'scale(1.05)';
            b.el.style.opacity = '1';
          }, dist * 25 + Math.random() * 40);
        });
      });

      if (starField) starField.destroy();

      // 2. Mid-transition: switch UI
      setTimeout(() => {
        landingPage.classList.add('hidden');
        consolePage.classList.remove('hidden');
        consolePage.classList.add('fade-in');

        /* Boot the console */
        App = new StateController();
        App._transition('boot');

        /* Start ambient background audio (if exists) */
        try {
          Ambient = new AmbientPlayer('audio/ambient.mp3');
          Ambient.play();
        } catch (e) { console.log('No ambient track found.'); }

        // Animate blocks OUT randomly
        blocks.forEach(b => {
          setTimeout(() => {
            b.el.style.transform = 'scale(0)';
            b.el.style.opacity = '0';
          }, Math.random() * 400);
        });

      }, 1000);

      // 3. End transition: cleanup
      setTimeout(() => {
        wrap.remove();
      }, 1800);

    }, 150);
  });

  // Draggable logic for decorative bubbles and pixel heart
  document.querySelectorAll('.decor-bubble, .decor-icon, .drag-pixel-heart').forEach(bubble => {
    let isDown = false, startX, startY, initX, initY;
    bubble.style.cursor = 'grab';

    const onDown = e => {
      isDown = true;
      bubble.style.cursor = 'grabbing';
      bubble.style.animation = 'none'; // stop float
      startX = (e.clientX || e.touches[0].clientX);
      startY = (e.clientY || e.touches[0].clientY);
      const rect = bubble.getBoundingClientRect();
      initX = rect.left;
      initY = rect.top;
      bubble.style.bottom = 'auto';
      bubble.style.right = 'auto';
      bubble.style.left = initX + 'px';
      bubble.style.top = initY + 'px';
    };

    const onMove = e => {
      if (!isDown) return;
      e.preventDefault();
      const x = (e.clientX || (e.touches && e.touches[0].clientX)) - startX;
      const y = (e.clientY || (e.touches && e.touches[0].clientY)) - startY;
      bubble.style.left = (initX + x) + 'px';
      bubble.style.top = (initY + y) + 'px';
    };

    const onUp = () => {
      if (isDown) {
        isDown = false;
        bubble.style.cursor = 'grab';
      }
    };

    bubble.addEventListener('mousedown', onDown);
    bubble.addEventListener('touchstart', onDown, { passive: false });
    document.addEventListener('mousemove', onMove, { passive: false });
    document.addEventListener('touchmove', onMove, { passive: false });
    document.addEventListener('mouseup', onUp);
    document.addEventListener('touchend', onUp);
  });
});
