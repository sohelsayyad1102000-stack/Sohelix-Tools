import {test} from 'node:test';
import assert from 'node:assert/strict';
import {fitRect, bestJpeg} from '../src/lib/form-image.js';
test('contain preserves entire signature and centers on canvas', ()=>{
  assert.deepEqual(fitRect(400,100,140,60,'contain'),{x:0,y:12.5,w:140,h:35});
});
test('crop fills portrait and supports positioning without distortion', ()=>{
  assert.deepEqual(fitRect(400,200,200,200,'crop',0,0.5),{x:0,y:0,w:400,h:200});
  assert.equal(fitRect(400,200,200,200,'crop',1).x,-200);
});
test('highest fitting quality is selected; impossible target returns null', async ()=>{
  const encode=async q=>({size:Math.round(1000+q*20000),quality:q});
  assert.equal((await bestJpeg(encode, 30000)).quality,0.98);
  const b=await bestJpeg(encode,10000);
  assert.ok(b.size<=10000 && b.size>=9980);
  assert.equal(await bestJpeg(encode,1000),null);
});
