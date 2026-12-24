// Run with: node --test
const test = require('node:test');
const assert = require('node:assert/strict');
const Moteur = require('../moteur.js');
const Brasse2 = require('../brasse2.js');

const usages = Object.keys(Moteur.USAGE_DATA);

test('BRASSE report, 9 x 5 m example at 2.50 m: 2 fans, 148 cm low-profile', () => {
    const r = Moteur.calculate(9, 5, 2.5, 'sejour');
    assert.equal(r.numFans, 2);
    assert.equal(r.dCm, 148);
    assert.equal(r.mountingType, 'Low-profile');
    assert.ok(Math.abs(r.hPales - 2.13) < 1e-9);
});

test('BRASSE report, 9 x 5 m example without height limit: 180 cm is the largest that fits', () => {
    const r = Moteur.calculate(9, 5, 4, 'sejour');
    assert.equal(r.numFans, 2);
    assert.equal(Moteur.floorCm(r.dMaxGeo), 180);
    assert.equal(r.dCm, 162, 'the automatic diameter stays within the tested range');
    assert.equal(Moteur.calculate(9, 5, 4, 'sejour', 180).failures, 0);
    assert.ok(Moteur.calculate(9, 5, 4, 'sejour', 181, { targetFanCount: 2 }).error);
});

test('a room slightly longer than √2 keeps a solution, with one fan when one is enough', () => {
    for (const length of [4.23, 4.24, 4.25, 4.5]) {
        assert.equal(Moteur.calculate(length, 3, 2.5, 'chambre').numFans, 1, `${length} x 3 m`);
    }
    assert.ok(Moteur.calculate(7.07, 5, 2.7, 'sejour').numFans <= 2);
});

test('blades come down to 2 D under a high ceiling', () => {
    const r = Moteur.calculate(5, 4, 8, 'sejour');
    assert.ok(Math.abs(r.hPales - 2 * r.D) < 1e-9);
    assert.ok(r.longRod);
    assert.equal(Moteur.calculate(5, 4, 2.7, 'sejour').longRod, false);
});

test('safety height: 2.30 m for offices and schools, 2.13 m elsewhere, or as chosen', () => {
    assert.equal(Moteur.calculate(9, 7, 2.7, 'scolaire').hPales, 2.30);
    assert.equal(Moteur.calculate(5, 4, 2.5, 'bureau').hPales, 2.30);
    assert.equal(Moteur.calculate(5, 4, 2.5, 'sejour').hPales, 2.13);
    assert.equal(Moteur.calculate(5, 4, 2.5, 'sejour', null, { securityHeight: 2.30 }).hPales, 2.30);
});

test('large fans: blades above 3.05 m and between 0.8 D and 2 D, only in large rooms', () => {
    const r = Moteur.calculate(24, 16, 7, 'sport');
    assert.ok(r.large);
    assert.ok(r.hPales >= 3.05 && r.hPales >= 0.8 * r.D - 1e-9 && r.hPales <= 2 * r.D + 1e-9);
    assert.equal(Moteur.calculate(9, 9, 6, 'sejour').large, false);
});

test('a diameter over the limit is explained, not refused', () => {
    const r = Moteur.calculateDiagnostic(5, 4, 2.5, 'sejour', 200);
    assert.ok(r.isDiagnostic && r.failures > 0);
    assert.equal(r.ceHigh, null, 'no effect is promised for a layout that breaks the rules');
});

test('errors say why', () => {
    assert.equal(Moteur.calculate(4, 3, 2.2, 'chambre').error.code, 'ceiling');
    assert.equal(Moteur.calculate(4, 1.2, 2.5, 'chambre').error.code, 'narrow');
    assert.equal(Moteur.calculate(1.5, 1.5, 2.5, 'chambre').error.code, 'small');
    assert.equal(Moteur.calculate(45, 35, 3, 'sport').error.code, 'large');
});

test('sweep of rooms: every automatic result passes every rule and can be typed back', () => {
    for (let L = 1.5; L <= 14; L += 0.5) {
        for (let W = 1.5; W <= L; W += 0.5) {
            for (const H of [2.35, 2.5, 2.7, 3, 4, 7]) {
                for (const usage of usages) {
                    const label = `${L} x ${W} x ${H} ${usage}`;
                    const r = Moteur.calculate(L, W, H, usage);
                    if (r.error) continue;
                    assert.equal(r.failures, 0, label);
                    assert.ok(Math.abs(r.dCm / 100 - r.D) < 1e-9, label);
                    assert.ok(r.dCm <= 162 || r.large, label);
                    const again = Moteur.calculate(L, W, H, usage, r.dCm, { targetFanCount: r.numFans });
                    assert.equal(again.failures, 0, label);
                    assert.equal(again.nx, r.nx, label);

                    const options = Moteur.listOptions(L, W, H, usage);
                    assert.deepEqual(options.filter(o => o.recommended).map(o => o.numFans), [r.numFans], label);
                    for (const option of options) {
                        const chosen = Moteur.calculate(L, W, H, usage, null, { targetFanCount: option.numFans });
                        assert.equal(chosen.dCm, option.dCm, label);
                    }
                }
            }
        }
    }
});

test('the usage never makes a fan faster than what was measured', () => {
    const effects = usages.map(u => Moteur.calculate(5, 4, 2.7, u, 130, { securityHeight: 2.13 }));
    for (const r of effects) {
        assert.ok(r.vHigh <= r.vReach);
        assert.ok(r.ceHigh <= 3.91 + 0.13);
    }
    assert.equal(effects.at(-1).targetReached, false, 'sport asks for 1.3 m/s: out of reach');
});

test('cooling effect follows the 94 BRASSE II measurements', () => {
    let count = 0;
    let squares = 0;
    for (const fan of Brasse2.FANS) {
        for (const end of ['min', 'max']) {
            if (fan[`vmoy_${end}`] === undefined) continue;
            count++;
            squares += (Brasse2.estimateCE(fan[`vmoy_${end}`]) - fan[`ce_${end}`]) ** 2;
        }
    }
    assert.equal(count, 94);
    assert.ok(Math.sqrt(squares / count) < 0.15);
    assert.equal(Brasse2.estimateCE(0), 0);
});

test('no speed is estimated for diameters that were never tested', () => {
    assert.equal(Brasse2.reachableSpeed(300), null);
    assert.ok(Brasse2.reachableSpeed(132) > 0.6);
});
