function makeVisitScenes() {
  const scenes = [
    `<g data-visit-art transform="rotate(-9 290 220)">
      <rect x="169" y="62" width="251" height="286" rx="25" fill="url(#$edge)" transform="translate(12 13)"/>
      <rect x="169" y="62" width="251" height="286" rx="25" fill="url(#$shell)" stroke="#fff" stroke-width="2"/>
      <rect x="183" y="77" width="221" height="255" rx="15" fill="url(#$paper)" stroke="var(--brand-light)"/>
      <path d="M195 90h194" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
      <rect x="247" y="46" width="99" height="46" rx="15" fill="url(#$metal)" stroke="#fff" stroke-width="2" filter="url(#$smallShadow)"/>
      <rect x="267" y="55" width="60" height="16" rx="8" fill="var(--brand-dark)" opacity=".6"/>
      <g fill="url(#$gem)" filter="url(#$smallShadow)"><rect x="209" y="129" width="35" height="35" rx="11"/><rect x="209" y="194" width="35" height="35" rx="11"/><rect x="209" y="259" width="35" height="35" rx="11"/></g>
      <path data-visit-draw d="m218 146 6 6 12-13m-18 72 6 6 12-13m-18 72 6 6 12-13" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <g stroke="var(--brand)" stroke-linecap="round"><path d="M268 139h99m-99 65h99m-99 65h99" stroke-width="7" opacity=".4"/><path d="M268 154h63m-63 65h79m-79 65h49" stroke-width="4" opacity=".17"/></g>
      <path d="M184 104v204q0 23 22 23" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>
    </g>
    <g data-visit-float transform="rotate(23 456 247)" filter="url(#$shadow)"><rect x="445" y="147" width="24" height="158" rx="11" fill="url(#$metal)"/><rect x="445" y="147" width="24" height="40" rx="10" fill="url(#$gem)"/><path d="m445 300 12 27 12-27" fill="url(#$metal)"/><path d="m452 317 5 12 5-12" fill="var(--brand-dark)"/><path d="M452 193v96" stroke="#fff" opacity=".8" stroke-width="3"/></g>`,
    `<g data-visit-art>
      <path d="M220 84C163 76 145 120 165 177C177 212 190 222 194 263C198 302 202 341 222 341C249 341 240 264 270 257C300 251 296 342 325 342C348 342 343 290 354 247C362 217 380 204 390 168C405 113 380 78 337 82C306 83 287 100 270 100C253 101 239 87 220 84Z" fill="url(#$edge)" transform="translate(10 12)" filter="url(#$shadow)"/>
      <path d="M220 84C163 76 145 120 165 177C177 212 190 222 194 263C198 302 202 341 222 341C249 341 240 264 270 257C300 251 296 342 325 342C348 342 343 290 354 247C362 217 380 204 390 168C405 113 380 78 337 82C306 83 287 100 270 100C253 101 239 87 220 84Z" fill="url(#$enamel)" stroke="#fff" stroke-width="2"/>
      <path d="M191 109q-25 27-9 67" stroke="#fff" stroke-width="13" stroke-linecap="round" opacity=".82" fill="none"/>
      <path d="M202 98q38 30 71 26t76-26" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".65" fill="none"/>
      <path d="M206 219q5 34 9 59" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".4" fill="none"/>
      <path d="M278 133q5 30 29 44" stroke="var(--brand)" stroke-width="2" opacity=".12" fill="none"/>
    </g>
    <g data-visit-float transform="rotate(25 433 227)" filter="url(#$shadow)"><rect x="418" y="218" width="27" height="130" rx="13" fill="url(#$metal)"/><path d="M425 244v84" stroke="#fff" stroke-width="4" opacity=".85"/><ellipse cx="431" cy="174" rx="54" ry="65" fill="url(#$metal)" stroke="#fff" stroke-width="2"/><ellipse cx="431" cy="174" rx="43" ry="53" fill="url(#$glass)"/><path d="m405 179 44-40m-34 59 37-34" stroke="#fff" stroke-width="8" opacity=".6" stroke-linecap="round"/></g>
    <g data-visit-spark fill="none" stroke="var(--brand)" stroke-width="3" stroke-linecap="round"><path d="M136 228v24m-12-12h24m256-156v20m-10-10h20"/><circle cx="131" cy="150" r="5" opacity=".4"/></g>`,
    `<g data-visit-art transform="rotate(-7 290 220)">
      <rect x="151" y="92" width="279" height="253" rx="29" fill="url(#$edge)" transform="translate(12 13)"/>
      <rect x="151" y="92" width="279" height="253" rx="29" fill="url(#$paper)" stroke="#fff" stroke-width="2"/>
      <path d="M180 92h221q29 0 29 29v48H151v-48q0-29 29-29Z" fill="url(#$gem)"/>
      <path d="M165 163h252" stroke="#fff" stroke-width="2" opacity=".4"/>
      <g fill="url(#$metal)" stroke="#fff" stroke-width="1.5" filter="url(#$smallShadow)"><rect x="205" y="63" width="20" height="64" rx="10"/><rect x="355" y="63" width="20" height="64" rx="10"/></g>
      <g fill="var(--brand-light)"><rect x="184" y="193" width="43" height="36" rx="9"/><rect x="265" y="193" width="43" height="36" rx="9"/><rect x="346" y="193" width="43" height="36" rx="9"/><rect x="184" y="258" width="43" height="36" rx="9"/><rect x="265" y="258" width="43" height="36" rx="9"/></g>
      <rect x="346" y="258" width="43" height="36" rx="9" fill="url(#$gem)"/>
      <path d="m356 276 7 7 15-16" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-visit-float filter="url(#$shadow)"><circle cx="437" cy="290" r="63" fill="url(#$edge)"/><circle cx="431" cy="282" r="63" fill="url(#$gem)" stroke="#fff" stroke-width="2"/><circle cx="431" cy="282" r="51" fill="none" stroke="#fff" opacity=".22" stroke-width="2"/><path data-visit-draw d="m406 283 17 17 34-39" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M393 258q12-22 37-23" fill="none" stroke="#fff" stroke-width="5" opacity=".6" stroke-linecap="round"/></g>`
  ];
  return scenes.map((body,index)=>{
    const prefix=`visit-${index}-`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 440" aria-hidden="true" focusable="false"><defs>
      <linearGradient id="${prefix}paper" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff"/><stop offset=".62" stop-color="#f7fafb"/><stop offset="1" stop-color="var(--brand-light)"/></linearGradient>
      <linearGradient id="${prefix}shell" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff"/><stop offset=".48" stop-color="var(--brand-light)"/><stop offset="1" stop-color="var(--brand)"/></linearGradient>
      <linearGradient id="${prefix}edge" x1="0" y1="0" x2="1" y2="1"><stop stop-color="var(--brand-light)"/><stop offset=".55" stop-color="var(--brand)"/><stop offset="1" stop-color="var(--brand-dark)"/></linearGradient>
      <linearGradient id="${prefix}gem" x1="0" y1="0" x2="1" y2="1"><stop stop-color="var(--brand-light)"/><stop offset=".35" stop-color="var(--brand)"/><stop offset="1" stop-color="var(--brand-dark)"/></linearGradient>
      <linearGradient id="${prefix}metal" x1="0" y1="0" x2="1" y2=".2"><stop stop-color="#627b8b"/><stop offset=".2" stop-color="#c9dae1"/><stop offset=".4" stop-color="#fff"/><stop offset=".6" stop-color="#9cb4c2"/><stop offset=".78" stop-color="#eef6f9"/><stop offset="1" stop-color="#6a8494"/></linearGradient>
      <linearGradient id="${prefix}glass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#d9f2f6"/><stop offset=".4" stop-color="#f7ffff"/><stop offset=".55" stop-color="#b6d2dd"/><stop offset="1" stop-color="#618a9e"/></linearGradient>
      <radialGradient id="${prefix}enamel" cx=".28" cy=".2" r=".9"><stop stop-color="#fff"/><stop offset=".48" stop-color="#fcfdf8"/><stop offset=".73" stop-color="#dae6e4"/><stop offset=".88" stop-color="#a7c0c3"/><stop offset="1" stop-color="#688b95"/></radialGradient>
      <radialGradient id="${prefix}floor"><stop stop-color="var(--brand)" stop-opacity=".25"/><stop offset="1" stop-color="var(--brand)" stop-opacity="0"/></radialGradient>
      <filter id="${prefix}shadow" x="-60%" y="-40%" width="220%" height="210%"><feDropShadow dx="8" dy="17" stdDeviation="10" flood-color="var(--brand-dark)" flood-opacity=".22"/></filter>
      <filter id="${prefix}smallShadow" x="-30%" y="-30%" width="170%" height="180%"><feDropShadow dx="2" dy="5" stdDeviation="3" flood-color="var(--brand-dark)" flood-opacity=".2"/></filter>
    </defs><ellipse cx="306" cy="386" rx="233" ry="35" fill="url(#${prefix}floor)"/>
    <path d="M97 351v20c0 25 92 45 205 45s205-20 205-45v-20Z" fill="url(#${prefix}edge)" opacity=".6"/>
    <ellipse cx="302" cy="351" rx="205" ry="45" fill="url(#${prefix}paper)" stroke="#fff" stroke-width="2"/>
    <ellipse cx="302" cy="351" rx="173" ry="30" fill="none" stroke="var(--brand)" opacity=".1"/>
    ${body.replaceAll('$',prefix)}</svg>`;
  });
}
