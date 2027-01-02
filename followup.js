const key="bilharzia-watch-followups-v1";
const languageSelect=document.querySelector("#language-select");
const copy={
  en:{
    title:"Follow-up tracker — Bilharzia Watch",brandSubtitle:"COMMUNITY HEALTH GUIDE",language:"Language",choose:"Choose language",
    home:"Home",tools:"Tools",activity:"Activity advice",triage:"Risk triage",referral:"Referral slip",followup:"Follow-up",
    back:"← Back to Bilharzia Watch",eyebrow:"Offline care coordination",heading:"Follow-up tracker",
    intro:"Records stay in this browser on this device. Use only the minimum necessary ID and clear records when no longer needed.",
    caseId:"Case ID",status:"Status",date:"Update date",note:"Short note",screened:"Screened",referred:"Referred",
    tested:"Tested",treatment:"Treatment discussed",closed:"Closed",save:"Save update",export:"Export CSV",
    clear:"Clear all",remove:"Remove record",confirm:"Clear all follow-up records stored on this device?"
  },
  ha:{
    title:"Bibiyar bayan — Bilharzia Watch",brandSubtitle:"BAYANIN LAFIYAR AL'UMMA",language:"Harshe",choose:"Zaɓi harshe",
    home:"Farko",tools:"Kayan aiki",activity:"Shawarar ayyuka",triage:"Gano fifiko",referral:"Takardar tura",followup:"Bibiyar bayan",
    back:"← Koma zuwa Bilharzia Watch",eyebrow:"Bibiyar kulawa ba tare da intanet ba",heading:"Jerin bin bayan majiyyaci",
    intro:"Ana adana bayanai a wannan burauza da na'urar. Ku yi amfani da lamba mafi ƙaranci kuma ku share bayanai idan ba sa buƙata.",
    caseId:"Lambar shari'a",status:"Halaye",date:"Ranar sabuntawa",note:"Taƙaitaccen bayani",screened:"An tantance",referred:"An tura",
    tested:"An gwada",treatment:"An tattauna jiyya",closed:"An rufe",save:"Ajiye sabuntawa",export:"Fitar da CSV",
    clear:"Share duka",remove:"Cire bayanin",confirm:"A share duk bayanan bin bayan da aka adana a wannan na'urar?"
  }
};
let records=[];
try{const stored=JSON.parse(localStorage.getItem(key)||"[]");records=Array.isArray(stored)?stored:[];}catch{}
function setLanguage(language){
  const text=copy[language]||copy.en;
  document.documentElement.lang=language;
  document.title=text.title;
  languageSelect.value=language;
  languageSelect.setAttribute("aria-label",text.choose);
  document.querySelector("#brand-subtitle").textContent=text.brandSubtitle;
  document.querySelectorAll("[data-i18n]").forEach(element=>{const value=text[element.dataset.i18n];if(value)element.textContent=value;});
  render();
}
languageSelect.addEventListener("change",()=>{
  window.bilharziaLanguage.set(languageSelect.value);
  setLanguage(languageSelect.value);
});
const escapeHtml=(value)=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const escapeCsv=(value)=>'"'+String(value??"").replace(/"/g,'""')+'"';
function render(){
  const text=copy[document.documentElement.lang]||copy.en;
  document.querySelector("#followup-body").innerHTML=records.map((record,index)=>{
    const statusKey={Screened:"screened",Referred:"referred",Tested:"tested","Treatment discussed":"treatment",Closed:"closed"}[record.status];
    return `<tr><td>${escapeHtml(record.id)}</td><td>${escapeHtml(text[statusKey]||record.status)}</td><td>${escapeHtml(record.date)}</td><td>${escapeHtml(record.note)}</td><td><button class="remove-record" type="button" data-index="${index}" aria-label="${escapeHtml(text.remove)}">×</button></td></tr>`;
  }).join("");
}
function save(){try{localStorage.setItem(key,JSON.stringify(records));return true;}catch{return false;}}
document.querySelector("#followup-date").value=new Date().toISOString().slice(0,10);
document.querySelector("#add-followup").addEventListener("click",()=>{
  const id=document.querySelector("#followup-id").value.trim();
  const date=document.querySelector("#followup-date").value;
  if(!id||!date){document.querySelector("#followup-form").reportValidity();return;}
  records.push({id,status:document.querySelector("#followup-status").value,date,note:document.querySelector("#followup-note").value.trim()});
  if(save()){render();document.querySelector("#followup-id").value="";document.querySelector("#followup-note").value="";}
});
document.querySelector("#followup-body").addEventListener("click",(event)=>{
  const button=event.target.closest(".remove-record");if(!button)return;
  records.splice(Number(button.dataset.index),1);if(save())render();
});
document.querySelector("#clear-followups").addEventListener("click",()=>{
  const text=copy[document.documentElement.lang]||copy.en;
  if(records.length&&confirm(text.confirm)){records=[];if(save())render();}
});
document.querySelector("#export-csv").addEventListener("click",()=>{
  const text=copy[document.documentElement.lang]||copy.en;
  const headers=[text.caseId,text.status,text.date,text.note];
  const rows=[headers,...records.map(record=>[record.id,text[{Screened:"screened",Referred:"referred",Tested:"tested","Treatment discussed":"treatment",Closed:"closed"}[record.status]]||record.status,record.date,record.note])];
  const blob=new Blob([rows.map(row=>row.map(escapeCsv).join(",")).join("\n")],{type:"text/csv;charset=utf-8"});
  const url=URL.createObjectURL(blob);const link=document.createElement("a");link.href=url;link.download="bilharzia-follow-up.csv";link.click();URL.revokeObjectURL(url);
});
setLanguage(window.bilharziaLanguage.get());
