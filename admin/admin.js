let D=Store.load();const $=id=>document.getElementById(id);
const S={
hero:{l:'Hero',f:[['kicker','Top line'],['title1','Title (white)'],['title2','Title (orange)'],['tagline','Tagline','ta'],['btn1','Button 1'],['btn2','Button 2'],['quote','Quote','ta'],['image','Hero portrait','img']]},
about:{l:'About',f:[['title','Heading'],['name','Name (script)'],['text','Biography','ta'],['image','Portrait','img']]},
what:{l:'What I Do',list:1,f:[['icon','Icon name: dumbbell, ball, people, plane, mic, star'],['title','Title']],n:{icon:'⭐',title:'New'}},
gallery:{l:"Rigan's World",list:1,f:[['title','Title'],['cat','Category'],['type','Type','sel',['photo','video']],['url','YouTube link, Facebook link like facebook.com/reel/123456 (share links do not play), or Drive link for photos'],['image','Thumbnail / photo','img'],['views','Views label']],n:{title:'New item',cat:'Moments',type:'photo',url:'',image:'',views:''}},
journey:{l:'Journey',list:1,f:[['year','Year'],['title','Title'],['text','Description','ta'],['image','Image','img']],n:{year:'2025',title:'New milestone',text:'',image:''}},
events:{l:'Events',list:1,f:[['day','Day'],['month','Month'],['title','Title'],['place','Location'],['tag','Tagline'],['image','Poster','img']],n:{day:'1',month:'JAN',title:'New event',place:'',tag:'',image:''}},
stats:{l:'Stats',list:1,f:[['num','Number'],['suffix','Suffix (+, K+)'],['label','Label']],n:{num:'10',suffix:'+',label:'New stat'}},
latest:{l:'Latest Story',f:[['title','Title'],['sub','Short text','ta'],['url','YouTube link, or Facebook link like facebook.com/reel/123456 (share links do not play)'],['image','Thumbnail','img']]},
photos:{l:'Photo Gallery',list:1,f:[['title','Title'],['cat','Category'],['image','Photo','img']],n:{title:'',cat:'Moments',image:''}},
meet:{l:'Meet Rigan',f:[['title','Heading'],['sub','Sub heading'],['text','Description','ta']]},
requests:{l:'Requests',f:[]},
voices:{l:'Kind Words',list:1,f:[['text','Quote','ta'],['name','Name'],['role','Role']],n:{text:'',name:'',role:''}},
social:{l:'Social & Contact',f:[['youtube','YouTube URL'],['facebook','Facebook URL'],['instagram','Instagram URL'],['tiktok','TikTok URL'],['email','Email (mailto:you@mail.com)']]},
site:{l:'Settings',f:[['logo','Logo image (replaces the R)','img'],['soon','Under-development popup','sel',['on','off']],['footer','Footer text']]}};
let tab='hero';
const esc=s=>String(s??'').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const isData=v=>String(v||'').startsWith('data:');
function field(path,[k,lb,ty,op],v){const id=`${path}.${k}`;
 if(ty=='ta')return`<label>${lb}</label><textarea data-p="${id}">${esc(v)}</textarea>`;
 if(ty=='sel')return`<label>${lb}</label><select data-p="${id}">${op.map(o=>`<option ${o==v?'selected':''}>${o}</option>`).join('')}</select>`;
 if(ty=='img')return`<label>${lb}</label><input data-p="${id}" data-img="1" value="${isData(v)?'':esc(v)}" placeholder="Paste image / Google Drive link, or upload below"><input type="file" accept="image/*" onchange="up(this,'${id}')"><div class="th" style="background-image:url('${isData(v)?v:imgUrl(v)}')"></div>`;
 return`<label>${lb}</label><input data-p="${id}" value="${esc(v)}">`}
function render(){$('nav').innerHTML=Object.keys(S).map(k=>`<button class="${k==tab?'on':''}" onclick="tab='${k}';render()">${S[k].l}</button>`).join('')+`<button onclick="exp()">⬇ Backup JSON</button><button onclick="imp.click()">⬆ Restore JSON</button><button onclick="if(confirm('Reset everything to defaults?')){Store.reset();D=Store.load();render()}">Reset</button><input id="imp" type="file" hidden accept=".json" onchange="restore(this)">`;
 if(tab=='requests')return reqRender();const s=S[tab];let h=`<h1 style="margin-bottom:14px">${s.l}</h1>`;
 if(s.list){h+=D[tab].map((it,i)=>`<div class="box2"><b>#${i+1}</b>${s.f.map(f=>field(`${tab}.${i}`,f,it[f[0]])).join('')}<div class="bar"><button onclick="mv(${i},-1)">↑</button><button onclick="mv(${i},1)">↓</button><button class="d" onclick="del(${i})">Delete</button></div></div>`).join('')+`<div class="bar"><button class="btn f" onclick="add()">+ Add</button>${tab=='photos'?'<input type="file" accept="image/*" multiple onchange="multi(this)" style="max-width:260px">':''}</div>`}
 else h+=`<div class="box2">${s.f.map(f=>field(tab,f,D[tab][f[0]])).join('')}</div>`;
 h+=`<div class="bar"><button class="btn f" onclick="save()">Save changes</button></div>`;$('m').innerHTML=h}
