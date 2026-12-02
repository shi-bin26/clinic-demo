# CarePlus Clinic — demo

Premium, responsive clinic website concept built with React, Vite, Tailwind CSS v4, Framer Motion and Lucide React.

## Run locally

```bash
npm install
npm run dev
```

Open the local address printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

Vite generates the deployable website in `dist/`.

## Before showing this to a real clinic

1. Replace the fictional contact details in `src/data/clinicData.js`.
2. Replace the sample doctor profiles with verified doctors, credentials and approved photos.
3. Confirm which services the clinic actually provides.
4. Replace the sample testimonial; never present it as a real patient review.
5. Replace remote stock images with properly licensed, clinic-approved images.
6. Configure a secure backend or approved form service if enquiry records need to be stored or emailed.
7. Add the clinic's actual map location, privacy policy and any required notices.

## Current form behaviour

The appointment form validates basic fields in the browser and opens WhatsApp with the enquiry details. It does not store data, send email, or confirm a booking. Change the WhatsApp number in `src/data/clinicData.js`.

All clinic content is fictional placeholder content for a sales demonstration.
