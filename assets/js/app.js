const D=Store.load(),$=id=>document.getElementById(id),bg=(el,u)=>{if(u)el.style.backgroundImage=`url("${imgUrl(u)}")`},
esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),
nm=n=>{n=String(n).replace(/\D/g,'');return n.startsWith('880')?'0'+n.slice(3):n};
const h=D.hero,a=D.about;
$('hK').textContent=h.kicker;$('hT1').textContent=h.title1;$('hT2').textContent=h.title2;$('hTg').textContent=h.tagline;$('hB1').textContent='▶ '+h.btn1+' →';$('hB2').textContent='▶ '+h.btn2;$('hQ').textContent='“'+h.quote+'”';$('jq').textContent='“'+h.quote+'”';bg($('hImg'),h.image);
$('aT').textContent=a.title;$('aN').textContent=a.name;$('aP').textContent=a.text;bg($('aImg'),a.image);
/* icons */
const P={dumbbell:'<path d="M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12"/>',ball:'<circle cx="12" cy="12" r="9"/><path d="M12 8l3 2-1 4h-4l-1-4z"/>',people:'<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-4 3-6 6-6s6 2 6 6M16 14c3 0 5 2 5 5"/>',plane:'<path d="M3 13l18-9-5 17-4-7-9-1z"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'};
const guess=w=>P[w.icon]?w.icon:/fit|well/i.test(w.title)?'dumbbell':/sport/i.test(w.title)?'ball':/social/i.test(w.title)?'people':/travel|life/i.test(w.title)?'plane':/convers|stor/i.test(w.title)?'mic':'star';
$('what').innerHTML=D.what.map(w=>`<div class="card"><i><svg viewBox="0 0 24 24">${P[guess(w)]}</svg></i>${esc(w.title)}</div>`).join('');
$('stats').innerHTML=D.stats.map(s=>`<div><b data-n="${esc(s.num)}">0</b><b>${esc(s.suffix)}</b><span>${esc(s.label)}</span></div>`).join('');
const S=D.social,ic={youtube:'▶',facebook:'f',instagram:'◎',tiktok:'♪',email:'✉'};
const soc=Object.keys(ic).map(k=>`<a href="${S[k]||'#'}" target="_blank" rel="noopener" aria-label="${k}">${ic[k]}</a>`).join('');
['navsoc','csoc','fsoc'].forEach(i=>$(i).innerHTML=soc);$('mail').href=S.email;$('ft').textContent=D.site.footer;
$('tl').innerHTML=D.journey.map(j=>`<div><b>${esc(j.year)}</b><span>${esc(j.title)}</span></div>`).join('')+'<div><b>…</b><span>And many more…</span></div>';
$('evs').innerHTML=D.events.map(e=>`<div class="ev"><div class="ph" ${e.image?`style="background-image:url('${imgUrl(e.image)}')"`:''}></div><div class="d">${esc(e.day)}<small>${esc(e.month)}</small></div><div class="c"><b>${esc(e.title)}</b><br>📍 ${esc(e.place)}<br><i class="serif" style="color:var(--or2)">${esc(e.tag)}</i></div></div>`).join('')||'<p style="color:var(--mu)">No upcoming events.</p>';
const M=D.meet;$('mT').textContent=M.title;$('mS').textContent=M.sub;$('mX').textContent=M.text;
/* latest story */
const L=D.latest,lid=ytId(L.url);$('lT').textContent=L.title;$('lS').textContent=L.sub;bg($('lImg'),L.image||(lid?`https://img.youtube.com/vi/${lid}/hqdefault.jpg`:''));$('lv').onclick=()=>play({...L,type:'video'});
/* gallery */
const cats=['All',...new Set(D.gallery.map(g=>g.cat))];let cur='All';
function draw(){$('chips').innerHTML=cats.map(c=>`<button class="chip ${c==cur?'on':''}" onclick="cur='${c}';draw()">${c}</button>`).join('');
$('grid').innerHTML=D.gallery.map((g,i)=>({g,i})).filter(x=>cur=='All'||x.g.cat==cur).map(({g,i})=>{const id=ytId(g.url),th=g.image?imgUrl(g.image):(id?`https://img.youtube.com/vi/${id}/hqdefault.jpg`:imgUrl(g.url));
return`<div class="g" onclick="play(D.gallery[${i}])" role="button" tabindex="0"><div class="ph" ${th?`style="background-image:url('${th}')"`:''}></div>${g.type=='video'?'<span class="pl">▶</span>':''}<span class="ti">${esc(g.title)}<small>${esc(g.cat)}</small></span><span class="vw">👁 ${esc(g.views||'')}</span></div>`}).join('')||'<p style="color:var(--mu)">Nothing here yet.</p>'}
/* modal player */
function show(x){$('mb').innerHTML=x;$('md').classList.add('on')}
function play(g){const id=ytId(g.url),fb=/facebook\.com|fb\.watch/.test(g.url||'');
if(g.type=='video'&&id)return show(`<iframe src="https://www.youtube.com/embed/${id}?autoplay=1" allow="autoplay;fullscreen" allowfullscreen></iframe>`);
if(g.type=='video'&&fb)return show(`<iframe src="https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(g.url)}&show_text=false&autoplay=true" style="width:min(100%,45vh);height:80vh;aspect-ratio:auto;margin:auto;display:block" allow="autoplay;encrypted-media;fullscreen" allowfullscreen></iframe><p style="text-align:center;margin-top:12px"><a class="btn f sm" href="${g.url}" target="_blank" rel="noopener">Watch on Facebook</a></p>`);
if(g.type=='video'&&g.url)return show(`<p style="text-align:center"><a class="btn f" href="${g.url}" target="_blank" rel="noopener">Open video</a></p>`);
show(`<img src="${imgUrl(g.image||g.url)}" alt="${esc(g.title)}">`)}
function closeM(){$('md').classList.remove('on');$('mb').innerHTML=''}
/* photo gallery + lightbox */
let pc='All',pn=12,PL=[];const pcats=['All',...new Set(D.photos.map(p=>p.cat))];
function drawP(){$('pchips').innerHTML=pcats.map(c=>`<button class="chip ${c==pc?'on':''}" onclick="pc='${c}';pn=12;drawP()">${c}</button>`).join('');
PL=D.photos.filter(p=>pc=='All'||p.cat==pc);$('mas').innerHTML=PL.slice(0,pn).map((p,i)=>`<div class="mi" onclick="lb(${i})"><img loading="lazy" src="${imgUrl(p.image)}" alt="${esc(p.title||'Photo')}"></div>`).join('')||'<p style="color:var(--mu)">Photos will appear here soon.</p>';
$('more').innerHTML=PL.length>pn?'<button class="btn w sm" onclick="pn+=12;drawP()">Load more</button>':''}
let li=0;function lb(i){li=(i+PL.length)%PL.length;show(`<img src="${imgUrl(PL[li].image)}" alt=""><button class="nv l" onclick="event.stopPropagation();lb(li-1)">‹</button><button class="nv r" onclick="event.stopPropagation();lb(li+1)">›</button>`)}
/* forms */
const FORMS={appointment:{title:'Book an Appointment',sub:'Request a personal meeting with Rigan. Every request is reviewed first, so this does not confirm a meeting.',f:[['name','Full name','text',1],['mobile','Mobile number','tel',1],['area','Area / Location','text',1],['age','Age','number'],['purpose','Meeting purpose','text',1],['message','Detailed message','ta',1],['date','Preferred date','date'],['time','Preferred time','time']]},
initiative:{title:'Youth Sports Initiative',sub:'Together, we can build a stronger sporting community. Share your idea and our team will review it.',f:[['name','Initiative name','text',1],['applicant','Applicant name','text',1],['mobile','Mobile number','tel',1],['area','Area / Village','text',1],['ward','Union / Ward','text'],['upazila','Upazila','text'],['type','Type of initiative','sel',0,['Cricket Tournament','Football Tournament','Badminton','Sports Equipment Support','Playground Development','Sports Club Formation','Youth Sports Training','Other Community Activities']],['participants','Number of young participants','number'],['support','Required support','text'],['budget','Estimated budget (optional)','text'],['proposal','Detailed proposal','ta',1]]}};
function openForm(k){const F=FORMS[k];$('fb').innerHTML=`<h2 class="serif">${F.title}</h2><p class="mu">${F.sub}</p><form id="ff" novalidate>${F.f.map(([n,l,t,r,o])=>`<label>${l}${r?' *':''}</label>`+(t=='ta'?`<textarea name="${n}" rows="4"></textarea>`:t=='sel'?`<select name="${n}">${o.map(x=>`<option>${x}</option>`).join('')}</select>`:`<input name="${n}" type="${t}">`)).join('')}<input name="hp" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px"><button class="btn f" style="margin-top:18px;width:100%">Send request</button><p id="fe" class="err"></p></form>`;$('fm').classList.add('on');
$('ff').onsubmit=async e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));if(f.hp)return;delete f.hp;const bad=F.f.find(x=>x[3]&&!String(f[x[0]]||'').trim());if(bad)return $('fe').textContent=bad[1]+' is required.';const m=nm(f.mobile);if(!/^[0-9]{10,15}$/.test(m))return $('fe').textContent='Enter a valid mobile number.';f.mobile=m;const b=e.target.querySelector('button');b.disabled=true;b.textContent='Sending…';const r=await Store.submit(k,f,m);b.disabled=false;b.textContent='Send request';if(r.error)return $('fe').textContent=r.error;
$('fb').innerHTML=`<h2 class="serif">Request received</h2><p class="mu">Your request is waiting for review. It is not confirmed yet.</p><div class="ref">${r.ref}</div><p class="mu">Save this ID. You need it with your mobile number to track the request.</p><button class="btn f" style="margin-top:14px" onclick="openTrack('${r.ref}')">Track this request</button>`}}
function openTrack(ref=''){$('fb').innerHTML=`<h2 class="serif">Track your request</h2><label>Reference ID</label><input id="tr" value="${esc(ref)}" placeholder="RIGAN-MTG-2026-00100"><label>Mobile number</label><input id="tm" type="tel"><button class="btn f" style="margin-top:16px;width:100%" onclick="doTrack()">Check status</button><div id="tout"></div>`;$('fm').classList.add('on')}
async function doTrack(){const r=await Store.track($('tr').value.trim().toUpperCase(),nm($('tm').value));const d=r.data;$('tout').innerHTML=r.error?`<p class="err">${esc(r.error)}</p>`:!d?'<p class="err">No request found. Check the ID and the mobile number.</p>':`<div class="box"><span class="st">${esc(d.status)}</span><p>${d.kind=='appointment'?'Appointment request':'Youth sports initiative'}</p>${d.scheduled?`<p>Scheduled: ${esc(d.scheduled)}</p>`:''}${d.message?`<p>Message from the team: ${esc(d.message)}</p>`:''}<p class="mu">Last update: ${new Date(d.updated).toLocaleString()}</p></div>`}
function closeF(){$('fm').classList.remove('on')}
Store.pubInit().then(l=>{$('pi').innerHTML=l.length?l.map(i=>`<div class="card"><small>${esc(i.type)}</small><br><b>${esc(i.name)}</b><br><span class="mu">${esc(i.area)} · ${esc(i.status)}</span></div>`).join(''):''});
/* under-development popup */
function soon(){const s=$('soon');s.classList.add('on');clearTimeout(soon.t);soon.t=setTimeout(()=>s.classList.remove('on'),2600)}
document.addEventListener('click',e=>{if(D.site.soon==='off')return;const t=e.target.closest('.what>div,.ev,.btn.sm:not(#mail):not([onclick]),[data-soon]');if(t){e.preventDefault();soon()}});
$('sub').addEventListener('submit',e=>{e.preventDefault();if(D.site.soon==='off')return e.target.reset();soon()});
document.addEventListener('keydown',e=>{if(e.key=='Escape'){closeM();closeF()}if($('md').classList.contains('on')&&PL.length){if(e.key=='ArrowRight')lb(li+1);if(e.key=='ArrowLeft')lb(li-1)}});
draw();drawP();
/* motion */
document.querySelectorAll('.what>div,.stats>div,.meet>div,.sec,.three,.row2').forEach((e,i)=>{e.classList.add('rv');e.style.transitionDelay=(i%5)*60+'ms'});
const cnt=el=>{const n=parseFloat(el.dataset.n)||0,t0=performance.now();(function f(t){const p=Math.min(1,(t-t0)/1300);el.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');e.target.querySelectorAll('[data-n]').forEach(cnt);io.unobserve(e.target)}}),{threshold:.08});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));
addEventListener('scroll',()=>{const y=scrollY,m=document.documentElement.scrollHeight-innerHeight;$('prog').style.width=(m>0?y/m*100:0)+'%';$('nav').classList.toggle('sc',y>40);$('top').classList.toggle('on',y>600)},{passive:true});
