# Domain Property Planner — product design direction

Approved product name: Domain Property Planner (same as existing website). Update customer-facing titles and future store listing. Keep existing technical bundle IDs, Expo slug and account records unchanged until organization ownership and signing are verified.

## Interaction principles
Use original Domain black/charcoal/off-white design with habitat green and restrained orange highlights. Use three familiar interaction references, not copied artwork, icons or proprietary interfaces:
- onX Hunt: map-first exploration, full-screen satellite, floating layer/locate controls, bottom sheets for drawing, measurement and waypoint selection, predictable pan/zoom and editing.
- Tactacam REVEAL: straightforward photo picking, thumbnail grids, date and plot filters, full-screen preview, original download and share/export. Photo journal is not a third-party camera-service integration.
- Garmin Connect: a glanceable home dashboard, clear cards and drill-downs, consistent navigation, readable property statistics, calendar and trend views.

## Navigation
Home (property overview, plot cards, tasks, weather, quick support); Map (Mapbox, layers, GPS, boundaries, plots, pins, trails); Tools (existing Domain programs, seed and fertility budget, weather, photo journal); Calendar (personalized plan and history); Support (Ask Timmy, Talk to Domain Staff). Account accessible at top right. Individual plot profiles should link to soil, crop, area, photos, recommendations and support. Preserve single shared plot context; no re-entry of acreage.

## Photo journal
Pick multiple photos, preview, date/plot/category filters, optional captions, full-resolution download and explicit deletion. Preserve original only when requested; generate display thumbnails, limit file size and upload concurrency, report progress and failures, retry safely. Default private. Strip location metadata from shared copies or ask for explicit consent. Validate content server-side; signed short-lived download URLs and ownership checks; no public bucket. Account/plot access control must be tested. No camera vendor credentials or direct integration without permission.

## Talk to Domain Staff
Permanent entry in Support, Timmy and plot profiles. Destination proposed: info@domainoutdoor.com, confirm routing with team. Topic and question, optional photos and soil test, optional plot summary, no coordinates or private location details unless explicitly selected. Initially open a user-reviewed mail draft. In-app delivery requires an authenticated server endpoint, validated attachments, rate limits, delivery status, staff routing and privacy review. Do not claim messages sent when merely opening a draft.

## Design review
Build responsive clickable demo before converting all native screens. Demo must clearly label sample data, illustrative map, locally selected photos and non-connected tools. Review with user, then implement navigation and components in React Native. Test iOS/Android touch targets, accessibility, offline/error states and map responsiveness. Do not merge solely on design preview. Existing website and January product launch remain independent.

