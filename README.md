# Bilharzia Watch

**A prevention, field-priority and care-navigation prototype for schistosomiasis in rural Kano, Nigeria.**

| | |
|---|---|
| **Track** | Disease Detection & Prevention |
| **Target users** | Community members, community health workers and public-health outreach teams |
| **Languages** | English and Hausa |
| **Platform** | Mobile-first static web app |
| **Online requirement** | Core pages work offline after one successful visit |
| **Status** | Functional hackathon prototype |

**Live app:** https://khairi-coder.github.io/diagnose-diseases/

## The problem

Schistosomiasis is transmitted when skin comes into contact with freshwater containing infective parasite larvae. Nigeria has a major burden of the disease, and Kano State has recorded transmission in multiple rural communities.

People in exposed communities still face a practical gap:

- General information is often not connected to their actual activity, such as farming, washing, swimming or fishing.
- Important exposure and symptom information can be difficult to organise during a community screening.
- A health worker may need a simple way to explain priority and prepare a referral.
- Screening records can disappear when a phone or network is unavailable.

Bilharzia Watch addresses that gap with practical education and a lightweight, offline-capable field workflow.

## Our solution

Bilharzia Watch has a clear home page plus separate tool pages:

### 1. Activity-specific prevention advice

The **Activity advice** page gives relevant guidance for:

- Farming or irrigation
- Washing clothes or household items
- Swimming or bathing
- Fishing
- Other freshwater activities

Instead of presenting one large list of prevention tips, it matches advice to the activity a person actually performs. The page is available in English and Hausa.

### 2. Educational risk triage

The **Risk triage** page combines:

- Age
- Proximity to a dam or river
- Water-contact habit
- Symptoms or warning signs
- Past Praziquantel treatment

It produces an educational **Red, Yellow or Green** priority and suggests test topics for a qualified health worker to discuss.

This is a triage aid, **not a diagnosis**, laboratory test, or validated clinical decision system:

- **Red:** urgent warning signs are reported and prompt qualified assessment is appropriate.
- **Yellow:** exposure, symptoms or treatment history makes timely assessment appropriate.
- **Green:** the recorded factors are lower priority for the moment.

A 10-year-old in a high-exposure setting is not assigned an infection probability. The app is meant to help organise the conversation and next step.

### 3. Printable referral slip

The **Referral slip** page contains a clean one-page format with:

- Patient or case ID
- Date
- Priority
- Tests to discuss
- Negative, positive and pending lab-result checkboxes
- Clinical notes and follow-up plan
- Referring-worker and clinic signature spaces

Triage data can be transferred from the triage page to the referral page through temporary browser session storage. The printed slip can be used to carry a structured summary to a clinic.

### 4. Offline follow-up tracker

The **Follow-up** page keeps local records of:

- Case ID
- Screening, referral, testing or treatment-discussion status
- Update date
- Short note

Users can remove individual records, clear all local records, or export the table as CSV. Data is stored only in browser local storage on the device.

## Kano context

Dawaki et al. (2016) documented schistosomiasis among Hausa communities in Kano State across five sampled local government areas. The study provides evidence that schistosomiasis was present in the sampled communities; it is not a current prevalence map for every village in Kano.

The app communicates that limitation and asks users to follow current local public-health guidance. No school, village or water source is marked safe or unsafe unless its status is supplied by a verified local source.

## Hackathon demo flow

1. Open the home page and show the basic transmission and prevention information.
2. Open **Activity advice** and select irrigation, washing, swimming or fishing.
3. Open **Risk triage** and enter a sample case.
4. Use the highest warning-sign scenario to demonstrate Red triage, then a lower-risk scenario to demonstrate Green.
5. Send the Red or Yellow result to **Referral slip**.
6. Show the printable format and the lab-result checkboxes.
7. Open **Follow-up**, add a sample case status and export it as CSV.
8. Switch between English and Hausa while explaining how the app supports local communication.

For a reliable demo, use fictional case IDs and do not enter real patient names or medical identifiers.

