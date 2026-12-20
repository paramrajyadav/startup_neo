# Illimite Pvt Ltd Website

Marketing site and interactive workflow previews for Illimite Pvt Ltd (voice dubbing, call center training & SOP assessment, autonomous sales agents, and document processing).

## Run Locally

**Prerequisites:** Node.js

1. Install dependencies:
   ```sh
   npm install
   ```
2. (Optional) Configure the contact form endpoint in `.env.local`:
   ```sh
   VITE_GOOGLE_SHEETS_WEBAPP_URL="https://script.google.com/macros/s/YOUR_ID/exec"
   ```
   See [google-apps-script/Code.gs](google-apps-script/Code.gs) for setup instructions.
3. Start the dev server:
   ```sh
   npm run dev
   ```
4. Type-check and build for production:
   ```sh
   npm run lint
   npm run build
   ```
