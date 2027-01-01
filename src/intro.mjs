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
          <a href="mailto:${profile.email}" aria-label="Email Pamindu">${mail}</a>
          <span>${icon('<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/><path d="M2 12h20"/>')} Sri Lanka <time id="local-time"></time></span>
        </div>
      </div>
      <div class="portrait-art">
        <div class="sun-disc"></div><div class="orbit"></div>${star}
        <img src="assets/images/pamindu.webp" width="665" height="1000" alt="Pamindu Karunadasa" fetchpriority="high">
        <a class="seal" href="#about" aria-label="About me • Pamindu Karunadasa •"><svg aria-hidden="true" viewBox="0 0 120 120"><defs><path id="type-ring" d="M60 60m-43 0a43 43 0 1 1 86 0a43 43 0 1 1-86 0"/></defs><text><textPath href="#type-ring" textLength="269">ABOUT ME • PAMINDU KARUNADASA • </textPath></text><path fill="none" stroke="var(--hot)" stroke-width="5" d="M42 42l36 36m-34 0h34V44"/></svg></a>
      </div>
    </div>
  </section>
  <div class="discipline-strip"><div class="wrap" tabindex="0" role="region" aria-label="Areas of work">${['Applied AI','Computer Vision','Embedded Systems','Web Development','UI/UX Design'].map(label=>`<span>${label}</span>`).join(star)}</div></div>`;
}
