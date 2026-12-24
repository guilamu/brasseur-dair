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
    assert.equal(Moteur.calculate(5, 4, 2.5, 'sejour', 160).error.code, 'diameter');
    assert.equal(Moteur.calculate(4, 4, 2.5, 'sejour', null, { targetFanCount: 7 }).error.code, 'count');
    assert.equal(Moteur.calculateDiagnostic(4, 1.2, 2.5, 'sejour', 120).error.code, 'narrow');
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

test('fan positions respect the distances, whichever side is entered first', () => {
    for (const [a, b] of [[9, 5], [5, 9], [12, 9]]) {
        const r = Moteur.calculate(a, b, 2.7, 'sejour');
        assert.equal(r.L, Math.max(a, b));
        assert.equal(r.fanPositions.length, r.numFans);
        r.fanPositions.forEach((p, i) => {
            const toWall = Math.min(p.x, r.L - p.x, p.y, r.W - p.y);
            assert.ok(toWall >= r.D - 1e-9);
            for (const q of r.fanPositions.slice(i + 1)) {
                assert.ok(Math.hypot(p.x - q.x, p.y - q.y) >= 2.5 * r.D - 1e-9);
            }
        });
    }
});

test('mounting: standard, low-profile, not compliant, and warnings', () => {
    assert.equal(Moteur.resolveMounting(1.3, 2.7, 2.13).mountingType, 'Standard');
    assert.equal(Moteur.resolveMounting(1.3, 2.5, 2.13).mountingType, 'Low-profile');
    const bad = Moteur.resolveMounting(1.6, 2.4, 2.13);
    assert.equal(bad.mountingType, 'Non conforme');
    assert.equal(bad.hPalesOk, false);
    assert.equal(Moteur.resolveMounting(1.1, 3, 2.13).bladesTooHigh, false);
    assert.equal(Moteur.resolveMounting(0.9, 2.6, 2.13).bladesTooHigh, true, 'the safety height comes before 2 D');
    assert.equal(Moteur.resolveMounting(1.62, 2.6, 2.13).bladesOppressive, true);
});

test('a higher safety height also applies to large fans', () => {
    const r = Moteur.calculate(12, 10, 4.5, 'sport', null, { securityHeight: 4 });
    assert.ok(r.hPales >= 4 - 1e-9);
});

test('asking for one fan does not switch an ordinary room to an industrial fan', () => {
    assert.equal(Moteur.calculate(9, 9, 6, 'sejour', null, { targetFanCount: 1 }).error.code, 'count');
    assert.ok(Moteur.calculate(40, 30, 6, 'bureau').large, 'a hall no small fan can cover gets large ones');
});

test('no speed is estimated for diameters that were never tested', () => {
    assert.equal(Brasse2.reachableSpeed(64), null);
    assert.equal(Brasse2.reachableSpeed(168), null);
    assert.equal(Brasse2.reachableSpeed(NaN), null);
    const at132 = Brasse2.FANS.filter(f => f.diam === 132 && f.vmoy_max).map(f => f.vmoy_max);
    assert.equal(Brasse2.reachableSpeed(132), Brasse2.median(at132), 'fans of the same diameter all count');
    assert.equal(Brasse2.reachableSpeed(300), null);
    assert.ok(Brasse2.reachableSpeed(132) > 0.6);
});

test('settings: the air speed goes from the slowest to the fastest measurement', () => {
    const fan = Brasse2.FANS.find(f => f.id === '0302DCR152');
    const settings = Brasse2.settings(fan);
    assert.equal(settings.length, 6);
    assert.ok(Math.abs(settings[0].speed - fan.vmoy_min) < 1e-9);
    assert.ok(Math.abs(settings.at(-1).speed - fan.vmoy_max) < 1e-9);
    assert.equal(Brasse2.settingFor(fan, 0.7).v, 'V3');
    assert.equal(Brasse2.settingFor(fan, 1.5), null);
    assert.equal(Brasse2.settingWithin(fan, 35).v, 'V3');
    assert.equal(Brasse2.settingWithin(fan, 20), null);
    for (const f of Brasse2.FANS) for (const s of Brasse2.settings(f)) assert.ok(s.speed > 0 && s.db > 0, f.id);
});

