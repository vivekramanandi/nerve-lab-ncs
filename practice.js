// Teaching datasets use the simulator's distal amplitude, onset, transit time and proximal amplitude fields.
cases.push(
 ["Ankle sprain follow-up","After recovery, dorsiflexion and sensation are intact. Check fibular motor conduction.",5,4,6,4.8,"Preserved fibular conduction","Both EDB responses are robust with normal timing. This segment shows no major motor abnormality. It does not test across the fibular head."],
 ["Toe drag","After prolonged immobilization, toe extension is weak. Test the fibular nerve.",0.9,4.8,6.5,0.8,"Reduced motor axon recruitment","Small responses at both sites with preserved speed suggest axon loss if placement and recruitment are adequate. Exclude local EDB atrophy. Test tibialis anterior and across the fibular head before localizing."],
 ["Burning soles","Both feet burn at night. Ankle reflexes are reduced. Sample the right sural nerve.",2,3.2,0,0,"Reduced sensory response","A small SNAP with preserved speed supports large sensory fiber loss. Confirm bilaterally with age-adjusted limits and sample another nerve before diagnosing polyneuropathy."],
 ["Back pain into the heel","Pain runs down the posterior thigh into the lateral foot. Check sural conduction.",17,2.8,0,0,"Preserved distal sensory fibers","A normal sural SNAP fits a lesion proximal to the dorsal root ganglion. It cannot confirm S1 radiculopathy. Correlate with examination and appropriate needle EMG."],
 ["Weak push-off","Toe flexion is weak after a leg injury. Examine tibial motor responses.",1.5,4.5,8,1.3,"Low tibial CMAPs","Both responses are small despite preserved speed. Check muscle bulk and recruitment. Compare the opposite leg and other nerves to distinguish focal from generalized loss."],
 ["Progressive gait difficulty","Weakness is symmetric and reflexes are absent. Sample the tibial nerve.",6,6.5,11,5.6,"Motor slowing","Delayed distal onset and slow leg conduction with preserved amplitude raise concern for demyelination. Verify temperature and distance, then assess multiple nerves and formal criteria."],
 ["Plantar tingling","Medial sole symptoms worsen with standing. Test tibial conduction to the medial foot.",5,7,8,4.7,"Distal tibial delay","Delayed onset with preserved leg speed suggests distal dysfunction. Check the ankle distance and foot temperature. Compare bilateral plantar responses before considering tarsal tunnel syndrome. One latency is insufficient."]
);
// Name, G1, G2, distal and proximal sites, distance, amplitude floor, onset ceiling, velocity floor, figure, PDF page
const layouts = [
 ["Median · APB","Abductor pollicis brevis belly at the thenar eminence","Thumb proximal phalanx","Wrist between palmaris longus and flexor carpi radialis","Elbow medial to biceps tendon",220,4,4.2,50,"6-2",21],
 ["Median · digit II","Index finger proximal phalanx","Ring 3–4 cm farther toward the fingertip","Wrist over the median nerve","",140,15,3,50,"6-2",29],
 ["Ulnar · ADM","Abductor digiti minimi belly on the hypothenar border","Little finger proximal phalanx","Wrist radial to flexor carpi ulnaris","Above elbow along the ulnar groove with elbow held at 90°",300,4,4.2,50,"6-8",42],
 ["Fibular · EDB","Extensor digitorum brevis belly on the dorsolateral foot","Fifth metatarsophalangeal joint","Ankle lateral to tibialis anterior tendon","Below knee just distal to fibular head",300,2,6,40,"6-25",82],
 ["Sural · sensory","Behind the lateral malleolus toward the Achilles tendon","Lateral foot 3–4 cm distal to G1","Calf posterolaterally","",140,6,3.5,40,"6-28",84],
 ["Tibial · AH","Abductor hallucis belly inferior and anterior to the medial malleolus","Great toe base","Ankle behind medial malleolus","Popliteal fossa near the midline",360,4,6,40,"6-20",84]
];
const layoutIndex=[0,0,0,0,0,1,2,2,3,3,4,4,5,5,5];
let protocol, distalName, proximalName;
function library(){
 leaveIntro();
 app.innerHTML='<div class="intro"><div class="eyebrow">Case library · '+Object.keys(saved).length+' / 15 completed</div><h1>Simulated practice</h1><p>Prepare the study, record responses and defend an interpretation. Replay any case to improve your best score.</p></div>'+
 [0,8].map((first,j)=>'<h2 style="margin:24px 0 12px">'+(j?'Lower limb':'Upper limb')+'</h2><div class="deck">'+cases.slice(first,j?15:8).map((x,k)=>{
 const i=k+first;
 return `<button class="card plate" onclick="start(${i})"><span class="eyebrow">${String(i+1).padStart(2,'0')} · ${layouts[layoutIndex[i]][0]}</span><h2>${x[0]}</h2><p>${x[1]}</p><b>${saved[i]?saved[i]+' XP · Replay':'Start case'} →</b></button>`
 }).join('')+'</div>').join('')+citations('library');
 scrollTo(0,0)
}
function atlas(i=0){
 leaveIntro(); activeTab(3);
 app.innerHTML='<div class="intro"><div class="eyebrow">Surface landmarks · '+(i<3?'Upper':'Lower')+' limb</div><h1>NCV atlas</h1></div><div class="atlasTabs">'+layouts.map((p,k)=>`<button class="${k===i?'primary':'outline'}" onclick="atlas(${k})">${p[0]}</button>`).join('')+'</div><section class="card plate">'+plate(i)+'<button class="primary" onclick="start('+layoutIndex.indexOf(i)+')">Practise this study →</button></section>'+citations('guide');
 scrollTo(0,0)
}
function plate(i){
 const p=layouts[i];
 return `<div class="atlasGrid">${diagram(i)}<div><h2>${p[0]}</h2><p><b>G1 · Active</b> — ${p[1]}. ${p[4]?'Locate the motor point by adjusting for a maximal CMAP with a clean initial negative deflection.':'Record a sensory potential directly. No muscle motor point is used.'}</p><p><b>G2 · Reference</b> — ${p[2]}.</p><p><b>G · Ground</b> — Intact skin between stimulation and G1.</p><p><b>S1</b> — ${p[3]}. ${p[4]?'<b>S2</b> — '+p[4]+'.':''} Orient the cathode toward G1 and the anode away.</p><p>Original schematic · Kimura fig. ${p[9]} and supplied notes p. ${p[10]}. Distances follow the simulator protocol.</p></div></div>`
}
function diagram(i){
 const leg=i>=3;
 const points=[
 [[420,113],[475,60],[365,142],[307,146],[80,144]],
 [[506,113],[555,113],[383,143],[307,146]],
 [[430,195],[522,209],[369,186],[307,187],[80,183]],
 [[474,138],[541,112],[430,159],[391,146],[97,111]],
 [[418,194],[478,173],[350,185],[237,191]],
 [[472,170],[546,128],[436,180],[393,188],[79,150]]
 ][i];
 const outline=leg?'M0 99 Q60 108 100 91 Q175 74 265 112 L395 136 Q446 128 496 96 Q555 65 576 95 Q589 118 555 136 L474 197 Q419 241 387 204 Q303 188 199 214 Q122 235 64 201 L0 203':'M0 88 Q108 75 283 119 Q367 134 410 83 L474 40 Q518 26 490 65 L449 102 L556 96 Q595 99 566 123 L480 133 L587 132 Q617 149 585 160 L481 164 L567 168 Q597 183 563 195 L475 192 L536 202 Q554 225 522 225 L408 216 Q373 207 318 204 L0 228';
 const labels=['G1','G2','G','S1','S2'];
 return `<svg viewBox="0 0 620 305" width="100%" role="img" aria-label="${layouts[i][0]} electrode map"><path d="${outline}" fill="#ffdbbd" stroke="#ba795e" stroke-width="2"/><path d="${leg?'M55 123Q89 157 55 188 M402 158q22 13 9 33 M505 119l44-27':'M300 131q-12 30 0 65 M316 132q-12 32 0 63 M395 128q59 12 39 65 M454 147l26 39'}" fill="none" stroke="#d99e82" stroke-width="3"/>
 ${points.length===5?`<ellipse cx="${points[0][0]}" cy="${points[0][1]}" rx="46" ry="19" transform="rotate(${i===2?9:-26} ${points[0].join(' ')})" fill="#df7067"/>`:''}
 <polyline points="${points.slice(3).reverse().concat([points[0]]).map(v=>v.join(',')).join(' ')}" stroke="#d58a0b" stroke-width="7" fill="none"/>
 ${points.map(([x,y],k)=>{
 const color=['#12498e','#b32354','#007566','#6434c3','#6434c3'][k],ty=[255,26,280,40,40][k];
 return `<g fill="${color}"><path d="M${x} ${y}V${ty}" stroke="${color}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="13" stroke="white" stroke-width="3"/><text x="${x}" y="${ty+7}" font-size="22" stroke="white" stroke-width="6" paint-order="stroke" font-weight="bold" text-anchor="middle">${labels[k]}</text></g>`
 }).join('')}<text x="16" y="272" fill="#45396c" font-size="18">${leg?['Dorsolateral foot','Lateral ankle','Medial foot'][i-3]:'Palm up'} · schematic</text></svg>`
}
function prepare(step=0){
 const p=protocol;
 const correct=[
 'Pause for consent, skin and device screening',
 p[1],
 sens?'Trace the skin from S1 cathode to G1':'Trace the skin between S1 and S2 cathodes',
 'Stimulus artifact to first reproducible departure from baseline'
 ];
 const explanations=[
 'Explain the procedure and obtain consent. Do not proceed after refusal or through infected or broken skin. Check implanted stimulators, cardiac devices and external leads with the supervisor before testing. Avoid current paths across the chest. Stop for pain or distress. Check '+(n<8?'hand':'foot')+' temperature and inspect numb skin carefully before warming.',
 'Prepare clean, dry skin and confirm low, balanced impedances. Check G1, G2, ground and cathodes on the map.',
 'Use flexible tape along the nerve in a fixed posture. Mark the cathode centers. '+(sens?'Measure to the active electrode.':'Set S1 to G1 at '+(n<8?'70':'80')+' mm in this model. Use only the interstimulus segment for speed.')+' The measured path is '+p[5]+' mm.',
 'Repeat to verify the onset. Ignore initial stimulus artifact and baseline noise. '+(sens?'Use onset rather than peak latency for this sensory velocity.':'Mark both CMAP onsets using the same gain and time base. Subtract distal from proximal latency to remove common distal delays.')+' Divide the measured mm by the transit time in ms for m/s.'
 ];
 const options=[
 ['Proceed without checking implanted devices','Stimulate through a wound'],
 [p[2],layouts[(layoutIndex[n]+2)%6][1]],
 ['Measure straight through the air','Measure G1 to G2'],
 ['Stimulus to maximum amplitude','Positive peak to negative peak']
 ][step];
 options.splice((n+step)%3,0,correct[step]);
 app.innerHTML=`<div class="intro"><div class="eyebrow">Preparation · ${step+1} / 4</div><h1>${c[0]}</h1><p>${c[1]}</p></div><section class="card plate"><h2>${['What comes before stimulation?','Where should G1 go?','How will you measure the NCV distance?','Which interval measures onset latency?'][step]}</h2><p>${explanations[step]}</p><div class="choices">${options.map((x,j)=>`<button class="answer" onclick="checkSetup(${step},${j})">${x}</button>`).join('')}</div><div id="statusPrep" role="status"></div></section>${step?'<section class="card plate">'+plate(layoutIndex[n])+'</section>':''}${citations('simulation',n)}`;
 scrollTo(0,0)
}
function checkSetup(step,j){
 if(j!==(n+step)%3){
 document.getElementById('statusPrep').innerHTML='<p class="note error">Review the guidance and try again. Preparation is unscored.</p>';return
 }
 if(step<3)return prepare(step+1);
 render();if(n<8)queueSpeech(caseKey());scrollTo(0,0)
}
function legMap(){
 return diagram(layoutIndex[n])+ '<div class="atlasTabs">'+[distalName,proximalName].filter(Boolean).map((x,j)=>`<button class="${site===j?'primary':'outline'}" onclick="selectSite(${j})">S${j+1} · ${x}</button>`).join('')+'</div>'
}
