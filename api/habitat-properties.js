import {verifiedOwner} from "../lib/habitat-auth.js";
import {normalizeProperty,isPropertyId} from "../lib/habitat-model.js";
const fields="id,version,document,updated_at";
function reply(res,status,body){return res.status(status).json(body)}
async function db(params,options={}){
  const url=process.env.SUPABASE_URL||process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key=process.env.SUPABASE_SERVICE_ROLE_KEY||process.env.SUPABASE_SERVICE_KEY;
  if(!url||!key)throw Error("Missing server configuration");
  const r=await fetch(url.replace(/\/$/,"")+"/rest/v1/habitat_properties?"+params.toString(),{...options,headers:{"apikey":key,"Authorization":"Bearer "+key,"Content-Type":"application/json","Prefer":"return=representation"}});
  if(!r.ok)throw Error("Database request failed");return r.status===204?[]:await r.json();
}
export function createHandler({owner=verifiedOwner,query=db,enabled=()=>process.env.DOMAIN_HABITAT_ENABLED==="true"}={}){
  return async function handler(req,res){
    res.setHeader("Cache-Control","private, no-store");
    if(!enabled())return reply(res,404,{ok:false});
    if(!["GET","POST"].includes(req.method))return reply(res,405,{ok:false});
    const idOwner=owner(req);if(!idOwner)return reply(res,401,{ok:false,error:"Customer login required"});
    const params=new URLSearchParams({select:fields,shopify_customer_id:"eq."+idOwner});
    const id=new URLSearchParams(req.url.split("?").slice(1).join("?")).get("id");
    if(id&&!isPropertyId(id))return reply(res,400,{ok:false,error:"Invalid property ID"});
    if(id)params.set("id","eq."+id);
    try{
      if(req.method==="GET"){params.set("order","updated_at.desc");params.set("limit","100");return reply(res,200,{ok:true,properties:await query(params,{method:"GET"})});}
      let input;try{input=typeof req.body==="string"?JSON.parse(req.body):req.body;if(!input||Buffer.byteLength(JSON.stringify(input))>250000)throw Error();}catch{return reply(res,400,{ok:false,error:"Invalid request"})}
      let document;try{document=normalizeProperty(input.document)}catch{return reply(res,400,{ok:false,error:"Invalid property data"})}
      if(id){
        if(!Number.isSafeInteger(input.version)||input.version<1||input.version>=2147483647)return reply(res,400,{ok:false,error:"Version required"});
        params.set("version","eq."+input.version);
        const rows=await query(params,{method:"PATCH",body:JSON.stringify({document,version:input.version+1,updated_at:new Date().toISOString()})});
        return rows.length?reply(res,200,{ok:true,property:rows[0]}):reply(res,409,{ok:false,error:"Property unavailable or changed; reload before saving"});
      }
      const rows=await query(new URLSearchParams({select:fields}),{method:"POST",body:JSON.stringify({shopify_customer_id:idOwner,document})});
      return rows.length?reply(res,201,{ok:true,property:rows[0]}):reply(res,503,{ok:false,error:"Property service unavailable"});
    }catch{return reply(res,503,{ok:false,error:"Property service unavailable"})}
  }
}
export default createHandler();
