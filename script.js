// Court list used by courts.html (search, area filter, nearest first)
const courts=[
['american-cola','American Cola Basketball Court','Ilupeju','Ilupeju Industrial Avenue',6.5462,3.3583,'+234 810 040 3738'],
['rowe-park','Rowe Park Sports Centre','Yaba','Herbert Macaulay Way, Yaba',6.4969,3.3810],
['campos','Campos Basketball Court','Lagos Island','15 Igbosere Road',6.4513,3.3944,'+234 803 236 7802'],
['unilag','UNILAG Basketball Court','Akoka, Yaba','University of Lagos, Akoka',6.5160,3.3883],
['ymca','YMCA Basketball Court','Ikoyi','77 Awolowo Road',6.4427,3.4195],
['abalti','Abalti Barracks Sports Stadium','Surulere','Abalti Barracks',6.5136,3.3654],
['1004-estate','1004 Estate Basketball Court','Victoria Island','1004 Federal Housing Complex',6.4401,3.4338],
['irep','Ikoyi Recreational Park (iRep)','Dolphin Estate, Ikoyi','Ijeh Village Road',6.4545,3.4093,'+234 812 878 5867'],
['sinari-daranijo','Sinari Daranijo Sports Complex','Victoria Island','Victoria Island'],
['leisure-park','Leisure Sports Park','Lekki / Ikate','39 Kusenla Road, Ikate',6.4462,3.4910,'+234 814 000 0208'],
['abesan','Abesan Mini Stadium','Ipaja','Jakande Low-Cost Housing Estate, Iyana Ipaja',6.609135,3.269077],
['ejigbo','Ejigbo Mini Stadium','Ejigbo','Muslim Playing Ground Road, Ejigbo',6.5395,3.3012],
['oworonshoki','Oworonshoki Basketball Court','Oworonshoki','Oworonshoki Community Park',6.551181,3.396549]
].map(([id,name,area,address,lat,lng,phone])=>({id,name,area,address,lat,lng,phone,zone:area.split(',').pop().split('/')[0].trim()}));
const $=id=>document.getElementById(id);

if($('grid')){
let me=null,query='',zone=new URLSearchParams(location.search).get('area')||'All';
const bg=(f,y=120)=>`style="background-image:linear-gradient(transparent 40%,#00332db3),url('photos/${f}.jpg'),radial-gradient(circle at 50% ${y}%,transparent 46%,#ffffff55 46.3%,transparent 46.7%),linear-gradient(170deg,#3b7818 35%,#73c000)"`;
const dist=(a,b)=>6371*Math.PI/180*Math.hypot((b[1]-a[1])*.994,b[0]-a[0]);
const away=c=>me&&c.lat?', '+dist(me,[c.lat,c.lng]).toFixed(1)+' km away':'';
const card=c=>`<a class="ph" href="${c.id}.html" ${bg(c.id)}><h3>${c.name}</h3><span>${c.area}${away(c)}</span></a>`;
const list=()=>{
const d=c=>me&&c.lat?dist(me,[c.lat,c.lng]):1e9;
const rows=courts.filter(c=>(zone==='All'||c.zone===zone)&&(c.name+' '+c.area).toLowerCase().includes(query.toLowerCase())).sort((a,b)=>me?d(a)-d(b):0);
$('grid').innerHTML=rows.map(card).join('')||'<p>No courts match. Clear the search or choose All.</p>';
document.querySelectorAll('.chip').forEach(b=>b.setAttribute('aria-pressed',b.textContent===zone));
};
$('q').oninput=e=>{query=e.target.value;list()};
document.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{zone=b.textContent;list()});
$('locate').onclick=()=>{
const say=t=>$('note').textContent=t,fail=()=>say('We could not get your location. Choose an area instead.');
say('Finding you…');
if(!navigator.geolocation)return fail();
navigator.geolocation.getCurrentPosition(p=>{me=[p.coords.latitude,p.coords.longitude];say('Nearest first, in straight-line distance.');list()},fail,{timeout:8000});
};
list();
}

