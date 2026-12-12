import test from 'node:test';import assert from 'node:assert/strict';import {fresh,tick,action,restore,rate,MAX_OFFLINE} from '../public/engine.js';
test('one complete lap pays each cat',()=>{const s=fresh();tick(s,12);assert.equal(s.coins,112)});
test('merge conserves count and charges fee',()=>{const s=fresh();assert.ok(action(s,'merge'));assert.equal(s.cats.length,2);assert.equal(s.coins,85);assert.equal(s.cats[0].level,1)});
test('unaffordable purchase does not mutate',()=>{const s=fresh();s.coins=0;const before=JSON.stringify(s);assert.equal(action(s,'add'),false);assert.equal(JSON.stringify(s),before)});
test('offline reward capped',()=>{const s=fresh();s.savedAt=1000;const out=restore(JSON.stringify(s),1000+1e9);assert.equal(out.reward,Math.floor(rate(s)*MAX_OFFLINE*.5))});
test('invalid save rejected',()=>assert.throws(()=>restore('{}')));
