// WGS84 longitude, latitude. Local polygons only; approximate spherical acreage, not a survey.
const R=6371008.8,rad=Math.PI/180;
export const MAP_STYLES={satellite:"mapbox://styles/mapbox/satellite-v9",hybrid:"mapbox://styles/mapbox/satellite-streets-v12",terrain:"mapbox://styles/mapbox/outdoors-v12"};
export const validPoint=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)&&Math.abs(p[0])<=180&&Math.abs(p[1])<=85;
const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
const on=(a,b,c)=>Math.abs(cross(a,b,c))<1e-14&&c[0]>=Math.min(a[0],b[0])&&c[0]<=Math.max(a[0],b[0])&&c[1]>=Math.min(a[1],b[1])&&c[1]<=Math.max(a[1],b[1]);
const intersects=(a,b,c,d)=>cross(a,b,c)*cross(a,b,d)<0&&cross(c,d,a)*cross(c,d,b)<0||on(a,b,c)||on(a,b,d)||on(c,d,a)||on(c,d,b);
export function measurePolygon(points){
 if(!Array.isArray(points)||points.length<3||points.length>200||!points.every(validPoint)||new Set(points.map(p=>p.join(","))).size!==points.length)return null;
 for(let k=0;k<2;k++)if(Math.max(...points.map(p=>p[k]))-Math.min(...points.map(p=>p[k]))>.25)return null;
 let sum=0;
 for(let i=0;i<points.length;i++){
  const a=points[i],b=points[(i+1)%points.length];
  sum+=(b[0]-a[0])*rad*(Math.sin(a[1]*rad)+Math.sin(b[1]*rad));
  for(let j=i+2;j<points.length;j++){if(i===0&&j===points.length-1)continue;if(intersects(a,b,points[j],points[(j+1)%points.length]))return null;}
 }
 const acres=Math.abs(sum)*R*R/2/4046.8564224;
 return acres>.0001?acres:null;
}
export function distanceMeters(points){
 if(!Array.isArray(points)||points.length<2||!points.every(validPoint))return null;
 let sum=0;for(let i=1;i<points.length;i++){const a=points[i-1],b=points[i];const h=Math.sin((b[1]-a[1])*rad/2)**2+Math.cos(a[1]*rad)*Math.cos(b[1]*rad)*Math.sin((b[0]-a[0])*rad/2)**2;sum+=2*R*Math.asin(Math.sqrt(Math.min(1,Math.max(0,h))));}return sum;
}
export function featureCollection(features){return {type:"FeatureCollection",features};}
export function polygonFeature(points,properties={}){return measurePolygon(points)===null?null:{type:"Feature",properties,geometry:{type:"Polygon",coordinates:[[...points,points[0]]]}};}
