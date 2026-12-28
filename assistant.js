// Offline nearest-neighbour retrieval using word and character TF-IDF features.
(() => {
  const chat=$('#chat');
  const form=$('#ask-form');
  const log=$('#messages');
  const input=form.querySelector('input');
  const topics=[];
  function topic(samples,answer,href,label){
    topics.push({samples:samples.split('|'),answer,href,label});
  }
  topic('hello|hi|hey|namaste|नमस्ते|hii|hlo',()=>say('Hello! Ask me about Madhav’s work, skills or availability.','नमस्ते! माधव के काम, कौशल या उपलब्धता के बारे में पूछें।'));
  topic('who is madhav|tell me about yourself|intro|kaun ho|about madhav|अपने बारे में बताओ|कौन है|माधव कौन हैं',
    ()=>$('#about p').textContent,'#about','About');
  topic('skills|what languages does he know|tech stack|programming languages|what can you do|kya aata hai|kaun si technology|कौशल|तकनीकी जानकारी|टेक्नोलॉजी|कोडिंग',
    ()=>say('Madhav builds apps with React, JavaScript, Node.js, Express and MongoDB. He also works with Python, Git, Linux and IPv4 networking.','माधव React, JavaScript, Node.js, Express और MongoDB से ऐप बनाते हैं। उन्हें Python, Git, Linux और नेटवर्किंग भी आती है।'),'#skills','Skills');
  topic('experience|internship|where did he work|work history|job experience|work experience|nittsu|kitna experience|अनुभव|इंटर्नशिप|काम कहाँ किया',
    ()=>$('.experience span').textContent+' · '+$('.experience p').textContent,'#education','Background');
  topic('school|college|degree|education|qualifications|btech|studies|padhai|शिक्षा|पढ़ाई|कॉलेज',
    ()=>say('B.Tech in Computer Science and Engineering, 2023, followed by full stack training at Coding Ninjas in 2024.','2023 में कंप्यूटर साइंस और इंजीनियरिंग में बी.टेक और 2024 में Coding Ninjas से फुल स्टैक प्रशिक्षण।'),'#education','Background');
  topic('certificates|certifications|coding ninjas|courses|प्रमाणपत्र|सर्टिफिकेट|कोर्स',
    ()=>say('The gallery includes ','गैलरी में ')+certificates.length+say(' certificates. Topics include ',' प्रमाणपत्र हैं। विषय हैं ')+[...new Set(certificates.map(c=>c.title))].join(', ')+'.','#certifications','Certifications');
  topic('projects|best work|featured projects|portfolio|how many apps|projects dikhao|kya banaya|प्रोजेक्ट|काम दिखाओ|ऐप दिखाओ',
    ()=>say('Explore ','देखें ')+items.length+say(' projects, including ',' प्रोजेक्ट, जैसे ')+items.filter(p=>p.featured).map(p=>p.title).join(', ')+'.','#projects','Projects');
  topic('resume|cv|download resume|bio data|रिज्यूमे|रिज़्यूमे|बायोडाटा',
    ()=>say('View Madhav’s one-page résumé or save the PDF.','माधव का रिज़्यूमे देखें या PDF सेव करें।'),'resume','View résumé');
  topic('location|city|where does he live|based in|kaha rehte ho|कहाँ रहते हैं|शहर|पता',()=>localize('Gurugram, India'));
  topic('email|contact|how can I reach you|phone|whatsapp|mobile number|contact details|baat karni hai|संपर्क|ईमेल|नंबर|फ़ोन|व्हाट्सएप|फोन',
    ()=>'mformadhav731@gmail.com · +91 93415 86183','#contact','Let’s talk');
  topic('hire|available for work|job opportunity|availability|are you available|freelance|काम के लिए उपलब्ध|नौकरी|हायर',
    ()=>say('Madhav is open to work. Send the role and project details through the contact section.','माधव काम के लिए उपलब्ध हैं। संपर्क सेक्शन में नौकरी या प्रोजेक्ट की जानकारी भेजें।'),'#contact','Let’s talk');
  topic('github|repositories|coding profiles|contributions|गिटहब',()=>'GitHub · @madhavkuma','https://github.com/madhavkuma','GitHub');
  topic('android app|apk|download app|ऐप डाउनलोड|एंड्रॉयड',()=>say('The Android app includes an offline portfolio.','Android ऐप में ऑफलाइन पोर्टफोलियो भी है।'),'#download','Android');
  const aliases={'my-chatting-app':'chat app|messaging|video call|चैट','divya-puja':'पूजा|दिव्य पूजा|pandit','sangam-jha-institute':'sangam|संगम झा|institute','crypto-tracker':'crypto|क्रिप्टो','support-desk':'support tickets','train-booking':'irctc|ट्रेन','appointments':'hospital|doctor|अस्पताल','subnet-lab':'subnet|ipv4'};
  items.forEach(p=>topic([p.title,p.category,aliases[p.id]||p.title].join('|'),()=>p.title+' · '+say(p.description,p.descriptionHi||p.description)+' '+p.tags,'#'+p.id,'Project details'));
  function features(text){
    const words=text.toLowerCase().match(/[\p{L}\p{M}\p{N}]+/gu)||[];
    const counts=new Map();
    const add=(k,v)=>counts.set(k,(counts.get(k)||0)+v);
    for(const word of words){
      if(/^(is|and|a|the|do|he|you|what|me|his|your|does|about|tell|please|hai|ke|ka|ki|है|के|क्या|में|बताओ|की|का)$/.test(word))continue;
      add(word,2);
      for(let i=0;i<=word.length-3;i++) add(':'+word.slice(i,i+3),.5);
    }
    return counts;
  }
  const training=topics.flatMap(t=>t.samples.map(sample=>({t,x:features(sample)})));
  const df=new Map();
  for(const {x} of training) for(const k of x.keys()) df.set(k,(df.get(k)||0)+1);
  function normalize(x){
    let norm=0;
    for(const [k,value] of x){
      const w=value*Math.log(1+training.length/(1+(df.get(k)||0)));
      x.set(k,w);
      norm+=w*w;
    }
    for(const [k,w] of x)x.set(k,w/Math.sqrt(norm));
    return x;
  }
  training.forEach(sample=>normalize(sample.x));
  function match(text){
    const x=normalize(features(text));
    let best=.31, result=null;
    for(const sample of training){
      let score=0;
      for(const [k,v] of sample.x)score+=v*(x.get(k)||0);
      if(score>best){best=score;result=sample.t;}
    }
    return result;
  }
  function answer(text){
    log.append(elem('p',text,'from-user'));
    const result=match(text);
    const msg=elem('p',result?result.answer():say('I can answer questions about Madhav’s portfolio. Try “Skills”, “Experience” or a project name.','मैं माधव के पोर्टफोलियो के सवालों का जवाब दे सकता हूँ। कौशल, अनुभव या किसी प्रोजेक्ट के बारे में पूछें।'));
    if(result?.href){
      const a=link(localize(result.label)+' ↗',result.href==='resume'?'#education':result.href);
      a.onclick=e=>{
        chat.close();
        if(result.href==='resume'){e.preventDefault();$('[data-resume]').click();}
        if(result.href==='#projects'||items.some(p=>'#'+p.id===result.href))filterWork('all');
      };
      msg.append(a);
    }
    log.append(msg);
    log.scrollTop=log.scrollHeight;
    input.value='';
  }
  function suggestions(){
    $('#questions').replaceChildren(...['Skills','Projects','Experience','Contact'].map(q=>{
      const btn=elem('button',say(q,({Skills:'कौशल',Projects:'प्रोजेक्ट',Experience:'अनुभव',Contact:'संपर्क'})[q]));
      btn.onclick=()=>answer(btn.textContent);
      return btn;
    }));
    if(!log.querySelector('.from-user'))log.replaceChildren(elem('p',say('Hi! What would you like to know about Madhav?','नमस्ते! आप माधव के बारे में क्या जानना चाहेंगे?')));
  }
  suggestions();
  document.addEventListener('portfolio-language',suggestions);
  $('#ask').onclick=()=>{chat.showModal();input.focus();};
  form.onsubmit=e=>{e.preventDefault();if(input.value.trim())answer(input.value.trim());};
})();
