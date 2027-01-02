const languageSelect=document.querySelector("#language-select");
const copy={
  en:{
    title:"Referral slip — Bilharzia Watch",brandSubtitle:"COMMUNITY HEALTH GUIDE",language:"Language",choose:"Choose language",
    home:"Home",tools:"Tools",activity:"Activity advice",triage:"Risk triage",referral:"Referral slip",followup:"Follow-up",
    back:"← Back to Bilharzia Watch",eyebrow:"Clinic connection",heading:"One-page referral slip",slip:"Referral slip",
    patient:"Patient / case ID",date:"Date",priority:"Priority",test:"Tests to discuss",lab:"Lab result",
    negative:"Negative",positive:"Positive",pending:"Pending",notes:"Clinical notes / follow-up plan",
    workerSignature:"Referring worker signature",clinicSignature:"Clinic result / signature",print:"Print referral slip",
    green:"Green",yellow:"Yellow",red:"Red",
    greenTest:"Discuss whether testing is appropriate with a qualified health worker.",
    yellowTest:"Discuss urine laboratory examination for S. haematobium and stool examination where indicated.",
    redTest:"Discuss urine examination and stool testing as clinically indicated. The health worker chooses the tests."
  },
  ha:{
    title:"Takardar tura — Bilharzia Watch",brandSubtitle:"BAYANIN LAFIYAR AL'UMMA",language:"Harshe",choose:"Zaɓi harshe",
    home:"Farko",tools:"Kayan aiki",activity:"Shawarar ayyuka",triage:"Gano fifiko",referral:"Takardar tura",followup:"Bibiyar bayan",
    back:"← Koma zuwa Bilharzia Watch",eyebrow:"Haɗa majiyyaci da asibiti",heading:"Takardar tura mai shafi ɗaya",slip:"Takardar tura",
    patient:"Lambar majiyyaci / shari'a",date:"Rana",priority:"Fifiko",test:"Gwaje-gwajen da za a tattauna",lab:"Sakamakon gwaji",
    negative:"Bai fito ba",positive:"Ya fito",pending:"Ana jira",notes:"Bayanan lafiya / shirin bin bayan",
    workerSignature:"Sa hannun ma'aikacin mai tura",clinicSignature:"Sakamako / sa hannun asibiti",print:"Buga takardar tura",
    green:"Kore",yellow:"Rawaya",red:"Ja",
    greenTest:"A tambayi ƙwararren ma'aikacin lafiya ko gwaji ya dace.",
    yellowTest:"A tattauna gwajin fitsari don S. haematobium ko gwajin bayan gida idan ya dace.",
    redTest:"A tattauna gwajin fitsari ko bayan gida idan ya dace. Ma'aikacin lafiya ne ke zaɓar gwajin."
  }
};
let referralData=null;
try{referralData=JSON.parse(sessionStorage.getItem("bilharziaReferral")||"null");}catch{}
function setLanguage(language){
  const text=copy[language]||copy.en;
  document.documentElement.lang=language;
  document.title=text.title;
  languageSelect.value=language;
  languageSelect.setAttribute("aria-label",text.choose);
  document.querySelector("#brand-subtitle").textContent=text.brandSubtitle;
  document.querySelectorAll("[data-i18n]").forEach(element=>{const value=text[element.dataset.i18n];if(value)element.textContent=value;});
  if(referralData){
    document.querySelector("#referral-priority").value=text[referralData.level.toLowerCase()]||referralData.level;
    document.querySelector("#referral-test").value=text[referralData.testKey]||referralData.test||"";
  }
}
languageSelect.addEventListener("change",()=>{window.bilharziaLanguage.set(languageSelect.value);setLanguage(languageSelect.value);});
setLanguage(window.bilharziaLanguage.get());
document.querySelector("#referral-date").value=new Date().toISOString().slice(0,10);
if(referralData){
  document.querySelector("#referral-id").value=referralData.id||"";
}
document.querySelector("#print-referral").addEventListener("click",()=>window.print());
