/* =============================================
   BRASSE — Ceiling Fan Placement Engine
   Pure calculation: no DOM, no translation. Lengths in meters unless the name says Cm.

   Reference: "Règles de calepinage pour une conception optimale avec des brasseurs d'air",
   BRASSE project, V1.0 (2023), quoted below as "rule n".
   ============================================= */

(function (root, factory) {
    const data = typeof module === 'object' && module.exports ? require('./brasse2.js') : root.Brasse2;
    const api = factory(data);
    if (typeof module === 'object' && module.exports) module.exports = api;
    else root.Moteur = api;
})(typeof self !== 'undefined' ? self : this, function (Brasse2) {
    const EPSILON = 1e-9;
    const MAX_FANS = 12;
    const MIN_CELL = 1.5;

    // Rule 4: coverage factor D / √S of the cell
    const FCC_MIN = 0.2;
    const FCC_MAX = 0.4;
    // Rule 3: above √2, cutting a cell in two makes it closer to a square. Not a limit of the report.
    const FF_LIMIT = Math.SQRT2;
    // Rule 3 again: how much more elongated than the room the cells of an alternative may be. Our choice.
    const MAX_DEPARTURE = 1.25;
    // Rule 7: blade-to-ceiling distance, as a fraction of D
    const MOUNT_STANDARD = 0.35;
    const MOUNT_MIN = 0.25;
    // Rule 8: small and large fans have different blade heights
    const LARGE_D = 2.13;
    const LARGE_SECURITY = 3.05;
    const LARGE_MAX_D = 7.3;
    const SECURITY_BRASSE = 2.13;
    const SECURITY_BRISE = 2.30;
    // Rule 6: distance between two centers, as a multiple of D
    const SPACING = 2.5;
    // Diameters recommended automatically stay within what BRASSE II tested
    const SMALL_MIN_D = Brasse2.TESTED_MIN_CM / 100;
    const SMALL_MAX_D = Brasse2.TESTED_MAX_CM / 100;
    // Below this area, large industrial fans are only proposed when nothing else fits
    const LARGE_FAN_AREA = 100;

    const USAGE_DATA = {
        chambre:  { label: 'usage_chambre',  met: 0.8,  vMin: 0.4, vMax: 0.6, dbaMin: 18, dbaMax: 30, security: SECURITY_BRASSE },
        sejour:   { label: 'usage_sejour',   met: 1.1,  vMin: 0.6, vMax: 0.8, dbaMin: 24, dbaMax: 34, security: SECURITY_BRASSE },
        bureau:   { label: 'usage_bureau',   met: 1.15, vMin: 0.8, vMax: 1.0, dbaMin: 26, dbaMax: 42, security: SECURITY_BRISE },
        scolaire: { label: 'usage_scolaire', met: 1.3,  vMin: 0.8, vMax: 1.3, dbaMin: 32, dbaMax: 42, security: SECURITY_BRISE },
        sport:    { label: 'usage_sport',    met: 1.5,  vMin: 1.3, vMax: 2.0, dbaMin: 38, dbaMax: 48, security: SECURITY_BRASSE },
    };

    const isLarge = (D) => D + EPSILON >= LARGE_D;
    // Tolerance ten times tighter than EPSILON, so that a rounded diameter always passes the checks
    const floorCm = (meters) => Math.floor(meters * 100 + EPSILON * 10);
    const ceilCm = (meters) => Math.ceil(meters * 100 - EPSILON * 10);

    // Largest diameter the ceiling height allows, blades at the lowest permitted height
    function heightLimit(HSP, security, large) {
        if (large) return Math.min((HSP - Math.max(LARGE_SECURITY, security)) / MOUNT_MIN, HSP / (0.8 + MOUNT_MIN));
        return Math.min((HSP - security) / MOUNT_MIN, LARGE_D - 0.001);
    }

    // Rules 7 and 8: where to put the blades for a given diameter
    function resolveMounting(D, HSP, security) {
        const large = isLarge(D);
        const securityHeight = large ? Math.max(LARGE_SECURITY, security) : security;
        const hPalesMin = large ? Math.max(securityHeight, 0.8 * D) : security;
        const hPalesMax = 2 * D;
        const hMontageMinAllowed = MOUNT_MIN * D;

        let hMontage;
        let mountingType;
        let longRod = false;

        if (HSP + EPSILON < hPalesMin + hMontageMinAllowed) {
            hMontage = Math.min(hMontageMinAllowed, HSP);
            mountingType = 'Non conforme';
        } else if (HSP - MOUNT_STANDARD * D + EPSILON >= hPalesMin) {
            // Under a high ceiling, a longer rod brings the blades down to 2 D (never below the safety height)
            const highest = Math.max(hPalesMax, hPalesMin);
            hMontage = Math.max(MOUNT_STANDARD * D, HSP - highest);
            longRod = hMontage > MOUNT_STANDARD * D + 0.01;
            mountingType = 'Standard';
        } else {
            hMontage = HSP - hPalesMin;
            mountingType = 'Low-profile';
        }

        const hPales = HSP - hMontage;
        return {
            hPales,
            hPalesMin,
            hPalesMax,
            hPalesOk: hPales + EPSILON >= hPalesMin,
            // Too high for its diameter: the air reaches the occupants weakened
            bladesTooHigh: hPales > hPalesMax + 0.005,
            // Under 1.4 D a small fan is felt as oppressive (recommendation, not a limit)
            bladesOppressive: !large && hPales + 0.005 < 1.4 * D,
            hMontage,
            hMontageMinAllowed,
            hMontageOk: hMontage + EPSILON >= hMontageMinAllowed,
            mountingType,
            longRod,
            securityHeight,
        };
    }

    // All the ways to cut the room into identical cells
    function listCells(L, W, targetFanCount) {
        const cells = [];
        for (let nx = 1; nx <= MAX_FANS; nx++) {
            for (let ny = 1; nx * ny <= MAX_FANS; ny++) {
                if (targetFanCount && nx * ny !== targetFanCount) continue;
                const cellL = L / nx;
                const cellW = W / ny;
                if (Math.min(cellL, cellW) + EPSILON < MIN_CELL) continue;
                const cellArea = cellL * cellW;
                // Rule 6 applies between neighbours, in each direction that has several fans
                const interDist = Math.min(nx > 1 ? cellL : Infinity, ny > 1 ? cellW : Infinity);
                cells.push({
                    nx, ny, numFans: nx * ny, cellL, cellW, cellArea,
                    ffCell: Math.max(cellL, cellW) / Math.min(cellL, cellW),
                    dMinFCC: FCC_MIN * Math.sqrt(cellArea),
                    dMaxFCC: FCC_MAX * Math.sqrt(cellArea),
                    distWall: Math.min(cellL, cellW) / 2,
                    dMaxWall: Math.min(cellL, cellW) / 2,
                    interDist: interDist === Infinity ? null : interDist,
                    dMaxInter: interDist / SPACING,
                });
            }
        }
        return cells;
    }

    // Range of diameters allowed in a cell, for small or large fans
    function diameterRange(cell, HSP, security, large) {
        const dMaxHeight = heightLimit(HSP, security, large);
        const dMaxGeo = Math.min(cell.dMaxFCC, cell.dMaxWall, cell.dMaxInter, dMaxHeight);
        const dMaxProduct = large ? LARGE_MAX_D : SMALL_MAX_D;
        return {
            dMaxHeight,
            dMaxGeo,
            dMaxProduct,
            dMin: Math.max(cell.dMinFCC, large ? LARGE_D : SMALL_MIN_D),
            dMax: Math.min(dMaxGeo, dMaxProduct),
        };
    }

    function buildConfig(cell, range, D, context) {
        const mounting = resolveMounting(D, context.HSP, context.security);
        const fcc = D / Math.sqrt(cell.cellArea);
        const fccOk = fcc + EPSILON >= FCC_MIN && fcc - EPSILON <= FCC_MAX;
        const wallOk = cell.distWall + EPSILON >= D;
        const interOk = cell.interDist === null || cell.interDist + EPSILON >= SPACING * D;
        // Rule 3: a room is only cut into cells that are not more elongated than itself
        const cutOk = cell.numFans === 1 || cell.ffCell <= context.L / context.W + EPSILON;
        const failures = [fccOk, wallOk, interOk, mounting.hMontageOk, mounting.hPalesOk].filter(ok => !ok).length;

        // The report ranks its criteria (largest diameter, then square cells, then coverage close to 0.4) without
        // weighing them. The weights are ours: 0.1 of coverage is worth 20 cm of diameter, and lengthening
        // a cell only costs much above √2, where cutting it in two really helps.
        const score = D
            - 0.1 * (cell.ffCell - 1)
            - Math.max(0, cell.ffCell - FF_LIMIT)
            - 2 * Math.max(0, FCC_MAX - fcc)
            - 0.01 * cell.numFans
            - (mounting.bladesTooHigh ? 0.1 : 0);

        return {
            ...cell, ...range, ...mounting,
            D,
            dCm: Math.round(D * 100),
            fcc, fccOk, wallOk, interOk, cutOk,
            ffOk: cell.ffCell <= FF_LIMIT + EPSILON,
            large: isLarge(D),
            failures,
            score,
            L: context.L, W: context.W, HSP: context.HSP,
            usageKey: context.usageKey,
            manualDiameterCm: context.userDiameterCm,
        };
    }

    function viableConfigs(context, large) {
        const configs = [];
        for (const cell of listCells(context.L, context.W, context.targetFanCount)) {
            const range = diameterRange(cell, context.HSP, context.security, large);
            let D;
            if (context.userDiameterCm) {
                D = context.userDiameterCm / 100;
                if (isLarge(D) !== large) continue;
                if (D > range.dMaxGeo + EPSILON || D < cell.dMinFCC - EPSILON) continue;
            } else {
                // Rounded down to the centimeter: the diameter shown is always one that passes
                const dCm = floorCm(range.dMax);
                if (dCm < ceilCm(range.dMin)) continue;
                D = dCm / 100;
            }
            const config = buildConfig(cell, range, D, context);
            if (config.failures === 0) configs.push(config);
        }
        return configs;
    }

    function makeContext(roomL, roomW, HSP, usage, userDiameterCm, options = {}) {
        return {
            L: Math.max(roomL, roomW),
            W: Math.min(roomL, roomW),
            HSP,
            usageKey: usage,
            userDiameterCm: userDiameterCm || null,
            security: options.securityHeight || USAGE_DATA[usage].security,
            targetFanCount: options.targetFanCount || null,
        };
    }

    function allConfigs(context) {
        if (context.userDiameterCm) return viableConfigs(context, isLarge(context.userDiameterCm / 100));
        const small = viableConfigs(context, false);
        const wantsLarge = context.usageKey === 'sport' && context.L * context.W >= LARGE_FAN_AREA;
        // Whatever the number of fans asked for, the room alone decides whether large fans are considered
        const smallFits = small.length
            || (context.targetFanCount && viableConfigs({ ...context, targetFanCount: null }, false).length);
        return smallFits && !wantsLarge ? small : small.concat(viableConfigs(context, true));
    }

    const best = (configs) => configs.reduce((a, b) => (!a || b.score > a.score ? b : a), null);

    // Rule 3 is strict: a layout that breaks it is only kept when the room allows no other
    function keepStrict(configs) {
        const strict = configs.filter(c => c.cutOk);
        return strict.length ? strict : configs;
    }

    // Best layout for each possible number of fans, sorted by number. One more may be marked "alternative": it departs
    // a little from rule 3, for a larger diameter or a better coverage. options.keepCount adds the layout for a number
    // already chosen, even if it departs from rule 3.
    function listOptions(roomL, roomW, HSP, usage, userDiameterCm, options = {}) {
        const context = makeContext(roomL, roomW, HSP, usage, userDiameterCm, { ...options, targetFanCount: null });
        const all = allConfigs(context);
        const configs = keepStrict(all);
        const recommended = best(configs);
        const counts = [...new Set(configs.map(c => c.numFans))];
        const chosen = counts.map(count => best(configs.filter(c => c.numFans === count)));

        const others = all.filter(c => !counts.includes(c.numFans));
        const alternative = best(others.filter(c => c.ffCell <= MAX_DEPARTURE * context.L / context.W + EPSILON
            && c.score > recommended.score && (c.D >= recommended.D + 0.05 || c.fcc >= recommended.fcc + 0.02)));
        const kept = options.keepCount && alternative?.numFans !== options.keepCount
            ? best(others.filter(c => c.numFans === options.keepCount)) : null;

        return [...chosen, alternative, kept].filter(Boolean).sort((a, b) => a.numFans - b.numFans).map(config => {
            finalizeResult(config);
            config.recommended = config === recommended;
            config.alternative = config === alternative;
            return config;
        });
    }

    // Best layout. The error is a code: the interface chooses the words.
    function calculate(roomL, roomW, HSP, usage, userDiameterCm, options = {}) {
        const context = makeContext(roomL, roomW, HSP, usage, userDiameterCm, options);
        const config = best(keepStrict(allConfigs(context)));
        return config ? finalizeResult(config) : { error: explainFailure(context) };
    }

    // A manual diameter that breaks a rule: show the least bad layout and what is wrong with it
    function calculateDiagnostic(roomL, roomW, HSP, usage, userDiameterCm, options = {}) {
        const context = makeContext(roomL, roomW, HSP, usage, userDiameterCm, options);
        const D = userDiameterCm / 100;
        let chosen = null;
        for (const cell of listCells(context.L, context.W, context.targetFanCount)) {
            const config = buildConfig(cell, diameterRange(cell, HSP, context.security, isLarge(D)), D, context);
            const severity = Math.max(0, FCC_MIN - config.fcc) + Math.max(0, config.fcc - FCC_MAX)
                + Math.max(0, D - config.distWall)
                + (config.interDist === null ? 0 : Math.max(0, SPACING * D - config.interDist))
                + Math.max(0, config.hPalesMin - config.hPales);
            config.score = -config.failures * 100 - (config.cutOk ? 0 : 50) - severity * 10 + config.score / 100;
            if (!chosen || config.score > chosen.score) chosen = config;
        }
        if (!chosen) return { error: explainFailure(context) };
        chosen.isDiagnostic = true;
        return finalizeResult(chosen);
    }

    function explainFailure(context) {
        const minHeight = context.security + MOUNT_MIN * SMALL_MIN_D;
        if (context.HSP + EPSILON < minHeight) return { code: 'ceiling', minHeight };
        if (context.W < MIN_CELL) return { code: 'narrow', minWidth: MIN_CELL };
        if (context.userDiameterCm) return { code: 'diameter' };
        if (context.targetFanCount) return { code: 'count' };
        // Even cut into 12 cells, the largest diameter allowed covers too little
        const smallest = SMALL_MIN_D / FCC_MAX;
        if (context.L * context.W > smallest * smallest * 4) return { code: 'large', maxFans: MAX_FANS };
        return { code: 'small', minSize: SMALL_MIN_D / FCC_MAX };
    }

    // Diameters a tested fan may have in a layout. Once a diameter is chosen, only its neighbours are of interest.
    function suitableSizes(config) {
        const chosen = config.manualDiameterCm ? config.D : null;
        return {
            min: chosen ? Math.max(config.dMinFCC, 0.9 * chosen) : config.dMinFCC,
            max: chosen ? Math.min(config.dMaxGeo, 1.1 * chosen) : config.dMaxGeo,
        };
    }

    // Tested fans whose diameter suits a layout, whatever the ceiling height
    function fansOfSuitableSize(config) {
        const { min, max } = suitableSizes(config);
        return Brasse2.FANS.filter(fan => fan.diam && fan.dist !== null && Brasse2.settings(fan).length
            && fan.diam / 100 + EPSILON >= min && fan.diam / 100 - EPSILON <= max);
    }

    // Among them, those whose blades stay above the minimum height with the rod they were tested with.
    // First the ones that reach the target speed, quietest first.
    function compatibleFans(config) {
        const bladesMin = config.hPalesMin;
        return fansOfSuitableSize(config)
            .filter(fan => config.HSP - fan.dist + EPSILON >= bladesMin)
            .map(fan => {
                const useful = Brasse2.settingFor(fan, config.usage.vMin);
                const room = config.HSP - fan.dist;
                return {
                    fan,
                    useful,
                    shown: useful || Brasse2.settings(fan).at(-1),
                    // Rod to add so that the blades come down to 2 D, and the most the minimum height allows
                    extraRod: Math.max(0, room - Math.max(2 * fan.diam / 100, bladesMin)),
                    maxExtraRod: Math.max(0, room - bladesMin),
                };
            })
            .sort((a, b) => Boolean(b.useful) - Boolean(a.useful)
                || (a.useful ? a.useful.db - b.useful.db : b.shown.speed - a.shown.speed));
    }

    function finalizeResult(config) {
        const usage = USAGE_DATA[config.usageKey];
        config.usage = usage;
        // Rod: lowest position allowed for the blades, and what to add to an ordinary rod
        config.maxDrop = Math.max(0, config.HSP - config.hPalesMin);
        config.extraRod = config.large ? null
            : config.mountingType === 'Standard' ? Math.max(0, config.hMontage - Brasse2.TYPICAL_DROP) : 0;
        config.maxExtraRod = Math.max(0, config.maxDrop - Brasse2.TYPICAL_DROP);
        config.fanPositions = [];
        for (let ix = 0; ix < config.nx; ix++) {
            for (let iy = 0; iy < config.ny; iy++) {
                config.fanPositions.push({ x: (ix + 0.5) * config.cellL, y: (iy + 0.5) * config.cellW });
            }
        }

        // The user sets the fan to the speed that suits the activity, within what tested fans of this size reach
        const vReach = config.isDiagnostic ? null : Brasse2.reachableSpeed(config.dCm);
        config.vReach = vReach;
        if (vReach === null) {
            config.vLow = config.vHigh = config.ceLow = config.ceHigh = null;
            config.targetReached = null;
        } else {
            config.vLow = Math.min(usage.vMin, vReach);
            config.vHigh = Math.min(usage.vMax, vReach);
            config.ceLow = Brasse2.estimateCE(config.vLow);
            config.ceHigh = Brasse2.estimateCE(config.vHigh);
            config.targetReached = vReach + EPSILON >= usage.vMin;
        }
        return config;
    }

    return {
        EPSILON, USAGE_DATA, FCC_MIN, FCC_MAX, FF_LIMIT, SPACING, MOUNT_MIN, MOUNT_STANDARD, LARGE_D, SMALL_MIN_D, SMALL_MAX_D,
        SECURITY_BRASSE, SECURITY_BRISE, MAX_FANS,
        calculate, calculateDiagnostic, listOptions, compatibleFans, fansOfSuitableSize, suitableSizes, resolveMounting, floorCm, ceilCm,
    };
});
