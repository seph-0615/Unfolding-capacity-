# Unfolding Capacity — Offline Website

This is the offline development copy. It does not publish changes to the live website.

## Run locally

1. Extract this ZIP.
2. Open the `unfolding-capacity` folder in VS Code.
3. Open a terminal in that folder (the folder containing `package.json`).
4. Run:

   ```powershell
   npm install
   npm run dev
   ```

5. Open the local address printed by Vite, usually `http://localhost:5173/`.

## Implemented updates

- Added the newly created Unfolding Capacity workshop hero image as a local asset.
- Added a dark teal/navy overlay so the hero heading remains legible.
- Kept the supplied Unfolding Capacity logo and applied it to the header/footer and page views already using the shared logo component.
- Kept the WhatsApp catalogue URL (`https://wa.me/c/27810350664`) in the desktop navigation, mobile navigation and footer; added a hero catalogue button.
- Improved responsive navigation behavior for smaller and medium-sized screens.
- Standardised partner logo display sizing within the existing partner cards.
- Improved mobile typography, spacing, focus visibility and page metadata.
- Kept the existing testimonials, founder, services, contact and other website content.

## Notes

- The contact/booking integrations and external social links remain as they were in the supplied project.
- Dependency installation could not be completed in the build environment, so run `npm install` and then `npm run build` locally to verify the production build. If npm reports an error, share the complete terminal output.

- Replaced the Our Philosophy section image with the enhanced local workshop photo (`public/philosophy-workshop.jpg`).
