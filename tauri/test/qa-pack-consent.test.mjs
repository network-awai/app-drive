import test from 'node:test';
import assert from 'node:assert/strict';
import {fixturePackInPrompt} from '../scripts/qa-pack-consent.mjs';
import {runtimeFor} from '../src/sync-contract.js';

const id='a'.repeat(64);
const expected=new Set([id]);
const origin='https://yataverse.com';
const download=runtimeFor(origin).operations.find(operation=>operation.operation==='download');
const capability=`Capability: ${download.capability}`;
const categories=`Data categories: ${download['data-categories'].join(', ')}`;
const redirects='Delivery redirects: (none)';
const prompt=[`Service: ${download.service}`,`Operation: ${download.operation}`,capability,
  `Endpoint: ${download.endpoint.origin}`,
  `Action: ${download.endpoint.routes[0].method} ${download.endpoint.routes[0]['path-prefix']}${id}`,
  categories,redirects].join('\n');

test('QA allows only a declared pack GET rendered by the canonical consent host',()=>{
  assert.equal(fixturePackInPrompt(prompt,expected),id);
  for(const variant of [
    prompt.replace('https://yataverse.com','https://other.example'),
    prompt.replace('Action: GET','Action: PUT'),
    prompt.replace('/'+id,'/'+id+'?unexpected=1'),
    prompt+'\nAction: GET /awai-drive/v1/packs/'+id,
    prompt.replace(id,'b'.repeat(64)),
  ])assert.equal(fixturePackInPrompt(variant,expected),undefined);
});

test('QA requires one matching capability, category list, and redirect scope',()=>{
  for(const [field,unexpected] of [
    [capability,'Capability: awai.drive.account'],
    [categories,'Data categories: encrypted-files'],
    [redirects,'Delivery redirects: https://other.example'],
  ]){
    const missing=prompt.split('\n').filter(line=>line!==field).join('\n');
    assert.equal(fixturePackInPrompt(missing,expected),undefined);
    assert.equal(fixturePackInPrompt(prompt.replace(field,unexpected),expected),undefined);
    assert.equal(fixturePackInPrompt(prompt+'\n'+unexpected,expected),undefined);
  }
});
