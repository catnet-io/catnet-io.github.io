import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ansiToHtml } from '../../src/lib/ansi.mjs';

test('escapes HTML in plain text', () => {
  assert.equal(ansiToHtml('<b>&'), '&lt;b&gt;&amp;');
});

test('turns true-color codes into styled spans', () => {
  assert.equal(
    ansiToHtml('\x1b[38;2;102;252;241mhi\x1b[39m there'),
    '<span style="color:rgb(102,252,241)">hi</span> there',
  );
});

test('combines bold, foreground, and background until reset', () => {
  assert.equal(
    ansiToHtml('\x1b[1m\x1b[38;2;1;2;3m\x1b[48;2;4;5;6mx\x1b[0my'),
    '<span style="font-weight:700;color:rgb(1,2,3);background:rgb(4,5,6)">x</span>y',
  );
});

test('drops codes it does not support', () => {
  assert.equal(ansiToHtml('\x1b[4mx\x1b[24m'), 'x');
});
