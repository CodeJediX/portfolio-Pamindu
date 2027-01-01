import { moonsplice } from './releases.mjs';
import { intro } from './intro.mjs';
import { certificates } from './certificates.mjs';
import { toolsGrid, learningSection, roadmap } from './interactive.mjs';
import { datasetSpotlight, datasetStats, writingSection, githubSection } from './evidence.mjs';
import { profile, projects } from './projects.mjs';
import { page, header, footer, circuit, escape as e, external, arrow } from './components.mjs';
import { collections, workPath } from './work-catalog.mjs';

function projectCard(p) {
  return `<article class="project" data-categories="${p.filters.join(' ')}">
    <a class="project-visual ${p.color} ${p.id}" href="projects/${p.id}/" aria-label="${e(p.category)} · View ${e(p.name)} case study">
      <div class="image-frame"><img src="assets/images/${p.image}" alt="${e(p.alt)}" width="${p.imageWidth ?? 1200}" height="${p.imageHeight ?? 800}" loading="lazy" decoding="async"></div>
    </a>
    <div class="project-heading"><p class="eyebrow">${e(p.category)}</p><h3><a href="projects/${p.id}/">${e(p.name)}</a></h3></div>
    <p>${e(p.summary)}</p><p class="project-result">${e(p.result)}</p>
${p.video?`<details class="card-preview"><summary>Watch a short preview</summary><video controls loop playsinline preload="none" poster="assets/images/${p.image}" aria-label="${e(p.name)} preview"><source src="assets/demos/${p.video}" type="video/mp4"></video>${p.id==='sancharakaya'?'<p class="caption">Sample trip editing, schedule checks and an offline export.</p>':''}</details>`:''}
  </article>`;
}

const stats = [[projects.length,'Project case studies'],[certificates.filter(c=>c.result==='Finalist').length,'Finalist placements'],[datasetStats.populated,'Word folders with video'],[3,'Campus leadership roles']];

function projectFlight() {
  return `<section id="project-flight" class="project-flight" aria-labelledby="flight-heading" hidden>
    <div class="flight-stage">
      <div class="flight-visual" aria-hidden="true">
        <canvas></canvas>
      </div>
      <div class="wrap flight-top">
        <div><p class="eyebrow">${projects.length} project case studies</p><h2 id="flight-heading">Project tour<span class="accent">.</span></h2><p class="flight-instruction">Scroll to explore the projects.</p></div>
        <a class="text-link flight-skip" href="#work">Exit tour <span aria-hidden="true">↓</span></a>
        <div class="flight-collections"><label><span>Collection</span><select><option value="cases">Case studies</option>${collections.map(c=>`<option value="${c.id}">${e(c.label)}</option>`).join('')}</select></label><a class="text-link" href="${workPath}">Work index ↗</a><p role="status" hidden></p></div>
      </div>
      <nav class="wrap flight-index" aria-label="Project case studies">
        <div class="flight-meter" aria-hidden="true"><span></span></div>
        <ul></ul>
      </nav>
    </div>
  </section>`;
}

function contact() {
  return `<section id="contact" class="contact-section" aria-labelledby="contact-heading"><div class="wrap contact-grid">
    <div><p class="eyebrow">Get in touch</p><h2 id="contact-heading">Let’s talk<span>.</span></h2><p>For internships, research collaborations, and engineering projects.</p>
    <a class="button contact-button" href="mailto:${profile.email}">${profile.email} ${arrow}</a><button type="button" class="copy-email" hidden>Copy email</button><span class="sr-only" role="status" id="copy-status"></span></div>
    <form class="contact-form" data-draft-address="${profile.email}" name="portfolio-contact" method="POST" data-netlify="true" netlify-honeypot="website" aria-label="Send a message">
      <p hidden><label>Leave this blank <input name="website" tabindex="-1" autocomplete="off"></label></p>
      <label>Name<input name="name" autocomplete="name" maxlength="120" required></label>
      <label>Email<input name="email" type="email" autocomplete="email" maxlength="254" required></label>
      <label>Message<textarea name="message" rows="4" maxlength="3000" required></textarea></label>
      <button class="button primary" type="submit">Send message ${arrow}</button><p class="caption" data-draft-note hidden>Your email app will open with your message ready to review.</p>
    </form>
  </div></section>`;
}

function channel() {
  const tour = projects.find(p=>p.id==='quorum');
  return `<section id="youtube" class="channel wrap" aria-labelledby="yt-title">
    <div>
      <p class="yt-wordmark"><svg aria-hidden="true" width="35" height="35" viewBox="0 0 24 24"><use href="assets/icons.svg#youtube"/></svg>YouTube</p>
      <h2 id="yt-title">See what I build<span>.</span></h2>
      <p>Join me for a walkthrough of QUORUM, from the first dashboard view to the five votes behind a decision.</p>
      <a class="yt-link" href="${profile.youtube}">Visit my channel ${arrow}</a>
    </div>
    <a class="yt-tour" href="${tour.demo}" aria-label="Watch the full tour of QUORUM on YouTube">
      <img src="assets/images/${tour.image}" width="1280" height="720" alt="QUORUM video walkthrough" loading="lazy">
      <span>Watch the full tour</span>
    </a>
  </section>`;
}

