import {profile} from './projects.mjs';
import {escape as e} from './components.mjs';

export function moonsplice(base='') {
  const icon = name => `<svg width="20" height="20" aria-hidden="true" viewBox="0 0 24 24"><use href="${base}assets/icons.svg#${name}"/></svg>`;
  return `<article id="moonsplice" class="release" data-keywords="Python Qt mpv Pamiya Upzide">
    <div class="release-copy">
      <p class="eyebrow">Published app · Windows</p>
      <h2>Moonsplice<span>.</span></h2>
      <p>I built a free media player for Windows. Preview a scene on the timeline, find subtitles and pick up where you left off.</p>
      <div class="release-actions">
        <a href="${e(profile.moonsplice)}">${icon('windows')} Microsoft Store</a>
        <a href="${profile.itch}moonsplice">${icon('gamepad')} Get it on itch.io</a>
      </div>
      <div class="release-profiles">
        <a href="${e(profile.publisher)}">All Upzide apps ↗</a>
        <a href="${profile.itch}">Pamiya on itch.io ↗</a>
      </div>
    </div>
    <div class="eclipse" aria-hidden="true"><i></i></div>
  </article>`;
}
