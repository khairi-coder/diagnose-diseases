# Bilharzia Watch

**An offline-first bilharzia (schistosomiasis) awareness and exposure-guidance web app.**

Bilharzia Watch helps people understand freshwater exposure, recognise symptoms that deserve medical attention, learn prevention habits, and prepare to speak with a health worker. It is an educational tool — **not a medical device and not a diagnostic system**.

## Why it matters

Schistosomiasis is transmitted when skin comes into contact with freshwater containing infective parasite larvae. Nigeria's Neglected Tropical Diseases Master Plan 2023–2027 includes schistosomiasis mapping and treatment activities. The World Health Organization's 2026 fact sheet describes symptoms, testing and prevention.

## Features

- Offline-capable app shell using a service worker and local asset cache.
- Exposure and symptom awareness flow with clear next-step guidance.
- Prevention information and simple explanations.
- Mobile-first, accessible layout.
- No account, location tracking, or personal health data sent to a server.

## Run locally

This is a static web app. Open it through a local web server (service workers require localhost or HTTPS):

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Offline behaviour

On the first visit while online, the service worker caches the app files. After that successful cache, the app shell and guidance can load without an internet connection. The first visit requires internet; offline availability should be tested after the app has loaded once.

## Medical safety

- The checker does not calculate a probability or diagnose infection.
- Symptoms such as blood in urine or stool should be assessed by a qualified health worker.
- Diagnosis requires appropriate clinical assessment and laboratory testing; the app cannot perform either.
- The app does not recommend medicines or dosages. Follow guidance from a qualified health professional or an authorised public-health programme.

## Sources

- World Health Organization, **Schistosomiasis fact sheet**, 23 February 2026: https://www.who.int/news-room/fact-sheets/detail/schistosomiasis
- Federal Ministry of Health, Nigeria, **Nigeria Master Plan for Neglected Tropical Diseases 2023–2027**: https://espen.afro.who.int/sites/default/files/content/document/Nigeria%20NTD%20Master%20Plan%202023%20-%202027.pdf

## Built with

HTML, CSS, and vanilla JavaScript. No paid API or backend is required for the core experience.
