import React, { useState, useEffect, useRef, useCallback } from 'react';
import './App.css';

// ============================================================
// DATA — Ganti src foto & lagu dengan link kamu!
// ============================================================
const SONGS = [
  {
    title: '🌸 Kasih Putih',
    artist: 'Glen Fredly',
    src: '/music/home.mp3',
  },
  {
    title: 'alyaa cutee',
    artist: 'Glen Fredly - Kasih Putih',
    src: '/music/buat1.mp3',
  },
  {
    title: '💐 alyaa manis',
    artist: 'Bruno Mars - When I Was Your Man',
    src: '/music/buat2.mp3',
  },
  {
    title: 'alyaa ucuu',
    artist: 'Hindia - Semua lagu cinta terdengar sama',
    src: '/music/buat3.mp3',
  },
  {
    title: 'alyaa cantik😍',
    artist: 'Lyla - kamu Cantik Kamu Baik',
    src: '/music/buat4.mp3',
  },
  {
    title: 'alyaa anggun',
    artist: 'LANY - you!',
    src: '/music/buat5.mp3'
  },
];

const MEMORIES = [
  {
    id: 1,
    label: 'Moments alyaa #1',
    sublabel: 'alyaa cutee🌷',
    emoji: '🎀',
    cardEmoji: '🎀',
    imgSrc: '/photos/foto1.jpeg',
    isPlaceholder: false,
    songIndex: 1,
    sentences: [
      { text: 'jujur di foto ini tuu kamu maniss banget hehe.', highlight: false, emoji: '' },
      { text: 'Kayaknya emang kamu dari sananya udah manis yaa.', highlight: true, emoji: '😄' },
    ],
  },
  {
    id: 2,
    label: 'Moments alyaa #2',
    sublabel: 'alyaa maniss💐💐',
    emoji: '💐',
    cardEmoji: '🥰',
    imgSrc: '/photos/foto2.jpeg',
    isPlaceholder: false,
    songIndex: 2,
    sentences: [
      { text: 'Senyum kamu di foto ini tuu, keliatan tulus banget.', highlight: false, emoji: '🌸' },
      { text: 'Kamu itu emang cocok sama hal-hal yang indah yaa.', highlight: true, emoji: '✨' },
    ],
  },
  {
    id: 3,
    label: 'Moments alyaa #3',
    sublabel: 'alyaa ucuu💖',
    emoji: '💕🕊️',
    cardEmoji: '💕',
    imgSrc: '/photos/foto3.jpeg',
    isPlaceholder: false,
    songIndex: 3,
    sentences: [
      { text: 'Ekspresi kamu gini aja udah lucuu banget.', highlight: false, emoji: '😆 ' },
      { text: 'Lucunya dapet terus yaa kamu.', highlight: true, emoji: '✨' },
    ],
  },
  {
    id: 4,
    label: 'Moments alyaa #4',
    sublabel: 'alyaa cantik😍🦋',
    emoji: '💗',
    cardEmoji: '💗',
    imgSrc: '/photos/foto4.jpeg',
    isPlaceholder: false,
    songIndex: 4,
    sentences: [
      { text: 'Vibe kamu di foto ini, really that beautiful.', highlight: false, emoji: '♡' },
      { text: ' Beautiful girl.', highlight: true, emoji: '🤍' },
    ],
  },
  {
    id: 5,
    label: 'Moments alyaa #5',
    sublabel: 'alyaa anggun💓🤍',
    emoji: '💖💫',
    cardEmoji: '💖',
    imgSrc: '/photos/foto5.jpeg',
    isPlaceholder: false,
    songIndex: 5,
    sentences: [
      { text: 'Pemandangannya bagus, tapi tetap kamu yang paling menarik.', highlight: false, emoji: '✨' },
      { text: 'Somehow, it’s always you.', highlight: true, emoji: '🤍' },
    ],
  },
];

