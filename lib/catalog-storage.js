import { gunzipSync } from "node:zlib";
// Both configuration formats are server-only. Reject ambiguity and cap decoded size.
export function loadCatalogSnapshot(env = process.env) {
  const json=env.DOMAIN_CATALOG_JSON;
  const packed=env.DOMAIN_CATALOG_GZIP_BASE64;
  if (Boolean(json) === Boolean(packed)) throw new Error("Configure exactly one catalog source");
  if (json) {
    if(Buffer.byteLength(json)>512*1024) throw new Error("Catalog too large");
    return JSON.parse(json);
  }
  if(packed.length>128*1024 || !/^[A-Za-z0-9+/]+={0,2}$/.test(packed) || packed.length%4!==0) throw new Error("Invalid packed catalog");
  const buffer=Buffer.from(packed,"base64");
  if(buffer.toString("base64")!==packed) throw new Error("Invalid packed catalog");
  return JSON.parse(gunzipSync(buffer,{maxOutputLength:512*1024}).toString("utf8"));
}
