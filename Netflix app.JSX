import { useState, useRef, useEffect, useCallback, useMemo } from "react";

// ─── CONSTANTS ────────────────────────────────────────────────────────────────
const HOVER_DELAY_MS   = 380;
const HIDE_CONTROLS_MS = 3000;

const MOVIES = [
  {
    id: 1, name: "Cosmic Drift", genre: "Sci-Fi", rating: "PG-13", year: 2024,
    color: "#0f3460", accent: "#e94560", match: 97,
    description: "A lone astronaut drifts through the cosmos seeking the origin of a mysterious signal that could change humanity forever.",
    previewUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    streamUrl:  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    thumbnail:  "https://picsum.photos/seed/cosmic/400/225",
  },
  {
    id: 2, name: "Shadow Protocol", genre: "Thriller", rating: "R", year: 2023,
    color: "#1a1a2e", accent: "#f5a623", match: 94,
    description: "An ex-operative must stop a conspiracy that reaches the highest levels of government before time runs out.",
    previewUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    streamUrl:  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    thumbnail:  "https://picsum.photos/seed/shadow/400/225",
  },
  {
    id: 3, name: "Wild Frontier", genre: "Adventure", rating: "PG", year: 2024,
    color: "#16213e", accent: "#4ecca3", match: 91,
    description: "A family embarks on an epic journey across untamed wilderness to find their home.",
    previewUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    streamUrl:  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    thumbnail:  "https://picsum.photos/seed/frontier/400/225",
  },
  {
    id: 4, name: "Neon Requiem", genre: "Drama", rating: "R", year: 2023,
    color: "#0d0d0d", accent: "#ff6b6b", match: 88,
    description: "In a city that never sleeps, a jazz musician confronts his past one last time.",
    previewUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    streamUrl:  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    thumbnail:  "https://picsum.photos/seed/neon/400/225",
  },
  {
    id: 5, name: "Iron Bastion", genre: "Action", rating: "PG-13", year: 2024,
    color: "#1c1c1c", accent: "#c0392b", match: 95,
    description: "A fortress stands between civilization and total annihilation. One soldier defends it alone.",
    previewUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    streamUrl:  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    thumbnail:  "https://picsum.photos/seed/iron/400/225",
  },
  {
    id: 6, name: "The Pale Garden", genre: "Horror", rating: "R", year: 2023,
    color: "#0a0a0a", accent: "#8bc34a", match: 82,
    description: "Something ancient stirs beneath the perfect suburban garden. Roots run deep.",
    previewUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    streamUrl:  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    thumbnail:  "https://picsum.photos/seed/garden/400/225",
  },
  {
    id: 7, name: "Midnight Express", genre: "Mystery", rating: "PG-13", year: 2024,
    color: "#13111c", accent: "#7b68ee", match: 90,
    description: "On a train with no destination, passengers discover they share a dark secret.",
    previewUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    streamUrl:  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    thumbnail:  "https://picsum.photos/seed/midnight/400/225",
  },
  {
    id: 8, name: "Solar Wind", genre: "Sci-Fi", rating: "PG", year: 2023,
    color: "#1a0a00", accent: "#ff9500", match: 86,
    description: "When the sun speaks, humanity must learn to listen before it burns everything away.",
    previewUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
    streamUrl:  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
    thumbnail:  "https://picsum.photos/seed/solar/400/225",
  },
  {
    id: 9, name: "Velvet Cage", genre: "Romance", rating: "PG-13", year: 2024,
    color: "#1a0520", accent: "#e91e8c", match: 79,
    description: "Two souls entangled by fate must choose between love and freedom in gilded Paris.",
    previewUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    streamUrl:  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    thumbnail:  "https://picsum.photos/seed/velvet/400/225",
  },
];

// Continue watching has progress %
const CONTINUE_WATCHING = [
  { ...MOVIES[0], progress: 68 },
  { ...MOVIES[3], progress: 32 },
  { ...MOVIES[6], progress: 85 },
  { ...MOVIES[4], progress: 15 },
];