// ============================================================
// SPARKLE HOOK
// ============================================================
function useSparkle() {
  const createSparkle = useCallback((x, y) => {
    const colors = ['#f472b6', '#fbbf24', '#a78bfa', '#34d399', '#f87171'];
    const emojis = ['✨', '🌸', '💫', '⭐', '🎀'];
    for (let i = 0; i < 6; i++) {
      const el = document.createElement('div');
      const angle = (i / 6) * 360;
      const dist = 35 + Math.random() * 35;
      const tx = Math.cos((angle * Math.PI) / 180) * dist;
      const ty = Math.sin((angle * Math.PI) / 180) * dist;
      el.style.cssText = `
        position:fixed;left:${x}px;top:${y}px;width:8px;height:8px;
        border-radius:50%;background:${colors[i % colors.length]};
        pointer-events:none;z-index:9999;
        animation:sparkleOut 0.6s ease forwards;
        --tx:${tx}px;--ty:${ty}px;
      `;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 700);
    }
    const emoji = document.createElement('div');
    emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    emoji.style.cssText = `
      position:fixed;left:${x - 10}px;top:${y - 20}px;
      font-size:1.4rem;pointer-events:none;z-index:9999;
      animation:floatUpEmoji 0.9s ease forwards;
    `;
    document.body.appendChild(emoji);
    setTimeout(() => emoji.remove(), 1000);
  }, []);
  return createSparkle;
}

// ============================================================
// MUSIC PLAYER COMPONENT
// ============================================================
function MusicPlayer({ currentSongIdx, isPlaying, onToggle, onPrev, onNext, onVolume }) {
  const song = SONGS[currentSongIdx];
  return (
    <div className="music-bar">
      <div className={`wave-bars ${isPlaying ? '' : 'paused'}`}>
        {[...Array(5)].map((_, i) => <span key={i} />)}
      </div>
      <div className="song-info">
        <span className="song-title">{song.title}</span>
        <span className="song-artist">{song.artist}</span>
      </div>
      <button className="music-btn" onClick={onPrev} title="Previous">⏮</button>
      <button className="music-btn" onClick={onToggle} title="Play/Pause">
        {isPlaying ? '⏸' : '▶'}
      </button>
      <button className="music-btn" onClick={onNext} title="Next">⏭</button>
      <input
        type="range" className="vol-slider"
        min="0" max="1" step="0.05" defaultValue="0.5"
        onChange={e => onVolume(parseFloat(e.target.value))}
      />
    </div>
  );
}

// ============================================================
// MEMORY CARD COMPONENT
// ============================================================
function MemoryCard({ mem, onClick }) {
  const [wiggle, setWiggle] = useState(false);
  const createSparkle = useSparkle();

  const handleClick = (e) => {
    createSparkle(e.clientX, e.clientY);
    setWiggle(true);
    setTimeout(() => setWiggle(false), 600);
    onClick(mem);
  };

  return (
    <div
      className={`memory-card ${wiggle ? 'wiggle' : ''}`}
      onClick={handleClick}
    >
      <div className="card-dot" />
      <div className="card-img-wrap">
        {mem.isPlaceholder ? (
          <div className="card-placeholder">
            <span>{mem.emoji}</span>
            <p>Soon...</p>
          </div>
        ) : (
          <>
            <img src={mem.imgSrc} alt={mem.label} loading="lazy" />
            <div className="card-emoji-overlay">{mem.cardEmoji}</div>
          </>
        )}
      </div>
      <div className="card-label">
        {mem.label}
        <small>{mem.sublabel}</small>
      </div>
      <div className="click-hint">✨ klik untuk baca ✨</div>
    </div>
  );
}

// ============================================================
// SENTENCE ANIMATION COMPONENT
// ============================================================
function SentenceReveal({ sentences }) {
  const [visible, setVisible] = useState([]);

  useEffect(() => {
    setVisible([]);
    sentences.forEach((_, i) => {
      const t = setTimeout(() => {
        setVisible(prev => [...prev, i]);
      }, 500 + i * 950);
      return () => clearTimeout(t);
    });
  }, [sentences]);

  return (
    <div className="sentences-area">
      {sentences.map((s, i) => (
        <div
          key={i}
          className={`sentence-block ${visible.includes(i) ? 'visible' : ''}`}
        >
          <div className={`sentence-bubble ${s.highlight ? 'highlight' : ''}`}>
            <span className="sentence-emoji">{s.emoji}</span>
            {s.text}
          </div>
        </div>
      ))}
    </div>
  );
}

