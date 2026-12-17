import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {validateArchive,integrate,sun,stockAt,driftAt,seeded,guided,isDemo,altitudes} from '../src/physics.js';
const {episodes}=JSON.parse(readFileSync(new URL('../public/data/meta.json',import.meta.url)));
const near=(x,y,eps=1e-8)=>assert.ok(Math.abs(x-y)<=eps,`${x} ≠ ${y}`);
for(const ep of Object.values(episodes)){
  test(ep.id+' · continuité, bilan, reproductibilité',()=>{
    validateArchive(ep);
    for(const z of altitudes) for(const k of [.1,.25,.5]){
      for(const [i,b] of integrate(ep,z,k).entries()){
        near(b.residual,0);
        for(const key of ['exposed','buried','exported','swe'])assert.ok(b[key]>=-1e-10);
        if(isDemo(ep))assert.equal(b.watts,null);
        else near(b.watts,-ep.hours[i].deltaAlpha*ep.hours[i].sw);
      }
    }
    const x=stockAt(ep,30.5);
    for(let t of [0,191,70.3,30.5]){
      assert.ok(driftAt(ep,t).every(Number.isFinite));
      assert.ok(stockAt(ep,t).every(v=>v>=0&&v<=1));
    }
    assert.deepEqual(x, stockAt(ep,30.5));
  });
}
test('31 août · prédominance humide',()=>{
  const rows=episodes['2023-08-26_0902'].hours.filter(h=>h.date==='2023-08-31');
  near(rows.reduce((a,h)=>a+h.wetRate,0),41.55,.02);
  near(rows.reduce((a,h)=>a+h.depRate,0),42.21,.02);
});
test('aucune assimilation des données manquantes à zéro',()=>{
  const ep=structuredClone(Object.values(episodes)[0]);
  ep.hours[4].depRate=null;
  assert.throws(()=>validateArchive(ep));
  assert.throws(()=>integrate(ep));
  assert.throws(()=>integrate({isLive:true,hours:[{}]}));
});
test('soleil · orientation, saison et fuseau',()=>{
  const a=sun('2023-06-21',13.85);
  near(a.el,61.24,.5);near(a.az,180,2);
  assert.ok(sun('2023-06-21',8).x>0&&sun('2023-06-21',19).x<0);
  assert.ok(sun('2023-12-21',12.85,-7).el<16);
  assert.ok(sun('2023-08-18',0).el<0);
});
test('récit monotone et génération déterministe',()=>{
  const a=seeded(),b=seeded();
  for(let i=1;i<=1200;i++){assert.equal(a(),b());assert.ok(guided(i/24)>=guided((i-1)/24));}
  assert.equal(guided(0),11);assert.equal(guided(50),62);
});

test('eau, âge de la neige et humidité par altitude',()=>{
  for(const ep of Object.values(episodes))for(const z of altitudes){
    let prev=0;
    for(const x of integrate(ep,z)){
      near(x.waterResidual,0);
      assert.ok(x.runoff>=prev && x.liquid>=0 && x.liquid<=.05*x.swe+1e-10);
      assert.ok(x.ageHours>=0 && x.maturity>=0 && x.maturity<=1 && x.wetness>=0 && x.wetness<=1);
      if(!x.swe)assert.equal(x.ageHours,0);
      prev=x.runoff;
    }
  }
});
test('chute, vieillissement puis fonte totale',()=>{
  const h={precip:2,rainSnowM:1900,ta:-4,sw:0,depRate:0};
  const [first,second,last]=integrate({hours:[h,{...h,precip:0},{...h,precip:0,ta:20}]});
  near(first.swe,2);near(first.ageHours,0);near(second.ageHours,1);
  near(last.swe,0);near(last.runoff,2);near(last.ageHours,0);
});
