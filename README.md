# BenefitBridge

**Discover Benefits You May Be Eligible For.**

BenefitBridge is a responsive, multilingual scheme and scholarship discovery prototype. It helps people explore programmes, record a minimal profile, understand rule-based *possible* matches, save opportunities, track preparation, and follow official source links. It is an independent platform, not a government service, and it does not determine or guarantee eligibility or approval.

## What is included

- Responsive homepage, categories, directory search and filters, scheme detail pages, FAQs, help and privacy information.
- English, Kannada and Hindi interface translations with a remembered language preference.
- Optional browser speech input and speech synthesis where supported by the browser and device.
- Three-step eligibility questionnaire with validation, conditional questions, saved progress, and explicit potential-match / verification-needed / does-not-match explanations.
- A deterministic rule evaluator supporting mandatory and optional conditions, AND/OR rules, missing profile values, numeric comparisons, and explicit exceptions. Demo or unverified records can never produce a definitive match or exclusion.
- Email/password sign-up and login, logout, and reset-email support when Firebase is configured. Without Firebase, local demo accounts use salted password hashes and stay in the current browser; the demo reset flow cannot send email.
- Dashboard, profile editing, saved schemes, side-by-side comparison, application status tracker, notes, dates, reminders, document checklist, and feedback.
- Admin UI gated by Firebase custom admin claims and Firestore rules.
- Secure Cloud Function for an optional Gemini explanation assistant. The API key remains in Secret Manager, and the assistant retrieves only the requested published scheme record from Firestore.
- Firestore rules, a 30-record demo seed, Firebase Hosting configuration, and focused rule-engine tests.

## Run locally

Requires Node.js 20+ for the scripts and Functions.

```powershell
npm run dev
```

Open <http://127.0.0.1:5173>. Firebase settings are blank by default, so this opens in **local demo mode**. Scheme data is available without an account. Demo accounts, profiles, saved items, comparison selections, trackers, and checklists are stored in browser local storage.

Run the focused eligibility tests:

```powershell
npm test
```

## Firebase setup

1. Create a Firebase project and register a web app. Enable **Email/Password** in Authentication and create a Firestore database.
2. Copy the web app's `apiKey`, `authDomain`, `projectId`, and `appId` into `firebase-config.js`. This file contains public Firebase web-app identifiers, not a service-account credential or Gemini key.
3. Install and authenticate the Firebase CLI, select your project (`firebase use --add`), and replace the placeholder in `.firebaserc`.
4. Deploy the restrictive rules before using production data:

   ```powershell
   firebase deploy --only firestore:rules
   ```

5. Seed the 30 explicitly unverified directory records and category labels. In PowerShell, authenticate the Firebase Admin SDK with Application Default Credentials, set the project ID, and install the Functions dependencies:

   ```powershell
   gcloud auth application-default login
   $env:GCLOUD_PROJECT = "your-firebase-project-id"
   npm --prefix functions install
   npm --prefix functions run seed
   ```

   The seed is idempotent and skips existing schemes by default. To overwrite seeded scheme records, run `npm --prefix functions run seed -- --overwrite`; this can replace current scheme content, so review the target database first. Seeded records are published for directory discovery but remain `dataStatus: "demo"`, have no claimed official benefits/rules/deadlines/documents, and always require independent verification.

6. To enable the secure AI assistant, create a Gemini API key in the provider console, store it as a Firebase secret, and set the allowed production website origins in `functions/.env.<project-id>`:

   ```powershell
   firebase functions:secrets:set GEMINI_API_KEY
   ```

   Example non-secret environment values:

   ```dotenv
   ALLOWED_ORIGINS=https://your-project.web.app,https://your-custom-domain.example
   GEMINI_MODEL=gemini-2.0-flash
   ```

   Deploy the backend and Hosting:

   ```powershell
   firebase deploy --only functions,hosting
   ```

   The function requires a signed-in Firebase user, checks that the requested scheme is published, reads the source record itself, and returns a grounded explanation with the source. It does not expose the API key or make eligibility decisions. Add `localhost` origins only for local testing; local origins are already allowed by the function.

7. Grant an administrator only to a trusted, existing Firebase Auth account using a secured environment with Admin SDK Application Default Credentials:

   ```powershell
   $env:GCLOUD_PROJECT = "your-firebase-project-id"
   npm --prefix functions run set-admin -- admin@example.com
   ```

   The account must sign in again to refresh its token claims. Revoke access by appending `--revoke`. The client checks the `admin` custom claim for display, while Firestore rules enforce it for every privileged read and write; hiding the UI is not the security boundary.

