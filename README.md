# Bilharzia Watch

**An offline-friendly schistosomiasis prevention and care-guidance web app in English and Hausa.**

Bilharzia Watch shares practical information about freshwater exposure, prevention, and when to ask a qualified health worker about assessment. It is an educational prototype with Kano State in mind—not a diagnostic system or a live water-safety service.

## Features

- English and Hausa language switch; the app uses Hausa automatically when the browser's preferred language is Hausa, otherwise English.
- Prevention guidance and clear explanations of schistosomiasis transmission.
- A separate activity-advice page for farming/irrigation, washing, swimming, fishing, and other activities.
- A separate red/yellow/green risk-priority tool that considers age, water proximity, water-contact habit, symptoms and past treatment. It is an educational priority aid, not a diagnosis or validated clinical protocol.
- A separate one-page referral slip with priority, test discussion, lab checkboxes, notes and signatures.
- A separate offline follow-up tracker with local browser storage, removal, clear-all and CSV export.
- Non-diagnostic advice on when to seek assessment and what information to share with a health worker.
- Kano context linked to a published study, with a note that historical study results are not a current risk map.
- Mobile-friendly layout and an offline-capable app shell.
- No account, location tracking, or collection or storage of personal health information.

## Run locally

This is a static web app. Open it through a local web server (service workers require localhost or HTTPS):

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`. After the first successful visit, the app shell and both language versions can load offline. Test this by reopening the app in airplane mode.

## Hausa translation review

The Hausa copy is an initial prototype translation. Before community use, have a fluent Hausa speaker and a local health professional review the wording for clarity, dialect, and medical accuracy. Keep the health guidance aligned with current local public-health advice.

## Medical safety and data limits

- The app does not diagnose or rule out infection, calculate risk, or recommend medicines or dosages.
- Symptoms can have other causes; a qualified health worker decides whether assessment or testing is appropriate.
- Activity coaching is general education, not a guarantee of protection or a substitute for locally reviewed advice.
- Triage colors and test suggestions are educational planning aids, not diagnoses or validated clinical protocols.
- Records stay in browser local storage and should be cleared when no longer needed.
- No local clinic directory or water-site risk map is included because those need current, verified local data.
- Prevention guidance should be reviewed with local health professionals and adapted for the community.
- Historical prevalence findings are specific to the populations and locations studied; they should not be presented as current rates for all of Kano.

## Sources

- World Health Organization, [Schistosomiasis fact sheet](https://www.who.int/news-room/fact-sheets/detail/schistosomiasis).
- Dawaki et al. (2016), [Prevalence and risk factors of schistosomiasis among Hausa communities in Kano State, Nigeria](https://doi.org/10.1590/s1678-9946201658054).
- Ezeh et al. (2019), [Urinary schistosomiasis in Nigeria: A 50 year review of prevalence, distribution and disease burden](https://doi.org/10.1051/parasite/2019020).

## Built with

HTML, CSS, and vanilla JavaScript. No backend or paid API is required.