export function home() {
  const body = `<div class="preloader" aria-hidden="true"><div><svg viewBox="0 0 68 40"><use href="assets/icons.svg#pk"/></svg><span>Pamindu Karunadasa</span><i></i></div></div>${header()}
  <main id="main">
    ${intro()}
    ${projectFlight()}

    <section id="work" class="section wrap" aria-labelledby="work-heading">
      ${moonsplice()}
      <div class="section-heading"><div><p class="eyebrow">Portfolio</p><h2 id="work-heading">Selected work<span class="accent">.</span></h2></div><div class="work-actions"><a class="flight-launch" href="#project-flight" hidden><span aria-hidden="true">▷</span> Project tour</a><a class="text-link" href="${workPath}">All work ${arrow}</a></div></div>
      <div class="work-controls" hidden><div class="filters" role="group" aria-label="Filter projects"><button aria-pressed="true" data-filter="all">All projects</button><button aria-pressed="false" data-filter="ai">Applied AI</button><button aria-pressed="false" data-filter="software">Software &amp; systems</button><button aria-pressed="false" data-filter="web">Web &amp; design</button></div><span class="filter-count mono" role="status" aria-live="polite">${projects.length} projects</span></div>
      <div class="project-grid">${projects.map(projectCard).join('')}</div>
      <a class="text-link catalog-link" href="${workPath}">Browse all work ↗</a>
    </section>

    ${channel()}
    <section id="about" class="about-section" aria-labelledby="about-heading"><div class="wrap about-grid">
      <figure class="about-portrait"><img src="assets/images/pamindu-karunadasa-bcs-kdu-portrait-2026.webp" width="3701" height="5551" alt="Pamindu Karunadasa at the BCS Student Chapter AGM" loading="lazy" decoding="async"><figcaption class="portrait-caption">BCS Student Chapter AGM · View credits in <a href="photos/">Photos &amp; events</a></figcaption></figure>
      <div class="about-copy"><p class="eyebrow">Beyond the projects</p><h2 id="about-heading">About me<span class="accent">.</span></h2>
        <p class="about-lead">I’m a Computer Engineering undergraduate at General Sir John Kotelawala Defence University. I build projects in gesture recognition, desktop automation and embedded systems.</p>
        <p>I co-founded OULU Academy and lead student initiatives with BCS, IEEE Computer Society and the Electronic Robotics &amp; Innovation Club at KDU.</p>
        <ul class="about-facts"><li>Sri Lanka</li><li>KDU · 2024–2028</li><li>OULU Academy co-founder</li></ul>
        <div class="about-links"><a class="text-link" href="photos/">Photos &amp; events ${arrow}</a>${external(profile.business+'pamindu-karunadasa/','OULU Academy profile')}</div>
      </div>
    </div></section>
    <div class="stats-band"><dl class="wrap stats-strip">${stats.map(([count,label])=>`<div><dt>${label}</dt><dd><span aria-hidden="true" data-count="${count}">${count.toLocaleString('en')}</span><span class="sr-only">${count.toLocaleString('en')}</span></dd></div>`).join('')}</dl></div>
    ${learningSection()}
    ${datasetSpotlight()}

    <section id="skills" class="section wrap" aria-labelledby="skills-heading"><div class="section-heading"><div><p class="eyebrow">Skills</p><h2 id="skills-heading">Tools<span class="accent">.</span></h2></div></div><div class="skill-studio">${toolsGrid()}${circuit()}</div></section>

    <section class="event-story wrap" aria-labelledby="event-title">
      <div><p class="eyebrow">Campus leadership · KDU 2026</p>
        <h2 id="event-title">Opening <br>CRE8X 3.0<span>.</span></h2>
        <p>As chairperson of the BCS Student Chapter at KDU, I led the team behind CRE8X 3.0, a national inter-university UI/UX designathon.</p>
        <a href="photos/">Explore event photos ${arrow}</a>
      </div>
      <figure><img src="assets/images/pamindu-karunadasa-cre8x-3-lamp-lighting-2026.webp" width="7008" height="4672" alt="Pamindu Karunadasa and guests lighting the ceremonial lamp at CRE8X 3.0" loading="lazy" decoding="async"><figcaption>Photo by Madubhash Attanayake Photography</figcaption></figure>
    </section>

    ${roadmap()}
    ${writingSection()}
    ${githubSection()}
    ${contact()}
  </main>${footer()}<script src="assets/monogram.js" defer></script><script src="assets/flight.js" defer></script>`;
  return page({title:'Pamindu Karunadasa — Computer Engineering, Applied AI & Design',description:'Computer Engineering undergraduate at KDU, Sri Lanka. Explore Pamindu Karunadasa’s selected engineering projects, competition results, and research.',body:body.replace(/^[ \t]+/gm,'').replace(/>\s*\n\s*</g,'><')});
}
