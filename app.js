const form = document.querySelector("#screen-form");
const waterDetails = document.querySelector("#water-details");
const result = document.querySelector("#screen-result");
const resultTitle = document.querySelector("#screen-title");
const resultCopy = document.querySelector("#screen-copy");
const resultAlert = document.querySelector("#screen-alert");
const saveButton = document.querySelector("#save-record");
const printButton = document.querySelector("#print-referral");
const recordsBody = document.querySelector("#records-body");
const recordsTable = document.querySelector("#records-table");
const emptyRecords = document.querySelector("#empty-records");
const STORAGE_KEY = "bilharzia-watch-screening-v1";
let currentAssessment = null;
let records = loadRecords();

function loadRecords() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
function persistRecords() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    return true;
  } catch {
    notify("Could not save. Check available browser storage.");
    return false;
  }
}
function notify(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.remove("hidden");
  window.setTimeout(() => toast.classList.add("hidden"), 2600);
}
function selected(name) {
  return form.querySelector(`input[name="${name}"]:checked`)?.value || "";
}
function checkedValues(name) {
  return [...form.querySelectorAll(`input[name="${name}"]:checked`)].map((item) => item.value);
}
function newCaseCode() {
  return "BW-" + Date.now().toString().slice(-7);
}
function setNewVisit() {
  document.querySelector("#case-ref").value = newCaseCode();
  document.querySelector("#visit-date").value = new Date().toISOString().slice(0, 10);
}
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}
function renderRecords() {
  document.querySelector("#total-count").textContent = records.length;
  document.querySelector("#pending-count").textContent = records.filter((item) => item.status === "Pending").length;
  document.querySelector("#closed-count").textContent = records.filter((item) => item.status === "Closed").length;
  emptyRecords.classList.toggle("hidden", records.length > 0);
  recordsTable.classList.toggle("hidden", records.length === 0);
  recordsBody.innerHTML = records.slice().reverse().map((item) => `
    <tr>
      <td><strong>${escapeHtml(item.code)}</strong><small>${escapeHtml(item.community || "Community not recorded")}</small></td>
      <td>${escapeHtml(item.date)}</td>
      <td>${escapeHtml(item.outcome)}</td>
      <td><select class="status-select" data-code="${escapeHtml(item.code)}" aria-label="Follow-up status for ${escapeHtml(item.code)}">
        <option ${item.status === "Pending" ? "selected" : ""}>Pending</option>
        <option ${item.status === "Clinic visit reported" ? "selected" : ""}>Clinic visit reported</option>
        <option ${item.status === "Testing reported" ? "selected" : ""}>Testing reported</option>
        <option ${item.status === "Closed" ? "selected" : ""}>Closed</option>
      </select></td>
    </tr>`).join("");
}
function getAssessment() {
  const water = selected("water");
  const area = water === "yes" ? selected("area") : "not applicable";
  const symptoms = checkedValues("symptom");
  const prevention = checkedValues("prevention");
  const sources = checkedValues("source");
  const symptomFlag = symptoms.some((item) => ["Blood in urine", "Blood in stool", "Abdominal pain", "Diarrhoea", "Other persistent concern"].includes(item));
  let outcome, guidance, alert;
  if (symptomFlag) {
    outcome = "Health facility assessment advised";
    guidance = "Arrange assessment by a qualified health worker. Report the symptoms and any freshwater contact. The health facility can decide whether urine or stool testing, or another assessment, is appropriate.";
    alert = "Symptoms alone do not confirm bilharzia. Do not start treatment based on this checklist. Seek urgent care if the person is severely unwell or has heavy bleeding.";
  } else if (water === "yes" && area === "yes") {
    outcome = "Discuss exposure and testing";
    guidance = "Freshwater skin contact was reported in an area identified as having transmission. Refer the person to a qualified health worker or authorised local programme for advice on assessment and testing, even if no symptoms were reported.";
    alert = "This is an exposure-based next step, not a diagnosis. Avoid further contact with potentially unsafe freshwater.";
  } else if (water === "yes" && area === "unsure") {
    outcome = "Clarify local exposure risk";
    guidance = "Freshwater contact was reported, but local transmission status is unknown. Ask the local health team to clarify the water source risk and whether assessment is recommended.";
    alert = "Do not guess the local risk or label the person infected. Avoid further contact with water that may be unsafe.";
  } else if (water === "unsure") {
    outcome = "Clarify exposure history";
    guidance = "The exposure history is uncertain. Clarify whether skin contact with freshwater occurred and ask a health worker for advice if exposure may have happened in an affected area.";
    alert = "The checklist cannot establish exposure from an unsure answer.";
  } else {
    outcome = "Prevention guidance";
    guidance = "No recent freshwater skin contact was reported. Share the prevention guidance and advise the person to seek health advice if symptoms develop or another concern arises.";
    alert = "This checklist cannot rule out infection or other causes of symptoms.";
  }
  if (symptoms.includes("Unsure / not discussed")) {
    guidance += " Symptoms were not fully established; complete the discussion with a qualified health worker if there is any concern.";
  }
  return {
    code: document.querySelector("#case-ref").value,
    date: document.querySelector("#visit-date").value,
    ageBand: document.querySelector("#age-band").value,
    community: document.querySelector("#community").value.trim(),
    water, area, sources, symptoms, prevention, outcome, guidance, alert
  };
}
function showAssessment(assessment) {
  currentAssessment = assessment;
  resultTitle.textContent = assessment.outcome;
  resultCopy.textContent = assessment.guidance;
  resultAlert.textContent = assessment.alert;
  resultAlert.classList.toggle("red", assessment.symptoms.some((item) => item === "Blood in urine" || item === "Blood in stool"));
  result.classList.remove("hidden");
  result.scrollIntoView({ behavior: "smooth", block: "nearest" });
}
function printSummary() {
  if (!currentAssessment) return;
  const item = currentAssessment;
  const printArea = document.querySelector("#print-area");
  printArea.innerHTML = `
    <h1>Bilharzia Watch — Referral Summary</h1>
    <p><strong>Case reference:</strong> ${escapeHtml(item.code)}</p>
    <p><strong>Visit date:</strong> ${escapeHtml(item.date)}</p>
    <p><strong>Age group:</strong> ${escapeHtml(item.ageBand || "Not recorded")}</p>
    <p><strong>Community / ward:</strong> ${escapeHtml(item.community || "Not recorded")}</p>
    <hr><h2>Screening notes</h2>
    <p><strong>Freshwater skin contact:</strong> ${escapeHtml(item.water)}</p>
    <p><strong>Local transmission status:</strong> ${escapeHtml(item.area)}</p>
    <p><strong>Water source:</strong> ${escapeHtml(item.sources.join(", ") || "Not recorded")}</p>
    <p><strong>Reported signs / symptoms:</strong> ${escapeHtml(item.symptoms.join(", ") || "Not recorded")}</p>
    <h2>Suggested next step</h2><p><strong>${escapeHtml(item.outcome)}</strong></p><p>${escapeHtml(item.guidance)}</p>
    <p><strong>Important:</strong> This summary is not a diagnosis or laboratory result. Assessment and testing decisions belong to a qualified health worker.</p>
    <p class="print-foot">Generated by Bilharzia Watch · Offline community health support tool</p>`;
  printArea.classList.remove("hidden");
  window.print();
  printArea.classList.add("hidden");
}
form.addEventListener("change", (event) => {
  if (event.target.name === "water") {
    const showDetails = selected("water") === "yes";
    waterDetails.classList.toggle("hidden", !showDetails);
    if (!showDetails) {
      form.querySelectorAll('input[name="area"], input[name="source"]').forEach((input) => {
        input.checked = false;
      });
    }
  }
  if (event.target.name === "symptom" && event.target.value === "No symptoms reported" && event.target.checked) {
    form.querySelectorAll('input[name="symptom"]').forEach((input) => {
      if (input.value !== "No symptoms reported") input.checked = false;
    });
  } else if (event.target.name === "symptom" && event.target.value !== "No symptoms reported" && event.target.checked) {
    form.querySelector('input[name="symptom"][value="No symptoms reported"]').checked = false;
  }
});
form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const water = selected("water");
  if (water === "yes" && !selected("area")) {
    notify("Please complete the local transmission question, or choose “Not sure”.");
    waterDetails.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }
  showAssessment(getAssessment());
});
form.addEventListener("reset", () => {
  window.setTimeout(() => {
    waterDetails.classList.add("hidden");
    result.classList.add("hidden");
    currentAssessment = null;
    setNewVisit();
  }, 0);
});
saveButton.addEventListener("click", () => {
  if (!currentAssessment) return;
  if (records.some((item) => item.code === currentAssessment.code)) {
    notify("This case has already been saved.");
    return;
  }
  records.push({ ...currentAssessment, status: currentAssessment.outcome === "Prevention guidance" ? "Closed" : "Pending" });
  if (persistRecords()) {
    renderRecords();
    notify("Screening record saved on this device.");
    setNewVisit();
  }
});
printButton.addEventListener("click", printSummary);
recordsBody.addEventListener("change", (event) => {
  if (!event.target.matches(".status-select")) return;
  const item = records.find((record) => record.code === event.target.dataset.code);
  if (!item) return;
  item.status = event.target.value;
  if (persistRecords()) renderRecords();
});
document.querySelector("#export-records").addEventListener("click", () => {
  if (!records.length) {
    notify("There are no records to export yet.");
    return;
  }
  const columns = ["code", "date", "ageBand", "community", "water", "area", "sources", "symptoms", "prevention", "outcome", "status"];
  const csvCell = (value) => '"' + String(Array.isArray(value) ? value.join("; ") : value ?? "").replace(/"/g, '""') + '"';
  const csv = [columns.join(","), ...records.map((item) => columns.map((key) => csvCell(item[key])).join(","))].join("\r\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "bilharzia-watch-screening-records.csv";
  link.click();
  URL.revokeObjectURL(url);
});
document.querySelector("#year").textContent = new Date().getFullYear();
setNewVisit();
renderRecords();
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => notify("Offline mode could not be enabled on this visit."));
  });
}
