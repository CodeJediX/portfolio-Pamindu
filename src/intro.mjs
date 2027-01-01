import { profile } from './projects.mjs';

const icon = (body) => `<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
const github = icon('<use href="assets/icons.svg#github"/>');
const linkedin = icon('<use href="assets/icons.svg#linkedin"/>');
const mail = icon('<use href="assets/icons.svg#mail"/>');
const star = '<svg class="burst" viewBox="0 0 40 40" aria-hidden="true"><use href="assets/icons.svg#star"/></svg>';

export function intro(){
  return `<section id="home" class="intro" aria-labelledby="hero-heading">
    <div class="wrap intro-inner">
      <div class="intro-content">
        <p class="availability-note">Open to internships</p>
        <h1 id="hero-heading">Pamindu<br>Karunadasa<span>.</span></h1>
        <p class="intro-bio">I’m a <strong>Computer Engineering undergraduate</strong> at KDU, Sri Lanka. I build sign language tools, desktop assistants and smart devices.</p>
        <div class="intro-actions">
          <a href="#work">View projects ${icon('<path d="M12 4v16m-7-7 7 7 7-7"/>')}</a>
          <a href="resume/pamindu-karunadasa-resume.pdf" download>Résumé ${icon('<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>')}</a>
        </div>
        <div class="intro-links">
          <a href="${profile.github}" aria-label="GitHub">${github}</a>
          <a href="${profile.linkedin}" aria-label="LinkedIn">${linkedin}</a>
          <a href="${profile.youtube}" class="yt-social" aria-label="Pamindu on YouTube"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24"><use href="assets/icons.svg#youtube"/></svg></a>
          <a href="mailto:${profile.email}" aria-label="Email Pamindu">${mail}</a>
          <span>${icon('<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/><path d="M2 12h20"/>')} Sri Lanka <time id="local-time"></time></span>
        </div>
      </div>
      <div class="pk-art">
        <button class="pk-stage" disabled aria-label="Interactive 3D PK logo" aria-describedby="pk-hint" type="button">
          <svg class="pk-fallback" aria-hidden="true" viewBox="0 0 64 40" fill-rule="evenodd">
            <path fill="currentColor" d="M1 36V4h17a12 12 0 0 1 0 24h-8v8zm9-24v8h7a4 4 0 0 0 0-8Z"/>
            <path fill="var(--hot)" d="M32 4h9v13L52 4h11L49 19l14 17H51L41 23v13h-9Z"/>
          </svg>
          <canvas aria-hidden="true"></canvas>
        </button>
        <span id="pk-hint" class="mono">Drag to rotate · Tap to scatter</span>
      </div>
    </div>
  </section>
  <div class="discipline-strip"><div class="wrap" tabindex="0" role="region" aria-label="Areas of work">${['Robotics','IoT','Applied AI','Computer Vision','Embedded Systems','Web Development'].map(label=>`<span>${label}</span>`).join(star)}</div></div>`;
}
