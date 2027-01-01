const languageSelect = document.querySelector("#language-select");
const copy = {
  en: {
    title:"Risk triage — Bilharzia Watch", language:"Language", choose:"Choose language",
    back:"← Back to Bilharzia Watch", eyebrow:"Field screening support", heading:"Risk triage engine",
    intro:"Educational priority only—not a diagnosis. A qualified health worker decides whether to test or treat.",
    id:"Case or patient ID", age:"Age in years", proximity:"Proximity to dam or river", habit:"Main water-contact habit",
    symptoms:"Symptoms or warning signs", treatment:"Past Praziquantel treatment", chooseOption:"Choose",
    calculate:"Calculate priority", clear:"Clear", priority:"Priority",
    safety:"This is not a diagnosis. The health worker decides whether to test or treat.",
    use:"Use for referral slip"
  },
  ha: {
    title:"Gano fifiko — Bilharzia Watch", language:"Harshe", choose:"Zaɓi harshe",
    back:"← Koma zuwa Bilharzia Watch", eyebrow:"Taimakon tantancewa a wurin aiki", heading:"Na'urar gano fifikon haɗari",
    intro:"Fifiko na ilimi ne kawai, ba ganewar cuta ba. Ƙwararren ma'aikacin lafiya ne ke yanke shawarar gwaji ko jiyya.",
    id:"Lambar shari'a ko majiyyaci", age:"Shekaru", proximity:"Nisan daji ko kogin", habit:"Babban hanyar taɓa ruwa",
    symptoms:"Alamomi ko abubuwan damuwa", treatment:"An taɓa a yi wa majiyyaci Praziquantel?", chooseOption:"Zaɓa",
    calculate:"Gano fifiko", clear:"Share", priority:"Fifiko",
    safety:"Wannan ba ganewar cuta ba ce. Ma'aikacin lafiya ne ke yanke shawarar gwaji ko jiyya.",
    use:"Yi amfani da takardar tura"
  }
};
function setLanguage(language) {
  const text = copy[language] || copy.en;
  document.documentElement.lang = language;
  document.title = text.title;
  document.querySelector("#language-label").textContent=text.language;
  languageSelect.setAttribute("aria-label",text.choose);
  languageSelect.value=language;
  document.querySelector(".back-link").textContent=text.back;
  document.querySelector("#eyebrow").textContent=text.eyebrow;
  document.querySelector("#title").textContent=text.heading;
  document.querySelector("#intro").textContent=text.intro;
  document.querySelector("#id-label").textContent=text.id;
  document.querySelector("#age-label").textContent=text.age;
  document.querySelector("#proximity-label").textContent=text.proximity;
  document.querySelector("#habit-label").textContent=text.habit;
  document.querySelector("#symptoms-label").textContent=text.symptoms;
  document.querySelector("#treatment-label").textContent=text.treatment;
  ["choose1","choose2","choose3","choose4"].forEach(id=>document.querySelector("#"+id).textContent=text.chooseOption);
  document.querySelector("#calculate").textContent=text.calculate;
  document.querySelector("#clear").textContent=text.clear;
  document.querySelector("#priority-label").textContent=text.priority;
  document.querySelector("#safety").textContent=text.safety;
  document.querySelector("#to-referral").textContent=text.use;
}
languageSelect.addEventListener("change",()=>setLanguage(languageSelect.value));
setLanguage(navigator.language?.toLowerCase().startsWith("ha")?"ha":"en");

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
  let level="Green";
  let reason="Low reported exposure priority.";
  let test="Discuss whether testing is appropriate with a qualified health worker.";
  if(symptoms==="urgent"){
    level="Red"; reason="Urgent warning signs were reported. Arrange prompt qualified assessment.";
    test="Discuss urine examination and stool testing as clinically indicated. The health worker chooses the tests.";
  }else if(symptoms==="possible"||proximity==="high"||habit==="frequent"||(age<15&&proximity!=="low")||treatment==="never"||treatment==="old"){
    level="Yellow"; reason="Exposure, symptoms or treatment history makes timely qualified assessment appropriate.";
    test="Discuss urine laboratory examination for S. haematobium and stool examination where indicated.";
  }
  latest={id:document.querySelector("#case-id").value.trim(),level,test};
  document.querySelector("#priority").textContent=level;
  document.querySelector("#priority").className="priority-"+level.toLowerCase();
  document.querySelector("#reason").textContent=reason;
  document.querySelector("#test").textContent=test;
  result.classList.remove("hidden");
  result.scrollIntoView({behavior:"smooth",block:"nearest"});
});
document.querySelector("#to-referral").addEventListener("click",()=>{
  if(!latest) return;
  sessionStorage.setItem("bilharziaReferral",JSON.stringify(latest));
  location.href="./referral.html";
});
