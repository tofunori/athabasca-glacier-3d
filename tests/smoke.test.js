import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {resolveSmoke} from "../src/smoke.js";

const db=JSON.parse(readFileSync("src/visibility.json"));
const {episodes}=JSON.parse(readFileSync("public/data/meta.json"));
const id="2023-06-11_18";
const active={t:35.85,daod:.6579,pm25:145.705,plume:.9456,depCum:8.7095};
test("12 juin, 11 h 51 · l'image modifie le voile et laisse les données intactes",()=>{
  const s=Object.freeze({...active});
  const model=resolveSmoke(s,db[id],"model");
  const camera=resolveSmoke(s,db[id],"photo");
  assert.equal(model.tau,s.daod);
  assert.equal(camera.original,model.original);
  assert.ok(camera.tau<.25 && camera.low<model.low && camera.sky<model.sky);
  assert.deepEqual(s,active);
});
test("images manquantes, pluie, faible lumière et profils",()=>{
  const gap=[[100,60,100],null,[100,60,100]];
  for(const t of [.5,1,1.5]) assert.equal(resolveSmoke({...active,t},gap).tau,active.daod);
  assert.equal(resolveSmoke(active,undefined).tau,active.daod);
  assert.equal(resolveSmoke(active,db[id],"photo","low").low,1);
  assert.equal(resolveSmoke(active,db[id],"photo","high").low,0);
  assert.equal(resolveSmoke(active,db[id],"photo","diffuse").low,-1);
  assert.equal(resolveSmoke({...active,plume:0},db[id],"photo","auto",true).tau,0);
  assert.equal(resolveSmoke({...active,daod:0},db[id]).tau,0);
});
test("toutes les archives, zéro ajout de fumée par la webcam",()=>{
  let photos=0;
  for(const [eid,ep] of Object.entries(episodes)){
    for(const s of ep.hours){
      const a=resolveSmoke(s,db[eid]);
      const b=resolveSmoke(s,db[eid],"model");
      assert.ok(a.tau>=0 && a.tau<=b.tau && a.low>=0 && a.low<=1);
      assert.equal(!!a.current,!!s.cam);
      if(a.current)photos++;
      if(s.sw<40||s.precip>=.2||s.clLow>=.75||!s.cam)assert.equal(a.weight,0);
      if(s.daod!=null)assert.equal(b.tau,Math.max(0,s.daod));
    }
  }
  assert.equal(photos,720);
});