## Data model

| Collection | Purpose and access |
| --- | --- |
| `users/{uid}` | User-owned profile and account display details. |
| `schemes/{schemeId}` | Public reads only for published records; admin-only writes. |
| `schemeCategories/{categoryId}` | Public published category labels; admin-only writes. |
| `savedSchemes/{uid_schemeId}` | Per-user saved scheme references. |
| `applicationTrackers/{uid_schemeId}` | Per-user application status, dates, notes and reminders. |
| `documentChecklists/{uid_schemeId}` | Per-user document preparation state; no document uploads. |
| `notifications/{notificationId}` | Admin-created notifications, readable by their owner. |
| `feedback/{feedbackId}` | Bounded feedback submissions; admin-only reads. |
| `admins/{uid}` | Admin metadata; the Firebase Auth custom claim is authoritative. |

Scheme rule records can use this shape:

```json
{
  "operator": "AND",
  "mandatory": [
    {
      "field": "state",
      "operator": "equals",
      "value": "Karnataka",
      "explanation": "The published rule says the applicant must live in Karnataka."
    }
  ],
  "optional": [],
  "exceptions": []
}
```

Condition operators are `equals`, `in`, `gte`, `lte`, and `not`. Profile field names must match the questionnaire values. The rules editor is for trusted admins: verify each rule against an official source before marking it verified or publishing it. Missing answers result in **Needs verification**, and unverified listings cannot result in a definitive outcome.

## Testing checklist

- Run `npm test` for AND/OR rules, missing information, optional rules, exceptions, and the unverified-record safety behavior.
- In demo mode, register with name/email/password, log in, change language, complete the eligibility questionnaire, save profile data, search/filter/sort/paginate schemes, save/remove listings, compare up to three schemes, update application status/notes/reminders, and use the document checklist where a record contains documents.
- Try a missing/invalid form value, an empty directory query, a password-reset request, and the assistant without Firebase; these should show validation, empty states, or honest demo limitations.
- In a Firebase staging project, test registration, login, reset email, cross-account reads/writes, saved scheme removal, tracker updates, feedback, assistant auth and origin checks, and admin claims against Firestore rules before production deployment.
- Use the Firebase Emulator Suite and the official Rules testing library for a full authorization regression suite before using real user data. No government portal credentials, Aadhaar numbers, bank details, or sensitive document uploads belong in this prototype.

## Limitations and accuracy

- The initial directory has 30 structured programme/source pointers, but all are explicitly **demo / unverified**. Names and official-link targets are discovery leads, not a completed review of current eligibility, benefit amounts, required documents, application windows, or Karnataka-specific rules. No deadlines or benefits are fabricated. Verify each link and detail with the responsible official department before promoting a record as verified.
- The prototype does not scrape or synchronize government portals and does not claim real-time government updates. Reminders are user-entered private notes. Listings without structured rules return **Needs verification**.
- The Gemini function is optional and requires Firebase, a deployed Functions backend, and a configured secret. The demo fallback does not call an LLM; it points out that the selected record lacks verified details.
- Browser speech recognition and speech synthesis vary by browser, language pack, and device. Text input remains available.
- The bundled translations cover the platform interface and common workflows. Government programme names, official source content, and any official application portal remain in the language supplied by that source.
- The starter security rules are deliberately restrictive. Review them and the Firebase project configuration with your security owner before launch; test authorization in the Emulator Suite. App Check, abuse monitoring, operational alerting, accessibility testing with assistive technology, legal/privacy review, and verified programme research are launch-readiness work, not claimed as completed here.

## Architecture

- `index.html`, `styles.css`, `app.js`: accessible single-page frontend and browser flows.
- `schemes.js`: structured, demo-only scheme/category seed catalogue.
- `eligibility.js`: deterministic rule evaluation, independent of the UI.
- `firebase-config.js`: public client configuration placeholder.
- `firestore.rules`: user ownership and admin authorization enforced by Firestore.
- `functions/index.js`: authenticated, source-grounded Gemini proxy; server secret only.
- `functions/seed-schemes.js`, `functions/set-admin.js`: server-side data seed and custom-claim administration.
- `tests/eligibility.test.js`: focused rule-engine regression tests.
- `firebase.json`, `.firebaserc`: Hosting, Functions, and Firestore deployment configuration.
