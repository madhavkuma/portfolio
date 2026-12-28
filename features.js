const dictionary = new Map(Object.entries({
  Home:'होम', About:'परिचय', Skills:'कौशल', Projects:'प्रोजेक्ट', Background:'अनुभव',
  'Let’s talk ↗':'संपर्क ↗','Open to work':'काम के लिए उपलब्ध','Full Stack Developer':'फुल स्टैक डेवलपर',
  'I build responsive web apps with React, Node.js and MongoDB, from the first screen to the API behind it.':'मैं React, Node.js और MongoDB से वेब ऐप बनाता हूँ। इंटरफ़ेस से लेकर API तक, मैं पूरे ऐप पर काम करता हूँ।',
  'View projects ↓':'प्रोजेक्ट देखें ↓','View résumé':'रिज़्यूमे देखें','✉ Email':'✉ ईमेल',
  '01 / About':'01 / परिचय','Behind the code':'मेरे बारे में',
  'I’m Madhav, a developer based in Gurugram, India. I studied computer science at World College of Technology & Management and completed full stack training at Coding Ninjas.':'मैं माधव हूँ और गुरुग्राम में रहता हूँ। मैंने वर्ल्ड कॉलेज ऑफ टेक्नोलॉजी एंड मैनेजमेंट से कंप्यूटर साइंस की पढ़ाई की और Coding Ninjas से फुल स्टैक प्रशिक्षण लिया।',
  'I like building tools that make technical tasks easier, from tracking support requests to calculating network ranges. Outside of coding, I enjoy cricket and singing.':'मुझे तकनीकी काम आसान बनाने वाले टूल बनाना पसंद है, जैसे सपोर्ट टिकट ट्रैक करना और नेटवर्क रेंज की गणना करना। मुझे क्रिकेट और गाना भी पसंद है।',
  '02 / Skills':'02 / कौशल','My toolkit':'तकनीकी कौशल','Systems & tools':'सिस्टम और टूल्स',
  Frontend:'फ्रंटएंड',Backend:'बैकएंड','GitHub activity':'GitHub गतिविधि','Public repos':'सार्वजनिक रेपो',
  Followers:'फ़ॉलोअर',Contributions:'योगदान','Browse repositories ↗':'रेपो देखें ↗',
  'Loading GitHub activity…':'GitHub गतिविधि लोड हो रही है…',
  '03 / Projects':'03 / प्रोजेक्ट','Selected work':'चुनिंदा प्रोजेक्ट','All work':'सभी',Featured:'खास',
  'Real-time messaging':'रियल टाइम चैट','View screenshot':'स्क्रीनशॉट देखें',
  'Full stack':'फुल स्टैक','Booking platform':'बुकिंग प्लेटफ़ॉर्म',Education:'शिक्षा','IT support':'आईटी सपोर्ट',
  Networking:'नेटवर्किंग','Market data':'बाज़ार डेटा','E-commerce':'ई-कॉमर्स',Travel:'यात्रा',
  Healthcare:'स्वास्थ्य','Personal site':'निजी वेबसाइट','Open live app':'ऐप खोलें','View screenshots':'स्क्रीनशॉट देखें',
  'Private repository':'निजी रेपो','Try demo':'डेमो देखें','Live demo':'लाइव डेमो','Try preview':'प्रीव्यू देखें',
  'View homepage':'होमपेज देखें','Preview code':'प्रीव्यू का कोड','AI-assisted project':'AI की मदद से बनाया गया',
  'Recreated preview · JavaScript':'नया डेमो · JavaScript',Homepage:'होमपेज',Classroom:'कक्षा',
  'Project details':'प्रोजेक्ट विवरण','Features':'सुविधाएँ','Technical challenge':'तकनीकी चुनौती','projects shown':'प्रोजेक्ट दिख रहे हैं',
  '04 / Background':'04 / अनुभव','Experience & education':'अनुभव और शिक्षा',
  'Nittsu Logistics · 6 months':'Nittsu Logistics · 6 महीने','IT Support & Networking Intern':'आईटी सपोर्ट और नेटवर्किंग इंटर्न',
  'I helped the IT team troubleshoot network connectivity, desktop hardware and software issues. I also installed operating systems and set up printers for users.':'मैंने आईटी टीम के साथ नेटवर्क, कंप्यूटर हार्डवेयर और सॉफ़्टवेयर की समस्याएँ हल कीं। मैंने ऑपरेटिंग सिस्टम इंस्टॉल किए और प्रिंटर भी सेट किए।',
  'Full Stack Web Development':'फुल स्टैक वेब डेवलपमेंट','B.Tech in Computer Science & Engineering':'बी.टेक, कंप्यूटर साइंस और इंजीनियरिंग',
  'Higher Secondary · Science':'उच्च माध्यमिक · विज्ञान',Résumé:'रिज़्यूमे','Preview résumé':'रिज़्यूमे देखें',
  'My technical skills, IT support experience and selected projects in one page.':'मेरे कौशल, आईटी सपोर्ट का अनुभव और चुनिंदा प्रोजेक्ट एक पेज पर।',
  'Download PDF ↓':'PDF डाउनलोड करें ↓',Certifications:'प्रमाणपत्र','Show all':'सभी देखें','Show fewer':'कम दिखाएँ',
  Excellence:'उत्कृष्टता',Completion:'पूर्णता','Download APK ↓':'APK डाउनलोड करें ↓',
  'Keep my portfolio on your phone, even offline.':'मेरा पोर्टफोलियो फ़ोन पर ऑफलाइन भी देखें।',
  '05 / Contact':'05 / संपर्क','Let’s talk':'संपर्क करें','Have a role or project in mind?':'किसी नौकरी या प्रोजेक्ट के बारे में बात करना चाहते हैं?',
  'Gurugram, India':'गुरुग्राम, भारत','Chat on WhatsApp ↗':'WhatsApp पर बात करें ↗',
  'Your name':'आपका नाम',Email:'ईमेल',Message:'संदेश','Send message ↗':'संदेश भेजें ↗','Open email app':'ईमेल ऐप खोलें',
  'Send via FormSubmit or review a draft in your email app.':'FormSubmit से भेजें या ईमेल ऐप में ड्राफ़्ट देखें।',
  'Open WhatsApp ↗':'WhatsApp खोलें ↗','Copy message':'संदेश कॉपी करें','Stop waiting':'इंतज़ार बंद करें',
  'Still waiting. Stopping will show other options, but cannot cancel delivery.':'अभी पुष्टि नहीं मिली। इंतज़ार बंद करने पर दूसरे विकल्प दिखेंगे, लेकिन भेजा गया अनुरोध रद्द नहीं होगा।',
  'Review the draft and tap Send in your chosen app.':'ड्राफ़्ट जाँचें और अपने ऐप में भेजें दबाएँ।',
  'Copied. Paste the message into your email or chat app.':'संदेश कॉपी हो गया। ईमेल या चैट ऐप में पेस्ट करें।',
  'Select Copy to copy the highlighted message.':'चुना हुआ संदेश कॉपी करने के लिए कॉपी दबाएँ।',
  'Visit statistics':'विज़िट आँकड़े','Back to top ↑':'ऊपर जाएँ ↑','Ask about Madhav':'माधव के बारे में पूछें',
  'Local AI · Answers from this portfolio':'लोकल AI · इस पोर्टफोलियो से जवाब',
  'Sending':'भेज रहे हैं','Please enter a message.':'कृपया संदेश लिखें।','Time left before timeout':'शेष समय',
  'A message is already being sent. Please wait for confirmation.':'संदेश भेजा जा रहा है। पुष्टि का इंतज़ार करें।',
  'Tap Send in your email app. If no app opens, email mformadhav731@gmail.com directly.':'ईमेल ऐप में भेजें दबाएँ। ऐप न खुले तो सीधे mformadhav731@gmail.com पर लिखें।',
  'Direct sending needs an internet connection and the live site. Open your email app to save a draft.':'सीधे भेजने के लिए इंटरनेट और लाइव वेबसाइट चाहिए। ड्राफ़्ट के लिए ईमेल ऐप खोलें।',
  'Waiting for confirmation. Keep this screen open for up to 2 minutes.':'पुष्टि का इंतज़ार है। यह स्क्रीन 2 मिनट तक खुली रखें।',
  'Too many requests. Please try later or use your email app.':'कई अनुरोध आए हैं। बाद में कोशिश करें या ईमेल ऐप खोलें।',
  'FormSubmit did not accept this message. Choose Open email app and tap Send.':'संदेश स्वीकार नहीं हुआ। ईमेल ऐप खोलकर भेजें।',
  'Thanks! FormSubmit accepted your message for delivery.':'धन्यवाद! FormSubmit ने आपका संदेश स्वीकार किया है।'
}));
const $ = selector => document.querySelector(selector);
const hindi = () => document.documentElement.lang === 'hi';
const say = (en,hi) => hindi() ? hi : en;
function localize(value) {
  if (!hindi()) return value;
  if (value.startsWith('Delivery unconfirmed (')) return 'संदेश भेजने की पुष्टि नहीं मिली। आपका संदेश यहीं है। WhatsApp या ईमेल ऐप खोलकर भेजें।';
  if (value.includes('Your message may already')) return 'पुष्टि नहीं मिली। संभव है संदेश पहुँच गया हो। आपका टेक्स्ट यहीं है।';
  return dictionary.get(value) || value;
}
function readPref(key) {
  try {return localStorage.getItem('mj-'+key);} catch {return null;}
}
function savePref(key,value) {
  try {localStorage.setItem('mj-'+key,value);} catch {}
}
function elem(tag, text, cls) {
  const node = document.createElement(tag);
  if (text) node.textContent=text;
  if (cls) node.className=cls;
  return node;
}
function link(text, url, cls) {
  const a=elem('a',text,cls);
  a.href=url;
  if (a.protocol==='https:' && a.origin!==location.origin) {
    a.target='_blank';
    a.rel='noopener noreferrer';
  }
  return a;
}
function picture(url,alt='') {
  const node=elem('img');
  node.loading='lazy';
  node.alt=alt;
  node.src=url;
  return node;
}

