(function () {
  'use strict';
  if (window.__MEADOWFALL_BLOOM_MOUNTED__) return;
  window.__MEADOWFALL_BLOOM_MOUNTED__ = true;

  var root = document.getElementById('meadowfall-bloom-root');
  if (!root) {
    root = document.createElement('div');
    root.id = 'meadowfall-bloom-root';
    document.body.appendChild(root);
  }

  // === 1. SCOPED STYLES (7 Dynamic Seasonal/Event Themes + Compact Chat Preview) ===
  var CSS = [
    ':root{--mb-card:rgba(17,25,40,0.94);--mb-gold:#f5d896;--mb-gold-dim:#bfa163;--mb-mint:#8be0c0;--mb-text:#f6f3eb;--mb-muted:#a6b4c8;--mb-reg:#cbd4e2;--mb-com:#7de2b8;--mb-rare:#66beff;--mb-ur:#cc88ff;--mb-leg:#ffd369;--mb-border:rgba(245,216,150,0.28);}',
    '*{box-sizing:border-box;margin:0;padding:0;}',
    'html,body{background:#0b111d;color:var(--mb-text);font-family:"Segoe UI",system-ui,-apple-system,sans-serif;overflow-x:hidden;}',
    '.mb-wrap{position:relative;max-width:960px;margin:0 auto;padding:12px 12px 26px;background:radial-gradient(circle at 50% 6%,#1a2e42 0%,#0d1526 56%,#070b14 100%);min-height:100vh;}',
    '#mb-burst-canvas{position:fixed;inset:0;width:100%;height:100%;z-index:950;pointer-events:none;}',
    '.mb-top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:10px 14px;background:var(--mb-card);border:1px solid var(--mb-border);border-radius:14px;box-shadow:0 8px 24px rgba(0,0,0,0.4);}',
    '.mb-brand{display:flex;align-items:center;gap:10px;}',
    '.mb-emblem{width:36px;height:36px;border-radius:50%;background:radial-gradient(circle,rgba(245,216,150,0.3),rgba(20,36,48,0.92));border:1.5px solid var(--mb-gold);display:grid;place-items:center;font-size:18px;}',
    '.mb-brand h1{font-family:Georgia,serif;font-size:0.96rem;letter-spacing:0.03em;color:var(--mb-gold);}',
    '.mb-brand p{font-size:0.72rem;color:var(--mb-muted);}',
    '.mb-wallet{display:flex;flex-wrap:wrap;align-items:center;gap:6px;}',
    '.mb-pill{display:inline-flex;align-items:center;gap:4px;padding:5px 10px;border-radius:999px;background:rgba(10,15,28,0.85);border:1px solid rgba(255,255,255,0.14);font-size:0.78rem;font-weight:700;}',
    '.mb-pill.sun{border-color:rgba(255,211,105,0.55);color:#fff0c2;}',
    '.mb-pill.cny{border-color:rgba(255,160,110,0.45);color:#ffd4ba;}',
    '.mb-btn{cursor:pointer;border:1px solid var(--mb-border);background:rgba(245,216,150,0.12);color:var(--mb-gold);padding:5px 10px;border-radius:999px;font-size:0.74rem;font-weight:600;transition:transform .14s,background .18s;}',
    '.mb-btn:hover{background:rgba(245,216,150,0.24);transform:translateY(-1px);}',
    '.mb-btn.mint{border-color:rgba(139,224,192,0.5);color:#a7f3d8;background:rgba(139,224,192,0.12);}',
    '.mb-evbar{margin-top:10px;padding:8px 12px;border-radius:10px;background:rgba(14,22,36,0.82);border:1px solid rgba(255,255,255,0.1);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:0.76rem;color:var(--mb-muted);}',
    '.mb-evbar strong{color:var(--mb-gold);}',
    '.mb-tabs{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;}',
    '.mb-tab{flex:1 1 200px;cursor:pointer;text-align:left;padding:9px 12px;border-radius:12px;background:rgba(16,24,40,0.78);border:1px solid rgba(255,255,255,0.12);color:var(--mb-text);transition:all .18s;}',
    '.mb-tab:hover:not(.locked){border-color:rgba(245,216,150,0.5);}',
    '.mb-tab.active{background:linear-gradient(135deg,rgba(35,38,76,0.94),rgba(18,33,52,0.94));border-color:var(--mb-gold);box-shadow:0 0 18px rgba(245,216,150,0.18);}',
    '.mb-tab.locked{opacity:0.46;cursor:not-allowed;filter:grayscale(0.5);}',
    '.mb-badge{display:inline-block;font-size:0.62rem;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;padding:2px 7px;border-radius:999px;margin-bottom:3px;}',
    '.mb-badge.lim{background:linear-gradient(90deg,#b86bff,#f59f64);color:#fff;}',
    '.mb-badge.off{background:rgba(255,110,110,0.24);color:#ffadad;border:1px solid rgba(255,110,110,0.45);}',
    '.mb-badge.std{background:rgba(139,224,192,0.2);color:#b5f7df;border:1px solid rgba(139,224,192,0.4);}',
    '.mb-tab-t{font-family:Georgia,serif;font-size:0.9rem;font-weight:700;color:var(--mb-gold);}',
    '.mb-tab-s{font-size:0.7rem;color:var(--mb-muted);margin-top:1px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}',
    '.mb-stage{margin-top:10px;border-radius:16px;border:1px solid var(--mb-border);background:var(--mb-card);overflow:hidden;box-shadow:0 14px 36px rgba(0,0,0,0.48);}',
    '.mb-hero{padding:16px 18px;display:grid;grid-template-columns:1.45fr 0.75fr;gap:14px;align-items:center;}',
    /* 7 Dynamic Banner Themes */
    '.mb-hero.theme-night{background:radial-gradient(circle at 75% 30%,rgba(176,108,255,0.28),transparent 58%),linear-gradient(135deg,#121a35 0%,#1d1638 100%);}',
    '.mb-hero.theme-dawn{background:radial-gradient(circle at 75% 30%,rgba(255,206,110,0.28),transparent 58%),linear-gradient(135deg,#1d1a30 0%,#2d1e2e 100%);}',
    '.mb-hero.theme-std{background:radial-gradient(circle at 75% 30%,rgba(139,224,192,0.24),transparent 58%),linear-gradient(135deg,#102032 0%,#142d3b 100%);}',
    '.mb-hero.theme-winter{background:radial-gradient(circle at 75% 30%,rgba(150,220,255,0.28),transparent 58%),linear-gradient(135deg,#0f1f33 0%,#1b2c44 100%);}',
    '.mb-hero.theme-sea{background:radial-gradient(circle at 75% 30%,rgba(72,216,228,0.28),transparent 58%),linear-gradient(135deg,#0c2233 0%,#123645 100%);}',
    '.mb-hero.theme-forest{background:radial-gradient(circle at 75% 30%,rgba(122,226,158,0.26),transparent 58%),linear-gradient(135deg,#0f231e 0%,#183226 100%);}',
    '.mb-hero.theme-autumn{background:radial-gradient(circle at 75% 30%,rgba(245,152,86,0.28),transparent 58%),linear-gradient(135deg,#291a16 0%,#36201a 100%);}',
    '.mb-hero.theme-rose{background:radial-gradient(circle at 75% 30%,rgba(255,126,168,0.28),transparent 58%),linear-gradient(135deg,#2a1426 0%,#381928 100%);}',
    '.mb-hero h2{font-family:Georgia,serif;font-size:1.38rem;color:var(--mb-gold);margin:4px 0 6px;}',
    '.mb-hero-desc{font-size:0.8rem;line-height:1.48;color:#dbe2f0;margin-bottom:10px;}',
    '.mb-feat{display:flex;flex-direction:column;gap:5px;}',
    '.mb-chip{display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:8px;background:rgba(8,13,24,0.62);border:1px solid rgba(255,255,255,0.1);font-size:0.78rem;}',
    '.mb-chip.leg{border-color:rgba(255,211,105,0.55);}',
    '.mb-chip.ur{border-color:rgba(204,136,255,0.45);}',
    '.mb-rtag{font-size:0.6rem;font-weight:800;padding:2px 6px;border-radius:5px;text-transform:uppercase;white-space:nowrap;}',
    '.r-reg{background:rgba(203,212,226,0.14);color:var(--mb-reg);border:1px solid rgba(203,212,226,0.32);}',
    '.r-com{background:rgba(125,226,184,0.18);color:#9ff5d1;border:1px solid rgba(125,226,184,0.45);}',
    '.r-rare{background:rgba(102,190,255,0.2);color:#9ad4ff;border:1px solid rgba(102,190,255,0.52);}',
    '.r-ur{background:rgba(204,136,255,0.22);color:#e7c2ff;border:1px solid rgba(204,136,255,0.62);}',
    '.r-leg{background:linear-gradient(90deg,#ffd369,#ffa263);color:#1a1204;box-shadow:0 0 10px rgba(255,211,105,0.45);}',
    '.mb-arch-wrap{display:grid;place-items:center;}',
    '.mb-arch{width:144px;height:164px;border-radius:72px 72px 16px 16px;border:1.8px solid rgba(245,216,150,0.52);background:linear-gradient(180deg,rgba(255,248,220,0.08) 0%,rgba(139,224,192,0.08) 65%,rgba(28,36,34,0.75) 100%);display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding-bottom:14px;position:relative;overflow:hidden;}',
    '.mb-arch-glow{position:absolute;top:24px;width:84px;height:84px;border-radius:50%;background:radial-gradient(circle,rgba(245,216,150,0.42),rgba(204,136,255,0.18) 55%,transparent 72%);animation:mbBreathe 3.2s ease-in-out infinite;}',
    '.mb-arch-ico{position:relative;z-index:2;font-size:48px;margin-bottom:4px;animation:mbFloat 3.6s ease-in-out infinite;}',
    '.mb-arch-soil{width:120px;height:18px;border-radius:50%;background:radial-gradient(ellipse at center,#3b5748 0%,#1d2e29 70%,#101621 100%);border-top:1px solid rgba(139,224,192,0.45);}',
    '@keyframes mbBreathe{0%,100%{transform:scale(1);opacity:0.75;}50%{transform:scale(1.14);opacity:1;}}',
    '@keyframes mbFloat{0%,100%{transform:translateY(0);}50%{transform:translateY(-5px);}}',
    '.mb-ctrl{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding:12px 16px;background:rgba(8,13,24,0.86);border-top:1px solid rgba(255,255,255,0.08);}',
    '.mb-pity{display:flex;flex-wrap:wrap;gap:12px;font-size:0.78rem;color:var(--mb-muted);}',
    '.mb-pity strong{color:var(--mb-gold);}',
    '.mb-pulls{display:flex;flex-wrap:wrap;gap:8px;}',
    '.mb-pull-btn{cursor:pointer;border:none;border-radius:12px;padding:9px 16px;font-weight:700;font-size:0.85rem;display:flex;flex-direction:column;align-items:center;min-width:146px;transition:transform .14s,filter .18s;}',
    '.mb-pull-btn small{font-weight:600;font-size:0.68rem;opacity:0.9;margin-top:1px;}',
    '.mb-pull-btn.p1{background:linear-gradient(135deg,#1f465e,#2f697d);color:#fff;border:1px solid rgba(139,224,192,0.45);}',
    '.mb-pull-btn.p10{background:linear-gradient(135deg,#f5d896,#e89e52);color:#1c1204;box-shadow:0 4px 18px rgba(245,216,150,0.3);}',
    '.mb-pull-btn:hover{transform:translateY(-2px);filter:brightness(1.08);}',
    '.mb-rates{display:flex;flex-wrap:wrap;gap:6px 12px;justify-content:center;padding:8px 12px;font-size:0.7rem;color:var(--mb-muted);background:rgba(11,17,30,0.72);border-top:1px solid rgba(255,255,255,0.06);}',
    /* Garden Panel */
    '.mb-garden{margin-top:12px;padding:14px;border-radius:16px;background:linear-gradient(180deg,rgba(16,26,40,0.96),rgba(11,19,30,0.96));border:1px solid var(--mb-border);display:none;}',
    '.mb-garden.show{display:block;animation:mbFadeIn .3s ease-out;}',
    '@keyframes mbFadeIn{from{opacity:0;transform:translateY(10px);}to{opacity:1;transform:translateY(0);}}',
    '.mb-ghead{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;}',
    '.mb-ghead h3{font-family:Georgia,serif;color:var(--mb-gold);font-size:1.02rem;}',
    '.mb-ghint{font-size:0.76rem;color:#b9e8d7;margin-bottom:12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;padding:7px 12px;border-radius:9px;background:rgba(139,224,192,0.08);border:1px dashed rgba(139,224,192,0.3);}',
    '.mb-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(154px,1fr));gap:10px;}',
    '.mb-grid.single{grid-template-columns:minmax(220px,280px);justify-content:center;}',
    '.mb-card{perspective:950px;height:218px;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent;}',
    '.mb-card-in{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform 0.68s cubic-bezier(.2,.85,.32,1.08);}',
    '.mb-card.blooming .mb-card-in{animation:mbSwell .32s ease-out;}',
    '@keyframes mbSwell{0%{transform:scale(1);}55%{transform:scale(1.07);}100%{transform:scale(1);}}',
    '.mb-card.flipped .mb-card-in{transform:rotateY(180deg);}',
    '.mb-card.flipped{cursor:default;}',
    '.mb-face{position:absolute;inset:0;backface-visibility:hidden;border-radius:14px;padding:11px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;}',
    '.mb-back{background:radial-gradient(circle at 50% 38%,#1d3548 0%,#111c2d 68%,#0b121e 100%);border:1.5px solid rgba(245,216,150,0.34);align-items:center;text-align:center;transition:transform .18s,border-color .18s;}',
    '.mb-card:not(.flipped):hover .mb-back{transform:translateY(-3px);border-color:var(--mb-gold);}',
    '.mb-slot{font-size:0.64rem;color:var(--mb-muted);letter-spacing:0.06em;text-transform:uppercase;align-self:flex-start;}',
    '.mb-bud-stage{position:relative;width:96px;height:122px;display:grid;place-items:center;}',
    '.mb-bud-halo{position:absolute;width:72px;height:72px;top:12px;border-radius:50%;filter:blur(11px);opacity:0.54;animation:mbHalo 2.4s ease-in-out infinite;}',
    '@keyframes mbHalo{0%,100%{transform:scale(0.92);opacity:0.42;}50%{transform:scale(1.14);opacity:0.82;}}',
    '.mb-bud-svg{width:86px;height:116px;position:relative;z-index:2;transform-origin:50% 92%;animation:mbSway 3.5s ease-in-out infinite;}',
    '@keyframes mbSway{0%,100%{transform:rotate(-2deg);}50%{transform:rotate(2.2deg);}}',
    '.mb-card:not(.flipped):hover .mb-bud-svg{animation:mbWiggle .42s ease-in-out infinite alternate;}',
    '@keyframes mbWiggle{from{transform:rotate(-4deg) scale(1.04);}to{transform:rotate(4deg) scale(1.07);}}',
    '.mb-cta{font-size:0.68rem;font-weight:700;color:var(--mb-gold);padding:3px 10px;border-radius:999px;background:rgba(245,216,150,0.12);border:1px solid rgba(245,216,150,0.3);}',
    '.mb-back.hint-regular .mb-bud-halo{background:rgba(203,212,226,0.3);}',
    '.mb-back.hint-common{border-color:rgba(125,226,184,0.5);box-shadow:0 0 12px rgba(125,226,184,0.18);}',
    '.mb-back.hint-common .mb-bud-halo{background:rgba(125,226,184,0.54);}',
    '.mb-back.hint-rare{border-color:rgba(102,190,255,0.65);box-shadow:0 0 16px rgba(102,190,255,0.28);}',
    '.mb-back.hint-rare .mb-bud-halo{background:rgba(102,190,255,0.72);}',
    '.mb-back.hint-ur{border-color:rgba(204,136,255,0.82);box-shadow:0 0 22px rgba(204,136,255,0.45);}',
    '.mb-back.hint-ur .mb-bud-halo{background:rgba(204,136,255,0.88);}',
    '.mb-back.hint-legend{border:2px solid #ffd875;box-shadow:0 0 26px rgba(255,211,105,0.8),inset 0 0 18px rgba(255,174,92,0.3);animation:mbLegPulse 1.3s ease-in-out infinite;}',
    '.mb-back.hint-legend .mb-bud-halo{background:radial-gradient(circle,#fff2b2,#ffd369 50%,#cc88ff);opacity:0.92;}',
    '.mb-back.hint-legend .mb-bud-svg{animation:mbLegTremble .85s ease-in-out infinite;}',
    '.mb-back.hint-blind{border-color:rgba(139,224,192,0.38)!important;box-shadow:none!important;animation:none!important;}',
    '.mb-back.hint-blind .mb-bud-halo{background:rgba(139,224,192,0.36)!important;}',
    '.mb-back.hint-blind .mb-bud-svg{animation:mbSway 3.5s ease-in-out infinite!important;}',
    '@keyframes mbLegPulse{0%,100%{box-shadow:0 0 20px rgba(255,211,105,0.72);}50%{box-shadow:0 0 34px rgba(255,226,138,1),0 0 50px rgba(204,136,255,0.52);}}',
    '@keyframes mbLegTremble{0%,100%{transform:rotate(-2.5deg) scale(1.03);}50%{transform:rotate(2.5deg) scale(1.08);}}',
    '.mb-front{transform:rotateY(180deg);background:#121b2e;border:1.5px solid rgba(255,255,255,0.16);}',
    '.mb-front.c-reg{border-color:rgba(203,212,226,0.34);background:linear-gradient(160deg,#171e2d,#0f1420);}',
    '.mb-front.c-com{border-color:rgba(125,226,184,0.55);background:linear-gradient(160deg,#122926,#0d1822);}',
    '.mb-front.c-rare{border-color:rgba(102,190,255,0.72);background:linear-gradient(160deg,#122845,#0d1628);box-shadow:inset 0 0 20px rgba(102,190,255,0.18);}',
    '.mb-front.c-ur{border-color:rgba(204,136,255,0.88);background:linear-gradient(160deg,#2b1947,#131329);box-shadow:0 0 18px rgba(204,136,255,0.32),inset 0 0 22px rgba(204,136,255,0.22);}',
    '.mb-front.c-leg{border:2px solid #ffd875;background:linear-gradient(155deg,#423011 0%,#27193f 55%,#171326 100%);box-shadow:0 0 26px rgba(255,211,105,0.6),inset 0 0 28px rgba(255,211,105,0.28);}',
    '.mb-flabel{font-size:0.66rem;color:var(--mb-gold);font-weight:700;margin-top:2px;}',
    '.mb-cicon{font-size:34px;text-align:center;margin:2px 0;}',
    '.mb-cname{font-family:Georgia,serif;font-size:0.84rem;font-weight:700;text-align:center;line-height:1.22;}',
    '.mb-ccat{font-size:0.64rem;text-align:center;color:var(--mb-muted);margin-top:2px;}',
    '.mb-clore{font-size:0.65rem;color:#ccd6eb;text-align:center;line-height:1.3;margin-top:3px;}',
    '.mb-uptag{position:absolute;top:6px;right:6px;font-size:0.56rem;font-weight:800;padding:2px 5px;border-radius:4px;background:linear-gradient(90deg,#ff79ac,#ffc05c);color:#1c0c10;}',
    '.mb-shake{animation:mbShake .4s cubic-bezier(.36,.07,.19,.97) both;}',
    '@keyframes mbShake{10%,90%{transform:translate3d(-2px,1px,0);}20%,80%{transform:translate3d(4px,-2px,0);}30%,50%,70%{transform:translate3d(-4px,2px,0);}40%,60%{transform:translate3d(4px,-2px,0);}}',
    '#mb-leg-ov{position:fixed;inset:0;z-index:1050;background:radial-gradient(circle at 50% 46%,rgba(56,36,12,0.93),rgba(7,10,20,0.97));display:none;align-items:center;justify-content:center;flex-direction:column;padding:18px;cursor:pointer;}',
    '#mb-leg-ov.active{display:flex;}',
    '#mb-leg-cv{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;}',
    '.mb-leg-txt{position:relative;z-index:2;text-align:center;margin-top:200px;}',
    '.mb-leg-txt .t1{font-family:Georgia,serif;font-size:0.86rem;letter-spacing:0.15em;color:#ffe28a;text-transform:uppercase;}',
    '.mb-leg-txt .t2{font-family:Georgia,serif;font-size:1.65rem;color:#fff7dc;text-shadow:0 0 24px rgba(255,211,105,0.95);margin:6px 0 3px;}',
    '.mb-leg-txt .t3{font-size:0.84rem;color:#e2d4f8;}',
    '.mb-leg-txt .t4{font-size:0.72rem;color:var(--mb-gold-dim);margin-top:12px;}',
    '.mb-mbg{position:fixed;inset:0;z-index:800;background:rgba(4,7,15,0.78);display:none;align-items:center;justify-content:center;padding:12px;}',
    '.mb-mbg.open{display:flex;}',
    '.mb-modal{width:100%;max-width:480px;max-height:82vh;overflow-y:auto;background:#121a2e;border:1px solid var(--mb-border);border-radius:16px;padding:16px;}',
    '.mb-mhead{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;}',
    '.mb-mhead h3{font-family:Georgia,serif;color:var(--mb-gold);font-size:1rem;}',
    '.mb-mx{cursor:pointer;background:none;border:1px solid rgba(255,255,255,0.22);color:#fff;width:28px;height:28px;border-radius:50%;font-size:0.95rem;}',
    '.mb-packs{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px;}',
    '.mb-pack{cursor:pointer;padding:11px 8px;border-radius:10px;background:rgba(255,255,255,0.04);border:1px solid rgba(245,216,150,0.28);color:var(--mb-text);text-align:center;}',
    '.mb-pack:hover{background:rgba(245,216,150,0.16);}',
    '.mb-copybox{margin-top:10px;padding:10px;border-radius:10px;background:rgba(6,10,19,0.92);border:1px solid rgba(139,224,192,0.4);display:none;}',
    '.mb-copybox.show{display:block;}',
    '.mb-copybox textarea{width:100%;height:110px;background:transparent;border:none;color:#d6f7ea;font-family:Consolas,monospace;font-size:0.74rem;resize:vertical;outline:none;}',
    '.mb-toast{position:fixed;bottom:14px;left:50%;transform:translateX(-50%) translateY(18px);background:rgba(18,28,46,0.96);border:1px solid var(--mb-gold);color:var(--mb-gold);padding:8px 16px;border-radius:999px;font-size:0.78rem;font-weight:600;opacity:0;pointer-events:none;transition:all .22s;z-index:1200;white-space:nowrap;}',
    '.mb-toast.show{opacity:1;transform:translateX(-50%) translateY(0);}',
    '@media(max-width:640px){.mb-hero{grid-template-columns:1fr;text-align:center;}.mb-arch{width:120px;height:138px;}.mb-pulls{width:100%;}.mb-pull-btn{flex:1;min-width:128px;}}'
  ].join('\n');

  var styleEl = document.createElement('style');
  styleEl.textContent = CSS;
  document.head.appendChild(styleEl);

  // === 2. DEFAULT FALLBACK DATA (100% Outfit & Weapon Skin; Overridden Dynamically by AI!) ===
  var BLOOM_META = {
    'Regular':    { flower: 'Hoa Cúc Dại',   emoji: '🌼', budTop: '#eef2f9', budMid: '#a9b6c9', petalColor: '#dfe6f2', inner: '#fff8e0', hint: 'hint-regular', rCls: 'r-reg', cCls: 'c-reg' },
    'Common':     { flower: 'Hoa Linh Lan',  emoji: '🌿', budTop: '#c4fae3', budMid: '#48b88c', petalColor: '#7de2b8', inner: '#ecfff7', hint: 'hint-common',  rCls: 'r-com', cCls: 'c-com' },
    'Rare':       { flower: 'Hoa Lưu Ly',    emoji: '💠', budTop: '#9fd8ff', budMid: '#4396e6', petalColor: '#66beff', inner: '#e0f4ff', hint: 'hint-rare',    rCls: 'r-rare', cCls: 'c-rare' },
    'Ultra Rare': { flower: 'Hoa Diên Vĩ',   emoji: '🪻', budTop: '#e7b8ff', budMid: '#9a4de6', petalColor: '#cc88ff', inner: '#f9e3ff', hint: 'hint-ur',      rCls: 'r-ur',  cCls: 'c-ur' },
    'Legend':     { flower: 'Hoa Hồng Vàng', emoji: '🌹', budTop: '#fff3ba', budMid: '#f2a93b', petalColor: '#ffd369', inner: '#fffbe6', hint: 'hint-legend',  rCls: 'r-leg', cCls: 'c-leg' }
  };

  var VALID_THEMES = { night: 'theme-night', dawn: 'theme-dawn', std: 'theme-std', winter: 'theme-winter', sea: 'theme-sea', forest: 'theme-forest', autumn: 'theme-autumn', rose: 'theme-rose' };

  var DEFAULT_PRESETS = {
    limited_night: {
      id: 'limited_night', type: 'limited', name: 'Dạ Khúc Mưa Đêm', theme: 'night', icon: '🪻',
      desc: 'Banner Trang Phục & Skin Vũ Khí giới hạn 6 ngày theo sự kiện Phố Cổ Montclair. 10 hạt bảo hiểm Rare+, Ultra Rare 1.9%, Hoa Hồng Vàng Legend 0.5% (Soft Pity 74, Hard Pity 90).',
      featuredLegend: [
        { name: 'Lễ Phục Tinh Hà Mưa Đêm', cat: 'Trang Phục · Limited', icon: '👗', lore: 'Bộ lễ phục nhung xanh đêm viền ánh sao rơi mỗi bước đi dưới mưa.' },
        { name: 'Skin: Đèn Lồng Sao Đêm', cat: 'Skin Vũ Khí Pháp Sư · Limited', icon: '🏮', lore: 'Pháp trượng lồng đèn ánh lam kéo theo vệt sao đêm mỗi lần xuất chiêu.' },
        { name: 'Skin: Song Đao Nguyệt Ảnh', cat: 'Skin Vũ Khí Thích Khách · Limited', icon: '🗡️', lore: 'Hai lưỡi đoản đao ánh bạc tím để lại tàn ảnh mưa bụi khi lướt bóng.' }
      ],
      featuredUR: [
        { name: 'Áo Choàng Mưa Phùn Montclair', cat: 'Trang Phục · Limited', icon: '🧥', lore: 'Áo choàng hai lớp cản mưa thanh lịch thêu hoa diên vĩ bạc.' },
        { name: 'Skin: Nỏ Mưa Đêm Bạc', cat: 'Skin Vũ Khí Thợ Săn · Limited', icon: '🏹', lore: 'Nỏ dây cót khảm đá lam bắn ra vệt mũi tên ánh sương.' },
        { name: 'Khăn Choàng Lụa Tím Đêm', cat: 'Phụ Kiện Thời Trang · Limited', icon: '🧣', lore: 'Khăn lụa mỏng ánh tím thẫm bay nhẹ theo gió phố cổ.' }
      ]
    },
    limited_dawn: {
      id: 'limited_dawn', type: 'limited', name: 'Bình Minh Tháp Cổ', theme: 'dawn', icon: '🌹',
      desc: 'Banner Trang Phục & Skin Vũ Khí giới hạn 6 ngày theo sự kiện Briarwood & Silvercrest. 10 hạt bảo hiểm Rare+, Ultra Rare 1.9%, Legend 0.5%.',
      featuredLegend: [
        { name: 'Áo Choàng Hiệp Sĩ Ký Ức', cat: 'Trang Phục · Limited', icon: '🧥', lore: 'Bộ giáp lễ hoàng gia vạt áo ánh bình minh rực rỡ.' },
        { name: 'Skin: Trượng Ánh Sáng Bình Minh', cat: 'Skin Vũ Khí Trị Liệu Sư · Limited', icon: '✨', lore: 'Pháp trượng pha lê vàng hồng dệt vòng sáng cánh hoa khi hồi máu.' },
        { name: 'Skin: Thánh Kiếm Bình Minh', cat: 'Skin Vũ Khí Hiệp Sĩ · Limited', icon: '⚔️', lore: 'Trường kiếm khắc hoa tuyết giọt rực sáng vệt nắng sớm mỗi nhát chém.' }
      ],
      featuredUR: [
        { name: 'Lễ Phục Sương Mai Silvercrest', cat: 'Trang Phục · Limited', icon: '👘', lore: 'Áo khoác cổ lông trắng kết khuy đồng chạm khắc cầu kỳ.' },
        { name: 'Skin: Cung Nắng Sớm Briarwood', cat: 'Skin Vũ Khí Thợ Săn · Limited', icon: '🏹', lore: 'Cánh cung gỗ bạch dương nạm vàng tỏa bụi sáng lúc giương dây.' },
        { name: 'Giày Chuông Sớm Mai', cat: 'Phụ Kiện Thời Trang · Limited', icon: '👢', lore: 'Đôi bốt da trắng gắn chuông bạc nhỏ ngân nhẹ theo từng bước.' }
      ]
    },
    standard: {
      id: 'standard', type: 'standard', name: 'Kho Báu Windmere', theme: 'std', icon: '🪷',
      desc: 'Luống hoa vĩnh viễn bên Tượng Hoa Chuông Xanh tại Thành Cảng Windmere, quy tụ các bộ Trang Phục cổ điển, Phụ Kiện Thời Trang và Skin Vũ Khí cho cả 5 chức nghiệp.',
      featuredLegend: [
        { name: 'Lễ Phục Chuông Xanh Hoàng Gia', cat: 'Trang Phục · Thường', icon: '👑', lore: 'Bộ cánh cổ điển danh giá nhất Windmere, gấu áo thêu hoa chuông bạc.' },
        { name: 'Skin: Pháp Trượng Khởi Nguyên', cat: 'Skin Vũ Khí Pháp Sư · Thường', icon: '🪄', lore: 'Skin pháp trượng mang dấu ấn hoa đồng hồ bản sơ khai của Meadowfall.' },
        { name: 'Skin: Trường Kiếm Gió Biển', cat: 'Skin Vũ Khí Hiệp Sĩ · Thường', icon: '⚔️', lore: 'Lưỡi kiếm sáng bóng như mây chiều bến cảng Windmere.' }
      ],
      featuredUR: [
        { name: 'Áo Choàng Bồ Công Anh Mạ Vàng', cat: 'Trang Phục · Thường', icon: '🌼', lore: 'Vạt áo nhẹ như tơ, rải ánh cánh bồ công anh mỗi khi lướt gió.' },
        { name: 'Skin: Song Đao Sương Đêm', cat: 'Skin Vũ Khí Thích Khách · Thường', icon: '🗡️', lore: 'Cặp đoản đao khắc vân lá tầm xuân sắc lạnh.' },
        { name: 'Skin: Chuông Bạc Hoa Linh Lan', cat: 'Skin Vũ Khí Trị Liệu Sư · Thường', icon: '🔔', lore: 'Chuông trị liệu tạo hình nhánh linh lan rung vang dịu mắt.' },
        { name: 'Bộ Đồ Thủy Thủ Hải Đăng Solis', cat: 'Trang Phục · Thường', icon: '⚓', lore: 'Set áo khoác hải quân trắng xanh đậm chất vịnh biển châu Âu.' }
      ]
    }
  };

  var DEFAULT_RARE = [
    { name: 'Mũ Beret Lông Vũ Windmere', cat: 'Phụ Kiện Thời Trang', icon: '🎩', lore: 'Mốt mới nhất của giới lữ khách Thành Cảng Windmere.' },
    { name: 'Kính Gọng Vàng Cổ Điển', cat: 'Phụ Kiện Thời Trang', icon: '👓', lore: 'Đeo vào nhìn hiền khô như bác sĩ thú y chăm chỉ.' },
    { name: 'Skin: Kiếm Sắt Rèn Cổ', cat: 'Skin Vũ Khí Hiệp Sĩ', icon: '🗡️', lore: 'Thanh trường kiếm vân thép rèn tay từ xưởng rèn Windmere.' },
    { name: 'Skin: Đoản Đao Da Lộn', cat: 'Skin Vũ Khí Thích Khách', icon: '🔪', lore: 'Chuôi quấn da lộn nâu sẫm gọn gàng, lưỡi mảnh sắc bén.' },
    { name: 'Skin: Trượng Gỗ Khắc Hoa', cat: 'Skin Vũ Khí Pháp Sư / Trị Liệu', icon: '🪄', lore: 'Thân gỗ sồi chạm hoa chuông, đầu trượng khảm đá trong.' },
    { name: 'Skin: Cung Săn Đồng Cỏ', cat: 'Skin Vũ Khí Thợ Săn', icon: '🏹', lore: 'Cánh cung uốn gọn nhẹ, khắc vân lông chim vùng Dandelion.' }
  ];
  var DEFAULT_COMMON = [
    { name: 'Áo Sơ Mi Lanh Đồng Cỏ', cat: 'Trang Phục Thường Ngày', icon: '👔', lore: 'Vải lanh trắng thoáng nhẹ, hợp dạo chơi quanh đồi cỏ.' },
    { name: 'Khăn Choàng Cổ Kẻ Sọc', cat: 'Phụ Kiện Thời Trang', icon: '🧣', lore: 'Len mỏng dệt tay tông be nâu ấm áp kiểu châu Âu.' },
    { name: 'Găng Tay Da Lữ Hành', cat: 'Phụ Kiện Thời Trang', icon: '🧤', lore: 'Da mềm ôm tay, hợp phối với áo choàng đi thám hiểm.' },
    { name: 'Giày Bốt Da Nâu Cổ Thấp', cat: 'Phụ Kiện Thời Trang', icon: '🥾', lore: 'Khâu chỉ nổi chắc chắn, hợp phối nhiều set đồ thường ngày.' },
    { name: 'Dây Ruy Băng Cột Tóc Lụa', cat: 'Phụ Kiện Thời Trang', icon: '🎀', lore: 'Dải lụa mềm điểm xuyết mái tóc ở Phố Cổ Montclair.' },
    { name: 'Vỏ Kiếm / Bao Tên Khắc Đồng', cat: 'Phụ Kiện Skin Vũ Khí', icon: '🛡️', lore: 'Ốp trang trí ánh đồng cổ tăng độ bóng bẩy cho vũ khí.' }
  ];
  var DEFAULT_REGULAR = [
    { name: 'Bột Nhuộm Mây Trắng', cat: 'Nhuộm Trang Phục', icon: '🎨', lore: 'Nhuộm sắc trắng kem dịu mắt cho áo choàng và váy.' },
    { name: 'Bột Nhuộm Xanh Lam Nhạt', cat: 'Nhuộm Trang Phục', icon: '🎨', lore: 'Sắc xanh trời bến cảng Windmere dùng nhuộm trang phục.' },
    { name: 'Bột Nhuộm Vàng Rơm', cat: 'Nhuộm Trang Phục', icon: '🎨', lore: 'Tông vàng nắng nhẹ cho áo khoác và khăn choàng.' },
    { name: 'Cúc Áo Đồng Cổ Điển', cat: 'Phụ Kiện May Mặc', icon: '🪙', lore: 'Dùng đính trang trí áo choàng tại Phố Thợ May.' },
    { name: 'Dây Đeo Vũ Khí Tua Rua', cat: 'Trang Trí Vũ Khí', icon: '🎗️', lore: 'Móc treo trang trí cán kiếm, cung hoặc pháp trượng.' },
    { name: 'Vải Lanh Trơn May Mặc', cat: 'Nguyên Liệu May Trang Phục', icon: '🧵', lore: 'Tấm vải cơ bản dùng may ghép trang phục tại Montclair.' }
  ];
  var TOPUP_PACKS = [
    { cny: 6, seeds: 60, label: 'Gói Mì Gói · 6¥' },
    { cny: 30, seeds: 300, label: 'Thẻ Tháng Nhỏ · 30¥' },
    { cny: 68, seeds: 680, label: 'Gói Chiến Lệnh · 68¥' },
    { cny: 198, seeds: 1980, label: 'Gói Cá Con · 198¥' },
    { cny: 328, seeds: 3280, label: 'Gói Đại Gia · 328¥' },
    { cny: 648, seeds: 6480, label: 'Gói Huyền Thoại · 648¥' }
  ];

  // === 3. DYNAMIC BANNER COMPILER (Reads AI's window.MEADOWFALL_BLOOM Live!) ===
  function normItems(arr, fallbackArr, defCat, defIcon) {
    if (!Array.isArray(arr) || !arr.length) return fallbackArr;
    return arr.map(function (it) {
      if (typeof it === 'string') return { name: it, cat: defCat, icon: defIcon, lore: 'Vật phẩm thời trang tinh xảo trong Meadowfall.' };
      return {
        name: it.name || 'Trang Phục Đặc Biệt',
        cat: it.cat || defCat,
        icon: it.icon || defIcon,
        lore: it.lore || 'Vật phẩm thời trang tinh xảo trong Meadowfall.'
      };
    });
  }
  function makeSub(b) {
    if (b.sub) return b.sub;
    var names = b.featuredLegend.slice(0, 3).map(function (x) { return x.name; }).join(' · ');
    return (b.type === 'limited' ? 'UP Legend (0.5%): ' : 'Vĩnh viễn: ') + names;
  }
  function buildBannerObj(raw, id, type, fallback) {
    var src = raw || fallback;
    var themeKey = (src.theme || fallback.theme || 'night').replace(/^theme-/, '');
    var obj = {
      id: id,
      type: type,
      name: src.name || fallback.name,
      theme: VALID_THEMES[themeKey] || 'theme-night',
      icon: src.icon || fallback.icon || '🌸',
      desc: src.desc || fallback.desc,
      daysLeft: typeof src.daysLeft === 'number' ? src.daysLeft : null,
      featuredLegend: normItems(src.featuredLegend, fallback.featuredLegend, type === 'limited' ? 'Trang Phục · Limited' : 'Trang Phục · Thường', '👗'),
      featuredUR: normItems(src.featuredUR, fallback.featuredUR, type === 'limited' ? 'Phụ Kiện / Skin · Limited' : 'Trang Phục / Skin', '✨')
    };
    obj.sub = makeSub(obj);
    return obj;
  }

  var cfg = window.MEADOWFALL_BLOOM || {};
  var POOL_RARE = normItems(cfg.customRare, DEFAULT_RARE, 'Phụ Kiện / Skin Rare', '💠');
  var POOL_COMMON = normItems(cfg.customCommon, DEFAULT_COMMON, 'Trang Phục Common', '🌿');
  var POOL_REGULAR = normItems(cfg.customRegular, DEFAULT_REGULAR, 'Nhuộm / Phụ Kiện', '🎨');

  var BANNERS = {};
  var BANNER_ORDER = [];

  // Build Standard Banner (always present, overridable via cfg.standardBanner)
  var stdObj = buildBannerObj(cfg.standardBanner, 'standard', 'standard', DEFAULT_PRESETS.standard);

  // Build Dynamic Limited Banner(s) from cfg.limitedBanners OR cfg.limitedBanner OR fallback preset!
  var hasCustomLim = false;
  if (Array.isArray(cfg.limitedBanners) && cfg.limitedBanners.length) {
    hasCustomLim = true;
    cfg.limitedBanners.forEach(function (lb, idx) {
      var bid = lb.id || ('limited_' + idx);
      BANNERS[bid] = buildBannerObj(lb, bid, 'limited', DEFAULT_PRESETS.limited_night);
      BANNER_ORDER.push(bid);
    });
  } else if (cfg.limitedBanner && typeof cfg.limitedBanner === 'object') {
    hasCustomLim = true;
    BANNERS.limited = buildBannerObj(cfg.limitedBanner, 'limited', 'limited', DEFAULT_PRESETS.limited_night);
    BANNER_ORDER.push('limited');
  } else {
    // Legacy preset fallback
    BANNERS.limited_night = buildBannerObj(null, 'limited_night', 'limited', DEFAULT_PRESETS.limited_night);
    BANNERS.limited_dawn = buildBannerObj(null, 'limited_dawn', 'limited', DEFAULT_PRESETS.limited_dawn);
    BANNER_ORDER.push('limited_night', 'limited_dawn');
  }
  BANNERS.standard = stdObj;
  BANNER_ORDER.push('standard');

  var STANDARD_LEGEND = BANNERS.standard.featuredLegend;
  var STANDARD_UR = BANNERS.standard.featuredUR;

  var limitedOpen = cfg.limitedOpen !== false;
  var initialActive = 'standard';
  if (cfg.activeTab && BANNERS[cfg.activeTab]) initialActive = cfg.activeTab;
  else if (cfg.banner && BANNERS[cfg.banner]) initialActive = cfg.banner;
  else if (limitedOpen) initialActive = BANNER_ORDER[0];
  if (!limitedOpen && BANNERS[initialActive].type === 'limited') initialActive = 'standard';

  var state = {
    seeds: typeof cfg.seeds === 'number' ? cfg.seeds : 3200,
    cnySpent: typeof cfg.cnySpent === 'number' ? cfg.cnySpent : 0,
    activeBanner: initialActive,
    limitedOpen: limitedOpen,
    limitedDaysLeft: typeof cfg.limitedDaysLeft === 'number' ? cfg.limitedDaysLeft : 6,
    pityLim: typeof cfg.pityLim === 'number' ? cfg.pityLim : 0,
    pityStd: typeof cfg.pityStd === 'number' ? cfg.pityStd : 0,
    guaranteeLim: !!cfg.guaranteeLim,
    blindMode: !!cfg.blindMode,
    soundOn: true,
    totalPulls: 0,
    lastBatch: null
  };

  // === 4. BUILD DOM ===
  root.innerHTML = [
    '<canvas id="mb-burst-canvas"></canvas>',
    '<div class="mb-wrap" id="mb-app">',
    '  <div class="mb-top">',
    '    <div class="mb-brand"><div class="mb-emblem">🌸</div><div><h1>MEADOWFALL · VƯỜN BLOOMING (TRANG PHỤC & SKIN VŨ KHÍ)</h1><p id="mb-whale">Đảng Cày Chay Trong Sáng</p></div></div>',
    '    <div class="mb-wallet">',
    '      <div class="mb-pill sun">☀️ <span id="mb-seeds">0</span> Hạt Nắng</div>',
    '      <div class="mb-pill cny">💸 ¥<span id="mb-cny">0</span></div>',
    '      <button class="mb-btn" id="mb-btn-topup">+ Nạp ¥</button>',
    '      <button class="mb-btn" id="mb-btn-sound">🔊 Tiếng: Bật</button>',
    '    </div>',
    '  </div>',
    '  <div class="mb-evbar">',
    '    <span id="mb-evtxt"></span>',
    '    <div style="display:flex;gap:6px;flex-wrap:wrap;">',
    '      <button class="mb-btn" id="mb-btn-blind">👁️ Hào quang nụ: Hiện</button>',
    '    </div>',
    '  </div>',
    '  <div class="mb-tabs" id="mb-tabs"></div>',
    '  <div class="mb-stage">',
    '    <div class="mb-hero theme-night" id="mb-hero">',
    '      <div>',
    '        <span class="mb-badge lim" id="mb-hbadge"></span>',
    '        <h2 id="mb-htitle"></h2>',
    '        <p class="mb-hero-desc" id="mb-hdesc"></p>',
    '        <div class="mb-feat" id="mb-hfeat"></div>',
    '      </div>',
    '      <div class="mb-arch-wrap"><div class="mb-arch"><div class="mb-arch-glow"></div><div class="mb-arch-ico" id="mb-aico">🪻</div><div class="mb-arch-soil"></div></div></div>',
    '    </div>',
    '    <div class="mb-ctrl">',
    '      <div class="mb-pity">',
    '        <span>Pity Legend (0.5%): <strong id="mb-pity">0 / 90</strong></span>',
    '        <span id="mb-gwrap">Bảo hiểm: <strong id="mb-gval">50/50</strong></span>',
    '      </div>',
    '      <div class="mb-pulls">',
    '        <button class="mb-pull-btn p1" id="mb-p1"><span>🌱 Gieo 1 Hạt</span><small>☀️ 160 Hạt Nắng</small></button>',
    '        <button class="mb-pull-btn p10" id="mb-p10"><span>🌸 Gieo 10 Hạt</span><small>☀️ 1,600 · Bảo hiểm Rare+</small></button>',
    '      </div>',
    '    </div>',
    '    <div class="mb-rates">',
    '      <span>🌼 Regular: 58%</span><span>🌿 Common: 28%</span><span>💠 Rare: 11.6% (10 hạt Rare+)</span><span>🪻 Ultra Rare: 1.9%</span><span>🌹 Legend: 0.5% (Pity 74/90)</span>',
    '    </div>',
    '  </div>',
    '  <div class="mb-garden" id="mb-garden">',
    '    <div class="mb-ghead">',
    '      <h3 id="mb-gtitle">🌱 Luống Hoa Vừa Nảy Nụ</h3>',
    '      <div style="display:flex;gap:6px;flex-wrap:wrap;">',
    '        <button class="mb-btn" id="mb-btn-all">✨ Nở Nhanh Hết</button>',
    '        <button class="mb-btn mint" id="mb-btn-copy">📋 Copy Kết Quả Dán Vào Chat</button>',
    '      </div>',
    '    </div>',
    '    <div class="mb-ghint">',
    '      <span>👆 <strong>Bấm trực tiếp vào từng nụ hoa</strong> để làm hoa bung nở kèm hiệu ứng & âm thanh!</span>',
    '      <span id="mb-prog">Đã nở: <strong>0 / 0</strong></span>',
    '    </div>',
    '    <div class="mb-grid" id="mb-grid"></div>',
    '    <div class="mb-copybox" id="mb-copybox">',
    '      <div style="font-size:0.72rem;color:#9ff5d1;margin-bottom:4px;">📋 Chọn & Copy đoạn dưới đây dán vào khung chat để AI nhận Trang Phục & Skin Vũ Khí:</div>',
    '      <textarea id="mb-copyta" readonly></textarea>',
    '    </div>',
    '  </div>',
    '</div>',
    '<div id="mb-leg-ov"><canvas id="mb-leg-cv"></canvas><div class="mb-leg-txt"><div class="t1">✦ HOA HỒNG VÀNG NỞ RỘ · LEGEND (0.5%) ✦</div><div class="t2" id="mb-lname"></div><div class="t3" id="mb-lsub"></div><div class="t4">(Chạm bất kỳ đâu để nhận hoa về vườn)</div></div></div>',
    '<div class="mb-mbg" id="mb-mtopup"><div class="mb-modal"><div class="mb-mhead"><h3>💳 Nạp Hạt Nắng (Nhân Dân Tệ ¥)</h3><button class="mb-mx" id="mb-mclose">×</button></div><div class="mb-packs" id="mb-packs"></div></div></div>',
    '<div class="mb-toast" id="mb-toast"></div>'
  ].join('');

  var $ = function (id) { return document.getElementById(id); };

  // === 5. WEB AUDIO 5-TIER SOUNDSCAPE ===
  var audioCtx = null;
  function getCtx() {
    if (!state.soundOn) return null;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    } catch (e) { return null; }
  }
  function playNote(freq, dur, type, vol, delay, slideTo) {
    var ctx = getCtx(); if (!ctx) return;
    var now = ctx.currentTime + (delay || 0);
    var osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = type || 'sine'; osc.frequency.setValueAtTime(freq, now);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + dur * 0.85);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol || 0.08, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(now); osc.stop(now + dur + 0.04);
  }
  function playPop(dur, vol, delay, hpFreq) {
    var ctx = getCtx(); if (!ctx) return;
    var now = ctx.currentTime + (delay || 0), len = Math.floor(ctx.sampleRate * dur);
    var buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.25));
    var src = ctx.createBufferSource(); src.buffer = buf;
    var flt = ctx.createBiquadFilter(); flt.type = 'bandpass'; flt.frequency.setValueAtTime(hpFreq || 2200, now);
    var gain = ctx.createGain(); gain.gain.setValueAtTime(vol || 0.04, now); gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    src.connect(flt); flt.connect(gain); gain.connect(ctx.destination);
    src.start(now);
  }
  function playSowSound(count) {
    var ns = count === 10 ? [329.63, 392, 440, 523.25, 587.33, 659.25] : [392, 523.25, 659.25];
    ns.forEach(function (f, i) { playNote(f, 0.3, 'triangle', 0.06, i * 0.05); });
    playPop(0.1, 0.03, 0.02, 2400);
  }
  function playBloomSound(r) {
    playPop(0.11, 0.045, 0, r === 'Legend' ? 3200 : 2200);
    if (r === 'Regular') {
      playNote(440, 0.2, 'sine', 0.055, 0.01, 493.88);
    } else if (r === 'Common') {
      playNote(523.25, 0.25, 'triangle', 0.068, 0.01);
      playNote(659.25, 0.32, 'sine', 0.058, 0.06);
    } else if (r === 'Rare') {
      [587.33, 739.99, 880, 1174.66].forEach(function (f, i) { playNote(f, 0.48, 'sine', 0.075, 0.01 + i * 0.05); });
    } else if (r === 'Ultra Rare') {
      [440, 554.37, 659.25, 880, 1108.73, 1318.51].forEach(function (f, i) { playNote(f, 0.7, 'triangle', 0.088, 0.01 + i * 0.055); });
      playNote(220, 0.9, 'sine', 0.06, 0.02);
    } else if (r === 'Legend') {
      playNote(261.63, 1.35, 'triangle', 0.095, 0);
      playNote(392, 1.35, 'sine', 0.072, 0.04);
      [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98, 2093].forEach(function (f, i) { playNote(f, 1.05, 'triangle', 0.096, 0.05 + i * 0.06); });
      playPop(0.32, 0.06, 0.12, 3600);
    }
  }

  // === 6. PETAL BURST CANVAS ===
  var bCanvas = $('mb-burst-canvas'), bCtx = bCanvas.getContext('2d'), parts = [], waves = [];
  function resizeB() { bCanvas.width = window.innerWidth; bCanvas.height = window.innerHeight; }
  window.addEventListener('resize', resizeB); resizeB();

  function spawnBurst(cx, cy, r) {
    var m = BLOOM_META[r];
    var cnt = r === 'Legend' ? 86 : r === 'Ultra Rare' ? 48 : r === 'Rare' ? 28 : r === 'Common' ? 18 : 11;
    var spdMax = r === 'Legend' ? 11.5 : r === 'Ultra Rare' ? 8.2 : r === 'Rare' ? 6.0 : 4.4;
    waves.push({ x: cx, y: cy, r: 8, maxR: r === 'Legend' ? 250 : r === 'Ultra Rare' ? 170 : 115, c: m.petalColor, a: 0.95, w: r === 'Legend' ? 5 : 2.8 });
    for (var i = 0; i < cnt; i++) {
      var ang = (Math.PI * 2 * i) / cnt + (Math.random() - 0.5) * 0.35, sp = 1.6 + Math.random() * spdMax;
      parts.push({
        x: cx, y: cy, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - (r === 'Legend' ? 1.6 : 0.7),
        s: (i % 3 === 0) ? (2 + Math.random() * 2.8) : (5 + Math.random() * 6.5),
        rot: Math.random() * Math.PI * 2, dr: (Math.random() - 0.5) * 0.22,
        life: 1, dc: r === 'Legend' ? 0.013 : 0.02,
        c: (r === 'Legend' && Math.random() < 0.26) ? '#e5b8ff' : (Math.random() < 0.3 ? m.inner : m.petalColor),
        spark: i % 3 === 0
      });
    }
  }
  function burstTick() {
    bCtx.clearRect(0, 0, bCanvas.width, bCanvas.height);
    for (var i = waves.length - 1; i >= 0; i--) {
      var w = waves[i]; w.r += (w.maxR - w.r) * 0.14 + 2; w.a *= 0.88;
      bCtx.save(); bCtx.strokeStyle = w.c; bCtx.globalAlpha = Math.max(0, w.a); bCtx.lineWidth = w.w;
      bCtx.beginPath(); bCtx.arc(w.x, w.y, w.r, 0, Math.PI * 2); bCtx.stroke(); bCtx.restore();
      if (w.a < 0.02 || w.r >= w.maxR) waves.splice(i, 1);
    }
    for (var j = parts.length - 1; j >= 0; j--) {
      var p = parts[j]; p.x += p.vx; p.y += p.vy; p.vx *= 0.96; p.vy = p.vy * 0.96 + 0.09; p.rot += p.dr; p.life -= p.dc;
      if (p.life <= 0) { parts.splice(j, 1); continue; }
      bCtx.save(); bCtx.translate(p.x, p.y); bCtx.rotate(p.rot); bCtx.globalAlpha = Math.min(1, p.life * 1.4);
      bCtx.fillStyle = p.c; bCtx.shadowColor = p.c; bCtx.shadowBlur = 6;
      if (p.spark) { bCtx.beginPath(); bCtx.arc(0, 0, p.s, 0, Math.PI * 2); bCtx.fill(); }
      else { bCtx.beginPath(); bCtx.moveTo(0, -p.s); bCtx.quadraticCurveTo(p.s * 0.72, 0, 0, p.s); bCtx.quadraticCurveTo(-p.s * 0.72, 0, 0, -p.s); bCtx.fill(); }
      bCtx.restore();
    }
    requestAnimationFrame(burstTick);
  }
  burstTick();

  // === 7. LEGEND GOLDEN ROSE GRAND OVERLAY ===
  var legOv = $('mb-leg-ov'), legCv = $('mb-leg-cv'), legCtx = legCv.getContext('2d'), legId = null;
  function closeLeg() { if (legId) cancelAnimationFrame(legId); legId = null; legOv.classList.remove('active'); }
  legOv.onclick = closeLeg;
  function showLegendOverlay(item) {
    $('mb-lname').textContent = item.icon + ' ' + item.name;
    $('mb-lsub').textContent = item.cat + (item.isUp ? ' · TRÚNG UP LIMITED!' : '');
    legOv.classList.add('active');
    legCv.width = window.innerWidth; legCv.height = window.innerHeight;
    var W = legCv.width, H = legCv.height, cx = W / 2, cy = H * 0.36, t0 = performance.now();
    function draw(now) {
      var t = now - t0, open = Math.min(1, t / 850), ease = 1 - Math.pow(1 - open, 3);
      legCtx.clearRect(0, 0, W, H);
      var halo = legCtx.createRadialGradient(cx, cy, 8, cx, cy, 190 * ease + 20);
      halo.addColorStop(0, 'rgba(255,245,200,0.9)'); halo.addColorStop(0.4, 'rgba(255,204,88,0.5)'); halo.addColorStop(1, 'transparent');
      legCtx.fillStyle = halo; legCtx.beginPath(); legCtx.arc(cx, cy, 210, 0, Math.PI * 2); legCtx.fill();
      [{ n: 12, l: 96, w: 38, c1: '#fff2ba', c2: '#f29f38', s: 0.00035 }, { n: 8, l: 68, w: 28, c1: '#fff8db', c2: '#ffd05c', s: -0.00045 }, { n: 6, l: 42, w: 20, c1: '#ffffff', c2: '#ffe494', s: 0.0006 }].forEach(function (ly, li) {
        var le = Math.max(0, Math.min(1, (t - li * 100) / 680)); if (le <= 0) return;
        var pL = ly.l * (0.3 + 0.7 * (1 - Math.pow(1 - le, 3))), pW = ly.w * (0.35 + 0.65 * le);
        legCtx.save(); legCtx.translate(cx, cy); legCtx.rotate(t * ly.s);
        for (var i = 0; i < ly.n; i++) {
          legCtx.save(); legCtx.rotate((Math.PI * 2 / ly.n) * i);
          legCtx.beginPath(); legCtx.moveTo(0, 0); legCtx.quadraticCurveTo(pW, -pL * 0.55, 0, -pL); legCtx.quadraticCurveTo(-pW, -pL * 0.55, 0, 0);
          var g = legCtx.createLinearGradient(0, 0, 0, -pL); g.addColorStop(0, ly.c1); g.addColorStop(1, ly.c2);
          legCtx.fillStyle = g; legCtx.shadowColor = '#ffd369'; legCtx.shadowBlur = 14; legCtx.fill(); legCtx.restore();
        }
        legCtx.restore();
      });
      if (legOv.classList.contains('active')) legId = requestAnimationFrame(draw);
    }
    legId = requestAnimationFrame(draw);
  }

  // === 8. 5-TIER ROLL LOGIC ===
  var RANK = { 'Regular': 0, 'Common': 1, 'Rare': 2, 'Ultra Rare': 3, 'Legend': 4 };
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function rollOne(banner, forceRarePlus) {
    var isLim = banner.type === 'limited';
    var pity = (isLim ? state.pityLim : state.pityStd) + 1;
    var legRate = 0.005;
    if (pity >= 74) legRate = Math.min(1, 0.005 + (pity - 73) * 0.06);
    if (pity >= 90) legRate = 1.0;
    var r = Math.random(), rarity = 'Regular';
    if (r < legRate) rarity = 'Legend';
    else if (r < legRate + 0.019) rarity = 'Ultra Rare';
    else if (forceRarePlus || r < legRate + 0.019 + 0.116) rarity = 'Rare';
    else if (r < legRate + 0.019 + 0.116 + 0.280) rarity = 'Common';

    var item, isUp = false;
    if (rarity === 'Legend') {
      if (isLim) {
        state.pityLim = 0;
        var win = state.guaranteeLim || Math.random() < 0.5;
        if (win) { item = pick(banner.featuredLegend); isUp = true; state.guaranteeLim = false; }
        else { item = pick(STANDARD_LEGEND); state.guaranteeLim = true; }
      } else { state.pityStd = 0; item = pick(STANDARD_LEGEND); }
    } else {
      if (isLim) state.pityLim = pity; else state.pityStd = pity;
      if (rarity === 'Ultra Rare') {
        if (isLim && Math.random() < 0.55) { item = pick(banner.featuredUR); isUp = true; }
        else item = pick(STANDARD_UR);
      } else if (rarity === 'Rare') item = pick(POOL_RARE);
      else if (rarity === 'Common') item = pick(POOL_COMMON);
      else item = pick(POOL_REGULAR);
    }
    state.totalPulls += 1;
    return {
      name: item.name, cat: item.cat, icon: item.icon, lore: item.lore,
      rarity: rarity, flowerName: BLOOM_META[rarity].flower, flowerEmoji: BLOOM_META[rarity].emoji,
      isUp: isUp, bannerName: banner.name
    };
  }

  function budSVG(r, blind) {
    var m = BLOOM_META[r], top = blind ? '#d7f4e8' : m.budTop, mid = blind ? '#5ab093' : m.budMid;
    var gid = 'mb' + Math.random().toString(36).slice(2, 8);
    return '<svg class="mb-bud-svg" viewBox="0 0 100 136"><defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + top + '"/><stop offset="100%" stop-color="' + mid + '"/></linearGradient></defs><ellipse cx="50" cy="126" rx="34" ry="7" fill="#233b35" stroke="#5cc49c" stroke-opacity="0.4"/><path d="M50 124 Q46 95 50 66" stroke="#60c496" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M48 104 Q28 96 25 84 Q40 86 49 98 Z" fill="#4eb085"/><path d="M50 96 Q72 88 76 76 Q60 79 50 91 Z" fill="#5ec296"/><path d="M36 68 Q50 80 64 68 Q56 60 50 66 Q44 60 36 68 Z" fill="#469e76"/><path d="M50 22 C66 36, 68 58, 50 70 C32 58, 34 36, 50 22 Z" fill="url(#' + gid + ')"/><path d="M50 26 C59 40, 58 58, 50 68 C42 58, 41 40, 50 26 Z" fill="#fff" fill-opacity="0.28"/></svg>';
  }

  function showToast(msg) {
    var t = $('mb-toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(t._tm); t._tm = setTimeout(function () { t.classList.remove('show'); }, 2400);
  }

  // === 9. INTERACTIVE RENDERERS ===
  var curCards = [], bloomed = 0;
  function whaleTitle(c) {
    if (c === 0) return 'Đảng Cày Chay Trong Sáng';
    if (c < 198) return 'Đảng Thẻ Tháng';
    if (c < 648) return 'Cá Con Tập Nạp';
    if (c < 1944) return 'Đảng 648 Chính Hiệu';
    return 'Cá Voi Nuôi Sống Cổ Đông!';
  }
  function getDays(b) {
    return typeof b.daysLeft === 'number' ? b.daysLeft : state.limitedDaysLeft;
  }
  function renderTop() {
    $('mb-seeds').textContent = state.seeds.toLocaleString();
    $('mb-cny').textContent = state.cnySpent.toLocaleString();
    $('mb-whale').textContent = whaleTitle(state.cnySpent);
    $('mb-btn-sound').textContent = state.soundOn ? '🔊 Tiếng: Bật' : '🔇 Tiếng: Tắt';
    $('mb-btn-blind').textContent = state.blindMode ? '🙈 Hào quang: Ẩn' : '👁️ Hào quang: Hiện';
    if (state.limitedOpen) {
      var limNames = BANNER_ORDER.filter(function (k) { return BANNERS[k].type === 'limited'; }).map(function (k) { return BANNERS[k].name; }).join(' & ');
      $('mb-evtxt').innerHTML = '📅 <strong>Đang mở Limited:</strong> ' + limNames + ' (Còn <strong>' + state.limitedDaysLeft + '/6 ngày</strong>)';
    } else {
      $('mb-evtxt').innerHTML = '📅 Đợt Event hiện tại <strong>KHÔNG có Banner Limited</strong> — chỉ mở vĩnh viễn <strong>' + BANNERS.standard.name + '</strong>';
    }
  }
  function renderTabs() {
    var w = $('mb-tabs'); w.innerHTML = '';
    if (!state.limitedOpen && BANNERS[state.activeBanner].type === 'limited') state.activeBanner = 'standard';
    BANNER_ORDER.forEach(function (k) {
      var b = BANNERS[k], closed = b.type === 'limited' && !state.limitedOpen;
      var btn = document.createElement('button');
      btn.className = 'mb-tab' + (state.activeBanner === b.id ? ' active' : '') + (closed ? ' locked' : '');
      var bCls = closed ? 'off' : (b.type === 'limited' ? 'lim' : 'std');
      var bTxt = closed ? 'TẠM ĐÓNG · ĐỢT NÀY KHÔNG CÓ LIMITED' : (b.type === 'limited' ? ('LIMITED · CÒN ' + getDays(b) + '/6 NGÀY') : 'THƯỜNG · VĨNH VIỄN');
      btn.innerHTML = '<span class="mb-badge ' + bCls + '">' + bTxt + '</span><div class="mb-tab-t">' + b.icon + ' ' + b.name + '</div><div class="mb-tab-s">' + b.sub + '</div>';
      btn.onclick = function () {
        if (closed) { showToast('Đợt Event này không mở Banner Limited!'); return; }
        state.activeBanner = b.id; renderTabs(); renderStage();
      };
      w.appendChild(btn);
    });
  }
  function renderStage() {
    var b = BANNERS[state.activeBanner], isLim = b.type === 'limited';
    $('mb-hero').className = 'mb-hero ' + b.theme;
    var hb = $('mb-hbadge');
    hb.className = 'mb-badge ' + (isLim ? 'lim' : 'std');
    hb.textContent = isLim ? ('BANNER LIMITED · CÒN ' + getDays(b) + '/6 NGÀY') : 'BANNER THƯỜNG · MỞ VĨNH VIỄN';
    $('mb-htitle').textContent = b.name;
    $('mb-hdesc').textContent = b.desc;
    $('mb-aico').textContent = b.icon;
    var f = $('mb-hfeat'); f.innerHTML = '';
    b.featuredLegend.slice(0, 3).forEach(function (it) {
      f.innerHTML += '<div class="mb-chip leg"><span class="mb-rtag r-leg">🌹 LEGEND 0.5%</span><span>' + it.icon + ' <strong>' + it.name + '</strong> <small style="color:#a6b4c8">(' + it.cat + ')</small></span></div>';
    });
    b.featuredUR.slice(0, 3).forEach(function (it) {
      f.innerHTML += '<div class="mb-chip ur"><span class="mb-rtag r-ur">🪻 ULTRA RARE 1.9%</span><span>' + it.icon + ' <strong>' + it.name + '</strong></span></div>';
    });
    $('mb-pity').textContent = (isLim ? state.pityLim : state.pityStd) + ' / 90';
    $('mb-gwrap').style.display = isLim ? 'inline' : 'none';
    $('mb-gval').textContent = state.guaranteeLim ? '100% Trúng Limited!' : '50 / 50';
  }

  function updateProg() {
    $('mb-prog').innerHTML = 'Đã nở: <strong>' + bloomed + ' / ' + curCards.length + '</strong> bông';
    if (bloomed === curCards.length && curCards.length > 0) {
      $('mb-gtitle').textContent = '🌸 Toàn Bộ Luống Hoa Đã Bung Nở (' + curCards.length + ' bông)';
    }
  }
  function bloomCard(el, it, showBig) {
    if (el.classList.contains('flipped')) return;
    el.classList.add('blooming');
    var rc = el.getBoundingClientRect();
    playBloomSound(it.rarity);
    spawnBurst(rc.left + rc.width / 2, rc.top + rc.height / 2, it.rarity);
    if (it.rarity === 'Ultra Rare' || it.rarity === 'Legend') {
      var app = $('mb-app'); app.classList.remove('mb-shake'); void app.offsetWidth; app.classList.add('mb-shake');
    }
    setTimeout(function () {
      el.classList.add('flipped'); bloomed += 1; updateProg();
      if (it.rarity === 'Legend' && showBig) showLegendOverlay(it);
    }, 145);
  }

  function renderGarden(results, bannerName, count) {
    var g = $('mb-garden'), grid = $('mb-grid');
    g.classList.add('show');
    $('mb-copybox').classList.remove('show');
    $('mb-gtitle').textContent = '🌱 Luống Hoa Vừa Nảy Nụ (' + count + ' nụ) · ' + bannerName;
    grid.className = 'mb-grid' + (count === 1 ? ' single' : '');
    grid.innerHTML = ''; curCards = []; bloomed = 0;

    results.forEach(function (it, idx) {
      var m = BLOOM_META[it.rarity];
      var card = document.createElement('div');
      card.className = 'mb-card';
      var hCls = state.blindMode ? 'hint-blind' : m.hint;
      card.innerHTML =
        '<div class="mb-card-in">' +
        '  <div class="mb-face mb-back ' + hCls + '">' +
        '    <div class="mb-slot">Nụ #' + (idx + 1) + '</div>' +
        '    <div class="mb-bud-stage"><div class="mb-bud-halo"></div>' + budSVG(it.rarity, state.blindMode) + '</div>' +
        '    <div class="mb-cta">✨ Chạm bung nở</div>' +
        '  </div>' +
        '  <div class="mb-face mb-front ' + m.cCls + '">' +
        (it.isUp ? '<span class="mb-uptag">UP LIMITED</span>' : '') +
        '    <div><span class="mb-rtag ' + m.rCls + '">' + it.rarity + '</span><div class="mb-flabel">' + it.flowerEmoji + ' ' + it.flowerName + '</div></div>' +
        '    <div class="mb-cicon">' + it.icon + '</div>' +
        '    <div><div class="mb-cname">' + it.name + '</div><div class="mb-ccat">' + it.cat + '</div><div class="mb-clore">' + it.lore + '</div></div>' +
        '  </div>' +
        '</div>';
      card.onclick = function () { bloomCard(card, it, true); };
      grid.appendChild(card);
      curCards.push({ el: card, it: it });
    });
    updateProg();
  }

  function doPull(count, silentInit) {
    var b = BANNERS[state.activeBanner];
    if (b.type === 'limited' && !state.limitedOpen) { showToast('Đợt này không có Limited — chọn ' + BANNERS.standard.name + '!'); return; }
    var cost = count * 160;
    if (state.seeds < cost) { showToast('Thiếu Hạt Nắng! Cần ' + cost.toLocaleString() + ' Hạt Nắng (bấm + Nạp ¥).'); return; }
    state.seeds -= cost;
    var res = [], hasRare = false;
    for (var i = 0; i < count; i++) {
      var needG = (count === 10 && i === 9 && !hasRare);
      var one = rollOne(b, needG);
      if (RANK[one.rarity] >= 2) hasRare = true;
      res.push(one);
    }
    state.lastBatch = { bannerName: b.name, count: count, cost: cost, results: res };
    renderTop(); renderStage();
    if (!silentInit) playSowSound(count);
    renderGarden(res, b.name, count);
  }

  function formatCopyText() {
    if (!state.lastBatch) return '';
    var b = state.lastBatch, isLim = BANNERS[state.activeBanner].type === 'limited';
    var lines = [
      '🌸 [BLOOMING - ' + b.bannerName + ']',
      'Gieo ' + b.count + ' hạt: -' + b.cost.toLocaleString() + ' Hạt Nắng (Còn: ' + state.seeds.toLocaleString() + ') | Tổng nạp: ¥' + state.cnySpent.toLocaleString(),
      'Pity Hoa Hồng Vàng: ' + (isLim ? state.pityLim : state.pityStd) + '/90' + (isLim ? ' | Trạng thái: ' + (state.guaranteeLim ? 'Bảo hiểm 100% Limited' : '50/50') : '')
    ];
    b.results.forEach(function (r, i) {
      lines.push((i + 1) + '. ' + r.flowerEmoji + ' ' + r.flowerName + ' [' + r.rarity + (r.isUp ? ' - UP LIMITED' : '') + '] -> ' + r.name + ' (' + r.cat + ')');
    });
    return lines.join('\n');
  }

  // === 10. WIRE EVENTS ===
  $('mb-p1').onclick = function () { doPull(1, false); };
  $('mb-p10').onclick = function () { doPull(10, false); };
  $('mb-btn-sound').onclick = function () { state.soundOn = !state.soundOn; renderTop(); if (state.soundOn) playNote(659.25, 0.2, 'triangle', 0.06); };
  $('mb-btn-blind').onclick = function () {
    state.blindMode = !state.blindMode; renderTop();
    curCards.forEach(function (o) {
      if (!o.el.classList.contains('flipped')) {
        var bk = o.el.querySelector('.mb-back');
        bk.className = 'mb-face mb-back ' + (state.blindMode ? 'hint-blind' : BLOOM_META[o.it.rarity].hint);
        bk.querySelector('.mb-bud-stage').innerHTML = '<div class="mb-bud-halo"></div>' + budSVG(o.it.rarity, state.blindMode);
      }
    });
  };
  $('mb-btn-all').onclick = function () {
    var rem = curCards.filter(function (o) { return !o.el.classList.contains('flipped'); });
    if (!rem.length) { showToast('Tất cả nụ hoa đã bung nở hết rồi!'); return; }
    var leg = null;
    rem.forEach(function (o, idx) {
      if (o.it.rarity === 'Legend') leg = o.it;
      setTimeout(function () { bloomCard(o.el, o.it, false); }, idx * 170);
    });
    if (leg) setTimeout(function () { showLegendOverlay(leg); }, rem.length * 170 + 210);
  };
  $('mb-btn-copy').onclick = function () {
    var txt = formatCopyText(); if (!txt) return;
    $('mb-copyta').value = txt;
    $('mb-copybox').classList.add('show');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () { showToast('Đã copy kết quả Blooming! Dán vào chat nhé.'); }).catch(function () { showToast('Đã mở khung kết quả bên dưới để copy!'); });
    } else { showToast('Đã mở khung kết quả bên dưới để copy!'); }
  };
  $('mb-btn-topup').onclick = function () {
    var pk = $('mb-packs'); pk.innerHTML = '';
    TOPUP_PACKS.forEach(function (p) {
      var btn = document.createElement('button');
      btn.className = 'mb-pack';
      btn.innerHTML = '<div style="font-weight:800;color:#fff0c2;">☀️ +' + p.seeds.toLocaleString() + '</div><div style="color:#f5d896;font-weight:700;margin-top:3px;">¥' + p.cny.toLocaleString() + '</div><div style="font-size:0.66rem;color:#a6b4c8;margin-top:2px;">' + p.label + '</div>';
      btn.onclick = function () {
        state.seeds += p.seeds; state.cnySpent += p.cny; renderTop(); $('mb-mtopup').classList.remove('open');
        playNote(659.25, 0.24, 'sine', 0.07);
        showToast('Đã nạp +' + p.seeds.toLocaleString() + ' Hạt Nắng (-¥' + p.cny.toLocaleString() + ')!');
      };
      pk.appendChild(btn);
    });
    $('mb-mtopup').classList.add('open');
  };
  $('mb-mclose').onclick = function () { $('mb-mtopup').classList.remove('open'); };
  $('mb-mtopup').onclick = function (e) { if (e.target === $('mb-mtopup')) $('mb-mtopup').classList.remove('open'); };

  // === 11. BOOT ===
  renderTop(); renderTabs(); renderStage();
  if (cfg.mode === 'pull1') doPull(1, true);
  else if (cfg.mode === 'pull10') doPull(10, true);
})();
