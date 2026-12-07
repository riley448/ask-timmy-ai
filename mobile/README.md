# Domain Habitat mobile foundation (development demo)

Independent Expo/React Native application under mobile/. No new product data, customer data, credentials, live APIs, device location, or production changes. Sample data is session-only, resets on restart. Practice grid is not a real map or a land survey.

## Local setup
From mobile/: use Node 22.13+; npm install; npx expo install --check; npm test; npx expo-doctor; npm start. Versions are based on Expo SDK 58 documentation, but registry access was unavailable during authoring; verify dependency resolution, generate and commit package-lock.json before any release build. Validate iOS and Android using development builds; Expo Go compatibility depends on installed SDK. Bundle IDs are provisional, subject to company account ownership verification. No store submission or signing is configured.

## What works in source
Five tabs, demo property stats, manual plot records (crop, pH, notes, acres), practice-grid drawing and area estimates, typed pins, combined package and cost estimates for selected plots using user-entered coverage/price, dated checklist and completion, reset. The management tool cards are explicit integration placeholders. No real mapping or persistent account data is enabled.

## Competitive acceptance criteria
Before claiming parity with Whitetail Hill: licensed satellite tiles and attribution; map and GPS plot measurement validated against reference areas; saved plot profiles and history; soil test interpretation and seed/trees recommendations with regional windows; stand wind and sun path; private sharing; human photo support; live Shopify price and stock. Source: https://apps.apple.com/us/app/whitetail-hill/id6791267550 (advertised features, not independently tested).
To differentiate: one shared plot context across Domain tools, weather-aware planting, property-wide seed/fertility budget, annual calendar with reminders, crop rotation/history, property-aware Timmy with human handoff, accessible phone UI and offline operation where feasible. Do not claim superiority until side-by-side device testing.

## Release gates
1. Repair legacy authorization separately before storing real customer locations. Native account linking requires verified Shopify customer identity and short-lived tokens, not browser-supplied IDs. No service-role key in app.
2. Select mapping provider based on commercial rights, mobile coverage, cost caps, attribution and offline restrictions.
3. Integrate approved catalog via server release gate; no confidential 2027 names in public source or test binaries before release. Website January launch is independent.
4. Validate synchronized property data, ownership and sharing, migration and deletion, real device permissions, network errors, accessibility and map accuracy.
5. Company-owned Apple and Google accounts, privacy policy, account/data deletion, store disclosure, testing tracks, signing, approval. Do not publish until authorized.
