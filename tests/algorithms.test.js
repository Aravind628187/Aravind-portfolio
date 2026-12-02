import test from 'node:test';
import assert from 'node:assert/strict';
import { kMeans, linearRegression, textSimilarity } from '../src/lib/algorithms.js';

test('k-means separates two clouds, minimizes within-cluster error, and converges', () => {
  const p = [{x:0,y:0},{x:0,y:2},{x:10,y:10},{x:10,y:12}];
  const r = kMeans(p,2);
  assert.deepEqual(r.centroids,[{x:0,y:1},{x:10,y:11}]);
  assert.deepEqual(r.assignments,[0,0,1,1]);
  assert.equal(r.inertia,4); assert.ok(r.converged);
});
test('k-means rejects impossible k and insufficient distinct seeds', () => {
  assert.throws(()=>kMeans([{x:0,y:0}],2));
  assert.throws(()=>kMeans([{x:0,y:0},{x:0,y:0}],2));
});
test('least squares recovers a known line with correct error metrics', () => {
  const r=linearRegression([{x:0,y:1},{x:1,y:3},{x:2,y:5}]);
  assert.equal(r.slope,2);assert.equal(r.intercept,1);assert.equal(r.r2,1);assert.equal(r.rmse,0);
});
test('regression handles constant targets and rejects vertical datasets', () => {
  assert.equal(linearRegression([{x:0,y:3},{x:1,y:3}]).r2,null);
  assert.throws(()=>linearRegression([{x:1,y:0},{x:1,y:2}]));
});
test('cosine similarity is case/punctuation insensitive, symmetric, and bounded', () => {
  assert.ok(Math.abs(textSimilarity('AI, Python!','python ai').score-1)<1e-12);
  assert.equal(textSimilarity('cat','dog').score,0);
  const a=textSimilarity('python data data','data engineering').score;
  assert.equal(a,textSimilarity('data engineering','python data data').score);
  assert.ok(a>0&&a<1);
});
test('text similarity handles Unicode and rejects punctuation-only input',()=>{
  assert.equal(textSimilarity('తెలుగు','తెలుగు').score,1);
  assert.throws(()=>textSimilarity('...','words'));
});

test('k=1 recovers the dataset mean, including duplicate points',()=>{
 const r=kMeans([{x:2,y:4},{x:2,y:4},{x:8,y:10}],1);
 assert.deepEqual(r.centroids,[{x:4,y:6}]);assert.equal(r.inertia,48);
});
