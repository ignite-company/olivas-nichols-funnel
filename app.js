(() => {
  'use strict';
  const questions = [
  {
    "key": "inspection_type",
    "title": "Are you buying or leasing a commercial property?",
    "intro": "Tell us what stage you're at with the commercial space.",
    "options": [
      [
        "buying",
        "Buying a commercial property"
      ],
      [
        "leasing",
        "Leasing a commercial space"
      ],
      [
        "occupied",
        "Already own or occupy the property"
      ],
      [
        "other",
        "Other / not sure yet"
      ]
    ]
  },
  {
    "key": "property_type",
    "title": "What type of commercial property is it?",
    "intro": "Select the option that best describes your space.",
    "options": [
      [
        "retail",
        "Retail / storefront"
      ],
      [
        "office",
        "Office building or suite"
      ],
      [
        "warehouse",
        "Warehouse / industrial"
      ],
      [
        "restaurant",
        "Restaurant / food service"
      ],
      [
        "mixed_use",
        "Mixed-use commercial property"
      ],
      [
        "other",
        "Other / not sure"
      ]
    ]
  },
  {
    "key": "property_size",
    "title": "Approximately how large is the commercial space?",
    "intro": "An estimate is fine. We can confirm details later.",
    "options": [
      [
        "under_2500",
        "Under 2,500 sq. ft."
      ],
      [
        "2500_4999",
        "2,500 to 4,999 sq. ft."
      ],
      [
        "5000_9999",
        "5,000 to 9,999 sq. ft."
      ],
      [
        "10000_plus",
        "10,000+ sq. ft."
      ],
      [
        "unknown",
        "Not sure yet"
      ]
    ]
  },
  {
    "key": "timeline",
    "title": "When do you need your inspection?",
    "intro": "Let us know your timeline before you sign or move forward.",
    "options": [
      [
        "urgent",
        "As soon as possible / next 48 hours"
      ],
      [
        "week",
        "Within the next week"
      ],
      [
        "two_weeks",
        "Within the next 2 weeks"
      ],
      [
        "month",
        "Within the next month"
      ],
      [
        "exploring",
        "Just researching for now"
      ]
    ]
  }
];
  // Preserve the ad click's attribution during this browser session only.
  const attributionKeys=['utm_source','utm_medium','utm_campaign','utm_term','utm_content','utm_id','campaign_id','adset_id','ad_id','campaign_name','adset_name','ad_name','placement','site_source_name','fbclid','gclid'];
  const params=new URLSearchParams(location.search);
  function cookie(name){try{return decodeURIComponent(document.cookie.split('; ').find(item=>item.startsWith(name+'='))?.slice(name.length+1)||'');}catch{return '';}}
  function getAttribution(){
    const fresh=Object.fromEntries(attributionKeys.filter(key=>params.get(key)).map(key=>[key,params.get(key).slice(0,500)]));
    let saved={};
    try{saved=JSON.parse(sessionStorage.getItem('olivas_commercial_attribution')||'{}')||{};}catch{}
    const hasFresh=Object.keys(fresh).length>0;
    let referrer='';try{referrer=document.referrer?new URL(document.referrer).origin:'';}catch{}
    const data=hasFresh?{...fresh,landing_path:location.pathname,referrer}:Object.keys(saved).length?saved:{landing_path:location.pathname,referrer};
    try{sessionStorage.setItem('olivas_commercial_attribution',JSON.stringify(data));}catch{}
    return {...data,...(cookie('_fbp')?{fbp:cookie('_fbp')}:{}) ,...(cookie('_fbc')?{fbc:cookie('_fbc')}:{})};
  }
  getAttribution();
  function track(name,properties={},id){try{if(typeof window.fbq==='function'){properties={...properties,service_type:'commercial'};if(name==='Lead')window.fbq('track',name,properties,id?{eventID:id}:undefined);else window.fbq('trackCustom',name,properties);}}catch{}}
  let started=false;
  document.addEventListener('click',event=>{
    const link=event.target.closest?.('a[href]');
    if(!link)return;
    if(link.hash==='#inspection')track('InspectionCTAClick');
    if(link.getAttribute('href').startsWith('tel:'))track('InspectionPhoneClick');
    if(link.id==='schedule-link'||link.id==='booking-fallback'||link.href.includes('leadconnectorhq.com/widget/bookings/'))track('InspectionSchedulingClick');
  });
  const byId=id=>document.getElementById(id);
  const answers={}; let step=0,submitting=false,submitted=false,advancing=false;
  const form=byId('contact-form'),error=byId('error'),submit=byId('submit');
  byId('year').textContent=new Date().getFullYear();
  function render(){
    const contact=step===questions.length;
    byId('questions').hidden=contact;form.hidden=!contact;
    byId('back').hidden=step===0;byId('hint').textContent=contact?'Almost done':'Takes about 1 minute';
    byId('step-label').textContent=contact?'FINAL STEP / CONTACT DETAILS':'QUESTION '+(step+1)+' OF '+questions.length;
    const progress=step*20;
    byId('percent').textContent=progress+'% COMPLETE';
    byId('progress-fill').style.width=progress+'%';
    byId('progress').setAttribute('aria-valuenow',progress);
    if(contact)return;
    const q=questions[step],container=byId('questions');container.replaceChildren();
    const heading=document.createElement('h2');heading.textContent=q.title;heading.tabIndex=-1;heading.id='question-title';
    const intro=document.createElement('p');intro.textContent=q.intro;
    const options=document.createElement('div');options.setAttribute('role','group');options.setAttribute('aria-labelledby','question-title');
    for(const [value,label] of q.options){
      const b=document.createElement('button');b.type='button';b.className='option';
      const text=document.createElement('span');text.textContent=label;const arrow=document.createElement('span');arrow.textContent='→';arrow.setAttribute('aria-hidden','true');
      b.append(text,arrow);b.addEventListener('click',e=>{
        if(advancing)return;
        advancing=true;
        const keyboard=e.detail===0;
        if(!started){started=true;track('InspectionFormStart');}
        answers[q.key]={value,label};
        track('InspectionQuestionAnswered',{step:step+1});
        b.classList.add('selected');
        arrow.textContent='✓';
        options.setAttribute('aria-busy','true');
        byId('back').disabled=true;
        window.setTimeout(()=>{
          step++;
          advancing=false;
          byId('back').disabled=false;
          render();
          if(keyboard)byId(step===questions.length?'contact-title':'question-title')?.focus({preventScroll:true});
        },280);
      });options.append(b);
    }container.append(heading,intro,options);
  }
  byId('back').addEventListener('click',e=>{if(submitting||advancing)return;step=Math.max(0,step-1);render();if(e.detail===0)byId('question-title')?.focus({preventScroll:true});});
  form.addEventListener('submit',async e=>{
    e.preventDefault();if(submitting||submitted)return;
    if(!form.reportValidity())return;
    const data=Object.fromEntries(new FormData(form));
    if(String(data.phone).replace(/\D/g,'').length<10){error.textContent='Please enter a valid phone number.';error.hidden=false;return;}
    submitting=true;error.hidden=true;submit.disabled=true;submit.textContent='Sending your request...';
    const tracking=getAttribution();
    const eventId=crypto.randomUUID?.()||('olivas-'+Date.now()+'-'+Math.random().toString(36).slice(2));
    const payload={source:'olivas-nichols-funnel',service_type:'commercial',event_id:eventId,answers,contact:{name:data.name.trim(),company:String(data.company||'').trim(),phone:data.phone.trim(),email:data.email.trim(),address:data.address.trim(),city:data.city.trim(),state:'CA',zip:data.zip.trim(),notes:data.notes.trim()},consent:{smsUpdates:data.smsUpdates==='on',smsMarketing:data.smsMarketing==='on'},tracking,website:data.website||''};
    try{
      const response=await fetch('/api/lead',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
      const result=await response.json().catch(()=>({}));
      if(!response.ok||result.ok!==true)throw new Error(result.message||'We could not send your request. Please try again or use our scheduling page below.');
      submitted=true;track('Lead',{},eventId);byId('wizard').hidden=true;byId('success').hidden=false;byId('commercial-calendar').src=byId('schedule-link').href;track('CalendarViewed');
    }catch(err){error.textContent=err.message||'Please try again or book directly using the link below.';error.hidden=false;byId('booking-fallback').hidden=false;}
    finally{submitting=false;if(!submitted){submit.disabled=false;submit.textContent='Continue to scheduling →';}}
  });
  render();
})();