## Health and safety boundaries

Bilharzia Watch is an educational and organisational prototype. It does **not**:

- Confirm or rule out schistosomiasis
- Calculate an infection probability
- Identify a real water source as safe or unsafe
- Recommend medication or dosage
- Replace a qualified health worker, laboratory test or clinical protocol

Anyone with blood in urine or stool, severe symptoms or heavy bleeding should seek appropriate health care promptly.

The triage rule in this prototype is deliberately simple and should be reviewed by public-health professionals before real-world use. Local test availability, parasite species, symptom assessment and treatment guidance may differ from the examples shown in the app.

## Privacy and offline design

- No backend or account is required.
- No precise location or patient name is collected in the normal workflow.
- Follow-up records remain in browser local storage.
- Triage-to-referral details use temporary session storage.
- Clearing browser data removes local records.
- CSV export is a deliberate user action and should be handled according to local data-protection practice.
- The app shell is cached by a service worker after a successful first visit, allowing core pages to reopen offline.

## Technology

- HTML5
- CSS
- Vanilla JavaScript
- Web Storage API
- Session Storage API
- Service Worker and Cache API
- CSV download generated in the browser
- Print-friendly CSS
- GitHub Pages

No framework, backend or paid API is required for the MVP.

## Project structure

```text
index.html       Home page, education and practical tool entry cards
activity.html    Activity-specific prevention advice
activity.js      English and Hausa activity advice
triage.html      Risk-priority field form
triage.js        Priority logic and referral handoff
referral.html    Printable one-page referral slip
followup.html    Offline follow-up interface
followup.js      Local records and CSV export
styles.css       Shared layout, responsive design and print styles
sw.js            Offline cache and service-worker behaviour
manifest.webmanifest  PWA metadata
icon.svg         App icon
```

## Run locally

```bash
cd diagnose-diseases
python -m http.server 8000
```

Open `http://localhost:8000`.

Service workers require localhost or HTTPS. To test offline behaviour:

1. Open the app once while the local server is running.
2. Allow the service worker to activate.
3. Reload once while online.
4. Stop the server or enable an offline setting.
5. Reopen the page and test the main pages.

## Deployment

The repository uses GitHub Actions and GitHub Pages.

- Workflow: `.github/workflows/pages.yml`
- Branch: `main`
- Live site: https://khairi-coder.github.io/diagnose-diseases/

Each push to `main` uploads the static files and deploys them through GitHub Pages.

## Evidence sources

- World Health Organization, **Schistosomiasis fact sheet**: https://www.who.int/news-room/fact-sheets/detail/schistosomiasis
- Dawaki et al. (2016), **Prevalence and risk factors of schistosomiasis among Hausa communities in Kano State, Nigeria**: https://doi.org/10.1590/s1678-9946201658054
- Ezeh et al. (2019), **Urinary schistosomiasis in Nigeria: A 50 year review of prevalence, distribution and disease burden**: https://doi.org/10.1051/parasite/2019020

Before a real pilot, local public-health staff and a Hausa-language reviewer should verify the terminology, study claims and care instructions.

## Hackathon strengths

- **Health impact:** turns a general prevention message into action tailored to a person's water activity.
- **Evidence and feasibility:** uses published Kano and Nigeria sources and keeps clinical claims clearly limited.
- **Originality:** combines education, field priority, referral handoff and offline follow-up in one low-bandwidth workflow.
- **Execution:** includes working English/Hausa pages, a triage calculator, printable referral page and CSV export.
- **Communication:** the demo has one clear journey from exposure education to referral and follow-up.

## Next steps after the hackathon

1. Review triage rules with schistosomiasis clinicians and Kano public-health teams.
2. Verify sample treatment, test and referral pathways with the local health system.
3. Replace generic clinic directions with a vetted, location-specific directory.
4. Add professionally reviewed Hausa medical terminology.
5. Add an explicit consent and data-retention interface for a real pilot.
6. Test usability with community health workers and groups in representative communities.
