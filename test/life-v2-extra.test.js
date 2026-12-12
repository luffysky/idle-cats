import test from 'node:test';import assert from 'node:assert/strict';import {route} from '../public/v2/nav.js';import {createCat,step,pet} from '../public/v2/life.js';import {decode,save,load,defaults} from '../public/v2/store.js';
test('route avoids table',()=>{const p=route(100,100,290,100);assert.ok(p.length);assert.ok(p.every(([x,y])=>!(x>=145&&x<=215&&y>=65&&y<=150)));});
test('traits change choice',()=>{const a=createCat('a','a',100,120,'sleepy');step([a],.1);assert.equal(a.target,'bed');});
test('pet cooldown',()=>{const a=createCat('a','a',100,120);assert.equal(pet(a),true);assert.equal(pet(a),false);assert.equal(a.bond,1);});
test('save roundtrip and invalid fallback',()=>{const m=new Map(),s={setItem:(k,v)=>m.set(k,v),getItem:k=>m.get(k)};const c=defaults();c[0].bond=7;assert.ok(save(s,c));assert.equal(load(s)[0].bond,7);assert.equal(decode('broken').length,2);});
