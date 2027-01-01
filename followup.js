const key="bilharzia-watch-followups-v1";
let records=[];
try{const stored=JSON.parse(localStorage.getItem(key)||"[]");records=Array.isArray(stored)?stored:[];}catch{}
const escapeHtml=(value)=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const escapeCsv=(value)=>'"'+String(value??"").replace(/"/g,'""')+'"';
function render(){document.querySelector("#followup-body").innerHTML=records.map((record,index)=>`<tr><td>${escapeHtml(record.id)}</td><td>${escapeHtml(record.status)}</td><td>${escapeHtml(record.date)}</td><td>${escapeHtml(record.note)}</td><td><button class="remove-record" type="button" data-index="${index}" aria-label="Remove record">×</button></td></tr>`).join("");}
function save(){try{localStorage.setItem(key,JSON.stringify(records));return true;}catch{return false;}}
document.querySelector("#followup-date").value=new Date().toISOString().slice(0,10);
document.querySelector("#add-followup").addEventListener("click",()=>{const id=document.querySelector("#followup-id").value.trim();const date=document.querySelector("#followup-date").value;if(!id||!date)return;records.push({id,status:document.querySelector("#followup-status").value,date,note:document.querySelector("#followup-note").value.trim()});if(save()){render();document.querySelector("#followup-id").value="";document.querySelector("#followup-note").value="";}});
document.querySelector("#followup-body").addEventListener("click",(event)=>{const button=event.target.closest(".remove-record");if(!button)return;records.splice(Number(button.dataset.index),1);if(save())render();});
document.querySelector("#clear-followups").addEventListener("click",()=>{if(records.length&&confirm("Clear all follow-up records stored on this device?")){records=[];save();render();}});
document.querySelector("#export-csv").addEventListener("click",()=>{const rows=[["Case ID","Status","Update date","Short note"],...records.map(r=>[r.id,r.status,r.date,r.note])];const blob=new Blob([rows.map(row=>row.map(escapeCsv).join(",")).join("\n")],{type:"text/csv;charset=utf-8"});const url=URL.createObjectURL(blob);const link=document.createElement("a");link.href=url;link.download="bilharzia-follow-up.csv";link.click();URL.revokeObjectURL(url);});
render();
