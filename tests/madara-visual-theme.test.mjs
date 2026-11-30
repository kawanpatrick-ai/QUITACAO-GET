import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');

test('Madara theme makes the sidebar a translucent, blurred glass surface',()=>{
 const css=read('app/madara-visual-theme.css');
 assert.match(css,/background:\s*rgba\(12,8,14,\.54\)\s*!important/);
 assert.match(css,/backdrop-filter:\s*blur\(22px\)/);
 assert.match(css,/app-sidebar::before/);
 assert.match(css,/app-sidebar::after/);
});

test('the middle-top artwork preserves live CRM content and its contrast',()=>{
 const css=read('app/madara-visual-theme.css');
 assert.match(css,/app-content::before/);
 assert.match(css,/linear-gradient\(90deg/);
 assert.match(css,/reference-top-tools/);
 assert.match(css,/--ui-ink:\s*#f7f0f3/);
 assert.match(css,/--ui-muted:\s*#c7b8c0/);
});

test('mobile and reduced-motion behavior remain explicitly supported',()=>{
 const css=read('app/madara-visual-theme.css');
 assert.match(css,/@media\s*\(max-width:\s*700px\)/);
 assert.match(css,/@media\s*\(prefers-reduced-motion:\s*reduce\)/);
 assert.doesNotMatch(css,/transition:\s*all\b/i);
});
