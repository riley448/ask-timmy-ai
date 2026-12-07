// Local-property coordinate validation and approximate spherical area.
// Coordinates are longitude, latitude in degrees. Not a survey.
const rad=Math.PI/180,R=6371008.8,acre=4046.8564224;
export function point(v){
  if(!Array.isArray(v)||v.length!==2||!v.every(Number.isFinite)||Math.abs(v[0])>180||Math.abs(v[1])>85)throw Error("Invalid coordinates");
  return [...v];
}
const same=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
const on=(a,b,c)=>Math.abs(cross(a,b,c))<1e-14&&c[0]>=Math.min(a[0],b[0])&&c[0]<=Math.max(a[0],b[0])&&c[1]>=Math.min(a[1],b[1])&&c[1]<=Math.max(a[1],b[1]);
function intersects(a,b,c,d){return cross(a,b,c)*cross(a,b,d)<0&&cross(c,d,a)*cross(c,d,b)<0||on(a,b,c)||on(a,b,d)||on(c,d,a)||on(c,d,b)}
export function areaAcres(ring){let sum=0;for(let i=0;i<ring.length-1;i++){const [x,y]=ring[i],[u,v]=ring[i+1];sum+=(u-x)*rad*(Math.sin(y*rad)+Math.sin(v*rad));}return Math.abs(sum*R*R/2)/acre}
export function polygon(v){
  if(!Array.isArray(v)||v.length<3||v.length>201)throw Error("Invalid polygon");
  const ring=v.map(point);if(same(ring[0],ring.at(-1)))ring.pop();
  if(ring.length<3||ring.length>200||new Set(ring.map(p=>p.join(","))).size!==ring.length)throw Error("Duplicate or missing vertices");
  for(let k=0;k<2;k++)if(Math.max(...ring.map(p=>p[k]))-Math.min(...ring.map(p=>p[k]))>0.25)throw Error("Unsupported extent");
  const n=ring.length;for(let i=0;i<n;i++)for(let j=i+2;j<n;j++){if(i===0&&j===n-1)continue;if(intersects(ring[i],ring[(i+1)%n],ring[j],ring[(j+1)%n]))throw Error("Intersecting edges");}
  const closed=[...ring,ring[0]];if(areaAcres(closed)<0.0001)throw Error("Zero area");return closed;
}
