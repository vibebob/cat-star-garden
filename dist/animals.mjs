/** Claude owns SVG animal art and breathing motion. See AGENTS.md for frozen IDs. */
export const ANIMAL_DEFS = `
<radialGradient id="fur">
<stop stop-color="#f6c985"/>
<stop offset="1" stop-color="#d79a58"/>
</radialGradient>
<linearGradient id="animal-cream" x2=".4" y2="1">
<stop stop-color="#fff2db"/>
<stop offset="1" stop-color="#cebea5"/>
</linearGradient>
<g id="cat-art">
<ellipse cx="2" cy="11" rx="54" ry="15" fill="#344f44" opacity=".2"/>
<g class="cat-breathe">
<path d="M-26 13C-34-14-14-35 12-35C38-35 53-17 51 1C49 16 30 19 6 19C-10 19-22 18-26 13Z" fill="url(#fur)"/>
<path d="M4-34l-2 10M17-34l-3 11M30-30l-5 10" stroke="#bd864d" stroke-width="3.4" stroke-linecap="round" fill="none" opacity=".55"/>
<path d="M20 12C16-4 28-15 41-10" stroke="#bd864d" stroke-width="2" stroke-linecap="round" fill="none" opacity=".4"/>
</g>
<g class="cat-tail">
<path d="M46 1C59 17 34 23.5 2 18" stroke="#dda05f" stroke-width="12" fill="none" stroke-linecap="round"/>
<path d="M46 0C56 14 34 20.5 4 15.5" stroke="#f0c48c" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>
<path d="M12 19.3L2 18" stroke="#f8dcae" stroke-width="12" fill="none" stroke-linecap="round"/>
</g>
<g class="cat-head">
<g class="cat-ear">
<path d="M-15-31C-12-39-8-45-4-47C-1-44 1-34 0-24Z" fill="#e7ae6a"/>
<path d="M-10-32C-8-37-6-40-4-41C-3-38-2-33-3-28Z" fill="#d79a83"/>
</g>
<path d="M-46-24C-47-34-45-44-42-47C-38-45-33-39-31-31Z" fill="#e7ae6a"/>
<path d="M-42-29C-43-35-42-39-41-41C-38-39-36-35-35-32Z" fill="#d79a83"/>
<path d="M-23-36C-7-36 3-26 3-13C3 1-8 7-23 7C-38 7-49 1-49-13C-49-26-39-36-23-36Z" fill="url(#fur)"/>
<ellipse cx="-23" cy="-1.5" rx="12" ry="7.5" fill="#fae0b6"/>
<path d="M-23-34v7M-31-32l2 6M-15-32l-2 6" stroke="#bd864d" stroke-width="3" stroke-linecap="round" opacity=".6"/>
<path d="M-40-13q5 5.5 10 0M-16-13q5 5.5 10 0" fill="none" stroke="#74533e" stroke-width="2.3" stroke-linecap="round"/>
<path d="M-26-6.5h6L-23-3.5Z" fill="#b3705f" stroke="#b3705f" stroke-linejoin="round"/>
<path d="M-28-1q2.5 2.5 5-1q2.5 3.5 5 1" fill="none" stroke="#9a6a50" stroke-width="1.5" stroke-linecap="round"/>
<ellipse cx="-40" cy="-6" rx="4.5" ry="2.6" fill="#e79a7c" opacity=".35"/>
<ellipse cx="-6" cy="-6" rx="4.5" ry="2.6" fill="#e79a7c" opacity=".35"/>
</g>
<ellipse cx="-31" cy="11" rx="12" ry="6.5" fill="#f8dcae"/>
<ellipse cx="-12" cy="12" rx="11" ry="6" fill="#f3d09c"/>
</g>
<g id="dog-art">
<ellipse cx="4" cy="12" rx="54" ry="14" fill="#344f44" opacity=".2"/>
<g class="dog-tail">
<path d="M46 5C60 2 63-8 57-15" stroke="#dccbab" stroke-width="9" fill="none" stroke-linecap="round"/>
<path d="M59-9L57-15" stroke="#fff4df" stroke-width="8" fill="none" stroke-linecap="round"/>
</g>
<g class="dog-breathe">
<path d="M-22 14C-28-12-8-31 16-31C40-31 54-15 52 3C50 16 34 19 10 19C-8 19-19 18-22 14Z" fill="url(#animal-cream)"/>
<path d="M14-31C30-32 43-25 48-14C39-8 22-11 14-31Z" fill="#c9b08c" opacity=".65"/>
<path d="M21 14C17-2 29-12 42-7" stroke="#a8967a" stroke-width="2" stroke-linecap="round" fill="none" opacity=".55"/>
</g>
<ellipse cx="38" cy="16" rx="13" ry="6" fill="#f8ecd6"/>
<ellipse cx="-34" cy="13" rx="15" ry="6.5" fill="#fbf0dc"/>
<ellipse cx="-10" cy="14" rx="14" ry="6" fill="#f3e5cc"/>
<g class="dog-head">
<path d="M-22-41C-6-41 3-31 3-17C3 0-7 9-22 9C-37 9-47 0-47-17C-47-31-38-41-22-41Z" fill="#f5e8d0"/>
<path d="M-15-40C-3-39 3-30 3-19C-3-9-13-11-17-19C-20-27-19-35-15-40Z" fill="#c9b08c" opacity=".6"/>
<ellipse cx="-23" cy="-1" rx="13" ry="9" fill="#fff8ea"/>
<path d="M-38-16q4.5 4.5 9 0M-16-16q4.5 4.5 9 0" stroke="#6b5847" stroke-width="2.3" stroke-linecap="round" fill="none"/>
<path d="M-29-7C-29-10-17-10-17-7C-17-4-21-2-23-2C-25-2-29-4-29-7Z" fill="#5f4c40"/>
<path d="M-23-2v3M-28 1q2.5 3 5 0q2.5 3 5 0" fill="none" stroke="#8a7360" stroke-width="1.5" stroke-linecap="round"/>
<path d="M-38-37C-50-37-57-20-54-5C-52 4-43 3-41-6C-39-17-34-25-38-37Z" fill="#b2966f"/>
<g class="dog-ear"><path d="M-6-37C6-37 13-20 10-5C8 4-1 3-3-6C-5-17-10-25-6-37Z" fill="#bfa27b"/></g>
</g>
</g>
`;
// <use> 복제본에는 `.paused *`가 닿지 않아, 상속되는 변수로 멈춤 상태를 전달한다.
export const ANIMAL_MOTION_CSS = `
.paused{--animal-play:paused}
.cat-breathe{transform-origin:10px 16px;animation:breathe 4s ease-in-out infinite;animation-play-state:var(--animal-play,running)}
.dog-breathe{transform-origin:14px 16px;animation:breathe 5s ease-in-out -2s infinite;animation-play-state:var(--animal-play,running)}
.cat-head{animation:animal-nod 4s ease-in-out .3s infinite;animation-play-state:var(--animal-play,running)}
.dog-head{animation:animal-nod 5s ease-in-out -1.7s infinite;animation-play-state:var(--animal-play,running)}
.cat-ear{transform-origin:-7px -28px;animation:animal-ear 11s ease-in-out 3s infinite;animation-play-state:var(--animal-play,running)}
.dog-ear{transform-origin:-4px -35px;animation:animal-ear 13s ease-in-out 6s infinite;animation-play-state:var(--animal-play,running)}
.cat-tail{transform-origin:46px 2px;animation:animal-tail 9s ease-in-out infinite;animation-play-state:var(--animal-play,running)}
.dog-tail{transform-origin:46px 5px;animation:animal-tail 8s ease-in-out -3s infinite;animation-play-state:var(--animal-play,running)}
@keyframes breathe{50%{transform:scale(1.012,1.045)}}
@keyframes animal-nod{50%{transform:translateY(-.9px)}}
@keyframes animal-ear{0%,90%,100%{transform:rotate(0)}92%{transform:rotate(7deg)}94%{transform:rotate(-2deg)}96%{transform:rotate(4deg)}}
@keyframes animal-tail{0%,55%,100%{transform:rotate(0)}75%{transform:rotate(-3deg)}}
`;
/** Install once before SVG use instances render. Returns no state and starts no timer. */
export function mountAnimals({defs, document}) {
  if (!defs.querySelector('#cat-art')) defs.insertAdjacentHTML('beforeend', ANIMAL_DEFS);
  if (!document.getElementById('animal-motion')) {
    const style = document.createElement('style');
    style.id = 'animal-motion';
    style.textContent = ANIMAL_MOTION_CSS;
    document.head.appendChild(style);
  }
}
