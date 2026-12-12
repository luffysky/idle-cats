import {createCat,traits} from './life.js';
export const KEY='snowrealm.catlife.v2';
export function defaults(){return [createCat('a','橘橘',100,120,'playful'),createCat('b','奶糖',230,160,'sleepy')];}
export function decode(raw){try{const v=JSON.parse(raw);if(v.version!==1||!Array.isArray(v.cats)||v.cats.length!==2||new Set(v.cats.map(c=>c.id)).size!==2)return defaults();return v.cats.map((c,i)=>{const d=defaults()[i];if(c.id!==d.id||!Object.hasOwn(traits,c.trait)||!Number.isFinite(c.bond)||c.bond<0)throw Error('invalid');const n=createCat(c.id,typeof c.name==='string'?c.name.slice(0,24):d.name,d.x,d.y,c.trait);n.bond=Math.floor(c.bond);for(const k of Object.keys(n.needs)){if(!Number.isFinite(c.needs?.[k]))throw Error('invalid');n.needs[k]=Math.max(0,Math.min(100,c.needs[k]));}for(const k of ['bed','bowl','water','toy'])if(Number.isSafeInteger(c.visits?.[k])&&c.visits[k]>=0)n.visits[k]=c.visits[k];return n;});}catch{return defaults();}}
export function load(storage){try{return decode(storage.getItem(KEY));}catch{return defaults();}}
export function save(storage,cats){try{storage.setItem(KEY,JSON.stringify({version:1,cats}));return true;}catch{return false;}}
