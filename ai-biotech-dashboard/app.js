/* ---------- Content (edit freely) ---------- */
const STAGES=[
 ["Data collection","Collect protein sequences, molecular structures, genomic information and drug-related datasets from reliable biological databases.",70],
 ["AI and ML","Machine learning and deep learning analyse biological data, find patterns and predict molecular interactions.",90],
 ["Drug discovery","AI identifies disease targets and screens potential drug molecules on binding, effectiveness, stability and toxicity.",85],
 ["Protein engineering","AI predicts protein structures and designs sequence changes that improve stability, activity and biological function.",80],
 ["Screening and optimisation","Huge numbers of molecules are tested on a computer and ranked, so promising drug and protein candidates are optimised efficiently.",88],
 ["Validation and feedback","Top candidates are tested in the lab. The results feed back to retrain and improve the models.",75]
];
const $=s=>document.querySelector(s), reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- Hero: DNA helix ---------- */
const cv=$('#helix'),cx=cv.getContext('2d'),BASE=['A','T','G','C'],COL=['#62e6ff','#ff5fa2','#ffc857','#8cf5a7'];
function size(){const r=devicePixelRatio||1;cv.width=cv.clientWidth*r;cv.height=cv.clientHeight*r;cx.setTransform(r,0,0,r,0,0)}
addEventListener('resize',size);size();
function helix(t){
 const w=cv.clientWidth,h=cv.clientHeight,R=w*.22,n=26;cx.clearRect(0,0,w,h);cx.font='600 12px Figtree,sans-serif';cx.textAlign='center';
 for(let i=0;i<n;i++){
  const y=20+i*(h-40)/(n-1),a=t+i*.45,x1=w/2+Math.sin(a)*R,x2=w/2-Math.sin(a)*R,d1=Math.cos(a),k=i%4;
  cx.strokeStyle=COL[k];cx.globalAlpha=.55;cx.lineWidth=2;cx.beginPath();cx.moveTo(x1,y);cx.lineTo(x2,y);cx.stroke();
  [[x1,d1,BASE[k]],[x2,-d1,BASE[k^1]]].forEach(([x,d,b])=>{
   cx.globalAlpha=.55+.45*(d+1)/2;cx.fillStyle=COL[k];cx.beginPath();cx.arc(x,y,7+d*3,0,7);cx.fill();
   cx.fillStyle='#06122b';cx.fillText(b,x,y+4)})}
 cx.globalAlpha=1}
let t=0;(function loop(){helix(t);if(!reduce){t+=.018;requestAnimationFrame(loop)}})();

/* ---------- Pipeline stepper ---------- */
const steps=$('#steps'),detail=$('#detail');
function pick(i){[...steps.children].forEach((b,j)=>b.setAttribute('aria-selected',i===j));
 detail.innerHTML=`<h3>${STAGES[i][0]}</h3><p>${STAGES[i][1]}</p>`}
STAGES.forEach((s,i)=>{const b=document.createElement('button');b.role='tab';b.textContent=s[0];b.onclick=()=>pick(i);steps.appendChild(b)});
pick(0);

/* ---------- Virtual screening simulator (demo data) ---------- */
const grid=$('#grid'),rank=$('#rank'),status=$('#status'),runBtn=$('#run');let mols=[];
function seeded(s){return()=>(s=Math.imul(s^s>>>15,2246822507)+1013904223|0,((s>>>0)%10000)/10000)}
function build(){grid.innerHTML='';const r=seeded(2026);
 mols=Array.from({length:48},(_,i)=>{const b=r(),s=r(),x=r(),score=b*.5+s*.3+(1-x)*.2;
  const el=document.createElement('div');el.className='cell';el.title=`M-${i+1}`;grid.appendChild(el);
  return{id:'M-'+(i+1),b,s,x,score,el}});
 rank.innerHTML='<li class="empty">Run the screen to rank candidates.</li>';status.textContent='Ready'}
function run(){runBtn.disabled=true;status.textContent='Scoring 48 candidates...';
 mols.forEach((m,i)=>setTimeout(()=>{m.el.style.setProperty('--h',200+m.score*160);m.el.classList.add('on')},reduce?0:i*45));
 setTimeout(()=>{const top=[...mols].sort((a,b)=>b.score-a.score).slice(0,5);
  mols.forEach(m=>m.el.classList.add(top.includes(m)?'top':'dim'));
  rank.innerHTML=top.map(m=>`<li><b>${m.id}</b> score ${(m.score*100).toFixed(0)} <small>(bind ${(m.b*100|0)}, stable ${(m.s*100|0)}, toxic ${(m.x*100|0)})</small></li>`).join('');
  status.textContent='Done. Top 5 go to lab validation.';runBtn.disabled=false},reduce?0:48*45+400)}
runBtn.onclick=run;$('#reset').onclick=build;build();

