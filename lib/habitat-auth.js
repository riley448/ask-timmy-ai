import {createHmac,timingSafeEqual} from "node:crypto";
// Accept only verified Shopify app-proxy identity; never browser-supplied customer IDs.
export function verifiedOwner(req,{secret=process.env.SHOPIFY_APP_PROXY_SECRET,shop=process.env.DOMAIN_SHOPIFY_SHOP,now=Date.now()}={}){
  if(!secret||!shop||typeof req.url!=="string"||!Number.isFinite(now))return null;
  const q=new URLSearchParams(req.url.split("?").slice(1).join("?"));
  const allowed=new Set(["signature","shop","logged_in_customer_id","path_prefix","timestamp","id"]);
  if([...q.keys()].some(k=>!allowed.has(k)||q.getAll(k).length!==1))return null;
  const signature=q.get("signature")||"",owner=q.get("logged_in_customer_id")||"",ts=q.get("timestamp")||"";
  if(!/^[a-f0-9]{64}$/.test(signature)||!/^[1-9][0-9]{0,19}$/.test(owner)||!/^\d{10}$/.test(ts)||q.get("shop")!==shop||q.get("path_prefix")!=="/apps/domain-planner")return null;
  if(Math.abs(now/1000-Number(ts))>300)return null;
  if(q.has("id")&&!/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(q.get("id")))return null;
  q.delete("signature");const message=[...q.keys()].sort().map(k=>k+"="+q.get(k)).join("");
  return timingSafeEqual(createHmac("sha256",secret).update(message).digest(),Buffer.from(signature,"hex"))?owner:null;
}
