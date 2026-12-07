# Shared catalog foundation (candidate)
This additive API and library use synthetic test data only. Existing production routes and theme files are unchanged. Do not merge until reviewed. No private product information or release schedule should be committed to a public repository.

Run: `node --test tests/shared-catalog.test.js`

The endpoint requires explicit server-side approval, an exact UTC release timestamp, and an approved snapshot with the same timestamp. Missing configuration is closed. The JSON environment adapter is for small validated snapshots; use private server storage for larger catalogs. Never commit a confidential catalog or expose it in client assets. Use only approved fields, including confirmed product URLs and stable IDs; unknown dates and images remain unknown. Liquid coverage is not an application rate.

Consumers will request `/api/shared-catalog?program=planting` (or selector, fertility, feed, planner, timmy). Existing tools must retain their current catalog when the endpoint is unavailable. Theme consumers and Timmy backend are not integrated in this change. Validate legacy compatibility, authentication, weather logic, product links, and no embargo leakage before merging or deploying. A preview build alone is not production readiness.
