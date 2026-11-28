# Ranjeet Mishra — Video Editor Portfolio

A responsive React + Vite portfolio with a dark editorial visual direction, warm-white typography and olive accents.

## Run locally

1. Install Node.js (LTS) if it is not already installed.
2. Unzip this project.
3. Open Terminal in the project folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL shown in Terminal (usually http://localhost:5173).

## Build for deployment

```bash
npm run build
```

The production-ready website will be generated in `dist/`.

## Personalize before publishing

Open `src/main.jsx` and update:

- `projects`: project titles, categories, years and image URLs.
- Hero and About copy to match your exact positioning.
- `hello@ranjeetmishra.works`: replace with your preferred email if needed.
- `https://instagram.com/ranberrycuts`: replace if your Instagram handle changes.

### Add real project videos

The current work cards use temporary cinematic still images as visual placeholders. Replace the image URLs in the `projects` array with your own project thumbnail images. For video embeds, add a video URL and implement a modal/player in `ProjectCard`; the current cards intentionally link to the contact section rather than pretending placeholder media is a real case study.

## Notes

- Google Fonts are loaded online (DM Sans, DM Mono and Playfair Display).
- Project imagery currently uses remote Unsplash images as placeholders.
- This is a frontend portfolio starter; no backend or contact form service is connected. The contact CTA opens the visitor's email app.
