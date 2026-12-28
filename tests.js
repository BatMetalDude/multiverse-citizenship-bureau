const assert=require('node:assert/strict');
const {traits,categories,universes,questions,match}=require('./dist/data.js');
assert.equal(questions.length,18);assert.equal(universes.length,32);assert.equal(new Set(universes.map(u=>u.id)).size,32);
for(const u of universes){assert.equal(u.profile.length,traits.length);assert(categories.includes(u.category));assert(u.profile.every(v=>v>=1&&v<=5))}
for(const q of questions){assert.equal(q.options.length,4);for(const o of q.options){assert(o.weights.every(x=>Number.isInteger(x)&&x>=0&&x<6));assert.notEqual(...o.weights)}}
const winners=new Set();
for(let n=0;n<2000;n++){let a=questions.map((_,i)=>Math.floor(Math.random()*4));let m=match(a);assert.equal(m.scores.reduce((x,y)=>x+y,0),54);assert.equal(m.ranked.length,32);assert(m.ranked.every(x=>x.affinity>=0&&x.affinity<=100));for(let j=1;j<32;j++)assert(m.ranked[j-1].distance<=m.ranked[j].distance);assert.deepEqual(m,match(a));winners.add(m.ranked[0].universe.id)}
assert.throws(()=>match([]));assert.throws(()=>match(Array(18).fill(9)));assert(winners.size>=15);
console.log('PASS: 32 profiles, 18 questions, 2,000 deterministic matching runs; '+winners.size+' distinct winners observed.');