const themeSwitch=$('#theme-switch');
function theme(value) {
  document.documentElement.dataset.theme=value;
  themeSwitch.setAttribute('aria-pressed',String(value==='light'));
}
theme(readPref('theme') || 'dark');
themeSwitch.onclick=()=>{
  theme(document.documentElement.dataset.theme==='light'?'dark':'light');
  savePref('theme',document.documentElement.dataset.theme);
};
function progress() {
  const max=document.documentElement.scrollHeight-innerHeight;
  $('#scroll-progress').style.transform='scaleX('+(max>0?Math.min(1,Math.max(0,scrollY/max)):0)+')';
}
window.addEventListener('scroll',progress,{passive:true});
window.addEventListener('resize',progress);
if (window.ResizeObserver) new ResizeObserver(progress).observe(document.body);
const cursor=$('#cursor-light');
const finePointer=matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)');
document.addEventListener('pointermove',e=>{
  if (!finePointer.matches || e.pointerType==='touch') return;
  cursor.style.transform='translate3d('+e.clientX+'px,'+e.clientY+'px,0)';
  cursor.style.opacity='1';
},{passive:true});
document.documentElement.addEventListener('pointerleave',()=>cursor.style.opacity='0');

const skills=['React','JavaScript','Node.js','MongoDB','Python','Git','GitHub','Linux','HTML5','CSS','Bootstrap','Express'];
const slug=['react','javascript','nodedotjs','mongodb','python','git','github','linux','html5','css','bootstrap','express'];
for(let i=0;i<2;i++){
  const row=elem('div');
  skills.forEach((text,j)=>{
    const badge=elem('span');
    badge.append(picture('media/icons/'+slug[j]+'.svg'),text);
    row.append(badge);
  });
  $('.skill-strip').append(row);
}
const viewer=$('#viewer');
function showViewer(title,...nodes) {
  $('#viewer-title').textContent=title;
  $('#viewer-body').replaceChildren(...nodes);
  viewer.showModal();
}
document.querySelectorAll('dialog .dismiss').forEach(btn=>{
  const dialog=btn.closest('dialog');
  btn.onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
});
document.querySelectorAll('[data-resume]').forEach(button=>button.onclick=()=>{
  const pdf=link(localize('Download PDF ↓'),'resume.pdf','btn');
  pdf.download='Madhav_Kumar_Jha_resume.pdf';
  showViewer(localize('Résumé'),pdf,picture('media/resume.jpg','Madhav Kumar Jha résumé'));
});

