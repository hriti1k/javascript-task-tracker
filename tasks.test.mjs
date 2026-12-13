import test from 'node:test';
import assert from 'node:assert/strict';
import {addTask,toggleTask,removeTask} from './tasks.mjs';
test('add, toggle and remove',()=>{
  const a=addTask([], 'Study Java');
  const b=toggleTask(a,1);
  assert.equal(a[0].done,false);assert.equal(b[0].done,true);
  assert.deepEqual(removeTask(b,1),[]);
});
test('empty task rejected',()=>assert.throws(()=>addTask([], ' ')));
