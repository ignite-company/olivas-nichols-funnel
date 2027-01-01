// Configure OLIVAS_LEAD_WEBHOOK_URL in Vercel using the client's own production CRM webhook.
module.exports = async function handler(req,res){
  res.setHeader('Cache-Control','no-store');
  if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).json({ok:false,message:'Method not allowed.'});}
  let body=req.body;
  if(typeof body==='string'){try{body=JSON.parse(body);}catch{return res.status(400).json({ok:false,message:'Invalid request.'});}}
  if(!body||typeof body!=='object'||JSON.stringify(body).length>18000||body.website)return res.status(400).json({ok:false,message:'Invalid request.'});
  const {contact:c,answers:a,consent,tracking}=body;
  const allowed={"inspection_type":["buying","leasing","occupied","other"],"property_type":["retail","office","warehouse","restaurant","mixed_use","other"],"property_size":["under_2500","2500_4999","5000_9999","10000_plus","unknown"],"timeline":["urgent","week","two_weeks","month","exploring"]};
  const string=(v,max)=>typeof v==='string'&&v.trim().length>0&&v.length<=max;
  if(!c||!a||!Object.entries(allowed).every(([k,values])=>values.includes(a[k]?.value)&&string(a[k]?.label,100))||!string(c.name,120)||!string(c.phone,24)||c.phone.replace(/\D/g,'').length<10||!string(c.email,254)||!/^\S+@\S+\.\S+$/.test(c.email)||!string(c.address,200)||!string(c.city,100)||!/^\d{5}(-\d{4})?$/.test(c.zip))return res.status(400).json({ok:false,message:'Please complete all required information.'});
  const attributionFields=['utm_source','utm_medium','utm_campaign','utm_term','utm_content','utm_id','campaign_id','adset_id','ad_id','campaign_name','adset_name','ad_name','placement','site_source_name','fbclid','gclid','fbp','fbc','landing_path','referrer'];
  const attribution=Object.fromEntries(attributionFields.filter(key=>typeof tracking?.[key]==='string').map(key=>[key,tracking[key].slice(0,500)]));
  const eventId=typeof body.event_id==='string'&&/^[a-zA-Z0-9_-]{1,100}$/.test(body.event_id)?body.event_id:null;
  const names=c.name.trim().split(/\s+/);
  const answerLabels=Object.fromEntries(Object.keys(allowed).map(key=>[key,a[key].label]));
  const url=process.env.OLIVAS_LEAD_WEBHOOK_URL;
  if(!url)return res.status(503).json({ok:false,message:'Online requests are not available right now. Please use our official scheduling page below or call (951) 987-1203.'});
  try{
    const response=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({source:'olivas-nichols-funnel',service_type:'commercial',answers:a,contact:{name:c.name,company:typeof c.company==='string'?c.company.slice(0,120):'',phone:c.phone,email:c.email,address:c.address,city:c.city,state:'CA',zip:c.zip,notes:typeof c.notes==='string'?c.notes.slice(0,1500):''},consent:{smsUpdates:consent?.smsUpdates===true,smsMarketing:consent?.smsMarketing===true},tracking:attribution,...attribution,...answerLabels,event_id:eventId,lead_status:'new',company_name:typeof c.company==='string'?c.company.slice(0,120):'',name:c.name,first_name:names[0],last_name:names.slice(1).join(' '),email:c.email,phone:c.phone,address:c.address,city:c.city,state:'CA',zip:c.zip,sms_updates:consent?.smsUpdates===true,sms_marketing:consent?.smsMarketing===true,submittedAt:new Date().toISOString()}),signal:AbortSignal.timeout(10000)});
    if(!response.ok)throw new Error('Webhook delivery failed');
    return res.status(200).json({ok:true});
  }catch{return res.status(502).json({ok:false,message:'We could not send your request. Please try again or use our official scheduling page below.'});}
};
