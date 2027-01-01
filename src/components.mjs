import { profile, projects } from './projects.mjs';
import { photos } from './photo-data.mjs';

export const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
export const arrow = '<span aria-hidden="true">↗</span>';
export const external = (url, label, cls = 'text-link') => `<a class="${cls}" href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(label)} ${arrow}<span class="sr-only"> (opens in a new tab)</span></a>`;

const navItems = [
  ['home','Home'], ['work','Projects'], ['about','About'], ['achievements','Achievements'], ['experience','Experience'],
];
const moreItems = [['skills','Tools'], ['certifications','Recent certificates'], ['volunteering','Volunteering'], ['research','Research & writing'], ['now','Now'], ['github','GitHub activity'], ['youtube','YouTube channel'], ['moonsplice','Moonsplice']];

export function header(base = './', home = true) {
  const icon = (name,path)=>`<svg class="theme-${name}" aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="${path}"/></svg>`;
  return `<a class="skip-link" href="#main">Skip to content</a>
  <div class="header-shell"><header class="site-header wrap">
    <a class="brand" href="${base}" aria-label="Pamindu Karunadasa — home"><svg width="68" height="40" aria-hidden="true" viewBox="0 0 68 40"><path fill="currentColor" fill-rule="evenodd" d="M1 36V4h17a12 12 0 0 1 0 24h-8v8zm9-24v8h7a4 4 0 0 0 0-8zM31 4h9v13L51 4h11L48 19l14 17H50L40 23v13h-9Z"/><circle fill="var(--hot)" cx="64" cy="33" r="3.8"/></svg></a>
    <div class="header-controls">
      <button class="palette-toggle" type="button" aria-label="Find a page or section" aria-keyshortcuts="Control+k Meta+k" hidden><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 5 5"/></svg></button>
      <button class="theme-toggle" type="button" aria-label="Switch to light theme" hidden>${icon('sun','M12 3v2m0 14v2M3 12h2m14 0h2M5.6 5.6 7 7m10 10 1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4 M16 12a4 4 0 1 0-8 0 4 4 0 0 0 8 0')}${icon('moon','M20 14.4A8.5 8.5 0 0 1 9.6 4a8.5 8.5 0 1 0 10.4 10.4Z')}</button>
      <a class="talk-link" href="${home?'':base}#contact" data-nav-section="contact">Let’s talk ${arrow}</a>
      <button class="menu-toggle" aria-controls="navigation" aria-expanded="false" hidden>Menu <span aria-hidden="true">＋</span></button>
    </div>
    <nav id="navigation" aria-label="Main navigation">${navItems.map(([id,label])=>`<a href="${home?'':base}#${id}" data-nav-section="${id}">${label}</a>`).join('')}<a class="nav-contact" href="${home?'':base}#contact">Contact</a><a class="nav-resume" href="${base}resume/">Résumé</a></nav>
  </header><div class="scroll-progress" aria-hidden="true"><span></span></div></div>`;
}

export function footer(base = './') {
  const shortcuts = [...navItems,['contact','Contact'],...moreItems].map(([id,label])=>[base+'#'+id,label]);
  const pages = [[base+'certificates/','Certificate archive'],[base+'work/','Work index'],[base+'photos/','Photos & events'],[base+'resume/','Résumé'],[base+'datasets/sign-language-recognition/','Sign language dataset']];
  const links = [...shortcuts, ...pages,...projects.map(p=>[base+'projects/'+p.id+'/',p.name])];
  return `<footer class="site-footer connected-footer"><div class="wrap">
    <div class="footer-heading"><a class="footer-signature" href="${base}">Pamindu<span class="accent">.</span></a><a class="footer-top" href="${base}#top" aria-label="Back to top">↑</a></div>
    <div class="footer-columns">
      <div><p class="eyebrow">Explore</p>${shortcuts.slice(0,8).map(([url,label])=>`<a href="${url}">${label}</a>`).join('')}</div>
      <div><p class="eyebrow">More from Pamindu</p>${[...shortcuts.slice(8),...pages].map(([url,label])=>`<a href="${url}">${label}</a>`).join('')}</div>
      <div><p class="eyebrow">Online</p>${external(profile.github,'GitHub')}${external(profile.linkedin,'LinkedIn')}${external(profile.youtube,'YouTube')}${external(profile.itch,'itch.io')}${external(profile.publisher,'Microsoft Store · Upzide')}${external(profile.kaggle,'Kaggle')}${external(profile.linktree,'Linktree')}</div>
    </div>
    <div class="footer-bottom mono"><span>© ${new Date().getUTCFullYear()} Pamindu Karunadasa</span></div></div></footer>
    <dialog class="palette-dialog" aria-labelledby="palette-heading"><div class="dialog-heading"><h2 id="palette-heading">Find a page</h2><button type="button" data-palette-close aria-label="Close search">×</button></div>
      <label class="sr-only" for="palette-search">Search pages and sections</label><input id="palette-search" type="search" autocomplete="off" placeholder="Search projects or sections…">
      <ul class="palette-results">${links.map(([url,label])=>`<li><a href="${url}">${escape(label)}</a></li>`).join('')}</ul><p class="palette-empty" hidden>No matching pages.</p></dialog>`;
}
export function page({title, description, body, base='./', path='', image='assets/social-preview.png', imageAlt='Pamindu Karunadasa — Computer Engineering, Applied AI, Software and Design', structuredData=null}) {
  const canonical = profile.site + path;
  const person = {
    '@type':'Person', '@id':profile.site+'#person', name:profile.name,
    alternateName:'Pamindu Pasandul Karunadasa', url:profile.site,
    image:[profile.site+'assets/images/pamindu.webp',...photos.map(p=>profile.site+'assets/photos/'+p.file)],
    sameAs:[profile.github,profile.linkedin,profile.instagram,profile.itch,profile.youtube,profile.kaggle,profile.linktree],
    affiliation:{'@type':'CollegeOrUniversity',name:'General Sir John Kotelawala Defence University'},
    worksFor:{'@type':'EducationalOrganization','@id':profile.business+'#academy',name:'OULU Academy',url:profile.business},
  };
  const structured = structuredData || (path ? { '@context':'https://schema.org', '@type':'WebPage', name:title, url:canonical, description, author:person } : {
    '@context':'https://schema.org','@type':'ProfilePage',url:canonical,
    mainEntity:{...person,description},
  });
  return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<style>@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}}</style>