const {projects:items,certificates,profiles}=window.catalog;
for (const p of items) {
  const card=elem('article',null,'project'+(p.featured?' featured':''));
  card.id=p.id;
  card.dataset.stack=p.stack;
  const art=elem('div',null,'project-art');
  const frame=elem('div',null,'project-window');
  frame.append(picture(p.image)); art.append(frame);
  const body=elem('div',null,'project-body');
  const tags=elem('div',null,'tags');
  p.tags.split(',').forEach(tag=>tags.append(elem('span',tag.trim())));
  const actions=elem('div',null,'project-links');
  if(p.link) actions.append(link(p.action,p.link));
  else if(p.id==='sangam-jha-institute'){
    const btn=elem('button','View screenshots');
    btn.setAttribute('aria-haspopup','dialog');
    btn.setAttribute('aria-controls','institute-preview');
    actions.append(btn);
  } else if(p.image && p.action){
    const btn=elem('button',p.action);
    btn.setAttribute('aria-haspopup','dialog');
    btn.setAttribute('aria-controls','viewer');
    btn.onclick=()=>showViewer(p.title,picture(p.image,p.title));
    actions.append(btn);
  }
  if(p.source) actions.append(link(p.source.includes('/blob/')?'Preview code':'GitHub',p.source));
  const details=elem('button','Project details','detail-link');
  details.setAttribute('aria-haspopup','dialog');
  details.onclick=()=>{
    const chips=tags.cloneNode(true);
    const info=elem('div',null,'project-info');
    info.append(chips,elem('h4',localize('Features')),elem('p',say(p.features,p.featuresHi || p.features)),
      elem('h4',localize('Technical challenge')),elem('p',say(p.challenge,p.challengeHi || p.challenge)));
    if (p.source) info.append(link('GitHub ↗',p.source));
    showViewer(p.title,picture(p.image,p.title),info);
  };
  const label=(p.featured?'Featured · ':'')+p.category;
  dictionary.set(label,(p.featured?'खास · ':'')+(dictionary.get(p.category)||p.category));
  if(p.descriptionHi)dictionary.set(p.description,p.descriptionHi);
  body.append(elem('small',label),elem('h3',p.title),elem('p',p.description),tags,actions);
  const meta=elem('div',null,'project-meta');
  meta.append(details,elem('span',p.credit,'credit'));
  body.append(meta);
  card.append(art,body);
  $('.projects').append(card);
}
for(const c of certificates) {
  const btn=elem('button',null,'cert');
  const text=elem('div');
  text.append(elem('small',c.award),elem('b',c.title),elem('span',c.issuer+' · '+c.date));
  btn.append(picture(c.image),text);
  btn.onclick=()=>showViewer(c.title,picture(c.image,c.issuer+' '+c.title),elem('p',c.issuer+' · '+localize(c.award)+' · '+c.date));
  $('.gallery').append(btn);
}
const galleryButton=$('#show-certs');
galleryButton.hidden=certificates.length<=3;
galleryButton.onclick=()=>{
  const expanded=$('.gallery').classList.toggle('expanded');
  galleryButton.setAttribute('aria-expanded',String(expanded));
  galleryButton.textContent=localize(expanded?'Show fewer':'Show all');
};
for(const profile of profiles) $('#profiles').append(link(profile.title+' ↗',profile.link));


