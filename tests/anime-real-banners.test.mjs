import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');

test('the GET wordmark stays the company identity while Madara is the visual theme',()=>{
 const layout=read('app/layout.jsx');
 const shell=read('components/crm-shell.jsx');
 assert.match(layout,/data-crm-theme="madara"/);
 assert.match(shell,/get-crm-wordmark\.svg/);
 assert.match(shell,/get-crm-symbol\.svg/);
 assert.match(shell,/madara-sharingan\.svg/);
 assert.ok(existsSync(new URL('../public/themes/madara-sharingan.svg',import.meta.url)));
});

test('the Sharingan mark is a three-tomoe vector, not a generic spiral',()=>{
 const svg=read('public/themes/madara-sharingan.svg');
 assert.equal((svg.match(/class="tomoe"/g)||[]).length,3);
 assert.match(svg,/<circle cx="60" cy="60" r="10"/);
});