// ============================================================
// MAIN APP
// ============================================================
function App() {
  const [page, setPage] = useState('home'); // 'home' | 'memory'
  const [selectedMem, setSelectedMem] = useState(null);
  const [currentSongIdx, setCurrentSongIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const createSparkle = useSparkle();

  // Global click sparkle
  useEffect(() => {
    const handler = (e) => createSparkle(e.clientX, e.clientY);
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, [createSparkle]);

  // Sakura falling petals
  useEffect(() => {
    const petalColors = [
      '#f9a8c9','#f4b8cc','#fbc8dc','#fda4c0','#f8c8d8','#fce4ee','#f06090','#e8a0b8'
    ];
    const makeSVG = (color, type) => {
      if (type === 0) return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 28"><ellipse cx="10" cy="14" rx="7" ry="12" fill="${color}" opacity="0.85"/></svg>`;
      if (type === 1) return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 22"><path d="M11 19C11 19 2 13 2 7c0-3 2.5-5 5-4 2 1 4 3 4 3s2-2 4-3c2.5-1 5 1 5 4 0 6-9 12-9 12z" fill="${color}" opacity="0.82"/></svg>`;
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 30"><g transform="translate(15,15)"><ellipse cx="0" cy="-8" rx="4" ry="7" fill="${color}" opacity="0.85"/><ellipse cx="0" cy="-8" rx="4" ry="7" fill="${color}" opacity="0.85" transform="rotate(72)"/><ellipse cx="0" cy="-8" rx="4" ry="7" fill="${color}" opacity="0.85" transform="rotate(144)"/><ellipse cx="0" cy="-8" rx="4" ry="7" fill="${color}" opacity="0.85" transform="rotate(216)"/><ellipse cx="0" cy="-8" rx="4" ry="7" fill="${color}" opacity="0.85" transform="rotate(288)"/><circle cx="0" cy="0" r="3" fill="#fce4ee" opacity="0.9"/></g></svg>`;
    };

    const spawn = () => {
      const color = petalColors[Math.floor(Math.random() * petalColors.length)];
      const type = Math.floor(Math.random() * 3);
      const svg = makeSVG(color, type);
      const blob = new Blob([svg], { type: 'image/svg+xml' });
      const url = URL.createObjectURL(blob);
      const img = document.createElement('img');
      img.src = url;
      img.style.width = '100%';
      img.style.height = '100%';

      const size = 14 + Math.random() * 22;
      const duration = 7 + Math.random() * 9;
      const startX = Math.random() * 110 - 5;
      const swayAmt = 50 + Math.random() * 80;
      const swayDir = Math.random() > 0.5 ? 1 : -1;
      const rotStart = Math.random() * 360;
      const rotEnd = rotStart + (200 + Math.random() * 300) * swayDir;

      const el = document.createElement('div');
      el.style.cssText = [
        'position:fixed',
        'top:-60px',
        'left:' + startX + 'vw',
        'width:' + size + 'px',
        'height:' + size + 'px',
        'pointer-events:none',
        'z-index:1',
        'opacity:0',
        'animation:sakuraFall ' + duration + 's ease-in forwards',
        '--sway:' + (swayAmt * swayDir) + 'px',
        '--rot-start:' + rotStart + 'deg',
        '--rot-end:' + rotEnd + 'deg',
      ].join(';');
      el.appendChild(img);
      document.body.appendChild(el);
      setTimeout(() => { el.remove(); URL.revokeObjectURL(url); }, (duration + 1) * 1000);
    };

    const timers = [];
    for (let i = 0; i < 20; i++) timers.push(setTimeout(spawn, i * 180));
    const interval = setInterval(spawn, 320);
    return () => { clearInterval(interval); timers.forEach(clearTimeout); };
  }, []);

  // Audio management
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const song = SONGS[currentSongIdx];
    if (song.src) {
      audio.src = song.src;
      if (isPlaying) audio.play().catch(() => {});
    }
  }, [currentSongIdx]);

  const loadAndPlay = (idx) => {
    setCurrentSongIdx(idx);
    const audio = audioRef.current;
    const song = SONGS[idx];
    if (audio && song.src) {
      audio.src = song.src;
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio || !SONGS[currentSongIdx].src) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const openMemory = (mem) => {
    setSelectedMem(mem);
    setPage('memory');
    loadAndPlay(mem.songIndex);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goHome = () => {
    setPage('home');
    loadAndPlay(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-root">
      <audio ref={audioRef} loop />

      <MusicPlayer
        currentSongIdx={currentSongIdx}
        isPlaying={isPlaying}
        onToggle={togglePlay}
        onPrev={() => loadAndPlay((currentSongIdx - 1 + SONGS.length) % SONGS.length)}
        onNext={() => loadAndPlay((currentSongIdx + 1) % SONGS.length)}
        onVolume={v => { if (audioRef.current) audioRef.current.volume = v; }}
      />

      {/* ===== HOME PAGE ===== */}
      {page === 'home' && (
        <div className="home-page">
          {/* Sticker decor */}
          <div className="sticker" style={{ top: '100px', left: '3%', animationDelay: '0s' }}>🌸</div>
          <div className="sticker" style={{ top: '180px', right: '4%', animationDelay: '1.2s' }}>💫</div>
          <div className="sticker" style={{ top: '420px', left: '2%', animationDelay: '2s' }}>🦋</div>
          <div className="sticker" style={{ bottom: '180px', right: '3%', animationDelay: '0.6s' }}>🌼</div>

          <div className="home-hero">
            <h1 className="home-title">Alya’s Little Moments</h1>
            <p className="home-subtitle">
              from someone to alyaa yang cantii nan lucuu  ✨🌸
            </p>
          </div>

          <div className="cards-row">
            {MEMORIES.map(mem => (
              <MemoryCard key={mem.id} mem={mem} onClick={openMemory} />
            ))}
          </div>

          <div className="home-message-box">
            <span className="home-heart">🤍🕊️</span>
            <p>
              Hai Zahwa Chairunnisah,<br /><br />

    kamu itu cantik, lucu, dan manis dengan cara kamu sendiri.<br /><br />

    aku tau mungkin ngga gampang buat percaya lagi,<br />
    tapi aku di sini mau yakinin kamu kalau ngga semua orang yang datang memiliki kelakuan yang sama.

    kamu ngga perlu buru-buru juga,<br />
    pelan-pelan aja, yang penting kamu tetap jadi diri kamu.<br /><br />

    oh iyaa, semangat ya alyaa buat bimbingan skripsi dan sidangnya nantii.<br /><br />

    aku di sini, pelan-pelan aja, aku mengerti ♡♡
            </p>
          </div>
          <p className="home-signature">@j</p>
        </div>
      )}

      {/* ===== MEMORY DETAIL PAGE ===== */}
      {page === 'memory' && selectedMem && (
        <div className="memory-page">
          <button className="back-btn" onClick={goHome}>← Balik</button>

          <div className="memory-detail">
            <div className="memory-title-area">
              <h2 className="memory-title">{selectedMem.label}</h2>
              <span className="memory-emoji-bounce">{selectedMem.emoji}</span>
            </div>

            <div className="memory-photo-frame">
              <div className="photo-tape" />
              {selectedMem.isPlaceholder ? (
                <div className="photo-placeholder-big">{selectedMem.emoji}</div>
              ) : (
                <img src={selectedMem.imgSrc} alt={selectedMem.label} />
              )}
            </div>

            <SentenceReveal key={selectedMem.id} sentences={selectedMem.sentences} />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;