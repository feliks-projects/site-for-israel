import {business,whatsappURL} from './config.js';
import {services,priceText,durationText} from './services.js';
import {translations} from './translations.js';
export const vehicleKeys=['passenger','suv','seven','motorcycle','other'];
export function jerusalemNow(now=new Date()){
 const parts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:business.timezone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(now).map(p=>[p.type,p.value]));
 return {date:`${parts.year}-${parts.month}-${parts.day}`,time:`${parts.hour}:${parts.minute}`};
}
export function validDate(date){if(!/^\d{4}-\d{2}-\d{2}$/.test(date))return false;const d=new Date(date+'T00:00:00Z');return Number.isFinite(+d)&&d.toISOString().slice(0,10)===date;}
export function validate(data,now=new Date()){
 if(!services.some(s=>s.id===data.service))return ['service','invalidService'];
 if(!data.customer.trim())return ['customer','invalidCustomer'];
 if(!vehicleKeys.includes(data.vehicle))return ['vehicle','invalidVehicle'];
 const current=jerusalemNow(now);
 if(!validDate(data.date)||data.date<current.date)return ['date','invalidDate'];
 if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(data.time)||(data.date===current.date&&data.time<=current.time))return ['time','invalidTime'];
 // Reject wall-clock times skipped at a daylight-saving transition.
 const naive=Date.parse(`${data.date}T${data.time}:00Z`);
 const exists=[2,3].some(offset=>{const p=jerusalemNow(new Date(naive-offset*3600000));return p.date===data.date&&p.time===data.time});
 if(!exists)return ['time','invalidTime'];
 return null;
}
export function requestRows(d,l){const t=translations[l],s=services.find(x=>x.id===d.service);if(!s)return [];return [[t.customer,d.customer.trim()],[t.vehicle,t[d.vehicle]],[t.modelField,d.model.trim()],[t.serviceField,s.name[l]],[t.price,priceText(s,l)],[t.estimate,durationText(s,l)],[t.date,d.date.split('-').reverse().join('/')],[t.time,d.time],[t.notesField,d.notes.trim()]].filter(([,v])=>v);}
export function buildMessage(d,l){const t=translations[l];return [t.intro,'',...requestRows(d,l).map(([k,v])=>`${k}: ${v}`),'',t.outro].join('\n');}
export function initBooking(getLang){
 const $=id=>document.getElementById(id),form=$('booking-form'),select=$('service'),vehicle=$('vehicle'),error=$('form-error');let step=1;
 const lang=()=>getLang(),t=()=>translations[lang()];
 const data=()=>Object.fromEntries(['service','customer','vehicle','model','date','time','notes'].map(k=>[k,$(k).value]));
 const clearError=()=>{error.hidden=true;error.textContent='';form.querySelectorAll('[aria-invalid]').forEach(x=>x.removeAttribute('aria-invalid'));};
 function fail([id,key]){clearError();error.textContent=t()[key];error.hidden=false;$(id).setAttribute('aria-invalid','true');$(id).focus();}
 function selected(){const s=services.find(x=>x.id===select.value),box=$('selected-info');box.hidden=!s;box.textContent=s?`${priceText(s,lang())} · ${durationText(s,lang())}`:'';}
 function options(){const old=select.value,oldVehicle=vehicle.value;select.replaceChildren(new Option(t().selectPlaceholder,''),...services.map(s=>new Option(`${s.name[lang()]} — ${priceText(s,lang())} · ${durationText(s,lang())}`,s.id)));select.value=old;vehicle.replaceChildren(new Option(t().vehiclePlaceholder,''),...vehicleKeys.map(k=>new Option(t()[k],k)));vehicle.value=oldVehicle;selected();}
 function refreshSummary(){const d=data(),rows=requestRows(d,lang()),summary=$('summary');summary.replaceChildren();for(const [k,v] of rows){const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=k;dd.textContent=v;dd.dir='auto';summary.append(dt,dd);}const message=buildMessage(d,lang());$('message').value=message;const url=whatsappURL(business.whatsapp,message),link=$('whatsapp');link.hidden=!url;if(url)link.href=url;else link.removeAttribute('href');$('mode-note').textContent=url?t().handoff:t().demo;$('copy-status').textContent='';}
 function show(n,focus=true){step=n;clearError();$('date').min=jerusalemNow().date;form.querySelectorAll('[data-panel]').forEach(p=>p.hidden=+p.dataset.panel!==n);document.querySelectorAll('[data-step-ind]').forEach(p=>{if(+p.dataset.stepInd===n)p.setAttribute('aria-current','step');else p.removeAttribute('aria-current');});$('back').hidden=n===1;$('next').hidden=n===3;$('next').querySelector('[data-t]').textContent=n===2?t().reviewRequest:t().continue;if(n===3)refreshSummary();if(focus){const h=form.querySelector(`[data-panel="${n}"] h3`);h.tabIndex=-1;h.focus({preventScroll:true});}}
 function advance(){if(step===1){if(!services.some(s=>s.id===select.value))return fail(['service','invalidService']);show(2);}else if(step===2){const issue=validate(data());if(issue)return fail(issue);show(3);}}
 form.addEventListener('submit',e=>{e.preventDefault();advance();});$('next').addEventListener('click',advance);$('back').addEventListener('click',()=>show(step-1));select.addEventListener('change',()=>{selected();clearError();});form.addEventListener('input',clearError);
 $('whatsapp').addEventListener('click',e=>{const issue=validate(data());if(issue){e.preventDefault();show(2);fail(issue);return;}const url=whatsappURL(business.whatsapp,buildMessage(data(),lang()));if(!url)e.preventDefault();else $('whatsapp').href=url;});
 $('copy').addEventListener('click',async()=>{const text=$('message').value;let ok=false;try{if(navigator.clipboard){await navigator.clipboard.writeText(text);ok=true;}}catch{}if(!ok){$('message').focus();$('message').select();try{ok=document.execCommand('copy');}catch{}}$('copy-status').textContent=ok?t().copied:t().copyFail;});
 $('new-request').addEventListener('click',()=>{form.reset();selected();$('message').value='';$('summary').replaceChildren();$('whatsapp').removeAttribute('href');$('whatsapp').hidden=true;$('copy-status').textContent='';show(1);});
 options();show(1,false);
 return {localize(){options();show(step,false);},preselect(id){if(services.some(s=>s.id===id)){select.value=id;selected();show(1,false);select.focus({preventScroll:true});}},};
}
