// Coordinates in the renderer: east +x, north -z, up +y. MDT for historical runs.
const rad = Math.PI / 180;
export const clamp = (x, a=0, b=1) => Math.max(a, Math.min(b, x));
export function sun(date, hour, offset=-6) {
  const year = Number(date.slice(0,4));
  const start = Date.UTC(year,0,1);
  const n = (Date.parse(date)-start)/86400000;
  const days = (Date.UTC(year+1,0,1)-start)/86400000;
  const g = 2*Math.PI/days*(n+(hour-12)/24);
  const {cos:c, sin:s} = Math;
  const eq = 229.18*(.000075+.001868*c(g)-.032077*s(g)-.014615*c(2*g)-.040849*s(2*g));
  const dec = .006918-.399912*c(g)+.070257*s(g)-.006758*c(2*g)+.000907*s(2*g)-.002697*c(3*g)+.00148*s(3*g);
  const ha = ((hour-offset)*15+eq/4-117.2555-180)*rad;
  const lat = 52.1955*rad;
  const x = -c(dec)*s(ha);
  const y = s(lat)*s(dec)+c(lat)*c(dec)*c(ha);
  const z = s(lat)*c(dec)*c(ha)-c(lat)*s(dec);
  return {x,y,z,el:Math.asin(clamp(y,-1,1))/rad,az:(Math.atan2(x,-z)/rad+360)%360};
}

// A sensitivity experiment, not an inference from the thesis. Stocks in mg/m²,
// snow water equivalent in mm. No inference about black carbon fractions.
export const altitudes = [2050, 2180, 2450, 2650, 2850, 3100, 3400];
export const isDemo = ep => ep.id === "2024-07-22_29";
export const sourceType = ep => ep.isLive ? "Prévision · dépôt indisponible" :
  isDemo(ep) ? "Feu illustratif · ERA5" : "Dépôt modélisé · RAQDPS";
export function integrate(ep, height=2180, wash=.25) {
  let exposed=0, buried=0, exported=0, swe=0, total=0, energy=0;
  let ageHours=0,liquid=0,waterIn=0,runoff=0;
  const hours = ep.hours;
  return hours.map((h,i)=>{
    if (ep.isLive || h.depRate == null || !Number.isFinite(h.depRate) || h.depRate<0)
      throw new Error("Le bilan demande des apports horaires non négatifs.");
    const air = h.ta - .0065*(height-2180);
    const snow = h.precip*clamp((height-h.rainSnowM+100)/200);
    const rain = h.precip-snow;
    const cover = 1-Math.exp(-snow/2.6);
    const add = h.depRate;
    total += add;
    // Wet inputs arrive during snow accumulation, dry inputs on top.
    const sink = (exposed+.5*Math.min(add,h.wetRate||0))*cover;
    buried += sink;
    exposed += add-sink;
    // Track age weighted by SWE. New snow has age zero. Uniform ablation.
    ageHours=swe+snow>0 ? (ageHours+1)*swe/(swe+snow) : 0;
    swe += snow;
    waterIn+=h.precip;
    const melt = Math.min(swe,Math.max(0,.14*(air-1)+.0018*Math.max(0,h.sw-220)));
    const release = swe>0 ? buried*melt/swe : 0;
    buried -= release;
    exposed += release;
    swe -= melt;
    if(swe<1e-9) ageHours=0;
    // One-hour bucket. The liquid capacity is a scenario parameter (5% SWE).
    const available=liquid+rain+melt;
    liquid=Math.min(available,.05*swe);
    const drainage=available-liquid;
    runoff+=drainage;
    const waterResidual=waterIn-swe-liquid-runoff;
    const wetness=swe>0 ? clamp(liquid/(.05*swe)) : clamp(drainage/2);
    const maturity=swe>0 ? 1-Math.exp(-ageHours/48) : 0;
    const out = exposed*(1-Math.exp(-wash*(rain+melt)/10));
    exported += out;
    exposed -= out;
    const residual = total-exposed-buried-exported;
    // Separate diagnostic using only the archived proxy, not this stock estimate.
    const watts = Number.isFinite(h.deltaAlpha) && Number.isFinite(h.sw) && !isDemo(ep)
      ? -h.deltaAlpha*h.sw : null;
    if(watts!==null) energy += watts*.0036;
    return {total, exposed,buried,exported,swe,residual,watts,ageHours,maturity,liquid,
      wetness,runoff,drainage,waterIn,waterResidual,snow,rain,melt,energy:watts===null?null:energy};
  });
}