// Forms: each response is saved in the Athlite Google Sheet.
// This is the web app link from Google Apps Script.
const FORM_URL='https://script.google.com/macros/s/AKfycbxN74gir7aYGcxmVxyZ_YSNzZ6wTNWVR6Uvq99DqzpU7qzPuIouFlkclFj04av0WGt3/exec';
// "+234 0803 123 4567" becomes "+2348031234567"
const phone=v=>{let n=v.replace(/[^\d+]/g,'');n=n.slice(Math.max(n.lastIndexOf('+'),0)).replace(/^00/,'+');return n.replace(/^\+2340/,'+234')};
const checks={
email:v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)||'Enter a valid email address.',
whatsapp:v=>(v.startsWith('+234')?/^\+234[789]\d{9}$/:/^\+[1-9]\d{7,14}$/).test(v)||'Enter your full WhatsApp number with the country code, like +234 803 123 4567.',
map_link:v=>/^https:\/\/(maps\.app\.goo\.gl|goo\.gl\/maps|share\.google|maps\.google\.[a-z.]+|(www\.)?google\.[a-z.]+\/maps)([\/?]|$)/.test(v)||'Paste the court’s Google Maps link. It starts with https://'
};
const tidy={whatsapp:phone,map_link:v=>(v.match(/https?:\/\/\S+/)||[v])[0].replace(/^http:/,'https:')};
const thanks={newsletter:'You’re on the list. Thank you.',court:'Thank you. We’ll check the court and may message you about it.'};
document.querySelectorAll('form[data-form]').forEach(form=>{
const btn=form.querySelector('button'),out=form.querySelector('.form-status'),label=btn.textContent,kind=form.dataset.form;
form.oninput=e=>e.target.removeAttribute('aria-invalid');
form.onsubmit=async e=>{
e.preventDefault();
const stop=(el,msg)=>{out.textContent=msg;el.setAttribute('aria-invalid','true');el.focus()};
for(const el of form.elements){
if(!el.name||el.type==='checkbox')continue;
el.value=el.value.trim();
if(tidy[el.name]&&el.value)el.value=tidy[el.name](el.value);
if(el.required&&!el.value)return stop(el,'Fill in this box: '+(el.labels[0]?.firstChild.textContent||el.getAttribute('aria-label'))+'.');
const ok=el.value&&checks[el.name]?checks[el.name](el.value):true;
if(ok!==true)return stop(el,ok);
}
if(!FORM_URL){out.textContent='This form isn’t connected yet, so nothing was sent.';return}
btn.disabled=true;btn.textContent='Sending…';out.textContent='';
try{
const body=new URLSearchParams(new FormData(form));body.set('form',kind);
const res=await fetch(FORM_URL,{method:'POST',body});
if(!(await res.json()).ok)throw 0;
form.reset();
out.textContent=thanks[kind]||'Your message has been sent. We’ll reply by email or WhatsApp.';
}catch{out.textContent='That didn’t go through. Try again, or message @athliteng on Instagram.'}
btn.disabled=false;btn.textContent=label;
};
});

// Phone menu
{
const btn=$('menu-btn'),menu=$('menu');
const set=open=>{menu.classList.toggle('open',open);document.documentElement.classList.toggle('menu-open',open);btn.setAttribute('aria-expanded',open);btn.textContent=open?'Close':'Menu'};
btn.onclick=()=>set(!menu.classList.contains('open'));
addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){set(false);btn.focus()}});
matchMedia('(min-width:861px)').addEventListener('change',()=>set(false));
}

// Court photos: tap one to see it full size
{
const links=[...document.querySelectorAll('.photos a')];
if(links.length){
const box=document.createElement('dialog');box.className='viewer';box.setAttribute('aria-label','Court photos');
box.innerHTML='<button class="btn light close" type="button">Close</button><img alt=""><div><button class="btn line" type="button">Previous</button><button class="btn line" type="button">Next</button></div>';
document.body.append(box);
const img=box.querySelector('img'),[close,prev,next]=box.querySelectorAll('button');let at=0;
const show=i=>{at=(i+links.length)%links.length;img.src=links[at].href;img.alt=links[at].querySelector('img').alt};
links.forEach((a,i)=>a.onclick=e=>{if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();show(i);box.showModal()});
close.onclick=()=>box.close();prev.onclick=()=>show(at-1);next.onclick=()=>show(at+1);
box.onkeydown=e=>{if(e.key==='ArrowLeft')show(at-1);if(e.key==='ArrowRight')show(at+1)};
}
}
