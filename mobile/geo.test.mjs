import test from "node:test";import assert from "node:assert/strict";import {validPoint,measurePolygon,distanceMeters,polygonFeature} from "./geo.mjs";
const ring=[[-84,42],[-83.999,42],[-83.999,42.001],[-84,42.001]];
test("valid longitude latitude",()=>{assert.ok(validPoint([-84,42]));assert.equal(validPoint([42,-184]),false);assert.equal(validPoint([NaN,2]),false)});
test("Michigan test polygon approximately 2.27 acres",()=>{assert.ok(Math.abs(measurePolygon(ring)-2.27)<.02);assert.ok(Math.abs(measurePolygon(ring)-measurePolygon([...ring].reverse()))<1e-8)});
test("reject crossed or degenerate boundaries",()=>{assert.equal(measurePolygon([ring[0],ring[2],ring[1],ring[3]]),null);assert.equal(measurePolygon([ring[0],ring[1],ring[1]]),null);assert.equal(measurePolygon([[179,0],[-179,0],[179,1]]),null)});
test("closed GeoJSON output does not mutate source",()=>{const f=polygonFeature(ring);assert.deepEqual(f.geometry.coordinates[0][0],f.geometry.coordinates[0].at(-1));assert.equal(ring.length,4)});
test("one degree along equator about 111 km",()=>assert.ok(Math.abs(distanceMeters([[0,0],[1,0]])-111195)<5));
test("invalid distance is unknown",()=>assert.equal(distanceMeters([[0,0]]),null));
