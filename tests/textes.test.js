// Run with: node --test
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const read = (name) => fs.readFileSync(path.join(__dirname, '..', name), 'utf8');
const context = { window: {} };
vm.runInNewContext(read('i18n.js'), context);
const { fr, en } = context.window.I18n.translations;

test('French and English have the same texts', () => {
    assert.deepEqual(Object.keys(fr).filter(k => !(k in en)), [], 'missing in English');
    assert.deepEqual(Object.keys(en).filter(k => !(k in fr)), [], 'missing in French');
});

test('both languages use the same placeholders', () => {
    const slots = (text) => [...new Set(text.match(/\{\d\}/g) || [])].sort().join('');
    for (const key of Object.keys(fr)) assert.equal(slots(fr[key]), slots(en[key]), key);
});

test('every text used by the pages exists', () => {
    const missing = [];
    for (const page of ['index.html', 'givoni.html', 'comparatif.html', 'app.js']) {
        const source = read(page);
        const used = [
            ...source.matchAll(/data-i18n(?:-\w+)?="([^"]+)"/g),
            ...source.matchAll(/\bt\('([^'$]+)'/g),
            ...source.matchAll(/'((?:limit|metric|constraint|explanation|detail|notice|error|formula|aim|criteria|alternative|layout|options|fan_count)_\w+)'/g),
        ].map(match => match[1]);
        for (const key of new Set(used)) if (!(key in fr)) missing.push(`${page}: ${key}`);
    }
    assert.deepEqual(missing, []);
});

test('no duplicate key: the last one would silently win', () => {
    for (const block of read('i18n.js').split(/\n        en: \{/)) {
        const keys = [...block.matchAll(/^ {12}"([^"]+)":/gm)].map(match => match[1]);
        assert.deepEqual(keys.filter((key, i) => keys.indexOf(key) !== i), []);
    }
});

test('French texts contain no English sentence', () => {
    const suspects = Object.entries(fr).filter(([, text]) => /\b(the|with|energy|savings)\b/i.test(text));
    assert.deepEqual(suspects.map(([key]) => key), []);
});