// Translate complete text nodes. Project titles and certificate artwork retain their original names.
const translated=[];
const tree=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
while(tree.nextNode()){
  const node=tree.currentNode;
  const value=node.data.trim();
  if(dictionary.has(value)) translated.push([node,node.data,value]);
}
let ghState='pending';
function githubLabel() {
  $('#github-state').textContent=ghState==='live'?say('Past year · Public GitHub data','पिछला साल · सार्वजनिक GitHub डेटा'):
    ghState==='saved'?say('Saved activity · Connect to refresh','सेव की गई गतिविधि · इंटरनेट से जुड़ें'):
    ghState==='error'?say('Some statistics are unavailable','कुछ आँकड़े उपलब्ध नहीं हैं'):localize('Loading GitHub activity…');
}
function setLanguage(lang){
  document.documentElement.lang=lang;
  for(const [node,original,key] of translated)node.data=original.replace(key,localize(key));
  $('#language-switch').textContent=say('हिंदी','EN');
  $('#language-switch').setAttribute('aria-label',say('हिंदी में पढ़ें','Switch to English'));
  $('#theme-switch').setAttribute('aria-label',say('Light mode','लाइट मोड'));
  galleryButton.textContent=localize($('.gallery').classList.contains('expanded')?'Show fewer':'Show all');
  $('#ask').setAttribute('aria-label',localize('Ask about Madhav'));
  $('#ask-form input').placeholder=say('Ask a question…','अपना सवाल लिखें…');
  githubLabel();
  document.dispatchEvent(new Event('portfolio-language'));
}
setLanguage(document.documentElement.lang);
$('#language-switch').onclick=()=>{
  const lang=hindi()?'en':'hi';
  savePref('language',lang);
  setLanguage(lang);
};
async function publicJSON(url) {
  const ctl=new AbortController();
  const timeout=setTimeout(()=>ctl.abort(),12000);
  try{
    const res=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',signal:ctl.signal,cache:'no-store'});
    if(res.status===404 && url.startsWith('https://countapi.mileshilliard.com/api/v1/get/')) return {value:0};
    if(!res.ok) throw new Error('Unavailable');
    return await res.json();
  }finally{clearTimeout(timeout);}
}
function drawGitHub(stats) {
  for(const key of ['repos','followers','contributions']){
    if(Number.isInteger(stats[key]))$('#'+key).textContent=stats[key];
  }
  const chart=$('#heatmap');
  if (stats.days) chart.replaceChildren(...stats.days.slice(-364).map(day=>{
    const box=elem('i');
    box.dataset.level=day.level;
    box.title=day.date+' · '+day.count;
    return box;
  }));
}
async function loadGitHub(){
  let stats={};
  try {stats=JSON.parse(readPref('activity')||'{}');drawGitHub(stats);}catch{stats={};}
  if(stats.time && Date.now()-stats.time<900000) {ghState='live'; githubLabel(); return;}
  const [profile,history]=await Promise.allSettled([
    publicJSON('https://api.github.com/users/madhavkuma'),
    publicJSON('https://github-contributions-api.jogruber.de/v4/madhavkuma?y=last')
  ]);
  if(profile.value){
    stats.repos=profile.value.public_repos;
    stats.followers=profile.value.followers;
  }
  if(history.value?.contributions){
    stats.days=history.value.contributions;
    stats.contributions=history.value.total.lastYear;
  }
  if(profile.value && history.value) {stats.time=Date.now();ghState='live';}
  else ghState=stats.time?'saved':'error';
  drawGitHub(stats);
  githubLabel();
  savePref('activity',JSON.stringify(stats));
}
loadGitHub();

