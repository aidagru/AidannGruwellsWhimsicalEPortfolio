/* Aidann Gruwell portfolio â€” early internet vibe.
   Full-bleed photo background, desktop menu bar, window cards.
   Plain HTML/CSS/JS, no build step. */
@import url('https://fonts.googleapis.com/css2?family=VT323&display=swap');

:root {
  --bg: #1a1a1a;
  --menubar: #b5c1b6;
  --menubar-ink: #1a1a1a;
  --window: #ffffff;
  --ink: #1a1a1a;
  --muted: #555555;
  --line: #d8d8d8;
  --accent: #ff2e88;
  --accent-soft: #ffe4ef;
  --accent-ink: #c2185b;
  --link: #0000ee;
  --link-visited: #551a8b;
  --radius: 14px;
  --max: 960px;
  --font-display: "VT323", "Courier New", monospace;
  --font-body: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  color: var(--ink);
  font-family: var(--font-body);
  font-size: 17px;
  line-height: 1.6;
  background-color: #2b2b26;
  background-image: url('https://freight.cargo.site/w/1600/i/D2934504721316220954336871866380/AIdannDevilsgatetree_Nov2024.jpg');
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  min-height: 100vh;
}
a { color: var(--link); text-decoration: underline; }
a:visited { color: var(--link-visited); }
a:hover { color: var(--accent-ink); }
.wrap { max-width: var(--max); margin: 0 auto; padding: 0 20px; }

/* ---- Desktop menu bar (Email / Instagram / Spotify + hearts + clock) ---- */
.menubar {
  background: var(--menubar);
  color: var(--menubar-ink);
  font-family: var(--font-display);
  font-size: 1.35rem;
  letter-spacing: 0.02em;
  border-bottom: 2px solid #1a1a1a;
}
.menubar .wrap {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 38px;
  flex-wrap: wrap;
  padding-top: 2px;
  padding-bottom: 2px;
}
.menubar a { color: var(--menubar-ink); text-decoration: underline; margin-right: 14px; }
.menubar a:hover { color: var(--accent-ink); }
.menubar-right { display: flex; align-items: center; gap: 14px; white-space: nowrap; }
.menubar .hearts { letter-spacing: 0.08em; }
.menubar #clock { font-variant-numeric: tabular-nums; }

/* ---- Site nav ---- */
.site-header {
  background: rgba(255, 255, 255, 0.92);
  border-bottom: 2px solid #1a1a1a;
  position: sticky;
  top: 0;
  z-index: 10;
  backdrop-filter: blur(4px);
}
.site-header .wrap {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 58px;
  flex-wrap: wrap;
  padding-top: 8px;
  padding-bottom: 8px;
}
.brand {
  font-family: var(--font-display);
  font-size: 1.7rem;
  font-weight: 400;
  color: var(--ink);
  text-decoration: none;
  letter-spacing: 0.01em;
  line-height: 1;
}
.brand:hover { color: var(--accent-ink); text-decoration: none; }
.nav { display: flex; gap: 4px; flex-wrap: wrap; }
.nav a {
  color: var(--ink);
  text-decoration: none;
  padding: 6px 10px;
  border-radius: 8px;
  font-size: 0.95rem;
  border: 2px solid transparent;
}
.nav a:hover { background: var(--accent-soft); color: var(--accent-ink); text-decoration: none; }
.nav a.active { background: var(--accent-soft); color: var(--accent-ink); font-weight: 700; border-color: var(--accent); }

/* ---- Marquee ---- */
.marquee {
  overflow: hidden;
  white-space: nowrap;
  background: #1a1a1a;
  color: #fff;
  font-family: var(--font-display);
  font-size: 1.4rem;
  letter-spacing: 0.06em;
  padding: 6px 0;
  border-bottom: 2px solid #1a1a1a;
}
.marquee span { display: inline-block; padding-left: 100%; animation: marquee 22s linear infinite; }
@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-100%); } }

