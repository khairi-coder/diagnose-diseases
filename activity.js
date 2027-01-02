const copy = {
  en: {
    title: "Activity prevention advice — Bilharzia Watch",
    brandSubtitle: "COMMUNITY HEALTH GUIDE",
    language: "Language",
    choose: "Choose language",
    offline: "Works offline",
    back: "← Back to Bilharzia Watch",
    nav: { home:"Home",tools:"Tools",activity:"Activity advice",triage:"Risk triage",referral:"Referral slip",followup:"Follow-up" },
    eyebrow: "Advice for real-life water activities",
    heading: "Choose an activity for practical prevention ideas",
    intro: "Advice is general and does not label a person or water source as safe or unsafe. Follow up-to-date local health guidance.",
    label: "Which activity involves water?",
    chooseActivity: "Choose an activity",
    farming: "Farming or irrigation",
    washing: "Washing clothes or household items",
    swimming: "Swimming or bathing",
    fishing: "Fishing",
    other: "Another activity",
    hint: "If avoiding water contact is not realistic, ask a local health worker about options that fit your situation. No time of day or protective habit guarantees safety.",
    advice: {
      farming: "For field work, reduce bare-skin contact with irrigation water where feasible. Ask local health staff about practical alternatives for the task. Do not rely on a time of day or equipment as a guarantee.",
      washing: "Use safer water for washing when it is available. If freshwater is the only practical option, ask local health staff about realistic ways to reduce contact.",
      swimming: "In places where transmission may occur, avoid swimming or bathing in freshwater when a safer alternative exists.",
      fishing: "Where feasible, reduce direct skin contact during fishing and ask a local health worker about practical ways to lower exposure.",
      other: "Tell a local health worker what the activity involves and which water source is used. Choose a safer alternative when available."
    }
  },
  ha: {
    title: "Shawarar kariya kan ayyuka — Bilharzia Watch",
    brandSubtitle: "BAYANIN LAFIYAR AL'UMMA",
    language: "Harshe",
    choose: "Zaɓi harshe",
    offline: "Yana aiki ba tare da intanet ba",
    back: "← Koma zuwa Bilharzia Watch",
    nav: { home:"Farko",tools:"Kayan aiki",activity:"Shawarar ayyuka",triage:"Gano fifiko",referral:"Takardar tura",followup:"Bibiyar bayan" },
    eyebrow: "Shawara kan ayyukan yau da kullum da ruwa",
    heading: "Zaɓi aiki domin ganin shawarwarin kariya",
    intro: "Waɗannan shawarwari na gama-gari ne; ba sa tabbatar da cewa mutum ko wurin ruwa yana da aminci ko haɗari. Ku bi sabbin shawarwarin lafiya na yankinku.",
    label: "Wane aiki ne ya shafi ruwa?",
    chooseActivity: "Zaɓi aiki",
    farming: "Noma ko ban-ruwa",
    washing: "Wanke tufafi ko kayan gida",
    swimming: "Yin iyo ko wanka",
    fishing: "Kamun kifi",
    other: "Wani aiki",
    hint: "Idan ba zai yiwu a guji taɓa ruwa ba, ku tambayi ma'aikacin lafiya na yankinku game da hanyoyin da suka dace da halin da kuke ciki.",
    advice: {
      farming: "A aikin gona, ku rage taɓa ruwan ban-ruwa da fatar jiki inda zai yiwu. Ku tambayi ma'aikatan lafiya game da zaɓin da ya dace da aikin.",
      washing: "Ku yi amfani da ruwa mafi aminci don wanki idan akwai. Idan ruwan ƙasa ne kaɗai zaɓi mai yiwuwa, ku tambayi ma'aikatan lafiya hanyoyin rage taɓa ruwan.",
      swimming: "A wuraren da cutar za ta iya yaɗuwa, ku guji yin iyo ko wanka a ruwan ƙasa idan akwai zaɓi mafi aminci.",
      fishing: "Idan zai yiwu, ku rage taɓa ruwa da fata yayin kamun kifi kuma ku tambayi ma'aikacin lafiya hanyoyin rage haɗari.",
      other: "Ku gaya wa ma'aikacin lafiya abin da aikin ya ƙunsa da wurin ruwan da ake amfani da shi. Ku zaɓi wani zaɓi mafi aminci idan akwai."
    }
  }
};

const languageSelect = document.querySelector("#language-select");
const activitySelect = document.querySelector("#activity-select");
const guidance = document.querySelector("#activity-guidance");

function setLanguage(language) {
  const text = copy[language] ? copy[language] : copy.en;
  document.documentElement.lang = language;
  document.title = text.title;
  document.querySelector("#brand-subtitle").textContent = text.brandSubtitle;
  document.querySelector("#activity-language-label").textContent = text.language;
  languageSelect.setAttribute("aria-label", text.choose);
  languageSelect.value = language;
  document.querySelector("#back-link").textContent = text.back;
  document.querySelector("#nav-home").textContent = text.nav.home;
  document.querySelector("#nav-tools").textContent = text.nav.tools;
  document.querySelector("#nav-activity").textContent = text.nav.activity;
  document.querySelector("#nav-triage").textContent = text.nav.triage;
  document.querySelector("#nav-referral").textContent = text.nav.referral;
  document.querySelector("#nav-followup").textContent = text.nav.followup;
  document.querySelector("#activity-eyebrow").textContent = text.eyebrow;
  document.querySelector("#activity-title").textContent = text.heading;
  document.querySelector("#activity-intro").textContent = text.intro;
  document.querySelector("#activity-label").textContent = text.label;
  document.querySelector("#activity-choose").textContent = text.chooseActivity;
  document.querySelector("#activity-farming").textContent = text.farming;
  document.querySelector("#activity-washing").textContent = text.washing;
  document.querySelector("#activity-swimming").textContent = text.swimming;
  document.querySelector("#activity-fishing").textContent = text.fishing;
  document.querySelector("#activity-other").textContent = text.other;
  document.querySelector("#activity-hint").textContent = text.hint;
  if (activitySelect.value) guidance.textContent = text.advice[activitySelect.value];
}

languageSelect.addEventListener("change", () => {
  window.bilharziaLanguage.set(languageSelect.value);
  setLanguage(languageSelect.value);
});
activitySelect.addEventListener("change", () => {
  const language = languageSelect.value;
  guidance.classList.toggle("hidden", !activitySelect.value);
  if (activitySelect.value) guidance.textContent = copy[language].advice[activitySelect.value];
});

setLanguage(window.bilharziaLanguage.get());
