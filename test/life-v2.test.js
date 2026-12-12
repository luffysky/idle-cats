import test from 'node:test';import assert from 'node:assert/strict';import {createCat,step,pet} from '../public/v2/life.js';
test('hungry cat selects bowl',()=>{const c=createCat('a','a',0,0);step([c],.1);assert.equal(c.target,'bowl');});
test('two cats reserve different furniture',()=>{const a=createCat('a','a',0,0),b=createCat('b','b',0,0);step([a,b],.1);assert.notEqual(a.target,b.target);});
test('pet releases reservation',()=>{const c=createCat('a','a',0,0);step([c],.1);pet(c);assert.equal(c.target,null);assert.equal(c.bond,1);});
test('arrival restores need',()=>{const c=createCat('a','a',65,205);for(let i=0;i<30;i++)step([c],.1);assert.ok(c.needs.hunger>45);});
