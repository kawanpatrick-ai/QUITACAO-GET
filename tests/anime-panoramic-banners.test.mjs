import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');

test('Madara vector artwork is used as the page banner and sidebar portrait',()=>{
 const layout=read('app/layout.jsx');
 const css=read('app/madara-visual-theme.css');
 assert.match(layout,/madara-visual-theme\.css/);
 assert.match(layout,/data-crm-theme="madara"/);
 assert.match(css,/madara-banner\.svg/);
 assert.match(css,/madara-sidebar\.svg/);
 assert.match(css,/\.app-content::before/);
 assert.match(css,/\.app-sidebar::before/);
 assert.ok(existsSync(new URL('../public/themes/madara-banner.svg',import.meta.url)));
 assert.ok(existsSync(new URL('../public/themes/madara-sidebar.svg',import.meta.url)));
});
