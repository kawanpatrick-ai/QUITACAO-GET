import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');

test('Madara is the applied visual theme, while older generic anime theme layers remain absent',()=>{
 const layout=read('app/layout.jsx');
 const settings=read('app/configuracoes/page.jsx');
 const shell=read('components/crm-shell.jsx');
 assert.match(layout,/madara-visual-theme\.css/);
 assert.match(layout,/data-crm-theme="madara"/);
 assert.doesNotMatch(layout,/anime-themes|anime-immersive|anime-header-banners/);
 assert.doesNotMatch(settings,/Naruto|Sasuke|Madara|CRM_THEMES|Escolha um tema/);
 assert.match(shell,/madara-sharingan\.svg/);
 assert.doesNotMatch(shell,/naruto|sasuke/i);
});

test('the GET Assessoria Financeira wordmark remains the company identity',()=>{
 const shell=read('components/crm-shell.jsx');
 const layout=read('app/layout.jsx');
 assert.match(shell,/get-crm-wordmark\.svg/);
 assert.match(layout,/GET Assessoria Financeira/);
});