/* ---------- Results bars ---------- */
const bars=$('#bars');
STAGES.forEach(s=>bars.insertAdjacentHTML('beforeend',`<div class="bar"><span>${s[0]}</span><div class="track"><div class="fill" data-v="${s[2]}"></div></div><b>${s[2]}</b></div>`));
new IntersectionObserver((e,o)=>e.forEach(x=>{if(x.isIntersecting){bars.querySelectorAll('.fill').forEach(f=>f.style.width=f.dataset.v+'%');o.disconnect()}}),{threshold:.3}).observe(bars);

/* ---------- AI tablet designer (educational simulation) ---------- */
const DIS=[
 {n:"Type 2 diabetes",tp:"PTP1B, a brake on insulin signalling",herb:"Pavakkai (bitter melon) and venthayam (fenugreek)",c:["#7be495","#62e6ff"],s:[86,82,77],code:"DM"},
 {n:"Dengue fever",tp:"NS3 protease, an enzyme the virus needs to multiply",herb:"Nilavembu (Andrographis), a Siddha favourite",c:["#b8e986","#ff9f68"],s:[84,85,72],code:"DF"},
 {n:"Arthritis",tp:"COX-2, an enzyme behind joint inflammation",herb:"Inji (ginger) and salai guggul (Boswellia)",c:["#ffc857","#f4f1ff"],s:[88,79,74],code:"AR"},
 {n:"Alzheimer's disease",tp:"Acetylcholinesterase, which breaks down a memory chemical",herb:"Vallarai (Brahmi) and ashwagandha",c:["#a98bff","#62e6ff"],s:[83,86,70],code:"AD"},
 {n:"Cancer (inflammation-linked)",tp:"NF-kB, a switch that drives cell survival signals",herb:"Manjal (turmeric), source of curcumin",c:["#ffb020","#ff5fa2"],s:[85,78,68],code:"CA"},
 {n:"Tuberculosis",tp:"InhA, an enzyme the bacterium uses to build its wall",herb:"Vembu (neem) and thulasi (holy basil)",c:["#4fd1a5","#ffffff"],s:[82,80,75],code:"TB"}
];
const CODON="FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG",NT="TCAG";
const translate=d=>[...Array(d.length/3)].map((_,i)=>{const c=d.slice(i*3,i*3+3);return CODON[16*NT.indexOf(c[0])+4*NT.indexOf(c[1])+NT.indexOf(c[2])]}).join('');
const dis=$('#dis'),facts=$('#facts'),dna=$('#dna'),pill=$('#pill'),pname=$('#pname');let timer;
function pickDisease(i){
 clearInterval(timer);[...dis.children].forEach((b,j)=>b.setAttribute('aria-selected',i===j));
 const d=DIS[i],r=seeded(i*97+13),gene='ATG'+Array.from({length:33},()=>NT[r()*4|0]).join('');
 const stop=g=>g.replace(/(TAA|TAG|TGA)/g,'TGG'),dseq=stop(gene.slice(3)),seq='ATG'+dseq,prot=translate(seq);
 pill.classList.remove('made');pill.children[0].style.background=pill.children[1].style.background='';pname.textContent='Designing...';
 facts.innerHTML=`<dl><dt>Disease</dt><dd>${d.n}</dd><dt>Target protein</dt><dd>${d.tp}</dd><dt>Heritage source</dt><dd>${d.herb}</dd></dl><div id="m"></div><p id="gen" style="color:var(--mute);margin:.8rem 0 0">AI generation 1 of 3</p>`;
 const labels=["Binding","Safety","Absorption"],m=$('#m');
 m.innerHTML=labels.map(l=>`<div class="meter"><span>${l}</span><div class="track"><div class="fill"></div></div><b>0</b></div>`).join('');
 const set=k=>{[...m.children].forEach((row,j)=>{const v=Math.round(d.s[j]*k);row.querySelector('.fill').style.width=v+'%';row.querySelector('b').textContent=v})};
 [.7,.87,1].forEach((k,g)=>setTimeout(()=>{set(k);$('#gen').textContent=g<2?`AI generation ${g+2} of 3: improving the molecule`:'Final design ready. Next step: lab validation.'},reduce?0:300+g*900));
 setTimeout(()=>{pill.children[0].style.background=d.c[0];pill.children[1].style.background=d.c[1];pill.classList.add('made');
  pname.textContent=`BH-${d.code}-01 film-coated tablet`},reduce?0:2200);
 let n=0;const total=seq.length;
 const draw=()=>{const k=Math.min(n,total),aa=prot.slice(0,Math.floor(k/3));
  dna.innerHTML=`<span class="lbl">Target gene read by the AI, then translated to protein</span><b>${seq.slice(0,k).replace(/(.{3})/g,'$1 ')}</b><br><i>${aa.split('').join(' ')}</i>`};
 if(reduce){n=total;draw()}else timer=setInterval(()=>{n+=2;draw();if(n>=total)clearInterval(timer)},60);
}
DIS.forEach((d,i)=>{const b=document.createElement('button');b.role='tab';b.textContent=d.n;b.onclick=()=>pickDisease(i);dis.appendChild(b)});
pickDisease(0);