test('compatible fans fit the layout, the quiet ones that reach the target first', () => {
    const r = Moteur.calculate(5, 4, 2.5, 'sejour');
    const models = Moteur.compatibleFans(r);
    assert.ok(models.length > 10);
    for (const { fan } of models) {
        assert.ok(fan.diam >= 100 * r.dMinFCC && fan.diam <= 100 * r.dMaxGeo);
        assert.ok(2.5 - fan.dist >= 2.13 - 1e-9, `${fan.marque} ${fan.modele}: blades too low`);
    }
    const useful = models.filter(m => m.useful);
    assert.deepEqual(models.slice(0, useful.length), useful);
    useful.forEach((m, i) => {
        assert.ok(m.useful.speed >= 0.6 - 1e-9);
        if (i) assert.ok(m.useful.db >= useful[i - 1].useful.db);
    });
});

test('rod: nothing to add under an ordinary ceiling, a long one under a high ceiling', () => {
    assert.ok(Moteur.calculate(5, 4, 2.5, 'sejour').extraRod < 0.1);
    const high = Moteur.calculate(5, 4, 6, 'sejour');
    assert.ok(Math.abs(high.extraRod - (6 - 2 * high.D - Brasse2.TYPICAL_DROP)) < 1e-9);
    for (const { fan, extraRod } of Moteur.compatibleFans(high)) {
        assert.ok(6 - fan.dist - extraRod <= Math.max(2 * fan.diam / 100, 2.13) + 1e-9);
    }
});

test('two identical fans add 3 dB, four add 6 dB', () => {
    assert.equal(Brasse2.totalNoise(30, 1), 30);
    assert.ok(Math.abs(Brasse2.totalNoise(30, 2) - 33) < 0.02);
    assert.ok(Math.abs(Brasse2.totalNoise(30, 4) - 36) < 0.03);
});

test('a rod never brings the blades below the minimum height', () => {
    for (const [L, W, H, usage] of [[3.5, 3, 3, 'sejour'], [3.5, 3, 3, 'bureau'], [5, 4, 2.65, 'sejour'], [5, 4, 2.71, 'sejour'], [2.5, 2.5, 3.5, 'bureau']]) {
        const r = Moteur.calculate(L, W, H, usage);
        assert.ok(H - Brasse2.TYPICAL_DROP - r.maxExtraRod >= r.hPalesMin - 1e-9);
        assert.ok(r.extraRod <= r.maxExtraRod + 1e-9);
        if (r.mountingType !== 'Standard') assert.equal(r.extraRod, 0);
        for (const { fan, extraRod, maxExtraRod } of Moteur.compatibleFans(r)) {
            assert.ok(extraRod <= maxExtraRod + 1e-9);
            assert.ok(H - fan.dist - maxExtraRod >= r.hPalesMin - 1e-9);
        }
    }
});

test('no tested fan: size and ceiling height are told apart', () => {
    const tiny = Moteur.calculate(1.75, 1.75, 3, 'bureau');
    assert.equal(Moteur.fansOfSuitableSize(tiny).length, 0);
    const low = Moteur.calculate(5, 4, 2.5, 'bureau');
    assert.ok(Moteur.fansOfSuitableSize(low).length > 0);
    assert.equal(Moteur.compatibleFans(low).length, 0);
    const lower = Moteur.calculate(5, 4, 2.5, 'bureau', null, { securityHeight: Moteur.SECURITY_BRASSE });
    assert.ok(Moteur.compatibleFans(lower).length > 0);
});

