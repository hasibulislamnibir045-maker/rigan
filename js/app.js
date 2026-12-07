const D=Store.load(),$=id=>document.getElementById(id),bg=(el,u)=>{if(u)el.style.backgroundImage=`url("${imgUrl(u)}")`};
const h=D.hero,a=D.about;
$('hK').textContent=h.kicker;$('hT1').textContent=h.title1;$('hT2').textContent=h.title2;$('hTg').textContent=h.tagline;$('hB1').textContent='▶ '+h.btn1+' →';$('hB2').textContent='▶ '+h.btn2;$('hQ').textContent='“'+h.quote+'”';bg($('hImg'),h.image);
$('aT').textContent=a.title;$('aN').textContent=a.name;$('aP').textContent=a.text;bg($('aImg'),a.image);
$('what').innerHTML=D.what.map(w=>`<div class="card"><i>${w.icon}</i>${w.title}</div>`).join('');
const S=D.social,ic={youtube:'▶',facebook:'f',instagram:'◎',tiktok:'♪',email:'✉'};
const soc=Object.keys(ic).map(k=>`<a href="${S[k]||'#'}" target="_blank" rel="noopener" aria-label="${k}">${ic[k]}</a>`).join('');
['navsoc','csoc','fsoc'].forEach(i=>$(i).innerHTML=soc);$('mail').href=S.email;$('ft').textContent=D.site.footer;
$('tl').innerHTML=D.journey.map(j=>`<div><b>${j.year}</b><span>${j.title}</span></div>`).join('')+'<div><b>…</b><span>And many more…</span></div>';
$('evs').innerHTML=D.events.map(e=>`<div class="ev"><div class="ph" ${e.image?`style="background-image:url('${imgUrl(e.image)}')"`:''}></div><div class="d">${e.day}<small>${e.month}</small></div><div class="c"><b>${e.title}</b><br>📍 ${e.place}<br><i class="serif" style="color:var(--or2)">${e.tag}</i></div></div>`).join('')||'<p style="color:var(--mu)">No upcoming events.</p>';
const cats=['All',...new Set(D.gallery.map(g=>g.cat))];let cur='All';
function draw(){$('chips').innerHTML=cats.map(c=>`<button class="chip ${c==cur?'on':''}" onclick="cur='${c}';draw()">${c}</button>`).join('');
$('grid').innerHTML=D.gallery.map((g,i)=>({g,i})).filter(x=>cur=='All'||x.g.cat==cur).map(({g,i})=>{const id=ytId(g.url),th=g.image?imgUrl(g.image):(id?`https://img.youtube.com/vi/${id}/hqdefault.jpg`:imgUrl(g.url));
return`<div class="g" onclick="openM(${i})" role="button" tabindex="0"><div class="ph" ${th?`style="background-image:url('${th}')"`:''}></div>${g.type=='video'?'<span class="pl">▶</span>':''}<span class="vw">👁 ${g.views||''}</span></div>`}).join('')||'<p style="color:var(--mu)">Nothing here yet.</p>'}
function openM(i){const g=D.gallery[i],id=ytId(g.url);$('mb').innerHTML=g.type=='video'&&id?`<iframe src="https://www.youtube.com/embed/${id}?autoplay=1" allow="autoplay;fullscreen" allowfullscreen></iframe>`:`<img src="${imgUrl(g.image||g.url)}" alt="${g.title}">`;$('md').classList.add('on')}
function closeM(){$('md').classList.remove('on');$('mb').innerHTML=''}
document.addEventListener('keydown',e=>e.key=='Escape'&&closeM());draw();
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.05});
document.querySelectorAll('.sec,.three,.row2').forEach(e=>{e.classList.add('rv');io.observe(e)});