const cache=new WeakMap();
export function histories(ep) {
  if(!cache.has(ep)) {
    let east=0, south=0;
    const drift = ep.hours.map((h,i)=>{
      const a=ep.hours[Math.max(0,i-1)];
      if(i) {
        east -= Math.sin(a.wdir*rad)*a.u;
        south += Math.cos(a.wdir*rad)*a.u;
      }
      return [east,south];
    });
    cache.set(ep,{drift,bands:ep.isLive?[]:altitudes.map(z=>integrate(ep,z)),
      bounds:ep.isLive?[]:[.1,.5].map(k=>integrate(ep,2180,k))});
  }
  return cache.get(ep);
}
export function driftAt(ep,t) {
  const {drift}=histories(ep);
  const i=Math.floor(t), b=drift[Math.min(i+1,drift.length-1)];
  return drift[i].map((v,j)=>(v+(b[j]-v)*(t-i))*.036);
}
export function stockAt(ep,t) {
  const {bands}=histories(ep);
  const i=Math.floor(t);
  return [0,3,6].map(j=> {
    const a=bands[j]?.[i]?.exposed??0;
    const b=bands[j]?.[i+1]?.exposed??a;
    return 1-Math.exp(-(a+(b-a)*(t-i))/100);
  });
}
export function snowStateAt(ep,t){
  const {bands}=histories(ep);
  if(!bands.length)return Array.from({length:3},()=>[0,0,0]);
  const i=Math.floor(t);
  return [0,3,6].map(j=>{
    const a=bands[j][i], b=bands[j][i+1]??a;
    return ["maturity","wetness","swe"].map(k=>a[k]+(b[k]-a[k])*(t-i));
  });
}
export function guided(seconds){
  const points=[[0,11],[5,11.5],[5.001,23],[10,24],[17,30],[23,31],[31,37],[36,40],[41,57],[46,61],[50,62]];
  const x=clamp(seconds,0,50);
  const i=points.findIndex(p=>p[0]>=x);
  if(!i)return points[0][1];
  const [a,b]=points[i-1], [c,d]=points[i];
  return b+(x-a)*(d-b)/(c-a);
}
export function chapter(t) {
  return t<=5?"01   Athabasca · Rocheuses canadiennes":t<10?"01   Le panache rejoint la vallée":t<23?"02   Les précipitations déposent des particules":
    t<36?"03   Les nuages bas masquent la vallée":"04   La neige fond, le cumul persiste";
}

export function validateArchive(ep) {
  if (!Array.isArray(ep.hours)||ep.hours.length!==192) throw Error("Durée inattendue · "+ep.id);
  let prev=0;
  const start=Date.parse(ep.hours[0].date);
  for(const [i,h] of ep.hours.entries()){
    if (h.t!==i || !Number.isFinite(start) || Date.parse(h.date)+h.h*3600000!==start+i*3600000 ||
        !['ta','precip','u','wdir','sw','rainSnowM','depRate','depCum','dryRate','wetRate'].every(k=>Number.isFinite(h[k])) ||
        Math.abs(h.depCum-prev-h.depRate)>.01001 || Math.abs(h.wetRate+h.dryRate-h.depRate)>.01001)
      throw Error("Archive incohérente · "+ep.id+" · heure "+i);
    prev=h.depCum;
  }
}
export function seeded(seed=10873) {
  return ()=>{ seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296; };
}