/* ---- Windows ---- */
.window {
  background: var(--window);
  border: 2px solid #1a1a1a;
  border-radius: var(--radius);
  box-shadow: 6px 6px 0 rgba(0, 0, 0, 0.35);
  margin: 28px 0;
  overflow: hidden;
}
.window-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #efefef;
  border-bottom: 2px solid #1a1a1a;
  padding: 8px 12px;
  font-family: var(--font-display);
  font-size: 1.25rem;
  line-height: 1;
}
.dot { width: 12px; height: 12px; border-radius: 50%; border: 1.5px solid #1a1a1a; display: inline-block; flex-shrink: 0; }
.dot.red { background: #ff5f57; }
.dot.yellow { background: #febc2e; }
.dot.green { background: #28c840; }
.window-title { margin-left: 4px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.window-body { padding: 22px 22px 26px; }
.window-body > :first-child { margin-top: 0; }
.window-body > :last-child { margin-bottom: 0; }

/* ---- Hero / headings ---- */
.hero { padding: 8px 0 4px; }
.hero h1 {
  font-family: var(--font-display);
  font-weight: 400;
  font-size: 3rem;
  line-height: 1;
  margin: 0 0 10px;
  letter-spacing: 0.01em;
}
.hero p.lede { font-size: 1.15rem; color: var(--muted); margin: 0 0 8px; max-width: 640px; }
.hero .tagline { font-weight: 600; color: var(--accent-ink); }
h2 { font-family: var(--font-display); font-weight: 400; font-size: 2rem; line-height: 1.1; margin: 0 0 6px; }
.section-sub { color: var(--muted); margin: 0 0 20px; }
section { padding: 4px 0; }

/* ---- Cards / grids ---- */
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 16px; }
.card {
  background: var(--window);
  border: 2px solid #1a1a1a;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 4px 4px 0 rgba(0, 0, 0, 0.3);
}
.card h3 { margin: 0 0 4px; font-size: 1.1rem; }
.card p { margin: 0; color: var(--muted); font-size: 0.95rem; }
.card .num { color: var(--muted); font-size: 0.85rem; }
.card .tools { margin-top: 8px; font-size: 0.85rem; color: var(--accent-ink); }
.pill {
  display: inline-block;
  font-size: 0.8rem;
  font-weight: 700;
  background: var(--accent-soft);
  color: var(--accent-ink);
  border: 2px solid var(--accent);
  border-radius: 999px;
  padding: 1px 10px;
  margin-bottom: 8px;
}
.card-link { color: var(--ink); }
.card-link:hover { color: var(--accent-ink); }
.card-link[data-needs-link="true"] { text-decoration: underline dotted; text-underline-offset: 3px; }

/* ---- Work filter ---- */
.filters { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 20px; }
.filter-btn {
  border: 2px solid #1a1a1a;
  background: #fff;
  color: var(--ink);
  border-radius: 999px;
  padding: 7px 14px;
  font-size: 0.95rem;
  cursor: pointer;
  font-family: inherit;
  box-shadow: 2px 2px 0 rgba(0, 0, 0, 0.3);
}
.filter-btn:hover { border-color: var(--accent); }
.filter-btn.active { background: #1a1a1a; border-color: #1a1a1a; color: #fff; font-weight: 700; }
.work-card.hidden { display: none; }
.sub-filters { margin-top: -8px; }
.sub-filters .filter-btn { font-size: 0.88rem; padding: 5px 12px; }

/* ---- Experience ---- */
.job {
  background: var(--window);
  border: 2px solid #1a1a1a;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 14px;
  box-shadow: 4px 4px 0 rgba(0, 0, 0, 0.3);
}
.job h3 { margin: 0; font-size: 1.15rem; }
.job .meta { color: var(--muted); font-size: 0.95rem; margin: 2px 0 8px; }
.job p { margin: 0; color: var(--muted); }

/* ---- About ---- */
.skills { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 12px; }
.skill {
  background: var(--window);
  border: 2px solid #1a1a1a;
  border-radius: 999px;
  padding: 5px 12px;
  font-size: 0.9rem;
  box-shadow: 2px 2px 0 rgba(0, 0, 0, 0.3);
}

/* ---- Contact ---- */
.contact-box {
  background: var(--window);
  border: 2px solid #1a1a1a;
  border-radius: 12px;
  padding: 22px;
  box-shadow: 4px 4px 0 rgba(0, 0, 0, 0.3);
}
.contact-box p { margin: 6px 0; }
.btn {
  display: inline-block;
  background: #1a1a1a;
  color: #fff;
  text-decoration: none;
  border-radius: 999px;
  padding: 10px 18px;
  font-weight: 700;
  margin-top: 10px;
  border: 2px solid #1a1a1a;
  box-shadow: 3px 3px 0 rgba(0, 0, 0, 0.3);
}
.btn:hover { background: var(--accent); border-color: var(--accent); color: #fff; text-decoration: none; }
.btn-ghost { background: #fff; color: var(--ink); }
.btn-ghost:hover { background: var(--accent-soft); color: var(--accent-ink); border-color: var(--accent); }

/* ---- Footer ---- */
.site-footer {
  margin-top: 40px;
  padding: 18px 0 28px;
  color: #fff;
  font-size: 0.9rem;
  text-align: center;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.7);
}
.site-footer a { color: #fff; }
.stars { letter-spacing: 0.3em; color: #ffd700; text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.7); }

@media (max-width: 600px) {
  .hero h1 { font-size: 2.3rem; }
  .window-body { padding: 16px 16px 20px; }
  .menubar { font-size: 1.15rem; }
}
