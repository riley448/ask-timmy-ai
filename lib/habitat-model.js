import {polygon,point,areaAcres} from "./habitat-geometry.js";
const types=new Set(["stand","blind","camera","mineral","feeder","bedding","water","access","screening","other"]);
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const clean=(v,max=100)=>{if(typeof v!=="string"||!v.trim()||v.length>max)throw Error("Invalid text");return v.trim()};
const optional=(v,max)=>v==null||v===""?"":clean(v,max);
function identifier(v){if(typeof v!=="string"||!uuid.test(v))throw Error("Invalid ID");return v.toLowerCase()}
function list(v,max,fn){if(!Array.isArray(v)||v.length>max)throw Error("Invalid collection");const a=v.map(fn);if(new Set(a.map(x=>x.id)).size!==a.length)throw Error("Duplicate IDs");return a}
export function normalizeProperty(input){
  if(!input||typeof input!=="object"||Array.isArray(input))throw Error("Invalid property");
  const boundary=input.boundary==null?null:polygon(input.boundary);
  const plots=list(input.plots??[],100,p=>{
    const ring=p.boundary==null?null:polygon(p.boundary),manual=p.manualAcres??null,ph=p.soilPh??null;
    if(manual!==null&&(!Number.isFinite(manual)||manual<=0||manual>100000))throw Error("Invalid acreage");
    if(ph!==null&&(!Number.isFinite(ph)||ph<0||ph>14))throw Error("Invalid pH");
    return {id:identifier(p.id),name:clean(p.name),boundary:ring,acres:ring?areaAcres(ring):manual,manualAcres:manual,soilPh:ph,crop:optional(p.crop,120),notes:optional(p.notes,2000)};
  });
  const pins=list(input.pins??[],500,p=>{if(!types.has(p.type))throw Error("Invalid pin type");return {id:identifier(p.id),name:clean(p.name),type:p.type,location:point(p.location),notes:optional(p.notes,1000)}});
  return {name:clean(input.name),center:point(input.center),boundary,acres:boundary?areaAcres(boundary):null,plots,pins};
}
export function isPropertyId(v){return typeof v==="string"&&uuid.test(v)}
