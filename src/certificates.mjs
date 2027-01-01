import {page,header,footer,escape as e,external} from './components.mjs';

const university='University of Moratuwa';
const cisco='Cisco Networking Academy';
const ieee='IEEE Computer Society of KDU';
const verify='https://open.uom.lk/verify';
const redCypher='67c0c556-018f-408c-9a42-2d10045f6765';

// Only include links supplied with the credentials or existing public portfolio.
export const certificates=[
  ['iot','Internet of Things (IoT) and Smart Device Development','Jefedemia','2026-12','Course','IoT · Smart devices','9D9Y-P6TC-LDJ9'],
  ['robotics','Robotics Programming and Intelligent Systems','Jefedemia','2026-12','Course','Robotics · Robot programming','X5JU-H42N-8WGD'],
  ['quantedge','QuantEdge 1.0','University of Colombo','2026-11','Finalist','Top 5 · Quantitative finance · Portfolio optimization',null,'../assets/certificates/quantedge-1-0-finalist.png'],
  ['cybots','Sumo-Push Battle · CYBOTS’26','NIBM Kandy','2026-10','Participation','Competitive robotics'],
  ['redcypher','RedCypher 3.0','IEEE Computer Society, University of Ruhuna','2026-09','Finalist','Top 10 · Team QuantumX · Cybersecurity · CTF',redCypher,'https://credsverse.com/credentials/'+redCypher],
  ['chyper','CHYPER 4.0','WIE Affinity Group, IEEE Student Branch of KDU','2026-09','Finalist','Capture the Flag · CTF',null,'https://www.linkedin.com/in/pamindu-karunadasa/overlay/Certifications/894481700/treasury/'],
  ['ai-challenge','AI Challenge Sri Lanka 2026','AI-Driven Sri Lanka','2026-08','Finalist','Grand finale · Team The Kernel Krew · Applied AI'],
  ['data-odyssey','Data Odyssey 2026','General Sir John Kotelawala Defence University','2026-08','Finalist','Team Quantum-X · SignSpeak · Computer vision'],
  ['bio-fusion','BIO FUSION Hackathon','IEEE EMBS Student Branch Chapter, University of Sri Jayewardenepura','2026-01','Participation','Teamwork · Problem solving'],
  ['xtreme','IEEEXtreme 19.0 Programming Competition','IEEE','2025-10','Participation','Team TheKernelCrew · Competitive programming'],
  ['tensorforge','TensorForge AI Buildathon',ieee,'2025-10','2nd runner-up','Deep learning · Model training and evaluation'],
  ['pixelwave','PixelWave Inter-University Digital Art Competition',ieee,'2025-09','Finalist','Top 20 · Digital art · Adobe Photoshop'],
  ['arduino','Arduino Automation & Robotics','Alison','2025-03','Course','Arduino IDE · Automation'],
  ['hardware','Computer Hardware Basics',cisco,'2025-01','Course','Computer hardware'],
  ['digital','Introduction to IoT and Digital Transformation',cisco,'2025-01','Course','Internet of Things'],
  ['packet','Introduction to Packet Tracer',cisco,'2024-08','Course','Network design · Cisco Packet Tracer'],
  ['python','Python for Beginners',university,'2023-04','Course','Python programming','zvrZlbu7Nb',verify],
  ['web','Web Design for Beginners',university,null,'Course','Web application design','0NJhYjmvEi',verify]
].map(([id,name,issuer,datetime,result,skills,code,url])=>({
  id,name,issuer,datetime,result,skills,code,url,
  date:datetime?new Date(datetime+'-01T00:00Z').toLocaleDateString('en-GB',{month:'short',year:'numeric',timeZone:'UTC'}):'',
  category:result==='Course'?'course':result==='Participation'?'participation':'award'
}));

export function certificatePage(){
  const body=`${header('../',false)}<main id="main" class="wrap certificate-page">
    <a class="text-link" href="../#certifications">← Back to achievements</a>
    <h1>Certificates<span class="accent">.</span></h1>
    <p>Competition results, participation and coursework across engineering, design and computing.</p>
    <div class="cert-controls" hidden>
      <label class="sr-only" for="find-cert">Search certificates by name, skill, issuer or year</label>
      <input type="search" id="find-cert" placeholder="Search by name, skill, issuer or year">
      <div class="filters" role="group" aria-label="Certificate type">
        ${[['all','All'],['award','Awards & finals'],['course','Courses'],['participation','Participation']].map(([type,label])=>`<button type="button" data-type="${type}" aria-pressed="${type==='all'}">${label}</button>`).join('')}
      </div>
      <p role="status"></p>
    </div>
    <div class="cert-grid">${certificates.map(c=>`<article id="${c.id}" data-category="${c.category}">
      <div><span class="eyebrow">${e(c.result)}</span>${c.date?`<time datetime="${c.datetime}">${c.date}</time>`:''}</div>
      <h2>${e(c.name)}</h2><p>${e(c.issuer)}</p>
      <p class="cert-skills">${e(c.skills)}</p>
      ${c.code?`<p class="cert-code">Credential ID <code>${c.code}</code></p>`:''}
      ${c.url?external(c.url,c.issuer===university?'Verify with ID':c.id==='redcypher'?'Verify credential':'View certificate'):''}
    </article>`).join('')}</div>
  </main>${footer('../')}<script src="../assets/certificates.js" defer></script>`;
  return page({title:'Certificates — Pamindu Karunadasa',description:'Browse course certificates, competition results and participation records for Pamindu Karunadasa.',body:body.replace(/^[ \t]+/gm,''),base:'../',path:'certificates/'});
}