<title>${escape(title)}</title><meta name="description" content="${escape(description)}">
${!path && profile.googleSiteVerification ? `<meta name="google-site-verification" content="${escape(profile.googleSiteVerification)}">` : ''}
<meta name="robots" content="${path==='404.html'?'noindex, follow':'index, follow, max-image-preview:large'}">
<link rel="canonical" href="${canonical}"><meta name="theme-color" content="#171715" data-light-color="#f8f7f3">
<script src="${base}assets/appearance-init.js"${!path?' data-home':''}></script>
<meta property="og:type" content="website"><meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${profile.site}${image}"><meta property="og:image:alt" content="${escape(imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escape(title)}"><meta name="twitter:description" content="${escape(description)}"><meta name="twitter:image" content="${profile.site}${image}">
<link rel="icon" href="${base}assets/favicon.svg" type="image/svg+xml">
<link rel="preload" href="${base}assets/fonts/manrope.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${base}assets/site.css"><link rel="stylesheet" href="${base}assets/appearance.css"><script src="${base}assets/site.js" defer></script><link rel="stylesheet" href="${base}assets/spatial.css"><script src="${base}assets/spatial.js" defer></script><link rel="stylesheet" href="${base}assets/portfolio.css"><script src="${base}assets/portfolio.js" defer></script>
<link rel="stylesheet" href="${base}assets/studio.css"><link rel="stylesheet" href="${base}assets/identity.css"><script src="${base}assets/studio.js" defer></script>
<script type="application/ld+json">${JSON.stringify(structured).replace(/</g,'\\u003c')}</script>
</head><body id="top">${body}</body></html>`;
}

// A deliberately abstract, original circuit illustration: no model download or WebGL runtime.
export function circuit() {
  return `<div class="circuit" data-exploded="true">
    <div class="figure-top mono"><span>FIG. 01 — A CONNECTED SYSTEM</span><span aria-hidden="true">＋</span></div>
    <div class="core-stage"><svg class="circuit-drawing" viewBox="0 0 560 510" fill="none" role="img" aria-labelledby="circuit-title circuit-desc">
      <title id="circuit-title">From physical inputs to intelligent interfaces</title><desc id="circuit-desc">An exploded isometric circuit diagram with three connected layers: hardware, intelligence, and interface.</desc>
      <defs><pattern id="dot-grid" x="0" y="0" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="var(--line)"/></pattern></defs>
      <rect width="560" height="510" fill="url(#dot-grid)"/>
      <g stroke="var(--line)" stroke-dasharray="4 6"><path class="circuit-trace" pathLength="1" d="M108 264v122M280 168v122M452 264v122M280 358v122"/></g>
      <g class="hardware-layer" color="var(--signal)"><use href="assets/icons.svg#hardware-layer"/></g>
      <g class="intelligence-layer" color="var(--signal)"><use href="assets/icons.svg#intelligence-layer"/></g>
      <g class="interface-layer" color="var(--signal)"><use href="assets/icons.svg#interface-layer"/></g>
      <g class="diagram-labels" stroke="var(--muted)"><path d="M403 139h57M445 298h33M117 425H58"/></g>
      <g class="diagram-labels" fill="var(--muted)" font-family="monospace" font-size="10"><text x="401" y="130">INTERFACE</text><text x="404" y="315">INTELLIGENCE</text><text x="38" y="444">HARDWARE</text></g>
    </svg><button class="core-trigger" aria-label="Press to explore the circuit, skills, certifications and volunteering" aria-expanded="false" aria-controls="core-tiles" hidden><span class="core-hint mono">PRESS TO EXPLORE <span aria-hidden="true">↗</span></span></button><div class="core-fragments" aria-hidden="true"></div><div id="core-tiles" class="core-tiles" hidden><a href="#skills"><span class="mono">01 / TOOLKIT</span><strong>Code & build</strong><span>Python · JavaScript ↗</span></a><a href="projects/signspeak/"><span class="mono">02 / INTELLIGENCE</span><strong>AI & vision</strong><span>SignSpeak ↗</span></a><a href="#certifications"><span class="mono">03 / LEARNING</span><strong>Credentials</strong><span>Explore certificates ↗</span></a><a href="#volunteering"><span class="mono">04 / COMMUNITY</span><strong>Leadership</strong><span>ERIC · IEEE CS · BCS ↗</span></a><a href="#work"><span class="mono">05 / SYSTEMS</span><strong>Selected work</strong><span>Browse the projects ↗</span></a><a href="#contact"><span class="mono">06 / CONNECT</span><strong>Let’s talk</strong><span>Build something useful ↗</span></a></div></div>
    <div class="figure-bottom"><span class="mono">HARDWARE × INTELLIGENCE × INTERFACE</span><button class="layer-toggle" aria-pressed="false" aria-expanded="false" aria-controls="core-tiles" hidden>Explore the system <span aria-hidden="true">↙</span></button></div>
  </div>`;
}
