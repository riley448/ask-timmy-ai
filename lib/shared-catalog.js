// Server-side release gate and common product lookup. No catalog data belongs in this repository.
const allowedCategories = new Set(["seed", "feed", "liquid"]);
const validRelease = value => typeof value === "string" && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(value) && Number.isFinite(Date.parse(value)) && new Date(Date.parse(value)).toISOString().replace(".000Z", "Z") === value;
const str = value => typeof value === "string" ? value.trim() : "";
const number = value => typeof value === "number" && Number.isFinite(value) ? value : null;
const url = value => {
  try { const u = new URL(value); return u.protocol === "https:" && ["domainoutdoor.com","www.domainoutdoor.com","cdn.shopify.com"].includes(u.hostname) && !u.username && !u.password ? u.href : null; }
  catch { return null; }
};
export function isCatalogReleased({releaseAt, approved, now = Date.now()} = {}) {
  return approved === true && validRelease(releaseAt) && Number.isFinite(now) && now >= Date.parse(releaseAt);
}
function normalizeProduct(p) {
  if (!p || !str(p.id) || !str(p.name) || !allowedCategories.has(p.category)) throw new Error("Invalid product identity");
  const attributes = Object.fromEntries(Object.entries(p.attributes || {}).filter(([,v]) => typeof v === "boolean"));
  const plantingWindows = {};
  for (const region of ["north","central","south"]) for (const season of ["spring","fall"]) {
    const key = region + ":" + season, w = p.plantingWindows?.[key];
    if (w?.status === "provided" && [w.startMonth,w.endMonth].every(n => Number.isInteger(n) && n >= 1 && n <= 12)) {
      plantingWindows[key] = {status:"provided",startMonth:w.startMonth,endMonth:w.endMonth};
    }
  }
  const t = p.soilTemperatureF, min = number(t?.min), max = number(t?.max);
  return {
    id:str(p.id), name:str(p.name), category:p.category, subtype:str(p.subtype),
    description:str(p.description), imageUrl:url(p.imageUrl), url:url(p.url),
    packages:(Array.isArray(p.packages)?p.packages:[]).filter(x=>x && str(x.format)).map(x=>({format:str(x.format),coverageAcres:p.category === "seed" && number(x.coverageAcres)>0 ? x.coverageAcres : null})),
    attributes, plantingWindows, soilTemperatureF:min!==null && max!==null && min<=max ? {min,max} : null,
    bestUse:str(p.bestUse), goal:str(p.goal), recommendationPriority:str(p.recommendationPriority)
  };
}
export function approvedCatalog(snapshot, options) {
  // Gate before interpreting private data. Missing approval/configuration must remain closed.
  if (!isCatalogReleased(options)) return null;
  if (!snapshot || snapshot.releaseAt !== options.releaseAt || !Array.isArray(snapshot.products) || !snapshot.products.length) throw new Error("Invalid catalog snapshot");
  const products = snapshot.products.map(normalizeProduct);
  if (new Set(products.map(p=>p.id)).size !== products.length) throw new Error("Duplicate product IDs");
  return products;
}
export function productsForProgram(products, program) {
  const categories = {planting:["seed"],selector:["seed"],fertility:["liquid"],feed:["feed"],planner:["seed","liquid","feed"],timmy:["seed","liquid","feed"]};
  if (!Object.hasOwn(categories,program)) return [];
  return (products || []).filter(p=>categories[program].includes(p.category));
}
export function plantingWindow(product, region, season) {
  if (product?.category !== "seed" || !["north","central","south"].includes(region) || !["spring","fall"].includes(season)) return null;
  return product.plantingWindows?.[region+":"+season] || null;
}
export function seedPackages(product, acres) {
  if (product?.category !== "seed" || !Number.isFinite(acres) || acres <= 0) return [];
  return product.packages.filter(p=>p.coverageAcres>0).map(p=>({...p,units:Math.ceil(acres/p.coverageAcres)}));
}
