# C&L Carpentry website (Vite + React)

## Run it
    npm install
    npm run dev        # local preview at http://localhost:5173
    npm run build      # production files in /dist

The root `index.html` loads the React app from `cl-carpentry-vite-react 2/`.
The `src/` and `public/` paths below are relative to that folder.

## Change the content
Everything the client will answer lives in **src/config.js**:
email, phone, address, hours, years, projects, rating, review count,
Instagram and Google links, services, case studies, reviews and areas.
The stats row and the service count update on their own.

## Add real photos
1. Put images in the **src/assets/projects/** folder (create it).
2. In `PROJECTS` (src/config.js) import each photo at the top, then use them as `beforeImg`, `afterImg` and the `gallery` list.
   Use the same crop for each pair so the slider lines up.

## Make the form send emails
Create a free form endpoint (for example Formspree), then paste its URL into `formEndpoint` in src/config.js.
While it is empty the form only shows a demo confirmation.

## Before going live
- Set `showPreviewBanner: false` in src/config.js.
- Replace the sample reviews with real ones (with permission).
- Add `companyNumber` for the footer.
- Swap `src/assets/mark-*.png` and `public/favicon.png` for SVG or high-resolution logo files.

## Brand
Colours: #171717, #E8E5DF, #F7F6F2, #8B8B82, timber #A67C52.
Fonts: Cormorant Garamond (headings), Montserrat (body), DM Serif Display (numbers).
