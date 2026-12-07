let D=Store.load();const $=id=>document.getElementById(id);
const S={
hero:{l:'Hero',f:[['kicker','Top line'],['title1','Title (white)'],['title2','Title (orange)'],['tagline','Tagline','ta'],['btn1','Button 1'],['btn2','Button 2'],['quote','Quote','ta'],['image','Hero portrait','img']]},
about:{l:'About',f:[['title','Heading'],['name','Name (script)'],['text','Biography','ta'],['image','Portrait','img']]},
what:{l:'What I Do',list:1,f:[['icon','Icon (emoji)'],['title','Title']],n:{icon:'⭐',title:'New'}},
gallery:{l:"Rigan's World",list:1,f:[['title','Title'],['cat','Category'],['type','Type','sel',['photo','video']],['url','YouTube / Facebook reel link (video) or Drive link (photo)'],['image','Thumbnail / photo','img'],['views','Views label']],n:{title:'New item',cat:'Moments',type:'photo',url:'',image:'',views:''}},
journey:{l:'Journey',list:1,f:[['year','Year'],['title','Title'],['text','Description','ta'],['image','Image','img']],n:{year:'2025',title:'New milestone',text:'',image:''}},
events:{l:'Events',list:1,f:[['day','Day'],['month','Month'],['title','Title'],['place','Location'],['tag','Tagline'],['image','Poster','img']],n:{day:'1',month:'JAN',title:'New event',place:'',tag:'',image:''}},
social:{l:'Social & Contact',f:[['youtube','YouTube URL'],['facebook','Facebook URL'],['instagram','Instagram URL'],['tiktok','TikTok URL'],['email','Email (mailto:you@mail.com)']]},
site:{l:'Settings',f:[['footer','Footer text']]}};
let tab='hero';
const esc=s=>String(s??'').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const isData=v=>String(v||'').startsWith('data:');
function field(path,[k,lb,ty,op],v){const id=`${path}.${k}`;
 if(ty=='ta')return`<label>${lb}</label><textarea data-p="${id}">${esc(v)}</textarea>`;
 if(ty=='sel')return`<label>${lb}</label><select data-p="${id}">${op.map(o=>`<option ${o==v?'selected':''}>${o}</option>`).join('')}</select>`;
 if(ty=='img')return`<label>${lb}</label><input data-p="${id}" data-img="1" value="${isData(v)?'':esc(v)}" placeholder="Paste image / Google Drive link, or upload below"><input type="file" accept="image/*" onchange="up(this,'${id}')"><div class="th" style="background-image:url('${isData(v)?v:imgUrl(v)}')"></div>`;
 return`<label>${lb}</label><input data-p="${id}" value="${esc(v)}">`}
function render(){$('nav').innerHTML=Object.keys(S).map(k=>`<button class="${k==tab?'on':''}" onclick="tab='${k}';render()">${S[k].l}</button>`).join('')+`<button onclick="exp()">⬇ Backup JSON</button><button onclick="imp.click()">⬆ Restore JSON</button><button onclick="if(confirm('Reset everything to defaults?')){Store.reset();D=Store.load();render()}">Reset</button><input id="imp" type="file" hidden accept=".json" onchange="restore(this)">`;
 const s=S[tab];let h=`<h1 style="margin-bottom:14px">${s.l}</h1>`;
 if(s.list){h+=D[tab].map((it,i)=>`<div class="box2"><b>#${i+1}</b>${s.f.map(f=>field(`${tab}.${i}`,f,it[f[0]])).join('')}<div class="bar"><button onclick="mv(${i},-1)">↑</button><button onclick="mv(${i},1)">↓</button><button class="d" onclick="del(${i})">Delete</button></div></div>`).join('')+`<div class="bar"><button class="btn f" onclick="add()">+ Add</button></div>`}
 else h+=`<div class="box2">${s.f.map(f=>field(tab,f,D[tab][f[0]])).join('')}</div>`;
 h+=`<div class="bar"><button class="btn f" onclick="save()">Save changes</button></div>`;$('m').innerHTML=h}
function ref(p){const a=p.split('.');let o=D;for(let i=0;i<a.length-1;i++)o=o[a[i]];return[o,a[a.length-1]]}
function collect(){document.querySelectorAll('[data-p]').forEach(e=>{const[o,k]=ref(e.dataset.p);if(e.dataset.img&&e.value===''&&isData(o[k]))return;o[k]=e.value})}
async function save(){collect();if(await Store.save(D)){const t=$('toast');t.style.display='block';setTimeout(()=>t.style.display='none',1800)}}
async function up(el,path){collect();const f=el.files[0];if(!f)return;const[o,k]=ref(path);o[k]=await compress(f);render()}
const add=()=>{collect();D[tab].push({...S[tab].n});render()},del=i=>{if(confirm('Delete this item?')){collect();D[tab].splice(i,1);render()}},mv=(i,d)=>{collect();const a=D[tab],j=i+d;if(j<0||j>=a.length)return;[a[i],a[j]]=[a[j],a[i]];render()};
const exp=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(D)],{type:'application/json'}));a.download='rigan-backup.json';a.click()};
const restore=el=>{const r=new FileReader;r.onload=()=>{try{D=JSON.parse(r.result);Store.save(D);render()}catch(e){alert('Invalid backup file')}};r.readAsText(el.files[0])};
async function go(){const c=Store.sb();if(!c)return alert('Set SB_URL and SB_KEY in js/config.js');const{error}=await c.auth.signInWithPassword({email:$('em').value,password:$('pw').value});if(error)return alert('Login failed: '+error.message);start()}
async function out(){await Store.sb().auth.signOut();location.reload()}
async function start(){const c=Store.sb(),{data}=await c.from('admin_users').select('user_id').maybeSingle();if(!data){await c.auth.signOut();return alert('This account is not an admin. Add it to admin_users (see database/schema.sql).')}$('login').hidden=true;$('app').hidden=false;await Store.init();D=Store.load();render()}
if(Store.sb())Store.sb().auth.getSession().then(({data})=>data.session&&start());
