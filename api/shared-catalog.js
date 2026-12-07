import { approvedCatalog, isCatalogReleased, productsForProgram } from "../lib/shared-catalog.js";
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "private, no-store, max-age=0");
  res.setHeader("Vary", "Origin");
  if (["https://domainoutdoor.com","https://www.domainoutdoor.com"].includes(req.headers.origin)) res.setHeader("Access-Control-Allow-Origin", req.headers.origin);
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "GET") return res.status(405).json({available:false});
  const options = {releaseAt:process.env.DOMAIN_CATALOG_RELEASE_AT, approved:process.env.DOMAIN_CATALOG_APPROVED==="true"};
  if (!isCatalogReleased(options)) return res.status(404).json({available:false});
  try {
    // Server-only configuration. For larger catalogs replace this source with a verified private storage adapter.
    const products = approvedCatalog(JSON.parse(process.env.DOMAIN_CATALOG_JSON || "null"), options);
    const program = req.query?.program;
    if (program !== undefined && (typeof program !== "string" || !["planting","selector","fertility","feed","planner","timmy"].includes(program))) return res.status(400).json({available:false});
    return res.status(200).json({available:true,products:program ? productsForProgram(products,program):products});
  } catch {
    return res.status(503).json({available:false});
  }
}
