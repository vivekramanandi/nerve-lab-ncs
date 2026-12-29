// Use the same anatomical coordinates, study order and landmarks as Techniques.
function atlasMap(i) {
  const s = nerveStudies[i];
  const arm = [
    'M0 -85 Q100 -95 210 -60 Q273 -94 380 -61 L483 -45 Q522 -44 584 -103 Q651 -146 646 -93 L597 -54 L731 -56 Q771 -53 739 -26 L631 -24 L766 -25 Q803 -8 765 6 L634 6 L747 7 Q776 23 744 35 L629 35 L708 38 Q736 54 706 65 L542 66 Q402 25 310 77 Q266 89 209 63 L0 92',
    'M209 -36Q231 0 207 39 M486 -32Q501 0 486 34 M547 -54Q593 -25 570 4'
  ];
  const leg = [
    'M0 -88 Q127 -82 209 -64 Q297 -87 401 -59 Q500 -36 544 -39 Q641 -22 711 7 L758 10 Q780 27 751 40 Q770 56 744 60 Q761 74 733 79 Q753 100 718 105 Q708 122 681 110 L554 65 Q511 63 434 61 Q322 103 206 66 L0 94',
    'M170 0a40 43 0 1 0 80 0a40 43 0 1 0 -80 0 M508 31q28 -32 47 3 M701 34l50 6 M699 54l45 6 M695 74l38 5'
  ];
  const shoulder = [
    'M30 160Q19 -15 112 -66L111 -157H223 Q223 -90 268 -74 Q357 -104 445 -57 Q573 -28 758 -16 L758 82 Q572 82 423 97 L317 88 L297 160',
    'M141 -41Q230 -14 342 -60 M335 74Q445 40 497 0 M660 -6q-29 27 0 76'
  ];
  const thigh = ['M35 -143Q315 -115 614 -67L753 -48V52L620 69Q308 108 35 136','M585 0a41 47 0 1 0 82 0a41 47 0 1 0 -82 0 M65 -111L173 47'];
  const face = ['M326 -21C329 -206 656 -198 650 -20Q693 -43 668 33L637 47Q498 259 349 47Q303 61 306 -7Z','M389 -36q36 -25 71 0 M530 -36q33 -25 66 0 M484 -20l-10 45h37 M455 74q41 17 79 0'];
  const chest = ['M112 155L123 -16Q138 -55 290 -77L311 -157H460L481 -77Q629 -59 661 -14L677 155','M223 115L392 54L564 113 M392 54V-50 M212 -55L390 -35L560 -55'];
  const [outline, landmarks] = i<9?arm:i<11||i===19?shoulder:i<17?leg:i===17?thigh:i===18?face:chest;
  const labels=labelsFor(s);
  const [x,y]=s.points[0];
  return `<svg viewBox="-12 -178 816 356" width="100%" role="img" aria-label="${studyLabel(s)}. ${s.view}. ${s.lines[1]} ${s.lines[2]}">
    <path d="${outline}" fill="#ffdfbe" stroke="#ad6948" stroke-width="3"/>
    <path d="${landmarks}" fill="none" stroke="#c88b67" stroke-width="4"/>
    ${s.kind==='Motor' && i!==20?`<ellipse cx="${x}" cy="${y}" rx="${i===18?24:42}" ry="23" fill="#e68b79"/>`:''}
    ${s.points.map(([a,b],j)=>`<g transform="translate(${a} ${b})"><circle r="22" fill="${['#12498e','#a51f56','#00685b'][j]||'#5936b7'}" stroke="white" stroke-width="3"/><text text-anchor="middle" y="8" font-size="23" font-weight="700" fill="white">${labels[j]}</text></g>`).join('')}
  </svg>`;
}
function atlas(i=0){
  leaveIntro();
  activeTab(3);
  const s=nerveStudies[i];
  const practiceCase={0:0,1:5,2:6,11:8,13:12,14:10}[i];
  app.innerHTML=`<div class="intro"><div class="eyebrow">Surface landmarks · ${nerveStudies.length} studies</div><h1>NCV atlas</h1></div>
  <div class="guideTabs">${regions.map(r=>`<button aria-pressed="${s.region===r}" onclick="atlas(${nerveStudies.findIndex(v=>v.region===r)})">${r}</button>`).join('')}</div>
  <label class="studyPicker">Study<select onchange="atlas(Number(this.value))">${nerveStudies.map((v,j)=>v.region===s.region?`<option value="${j}" ${i===j?'selected':''}>${studyLabel(v)}</option>`:'').join('')}</select></label>
  <section class="card plate"><div class="atlasGrid"><div>
  <div class="eyebrow">${s.view} · ${s.kind}</div>
  ${atlasMap(i)}
  <div class="atlasLegend"><b>G1 Active</b><b>G2 Reference</b><b>G Ground</b>${s.sites.map((v,j)=>`<b>S${j+1} · ${v}</b>`).join('')}</div>
  <p>Figure ${i+1} · NerveLab schematic, not to scale. ${readings.techniques[i]} See Preston &amp; Shapiro (2005) in References.</p>
  </div><div><h2>${s.name} · ${s.target}</h2>
  ${s.lines.map((line,j)=>`<p><strong>${stepNames[j]}</strong> — ${line}</p>`).join('')}
  <details><summary>Protocol notes</summary><p>${s.extra}</p></details></div></div>
  <div class="atlasTabs"><button class="outline" onclick="guidePage(${i})">View technique</button>
  ${practiceCase!==undefined?`<button class="outline" onclick="start(${practiceCase})">Practise this study</button>`:''}
  <button class="primary" onclick="atlas(${(i+1)%nerveStudies.length})">${i===nerveStudies.length-1?'First study':'Next study'} →</button></div></section>
  ${citations('techniques',i)}`;
  scrollTo(0,0);
}
