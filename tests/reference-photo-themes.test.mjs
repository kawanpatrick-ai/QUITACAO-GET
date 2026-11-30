import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');

test('Madara artwork is the applied visual layer, not a user-selectable theme registry entry',()=>{
 const layout=read('app/layout.jsx');
 const css=read('app/madara-visual-theme.css');
 const themes=read('lib/crm-themes.mjs');
 assert.match(layout,/data-crm-theme="madara"/);
 assert.match(css,/madara-banner\.svg/);
 assert.match(css,/madara-sidebar\.svg/);
 assert.doesNotMatch(themes,/id:'naruto'|id:'sasuke'/);
});

test('the GET logo and the three-tomoe Sharingan accent both remain in the CRM shell',()=>{
 const shell=read('components/crm-shell.jsx');
 const mark=read('public/themes/madara-sharingan.svg');
 assert.ok(shell.includes('get-crm-wordmark.svg'));
 assert.ok(shell.includes('madara-sharingan.svg'));
 assert.equal((mark.match(/class="tomoe"/g)||[]).length,3);
});
