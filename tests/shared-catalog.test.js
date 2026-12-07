import test from "node:test";
import assert from "node:assert/strict";
import {approvedCatalog,isCatalogReleased,productsForProgram,plantingWindow,seedPackages} from "../lib/shared-catalog.js";
const releaseAt = "2030-01-01T00:00:00Z", now = Date.parse(releaseAt);
const options = {releaseAt,now,approved:true};
const snapshot = {releaseAt,products:[
  {id:"test-seed",name:"Example Seed",category:"seed",packages:[{format:"small",coverageAcres:0.5}],plantingWindows:{"north:fall":{status:"provided",startMonth:8,endMonth:9}},internalNotes:"private"},
  {id:"test-liquid",name:"Example Liquid",category:"liquid",packages:[{format:"jug",coverageAcres:1}],applicationRate:1},
  {id:"test-feed",name:"Example Feed",category:"feed",imageUrl:"https://untrusted.invalid/example.png"}
]};
test("one millisecond before release is closed",()=>assert.equal(approvedCatalog(snapshot,{...options,now:now-1}),null));
test("exact boundary opens only after approval",()=>{assert.equal(isCatalogReleased(options),true);assert.equal(approvedCatalog(snapshot,{...options,approved:false}),null);});
test("invalid date and snapshot mismatch fail closed",()=>{assert.equal(isCatalogReleased({...options,releaseAt:"2030-02-30T00:00:00Z"}),false);assert.throws(()=>approvedCatalog({...snapshot,releaseAt:"2031-01-01T00:00:00Z"},options));});
test("shared program routing retains all appropriate categories",()=>{const p=approvedCatalog(snapshot,options);assert.deepEqual(productsForProgram(p,"planting").map(x=>x.id),["test-seed"]);assert.equal(productsForProgram(p,"planner").length,3);assert.equal(productsForProgram(p,"fertility")[0].id,"test-liquid");assert.deepEqual(productsForProgram(p,"toString"),[]);});
test("unprovided windows remain unknown",()=>{const [p]=approvedCatalog(snapshot,options);assert.equal(plantingWindow(p,"north","fall").startMonth,8);assert.equal(plantingWindow(p,"south","spring"),null);});
test("seed package quantities round up, no liquid dose inference",()=>{const [s,l]=approvedCatalog(snapshot,options);assert.equal(seedPackages(s,1.1)[0].units,3);assert.deepEqual(seedPackages(l,1),[]);assert.equal(l.packages[0].coverageAcres,null);assert.equal(l.applicationRate,undefined);});
test("private fields and untrusted images excluded",()=>{const [s,,f]=approvedCatalog(snapshot,options);assert.equal(s.internalNotes,undefined);assert.equal(f.imageUrl,null);});
test("duplicate IDs rejected",()=>assert.throws(()=>approvedCatalog({...snapshot,products:[snapshot.products[0],snapshot.products[0]]},options)));
