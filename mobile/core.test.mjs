import test from 'node:test';import assert from 'node:assert/strict';import {positive,soilPh,gridAcres,estimatePackages,validDate} from './core.mjs';
test('positive values reject blank, zero, negative, infinity',()=>{for(const v of ['',0,-2,Infinity,'x'])assert.equal(positive(v),null);assert.equal(positive('1.5'),1.5)});
test('soil pH range',()=>{assert.equal(soilPh('6.2'),6.2);assert.equal(soilPh(''),null);assert.equal(soilPh('15'),null)});
test('grid area full rectangle',()=>assert.ok(Math.abs(gridAcres([[0,0],[1,0],[1,1],[0,1]])-7.41316)<0.001));
test('invalid polygons rejected',()=>{for(const p of [[[0,0],[1,1],[0,1],[1,0]],[[0,0],[0.1,0],[0.2,0]],[[0,0],[1,0],[1,0]],[[0,0],[2,0],[1,1]]])assert.equal(gridAcres(p),null)});
test('property-wide rounding happens after combining plots',()=>assert.deepEqual(estimatePackages([{acres:.4},{acres:.4}],.5,25),{acres:.8,units:2,total:50,costPerAcre:62.5}));
test('unknown price remains unknown and invalid inputs fail',()=>{assert.equal(estimatePackages([{acres:1}],.5,'').total,null);assert.equal(estimatePackages([{acres:0}],.5,25),null);assert.equal(estimatePackages([{acres:1}],0,25),null)});
test('calendar validates dates',()=>{assert.equal(validDate('2027-02-28'),true);assert.equal(validDate('2027-02-29'),false);assert.equal(validDate('2027-13-01'),false)});
