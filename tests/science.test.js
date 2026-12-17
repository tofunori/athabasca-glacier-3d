import {test} from 'node:test';
import assert from 'node:assert/strict';
import table from '../src/biosnicar.json' with {type:'json'};
import field from '../src/terrain2018.json' with {type:'json'};
import {spectrum} from '../src/optics.js';
test('60 états optiques uniques avec référence propre à chaque paire angle–rayon',()=>{
  assert.equal(table.rows.length,60);
  assert.equal(new Set(table.rows.map(r=>r.slice(0,3).join('|'))).size,60);
  for(const z of [30,50,70])for(const r of [100,250,500,1000]){
    let last=1;
    for(const ppb of [0,10,50,100,500]){
      const v=spectrum(z,r,ppb,500);
      assert.ok(v.clean>=v.polluted && v.polluted<=last && v.polluted>0);
      assert.ok(v.scenario.length===12 && v.scenario.every(x=>x>=0&&x<=1));
      assert.ok(Math.abs(v.delta*500+v.watts)<1e-9);
      assert.equal(spectrum(z,r,ppb,0).watts,0);
      last=v.polluted;
    }
  }
  assert.equal(spectrum(50,250,100,500).polluted,.7656726);
  assert.throws(()=>spectrum(20,120,1,300));
});
test('station sur glace, observations et arrondis',()=>{
  assert.equal(field.days.length,8);
  field.days.forEach((d,i)=>{
    assert.ok(d.alpha>0&&d.alpha<.3);
    assert.equal(d.date,'2018-08-'+(21+i));
  });
  assert.equal(Object.keys(field.metrics).length,5);
  for(const metric of Object.values(field.metrics)){
    assert.equal(metric.n,192);
    assert.equal(metric.outside_rounding,0);
  }
});
