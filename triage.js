const languageSelect = document.querySelector("#language-select");
const copy = {
  en: {
    title:"Risk triage — Bilharzia Watch", brandSubtitle:"COMMUNITY HEALTH GUIDE", language:"Language", choose:"Choose language",
    home:"Home", tools:"Tools", activity:"Activity advice", triage:"Risk triage", referral:"Referral slip", followup:"Follow-up",
    back:"← Back to Bilharzia Watch", eyebrow:"Field screening support", heading:"Risk triage engine",
    intro:"Educational priority only—not a diagnosis. A qualified health worker decides whether to test or treat.",
    id:"Case or patient ID", age:"Age in years", proximity:"Proximity to dam or river", habit:"Main water-contact habit",
    symptoms:"Symptoms or warning signs", treatment:"Past Praziquantel treatment", chooseOption:"Choose",
    proximityHigh:"Direct or frequent", proximityMedium:"Nearby or occasional", proximityLow:"Far or unknown",
    habitFrequent:"Farming, fishing or swimming regularly", habitOccasional:"Washing or occasional contact", habitNone:"No known freshwater contact",
    symptomsUrgent:"Blood in urine/stool or severe concern", symptomsPossible:"Pain, diarrhoea or persistent concern", symptomsNone:"None reported or unknown",
    treatmentRecent:"Within the last year", treatmentOld:"More than one year ago or unknown", treatmentNever:"Never / not sure",
    calculate:"Calculate priority", clear:"Clear", priority:"Priority",
    safety:"This is not a diagnosis. The health worker decides whether to test or treat.",
    use:"Use for referral slip", redReason:"Urgent warning signs were reported. Arrange prompt qualified assessment.",
    yellowReason:"Exposure, symptoms or treatment history makes timely qualified assessment appropriate.",
    greenReason:"Low reported exposure priority.",
    redTest:"Discuss urine examination and stool testing as clinically indicated. The health worker chooses the tests.",
    yellowTest:"Discuss urine laboratory examination for S. haematobium and stool examination where indicated.",
    greenTest:"Discuss whether testing is appropriate with a qualified health worker."
  },
  ha: {
    title:"Gano fifiko — Bilharzia Watch", brandSubtitle:"BAYANIN LAFIYAR AL'UMMA", language:"Harshe", choose:"Zaɓi harshe",
    home:"Farko", tools:"Kayan aiki", activity:"Shawarar ayyuka", triage:"Gano fifiko", referral:"Takardar tura", followup:"Bibiyar bayan",
    back:"← Koma zuwa Bilharzia Watch", eyebrow:"Taimakon tantancewa a wurin aiki", heading:"Na'urar gano fifikon haɗari",
    intro:"Fifiko na ilimi ne kawai, ba ganewar cuta ba. Ƙwararren ma'aikacin lafiya ne ke yanke shawarar gwaji ko jiyya.",
    id:"Lambar shari'a ko majiyyaci", age:"Shekaru", proximity:"Kusa da dam ko kogi", habit:"Babban hanyar taɓa ruwa",
    symptoms:"Alamomi ko abubuwan damuwa", treatment:"An taɓa a yi wa majiyyaci Praziquantel?", chooseOption:"Zaɓa",
    proximityHigh:"Kai tsaye ko akai-akai", proximityMedium:"Kusa ko lokaci-lokaci", proximityLow:"Nesa ko ba a sani ba",
    habitFrequent:"Noma, kamun kifi ko iyo akai-akai", habitOccasional:"Wanke-wanke ko taɓa ruwa lokaci-lokaci", habitNone:"Ba a san taɓa ruwan ƙasa ba",
    symptomsUrgent:"Jini a fitsari/bayan gida ko wata matsala mai tsanani", symptomsPossible:"Ciwon ciki, gudawa ko wata matsala mai ci gaba", symptomsNone:"Babu alama ko ba a sani ba",
    treatmentRecent:"A cikin shekara guda", treatmentOld:"Fiye da shekara ɗaya ko ba a sani ba", treatmentNever:"Ba a taɓa yi ba / ba a da tabbas",
    calculate:"Gano fifiko", clear:"Share", priority:"Fifiko",
    safety:"Wannan ba ganewar cuta ba ce. Ma'aikacin lafiya ne ke yanke shawarar gwaji ko jiyya.",
    use:"Yi amfani da takardar tura", redReason:"An bayar da rahoton alamun gaggawa. A shirya tantancewa da ƙwararren ma'aikacin lafiya cikin gaggawa.",
    yellowReason:"Bayyanar cuta, alamomi ko tarihin jiyya na nuna cewa ya dace a nemi tantancewar lafiya cikin lokaci.",
    greenReason:"Rahoton bayyanar cutar a yanzu yana da ƙarami.",
    redTest:"A tattauna gwajin fitsari ko bayan gida idan ya dace da halin majiyyaci. Ma'aikacin lafiya ne ke zaɓar gwajin.",
    yellowTest:"A tattauna gwajin fitsari don S. haematobium ko gwajin bayan gida idan ya dace.",
    greenTest:"A tambayi ƙwararren ma'aikacin lafiya ko gwaji ya dace."
  }
};

