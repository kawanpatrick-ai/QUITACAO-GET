import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');

test('the live application loads the Madara visual layer over the real CRM layout',()=>{
 const layout=read('app/layout.jsx');
 for(const legacy of ['anime-themes.css','anime-immersive.css','anime-header-banners.css']) assert.doesNotMatch(layout,new RegExp(legacy));
 assert.match(layout,/corporate-design\.css/);
 assert.match(layout,/madara-visual-theme\.css/);
 assert.match(layout,/data-crm-theme="madara"/);
});

test('the Madara visual layer decorates real CRM content instead of replacing it with a static screen',()=>{
 const css=read('app/madara-visual-theme.css');
 for(const selector of ['.app-shell','.app-sidebar','.app-content','.reference-panel','.task-board','.reference-table']) {
  assert.ok(css.includes(selector));
 }
 assert.match(css,/madara-banner\.svg/);
 assert.match(css,/madara-sidebar\.svg/);
 assert.match(css,/prefers-reduced-motion/);
});