// ─── CSS ──────────────────────────────────────────────────────────────────────
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=Outfit:wght@300;400;500;600;700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --red:      #ff1e1e;
    --red2:     #e50914;
    --red-glow: rgba(255,30,30,0.4);
    --gold:     #f5c518;
    --green:    #46d369;
    --bg:       #080808;
    --bg2:      #0f0f0f;
    --surface:  #161616;
    --surface2: #1e1e1e;
    --border:   rgba(255,255,255,0.07);
    --text:     #ffffff;
    --muted:    #999;
    --dim:      #555;
    --speed:    0.3s;
    --fd:       'Archivo Black', sans-serif;
    --fb:       'Outfit', sans-serif;
    --radius:   10px;
  }

  html { scroll-behavior: smooth; }
  body {
    background: var(--bg);
    color: var(--text);
    font-family: var(--fb);
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    cursor: default;
  }

  /* Custom scrollbar */
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: #333; border-radius: 2px; }

  /* Skip link */
  .skip-link {
    position: absolute; top: -100%; left: 16px;
    background: var(--red); color: #fff;
    padding: 8px 16px; border-radius: 6px;
    font-size: 0.85rem; font-weight: 600;
    z-index: 9999; transition: top 0.2s; text-decoration: none;
  }
  .skip-link:focus { top: 16px; }

  /* ══ APP ══ */
  .app { min-height: 100vh; background: var(--bg); position: relative; overflow-x: hidden; }

  /* Noise grain overlay */
  .app::before {
    content: '';
    position: fixed; inset: 0; z-index: 1;
    pointer-events: none;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
    opacity: 0.35;
  }

  /* ══ BG VIDEO ══ */
  .bg-video-wrap {
    position: fixed; inset: 0; z-index: 0;
    overflow: hidden; pointer-events: none;
  }
  .bg-video-wrap video {
    width: 100%; height: 100%; object-fit: cover;
    opacity: 0; transition: opacity 0.8s ease; will-change: opacity;
  }
  .bg-video-wrap.active video { opacity: 0.12; }
  .bg-video-wrap::after {
    content: ''; position: absolute; inset: 0;
    background:
      radial-gradient(ellipse at 20% 50%, rgba(255,30,30,0.05) 0%, transparent 60%),
      linear-gradient(to right, rgba(8,8,8,0.95) 0%, rgba(8,8,8,0.5) 40%, rgba(8,8,8,0.2) 100%),
      linear-gradient(to bottom, rgba(8,8,8,0.2) 0%, rgba(8,8,8,0.5) 60%, var(--bg) 100%);
  }

  /* ══ NAVBAR ══ */
  .navbar {
    position: fixed; top: 0; left: 0; right: 0; z-index: 500;
    padding: 0 48px;
    height: 68px;
    display: flex; align-items: center; justify-content: space-between;
    background: linear-gradient(to bottom, rgba(8,8,8,0.98) 0%, rgba(8,8,8,0) 100%);
    border-bottom: 1px solid rgba(255,255,255,0.04);
    backdrop-filter: blur(0px);
    transition: background 0.3s, backdrop-filter 0.3s;
  }
  .navbar.scrolled {
    background: rgba(8,8,8,0.96);
    backdrop-filter: blur(20px);
    border-bottom-color: rgba(255,255,255,0.07);
  }
  .nav-left { display: flex; align-items: center; gap: 40px; }

  /* Logo */
  .logo {
    font-family: var(--fd);
    font-size: 1.85rem;
    letter-spacing: -0.02em;
    background: linear-gradient(135deg, #ff1e1e 0%, #ff6b35 50%, #ff1e1e 100%);
    background-size: 200% auto;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: logoShine 4s linear infinite;
    user-select: none;
    cursor: pointer;
    filter: drop-shadow(0 0 20px rgba(255,30,30,0.3));
  }
  @keyframes logoShine {
    0%   { background-position: 0% center; }
    100% { background-position: 200% center; }
  }

  .nav-links { display: flex; gap: 6px; list-style: none; }
  .nav-links a {
    color: var(--muted); text-decoration: none;
    font-size: 0.82rem; font-weight: 500; letter-spacing: 0.03em;
    padding: 6px 12px; border-radius: 6px;
    transition: color var(--speed), background var(--speed);
  }
  .nav-links a:hover { color: var(--text); background: rgba(255,255,255,0.06); }
  .nav-links a.active { color: var(--text); font-weight: 600; }

  .nav-right { display: flex; align-items: center; gap: 16px; }
  .nav-search {
    display: flex; align-items: center; gap: 8px;
    background: rgba(255,255,255,0.06);
    border: 1px solid var(--border);
    border-radius: 8px; padding: 7px 14px;
    cursor: pointer; transition: background 0.2s, border-color 0.2s;
  }
  .nav-search:hover { background: rgba(255,255,255,0.1); border-color: rgba(255,255,255,0.15); }
  .nav-search span { font-size: 0.8rem; color: var(--muted); }
  .nav-avatar {
    width: 34px; height: 34px; border-radius: 8px;
    background: linear-gradient(135deg, var(--red2), #ff6b35);
    display: flex; align-items: center; justify-content: center;
    font-size: 0.85rem; font-weight: 700; cursor: pointer;
    border: 2px solid transparent;
    transition: border-color 0.2s;
  }
  .nav-avatar:hover { border-color: var(--red); }

  /* ══ HERO ══ */
  .hero {
    position: relative; z-index: 10;
    padding: 120px 48px 56px;
    min-height: 92vh;
    display: flex; flex-direction: column; justify-content: flex-end;
  }
  .hero-content { max-width: 640px; }

  .hero-tag {
    display: inline-flex; align-items: center; gap: 8px;
    background: rgba(255,30,30,0.12);
    border: 1px solid rgba(255,30,30,0.3);
    border-radius: 20px;
    padding: 5px 14px;
    margin-bottom: 20px;
    font-size: 0.72rem; font-weight: 700;
    letter-spacing: 0.15em; text-transform: uppercase;
    color: var(--red);
  }
  .hero-tag-dot {
    width: 6px; height: 6px; border-radius: 50%;
    background: var(--red);
    animation: pulse 1.5s ease infinite;
  }
  @keyframes pulse {
    0%, 100% { transform: scale(1); opacity: 1; }
    50%       { transform: scale(1.4); opacity: 0.7; }
  }

  .hero-title {
    font-family: var(--fd);
    font-size: clamp(3rem, 7vw, 6rem);
    line-height: 0.92;
    letter-spacing: -0.02em;
    margin-bottom: 20px;
    text-shadow: 0 4px 40px rgba(0,0,0,0.8);
  }
  .hero-title span {
    display: block;
    background: linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.7) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .hero-desc {
    font-size: 1rem; color: rgba(255,255,255,0.65); line-height: 1.75;
    margin-bottom: 28px; font-weight: 400; max-width: 520px;
  }

  .hero-meta {
    display: flex; gap: 16px; align-items: center; flex-wrap: wrap;
    margin-bottom: 36px;
  }
  .match-score {
    font-size: 0.82rem; font-weight: 700; color: var(--green);
  }
  .hero-rating {
    border: 1px solid rgba(255,255,255,0.25);
    padding: 2px 8px; border-radius: 4px;
    font-size: 0.72rem; font-weight: 600; color: rgba(255,255,255,0.7);
  }
  .hero-genre-pill {
    background: rgba(255,255,255,0.08);
    padding: 3px 12px; border-radius: 20px;
    font-size: 0.75rem; font-weight: 500; color: var(--muted);
  }

  .hero-actions { display: flex; gap: 12px; align-items: center; flex-wrap: wrap; }
  .btn-play {
    display: flex; align-items: center; gap: 10px;
    background: #fff; color: #000;
    border: none; border-radius: 8px;
    padding: 13px 28px;
    font-family: var(--fb); font-size: 0.95rem; font-weight: 700;
    cursor: pointer; letter-spacing: 0.02em;
    transition: transform 0.2s, box-shadow 0.2s, background 0.2s;
    box-shadow: 0 4px 24px rgba(255,255,255,0.15);
  }
  .btn-play:hover {
    transform: scale(1.03);
    background: rgba(255,255,255,0.9);
    box-shadow: 0 8px 32px rgba(255,255,255,0.25);
  }
  .btn-info {
    display: flex; align-items: center; gap: 10px;
    background: rgba(255,255,255,0.1);
    border: 1px solid rgba(255,255,255,0.15);
    color: #fff; border-radius: 8px;
    padding: 13px 28px;
    font-family: var(--fb); font-size: 0.95rem; font-weight: 600;
    cursor: pointer; letter-spacing: 0.02em;
    backdrop-filter: blur(8px);
    transition: transform 0.2s, background 0.2s, border-color 0.2s;
  }
  .btn-info:hover {
    transform: scale(1.03);
    background: rgba(255,255,255,0.16);
    border-color: rgba(255,255,255,0.3);
  }
  .btn-add {
    width: 48px; height: 48px;
    border-radius: 50%;
    background: rgba(255,255,255,0.08);
    border: 1px solid rgba(255,255,255,0.2);
    color: #fff; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: background 0.2s, transform 0.2s, border-color 0.2s;
  }
  .btn-add:hover {
    background: rgba(255,255,255,0.15);
    border-color: rgba(255,255,255,0.4);
    transform: scale(1.1);
  }

  /* Hero scroll indicator */
  .hero-scroll {
    position: absolute; bottom: 24px; left: 50%;
    transform: translateX(-50%);
    display: flex; flex-direction: column; align-items: center; gap: 6px;
    opacity: 0.4; animation: bounce 2s ease infinite;
  }
  @keyframes bounce {
    0%,100% { transform: translateX(-50%) translateY(0); }
    50%      { transform: translateX(-50%) translateY(6px); }
  }
  .hero-scroll span { font-size: 0.65rem; letter-spacing: 0.15em; text-transform: uppercase; }

  /* ══ SECTIONS ══ */
  .sections-wrap { position: relative; z-index: 10; padding: 0 0 80px; }

  .row { padding: 0 48px; margin-bottom: 48px; }
  .row-header {
    display: flex; align-items: center; justify-content: space-between;
    margin-bottom: 18px;
  }
  .row-title-wrap { display: flex; align-items: center; gap: 14px; }
  .row-title {
    font-family: var(--fd); font-size: 1.1rem; letter-spacing: 0.02em;
  }
  .row-badge {
    background: var(--red); color: #fff;
    font-size: 0.6rem; font-weight: 800; letter-spacing: 0.1em;
    padding: 2px 8px; border-radius: 4px; text-transform: uppercase;
  }
  .row-see-all {
    font-size: 0.78rem; font-weight: 600; color: var(--muted);
    cursor: pointer; letter-spacing: 0.05em;
    transition: color 0.2s;
    background: none; border: none;
  }
  .row-see-all:hover { color: var(--text); }

  /* Horizontal scroll track */
  .row-track {
    display: flex; gap: 12px;
    overflow-x: auto; overflow-y: visible;
    padding-bottom: 12px; padding-top: 8px;
    scroll-snap-type: x mandatory;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
  }
  .row-track::-webkit-scrollbar { display: none; }

  /* ══ CONTINUE CARD ══ */
  .continue-card {
    flex: 0 0 280px; min-width: 280px;
    border-radius: var(--radius); overflow: hidden;
    background: var(--surface); cursor: pointer;
    scroll-snap-align: start;
    position: relative;
    border: 1px solid var(--border);
    transition: transform 0.32s cubic-bezier(0.34,1.4,0.64,1), box-shadow 0.32s ease, border-color 0.2s;
    will-change: transform;
  }
  .continue-card:hover {
    transform: translateY(-6px) scale(1.02);
    box-shadow: 0 20px 60px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.1);
    border-color: rgba(255,255,255,0.15);
    z-index: 10;
  }
  .continue-thumb-wrap { position: relative; aspect-ratio: 16/9; overflow: hidden; }
  .continue-thumb {
    width: 100%; height: 100%; object-fit: cover; display: block;
    transition: transform 0.4s ease;
  }
  .continue-card:hover .continue-thumb { transform: scale(1.06); }
  .continue-thumb-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 60%);
  }
  .continue-play-btn {
    position: absolute; top: 50%; left: 50%;
    transform: translate(-50%,-50%) scale(0);
    width: 44px; height: 44px; border-radius: 50%;
    background: rgba(255,255,255,0.9);
    display: flex; align-items: center; justify-content: center;
    transition: transform 0.28s cubic-bezier(0.34,1.56,0.64,1);
  }
  .continue-card:hover .continue-play-btn { transform: translate(-50%,-50%) scale(1); }
  .continue-play-btn svg { color: #000; margin-left: 2px; }
  .continue-info { padding: 12px 14px 14px; }
  .continue-title {
    font-weight: 700; font-size: 0.9rem; margin-bottom: 4px;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  .continue-meta { font-size: 0.72rem; color: var(--muted); margin-bottom: 10px; }
  .progress-bar-wrap {
    height: 3px; background: rgba(255,255,255,0.1); border-radius: 2px; overflow: hidden;
  }
  .progress-bar-fill {
    height: 100%; border-radius: 2px;
    background: linear-gradient(to right, var(--red), #ff6b35);
    transition: width 0.3s ease;
  }
  .continue-time-left {
    font-size: 0.68rem; color: var(--muted); margin-top: 6px;
  }

  /* ══ MOVIE CARD ══ */
  .movie-card {
    flex: 0 0 200px; min-width: 200px;
    border-radius: var(--radius); overflow: hidden;
    cursor: pointer; aspect-ratio: 2/3;
    background: var(--surface);
    outline: none;
    scroll-snap-align: start;
    position: relative;
    border: 1px solid var(--border);
    transform: translateZ(0); will-change: transform;
    transition: transform 0.35s cubic-bezier(0.34,1.4,0.64,1), box-shadow 0.35s ease, border-color 0.2s;
  }
  .movie-card:hover, .movie-card:focus-visible {
    transform: translateY(-8px) scale(1.03);
    z-index: 20;
    box-shadow: 0 28px 70px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.1);
    border-color: rgba(255,255,255,0.15);
  }
  .movie-card:focus-visible { box-shadow: 0 0 0 2px var(--red), 0 28px 70px rgba(0,0,0,0.8); }

  .card-thumb {
    position: absolute; inset: 0; width: 100%; height: 100%;
    object-fit: cover; transition: opacity 0.45s ease, transform 0.4s ease;
  }
  .movie-card:hover .card-thumb { transform: scale(1.05); }
  .movie-card.previewing .card-thumb { opacity: 0; }

  .card-video {
    position: absolute; inset: 0; width: 100%; height: 100%;
    object-fit: cover; opacity: 0;
    transition: opacity 0.5s ease; will-change: opacity;
  }
  .movie-card.previewing .card-video { opacity: 1; }

  /* Card gradient */
  .card-gradient {
    position: absolute; inset: 0;
    background: linear-gradient(
      to top,
      rgba(0,0,0,0.95) 0%,
      rgba(0,0,0,0.4) 40%,
      rgba(0,0,0,0.1) 70%,
      transparent 100%
    );
  }

  /* Top ribbon */
  .card-rank {
    position: absolute; top: 10px; left: 10px;
    font-family: var(--fd); font-size: 2rem;
    color: rgba(255,255,255,0.15); line-height: 1;
    pointer-events: none;
  }

  .card-overlay {
    position: absolute; inset: 0;
    display: flex; flex-direction: column; justify-content: flex-end; padding: 14px;
    opacity: 0; transition: opacity var(--speed) ease;
  }
  .movie-card:hover .card-overlay,
  .movie-card:focus-visible .card-overlay { opacity: 1; }

  .card-title {
    font-family: var(--fd); font-size: 1rem;
    letter-spacing: 0.01em; line-height: 1.1; margin-bottom: 6px;
  }
  .card-meta { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; margin-bottom: 10px; }
  .card-genre-tag {
    background: rgba(255,30,30,0.8); color: #fff; padding: 1px 7px; border-radius: 3px;
    font-size: 0.6rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase;
  }
  .card-year { font-size: 0.68rem; color: var(--muted); }
  .card-match { font-size: 0.68rem; color: var(--green); font-weight: 600; }

  .card-actions { display: flex; gap: 6px; align-items: center; }
  .card-btn {
    width: 32px; height: 32px; border-radius: 50%;
    background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.2);
    color: #fff; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: background 0.2s, transform 0.2s, border-color 0.2s;
    flex-shrink: 0;
  }
  .card-btn:hover { background: rgba(255,255,255,0.22); transform: scale(1.1); border-color: rgba(255,255,255,0.4); }
  .card-btn.play {
    background: #fff; border-color: #fff;
    width: 36px; height: 36px;
  }
  .card-btn.play svg { color: #000; margin-left: 2px; }
  .card-btn.play:hover { background: rgba(255,255,255,0.88); transform: scale(1.12); }

  /* Preview badge */
  .preview-badge {
    position: absolute; top: 8px; right: 8px;
    background: rgba(255,30,30,0.9); color: #fff;
    font-size: 0.55rem; font-weight: 800; letter-spacing: 0.12em;
    padding: 2px 6px; border-radius: 3px; text-transform: uppercase;
    opacity: 0; transform: translateY(-3px);
    transition: opacity var(--speed), transform var(--speed); pointer-events: none;
  }
  .movie-card.previewing .preview-badge { opacity: 1; transform: translateY(0); }

  /* Accent bar */
  .card-accent {
    position: absolute; bottom: 0; left: 0; right: 0; height: 3px;
    transform: scaleX(0); transform-origin: left;
    transition: transform 0.4s ease; border-radius: 0 0 0 var(--radius);
  }
  .movie-card:hover .card-accent { transform: scaleX(1); }

  /* Wide cards for featured row */
  .movie-card.wide {
    flex: 0 0 300px; min-width: 300px;
    aspect-ratio: 16/9;
  }

  /* ══ TOAST NOTIFICATION ══ */
  .toast {
    position: fixed; bottom: 32px; left: 50%;
    transform: translateX(-50%) translateY(80px);
    background: var(--surface2); border: 1px solid var(--border);
    color: var(--text); padding: 12px 24px; border-radius: 10px;
    font-size: 0.85rem; font-weight: 500;
    z-index: 2000; transition: transform 0.4s cubic-bezier(0.34,1.56,0.64,1);
    backdrop-filter: blur(20px); white-space: nowrap;
    display: flex; align-items: center; gap: 10px;
    box-shadow: 0 8px 40px rgba(0,0,0,0.5);
  }
  .toast.show { transform: translateX(-50%) translateY(0); }
  .toast-icon { font-size: 1rem; }

  /* ══ FULLSCREEN PLAYER ══ */
  .player-wrap {
    position: fixed; inset: 0; z-index: 1000;
    background: #000; display: flex; align-items: center; justify-content: center;
  }
  .player-video { width: 100%; height: 100%; object-fit: contain; display: block; }

  .player-controls {
    position: fixed; inset: 0; z-index: 1001;
    pointer-events: none; transition: opacity 0.4s ease;
  }
  .player-controls.hidden { opacity: 0; }
  .player-controls > * { pointer-events: auto; }

  .back-btn {
    position: absolute; top: 24px; left: 24px;
    background: rgba(8,8,8,0.7); color: #fff;
    border: 1px solid rgba(255,255,255,0.15);
    padding: 10px 22px; border-radius: 8px;
    font-family: var(--fb); font-size: 0.85rem; font-weight: 600;
    cursor: pointer; backdrop-filter: blur(16px);
    display: flex; align-items: center; gap: 8px; letter-spacing: 0.04em;
    transition: background 0.2s, border-color 0.2s, transform 0.15s;
  }
  .back-btn:hover { background: rgba(255,30,30,0.7); border-color: transparent; transform: scale(1.03); }
  .back-btn:focus-visible { outline: 2px solid var(--red); outline-offset: 3px; }

  .now-playing { position: absolute; bottom: 32px; left: 32px; }
  .np-label {
    display: flex; align-items: center; gap: 8px;
    font-size: 0.65rem; font-weight: 700; letter-spacing: 0.2em;
    color: var(--red); text-transform: uppercase; margin-bottom: 6px;
  }
  .np-dot {
    width: 6px; height: 6px; border-radius: 50%; background: var(--red);
    animation: pulse 1.5s ease infinite;
  }
  .np-title {
    font-family: var(--fd); font-size: 2rem; letter-spacing: -0.01em;
    text-shadow: 0 2px 16px rgba(0,0,0,0.9);
  }

  /* ══ ANIMATIONS ══ */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .fade-up { animation: fadeUp 0.6s ease both; }

  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }

  /* ══ RESPONSIVE ══ */
  @media (max-width: 900px) {
    .navbar      { padding: 0 20px; }
    .hero        { padding: 100px 20px 48px; min-height: 80vh; }
    .row         { padding: 0 20px; }
    .nav-links, .nav-right .nav-search { display: none; }
    .hero-title  { font-size: 2.8rem; }
    .btn-play, .btn-info { padding: 11px 20px; font-size: 0.88rem; }
    .continue-card { flex: 0 0 220px; min-width: 220px; }
    .movie-card  { flex: 0 0 150px; min-width: 150px; }
    .movie-card.wide { flex: 0 0 240px; min-width: 240px; }
  }
  @media (max-width: 480px) {
    .hero-title  { font-size: 2.2rem; }
    .logo        { font-size: 1.5rem; }
    .hero-actions { gap: 8px; }
    .btn-play, .btn-info { padding: 10px 16px; font-size: 0.82rem; }
    .back-btn    { top: 14px; left: 14px; padding: 8px 16px; font-size: 0.8rem; }
    .now-playing { bottom: 20px; left: 16px; }
    .np-title    { font-size: 1.5rem; }
    .continue-card { flex: 0 0 200px; min-width: 200px; }
    .movie-card  { flex: 0 0 140px; min-width: 140px; }
  }

  /* Reduced motion */
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      transition-duration: 0.01ms !important;
    }
  }
