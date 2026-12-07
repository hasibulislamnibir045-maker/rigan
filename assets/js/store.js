/* Data layer. Today: localStorage. Later: swap load()/save() with Supabase calls (same shape). */
const KEY='rigan_v1';
const DEF={
hero:{kicker:'BEYOND THE PERSON.',title1:'RIGAN',title2:'SPEAKS',tagline:'Inspiring People. Creating Moments.\nLiving with Purpose.',btn1:'Explore My Journey',btn2:'Watch My Stories',quote:'Dream Big,\nDo Better.',image:''},
about:{title:'About',name:'Rigan',text:'A passionate individual, a lifelong learner and a believer in people. Through sports, fitness, meaningful conversations and social work — I try to spread positivity and create a better tomorrow.',image:''},
what:[{icon:'🏋️',title:'Fitness & Wellness'},{icon:'⚽',title:'Sports & Community'},{icon:'👥',title:'Social Engagement'},{icon:'✈️',title:'Lifestyle & Travel'},{icon:'🎙️',title:'Conversations & Stories'}],
gallery:[
{title:'City nights',cat:'Lifestyle',type:'video',url:'',image:'',views:'66K'},
{title:'Team moment',cat:'Community',type:'photo',url:'',image:'',views:'837K'},
{title:'Celebration',cat:'Moments',type:'video',url:'',image:'',views:'3.2M'},
{title:'Village field',cat:'Sports',type:'video',url:'',image:'',views:'13K'},
{title:'Conversation',cat:'Lifestyle',type:'photo',url:'',image:'',views:'5K'},
{title:'Local match',cat:'Community',type:'video',url:'',image:'',views:'4.4K'}],
journey:[{year:'2024',title:'Graduation & New Beginnings',text:'',image:''},{year:'2023',title:'Sports & Social Activities',text:'',image:''},{year:'2022',title:'Community Work',text:'',image:''}],
events:[{day:'25',month:'DEC',title:'Mahamilon Mela 2026',place:'Majhikanda Math',tag:'A Story Worth Remembering',image:''}],
social:{youtube:'#',facebook:'#',instagram:'#',tiktok:'#',email:'mailto:hello@example.com'},
site:{footer:'© 2026 Rigan Speaks. All rights reserved.'}
};
let _sb=null;
function sbc(){if(_sb)return _sb;if(!window.supabase||!window.SB_URL||window.SB_URL.startsWith('YOUR'))return null;return _sb=supabase.createClient(SB_URL,SB_KEY)}
const Store={
 sb:sbc,
 load(){try{const s=JSON.parse(localStorage.getItem(KEY));return s?{...DEF,...s}:structuredClone(DEF)}catch(e){return structuredClone(DEF)}},
 async init(){const c=sbc();if(!c)return;try{const{data,error}=await c.from('site_content').select('data').eq('id',1).maybeSingle();if(!error&&data&&data.data)localStorage.setItem(KEY,JSON.stringify(data.data))}catch(e){}},
 async save(d){const c=sbc();if(!c){alert('Supabase is not configured in js/config.js');return false}const{error}=await c.from('site_content').upsert({id:1,data:d});if(error){alert('Save failed: '+error.message);return false}localStorage.setItem(KEY,JSON.stringify(d));return true},
 reset(){localStorage.removeItem(KEY)}
};
function imgUrl(u){if(!u)return'';const m=u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?.*id=)([\w-]+)/);return m?`https://drive.google.com/thumbnail?id=${m[1]}&sz=w1400`:u}
function ytId(u){const m=(u||'').match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);return m?m[1]:''}
function compress(file,max=1200,q=.8){return new Promise(r=>{const i=new Image,f=new FileReader;f.onload=()=>{i.onload=()=>{const k=Math.min(1,max/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);r(c.toDataURL('image/jpeg',q))};i.src=f.result};f.readAsDataURL(file)})}
