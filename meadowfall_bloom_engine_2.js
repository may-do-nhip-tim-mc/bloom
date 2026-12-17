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

  // === 1. SCOPED MOBILE-FIRST STYLES (Zero Overflow at 280px-960px + iOS Safari Safe!) ===
  var CSS = [
    ':root{--mb-card:rgba(16,24,40,0.95);--mb-gold:#f5d896;--mb-gold-dim:#bfa163;--mb-mint:#8be0c0;--mb-text:#f6f3eb;--mb-muted:#a6b4c8;--mb-reg:#cbd4e2;--mb-com:#7de2b8;--mb-rare:#66beff;--mb-ur:#cc88ff;--mb-leg:#ffd369;--mb-border:rgba(245,216,150,0.28);}',
    '*{box-sizing:border-box;margin:0;padding:0;min-width:0;}',
    'html,body{width:100%;max-width:100%;background:#0b111d;color:var(--mb-text);font-family:"Segoe UI",system-ui,-apple-system,sans-serif;overflow-x:hidden;-webkit-text-size-adjust:100%;}',
    '.mb-wrap{position:relative;width:100%;max-width:920px;margin:0 auto;padding:10px 10px 24px;background:radial-gradient(circle at 50% 4%,#1a2e42 0%,#0d1526 56%,#070b14 100%);min-height:100vh;overflow-x:hidden;}',
    '#mb-burst-canvas{position:fixed;inset:0;width:100%;height:100%;z-index:950;pointer-events:none;}',

    /* Top Bar */
    '.mb-top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px;background:var(--mb-card);border:1px solid var(--mb-border);border-radius:14px;box-shadow:0 8px 22px rgba(0,0,0,0.4);width:100%;}',
    '.mb-brand{display:flex;align-items:center;gap:9px;flex:1 1 180px;max-width:100%;}',
    '.mb-emblem{flex:0 0 34px;width:34px;height:34px;border-radius:50%;background:radial-gradient(circle,rgba(245,216,150,0.3),rgba(20,36,48,0.92));border:1.5px solid var(--mb-gold);display:grid;place-items:center;font-size:17px;}',
    '.mb-brand h1{font-family:Georgia,serif;font-size:0.86rem;line-height:1.25;letter-spacing:0.02em;color:var(--mb-gold);overflow-wrap:anywhere;}',
    '.mb-brand p{font-size:0.7rem;color:var(--mb-muted);margin-top:2px;}',
    '.mb-wallet{display:flex;flex-wrap:wrap;align-items:center;gap:6px;max-width:100%;}',
    '.mb-pill{display:inline-flex;align-items:center;gap:4px;padding:4px 9px;border-radius:999px;background:rgba(10,15,28,0.86);border:1px solid rgba(255,255,255,0.14);font-size:0.74rem;font-weight:700;white-space:nowrap;}',
    '.mb-pill.sun{border-color:rgba(255,211,105,0.55);color:#fff0c2;}',
    '.mb-pill.cny{border-color:rgba(255,160,110,0.45);color:#ffd4ba;}',
    '.mb-btn{cursor:pointer;border:1px solid var(--mb-border);background:rgba(245,216,150,0.12);color:var(--mb-gold);padding:5px 10px;border-radius:999px;font-size:0.72rem;font-weight:600;transition:transform .14s,background .18s;max-width:100%;white-space:nowrap;}',
    '.mb-btn:hover{background:rgba(245,216,150,0.24);transform:translateY(-1px);}',
    '.mb-btn.mint{border-color:rgba(139,224,192,0.5);color:#a7f3d8;background:rgba(139,224,192,0.12);}',

    /* Event Strip */
    '.mb-evbar{margin-top:8px;padding:8px 11px;border-radius:10px;background:rgba(14,22,36,0.84);border:1px solid rgba(255,255,255,0.1);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;font-size:0.73rem;line-height:1.4;color:var(--mb-muted);width:100%;}',
    '.mb-evbar strong{color:var(--mb-gold);}',
    '.mb-evbar span{flex:1 1 180px;overflow-wrap:anywhere;}',

    /* Banner Tabs — 100% Phone-Safe Grid (Zero Clipping!) */
    '.mb-tabs{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:8px;margin-top:8px;width:100%;}',
    '.mb-tab{width:100%;max-width:100%;cursor:pointer;text-align:left;padding:9px 11px;border-radius:12px;background:rgba(16,24,40,0.8);border:1px solid rgba(255,255,255,0.12);color:var(--mb-text);transition:all .18s;overflow:hidden;}',
    '.mb-tab:hover:not(.locked){border-color:rgba(245,216,150,0.5);}',
    '.mb-tab.active{background:linear-gradient(135deg,rgba(35,38,76,0.95),rgba(18,33,52,0.95));border-color:var(--mb-gold);box-shadow:0 0 16px rgba(245,216,150,0.18);}',
    '.mb-tab.locked{opacity:0.46;cursor:not-allowed;filter:grayscale(0.5);}',
    '.mb-badge{display:inline-block;font-size:0.6rem;font-weight:700;letter-spacing:0.03em;text-transform:uppercase;padding:2px 7px;border-radius:999px;margin-bottom:4px;max-width:100%;white-space:normal;line-height:1.25;}',
    '.mb-badge.lim{background:linear-gradient(90deg,#b86bff,#f59f64);color:#fff;}',
    '.mb-badge.off{background:rgba(255,110,110,0.24);color:#ffadad;border:1px solid rgba(255,110,110,0.45);}',
    '.mb-badge.std{background:rgba(139,224,192,0.2);color:#b5f7df;border:1px solid rgba(139,224,192,0.4);}',
    '.mb-tab-t{font-family:Georgia,serif;font-size:0.88rem;font-weight:700;color:var(--mb-gold);line-height:1.25;overflow-wrap:anywhere;}',
    '.mb-tab-s{font-size:0.69rem;color:var(--mb-muted);margin-top:3px;line-height:1.35;white-space:normal;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;}',

    /* Stage Hero */
    '.mb-stage{margin-top:9px;border-radius:15px;border:1px solid var(--mb-border);background:var(--mb-card);overflow:hidden;box-shadow:0 12px 32px rgba(0,0,0,0.48);width:100%;}',
    '.mb-hero{padding:14px 14px;display:grid;grid-template-columns:minmax(0,1.45fr) minmax(0,0.65fr);gap:12px;align-items:center;width:100%;}',
    '.mb-hero.theme-night{background:radial-gradient(circle at 75% 30%,rgba(176,108,255,0.28),transparent 58%),linear-gradient(135deg,#121a35 0%,#1d1638 100%);}',
    '.mb-hero.theme-dawn{background:radial-gradient(circle at 75% 30%,rgba(255,206,110,0.28),transparent 58%),linear-gradient(135deg,#1d1a30 0%,#2d1e2e 100%);}',
    '.mb-hero.theme-std{background:radial-gradient(circle at 75% 30%,rgba(139,224,192,0.24),transparent 58%),linear-gradient(135deg,#102032 0%,#142d3b 100%);}',
    '.mb-hero.theme-winter{background:radial-gradient(circle at 75% 30%,rgba(150,220,255,0.28),transparent 58%),linear-gradient(135deg,#0f1f33 0%,#1b2c44 100%);}',
    '.mb-hero.theme-sea{background:radial-gradient(circle at 75% 30%,rgba(72,216,228,0.28),transparent 58%),linear-gradient(135deg,#0c2233 0%,#123645 100%);}',
    '.mb-hero.theme-forest{background:radial-gradient(circle at 75% 30%,rgba(122,226,158,0.26),transparent 58%),linear-gradient(135deg,#0f231e 0%,#183226 100%);}',
    '.mb-hero.theme-autumn{background:radial-gradient(circle at 75% 30%,rgba(245,152,86,0.28),transparent 58%),linear-gradient(135deg,#291a16 0%,#36201a 100%);}',
    '.mb-hero.theme-rose{background:radial-gradient(circle at 75% 30%,rgba(255,126,168,0.28),transparent 58%),linear-gradient(135deg,#2a1426 0%,#381928 100%);}',
    '.mb-hero h2{font-family:Georgia,serif;font-size:1.22rem;line-height:1.25;color:var(--mb-gold);margin:4px 0 6px;overflow-wrap:anywhere;}',
    '.mb-hero-desc{font-size:0.76rem;line-height:1.45;color:#dbe2f0;margin-bottom:9px;overflow-wrap:anywhere;}',
    '.mb-feat{display:flex;flex-direction:column;gap:5px;width:100%;}',
    '.mb-chip{display:flex;flex-wrap:wrap;align-items:center;gap:5px 7px;padding:6px 9px;border-radius:8px;background:rgba(8,13,24,0.65);border:1px solid rgba(255,255,255,0.1);font-size:0.74rem;line-height:1.35;text-align:left;width:100%;}',
    '.mb-chip span:last-child{flex:1 1 120px;overflow-wrap:anywhere;}',
    '.mb-chip.leg{border-color:rgba(255,211,105,0.55);}',
    '.mb-chip.ur{border-color:rgba(204,136,255,0.45);}',
    '.mb-rtag{display:inline-block;font-size:0.58rem;font-weight:800;padding:2px 6px;border-radius:5px;text-transform:uppercase;white-space:nowrap;}',
    '.r-reg{background:rgba(203,212,226,0.14);color:var(--mb-reg);border:1px solid rgba(203,212,226,0.32);}',
    '.r-com{background:rgba(125,226,184,0.18);color:#9ff5d1;border:1px solid rgba(125,226,184,0.45);}',
    '.r-rare{background:rgba(102,190,255,0.2);color:#9ad4ff;border:1px solid rgba(102,190,255,0.52);}',
    '.r-ur{background:rgba(204,136,255,0.22);color:#e7c2ff;border:1px solid rgba(204,136,255,0.62);}',
    '.r-leg{background:linear-gradient(90deg,#ffd369,#ffa263);color:#1a1204;box-shadow:0 0 10px rgba(255,211,105,0.45);}',
    '.mb-arch-wrap{display:grid;place-items:center;}',
    '.mb-arch{width:128px;height:146px;border-radius:64px 64px 14px 14px;border:1.6px solid rgba(245,216,150,0.5);background:linear-gradient(180deg,rgba(255,248,220,0.08) 0%,rgba(139,224,192,0.08) 65%,rgba(28,36,34,0.75) 100%);display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding-bottom:12px;position:relative;overflow:hidden;}',
    '.mb-arch-glow{position:absolute;top:20px;width:76px;height:76px;border-radius:50%;background:radial-gradient(circle,rgba(245,216,150,0.42),rgba(204,136,255,0.18) 55%,transparent 72%);animation:mbBreathe 3.2s ease-in-out infinite;}',
    '.mb-arch-ico{position:relative;z-index:2;font-size:44px;margin-bottom:4px;animation:mbFloat 3.6s ease-in-out infinite;}',
    '.mb-arch-soil{width:104px;height:16px;border-radius:50%;background:radial-gradient(ellipse at center,#3b5748 0%,#1d2e29 70%,#101621 100%);border-top:1px solid rgba(139,224,192,0.45);}',
    '@keyframes mbBreathe{0%,100%{transform:scale(1);opacity:0.75;}50%{transform:scale(1.14);opacity:1;}}',
    '@keyframes mbFloat{0%,100%{transform:translateY(0);}50%{transform:translateY(-5px);}}',

    /* Controls */
    '.mb-ctrl{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px;background:rgba(8,13,24,0.88);border-top:1px solid rgba(255,255,255,0.08);width:100%;}',
    '.mb-pity{display:flex;flex-wrap:wrap;gap:6px 12px;font-size:0.74rem;color:var(--mb-muted);}',
    '.mb-pity strong{color:var(--mb-gold);}',
    '.mb-pulls{display:flex;flex-wrap:wrap;gap:8px;width:100%;max-width:340px;}',
    '.mb-pull-btn{flex:1 1 124px;cursor:pointer;border:none;border-radius:12px;padding:9px 10px;font-weight:700;font-size:0.82rem;display:flex;flex-direction:column;align-items:center;text-align:center;transition:transform .14s,filter .18s;}',
    '.mb-pull-btn small{font-weight:600;font-size:0.65rem;opacity:0.92;margin-top:2px;}',
    '.mb-pull-btn.p1{background:linear-gradient(135deg,#1f465e,#2f697d);color:#fff;border:1px solid rgba(139,224,192,0.45);}',
    '.mb-pull-btn.p10{background:linear-gradient(135deg,#f5d896,#e89e52);color:#1c1204;box-shadow:0 4px 16px rgba(245,216,150,0.3);}',
    '.mb-pull-btn:hover{transform:translateY(-2px);filter:brightness(1.08);}',
    '.mb-rates{display:flex;flex-wrap:wrap;gap:4px 10px;justify-content:center;padding:7px 10px;font-size:0.66rem;color:var(--mb-muted);background:rgba(11,17,30,0.74);border-top:1px solid rgba(255,255,255,0.06);text-align:center;}',

    /* Garden Panel — Pure Flower Stage (ZERO 3D flip bugs, ZERO item icon behind flower!) */
    '.mb-garden{margin-top:10px;padding:12px;border-radius:15px;background:linear-gradient(180deg,rgba(16,26,40,0.96),rgba(10,17,28,0.98));border:1px solid var(--mb-border);display:none;width:100%;}',
    '.mb-garden.show{display:block;animation:mbFadeIn .35s ease-out;}',
    '@keyframes mbFadeIn{from{opacity:0;transform:translateY(10px);}to{opacity:1;transform:translateY(0);}}',
    '.mb-ghead{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;}',
    '.mb-ghead h3{font-family:Georgia,serif;color:var(--mb-gold);font-size:0.94rem;line-height:1.3;overflow-wrap:anywhere;}',
    '.mb-gacts{display:flex;flex-wrap:wrap;gap:6px;}',
    '.mb-ghint{font-size:0.72rem;line-height:1.4;color:#b9e8d7;margin-bottom:10px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;padding:7px 10px;border-radius:9px;background:rgba(139,224,192,0.08);border:1px dashed rgba(139,224,192,0.3);}',
    '.mb-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(146px,1fr));gap:9px;width:100%;}',
    '.mb-grid.single{grid-template-columns:minmax(0,268px);justify-content:center;}',

    /* Pure Layered Card (iOS Safari Rock-Solid!) */
    '.mb-card{position:relative;min-height:232px;border-radius:14px;padding:10px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent;background:radial-gradient(circle at 50% 42%,#192d40 0%,#0f1a2b 70%,#09101c 100%);border:1.5px solid rgba(245,216,150,0.3);transition:border-color .28s,box-shadow .32s,transform .18s;}',
    '.mb-card:not(.revealed):hover{transform:translateY(-2px);border-color:var(--mb-gold);}',
    '.mb-card.revealed{cursor:default;}',

    /* Dormant Hint Glows (only if user toggles "Hé màu nụ") */
    '.mb-card.hint-blind{border-color:rgba(139,224,192,0.35);}',
    '.mb-card.hint-regular:not(.revealed){border-color:rgba(203,212,226,0.42);}',
    '.mb-card.hint-common:not(.revealed){border-color:rgba(125,226,184,0.55);box-shadow:0 0 12px rgba(125,226,184,0.16);}',
    '.mb-card.hint-rare:not(.revealed){border-color:rgba(102,190,255,0.68);box-shadow:0 0 16px rgba(102,190,255,0.24);}',
    '.mb-card.hint-ur:not(.revealed){border-color:rgba(204,136,255,0.84);box-shadow:0 0 20px rgba(204,136,255,0.38);}',
    '.mb-card.hint-legend:not(.revealed){border:2px solid #ffd875;box-shadow:0 0 24px rgba(255,211,105,0.72);animation:mbLegPulse 1.3s ease-in-out infinite;}',

    /* Revealed Rarity Card Surfaces */
    '.mb-card.revealed.c-reg{border-color:rgba(203,212,226,0.38);background:linear-gradient(165deg,#182030,#0f1522);}',
    '.mb-card.revealed.c-com{border-color:rgba(125,226,184,0.58);background:linear-gradient(165deg,#112926,#0c1721);box-shadow:inset 0 0 18px rgba(125,226,184,0.14);}',
    '.mb-card.revealed.c-rare{border-color:rgba(102,190,255,0.76);background:linear-gradient(165deg,#112948,#0c1629);box-shadow:0 0 14px rgba(102,190,255,0.22),inset 0 0 22px rgba(102,190,255,0.18);}',
    '.mb-card.revealed.c-ur{border-color:rgba(204,136,255,0.9);background:linear-gradient(165deg,#2c1849,#13132b);box-shadow:0 0 20px rgba(204,136,255,0.36),inset 0 0 24px rgba(204,136,255,0.22);}',
    '.mb-card.revealed.c-leg{border:2px solid #ffd875;background:linear-gradient(155deg,#453010 0%,#281840 56%,#161226 100%);box-shadow:0 0 26px rgba(255,211,105,0.62),inset 0 0 28px rgba(255,211,105,0.28);}',
    '@keyframes mbLegPulse{0%,100%{box-shadow:0 0 18px rgba(255,211,105,0.65);}50%{box-shadow:0 0 32px rgba(255,226,138,0.95),0 0 44px rgba(204,136,255,0.45);}}',

    /* Top Meta Row inside Card */
    '.mb-ctop{display:flex;align-items:flex-start;justify-content:space-between;gap:4px;min-height:28px;position:relative;z-index:3;}',
    '.mb-slot{font-size:0.62rem;color:var(--mb-muted);letter-spacing:0.05em;text-transform:uppercase;}',
    '.mb-flabel{font-size:0.64rem;color:var(--mb-gold);font-weight:700;margin-top:2px;}',
    '.mb-uptag{font-size:0.54rem;font-weight:800;padding:2px 5px;border-radius:4px;background:linear-gradient(90deg,#ff79ac,#ffc05c);color:#1c0c10;white-space:nowrap;}',

    /* Center Botanical Stage (Sprout -> Bloom, Pure Flower!) */
    '.mb-fstage{position:relative;width:100%;height:112px;display:grid;place-items:center;margin:2px 0;}',
    '.mb-fhala{position:absolute;width:82px;height:82px;border-radius:50%;filter:blur(14px);opacity:0.45;transition:all .45s ease;pointer-events:none;}',
    '.mb-frays{position:absolute;width:116px;height:116px;border-radius:50%;opacity:0;pointer-events:none;transition:opacity .5s ease;}',
    '.mb-card.revealed .mb-frays{opacity:0.5;animation:mbSpinSlow 14s linear infinite;}',
    '@keyframes mbSpinSlow{from{transform:rotate(0deg);}to{transform:rotate(360deg);}}',
    '.mb-fsvg{position:relative;z-index:2;width:96px;height:110px;overflow:visible;}',

    /* Sprouting Animation Classes inside Card */
    '.mb-seed-orb{animation:mbSeedPulse 2.2s ease-in-out infinite;}',
    '@keyframes mbSeedPulse{0%,100%{opacity:0.75;transform:scale(0.95);}50%{opacity:1;transform:scale(1.08);}}',
    '.mb-sprout-stem{stroke-dasharray:80;stroke-dashoffset:80;animation:mbStemDraw 0.62s cubic-bezier(.2,.75,.3,1) forwards;}',
    '@keyframes mbStemDraw{to{stroke-dashoffset:0;}}',
    '.mb-sprout-leafL{transform-origin:50px 88px;transform:scale(0);animation:mbLeafPop 0.35s 0.28s cubic-bezier(.2,1.25,.4,1) forwards;}',
    '.mb-sprout-leafR{transform-origin:50px 79px;transform:scale(0);animation:mbLeafPop 0.35s 0.42s cubic-bezier(.2,1.25,.4,1) forwards;}',
    '@keyframes mbLeafPop{to{transform:scale(1);}}',
    '.mb-sprout-bud{transform-origin:50px 58px;transform:scale(0.15);opacity:0;animation:mbBudRise 0.42s 0.46s cubic-bezier(.22,1.2,.36,1) forwards;}',
    '@keyframes mbBudRise{0%{transform:scale(0.15) translateY(18px);opacity:0;}70%{transform:scale(1.12) translateY(-2px);opacity:1;}100%{transform:scale(1) translateY(0);opacity:1;}}',

    /* Bloomed Flower Opening Animation */
    '.mb-bloom-head{transform-origin:50px 44px;animation:mbBloomOpen 0.62s cubic-bezier(.18,1.22,.32,1) forwards;}',
    '@keyframes mbBloomOpen{0%{transform:scale(0.22) rotate(-24deg);opacity:0.2;}65%{transform:scale(1.12) rotate(4deg);opacity:1;}100%{transform:scale(1) rotate(0deg);opacity:1;}}',
    '.mb-bloom-sway{transform-origin:50px 104px;animation:mbGentleSway 4.2s ease-in-out infinite;}',
    '@keyframes mbGentleSway{0%,100%{transform:rotate(-1.6deg);}50%{transform:rotate(1.8deg);}}',

    /* Flash Overlay inside Card during Reveal */
    '.mb-cflash{position:absolute;inset:0;pointer-events:none;opacity:0;z-index:5;border-radius:13px;}',
    '.mb-card.flashing .mb-cflash{animation:mbCardFlash 0.55s ease-out forwards;}',
    '@keyframes mbCardFlash{0%{opacity:0;}28%{opacity:0.88;}100%{opacity:0;}}',

    /* Bottom Info inside Card */
    '.mb-cbot{position:relative;z-index:3;text-align:center;}',
    '.mb-cta{display:inline-block;font-size:0.66rem;font-weight:700;color:var(--mb-gold);padding:3px 10px;border-radius:999px;background:rgba(245,216,150,0.12);border:1px solid rgba(245,216,150,0.32);}',
    '.mb-cname{font-family:Georgia,serif;font-size:0.82rem;font-weight:700;line-height:1.22;color:#fff9ec;overflow-wrap:anywhere;}',
    '.mb-ccat{font-size:0.62rem;color:var(--mb-muted);margin-top:2px;overflow-wrap:anywhere;}',
    '.mb-clore{font-size:0.63rem;color:#ccd6eb;line-height:1.32;margin-top:3px;overflow-wrap:anywhere;}',

    '.mb-shake{animation:mbShake .42s cubic-bezier(.36,.07,.19,.97) both;}',
    '@keyframes mbShake{10%,90%{transform:translate3d(-2px,1px,0);}20%,80%{transform:translate3d(4px,-2px,0);}30%,50%,70%{transform:translate3d(-4px,2px,0);}40%,60%{transform:translate3d(4px,-2px,0);}}',

    /* === GENSHIN-STYLE FULLSCREEN SPROUTING WISH CUTSCENE === */
    '#mb-wish-ov{position:fixed;inset:0;z-index:1100;background:#050811;display:none;align-items:center;justify-content:center;flex-direction:column;overflow:hidden;touch-action:manipulation;}',
    '#mb-wish-ov.active{display:flex;}',
    '#mb-wish-cv{position:absolute;inset:0;width:100%;height:100%;display:block;}',
    '.mb-wish-skip{position:absolute;top:14px;right:14px;z-index:10;cursor:pointer;background:rgba(12,18,32,0.72);border:1px solid rgba(245,216,150,0.45);color:#fff2cc;padding:6px 13px;border-radius:999px;font-size:0.74rem;font-weight:700;backdrop-filter:blur(4px);}',
    '.mb-wish-skip:hover{background:rgba(245,216,150,0.25);}',
    '.mb-wish-cap{position:absolute;bottom:10%;left:50%;transform:translateX(-50%);z-index:9;text-align:center;width:90%;max-width:440px;pointer-events:none;opacity:0;transition:opacity .45s ease;}',
    '.mb-wish-cap.show{opacity:1;}',
    '.mb-wish-cap .wt1{font-family:Georgia,serif;font-size:0.76rem;letter-spacing:0.14em;text-transform:uppercase;color:#ffe28a;}',
    '.mb-wish-cap .wt2{font-family:Georgia,serif;font-size:1.36rem;color:#fffaf0;text-shadow:0 0 20px rgba(255,211,105,0.85);margin:5px 0 3px;overflow-wrap:anywhere;}',
    '.mb-wish-cap .wt3{font-size:0.76rem;color:#dbe4f5;}',

    /* Legend Grand Showcase Overlay */
    '#mb-leg-ov{position:fixed;inset:0;z-index:1080;background:radial-gradient(circle at 50% 42%,rgba(62,40,12,0.94),rgba(7,10,20,0.98));display:none;align-items:center;justify-content:center;flex-direction:column;padding:18px;cursor:pointer;}',
    '#mb-leg-ov.active{display:flex;}',
    '#mb-leg-cv{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;}',
    '.mb-leg-txt{position:relative;z-index:2;text-align:center;margin-top:200px;max-width:92%;}',
    '.mb-leg-txt .t1{font-family:Georgia,serif;font-size:0.8rem;letter-spacing:0.14em;color:#ffe28a;text-transform:uppercase;}',
    '.mb-leg-txt .t2{font-family:Georgia,serif;font-size:1.45rem;color:#fff7dc;text-shadow:0 0 24px rgba(255,211,105,0.95);margin:6px 0 3px;overflow-wrap:anywhere;}',
    '.mb-leg-txt .t3{font-size:0.8rem;color:#e2d4f8;}',
    '.mb-leg-txt .t4{font-size:0.7rem;color:var(--mb-gold-dim);margin-top:12px;}',

    /* Modals & Copybox & Toast */
    '.mb-mbg{position:fixed;inset:0;z-index:850;background:rgba(4,7,15,0.78);display:none;align-items:center;justify-content:center;padding:12px;}',
    '.mb-mbg.open{display:flex;}',
    '.mb-modal{width:100%;max-width:440px;max-height:82vh;overflow-y:auto;background:#121a2e;border:1px solid var(--mb-border);border-radius:16px;padding:14px;}',
    '.mb-mhead{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;}',
    '.mb-mhead h3{font-family:Georgia,serif;color:var(--mb-gold);font-size:0.95rem;}',
    '.mb-mx{cursor:pointer;background:none;border:1px solid rgba(255,255,255,0.22);color:#fff;width:28px;height:28px;border-radius:50%;font-size:0.95rem;flex:0 0 28px;}',
    '.mb-packs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;}',
    '.mb-pack{cursor:pointer;padding:10px 6px;border-radius:10px;background:rgba(255,255,255,0.04);border:1px solid rgba(245,216,150,0.28);color:var(--mb-text);text-align:center;}',
    '.mb-pack:hover:not(.locked){background:rgba(245,216,150,0.16);}',
    '.mb-pack.locked{opacity:0.42;cursor:not-allowed;border-color:rgba(255,110,110,0.35);}',
    '.mb-mbal{font-size:0.74rem;color:#d6e2f5;background:rgba(8,13,24,0.75);border:1px solid rgba(255,160,110,0.35);border-radius:10px;padding:7px 10px;margin-bottom:10px;display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px;}',
    '.mb-copybox{margin-top:10px;padding:10px;border-radius:10px;background:rgba(6,10,19,0.92);border:1px solid rgba(139,224,192,0.4);display:none;}',
    '.mb-copybox.show{display:block;}',
    '.mb-copybox textarea{width:100%;height:110px;background:transparent;border:none;color:#d6f7ea;font-family:Consolas,monospace;font-size:0.72rem;resize:vertical;outline:none;}',
    '.mb-toast{position:fixed;bottom:14px;left:50%;transform:translateX(-50%) translateY(18px);max-width:92%;text-align:center;background:rgba(18,28,46,0.96);border:1px solid var(--mb-gold);color:var(--mb-gold);padding:8px 14px;border-radius:999px;font-size:0.74rem;font-weight:600;opacity:0;pointer-events:none;transition:all .22s;z-index:1200;}',
    '.mb-toast.show{opacity:1;transform:translateX(-50%) translateY(0);}',

    /* Strict Mobile Phone Breakpoints (Fits AI Studio Mobile Playground Perfectly!) */
    '@media(max-width:600px){.mb-hero{grid-template-columns:1fr;text-align:left;padding:12px;}.mb-arch-wrap{display:none;}.mb-pulls{max-width:100%;}.mb-pull-btn{flex:1 1 118px;}}',
    '@media(max-width:440px){.mb-wrap{padding:8px 8px 20px;}.mb-tabs{grid-template-columns:1fr;}.mb-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;}.mb-grid.single{grid-template-columns:minmax(0,100%);}.mb-card{min-height:218px;padding:8px;}.mb-fstage{height:98px;}.mb-fsvg{width:84px;height:96px;}.mb-cname{font-size:0.76rem;}.mb-clore{font-size:0.6rem;}}'
  ].join('\n');

  var styleEl = document.createElement('style');
  styleEl.textContent = CSS;
  document.head.appendChild(styleEl);

  // === 2. RARITY METADATA & DEFAULT POOLS (100% Outfit & Weapon Skin) ===
  var BLOOM_META = {
    'Regular':    { flower: 'Hoa Cúc Dại',   emoji: '🌼', budTop: '#eef2f9', budMid: '#a9b6c9', petalColor: '#dfe6f2', inner: '#fff8e0', glow: 'rgba(215,225,240,0.65)', sky1: '#162033', sky2: '#090e1a', hint: 'hint-regular', rCls: 'r-reg', cCls: 'c-reg' },
    'Common':     { flower: 'Hoa Linh Lan',  emoji: '🌿', budTop: '#c4fae3', budMid: '#48b88c', petalColor: '#7de2b8', inner: '#ecfff7', glow: 'rgba(125,226,184,0.75)', sky1: '#0f2b27', sky2: '#071315', hint: 'hint-common',  rCls: 'r-com', cCls: 'c-com' },
    'Rare':       { flower: 'Hoa Lưu Ly',    emoji: '💠', budTop: '#9fd8ff', budMid: '#4396e6', petalColor: '#66beff', inner: '#e0f4ff', glow: 'rgba(102,190,255,0.85)', sky1: '#0f264a', sky2: '#060f21', hint: 'hint-rare',    rCls: 'r-rare', cCls: 'c-rare' },
    'Ultra Rare': { flower: 'Hoa Diên Vĩ',   emoji: '🪻', budTop: '#e7b8ff', budMid: '#9a4de6', petalColor: '#cc88ff', inner: '#f9e3ff', glow: 'rgba(204,136,255,0.92)', sky1: '#2f1452', sky2: '#0c081c', hint: 'hint-ur',      rCls: 'r-ur',  cCls: 'c-ur' },
    'Legend':     { flower: 'Hoa Hồng Vàng', emoji: '🌹', budTop: '#fff3ba', budMid: '#f2a93b', petalColor: '#ffd369', inner: '#fffbe6', glow: 'rgba(255,211,105,0.98)', sky1: '#472c0a', sky2: '#140c21', hint: 'hint-legend',  rCls: 'r-leg', cCls: 'c-leg' }
  };

  var VALID_THEMES = { night: 'theme-night', dawn: 'theme-dawn', std: 'theme-std', winter: 'theme-winter', sea: 'theme-sea', forest: 'theme-forest', autumn: 'theme-autumn', rose: 'theme-rose' };

  var DEFAULT_PRESETS = {
    limited_night: {
      id: 'limited_night', type: 'limited', name: 'Dạ Khúc Mưa Đêm', theme: 'night', icon: '🪻',
      desc: 'Banner Trang Phục & Skin Vũ Khí giới hạn 6 ngày. 10 hạt bảo hiểm Rare+, Ultra Rare 1.9%, Hoa Hồng Vàng Legend 0.5% (Soft Pity 74, Hard Pity 90).',
      featuredLegend: [
        { name: 'Lễ Phục Tinh Hà Mưa Đêm', cat: 'Trang Phục · Limited', lore: 'Bộ lễ phục nhung xanh đêm viền ánh sao rơi mỗi bước đi dưới mưa.' },
        { name: 'Skin: Đèn Lồng Sao Đêm', cat: 'Skin Vũ Khí Pháp Sư · Limited', lore: 'Pháp trượng lồng đèn ánh lam kéo theo vệt sao đêm mỗi lần xuất chiêu.' },
        { name: 'Skin: Song Đao Nguyệt Ảnh', cat: 'Skin Vũ Khí Thích Khách · Limited', lore: 'Hai lưỡi đoản đao ánh bạc tím để lại tàn ảnh mưa bụi khi lướt bóng.' }
      ],
      featuredUR: [
        { name: 'Áo Choàng Mưa Phùn Montclair', cat: 'Trang Phục · Limited', lore: 'Áo choàng hai lớp cản mưa thanh lịch thêu hoa diên vĩ bạc.' },
        { name: 'Skin: Nỏ Mưa Đêm Bạc', cat: 'Skin Vũ Khí Thợ Săn · Limited', lore: 'Nỏ dây cót khảm đá lam bắn ra vệt mũi tên ánh sương.' },
        { name: 'Khăn Choàng Lụa Tím Đêm', cat: 'Phụ Kiện Thời Trang · Limited', lore: 'Khăn lụa mỏng ánh tím thẫm bay nhẹ theo gió phố cổ.' }
      ]
    },
    limited_dawn: {
      id: 'limited_dawn', type: 'limited', name: 'Bình Minh Tháp Cổ', theme: 'dawn', icon: '🌹',
      desc: 'Banner Trang Phục & Skin Vũ Khí giới hạn 6 ngày theo sự kiện Briarwood & Silvercrest. 10 hạt bảo hiểm Rare+, Ultra Rare 1.9%, Legend 0.5%.',
      featuredLegend: [
        { name: 'Áo Choàng Hiệp Sĩ Ký Ức', cat: 'Trang Phục · Limited', lore: 'Bộ giáp lễ hoàng gia vạt áo ánh bình minh rực rỡ.' },
        { name: 'Skin: Trượng Ánh Sáng Bình Minh', cat: 'Skin Vũ Khí Trị Liệu Sư · Limited', lore: 'Pháp trượng pha lê vàng hồng dệt vòng sáng cánh hoa khi hồi máu.' },
        { name: 'Skin: Thánh Kiếm Bình Minh', cat: 'Skin Vũ Khí Hiệp Sĩ · Limited', lore: 'Trường kiếm khắc hoa tuyết giọt rực sáng vệt nắng sớm mỗi nhát chém.' }
      ],
      featuredUR: [
        { name: 'Lễ Phục Sương Mai Silvercrest', cat: 'Trang Phục · Limited', lore: 'Áo khoác cổ lông trắng kết khuy đồng chạm khắc cầu kỳ.' },
        { name: 'Skin: Cung Nắng Sớm Briarwood', cat: 'Skin Vũ Khí Thợ Săn · Limited', lore: 'Cánh cung gỗ bạch dương nạm vàng tỏa bụi sáng lúc giương dây.' },
        { name: 'Giày Chuông Sớm Mai', cat: 'Phụ Kiện Thời Trang · Limited', lore: 'Đôi bốt da trắng gắn chuông bạc nhỏ ngân nhẹ theo từng bước.' }
      ]
    },
    standard: {
      id: 'standard', type: 'standard', name: 'Kho Báu Windmere', theme: 'std', icon: '🪷',
      desc: 'Luống hoa vĩnh viễn bên Tượng Hoa Chuông Xanh tại Thành Cảng Windmere, quy tụ các bộ Trang Phục cổ điển và Skin Vũ Khí cho cả 5 chức nghiệp.',
      featuredLegend: [
        { name: 'Lễ Phục Chuông Xanh Hoàng Gia', cat: 'Trang Phục · Thường', lore: 'Bộ cánh cổ điển danh giá nhất Windmere, gấu áo thêu hoa chuông bạc.' },
        { name: 'Skin: Pháp Trượng Khởi Nguyên', cat: 'Skin Vũ Khí Pháp Sư · Thường', lore: 'Skin pháp trượng mang dấu ấn hoa đồng hồ bản sơ khai của Meadowfall.' },
        { name: 'Skin: Trường Kiếm Gió Biển', cat: 'Skin Vũ Khí Hiệp Sĩ · Thường', lore: 'Lưỡi kiếm sáng bóng như mây chiều bến cảng Windmere.' }
      ],
      featuredUR: [
        { name: 'Áo Choàng Bồ Công Anh Mạ Vàng', cat: 'Trang Phục · Thường', lore: 'Vạt áo nhẹ như tơ, rải ánh cánh bồ công anh mỗi khi lướt gió.' },
        { name: 'Skin: Song Đao Sương Đêm', cat: 'Skin Vũ Khí Thích Khách · Thường', lore: 'Cặp đoản đao khắc vân lá tầm xuân sắc lạnh.' },
        { name: 'Skin: Chuông Bạc Hoa Linh Lan', cat: 'Skin Vũ Khí Trị Liệu Sư · Thường', lore: 'Chuông trị liệu tạo hình nhánh linh lan rung vang dịu mắt.' },
        { name: 'Bộ Đồ Thủy Thủ Hải Đăng Solis', cat: 'Trang Phục · Thường', lore: 'Set áo khoác hải quân trắng xanh đậm chất vịnh biển châu Âu.' }
      ]
    }
  };

  var DEFAULT_RARE = [
    { name: 'Mũ Beret Lông Vũ Windmere', cat: 'Phụ Kiện Thời Trang', lore: 'Mốt mới nhất của giới lữ khách Thành Cảng Windmere.' },
    { name: 'Kính Gọng Vàng Cổ Điển', cat: 'Phụ Kiện Thời Trang', lore: 'Đeo vào nhìn hiền khô như bác sĩ thú y chăm chỉ.' },
    { name: 'Skin: Kiếm Sắt Rèn Cổ', cat: 'Skin Vũ Khí Hiệp Sĩ', lore: 'Thanh trường kiếm vân thép rèn tay từ xưởng rèn Windmere.' },
    { name: 'Skin: Đoản Đao Da Lộn', cat: 'Skin Vũ Khí Thích Khách', lore: 'Chuôi quấn da lộn nâu sẫm gọn gàng, lưỡi mảnh sắc bén.' },
    { name: 'Skin: Trượng Gỗ Khắc Hoa', cat: 'Skin Vũ Khí Pháp Sư / Trị Liệu', lore: 'Thân gỗ sồi chạm hoa chuông, đầu trượng khảm đá trong.' },
    { name: 'Skin: Cung Săn Đồng Cỏ', cat: 'Skin Vũ Khí Thợ Săn', lore: 'Cánh cung uốn gọn nhẹ, khắc vân lông chim vùng Dandelion.' }
  ];
  var DEFAULT_COMMON = [
    { name: 'Áo Sơ Mi Lanh Đồng Cỏ', cat: 'Trang Phục Thường Ngày', lore: 'Vải lanh trắng thoáng nhẹ, hợp dạo chơi quanh đồi cỏ.' },
    { name: 'Khăn Choàng Cổ Kẻ Sọc', cat: 'Phụ Kiện Thời Trang', lore: 'Len mỏng dệt tay tông be nâu ấm áp kiểu châu Âu.' },
    { name: 'Găng Tay Da Lữ Hành', cat: 'Phụ Kiện Thời Trang', lore: 'Da mềm ôm tay, hợp phối với áo choàng đi thám hiểm.' },
    { name: 'Giày Bốt Da Nâu Cổ Thấp', cat: 'Phụ Kiện Thời Trang', lore: 'Khâu chỉ nổi chắc chắn, hợp phối nhiều set đồ thường ngày.' },
    { name: 'Dây Ruy Băng Cột Tóc Lụa', cat: 'Phụ Kiện Thời Trang', lore: 'Dải lụa mềm điểm xuyết mái tóc ở Phố Cổ Montclair.' },
    { name: 'Vỏ Kiếm / Bao Tên Khắc Đồng', cat: 'Phụ Kiện Skin Vũ Khí', lore: 'Ốp trang trí ánh đồng cổ tăng độ bóng bẩy cho vũ khí.' }
  ];
  var DEFAULT_REGULAR = [
    { name: 'Bột Nhuộm Mây Trắng', cat: 'Nhuộm Trang Phục', lore: 'Nhuộm sắc trắng kem dịu mắt cho áo choàng và váy.' },
    { name: 'Bột Nhuộm Xanh Lam Nhạt', cat: 'Nhuộm Trang Phục', lore: 'Sắc xanh trời bến cảng Windmere dùng nhuộm trang phục.' },
    { name: 'Bột Nhuộm Vàng Rơm', cat: 'Nhuộm Trang Phục', lore: 'Tông vàng nắng nhẹ cho áo khoác và khăn choàng.' },
    { name: 'Cúc Áo Đồng Cổ Điển', cat: 'Phụ Kiện May Mặc', lore: 'Dùng đính trang trí áo choàng tại Phố Thợ May.' },
    { name: 'Dây Đeo Vũ Khí Tua Rua', cat: 'Trang Trí Vũ Khí', lore: 'Móc treo trang trí cán kiếm, cung hoặc pháp trượng.' },
    { name: 'Vải Lanh Trơn May Mặc', cat: 'Nguyên Liệu May Trang Phục', lore: 'Tấm vải cơ bản dùng may ghép trang phục tại Montclair.' }
  ];
  var TOPUP_PACKS = [
    { cny: 6, seeds: 60, label: 'Gói Mì Gói · 6¥' },
    { cny: 30, seeds: 300, label: 'Thẻ Tháng Nhỏ · 30¥' },
    { cny: 68, seeds: 680, label: 'Gói Chiến Lệnh · 68¥' },
    { cny: 198, seeds: 1980, label: 'Gói Cá Con · 198¥' },
    { cny: 328, seeds: 3280, label: 'Gói Đại Gia · 328¥' },
    { cny: 648, seeds: 6480, label: 'Gói Huyền Thoại · 648¥' }
  ];

  // === 3. DYNAMIC BANNER COMPILER ===
  function normItems(arr, fallbackArr, defCat) {
    if (!Array.isArray(arr) || !arr.length) return fallbackArr;
    return arr.map(function (it) {
      if (typeof it === 'string') return { name: it, cat: defCat, lore: 'Vật phẩm thời trang tinh xảo trong Meadowfall.' };
      return {
        name: it.name || 'Trang Phục Đặc Biệt',
        cat: it.cat || defCat,
        lore: it.lore || 'Vật phẩm thời trang tinh xảo trong Meadowfall.'
      };
    });
  }
  function makeSub(b) {
    if (b.sub) return b.sub;
    var names = b.featuredLegend.slice(0, 2).map(function (x) { return x.name; }).join(' · ');
    return (b.type === 'limited' ? 'UP 0.5%: ' : 'Vĩnh viễn: ') + names;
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
      featuredLegend: normItems(src.featuredLegend, fallback.featuredLegend, type === 'limited' ? 'Trang Phục · Limited' : 'Trang Phục · Thường'),
      featuredUR: normItems(src.featuredUR, fallback.featuredUR, type === 'limited' ? 'Phụ Kiện / Skin · Limited' : 'Trang Phục / Skin')
    };
    obj.sub = makeSub(obj);
    return obj;
  }

  var cfg = window.MEADOWFALL_BLOOM || {};
  var POOL_RARE = normItems(cfg.customRare, DEFAULT_RARE, 'Phụ Kiện / Skin Rare');
  var POOL_COMMON = normItems(cfg.customCommon, DEFAULT_COMMON, 'Trang Phục Common');
  var POOL_REGULAR = normItems(cfg.customRegular, DEFAULT_REGULAR, 'Nhuộm / Phụ Kiện');

  var BANNERS = {};
  var BANNER_ORDER = [];
  var stdObj = buildBannerObj(cfg.standardBanner, 'standard', 'standard', DEFAULT_PRESETS.standard);

  if (Array.isArray(cfg.limitedBanners) && cfg.limitedBanners.length) {
    cfg.limitedBanners.forEach(function (lb, idx) {
      var bid = lb.id || ('limited_' + idx);
      BANNERS[bid] = buildBannerObj(lb, bid, 'limited', DEFAULT_PRESETS.limited_night);
      BANNER_ORDER.push(bid);
    });
  } else if (cfg.limitedBanner && typeof cfg.limitedBanner === 'object') {
    BANNERS.limited = buildBannerObj(cfg.limitedBanner, 'limited', 'limited', DEFAULT_PRESETS.limited_night);
    BANNER_ORDER.push('limited');
  } else {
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
    seeds: typeof cfg.seeds === 'number' ? cfg.seeds : 1600,
    cnyBalance: typeof cfg.cnyBalance === 'number' ? cfg.cnyBalance : null,
    cnySpent: typeof cfg.cnySpent === 'number' ? cfg.cnySpent : 0,
    activeBanner: initialActive,
    limitedOpen: limitedOpen,
    limitedDaysLeft: typeof cfg.limitedDaysLeft === 'number' ? cfg.limitedDaysLeft : 6,
    pityLim: typeof cfg.pityLim === 'number' ? cfg.pityLim : 0,
    pityStd: typeof cfg.pityStd === 'number' ? cfg.pityStd : 0,
    guaranteeLim: !!cfg.guaranteeLim,
    blindMode: cfg.blindMode !== false,
    soundOn: true,
    totalPulls: 0,
    sessionCost: 0,
    sessionResults: [],
    lastBatch: null
  };

  // === 4. BUILD DOM ===
  root.innerHTML = [
    '<canvas id="mb-burst-canvas"></canvas>',
    '<div class="mb-wrap" id="mb-app">',
    '  <div class="mb-top">',
    '    <div class="mb-brand"><div class="mb-emblem">🌸</div><div><h1>MEADOWFALL · VƯỜN BLOOMING</h1><p id="mb-whale">Đảng Cày Chay Trong Sáng</p></div></div>',
    '    <div class="mb-wallet">',
    '      <div class="mb-pill sun">☀️ <span id="mb-seeds">0</span></div>',
    '      <div class="mb-pill cny" id="mb-cny-pill">💳 Ví ¥<span id="mb-cny">0</span></div>',
    '      <button class="mb-btn" id="mb-btn-topup">+ Nạp ¥</button>',
    '      <button class="mb-btn" id="mb-btn-sound">🔊 Tiếng</button>',
    '    </div>',
    '  </div>',
    '  <div class="mb-evbar">',
    '    <span id="mb-evtxt"></span>',
    '    <button class="mb-btn" id="mb-btn-blind">🙈 Nụ bí mật: Bật</button>',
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
    '        <span>Pity Legend: <strong id="mb-pity">0 / 90</strong></span>',
    '        <span id="mb-gwrap">Bảo hiểm: <strong id="mb-gval">50/50</strong></span>',
    '      </div>',
    '      <div class="mb-pulls">',
    '        <button class="mb-pull-btn p1" id="mb-p1"><span>🌱 Gieo 1 Hạt</span><small>☀️ 160 Hạt Nắng</small></button>',
    '        <button class="mb-pull-btn p10" id="mb-p10"><span>🌸 Gieo 10 Hạt</span><small>☀️ 1,600 · Bảo hiểm Rare+</small></button>',
    '      </div>',
    '    </div>',
    '    <div class="mb-rates">',
    '      <span>🌼 Regular 58%</span><span>🌿 Common 28%</span><span>💠 Rare 11.6%</span><span>🪻 UR 1.9%</span><span>🌹 Legend 0.5% (74/90)</span>',
    '    </div>',
    '  </div>',
    '  <div class="mb-garden" id="mb-garden">',
    '    <div class="mb-ghead">',
    '      <h3 id="mb-gtitle">🌱 Luống Hoa Vừa Gieo</h3>',
    '      <div class="mb-gacts">',
    '        <button class="mb-btn" id="mb-btn-all">✨ Nở Nhanh Hết</button>',
    '        <button class="mb-btn mint" id="mb-btn-copy">📋 Copy Kết Quả</button>',
    '      </div>',
    '    </div>',
    '    <div class="mb-ghint">',
    '      <span>👆 Chạm vào từng hạt mầm để xem hoa <strong>nảy mầm & bung nở</strong>!</span>',
    '      <span id="mb-prog">Đã nở: <strong>0 / 0</strong></span>',
    '    </div>',
    '    <div class="mb-grid" id="mb-grid"></div>',
    '    <div class="mb-copybox" id="mb-copybox">',
    '      <div style="font-size:0.7rem;color:#9ff5d1;margin-bottom:4px;">📋 Copy đoạn dưới dán vào chat để nhận Trang Phục & Skin Vũ Khí:</div>',
    '      <textarea id="mb-copyta" readonly></textarea>',
    '    </div>',
    '  </div>',
    '</div>',
    '<div id="mb-wish-ov">',
    '  <canvas id="mb-wish-cv"></canvas>',
    '  <button class="mb-wish-skip" id="mb-wish-skip">Bỏ qua ⏭️</button>',
    '  <div class="mb-wish-cap" id="mb-wish-cap"><div class="wt1" id="mb-wt1"></div><div class="wt2" id="mb-wt2"></div><div class="wt3" id="mb-wt3"></div></div>',
    '</div>',
    '<div id="mb-leg-ov"><canvas id="mb-leg-cv"></canvas><div class="mb-leg-txt"><div class="t1">✦ HOA HỒNG VÀNG NỞ RỘ · LEGEND (0.5%) ✦</div><div class="t2" id="mb-lname"></div><div class="t3" id="mb-lsub"></div><div class="t4">(Chạm bất kỳ đâu để nhận hoa về vườn)</div></div></div>',
    '<div class="mb-mbg" id="mb-mtopup"><div class="mb-modal"><div class="mb-mhead"><h3>💳 Nạp Hạt Nắng (Ví Thật NDT ¥)</h3><button class="mb-mx" id="mb-mclose">×</button></div><div class="mb-mbal" id="mb-mbal"></div><div class="mb-packs" id="mb-packs"></div></div></div>',
    '<div class="mb-toast" id="mb-toast"></div>'
  ].join('');

  var $ = function (id) { return document.getElementById(id); };

  // === 5. WEB AUDIO 5-TIER SOUNDSCAPE (Including Genshin-Style Sprout Buildup!) ===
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
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + dur * 0.88);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol || 0.08, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(now); osc.stop(now + dur + 0.05);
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
  function playSproutBuildup() {
    playNote(880, 0.55, 'sine', 0.05, 0.0, 523.25);
    playPop(0.18, 0.025, 0.05, 3000);
    [293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25].forEach(function (f, i) {
      playNote(f, 0.42, 'triangle', 0.042 + i * 0.005, 0.72 + i * 0.16);
    });
  }
  function playCardSproutSound() {
    playNote(392, 0.26, 'sine', 0.045, 0.0, 523.25);
    playNote(523.25, 0.26, 'triangle', 0.05, 0.16, 659.25);
  }
  function playBloomSound(r) {
    playPop(0.12, 0.045, 0, r === 'Legend' ? 3400 : 2200);
    if (r === 'Regular') {
      playNote(440, 0.24, 'sine', 0.055, 0.01, 493.88);
    } else if (r === 'Common') {
      playNote(523.25, 0.28, 'triangle', 0.068, 0.01);
      playNote(659.25, 0.36, 'sine', 0.058, 0.06);
    } else if (r === 'Rare') {
      [587.33, 739.99, 880, 1174.66].forEach(function (f, i) { playNote(f, 0.52, 'sine', 0.075, 0.01 + i * 0.05); });
    } else if (r === 'Ultra Rare') {
      [440, 554.37, 659.25, 880, 1108.73, 1318.51].forEach(function (f, i) { playNote(f, 0.75, 'triangle', 0.088, 0.01 + i * 0.055); });
      playNote(220, 0.95, 'sine', 0.06, 0.02);
    } else if (r === 'Legend') {
      playNote(261.63, 1.45, 'triangle', 0.095, 0);
      playNote(392, 1.45, 'sine', 0.075, 0.04);
      [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98, 2093].forEach(function (f, i) { playNote(f, 1.15, 'triangle', 0.098, 0.05 + i * 0.06); });
      playPop(0.35, 0.065, 0.12, 3600);
    }
  }

  // === 6. PETAL BURST CANVAS ===
  var bCanvas = $('mb-burst-canvas'), bCtx = bCanvas.getContext('2d'), parts = [], waves = [];
  function resizeB() { bCanvas.width = window.innerWidth; bCanvas.height = window.innerHeight; }
  window.addEventListener('resize', resizeB); resizeB();

  function spawnBurst(cx, cy, r) {
    var m = BLOOM_META[r];
    var cnt = r === 'Legend' ? 84 : r === 'Ultra Rare' ? 48 : r === 'Rare' ? 28 : r === 'Common' ? 18 : 11;
    var spdMax = r === 'Legend' ? 11.2 : r === 'Ultra Rare' ? 8.0 : r === 'Rare' ? 5.8 : 4.2;
    waves.push({ x: cx, y: cy, r: 8, maxR: r === 'Legend' ? 240 : r === 'Ultra Rare' ? 165 : 110, c: m.petalColor, a: 0.95, w: r === 'Legend' ? 4.8 : 2.6 });
    for (var i = 0; i < cnt; i++) {
      var ang = (Math.PI * 2 * i) / cnt + (Math.random() - 0.5) * 0.35, sp = 1.5 + Math.random() * spdMax;
      parts.push({
        x: cx, y: cy, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - (r === 'Legend' ? 1.5 : 0.7),
        s: (i % 3 === 0) ? (2 + Math.random() * 2.8) : (4.8 + Math.random() * 6),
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
      var p = parts[j]; p.x += p.vx; p.y += p.vy; p.vx *= 0.96; p.vy = p.vy * 0.96 + 0.08; p.rot += p.dr; p.life -= p.dc;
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

  // === 7. GENSHIN-STYLE SPROUTING WISH CUTSCENE (Falling Sun Seed -> Slow Sprout -> Surprise Color Flash -> Bloom!) ===
  var wishOv = $('mb-wish-ov'), wishCv = $('mb-wish-cv'), wishCtx = wishCv.getContext('2d');
  var wishRaf = null, wishOnDone = null;

  function endWishCutscene() {
    if (wishRaf) cancelAnimationFrame(wishRaf);
    wishRaf = null;
    wishOv.classList.remove('active');
    $('mb-wish-cap').classList.remove('show');
    var cb = wishOnDone; wishOnDone = null;
    if (cb) cb();
  }
  $('mb-wish-skip').onclick = function (e) { e.stopPropagation(); endWishCutscene(); };

  function playGenshinSproutCutscene(topRarity, bestItem, count, onDone) {
    wishOnDone = onDone;
    var m = BLOOM_META[topRarity];
    wishOv.classList.add('active');
    $('mb-wish-cap').classList.remove('show');
    wishCv.width = window.innerWidth;
    wishCv.height = window.innerHeight;
    var W = wishCv.width, H = wishCv.height;
    var cx = W / 2, soilY = H * 0.74, stemTopY = H * 0.41;

    var stars = [];
    for (var s = 0; s < 75; s++) {
      stars.push({ x: Math.random() * W, y: Math.random() * H * 0.78, r: 0.7 + Math.random() * 1.6, ph: Math.random() * 6.28 });
    }
    var wPetals = [];
    var burstTriggered = false;
    var t0 = performance.now();
    playSproutBuildup();

    wishOv.onclick = function () {
      if (performance.now() - t0 > 2400) endWishCutscene();
    };

    function easeOutCubic(x) { return 1 - Math.pow(1 - Math.max(0, Math.min(1, x)), 3); }
    function easeInOutQuad(x) { x = Math.max(0, Math.min(1, x)); return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; }

    function frame(now) {
      var t = now - t0;
      wishCtx.clearRect(0, 0, W, H);

      var shiftP = easeOutCubic((t - 2150) / 480);

      // 1. Sky backdrop (neutral twilight -> shifts into true rarity sky at 2150ms!)
      var bg = wishCtx.createRadialGradient(cx, soilY - 90, 20, cx, H * 0.45, Math.max(W, H) * 0.85);
      if (shiftP < 0.05) {
        bg.addColorStop(0, '#16263d'); bg.addColorStop(0.6, '#0b1222'); bg.addColorStop(1, '#04070e');
      } else {
        bg.addColorStop(0, m.sky1); bg.addColorStop(0.62, m.sky2); bg.addColorStop(1, '#04070e');
      }
      wishCtx.fillStyle = bg;
      wishCtx.fillRect(0, 0, W, H);

      stars.forEach(function (st) {
        var al = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * 0.003 + st.ph));
        wishCtx.fillStyle = shiftP > 0.4 ? m.inner : '#fff7e0';
        wishCtx.globalAlpha = al;
        wishCtx.beginPath(); wishCtx.arc(st.x, st.y, st.r, 0, Math.PI * 2); wishCtx.fill();
      });
      wishCtx.globalAlpha = 1;

      // 2. Enchanted Soil Mound
      var soilAl = easeOutCubic((t - 200) / 500);
      wishCtx.save();
      wishCtx.globalAlpha = soilAl;
      var sg = wishCtx.createRadialGradient(cx, soilY, 10, cx, soilY, Math.min(140, W * 0.36));
      sg.addColorStop(0, shiftP > 0.2 ? m.budMid : '#385c4e');
      sg.addColorStop(0.55, '#192924');
      sg.addColorStop(1, 'transparent');
      wishCtx.fillStyle = sg;
      wishCtx.beginPath(); wishCtx.ellipse(cx, soilY, Math.min(135, W * 0.36), 24, 0, 0, Math.PI * 2); wishCtx.fill();
      wishCtx.strokeStyle = shiftP > 0.15 ? m.petalColor : '#f5d896';
      wishCtx.globalAlpha = soilAl * (0.35 + 0.4 * shiftP);
      wishCtx.lineWidth = 1.6;
      wishCtx.beginPath(); wishCtx.ellipse(cx, soilY, Math.min(92, W * 0.26) * (0.85 + 0.2 * easeOutCubic((t - 700) / 800)), 14, 0, 0, Math.PI * 2); wishCtx.stroke();
      wishCtx.restore();

      // 3. PHASE 1 (0 - 880ms): Falling Star-Seed Arc (Genshin Comet Drop!)
      if (t < 960) {
        var pFall = easeInOutQuad(t / 840);
        var sx = cx - Math.min(W * 0.38, 160) * (1 - pFall);
        var sy = H * 0.08 + (soilY - H * 0.08) * Math.pow(pFall, 1.35);
        wishCtx.save();
        var tail = wishCtx.createLinearGradient(sx, sy, sx - 70, sy - 95);
        tail.addColorStop(0, 'rgba(255,250,225,0.95)');
        tail.addColorStop(0.4, 'rgba(245,216,150,0.45)');
        tail.addColorStop(1, 'transparent');
        wishCtx.strokeStyle = tail;
        wishCtx.lineWidth = 5;
        wishCtx.lineCap = 'round';
        wishCtx.beginPath(); wishCtx.moveTo(sx, sy); wishCtx.lineTo(sx - 68 * (1 - pFall * 0.4), sy - 90 * (1 - pFall * 0.4)); wishCtx.stroke();

        if (count === 10) {
          for (var k = 1; k <= 6; k++) {
            var kp = easeInOutQuad((t - k * 38) / 820);
            if (kp > 0 && kp < 1) {
              var kx = cx + (k % 2 === 0 ? 1 : -1) * (18 * k) * (1 - kp) - 40 * (1 - kp);
              var ky = H * 0.06 + (soilY - H * 0.06) * Math.pow(kp, 1.3);
              wishCtx.fillStyle = '#fff3c4';
              wishCtx.globalAlpha = 0.65;
              wishCtx.beginPath(); wishCtx.arc(kx, ky, 2.6, 0, Math.PI * 2); wishCtx.fill();
            }
          }
        }
        wishCtx.globalAlpha = 1 - Math.max(0, (t - 820) / 140);
        var og = wishCtx.createRadialGradient(sx, sy, 2, sx, sy, 22);
        og.addColorStop(0, '#ffffff'); og.addColorStop(0.35, '#ffe7a3'); og.addColorStop(1, 'transparent');
        wishCtx.fillStyle = og;
        wishCtx.beginPath(); wishCtx.arc(sx, sy, 22, 0, Math.PI * 2); wishCtx.fill();
        wishCtx.restore();
      }

      if (t >= 780 && t < 1500) {
        var rp = (t - 780) / 720;
        wishCtx.save();
        wishCtx.strokeStyle = '#ffe59c';
        wishCtx.globalAlpha = Math.max(0, 1 - rp);
        wishCtx.lineWidth = 2.4;
        wishCtx.beginPath(); wishCtx.ellipse(cx, soilY, 18 + rp * 110, 5 + rp * 20, 0, 0, Math.PI * 2); wishCtx.stroke();
        wishCtx.restore();
      }

      // 4. PHASE 2 (860 - 2200ms): SLOW SPROUTING UPWARD ("nảy mầm từ từ lên")
      if (t >= 860) {
        var growP = easeOutCubic((t - 860) / 1150);
        var curTopY = soilY - (soilY - stemTopY) * growP;
        var tremble = (t > 1850 && t < 2280) ? Math.sin(t * 0.06) * 2.5 : 0;

        if (shiftP > 0) {
          wishCtx.save();
          var beamW = (topRarity === 'Legend' ? 95 : topRarity === 'Ultra Rare' ? 68 : 44) * shiftP;
          var bgBeam = wishCtx.createLinearGradient(cx - beamW, 0, cx + beamW, 0);
          bgBeam.addColorStop(0, 'transparent'); bgBeam.addColorStop(0.5, m.glow); bgBeam.addColorStop(1, 'transparent');
          wishCtx.globalAlpha = Math.max(0, 0.55 * shiftP * (1 - Math.max(0, (t - 3000) / 900)));
          wishCtx.fillStyle = bgBeam;
          wishCtx.fillRect(cx - beamW, 0, beamW * 2, soilY);

          wishCtx.translate(cx, stemTopY);
          wishCtx.rotate(t * 0.0005);
          var rayCount = topRarity === 'Legend' ? 14 : topRarity === 'Ultra Rare' ? 10 : 8;
          var rayLen = (topRarity === 'Legend' ? 190 : topRarity === 'Ultra Rare' ? 145 : 105) * shiftP;
          wishCtx.globalAlpha = 0.28 * shiftP;
          for (var r = 0; r < rayCount; r++) {
            wishCtx.rotate((Math.PI * 2) / rayCount);
            var rg = wishCtx.createLinearGradient(0, 0, 0, -rayLen);
            rg.addColorStop(0, m.inner); rg.addColorStop(1, 'transparent');
            wishCtx.fillStyle = rg;
            wishCtx.beginPath(); wishCtx.moveTo(-6, 0); wishCtx.lineTo(0, -rayLen); wishCtx.lineTo(6, 0); wishCtx.closePath(); wishCtx.fill();
          }
          wishCtx.restore();
        }

        wishCtx.save();
        wishCtx.strokeStyle = shiftP > 0.3 && topRarity === 'Legend' ? '#d9c27a' : '#65cc9c';
        wishCtx.lineWidth = 4.6;
        wishCtx.lineCap = 'round';
        wishCtx.shadowColor = shiftP > 0.2 ? m.petalColor : '#8be0c0';
        wishCtx.shadowBlur = 10;
        wishCtx.beginPath();
        wishCtx.moveTo(cx, soilY);
        var midY = (soilY + curTopY) / 2;
        wishCtx.quadraticCurveTo(cx - 10 * growP + tremble * 0.4, midY, cx + tremble, curTopY);
        wishCtx.stroke();

        var leafL = easeOutCubic((growP - 0.32) / 0.38);
        if (leafL > 0) {
          var ly1 = soilY - (soilY - stemTopY) * 0.34;
          wishCtx.save();
          wishCtx.translate(cx - 3, ly1);
          wishCtx.scale(leafL, leafL);
          wishCtx.fillStyle = '#52b88a';
          wishCtx.beginPath();
          wishCtx.moveTo(0, 0); wishCtx.quadraticCurveTo(-34, -6, -42, -26); wishCtx.quadraticCurveTo(-18, -24, 0, -6);
          wishCtx.fill();
          wishCtx.restore();
        }
        var leafR = easeOutCubic((growP - 0.5) / 0.38);
        if (leafR > 0) {
          var ly2 = soilY - (soilY - stemTopY) * 0.54;
          wishCtx.save();
          wishCtx.translate(cx - 1, ly2);
          wishCtx.scale(leafR, leafR);
          wishCtx.fillStyle = '#68ce9f';
          wishCtx.beginPath();
          wishCtx.moveTo(0, 0); wishCtx.quadraticCurveTo(34, -8, 42, -28); wishCtx.quadraticCurveTo(18, -24, 0, -6);
          wishCtx.fill();
          wishCtx.restore();
        }
        wishCtx.restore();

        // 5. PHASE 3 & 4: Neutral Bud -> Surprise Rarity Flash -> Petal-by-Petal Opening!
        var budAppear = easeOutCubic((growP - 0.62) / 0.38);
        if (budAppear > 0) {
          var openP = easeOutCubic((t - 2240) / 760);

          if (!burstTriggered && t >= 2180) {
            burstTriggered = true;
            playBloomSound(topRarity);
            var pCnt = topRarity === 'Legend' ? 68 : topRarity === 'Ultra Rare' ? 42 : 24;
            for (var pi = 0; pi < pCnt; pi++) {
              var ang = (Math.PI * 2 * pi) / pCnt + (Math.random() - 0.5) * 0.3;
              var sp = 1.8 + Math.random() * (topRarity === 'Legend' ? 7.8 : 5.2);
              wPetals.push({
                x: cx, y: stemTopY, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 1.2,
                s: 4 + Math.random() * 6, rot: Math.random() * 6.28, dr: (Math.random() - 0.5) * 0.16,
                c: (topRarity === 'Legend' && Math.random() < 0.25) ? '#e5b8ff' : (Math.random() < 0.35 ? m.inner : m.petalColor),
                a: 1
              });
            }
            $('mb-wt1').textContent = m.emoji + ' ' + m.flower + ' · ' + topRarity.toUpperCase();
            $('mb-wt2').textContent = count === 1 ? bestItem.name : ('Nở rộ ' + count + ' đóa · Cao nhất: ' + topRarity);
            $('mb-wt3').textContent = count === 1 ? bestItem.cat : ('Chạm để mở khu vườn nhận ' + count + ' vật phẩm');
            $('mb-wish-cap').classList.add('show');
          }

          var haloR = (38 + 70 * shiftP) * budAppear;
          var hg = wishCtx.createRadialGradient(cx + tremble, curTopY, 4, cx + tremble, curTopY, haloR);
          hg.addColorStop(0, shiftP > 0.1 ? m.inner : '#ffffff');
          hg.addColorStop(0.45, shiftP > 0.1 ? m.glow : 'rgba(245,230,190,0.5)');
          hg.addColorStop(1, 'transparent');
          wishCtx.fillStyle = hg;
          wishCtx.beginPath(); wishCtx.arc(cx + tremble, curTopY, haloR, 0, Math.PI * 2); wishCtx.fill();

          if (openP <= 0.05) {
            wishCtx.save();
            wishCtx.translate(cx + tremble, curTopY);
            var bs = budAppear * (1 + 0.15 * shiftP);
            wishCtx.scale(bs, bs);
            var bgBud = wishCtx.createLinearGradient(0, -34, 0, 12);
            bgBud.addColorStop(0, shiftP > 0.2 ? m.budTop : '#ffffff');
            bgBud.addColorStop(1, shiftP > 0.2 ? m.budMid : '#cdebe0');
            wishCtx.fillStyle = bgBud;
            wishCtx.shadowColor = shiftP > 0.2 ? m.petalColor : '#f5d896';
            wishCtx.shadowBlur = 18;
            wishCtx.beginPath();
            wishCtx.moveTo(0, -36); wishCtx.bezierCurveTo(22, -18, 22, 4, 0, 12); wishCtx.bezierCurveTo(-22, 4, -22, -18, 0, -36);
            wishCtx.fill();
            wishCtx.restore();
          } else {
            var layers = topRarity === 'Legend'
              ? [{ n: 12, l: 74, w: 30, c1: '#fff2ba', c2: '#f29f38', sp: 0.00035 }, { n: 8, l: 54, w: 23, c1: '#fff8db', c2: '#ffd05c', sp: -0.00045 }, { n: 6, l: 34, w: 16, c1: '#ffffff', c2: '#ffe494', sp: 0.0006 }]
              : topRarity === 'Ultra Rare'
                ? [{ n: 8, l: 66, w: 24, c1: '#f9e3ff', c2: '#9a4de6', sp: 0.0003 }, { n: 6, l: 44, w: 18, c1: '#ffffff', c2: '#cc88ff', sp: -0.0004 }]
                : [{ n: topRarity === 'Regular' ? 10 : 6, l: 54, w: 20, c1: m.inner, c2: m.petalColor, sp: 0.00025 }, { n: 5, l: 32, w: 14, c1: '#ffffff', c2: m.budTop, sp: -0.0003 }];

            layers.forEach(function (ly, li) {
              var lp = easeOutCubic((openP - li * 0.12) / 0.85);
              if (lp <= 0) return;
              wishCtx.save();
              wishCtx.translate(cx, curTopY);
              wishCtx.rotate(t * ly.sp);
              for (var i = 0; i < ly.n; i++) {
                wishCtx.save();
                wishCtx.rotate((Math.PI * 2 / ly.n) * i);
                var pL = ly.l * (0.25 + 0.75 * lp), pW = ly.w * (0.35 + 0.65 * lp);
                wishCtx.beginPath();
                wishCtx.moveTo(0, 0);
                wishCtx.quadraticCurveTo(pW, -pL * 0.55, 0, -pL);
                wishCtx.quadraticCurveTo(-pW, -pL * 0.55, 0, 0);
                var pg = wishCtx.createLinearGradient(0, 0, 0, -pL);
                pg.addColorStop(0, ly.c1); pg.addColorStop(1, ly.c2);
                wishCtx.fillStyle = pg;
                wishCtx.shadowColor = m.petalColor; wishCtx.shadowBlur = 12;
                wishCtx.fill();
                wishCtx.restore();
              }
              wishCtx.restore();
            });
            wishCtx.save();
            wishCtx.fillStyle = '#fffbe8';
            wishCtx.shadowColor = m.petalColor; wishCtx.shadowBlur = 16;
            wishCtx.beginPath(); wishCtx.arc(cx, curTopY, 9 * openP, 0, Math.PI * 2); wishCtx.fill();
            wishCtx.restore();
          }

          if (t >= 2160 && t <= 2620) {
            var fp = 1 - Math.abs((t - 2260) / 360);
            if (fp > 0) {
              wishCtx.fillStyle = topRarity === 'Legend' ? '#fff7d6' : m.inner;
              wishCtx.globalAlpha = Math.max(0, fp * (topRarity === 'Legend' ? 0.72 : 0.45));
              wishCtx.fillRect(0, 0, W, H);
              wishCtx.globalAlpha = 1;
            }
          }
        }
      }

      for (var wp = wPetals.length - 1; wp >= 0; wp--) {
        var pt = wPetals[wp];
        pt.x += pt.vx; pt.y += pt.vy; pt.vx *= 0.97; pt.vy = pt.vy * 0.97 + 0.04; pt.rot += pt.dr; pt.a -= 0.011;
        if (pt.a <= 0) { wPetals.splice(wp, 1); continue; }
        wishCtx.save();
        wishCtx.translate(pt.x, pt.y); wishCtx.rotate(pt.rot);
        wishCtx.globalAlpha = pt.a; wishCtx.fillStyle = pt.c;
        wishCtx.beginPath(); wishCtx.moveTo(0, -pt.s); wishCtx.quadraticCurveTo(pt.s * 0.65, 0, 0, pt.s); wishCtx.quadraticCurveTo(-pt.s * 0.65, 0, 0, -pt.s); wishCtx.fill();
        wishCtx.restore();
      }

      if (t < 3850 && wishOv.classList.contains('active')) {
        wishRaf = requestAnimationFrame(frame);
      } else if (wishOv.classList.contains('active')) {
        endWishCutscene();
      }
    }
    wishRaf = requestAnimationFrame(frame);
  }

  // === 8. LEGEND GRAND OVERLAY (Pure Golden Rose — NO item emoji behind!) ===
  var legOv = $('mb-leg-ov'), legCv = $('mb-leg-cv'), legCtx = legCv.getContext('2d'), legId = null;
  function closeLeg() { if (legId) cancelAnimationFrame(legId); legId = null; legOv.classList.remove('active'); }
  legOv.onclick = closeLeg;
  function showLegendOverlay(item) {
    $('mb-lname').textContent = item.name;
    $('mb-lsub').textContent = item.cat + (item.isUp ? ' · TRÚNG UP LIMITED!' : '');
    legOv.classList.add('active');
    legCv.width = window.innerWidth; legCv.height = window.innerHeight;
    var W = legCv.width, H = legCv.height, cx = W / 2, cy = H * 0.36, t0 = performance.now();
    function draw(now) {
      var t = now - t0, open = Math.min(1, t / 850), ease = 1 - Math.pow(1 - open, 3);
      legCtx.clearRect(0, 0, W, H);
      var halo = legCtx.createRadialGradient(cx, cy, 8, cx, cy, 180 * ease + 20);
      halo.addColorStop(0, 'rgba(255,245,200,0.9)'); halo.addColorStop(0.42, 'rgba(255,204,88,0.5)'); halo.addColorStop(1, 'transparent');
      legCtx.fillStyle = halo; legCtx.beginPath(); legCtx.arc(cx, cy, 200, 0, Math.PI * 2); legCtx.fill();
      [{ n: 12, l: 92, w: 36, c1: '#fff2ba', c2: '#f29f38', s: 0.00035 }, { n: 8, l: 64, w: 26, c1: '#fff8db', c2: '#ffd05c', s: -0.00045 }, { n: 6, l: 40, w: 18, c1: '#ffffff', c2: '#ffe494', s: 0.0006 }].forEach(function (ly, li) {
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

  // === 9. PURE BOTANICAL SVGs (Dormant Seed -> Mystery Sprout -> 5 Unique Bloomed Flowers!) ===
  function seedSVG(r, blind) {
    var m = BLOOM_META[r];
    var col = blind ? '#ffe8a8' : m.petalColor;
    return [
      '<svg class="mb-fsvg" viewBox="0 0 100 112">',
      '  <ellipse cx="50" cy="98" rx="34" ry="8" fill="#1e332e" stroke="#62c9a0" stroke-opacity="0.45"/>',
      '  <circle class="mb-seed-orb" cx="50" cy="91" r="9" fill="' + col + '" fill-opacity="0.28"/>',
      '  <path class="mb-seed-orb" d="M50 77 C57 84, 57 94, 50 97 C43 94, 43 84, 50 77 Z" fill="' + col + '"/>',
      '  <path d="M50 81 C53 86, 53 92, 50 95 C47 92, 47 86, 50 81 Z" fill="#ffffff" fill-opacity="0.55"/>',
      '</svg>'
    ].join('');
  }

  function sproutingSVG(r, blind) {
    var m = BLOOM_META[r];
    var topC = blind ? '#ffffff' : m.budTop;
    var midC = blind ? '#cdebe0' : m.budMid;
    var ringC = blind ? '#f5d896' : m.petalColor;
    var gid = 'sp' + Math.random().toString(36).slice(2, 8);
    return [
      '<svg class="mb-fsvg" viewBox="0 0 100 112">',
      '  <defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + topC + '"/><stop offset="100%" stop-color="' + midC + '"/></linearGradient></defs>',
      '  <ellipse cx="50" cy="100" rx="34" ry="7" fill="#1e332e" stroke="' + ringC + '" stroke-opacity="0.55"/>',
      '  <path class="mb-sprout-stem" d="M50 98 Q46 78 50 56" stroke="#65cc9c" stroke-width="4" fill="none" stroke-linecap="round"/>',
      '  <path class="mb-sprout-leafL" d="M48 88 Q28 82 25 70 Q40 73 49 84 Z" fill="#4eb085"/>',
      '  <path class="mb-sprout-leafR" d="M50 80 Q72 74 75 62 Q60 66 50 76 Z" fill="#62c99b"/>',
      '  <g class="mb-sprout-bud">',
      '    <path d="M50 24 C63 36, 63 54, 50 62 C37 54, 37 36, 50 24 Z" fill="url(#' + gid + ')"/>',
      '    <path d="M50 28 C57 38, 56 52, 50 60 C44 52, 43 38, 50 28 Z" fill="#ffffff" fill-opacity="0.35"/>',
      '  </g>',
      '</svg>'
    ].join('');
  }

  function bloomedFlowerSVG(r) {
    var m = BLOOM_META[r];
    var gid = 'bf' + Math.random().toString(36).slice(2, 8);
    var head = '';
    if (r === 'Regular') {
      var ps = '';
      for (var i = 0; i < 12; i++) {
        ps += '<ellipse cx="50" cy="27" rx="4.5" ry="15" fill="url(#' + gid + ')" transform="rotate(' + (i * 30) + ' 50 44)"/>';
      }
      head = ps + '<circle cx="50" cy="44" r="8.5" fill="#f7cf6a"/><circle cx="48" cy="42" r="3" fill="#fff7d6" fill-opacity="0.7"/>';
    } else if (r === 'Common') {
      head =
        '<path d="M50 64 Q49 36 62 24" stroke="#68d2a2" stroke-width="3.2" fill="none" stroke-linecap="round"/>' +
        '<g transform="translate(36,42)"><path d="M0 0 C-9 2,-10 13,-7 17 C-4 14,-2 15,0 18 C2 15,4 14,7 17 C10 13,9 2,0 0 Z" fill="url(#' + gid + ')"/></g>' +
        '<g transform="translate(53,30)"><path d="M0 0 C-9 2,-10 13,-7 17 C-4 14,-2 15,0 18 C2 15,4 14,7 17 C10 13,9 2,0 0 Z" fill="url(#' + gid + ')"/></g>' +
        '<g transform="translate(68,38)"><path d="M0 0 C-8 2,-9 12,-6 15 C-3 12,-2 13,0 16 C2 13,3 12,6 15 C9 12,8 2,0 0 Z" fill="url(#' + gid + ')"/></g>' +
        '<circle cx="53" cy="36" r="2.2" fill="#ffffff" fill-opacity="0.8"/>';
    } else if (r === 'Rare') {
      var rps = '';
      for (var j = 0; j < 5; j++) {
        rps += '<path d="M50 44 C38 30, 38 14, 50 14 C62 14, 62 30, 50 44 Z" fill="url(#' + gid + ')" transform="rotate(' + (j * 72) + ' 50 44)"/>';
      }
      head = rps + '<circle cx="50" cy="44" r="7.5" fill="#fff5ba"/><circle cx="50" cy="44" r="3.5" fill="#66beff"/>';
    } else if (r === 'Ultra Rare') {
      var ups = '';
      for (var u = 0; u < 6; u++) {
        ups += '<path d="M50 44 C36 30, 41 11, 50 8 C59 11, 64 30, 50 44 Z" fill="url(#' + gid + ')" opacity="0.92" transform="rotate(' + (u * 60) + ' 50 44)"/>';
      }
      for (var u2 = 0; u2 < 6; u2++) {
        ups += '<path d="M50 44 C42 35, 45 22, 50 20 C55 22, 58 35, 50 44 Z" fill="#f7dbff" opacity="0.82" transform="rotate(' + (u2 * 60 + 30) + ' 50 44)"/>';
      }
      head = ups + '<circle cx="50" cy="44" r="6" fill="#fff4c4"/>';
    } else {
      var lps = '';
      for (var l1 = 0; l1 < 10; l1++) {
        lps += '<path d="M50 44 C34 30, 38 10, 50 7 C62 10, 66 30, 50 44 Z" fill="url(#' + gid + ')" opacity="0.95" transform="rotate(' + (l1 * 36) + ' 50 44)"/>';
      }
      for (var l2 = 0; l2 < 7; l2++) {
        lps += '<path d="M50 44 C40 34, 42 19, 50 16 C58 19, 60 34, 50 44 Z" fill="#fff2b5" opacity="0.9" transform="rotate(' + (l2 * 51.4 + 18) + ' 50 44)"/>';
      }
      for (var l3 = 0; l3 < 5; l3++) {
        lps += '<path d="M50 44 C44 38, 46 28, 50 26 C54 28, 56 38, 50 44 Z" fill="#ffffff" opacity="0.88" transform="rotate(' + (l3 * 72) + ' 50 44)"/>';
      }
      head = lps + '<circle cx="50" cy="44" r="4.8" fill="#ffb84d"/>';
    }
    var stemCol = r === 'Legend' ? '#d4be74' : '#65cc9c';
    return [
      '<svg class="mb-fsvg mb-bloom-sway" viewBox="0 0 100 112">',
      '  <defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + m.inner + '"/><stop offset="55%" stop-color="' + m.petalColor + '"/><stop offset="100%" stop-color="' + m.budMid + '"/></linearGradient></defs>',
      '  <ellipse cx="50" cy="102" rx="30" ry="6" fill="#1c302b" stroke="' + m.petalColor + '" stroke-opacity="0.45"/>',
      '  <path d="M50 100 Q47 78 50 56" stroke="' + stemCol + '" stroke-width="3.6" fill="none" stroke-linecap="round"/>',
      '  <path d="M48 89 Q29 83 27 72 Q41 75 49 85 Z" fill="#4eb085"/>',
      '  <path d="M50 82 Q71 76 73 65 Q59 69 50 78 Z" fill="#62c99b"/>',
      '  <g class="mb-bloom-head">' + head + '</g>',
      '</svg>'
    ].join('');
  }

  // === 10. 5-TIER ROLL LOGIC ===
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
      name: item.name, cat: item.cat, lore: item.lore,
      rarity: rarity, flowerName: BLOOM_META[rarity].flower, flowerEmoji: BLOOM_META[rarity].emoji,
      isUp: isUp, bannerName: banner.name
    };
  }

  function showToast(msg) {
    var t = $('mb-toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(t._tm); t._tm = setTimeout(function () { t.classList.remove('show'); }, 2400);
  }

  // === 11. RENDERERS ===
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
    if (state.cnyBalance !== null) {
      $('mb-cny-pill').innerHTML = '💳 Ví ¥<span id="mb-cny">' + state.cnyBalance.toLocaleString() + '</span>';
    } else {
      $('mb-cny-pill').innerHTML = '💸 Đã nạp ¥<span id="mb-cny">' + state.cnySpent.toLocaleString() + '</span>';
    }
    $('mb-whale').textContent = whaleTitle(state.cnySpent);
    $('mb-btn-sound').textContent = state.soundOn ? '🔊 Tiếng' : '🔇 Tắt tiếng';
    $('mb-btn-blind').textContent = state.blindMode ? '🙈 Nụ bí mật: Bật' : '👁️ Hé màu nụ: Bật';
    if (state.limitedOpen) {
      var limNames = BANNER_ORDER.filter(function (k) { return BANNERS[k].type === 'limited'; }).map(function (k) { return BANNERS[k].name; }).join(' & ');
      $('mb-evtxt').innerHTML = '📅 <strong>Limited:</strong> ' + limNames + ' (Còn <strong>' + state.limitedDaysLeft + '/6 ngày</strong>)';
    } else {
      $('mb-evtxt').innerHTML = '📅 Đợt Event này <strong>KHÔNG có Banner Limited</strong> — chỉ mở <strong>' + BANNERS.standard.name + '</strong>';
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
      var bTxt = closed ? 'TẠM ĐÓNG · KHÔNG CÓ LIMITED' : (b.type === 'limited' ? ('LIMITED · CÒN ' + getDays(b) + '/6 NGÀY') : 'THƯỜNG · VĨNH VIỄN');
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
      f.innerHTML += '<div class="mb-chip leg"><span class="mb-rtag r-leg">🌹 LEGEND 0.5%</span><span><strong>' + it.name + '</strong> <small style="color:#a6b4c8">(' + it.cat + ')</small></span></div>';
    });
    b.featuredUR.slice(0, 3).forEach(function (it) {
      f.innerHTML += '<div class="mb-chip ur"><span class="mb-rtag r-ur">🪻 ULTRA RARE</span><span><strong>' + it.name + '</strong></span></div>';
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

  // Smooth Sprout-Then-Bloom Card Reveal (NO item icon behind flower, ZERO iOS flip glitch!)
  function bloomCard(card, it, showBig, fastMode) {
    if (card.dataset.state === 'sprouting' || card.dataset.state === 'revealed') return;
    card.dataset.state = 'sprouting';
    var m = BLOOM_META[it.rarity];
    var fstage = card.querySelector('.mb-fstage');
    var ctop = card.querySelector('.mb-ctop');
    var cbot = card.querySelector('.mb-cbot');
    var cflash = card.querySelector('.mb-cflash');

    // Step 1: Slowly sprout stem + leaves + neutral mystery bud upward inside the card!
    if (!fastMode) playCardSproutSound();
    fstage.innerHTML =
      '<div class="mb-fhala" style="background:' + (state.blindMode ? 'rgba(245,220,150,0.45)' : m.glow) + '"></div>' +
      '<div class="mb-frays"></div>' +
      sproutingSVG(it.rarity, state.blindMode);
    cbot.innerHTML = '<span class="mb-cta">🌱 Đang nảy mầm...</span>';

    var sproutDelay = fastMode ? 280 : 720;
    setTimeout(function () {
      card.dataset.state = 'revealed';
      card.classList.remove('hint-blind', 'hint-regular', 'hint-common', 'hint-rare', 'hint-ur', 'hint-legend');
      card.classList.add('revealed', m.cCls, 'flashing');
      cflash.style.background = 'radial-gradient(circle,' + m.inner + ' 0%,' + m.petalColor + ' 60%,transparent 100%)';

      var rc = card.getBoundingClientRect();
      playBloomSound(it.rarity);
      spawnBurst(rc.left + rc.width / 2, rc.top + rc.height / 2, it.rarity);
      if (it.rarity === 'Ultra Rare' || it.rarity === 'Legend') {
        var app = $('mb-app'); app.classList.remove('mb-shake'); void app.offsetWidth; app.classList.add('mb-shake');
      }

      // Render pure bloomed flower SVG (ZERO item emoji behind!)
      ctop.innerHTML =
        '<div><span class="mb-rtag ' + m.rCls + '">' + it.rarity + '</span><div class="mb-flabel">' + it.flowerEmoji + ' ' + it.flowerName + '</div></div>' +
        (it.isUp ? '<span class="mb-uptag">UP</span>' : '');
      fstage.innerHTML =
        '<div class="mb-fhala" style="background:' + m.glow + ';opacity:0.78;"></div>' +
        '<div class="mb-frays" style="background:conic-gradient(from 0deg,transparent 0deg,' + m.glow + ' 18deg,transparent 36deg,transparent 72deg,' + m.glow + ' 90deg,transparent 108deg,transparent 144deg,' + m.glow + ' 162deg,transparent 180deg,transparent 216deg,' + m.glow + ' 234deg,transparent 252deg,transparent 288deg,' + m.glow + ' 306deg,transparent 324deg);"></div>' +
        bloomedFlowerSVG(it.rarity);
      cbot.innerHTML =
        '<div class="mb-cname">' + it.name + '</div>' +
        '<div class="mb-ccat">' + it.cat + '</div>' +
        '<div class="mb-clore">' + it.lore + '</div>';

      bloomed += 1;
      updateProg();
      if (it.rarity === 'Legend' && showBig) {
        setTimeout(function () { showLegendOverlay(it); }, 240);
      }
    }, sproutDelay);
  }

  function renderGarden(results, bannerName, count, autoBloomSingle) {
    var g = $('mb-garden'), grid = $('mb-grid');
    g.classList.add('show');
    $('mb-copybox').classList.remove('show');
    $('mb-gtitle').textContent = '🌱 Luống Hoa Vừa Gieo (' + count + ' hạt) · ' + bannerName;
    grid.className = 'mb-grid' + (count === 1 ? ' single' : '');
    grid.innerHTML = ''; curCards = []; bloomed = 0;

    results.forEach(function (it, idx) {
      var m = BLOOM_META[it.rarity];
      var card = document.createElement('div');
      card.className = 'mb-card ' + (state.blindMode ? 'hint-blind' : m.hint);
      card.dataset.state = 'seed';
      card.innerHTML =
        '<div class="mb-cflash"></div>' +
        '<div class="mb-ctop"><div class="mb-slot">Hạt #' + (idx + 1) + '</div></div>' +
        '<div class="mb-fstage">' +
        '  <div class="mb-fhala" style="background:' + (state.blindMode ? 'rgba(139,224,192,0.36)' : m.glow) + '"></div>' +
        '  <div class="mb-frays"></div>' +
        seedSVG(it.rarity, state.blindMode) +
        '</div>' +
        '<div class="mb-cbot"><span class="mb-cta">🌱 Chạm nảy mầm</span></div>';
      card.onclick = function () { bloomCard(card, it, true, false); };
      grid.appendChild(card);
      curCards.push({ el: card, it: it });
    });
    updateProg();
    if (autoBloomSingle && curCards.length === 1) {
      setTimeout(function () { bloomCard(curCards[0].el, curCards[0].it, false, true); }, 120);
    }
  }

  function doPull(count, silentInit) {
    var b = BANNERS[state.activeBanner];
    if (b.type === 'limited' && !state.limitedOpen) { showToast('Đợt này không có Limited — chọn ' + BANNERS.standard.name + '!'); return; }
    var cost = count * 160;
    if (state.seeds < cost) { showToast('Thiếu Hạt Nắng! Cần ' + cost.toLocaleString() + ' Hạt Nắng (bấm + Nạp ¥).'); return; }
    state.seeds -= cost;
    var res = [], hasRare = false, bestItem = null;
    for (var i = 0; i < count; i++) {
      var needG = (count === 10 && i === 9 && !hasRare);
      var one = rollOne(b, needG);
      if (RANK[one.rarity] >= 2) hasRare = true;
      if (!bestItem || RANK[one.rarity] > RANK[bestItem.rarity]) bestItem = one;
      res.push(one);
    }
    state.sessionCost += cost;
    res.forEach(function (x) { state.sessionResults.push(x); });
    state.lastBatch = { bannerName: b.name, count: count, cost: cost, results: res };
    renderTop(); renderStage();

    if (silentInit) {
      renderGarden(res, b.name, count, false);
    } else {
      playGenshinSproutCutscene(bestItem.rarity, bestItem, count, function () {
        renderGarden(res, b.name, count, count === 1);
        $('mb-garden').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    }
  }

  function formatCopyText() {
    if (!state.sessionResults.length) return '';
    var b = state.lastBatch;
    var walletStr = state.cnyBalance !== null
      ? ('Ví thật IRL còn: ¥' + state.cnyBalance.toLocaleString() + (state.cnySpent > 0 ? (' (Vừa nạp: -¥' + state.cnySpent.toLocaleString() + ')') : ''))
      : ('Tổng nạp phiên này: ¥' + state.cnySpent.toLocaleString());
    var lines = [
      '🌸 [BLOOMING - ' + b.bannerName + ']',
      'Tổng gieo ' + state.sessionResults.length + ' hạt: -' + state.sessionCost.toLocaleString() + ' Hạt Nắng (Còn: ' + state.seeds.toLocaleString() + ' Hạt Nắng) | ' + walletStr,
      'Pity Limited: ' + state.pityLim + '/90 (' + (state.guaranteeLim ? 'Bảo hiểm 100% Limited' : '50/50') + ') | Pity Thường: ' + state.pityStd + '/90'
    ];
    state.sessionResults.forEach(function (r, i) {
      lines.push((i + 1) + '. ' + r.flowerEmoji + ' ' + r.flowerName + ' [' + r.rarity + (r.isUp ? ' - UP LIMITED' : '') + '] -> ' + r.name + ' (' + r.cat + ')');
    });
    return lines.join('\n');
  }

  // === 12. WIRE EVENTS ===
  $('mb-p1').onclick = function () { doPull(1, false); };
  $('mb-p10').onclick = function () { doPull(10, false); };
  $('mb-btn-sound').onclick = function () { state.soundOn = !state.soundOn; renderTop(); if (state.soundOn) playNote(659.25, 0.2, 'triangle', 0.06); };
  $('mb-btn-blind').onclick = function () {
    state.blindMode = !state.blindMode; renderTop();
    curCards.forEach(function (o) {
      if (o.el.dataset.state === 'seed') {
        var m = BLOOM_META[o.it.rarity];
        o.el.className = 'mb-card ' + (state.blindMode ? 'hint-blind' : m.hint);
        var fs = o.el.querySelector('.mb-fstage');
        fs.innerHTML =
          '<div class="mb-fhala" style="background:' + (state.blindMode ? 'rgba(139,224,192,0.36)' : m.glow) + '"></div>' +
          '<div class="mb-frays"></div>' +
          seedSVG(o.it.rarity, state.blindMode);
      }
    });
  };
  $('mb-btn-all').onclick = function () {
    var rem = curCards.filter(function (o) { return o.el.dataset.state === 'seed'; });
    if (!rem.length) { showToast('Tất cả hoa đã bung nở hết rồi!'); return; }
    var leg = null;
    rem.forEach(function (o, idx) {
      if (o.it.rarity === 'Legend') leg = o.it;
      setTimeout(function () { bloomCard(o.el, o.it, false, true); }, idx * 170);
    });
    if (leg) setTimeout(function () { showLegendOverlay(leg); }, rem.length * 170 + 360);
  };
  $('mb-btn-copy').onclick = function () {
    var txt = formatCopyText(); if (!txt) return;
    $('mb-copyta').value = txt;
    $('mb-copybox').classList.add('show');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () { showToast('Đã copy kết quả Blooming! Dán vào chat nhé.'); }).catch(function () { showToast('Đã mở khung kết quả bên dưới để copy!'); });
    } else { showToast('Đã mở khung kết quả bên dưới để copy!'); }
  };
  function renderTopupModal() {
    var mb = $('mb-mbal');
    if (state.cnyBalance !== null) {
      mb.innerHTML = '<span>💳 Số dư ví thật: <strong style="color:#ffd4ba">¥' + state.cnyBalance.toLocaleString() + '</strong></span><span>Đã nạp phiên này: <strong style="color:#f5d896">¥' + state.cnySpent.toLocaleString() + '</strong></span>';
    } else {
      mb.innerHTML = '<span>💸 Đã nạp phiên này: <strong style="color:#f5d896">¥' + state.cnySpent.toLocaleString() + '</strong></span><span>(Chưa khóa hạn mức ví ¥)</span>';
    }
    var pk = $('mb-packs'); pk.innerHTML = '';
    TOPUP_PACKS.forEach(function (p) {
      var cantAfford = state.cnyBalance !== null && state.cnyBalance < p.cny;
      var btn = document.createElement('button');
      btn.className = 'mb-pack' + (cantAfford ? ' locked' : '');
      btn.innerHTML = '<div style="font-weight:800;color:#fff0c2;">☀️ +' + p.seeds.toLocaleString() + '</div><div style="color:#f5d896;font-weight:700;margin-top:3px;">¥' + p.cny.toLocaleString() + '</div><div style="font-size:0.64rem;color:' + (cantAfford ? '#ff9f9f' : '#a6b4c8') + ';margin-top:2px;">' + (cantAfford ? 'Không đủ ví ¥' : p.label) + '</div>';
      btn.onclick = function () {
        if (state.cnyBalance !== null && state.cnyBalance < p.cny) {
          showToast('Ví thật không đủ ¥! Chỉ còn ¥' + state.cnyBalance.toLocaleString() + '.');
          return;
        }
        if (state.cnyBalance !== null) state.cnyBalance -= p.cny;
        state.seeds += p.seeds; state.cnySpent += p.cny; renderTop(); $('mb-mtopup').classList.remove('open');
        playNote(659.25, 0.24, 'sine', 0.07);
        showToast('Đã nạp +' + p.seeds.toLocaleString() + ' Hạt Nắng (-¥' + p.cny.toLocaleString() + (state.cnyBalance !== null ? (' | Ví còn ¥' + state.cnyBalance.toLocaleString()) : '') + ')!');
      };
      pk.appendChild(btn);
    });
  }
  $('mb-btn-topup').onclick = function () {
    renderTopupModal();
    $('mb-mtopup').classList.add('open');
  };
  $('mb-mclose').onclick = function () { $('mb-mtopup').classList.remove('open'); };
  $('mb-mtopup').onclick = function (e) { if (e.target === $('mb-mtopup')) $('mb-mtopup').classList.remove('open'); };

  // === 13. BOOT ===
  renderTop(); renderTabs(); renderStage();
  if (cfg.mode === 'pull1') doPull(1, true);
  else if (cfg.mode === 'pull10') doPull(10, true);
})();