function ref(p){const a=p.split('.');let o=D;for(let i=0;i<a.length-1;i++)o=o[a[i]];return[o,a[a.length-1]]}
function collect(){document.querySelectorAll('[data-p]').forEach(e=>{const[o,k]=ref(e.dataset.p);if(e.dataset.img&&e.value===''&&isData(o[k]))return;o[k]=e.value})}
function toast(){const t=$('toast');t.style.display='block';setTimeout(()=>t.style.display='none',1800)}
async function save(){collect();if(await Store.save(D))toast()}
async function up(el,path){collect();const f=el.files[0];if(!f)return;const[o,k]=ref(path);o[k]=await Store.upload(f);render()}
const add=()=>{collect();D[tab].push({...S[tab].n});render()},del=i=>{if(confirm('Delete this item?')){collect();D[tab].splice(i,1);render()}},mv=(i,d)=>{collect();const a=D[tab],j=i+d;if(j<0||j>=a.length)return;[a[i],a[j]]=[a[j],a[i]];render()};
const exp=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(D)],{type:'application/json'}));a.download='rigan-backup.json';a.click()};
const restore=el=>{const r=new FileReader;r.onload=()=>{try{D=JSON.parse(r.result);Store.save(D);render()}catch(e){alert('Invalid backup file')}};r.readAsText(el.files[0])};
async function go(){const c=Store.sb();if(!c)return alert('Set SB_URL and SB_KEY in js/config.js');const{error}=await c.auth.signInWithPassword({email:$('em').value,password:$('pw').value});if(error)return alert('Login failed: '+error.message);start()}
async function out(){await Store.sb().auth.signOut();location.reload()}
async function start(){const c=Store.sb(),{data}=await c.from('admin_users').select('user_id').maybeSingle();if(!data){await c.auth.signOut();return alert('This account is not an admin. Add it to admin_users (see database/schema.sql).')}$('login').hidden=true;$('app').hidden=false;await Store.init();D=Store.load();render()}
if(Store.sb())Store.sb().auth.getSession().then(({data})=>data.session&&start());

const esc2=x=>String(x??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
async function multi(el){collect();for(const f of el.files)D.photos.push({title:'',cat:'Moments',image:await Store.upload(f)});render()}
const ST={appointment:['Pending','Under Review','Approved','Alternative Date Proposed','Rejected','Completed','Cancelled'],initiative:['Pending Review','Under Review','Approved','Meeting Scheduled','In Progress','Completed','Rejected','More Info Needed']};
let RQ=[],rk='all';
async function reqRender(){$('m').innerHTML='<h1>Requests</h1><p>Loading…</p>';const{data,error}=await Store.sb().from('requests').select('*').order('created_at',{ascending:false}).limit(200);if(error){$('m').innerHTML='<h1>Requests</h1><p>'+esc2(error.message)+'. Run database/phase2.sql in Supabase first.</p>';return}RQ=data;drawReq()}
function drawReq(){const l=RQ.filter(r=>rk=='all'||r.kind==rk);$('m').innerHTML='<h1>Requests</h1><div class="bar">'+['all','appointment','initiative'].map(k=>`<button style="${k==rk?'background:var(--or)':''}" onclick="rk='${k}';drawReq()">${k}</button>`).join('')+'<button onclick="reqRender()">Refresh</button></div><br>'+(l.map(r=>`<div class="box2"><b>${esc2(r.ref)}</b> · ${r.kind} · ${new Date(r.created_at).toLocaleDateString()}<br>`+Object.entries(r.data).map(([k,v])=>`<small style="color:var(--mu)">${esc2(k)}:</small> ${esc2(v)}`).join('<br>')+`<br><small style="color:var(--mu)">mobile:</small> ${esc2(r.mobile)}<label>Status</label><select id="s${r.id}">${ST[r.kind].map(x=>`<option ${x==r.status?'selected':''}>${x}</option>`).join('')}</select><label>Scheduled date / time (shown to applicant)</label><input id="d${r.id}" value="${esc2(r.scheduled)}"><label>Message to applicant (public)</label><textarea id="g${r.id}">${esc2(r.message)}</textarea><label>Private note (admin only)</label><textarea id="n${r.id}">${esc2(r.note)}</textarea>`+(r.kind=='initiative'?`<label><input type="checkbox" id="p${r.id}" ${r.published?'checked':''} style="width:auto"> Publish on website (name, type, area and status only)</label>`:'')+`<div class="bar"><button class="btn f" onclick="reqSave(${r.id})">Save</button></div></div>`).join('')||'<p>No requests yet.</p>')}
async function reqSave(id){const v=x=>document.getElementById(x+id),c=Store.sb(),u={status:v('s').value,scheduled:v('d').value,message:v('g').value,note:v('n').value,updated_at:new Date().toISOString()};if(v('p'))u.published=v('p').checked;const{error}=await c.from('requests').update(u).eq('id',id);if(error)return alert(error.message);await c.from('request_history').insert({request_id:id,status:u.status,message:u.message});const r=RQ.find(x=>x.id==id);Object.assign(r,u);toast()}