// Anonymous, public aggregate counters. No form fields or user identifiers are sent.
const countBase='https://countapi.mileshilliard.com/api/v1/';
const counterKey='mj118822502_portfolio_v2_';
function dayKey(){return new Date().toISOString().slice(0,10).replaceAll('-','');}
function track(key){
  if(location.origin!=='https://madhavkuma.github.io' || navigator.doNotTrack==='1' ||
    navigator.globalPrivacyControl || readPref('metrics')==='off' || navigator.webdriver) return;
  fetch(countBase+'hit/'+counterKey+key,{referrerPolicy:'no-referrer',credentials:'omit',cache:'no-store',keepalive:true}).catch(()=>{});
}
function countVisit(){
  if(document.visibilityState!=='visible') return;
  document.removeEventListener('visibilitychange',countVisit);
  try {
    if(sessionStorage.getItem('mj-visit')===dayKey())return;
    sessionStorage.setItem('mj-visit',dayKey());
  }catch{}
  track('visits');
  track('day_'+dayKey());
}
document.addEventListener('visibilitychange',countVisit);
countVisit();
$('#apk').addEventListener('click',()=>track('apk'));
$('#privacy').onclick=async()=>{
  const text=elem('p',say('CountAPI records public totals for visits and APK clicks. A visit counts once per tab per UTC day. These estimates can include repeat visits. No form data goes to the counter.','CountAPI विज़िट और APK क्लिक के सार्वजनिक आँकड़े रखता है। हर टैब में एक UTC दिन में एक विज़िट गिनी जाती है। दोबारा आने वाले भी गिने जा सकते हैं। फ़ॉर्म की जानकारी काउंटर को नहीं भेजी जाती।'));
  const totals=elem('p',say('Checking totals…','आँकड़े लोड हो रहे हैं…'));
  const opt=elem('button',null,'btn ghost');
  function label(){
    opt.textContent=readPref('metrics')==='off'?say('Enable counting','गिनती चालू करें'):say('Exclude this browser','इस ब्राउज़र को न गिनें');
  }
  opt.onclick=()=>{savePref('metrics',readPref('metrics')==='off'?'on':'off');label();};
  label();
  showViewer(localize('Visit statistics'),text,totals,opt);
  const counts=await Promise.all(['visits','day_'+dayKey(),'apk'].map(async key=>{
    try{return Number((await publicJSON(countBase+'get/'+counterKey+key)).value).toLocaleString();}
    catch{return '–';}
  }));
  totals.textContent=say('Visits ','विज़िट ')+counts[0]+say(' · Today ',' · आज ')+counts[1]+say(' · APK clicks ',' · APK क्लिक ')+counts[2];
};