`;

// ─── HELPERS ──────────────────────────────────────────────────────────────────
function safePlay(el) {
  if (!el) return;
  const p = el.play();
  if (p?.catch) p.catch(err => {
    if (err.name !== "AbortError") console.warn("[video]", err.message);
  });
}
function safePause(el, release = false) {
  if (!el) return;
  el.pause();
  if (release) { el.removeAttribute("src"); el.load(); }
}

// ─── ICONS ───────────────────────────────────────────────────────────────────
const PlayIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <polygon points="5 3 19 12 5 21 5 3" />
  </svg>
);
const PlusIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);
const InfoIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" />
  </svg>
);
const ChevronLeft = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6" />
  </svg>
);
const ThumbsUp = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
  </svg>
);
const SearchIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

// ─── MOVIE CARD COMPONENT ─────────────────────────────────────────────────────
function MovieCard({ movie, index, isPreviewing, onEnter, onLeave, onTouchStart, onTouchEnd, onClick, onAdd, wide }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (isPreviewing) {
      if (!el.src || !el.src.includes(movie.previewUrl)) { el.src = movie.previewUrl; el.load(); }
      safePlay(el);
    } else {
      safePause(el, true);
    }
  }, [isPreviewing, movie.previewUrl]);

  return (
    <article
      className={`movie-card${isPreviewing ? " previewing" : ""}${wide ? " wide" : ""}`}
      role="button" tabIndex={0}
      aria-label={`${movie.name}, ${movie.genre}, ${movie.year}. Press Enter to play.`}
      onMouseEnter={onEnter} onMouseLeave={onLeave}
      onFocus={onEnter} onBlur={onLeave}
      onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}
      onClick={onClick}
      onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onClick(); } }}
    >
      <img className="card-thumb" src={movie.thumbnail} alt={`${movie.name}`}
        loading="lazy" decoding="async" style={{ backgroundColor: movie.color }} />

      <video ref={videoRef} className="card-video" muted loop playsInline preload="none" aria-hidden="true" />

      <div className="card-gradient" />
      {!wide && <div className="card-rank" aria-hidden="true">#{index + 1}</div>}

      <span className="preview-badge" aria-hidden="true">● Live</span>

      <div className="card-overlay">
        <div className="card-title">{movie.name}</div>
        <div className="card-meta">
          <span className="card-genre-tag">{movie.genre}</span>
          <span className="card-year">{movie.year}</span>
          <span className="card-match">{movie.match}% Match</span>
        </div>
        <div className="card-actions">
          <button className="card-btn play" onClick={e => { e.stopPropagation(); onClick(); }} aria-label={`Play ${movie.name}`}>
            <PlayIcon size={14} />
          </button>
          <button className="card-btn" onClick={e => { e.stopPropagation(); onAdd(); }} aria-label="Add to list">
            <PlusIcon size={14} />
          </button>
          <button className="card-btn" onClick={e => e.stopPropagation()} aria-label="Like">
            <ThumbsUp size={13} />
          </button>
        </div>
      </div>

      <div className="card-accent" style={{ background: `linear-gradient(to right, ${movie.accent}, transparent)` }} />
    </article>
  );
}

// ─── CONTINUE CARD ────────────────────────────────────────────────────────────
function ContinueCard({ movie, onClick }) {
  const mins = Math.round((100 - movie.progress) * 1.2);
  return (
    <div className="continue-card" onClick={onClick} role="button" tabIndex={0}
      aria-label={`Continue watching ${movie.name}, ${movie.progress}% watched`}
      onKeyDown={e => { if (e.key === "Enter") onClick(); }}>
      <div className="continue-thumb-wrap">
        <img className="continue-thumb" src={movie.thumbnail} alt={movie.name} loading="lazy" />
        <div className="continue-thumb-overlay" />
        <div className="continue-play-btn">
          <PlayIcon size={16} />
        </div>
      </div>
      <div className="continue-info">
        <div className="continue-title">{movie.name}</div>
        <div className="continue-meta">{movie.genre} · {movie.year}</div>
        <div className="progress-bar-wrap">
          <div className="progress-bar-fill" style={{ width: `${movie.progress}%` }} />
        </div>
        <div className="continue-time-left">{mins} min left</div>
      </div>
    </div>
  );
}

// ─── TOAST ───────────────────────────────────────────────────────────────────
function Toast({ message, icon, visible }) {
  return (
    <div className={`toast${visible ? " show" : ""}`} role="status" aria-live="polite">
      <span className="toast-icon">{icon}</span>
      {message}
    </div>
  );
}

// ─── ROOT APP ─────────────────────────────────────────────────────────────────
export default function NetflixApp() {
  const [hoveredId,    setHoveredId]    = useState(null);
  const [playingMovie, setPlayingMovie] = useState(null);
  const [ctrlsVisible, setCtrlsVisible] = useState(true);
  const [scrolled,     setScrolled]     = useState(false);
  const [myList,       setMyList]       = useState([]);
  const [toast,        setToast]        = useState({ visible: false, message: "", icon: "" });

  const bgVideoRef   = useRef(null);
  const fullVideoRef = useRef(null);
  const hoverTimer   = useRef(null);
  const hideTimer    = useRef(null);
  const toastTimer   = useRef(null);
  const isTouch      = useRef(false);

  const hoveredMovie  = useMemo(() => MOVIES.find(m => m.id === hoveredId), [hoveredId]);
  const featuredMovie = hoveredMovie ?? MOVIES[0];

  // Scroll listener for navbar
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Cleanup timers
  useEffect(() => () => {
    clearTimeout(hoverTimer.current);
    clearTimeout(hideTimer.current);
    clearTimeout(toastTimer.current);
  }, []);

  // Background video
  useEffect(() => {
    const el = bgVideoRef.current;
    if (!el) return;
    if (hoveredMovie && !playingMovie) {
      if (!el.src || !el.src.includes(hoveredMovie.previewUrl)) { el.src = hoveredMovie.previewUrl; el.load(); }
      safePlay(el);
    } else { safePause(el, true); }
  }, [hoveredMovie, playingMovie]);

  // Fullscreen video
  useEffect(() => {
    const el = fullVideoRef.current;
    if (!el) return;
    if (playingMovie) {
      el.src = playingMovie.streamUrl; el.load(); el.muted = false; safePlay(el);
    } else { safePause(el, true); }
  }, [playingMovie]);

  // Tab visibility
  useEffect(() => {
    const handle = () => {
      if (document.hidden) { safePause(bgVideoRef.current); safePause(fullVideoRef.current); }
      else {
        if (hoveredMovie && !playingMovie) safePlay(bgVideoRef.current);
        if (playingMovie) safePlay(fullVideoRef.current);
      }
    };
    document.addEventListener("visibilitychange", handle);
    return () => document.removeEventListener("visibilitychange", handle);
  }, [hoveredMovie, playingMovie]);

  // Escape key
  useEffect(() => {
    const onKey = e => { if (e.key === "Escape" && playingMovie) handleBack(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [playingMovie]);

  // Show toast
  const showToast = useCallback((message, icon = "✓") => {
    clearTimeout(toastTimer.current);
    setToast({ visible: true, message, icon });
    toastTimer.current = setTimeout(() => setToast(t => ({ ...t, visible: false })), 2800);
  }, []);

  // Hover handlers
  const handleEnter = useCallback((id) => {
    if (isTouch.current) return;
    clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setHoveredId(id), HOVER_DELAY_MS);
  }, []);

  const handleLeave = useCallback(() => {
    if (isTouch.current) return;
    clearTimeout(hoverTimer.current);
    setHoveredId(null);
  }, []);

  const handleTouchStart = useCallback((id) => {
    isTouch.current = true;
    if (hoveredId === id) return;
    clearTimeout(hoverTimer.current);
    setHoveredId(id);
  }, [hoveredId]);

  const handleTouchEnd = useCallback(() => {
    hoverTimer.current = setTimeout(() => { isTouch.current = false; setHoveredId(null); }, 1500);
  }, []);

  const handlePlay = useCallback((movie) => {
    clearTimeout(hoverTimer.current);
    setHoveredId(null);
    setPlayingMovie(movie);
    setCtrlsVisible(true);
  }, []);

  const handleBack = useCallback(() => {
    setPlayingMovie(null);
    setCtrlsVisible(true);
    clearTimeout(hideTimer.current);
  }, []);

  const resetHideTimer = useCallback(() => {
    setCtrlsVisible(true);
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setCtrlsVisible(false), HIDE_CONTROLS_MS);
  }, []);

  const handleAddToList = useCallback((movie) => {
    setMyList(prev => {
      const already = prev.find(m => m.id === movie.id);
      if (already) {
        showToast(`Removed "${movie.name}" from My List`, "✕");
        return prev.filter(m => m.id !== movie.id);
      }
      showToast(`Added "${movie.name}" to My List`, "✓");
      return [...prev, movie];
    });
  }, [showToast]);

  const NAV_ITEMS = ["Home", "TV Shows", "Movies", "New & Popular", "My List"];
  const TRENDING  = [...MOVIES].sort((a, b) => b.match - a.match);
  const TOP_PICKS = [...MOVIES].sort(() => Math.random() - 0.5).slice(0, 6);

  return (
    <>
      <style>{CSS}</style>
      <a className="skip-link" href="#main-content">Skip to content</a>

      <div className="app" role="application" aria-label="Netflixx">

        {/* Background Preview */}
        {!playingMovie && (
          <div className={`bg-video-wrap${hoveredId ? " active" : ""}`} aria-hidden="true">
            <video ref={bgVideoRef} muted loop playsInline preload="none" />
          </div>
        )}

        {/* Fullscreen Player */}
        {playingMovie && (
          <div className="player-wrap" onMouseMove={resetHideTimer} onTouchStart={resetHideTimer}
            role="region" aria-label={`Now playing: ${playingMovie.name}`}>
            <video ref={fullVideoRef} className="player-video" controls playsInline autoPlay aria-label={playingMovie.name} />
            <div className={`player-controls${ctrlsVisible ? "" : " hidden"}`}>
              <button className="back-btn" onClick={handleBack} aria-label="Back to browse">
                <ChevronLeft /> Back
              </button>
              <div className="now-playing" aria-live="polite">
                <div className="np-label"><span className="np-dot" />Now Playing</div>
                <div className="np-title">{playingMovie.name}</div>
              </div>
            </div>
          </div>
        )}

        {/* Browse Page */}
        {!playingMovie && (
          <main id="main-content">

            {/* Navbar */}
            <nav className={`navbar${scrolled ? " scrolled" : ""}`} role="navigation" aria-label="Main navigation">
              <div className="nav-left">
                <div className="logo" aria-label="Netflixx home">NETFLIXX</div>
                <ul className="nav-links" role="list">
                  {NAV_ITEMS.map((label, i) => (
                    <li key={label}>
                      <a href="#" onClick={e => e.preventDefault()}
                        className={i === 0 ? "active" : ""}>{label}</a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="nav-right">
                <div className="nav-search" role="button" aria-label="Search">
                  <SearchIcon />
                  <span>Search</span>
                </div>
                <div className="nav-avatar" aria-label="Profile" title="User Profile">U</div>
              </div>
            </nav>

            {/* Hero */}
            <section className="hero fade-up" aria-label={`Featured: ${featuredMovie.name}`}>
              <div className="hero-content">
                <div className="hero-tag">
                  <span className="hero-tag-dot" />
                  Trending Now
                </div>
                <h1 className="hero-title">
                  <span>{featuredMovie.name}</span>
                </h1>
                <p className="hero-desc">{featuredMovie.description}</p>
                <div className="hero-meta">
                  <span className="match-score">{featuredMovie.match}% Match</span>
                  <span className="hero-rating">{featuredMovie.rating}</span>
                  <span className="hero-genre-pill">{featuredMovie.genre}</span>
                  <span className="hero-genre-pill">{featuredMovie.year}</span>
                </div>
                <div className="hero-actions">
                  <button className="btn-play" onClick={() => handlePlay(featuredMovie)} aria-label={`Play ${featuredMovie.name}`}>
                    <PlayIcon size={18} /> Play Now
                  </button>
                  <button className="btn-info" aria-label="More info">
                    <InfoIcon size={17} /> More Info
                  </button>
                  <button className="btn-add" onClick={() => handleAddToList(featuredMovie)} aria-label="Add to my list">
                    <PlusIcon size={18} />
                  </button>
                </div>
              </div>
              <div className="hero-scroll" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="6 9 12 15 18 9"/></svg>
                <span>Scroll</span>
              </div>
            </section>

            {/* Sections */}
            <div className="sections-wrap">

              {/* Continue Watching */}
              <div className="row" style={{ animationDelay: "0.1s" }} aria-label="Continue Watching">
                <div className="row-header">
                  <div className="row-title-wrap">
                    <h2 className="row-title">Continue Watching</h2>
                    <span className="row-badge">Resume</span>
                  </div>
                  <button className="row-see-all">See All</button>
                </div>
                <div className="row-track" role="list">
                  {CONTINUE_WATCHING.map(movie => (
                    <div key={movie.id} role="listitem">
                      <ContinueCard movie={movie} onClick={() => handlePlay(movie)} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Trending */}
              <div className="row fade-up" style={{ animationDelay: "0.15s" }} aria-label="Trending">
                <div className="row-header">
                  <div className="row-title-wrap">
                    <h2 className="row-title">Trending This Week</h2>
                    <span className="row-badge">Hot</span>
                  </div>
                  <button className="row-see-all">See All</button>
                </div>
                <div className="row-track" role="list">
                  {TRENDING.map((movie, i) => (
                    <div key={movie.id} role="listitem">
                      <MovieCard
                        movie={movie} index={i}
                        isPreviewing={hoveredId === movie.id}
                        onEnter={() => handleEnter(movie.id)}
                        onLeave={handleLeave}
                        onTouchStart={() => handleTouchStart(movie.id)}
                        onTouchEnd={handleTouchEnd}
                        onClick={() => handlePlay(movie)}
                        onAdd={() => handleAddToList(movie)}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Top Picks */}
              <div className="row fade-up" style={{ animationDelay: "0.2s" }} aria-label="Top Picks">
                <div className="row-header">
                  <div className="row-title-wrap">
                    <h2 className="row-title">Top Picks For You</h2>
                  </div>
                  <button className="row-see-all">See All</button>
                </div>
                <div className="row-track" role="list">
                  {TOP_PICKS.map((movie, i) => (
                    <div key={`pick-${movie.id}`} role="listitem">
                      <MovieCard
                        movie={movie} index={i} wide
                        isPreviewing={hoveredId === `pick-${movie.id}`}
                        onEnter={() => handleEnter(`pick-${movie.id}`)}
                        onLeave={handleLeave}
                        onTouchStart={() => handleTouchStart(`pick-${movie.id}`)}
                        onTouchEnd={handleTouchEnd}
                        onClick={() => handlePlay(movie)}
                        onAdd={() => handleAddToList(movie)}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* My List */}
              {myList.length > 0 && (
                <div className="row fade-up" aria-label="My List">
                  <div className="row-header">
                    <div className="row-title-wrap">
                      <h2 className="row-title">My List</h2>
                      <span className="row-badge">{myList.length}</span>
                    </div>
                  </div>
                  <div className="row-track" role="list">
                    {myList.map((movie, i) => (
                      <div key={`mylist-${movie.id}`} role="listitem">
                        <MovieCard
                          movie={movie} index={i}
                          isPreviewing={hoveredId === `mylist-${movie.id}`}
                          onEnter={() => handleEnter(`mylist-${movie.id}`)}
                          onLeave={handleLeave}
                          onTouchStart={() => handleTouchStart(`mylist-${movie.id}`)}
                          onTouchEnd={handleTouchEnd}
                          onClick={() => handlePlay(movie)}
                          onAdd={() => handleAddToList(movie)}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </main>
        )}
      </div>

      {/* Toast */}
      <Toast message={toast.message} icon={toast.icon} visible={toast.visible} />
    </>
  );
}