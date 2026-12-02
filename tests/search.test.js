import test from 'node:test';
import assert from 'node:assert/strict';
import { fuzzyScore } from '../src/lib/search.js';
test('command search supports exact phrases, subsequences, and no matches',()=>{
 assert.ok(fuzzyScore('resume','AI/ML Resume')>fuzzyScore('rsm','AI/ML Resume'));
 assert.ok(fuzzyScore('bfg','BIForge Case studies')>0);
 assert.equal(fuzzyScore('zzzzz','Contact'),0);
});
test('empty queries retain commands and search ignores case',()=>{
 assert.ok(fuzzyScore('','About')>0);
 assert.equal(fuzzyScore('LAB','AI Playground / Lab'),fuzzyScore('lab','AI Playground / Lab'));
});