test('with a chosen diameter, only fans of nearly the same size are listed', () => {
    const r = Moteur.calculate(5, 4, 2.7, 'sejour', 120);
    const models = Moteur.compatibleFans(r);
    assert.ok(models.length > 0);
    for (const { fan } of models) assert.ok(Math.abs(fan.diam - 120) <= 12, `${fan.diam} cm`);
    assert.equal(Moteur.compatibleFans(Moteur.calculate(2, 2, 2.5, 'sejour', 50)).length, 0);
});

test('classrooms: as many fans as the BRISE guide, Paris and French Polynesia ask for', () => {
    // [length, width, height, number of fans in the document, largest diameter it gives]
    const documents = [
        [7, 7, 3, 4, 150], [8, 6.25, 3, 4, 150], [10, 7, 3, 6, 160], [9, 7, 3, 6, 160], [12.5, 8, 3, 8, 160],
        [8.5, 6.5, 3, 4, 152],
    ];
    for (const [length, width, height, fans, largest] of documents) {
        const r = Moteur.calculate(length, width, height, 'scolaire');
        assert.equal(r.numFans, fans, `${length} x ${width} m`);
        assert.ok(r.dCm >= 125 && r.dCm <= largest, `${length} x ${width} m: ${r.dCm} cm`);
    }
    // French Polynesia: at least 4 fans of 120 cm in 60 m²
    const r = Moteur.calculate(10, 6, 2.65, 'scolaire');
    assert.ok(r.numFans >= 4 && r.dCm >= 120);
});

test('schools: 15 m² per fan at most, centers 2 D apart at least; other usages keep 2.5 D', () => {
    for (let length = 3; length <= 14; length += 0.5) {
        for (let width = 3; width <= Math.min(length, 12); width += 0.5) {
            for (const option of Moteur.listOptions(length, width, 3, 'scolaire')) {
                assert.ok(option.cellArea <= 15 + 1e-9, `${length} x ${width} m, ${option.numFans} fans`);
                if (option.interDist !== null) assert.ok(option.interDist >= 2 * option.D - 1e-9);
            }
            for (const option of Moteur.listOptions(length, width, 3, 'bureau')) {
                assert.ok(option.areaOk && option.maxArea === null);
                if (option.interDist !== null) assert.ok(option.interDist >= 2.5 * option.D - 1e-9);
            }
        }
    }
});

test('schools: when 15 m² per fan is out of reach, the closest layout is kept and flagged', () => {
    const hall = Moteur.calculate(20, 12.5, 3, 'scolaire');
    assert.equal(hall.numFans, Moteur.MAX_FANS);
    assert.equal(hall.areaOk, false);
    const chosen = Moteur.calculate(8, 6.25, 3, 'scolaire', 160);
    assert.equal(chosen.numFans, 2);
    assert.equal(chosen.areaOk, false);
});

test('schools: a number of fans over the area limit can still be asked for, and is flagged', () => {
    assert.ok(!Moteur.listOptions(8, 6.25, 3, 'scolaire', 140).some(o => o.numFans === 2));
    const r = Moteur.calculate(8, 6.25, 3, 'scolaire', 140, { targetFanCount: 2 });
    assert.equal(r.failures, 0);
    assert.equal(r.areaOk, false);
    assert.ok(r.vReach > 0);
});

test('schools: the diagnostic also prefers layouts within the area limit', () => {
    for (const [length, width, height, diameter] of [[5, 4, 2.5, 120], [4.5, 4.5, 2.5, 110]]) {
        const r = Moteur.calculateDiagnostic(length, width, height, 'scolaire', diameter);
        assert.ok(r.isDiagnostic && r.failures > 0);
        assert.ok(r.areaOk, `${length} x ${width} m: ${r.numFans} fans`);
    }
});

test('schools: very large fans keep the ordinary rules', () => {
    const r = Moteur.calculate(15, 12, 6, 'scolaire', 230);
    assert.ok(r.large && r.areaOk);
    assert.equal(r.maxArea, null);
    assert.equal(r.spacing, Moteur.SPACING);
    if (r.interDist !== null) assert.ok(r.interDist >= 2.5 * r.D - 1e-9);
});
