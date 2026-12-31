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
<ellipse cy="9" rx="47" ry="15" fill="#344f44" opacity=".17"/>
<g class="cat-breathe">
<ellipse cx="8" cy="-9" rx="38" ry="24" fill="url(#fur)"/>
<path d="M35 0C66 18 29 29-4 16" stroke="#e0a362" stroke-width="12" fill="none" stroke-linecap="round"/>
<path d="M35 0C66 18 29 29-4 16" stroke="#eec087" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M-44-17L-42-45L-23-33L-5-45L1-17Z" fill="#e7ae6a"/>
<path d="M-39-25L-38-36L-29-30M-14-30L-7-36L-5-25" fill="#d18f77"/>
<ellipse cx="-23" cy="-14" rx="25" ry="21" fill="url(#fur)"/>
<path d="M-37-13q5 5 10 0M-20-13q5 5 10 0" fill="none" stroke="#805f48" stroke-width="2.2" stroke-linecap="round"/>
<path d="M-27-5l4 3 4-3" fill="#aa7562"/>
<path d="M-22-30v5M-30-29l2 5M-14-29l-2 5M11-29l-3 9M23-26l-4 9" stroke="#bd864d" stroke-width="3" stroke-linecap="round" opacity=".65"/>
<ellipse cx="-29" cy="8" rx="13" ry="6" fill="#f6d19b"/>
</g>
</g>
<g id="dog-art">
<ellipse cy="9" rx="42" ry="12" fill="#344f44" opacity=".2"/>
<g class="dog-breathe">
<ellipse cx="10" cy="-7" rx="29" ry="20" fill="url(#animal-cream)"/>
<path d="M33-9q19-19 21-6" stroke="#e7d8bc" stroke-width="9" fill="none" stroke-linecap="round"/>
<circle cx="-20" cy="-19" r="22" fill="#f3e5cc"/>
<ellipse cx="-38" cy="-18" rx="9" ry="20" fill="#bfa98c" transform="rotate(12 -38 -18)"/>
<ellipse cx="-2" cy="-18" rx="8" ry="19" fill="#cdb79a" transform="rotate(-18 -2 -18)"/>
<path d="M-29-19q3 3 6 0M-17-19q3 3 6 0" stroke="#796957" stroke-width="2" fill="none"/>
<ellipse cx="-21" cy="-9" rx="6" ry="4" fill="#806c59"/>
<ellipse cx="-12" cy="9" rx="22" ry="5" fill="#f5e9d3"/>
</g>
</g>
`;
export const ANIMAL_MOTION_CSS = `
.cat-breathe{transform-origin:10px 0;animation:breathe 4s ease-in-out infinite}
.dog-breathe{transform-origin:0 0;animation:breathe 5s ease-in-out infinite;animation-delay:-2s}
@keyframes breathe{50%{transform:scale(1.012,1.04)}
}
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
