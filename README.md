# CyberShield

**Smart Cybersecurity Protection for NGOs and Local Businesses**

Supporting **UN SDG 9** (Industry, Innovation and Infrastructure) and **UN SDG 16** (Peace, Justice and Strong Institutions).

## Tech Stack
- **Frontend:** React 18, Vite 6, JavaScript, Tailwind CSS
- **Charts & Reports:** Chart.js (`react-chartjs-2`), jsPDF, Lucide React
- **Backend / Auth (Optional Live Mode):** Firebase Authentication & Firestore
- **Demo Mode:** Automatic fallback using local sample data & `localStorage` when `.env` Firebase keys are omitted

## Running Locally

> Note: Ensure Node.js (v18+) is installed and on your `PATH`.

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

### Build for Production
```bash
npm run build
npm run preview
```

## Demo Mode Accounts (Hackathon Presentation)
When no `.env` Firebase credentials are set, CyberShield runs in clearly labeled **Demo Mode**:
- **Demo NGO:** `demo@sevagram.org` (Seva Gram Foundation — includes 3 historical assessments showing score improvement)
- **Demo Admin:** `admin@cybershield.demo` (Admin Analytics Console protected by RBAC)

Use the **1-click Demo buttons** on the Sign In page or any 4+ character demo password.

## Connecting Live Firebase
1. Copy `.env.example` to `.env`.
2. Fill in your Firebase Web App credentials (`VITE_FIREBASE_*`).
3. Deploy `firestore.rules` to your Firebase project to enforce organization-scoped data isolation and admin RBAC.
4. Restart `npm run dev`.

## Privacy & Security Highlights
- Never collects or stores actual passwords.
- Password strength checking runs 100% locally in browser memory.
- Firestore rules block storing `password`/`rawPassword` fields and prevent client-side admin self-promotion.
- Explicitly states that self-assessment scores provide educational guidance and do not guarantee protection against cyberattacks.
