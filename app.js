const form = document.querySelector("#risk-form");
const result = document.querySelector("#result");
const resultTitle = document.querySelector("#result-title");
const resultText = document.querySelector("#result-text");
const alertBox = document.querySelector("#result-alert");
const resetBtn = document.querySelector("#reset-btn");
const shareBtn = document.querySelector("#share-btn");
const toast = document.querySelector("#toast");
let lastSummary = "";

function notify(message) {
  toast.textContent = message;
  toast.classList.remove("hidden");
  window.setTimeout(() => toast.classList.add("hidden"), 2600);
}

function selected(name) {
  return form.querySelector(`input[name="${name}"]:checked`)?.value || "unanswered";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const water = selected("water");
  const area = selected("recent");
  const blood = selected("blood");
  const other = selected("other");

  const symptomsReported = blood === "yes" || other === "yes";
  const symptomsUnclear = blood === "unsure" || other === "unsure";

  let title;
  let message;
  let alert;
  let urgent = false;

  if (symptomsReported) {
    title = "Please seek a health assessment";
    message = "Blood in urine or stool, or ongoing symptoms that concern you, should be assessed by a qualified health worker. Tell them about any freshwater contact and when it happened. A health facility can assess you and arrange appropriate tests.";
    alert = "This guide cannot diagnose the cause of symptoms. Do not start medicines based on this result. Seek urgent medical care if you feel severely unwell or have heavy bleeding.";
    urgent = true;
  } else if (water === "yes" && area === "yes") {
    title = "Possible exposure — ask a health worker";
    message = "You reported freshwater contact in an area where bilharzia may occur. Infection is possible even if you feel well. A health worker can advise whether testing or an authorised local screening programme is appropriate.";
    alert = "This is an exposure reminder, not a diagnosis. Avoid further contact with potentially unsafe freshwater.";
  } else if (water === "yes" && area === "unsure") {
    title = "Your exposure needs clarification";
    message = "You reported freshwater contact, but the local bilharzia risk is unclear. Ask a health worker or local public-health team whether the water source is in an affected area and whether assessment is recommended.";
    alert = "Do not assume the water was safe or that you are infected. Avoid further contact with water that may be unsafe.";
  } else if (water === "yes" && area === "no") {
    title = "No known local risk was reported";
    message = "You reported freshwater contact but indicated that the area is not known to have bilharzia. This short guide cannot verify local transmission or rule out infection. If you are unsure about the source or remain concerned, ask a health worker.";
    alert = "Avoid freshwater sources that may be contaminated, and follow local public-health advice.";
  } else if (water === "unsure") {
    title = "Your freshwater exposure is uncertain";
    message = "Your answers do not establish whether skin contact with freshwater occurred. If contact may have happened, especially in an area where bilharzia occurs, ask a health worker whether you need assessment.";
    alert = "This tool cannot determine exposure from an uncertain answer. Avoid further contact with potentially unsafe freshwater.";
  } else {
    title = "No freshwater contact reported";
    message = "You answered that you have not had recent skin contact with freshwater. This means the exposure questions did not identify a recent freshwater exposure. The guide cannot rule out every cause of symptoms or every possible risk.";
    alert = "If you develop symptoms or have another concern, speak with a qualified health worker.";
  }

  if (symptomsUnclear && !symptomsReported) {
    message += " You also marked at least one symptom question as unsure; if you are concerned about a symptom, get advice from a health worker.";
  }

  resultTitle.textContent = title;
  resultText.textContent = message;
  alertBox.textContent = alert;
  alertBox.classList.toggle("red", urgent);
  result.classList.remove("hidden");

  lastSummary = `${title}\n${message}\n${alert}`;
  result.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

resetBtn.addEventListener("click", () => {
  form.reset();
  result.classList.add("hidden");
  lastSummary = "";
});

shareBtn.addEventListener("click", async () => {
  if (!lastSummary) return;

  try {
    if (navigator.share) {
      await navigator.share({ title: "Bilharzia Watch — health guidance", text: lastSummary });
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(lastSummary);
      notify("Summary copied.");
    } else {
      notify("Sharing is not available on this browser.");
    }
  } catch (error) {
    if (error.name !== "AbortError") notify("Could not share right now.");
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      notify("Offline mode could not be enabled on this visit.");
    });
  });
}