function setLanguage(language) {
  const text = copy[language] || copy.en;
  document.documentElement.lang = language;
  document.title = text.title;
  languageSelect.value = language;
  languageSelect.setAttribute("aria-label", text.choose);
  document.querySelector("#brand-subtitle").textContent=text.brandSubtitle;
  const values = {
    "language-label":text.language, "nav-home":text.home, "nav-tools":text.tools, "nav-activity":text.activity,
    "nav-triage":text.triage, "nav-referral":text.referral, "nav-followup":text.followup,
    "eyebrow":text.eyebrow, "title":text.heading, "intro":text.intro, "id-label":text.id, "age-label":text.age,
    "proximity-label":text.proximity, "habit-label":text.habit, "symptoms-label":text.symptoms,
    "treatment-label":text.treatment, "choose1":text.chooseOption, "choose2":text.chooseOption,
    "choose3":text.chooseOption, "choose4":text.chooseOption,
    "proximity-high":text.proximityHigh, "proximity-medium":text.proximityMedium, "proximity-low":text.proximityLow,
    "habit-frequent":text.habitFrequent, "habit-occasional":text.habitOccasional, "habit-none":text.habitNone,
    "symptoms-urgent":text.symptomsUrgent, "symptoms-possible":text.symptomsPossible, "symptoms-none":text.symptomsNone,
    "treatment-recent":text.treatmentRecent, "treatment-old":text.treatmentOld, "treatment-never":text.treatmentNever,
    "calculate":text.calculate, "clear":text.clear, "priority-label":text.priority, "safety":text.safety, "to-referral":text.use
  };
  for (const [id,value] of Object.entries(values)) document.querySelector("#"+id).textContent=value;
  document.querySelector(".back-link").textContent=text.back;
  const result=document.querySelector("#result");
  if(!result.classList.contains("hidden") && latest){
    document.querySelector("#reason").textContent=text[latest.reasonKey];
    document.querySelector("#test").textContent=text[latest.testKey];
    document.querySelector("#priority").textContent=language==="ha"?({Red:"Ja",Yellow:"Rawaya",Green:"Kore"}[latest.level]):latest.level;
  }
}

languageSelect.addEventListener("change",()=>{
  window.bilharziaLanguage.set(languageSelect.value);
  setLanguage(languageSelect.value);
});
setLanguage(window.bilharziaLanguage.get());

const form=document.querySelector("#triage-form");
const result=document.querySelector("#result");
let latest=null;
form.addEventListener("submit",(event)=>{
  event.preventDefault();
  if(!form.reportValidity()) return;
  const age=Number(document.querySelector("#age").value);
  const proximity=document.querySelector("#proximity").value;
  const habit=document.querySelector("#habit").value;
  const symptoms=document.querySelector("#symptoms").value;
  const treatment=document.querySelector("#treatment").value;
  let level="Green", reasonKey="greenReason", testKey="greenTest";
  if(symptoms==="urgent"){
    level="Red"; reasonKey="redReason"; testKey="redTest";
  }else if(symptoms==="possible"||proximity==="high"||habit==="frequent"||(age<15&&proximity!=="low")||treatment==="never"||treatment==="old"){
    level="Yellow"; reasonKey="yellowReason"; testKey="yellowTest";
  }
  latest={id:document.querySelector("#case-id").value.trim(),level,reasonKey,testKey};
  const text=copy[document.documentElement.lang]||copy.en;
  document.querySelector("#priority").textContent=document.documentElement.lang==="ha"?({Red:"Ja",Yellow:"Rawaya",Green:"Kore"}[level]):level;
  document.querySelector("#priority").className="priority-"+level.toLowerCase();
  document.querySelector("#reason").textContent=text[reasonKey];
  document.querySelector("#test").textContent=text[testKey];
  result.classList.remove("hidden");
  result.scrollIntoView({behavior:"smooth",block:"nearest"});
});
document.querySelector("#to-referral").addEventListener("click",()=>{
  if(!latest) return;
  sessionStorage.setItem("bilharziaReferral",JSON.stringify({...latest,language:document.documentElement.lang}));
  location.href="./referral.html";
});
