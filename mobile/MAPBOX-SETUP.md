# Mapbox native map candidate
Mapbox is the selected rendering provider. This change is a development-only native integration, not a production deployment.

## Setup
Use a company-owned Mapbox account, review current terms and billing, and create a least-privilege public mobile development token (pk.*). Set EXPO_PUBLIC_MAPBOX_ACCESS_TOKEN in a local ignored .env.local or approved build environment; do not commit it or use a secret token (sk.*) in a mobile binary. Do not share account passwords or secret tokens in chat. No tokens are included in this branch.
From mobile/: npm install; npx expo install --check; npm test; npx expo-doctor. Generate and review the dependency lock before merging. The RNMapbox plugin requires a native development build, not Expo Go. Use npx expo run:ios or npx expo run:android on a configured development machine. Verify package versions and platform compatibility first.
References: https://rnmapbox.github.io/docs/install ; https://github.com/rnmapbox/maps/blob/main/plugin/install.md ; https://docs.mapbox.com/help/getting-started/access-tokens/

## Candidate functionality
Satellite, satellite-streets and outdoors/terrain styles; coordinate navigation; tap vertices for property boundary and plots; spherical estimated acreage and line distance; typed waypoints; undo/clear/remove; session-only state. The practice map remains separate. Do not use real customer locations in this build. Capture dates explicitly unknown; newest detailed imagery depends on source and region, no live imagery claims. Recent imagery needs a separate licensed source and metadata integration.

## Before approval
Run all unit tests and actual native builds, check gesture/press events and map loading errors, visually verify attribution, benchmark rural imagery resolution and acquisition dates, and compare mapped acreage to reference polygons. Secure synchronized property ownership and account access before storage. Add consented GPS, map search, offline maps and verified imagery metadata in separate changes. Connect mapped plots to existing tools only after geographic data validation and ownership tests. Do not purchase paid imagery or parcel add-ons without approval. Set billing monitoring and usage review near 25,000 monthly active users; confirm current pricing and additional charges. No change to the January website release.
