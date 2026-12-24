/* =============================================
   BRASSE — Calculator page (index.html)
   Inputs, results and drawings. The calculation itself is in moteur.js.
   ============================================= */

const FEET = 3.28084;
const { USAGE_DATA } = window.Moteur;

// ── Text and number helpers ───────────────────────

const t = (key, ...args) => window.I18n.format(window.I18n.t(key), ...args);
const isImperial = () => window.I18n.unit === 'imperial';

function formatNumber(value, digits = 2, minDigits = digits) {
    return value.toLocaleString(window.I18n.lang === 'fr' ? 'fr-FR' : 'en-US', {
        minimumFractionDigits: minDigits,
        maximumFractionDigits: digits,
    });
}

// "5 m", "2,30 m"
const formatLength = (meters) => isImperial()
    ? `${formatNumber(meters * FEET, 1)} ft`
    : `${formatNumber(meters, 2, Math.abs(meters - Math.round(meters)) < 0.005 ? 0 : 2)} m`;

const formatArea = (squareMeters) => isImperial()
    ? `${formatNumber(squareMeters * FEET * FEET, 0)} sq ft`
    : `${formatNumber(squareMeters, 1, 0)} m²`;

const formatHeight = (meters) => isImperial()
    ? `${formatNumber(meters * FEET, 1)} ft`
    : `${formatNumber(meters * 100, 0)} cm`;

// Diameters are rounded towards the inside of the allowed range: 'floor' for a maximum, 'ceil' for a minimum
function diameterValue(meters, round = 'floor') {
    const value = isImperial() ? meters * 100 / 2.54 : meters * 100;
    const tolerance = round === 'floor' ? 1e-6 : round === 'ceil' ? -1e-6 : 0;
    return Math[round](value + tolerance);
}
const diameterUnit = () => isImperial() ? 'in' : 'cm';
const formatDiameter = (meters, round) => `${diameterValue(meters, round)} ${diameterUnit()}`;
// A diameter typed in inches must read back as typed
const chosenDiameterValue = (r) => diameterValue(r.D, r.manualDiameterCm ? 'round' : 'floor');

// Allowed diameters as shown. Rounding must not push the diameter of the layout out of its own range.
function diameterBounds(r) {
    const chosen = chosenDiameterValue(r);
    return [
        Math.min(diameterValue(r.dMin, 'ceil'), r.isDiagnostic ? Infinity : chosen),
        Math.max(diameterValue(r.dMax, 'floor'), r.isDiagnostic ? 0 : chosen),
    ];
}

const speedValue = (speed) => isImperial() ? formatNumber(speed * 60 * FEET, 0) : formatNumber(speed, 2);
const speedUnit = () => isImperial() ? 'fpm' : 'm/s';
const formatSpeed = (speed) => `${speedValue(speed)} ${speedUnit()}`;
const effectValue = (degrees) => formatNumber(isImperial() ? degrees * 1.8 : degrees, 1);
const effectUnit = () => isImperial() ? '°F' : '°C';

// "0,60 – 0,80 m/s", or a single value when both ends read the same
function formatRange(low, high, format, unit) {
    const [a, b] = [format(low), format(high)];
    return `${a === b ? a : `${a} – ${b}`} ${unit}`;
}

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function buildTooltip(text, tooltip) {
    return `<span class="tooltip-term" tabindex="0" data-tooltip="${escapeHtml(tooltip)}">${escapeHtml(text)}</span>`;
}

function buildMountingTooltip(mountingType) {
    const key = { 'Standard': 'mounting_tooltip_standard', 'Low-profile': 'mounting_tooltip_low_profile' }[mountingType];
    return key ? buildTooltip(t(mountingType), t(key)) : escapeHtml(t(mountingType));
}

// ── Controller ────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
    window.I18n.init();
    initDisclaimerModal();
    initLogoSpin();

    const byId = (id) => document.getElementById(id);
    const usageSelect = byId('room-usage');
    const securitySelect = byId('security-height');
    const fanCountSelect = byId('fan-count');
    const fanCountHint = byId('fan-count-hint');
    const placeholder = byId('results-placeholder');
    const placeholderText = byId('results-placeholder-text');
    const resultsContent = byId('results-content');
    const slider = byId('diameter-slider');

    // Always in metric. The fields only show these values in the chosen unit, so switching never drifts.
    const LIMITS = {
        length: { input: byId('room-length'), label: 'label_length', min: 1, max: 50 },
        width: { input: byId('room-width'), label: 'label_width', min: 1, max: 50 },
        height: { input: byId('room-height'), label: 'label_height', min: 2, max: 20 },
        diameter: { input: byId('fan-diameter'), label: 'fan_diameter_label', min: 0.4, max: 7.3, optional: true },
    };
    const state = {
        length: 5, width: 4, height: 2.5, diameter: null,
        count: null,            // null = recommended number of fans
        sliderCount: null,      // set while the slider is in use: it changes the diameter, not the layout
        securityTouched: false, // the safety height follows the usage until it is chosen
    };
    let currentResult = null;

    // ── Link to the current calculation ──
    // Everything is in metric, whatever the unit shown: the reader sees it in their own unit and language.

    function shareQuery() {
        const round = (value, digits) => String(Number(value.toFixed(digits)));
        const params = new URLSearchParams();
        params.set('l', round(state.length, 3));
        params.set('w', round(state.width, 3));
        params.set('h', round(state.height, 3));
        params.set('u', usageSelect.value);
        if (state.securityTouched) params.set('s', securitySelect.value);
        const count = state.sliderCount ?? state.count;
        if (count !== null) params.set('n', count);
        if (state.diameter !== null) params.set('d', round(state.diameter * 100, 1));
        return params.toString();
    }
    const shareUrl = (query) => new URL(`${location.pathname}?${query}`, location.href).href;

    // A value that is missing or out of range is ignored
    function readLink() {
        const params = new URLSearchParams(location.search);
        const number = (name) => params.has(name) && params.get(name) !== '' ? Number(params.get(name)) : NaN;
        for (const [name, key, scale] of [['l', 'length', 1], ['w', 'width', 1], ['h', 'height', 1], ['d', 'diameter', 100]]) {
            const value = number(name) / scale;
            const { min, max } = LIMITS[key];
            // Sizes typed in feet may be up to half a step outside the bounds: bring them back in
            if (value >= min - 0.016 && value <= max + 0.016) state[key] = Math.min(max, Math.max(min, value));
        }
        if (Object.hasOwn(USAGE_DATA, params.get('u') ?? '')) usageSelect.value = params.get('u');
        if ([...securitySelect.options].some(option => option.value === params.get('s'))) {
            securitySelect.value = params.get('s');
            state.securityTouched = true;
        }
        const count = number('n');
        if (Number.isInteger(count) && count >= 1 && count <= window.Moteur.MAX_FANS) state.count = count;
    }

    // Keeps the address bar on the calculation shown, so that it can be bookmarked or reloaded
    const defaultQuery = shareQuery();
    let addressTimer = null;
    function syncAddress() {
        clearTimeout(addressTimer);
        addressTimer = setTimeout(() => {
            const query = shareQuery();
            try {
                history.replaceState(null, '', location.pathname + (query === defaultQuery ? '' : `?${query}`) + location.hash);
            } catch {
                // Some browsers refuse it for a page opened from the disk: the copy button still works
            }
        }, 400);
    }

    byId('copy-link').addEventListener('click', async () => {
        const url = shareUrl(shareQuery());
        const field = byId('copy-fallback');
        try {
            await navigator.clipboard.writeText(url);
            field.classList.add('hidden');
            byId('copy-status').textContent = t('copy_done');
        } catch {
            field.value = url;
            field.classList.remove('hidden');
            field.select();
            byId('copy-status').textContent = t('copy_failed');
        }
    });

    // ── Printed sheet ──
    byId('print-sheet').addEventListener('click', () => window.print());
    let screenTheme = null;
    let criteriaOpen = true;
    window.addEventListener('beforeprint', () => {
        if (!currentResult) return;
        // Some browsers fire this event several times before 'afterprint'
        if (screenTheme === null) {
            screenTheme = document.documentElement.getAttribute('data-theme') || 'dark';
            criteriaOpen = byId('constraints-section').open;
        }
        // A folded section would be printed without its content
        byId('constraints-section').open = true;
        printing = true;
        document.documentElement.setAttribute('data-theme', 'light');
        drawViews(currentResult);
        byId('print-link').textContent = t('print_link', shareUrl(shareQuery()));
    });
    window.addEventListener('afterprint', () => {
        if (screenTheme === null) return;
        if (screenTheme === 'dark') document.documentElement.removeAttribute('data-theme');
        screenTheme = null;
        byId('constraints-section').open = criteriaOpen;
        printing = false;
        // The print layout may still apply here: its width would leave the drawings squeezed on screen
        requestAnimationFrame(() => currentResult && drawViews(currentResult));
    });

    // ── Fields ──

    const toDisplay = (key, value) => {
        if (value === null) return '';
        if (key === 'diameter') return String(diameterValue(value, 'round'));
        return isImperial() ? (value * FEET).toFixed(1) : String(Number(value.toFixed(2)));
    };
    const fromDisplay = (key, text) => {
        const value = parseFloat(String(text).replace(',', '.'));
        if (!Number.isFinite(value)) return null;
        if (key === 'diameter') return isImperial() ? value * 0.0254 : value / 100;
        return isImperial() ? value / FEET : value;
    };

    function refreshFields() {
        for (const [key, field] of Object.entries(LIMITS)) {
            field.input.value = toDisplay(key, state[key]);
            field.input.min = toDisplay(key, field.min);
            field.input.max = toDisplay(key, field.max);
            field.input.step = key === 'diameter' ? '1' : (isImperial() ? '0.1' : '0.01');
        }
    }

    // Names every field that is empty or out of range, null when all is well
    function describeInvalidFields() {
        const problems = [];
        for (const [key, field] of Object.entries(LIMITS)) {
            const value = state[key];
            const empty = value === null;
            // The bounds shown in feet or inches are rounded: accept what they display
            const slack = !isImperial() ? 1e-6 : key === 'diameter' ? 0.5 * 0.0254 : 0.05 / FEET;
            const ok = empty ? Boolean(field.optional) : value >= field.min - slack && value <= field.max + slack;
            field.input.setAttribute('aria-invalid', String(!ok));
            if (ok) continue;
            const format = key === 'diameter' ? (v) => formatDiameter(v, 'round') : formatLength;
            problems.push(t('error_field_range', t(field.label), format(field.min), format(field.max)));
        }
        return problems.length ? problems.join('<br>') : null;
    }

    function showMessage(html) {
        currentResult = null;
        clearTimeout(addressTimer);
        placeholderText.innerHTML = html;
        placeholder.querySelector('.placeholder-icon').textContent = '⚠️';
        placeholder.classList.add('is-error');
        placeholder.classList.remove('hidden');
        resultsContent.classList.add('hidden');
    }

    function describeError(error) {
        switch (error.code) {
            case 'ceiling': return t('error_ceiling', formatLength(error.minHeight));
            case 'narrow': return t('error_narrow', formatLength(error.minWidth));
            case 'small': return t('error_small', formatLength(error.minSize));
            case 'large': return t('error_large', error.maxFans);
            default: return t('error_no_layout');
        }
    }

    function updateFanCount(options, result) {
        const recommended = options.find(o => o.recommended);
        const auto = recommended ? t('fan_count_auto', recommended.numFans) : t('fan_count_auto_none');
        const lines = [`<option value="auto">${escapeHtml(auto)}</option>`];
        for (const option of options) {
            const diameter = `${chosenDiameterValue(option)} ${diameterUnit()}`;
            lines.push(`<option value="${option.numFans}">${escapeHtml(t(option.cutOk ? 'fan_count_option' : 'fan_count_option_departs', option.numFans, diameter))}</option>`);
        }
        fanCountSelect.innerHTML = lines.join('');
        fanCountSelect.value = state.count === null ? 'auto' : String(state.count);
        if (fanCountSelect.selectedIndex < 0) fanCountSelect.value = 'auto';
        fanCountSelect.disabled = options.length === 0;

        if (!recommended) {
            fanCountHint.textContent = result ? t('fan_count_hint_none') : '';
        } else if (result.numFans === recommended.numFans) {
            fanCountHint.textContent = t(options.every(o => o.cutOk) ? 'fan_count_hint_auto' : 'fan_count_hint_departs');
        } else {
            fanCountHint.textContent = t(state.diameter === null || state.sliderCount !== null ? 'fan_count_hint_chosen' : 'fan_count_hint_chosen_diameter', recommended.numFans)
                + (result.ffOk ? '' : ` ${t('fan_count_warning_ff', formatNumber(result.ffCell))}`);
        }
    }

    function updateUsageInfo() {
        const usage = USAGE_DATA[usageSelect.value];
        byId('usage-info-title').textContent = t(usage.label);
        byId('usage-v-target').textContent =
            formatRange(usage.vMin, usage.vMax, v => isImperial() ? speedValue(v) : formatNumber(v, 1), speedUnit());
        byId('usage-dba-target').textContent = `${usage.dbaMin} – ${usage.dbaMax} dB(A)`;
        byId('usage-met').textContent = `${formatNumber(usage.met, 2, 1)} met`;
    }

    function updateSecurityOptions() {
        for (const option of securitySelect.options) {
            const height = formatLength(Number(option.value) / 100);
            option.textContent = t(`security_option_${option.value}`, height);
        }
        if (!state.securityTouched) {
            securitySelect.value = String(Math.round(USAGE_DATA[usageSelect.value].security * 100));
        }
    }

    function runCalculation({ roomChanged = false } = {}) {
        const problem = describeInvalidFields();
        if (problem) {
            updateFanCount([], null);
            return showMessage(problem);
        }

        const { length, width, height } = state;
        const usage = usageSelect.value;
        const diameterCm = state.diameter === null ? null : state.diameter * 100;
        const securityHeight = Number(securitySelect.value) / 100;
        const listOptions = (diameter, keepCount) => window.Moteur.listOptions(length, width, height, usage, diameter, { securityHeight, keepCount });
        // The slider only changes the diameter of the layout on screen: the other layouts stay on offer
        const options = listOptions(state.sliderCount === null ? diameterCm : null, roomChanged ? null : state.sliderCount ?? state.count);

        // The number chosen earlier may not suit the new room any more
        if (state.count !== null && (options.length || roomChanged) && !options.some(o => o.numFans === state.count)) state.count = null;

        const count = state.sliderCount ?? state.count;
        const candidates = state.sliderCount === null ? options : listOptions(diameterCm, count);
        let result = candidates.find(o => count === null ? o.recommended : o.numFans === count);
        if (!result) {
            result = diameterCm
                ? window.Moteur.calculateDiagnostic(length, width, height, usage, diameterCm, { securityHeight, targetFanCount: count })
                : window.Moteur.calculate(length, width, height, usage, null, { securityHeight });
        }
        if (result.error) {
            updateFanCount([], null);
            return showMessage(describeError(result.error));
        }

        result.recommendedCount = (options.find(o => o.recommended) || result).numFans;
        currentResult = result;
        placeholder.classList.add('hidden');
        resultsContent.classList.remove('hidden');
        updateFanCount(options, result);
        updateSlider(result);
        displayResults(result);
        displayAlternative(options, result);
        displayOptions(options, result);
        drawViews(result);
        syncAddress();
    }

    byId('alternative-choose').addEventListener('click', (event) => {
        const { count } = event.currentTarget.dataset;
        chooseCount(count === 'auto' ? null : Number(count));
    });

    // Same choice as in the menu, from the comparison table
    byId('options-body').addEventListener('click', (event) => {
        const button = event.target.closest('button');
        if (!button) return;
        chooseCount(button.dataset.recommended ? null : Number(button.dataset.count));
        byId('options-body').querySelector('[aria-pressed="true"]')?.focus();
    });

    // ── Diameter slider ──

    function updateSlider(r) {
        const [min, max] = diameterBounds(r);
        const usable = r.dMax >= r.dMin && min < max;
        slider.min = min;
        slider.max = max;
        slider.value = chosenDiameterValue(r);
        slider.disabled = !usable;
        slider.setAttribute('aria-valuetext', `${slider.value} ${diameterUnit()}`);
        byId('diameter-title').textContent = t(r.manualDiameterCm ? 'diameter_chosen_title' : 'diameter_rec_title');
        byId('diameter-number').textContent = chosenDiameterValue(r);
        byId('diameter-unit').textContent = diameterUnit();
        byId('diameter-range').textContent = usable
            ? t('diameter_range_label', `${min} ${diameterUnit()}`, `${max} ${diameterUnit()}`)
            : t('diameter_range_none');
        byId('diameter-slider-min').textContent = usable ? `${min} ${diameterUnit()}` : '';
        byId('diameter-slider-max').textContent = usable ? `${max} ${diameterUnit()}` : '';
        byId('diameter-reset').classList.toggle('hidden', !r.manualDiameterCm);
    }

    slider.addEventListener('input', () => {
        // Sliding changes the diameter of the layout on screen, not the layout
        state.sliderCount = currentResult.numFans;
        state.diameter = fromDisplay('diameter', slider.value);
        refreshFields();
        runCalculation();
    });

    byId('diameter-reset').addEventListener('click', () => {
        state.diameter = null;
        state.sliderCount = null;
        refreshFields();
        runCalculation();
        (slider.disabled ? LIMITS.diameter.input : slider).focus();
    });

    function forgetSlider() {
        if (state.sliderCount === null) return;
        state.diameter = null;
        state.sliderCount = null;
        LIMITS.diameter.input.value = '';
    }

    function chooseCount(count) {
        forgetSlider();
        state.count = count;
        runCalculation();
    }

    // ── Events ──

    for (const [key, field] of Object.entries(LIMITS)) {
        field.input.addEventListener('input', () => {
            if (key === 'diameter') state.sliderCount = null;
            else forgetSlider();
            state[key] = fromDisplay(key, field.input.value);
            runCalculation({ roomChanged: key !== 'diameter' });
        });
    }
    usageSelect.addEventListener('change', () => {
        forgetSlider();
        updateUsageInfo();
        updateSecurityOptions();
        runCalculation({ roomChanged: true });
    });
    securitySelect.addEventListener('change', () => {
        state.securityTouched = true;
        forgetSlider();
        runCalculation({ roomChanged: true });
    });
    fanCountSelect.addEventListener('change', () => {
        chooseCount(fanCountSelect.value === 'auto' ? null : Number(fanCountSelect.value));
    });
    byId('calc-form').addEventListener('submit', (event) => event.preventDefault());

    function refreshAll() {
        refreshFields();
        updateUsageInfo();
        updateSecurityOptions();
        runCalculation();
    }
    byId('models-more').addEventListener('click', () => {
        showAllModels = !showAllModels;
        displayModels(currentResult);
    });
    window.addEventListener('unitchange', refreshAll);
    window.addEventListener('languagechange', refreshAll);
    initThemeToggle(() => currentResult && drawViews(currentResult));

    // Redraw when the available width changes
    let drawnWidth = 0;
    new ResizeObserver(([entry]) => {
        const width = Math.round(entry.contentRect.width);
        if (width === drawnWidth) return;
        drawnWidth = width;
        requestAnimationFrame(() => currentResult && drawViews(currentResult));
    }).observe(byId('canvas-plan').parentElement);

    readLink();
    refreshAll();
});

function initThemeToggle(onChange) {
    const toggleBtn = document.getElementById('theme-toggle');
    const icon = toggleBtn.querySelector('.theme-icon');
    const apply = (theme) => {
        if (theme === 'light') document.documentElement.setAttribute('data-theme', 'light');
        else document.documentElement.removeAttribute('data-theme');
        icon.textContent = theme === 'light' ? '☀️' : '🌙';
    };
    apply(localStorage.getItem('brasse-theme'));
    toggleBtn.addEventListener('click', () => {
        const theme = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        localStorage.setItem('brasse-theme', theme);
        apply(theme);
        onChange();
    });
}

function initDisclaimerModal() {
    const modal = document.getElementById('disclaimer-modal');
    const acceptBtn = document.getElementById('disclaimer-accept');
    if (localStorage.getItem('brasse-disclaimer-accepted') === 'v1') return;

    const page = [...document.body.children].filter(el => el !== modal);
    const close = (accepted) => {
        if (accepted) localStorage.setItem('brasse-disclaimer-accepted', 'v1');
        modal.classList.add('hidden');
        page.forEach(el => { el.inert = false; });
        document.removeEventListener('keydown', onKey);
    };
    // Escape closes the notice for this visit only
    const onKey = (event) => { if (event.key === 'Escape') close(false); };

    page.forEach(el => { el.inert = true; });
    modal.classList.remove('hidden');
    acceptBtn.focus();
    acceptBtn.addEventListener('click', () => close(true), { once: true });
    document.addEventListener('keydown', onKey);
}

function initLogoSpin() {
    const logoIcon = document.querySelector('.logo-icon');
    const logoImage = logoIcon ? logoIcon.querySelector('img') : null;
    if (!logoIcon || !logoImage || typeof logoImage.animate !== 'function') {
        return;
    }

    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    const animation = logoImage.animate(
        [
            { transform: 'rotate(0deg)' },
            { transform: 'rotate(360deg)' },
        ],
        {
            duration: 12000,
            iterations: Infinity,
            easing: 'linear',
        }
    );

    let appliedPlaybackRate = 1;
    let currentPlaybackRate = 1;
    let targetPlaybackRate = 1;
    let playbackRateFrame = null;
    let lastPlaybackFrameTime = null;

    const setPlaybackRate = (rate) => {
        appliedPlaybackRate = rate;
        if (typeof animation.updatePlaybackRate === 'function') {
            animation.updatePlaybackRate(rate);
            return;
        }

        animation.playbackRate = rate;
    };

    const startPlaybackLoop = () => {
        if (playbackRateFrame !== null) {
            return;
        }

        lastPlaybackFrameTime = null;
        const step = (now) => {
            if (lastPlaybackFrameTime === null) {
                lastPlaybackFrameTime = now;
            }

            const deltaSeconds = (now - lastPlaybackFrameTime) / 1000;
            lastPlaybackFrameTime = now;
            const accelerating = targetPlaybackRate > currentPlaybackRate;
            const timeConstant = accelerating ? 0.16 : 1.8;
            const alpha = 1 - Math.exp(-deltaSeconds / timeConstant);

            currentPlaybackRate += (targetPlaybackRate - currentPlaybackRate) * alpha;

            if (Math.abs(targetPlaybackRate - currentPlaybackRate) < 0.01) {
                currentPlaybackRate = targetPlaybackRate;
            }

            setPlaybackRate(currentPlaybackRate);

            if (Math.abs(targetPlaybackRate - currentPlaybackRate) >= 0.01) {
                playbackRateFrame = requestAnimationFrame(step);
                return;
            }

            playbackRateFrame = null;
            lastPlaybackFrameTime = null;
        };

        playbackRateFrame = requestAnimationFrame(step);
    };

    const animatePlaybackRate = (targetRate) => {
        targetPlaybackRate = targetRate;
        currentPlaybackRate = appliedPlaybackRate;
        startPlaybackLoop();
    };

    setPlaybackRate(1);
    logoIcon.addEventListener('pointerenter', () => animatePlaybackRate(20));
    logoIcon.addEventListener('pointerleave', () => animatePlaybackRate(1));
}

// ── Tested fans ───────────────────────────────────

const MODELS_SHOWN = 5;
let showAllModels = false;

const formatNoise = (db) => `${formatNumber(db, 0)} dB(A)`;
// Short lengths read better in inches than in decimal feet
const formatShort = (meters) => `${formatNumber(meters / (isImperial() ? 0.0254 : 0.01), 0)} ${diameterUnit()}`;
// Rods come in steps: rounded up, unless the blades would then turn below the minimum height
function formatRod(needed, allowed) {
    const step = isImperial() ? 0.0254 : 0.05;
    const steps = Math.min(Math.ceil(needed / step - 1e-6), Math.floor(allowed / step + 1e-6));
    return formatShort(steps * step);
}

// How many tested fans suit the layout, or why none does
function describeModels(r, models, target) {
    const { SECURITY_BRASSE, calculate, compatibleFans, fansOfSuitableSize, suitableSizes } = window.Moteur;
    const count = models.length;
    if (!count) {
        const tested = Brasse2.FANS.filter(fan => fan.diam).map(fan => fan.diam / 100);
        const range = [Math.min(...tested), Math.max(...tested)].map(size => formatDiameter(size, 'round'));
        if (r.large) return t('models_none_large', ...range);

        const wanted = suitableSizes(r);
        const reason = fansOfSuitableSize(r).length
            ? t('models_none_height', formatShort(r.maxDrop))
            : t('models_none_diameter', formatDiameter(wanted.min, 'ceil'), formatDiameter(wanted.max, 'floor'), ...range);
        // Would the lower minimum height of the BRASSE report open up the choice?
        const lower = r.securityHeight > SECURITY_BRASSE && !r.manualDiameterCm
            && calculate(r.L, r.W, r.HSP, r.usageKey, null, { securityHeight: SECURITY_BRASSE });
        return lower && !lower.error && compatibleFans(lower).length
            ? `${reason} ${t('models_none_security', formatLength(SECURITY_BRASSE))}` : reason;
    }
    const reaching = models.filter(model => model.useful).length;
    const second = count === 1 ? (reaching ? 'models_single_reaches' : 'models_single_slow')
        : ['models_reach_none', 'models_reach_one'][reaching] || 'models_reach_many';
    const first = (count === 1 ? 'models_fit_one' : 'models_fit_many') + (r.manualDiameterCm ? '_near' : '');
    return `${t(first, count)} ${t(second, target, reaching)}`;
}

function displayModels(r) {
    const byId = (id) => document.getElementById(id);
    // Very large fans were not tested, and a layout that breaks the rules has nothing to suggest
    const models = r.large || r.isDiagnostic ? [] : window.Moteur.compatibleFans(r);

    byId('models-section').classList.toggle('hidden', r.isDiagnostic === true);
    byId('models-intro').textContent = describeModels(r, models, formatSpeed(r.usage.vMin));
    for (const id of ['models-table-wrap', 'models-note']) byId(id).classList.toggle('hidden', !models.length);

    byId('models-body').innerHTML = (showAllModels ? models : models.slice(0, MODELS_SHOWN)).map(({ fan, useful, shown, extraRod, maxExtraRod }) => `
        <tr${useful ? '' : ' class="is-slow"'}>
            <th scope="row">${escapeHtml(fan.marque)} ${escapeHtml(fan.modele)}</th>
            <td>${formatDiameter(fan.diam / 100, 'round')}</td>
            <td>${escapeHtml(t('models_setting', shown.v.slice(1), fan.speeds.length))}</td>
            <td>${formatSpeed(shown.speed)}${useful ? '' : `<small class="is-warning">${escapeHtml(t('models_slow'))}</small>`}</td>
            <td>${effectValue(Brasse2.estimateCE(shown.speed))} ${effectUnit()}</td>
            <td>${formatNoise(shown.db)}</td>
            <td>${formatNumber(fan.P_max, 0)} W</td>
            <td>${escapeHtml(extraRod >= MIN_EXTRA_ROD ? t('models_rod_extra', formatRod(extraRod, maxExtraRod)) : t('models_rod_supplied'))}
                <small>${escapeHtml(t('models_drop', formatShort(fan.dist)))}</small></td>
        </tr>`).join('');

    const more = byId('models-more');
    more.classList.toggle('hidden', models.length <= MODELS_SHOWN);
    more.setAttribute('aria-expanded', String(showAllModels));
    more.textContent = showAllModels ? t('models_less') : t('models_more', models.length);
}

// ── Comparison and installation ───────────────────

// Rule 3 is strict: says so when another layout is worth a small departure from it, or when the one shown departs from it
function displayAlternative(options, shown) {
    const box = document.getElementById('alternative-notice');
    const button = document.getElementById('alternative-choose');
    const recommended = options.find(option => option.recommended);
    const alternative = options.find(option => option.alternative);
    const describe = (r) => t(r.numFans === 1 ? 'layout_one' : 'layout_several', r.numFans, `${chosenDiameterValue(r)} ${diameterUnit()}`);
    const factor = (value) => formatNumber(value, 2);
    let text = '';
    let count = null;

    if (!shown.isDiagnostic && recommended) {
        const roomFF = factor(shown.L / shown.W);
        if (!shown.cutOk && shown.numFans === recommended.numFans) {
            text = t('alternative_only', factor(shown.ffCell), roomFF);
        } else if (!shown.cutOk) {
            text = t('alternative_shown', factor(shown.ffCell), roomFF, describe(recommended));
            count = 'auto';
        } else if (alternative && shown.numFans === recommended.numFans) {
            text = t('alternative_offer', describe(alternative), factor(alternative.ffCell), roomFF, factor(alternative.fcc), factor(recommended.fcc));
            count = alternative.numFans;
        }
    }
    box.classList.toggle('hidden', !text);
    box.classList.toggle('is-offer', shown.cutOk);
    document.getElementById('alternative-text').textContent = text;
    button.classList.toggle('hidden', count === null);
    button.dataset.count = count ?? '';
    button.textContent = t(count === 'auto' ? 'alternative_back' : 'alternative_choose');
}

function displayOptions(options, shown) {
    const byId = (id) => document.getElementById(id);
    byId('options-section').classList.toggle('hidden', options.length < 2);
    byId('options-note').textContent = t('options_note', formatSpeed(shown.usage.vMin));
    // The slider may have changed the diameter of the layout on screen
    const rows = options.map(option => !shown.isDiagnostic && option.numFans === shown.numFans
        ? { ...shown, recommended: option.recommended } : option);
    byId('options-body').innerHTML = rows.map(option => {
        const quietest = option.large ? null : window.Moteur.compatibleFans(option).find(model => model.useful);
        const isShown = !shown.isDiagnostic && option.numFans === shown.numFans;
        return `
        <tr${isShown ? ' class="is-shown"' : ''}>
            <th scope="row">${option.numFans}${option.recommended ? ` <small>${escapeHtml(t('options_recommended'))}</small>` : ''}${option.cutOk ? '' : ` <small class="is-warning">${escapeHtml(t('options_departs'))}</small>`}</th>
            <td>${chosenDiameterValue(option)} ${diameterUnit()}</td>
            <td>${formatLength(option.cellL)} × ${formatLength(option.cellW)}</td>
            <td>${formatNumber(option.fcc * 100, 0)} %</td>
            <td>${option.vReach === null ? '—' : formatSpeed(option.vReach)}</td>
            <td>${quietest ? formatNoise(Brasse2.totalNoise(quietest.useful.db, option.numFans)) : '—'}</td>
            <td><button type="button" class="btn-secondary" data-count="${option.numFans}"${option.recommended ? ' data-recommended="1"' : ''} aria-pressed="${isShown}" aria-label="${escapeHtml(t(isShown ? 'options_shown_label' : 'options_choose_label', option.numFans))}">${escapeHtml(t(isShown ? 'options_shown' : 'options_choose'))}</button></td>
        </tr>`;
    }).join('');
}

function displayInstallation(r) {
    const byId = (id) => document.getElementById(id);
    // A layout that breaks the rules is not to be installed
    byId('install-section').classList.toggle('hidden', r.isDiagnostic === true);
    byId('install-heights').textContent = t('install_heights', formatHeight(r.hPales), formatHeight(r.hMontage), describeRod(r));
    byId('install-body').innerHTML = r.fanPositions.map((position, index) => `
        <tr><th scope="row">${index + 1}</th><td>${formatLength(position.x)}</td><td>${formatLength(position.y)}</td></tr>`).join('');
    byId('print-room').textContent = t('print_room', formatLength(r.L), formatLength(r.W), formatLength(r.HSP), t(r.usage.label));
}

// ── Results ───────────────────────────────────────

function displayResults(r) {
    displayModels(r);
    displayInstallation(r);
    document.getElementById('copy-status').textContent = '';
    document.getElementById('copy-fallback').classList.add('hidden');
    const checks = buildConstraintChecks(r);
    const hasFailures = checks.some(c => c.status === 'fail');
    const byId = (id) => document.getElementById(id);

    byId('result-num-fans').textContent = r.numFans;
    byId('result-diameter').textContent = chosenDiameterValue(r);
    byId('result-mounting').textContent = t(r.mountingType);
    byId('result-ce').textContent = r.ceHigh === null ? '—'
        : formatRange(r.ceLow, r.ceHigh, effectValue, '').trim();

    const notice = byId('result-notice');
    const message = describeNotice(r, hasFailures);
    notice.textContent = message || '';
    notice.classList.toggle('hidden', !message);

    byId('criteria-diameter').textContent = hasFailures ? '' : describeDiameter(r);
    byId('criteria-diameter').classList.toggle('hidden', hasFailures);
    byId('criteria-body').innerHTML = checks.map(c => `
        <tr class="criterion ${c.status}">
            <td><span role="img" aria-label="${escapeHtml(t(`status_${c.status}`))}">${{ pass: '✅', warn: '⚠️', fail: '❌', none: '–' }[c.status]}</span></td>
            <th scope="row">${escapeHtml(t(c.labelKey))}<small>${escapeHtml(t('criteria_rule', c.rule))}</small></th>
            <td>${escapeHtml(t(c.formulaKey))}</td>
            <td>${escapeHtml(c.target)}${c.aim ? `<small>${escapeHtml(c.aim)}</small>` : ''}</td>
            <td class="criterion-value">${escapeHtml(c.value)}${c.note ? `<small>${escapeHtml(c.note)}</small>` : ''}</td>
        </tr>`).join('');
    if (hasFailures) byId('constraints-section').open = true;

    byId('explanation-section').classList.toggle('hidden', hasFailures);
    byId('results-explanation').innerHTML = hasFailures ? '' : buildExplanation(r).map(p => `<p>${p}</p>`).join('');

    const metrics = [
        ['metric_room_area', formatArea(r.L * r.W)],
        ['metric_cell_count', `${r.nx} × ${r.ny} = ${r.numFans}`],
        ['metric_cell_dim', `${formatLength(r.cellL)} × ${formatLength(r.cellW)}`],
        ['metric_cell_area', formatArea(r.cellArea)],
        [r.manualDiameterCm ? 'metric_d_chosen' : 'metric_d_ideal', `${chosenDiameterValue(r)} ${diameterUnit()}`],
        ['metric_d_min', formatDiameter(r.dMinFCC, 'ceil')],
        ['metric_d_max_fcc', formatDiameter(r.dMaxFCC)],
        ['metric_d_max_global', r.dMaxGeo > 0 ? formatDiameter(r.dMaxGeo) : '—'],
        ['metric_h_mounting', formatHeight(r.hMontage)],
        ['metric_h_blades', formatHeight(r.hPales)],
        ['metric_rod', describeRod(r)],
        ['metric_v_air', r.vHigh === null ? '—' : formatRange(r.vLow, r.vHigh, speedValue, speedUnit())],
        ['metric_v_reach', r.vReach === null ? '—' : formatSpeed(r.vReach)],
    ];
    byId('metrics-grid').innerHTML = metrics.map(([key, value]) => `
        <div class="metric-item">
            <span class="metric-label">${escapeHtml(t(key))}</span>
            <span class="metric-value">${escapeHtml(value)}</span>
        </div>`).join('');
}

// Below 10 cm, an extension is not worth ordering
const MIN_EXTRA_ROD = 0.1;

// What to add to an ordinary rod: needed under a high ceiling, only advised elsewhere
function describeRod(r) {
    if (r.isDiagnostic) return '—';
    if (r.extraRod === null) return t('rod_ask');
    if (r.extraRod < MIN_EXTRA_ROD) return t('rod_supplied');
    return t(r.longRod ? 'rod_extra' : 'rod_optional', formatRod(r.extraRod, r.maxExtraRod));
}

// One sentence under the cards when the result needs a warning
function describeNotice(r, hasFailures) {
    if (hasFailures) return t('notice_failures');
    if (r.vReach === null) return t(r.large ? 'notice_large' : 'notice_untested');
    if (!r.targetReached) return t('notice_target', formatSpeed(r.vReach), formatSpeed(r.usage.vMin));
    return null;
}

// Range of suitable diameters and what limits it, shown above the criteria
function describeDiameter(r) {
    const range = diameterBounds(r).map(value => `${value} ${diameterUnit()}`);
    const chosen = `${chosenDiameterValue(r)} ${diameterUnit()}`;
    return r.manualDiameterCm
        ? t('explanation_diameter_chosen', chosen, ...range)
        : t('explanation_diameter', chosen, ...range, describeLimit(r));
}

function buildExplanation(r) {
    const roomFF = r.L / r.W;
    const formFactor = buildTooltip(t('facteur_de_forme_term'), t('form_factor_tooltip'));
    const paragraphs = [];

    if (r.numFans !== r.recommendedCount) {
        paragraphs.push(t('explanation_other_count', r.numFans, r.recommendedCount));
    }

    let cells = r.numFans === 1
        ? t('explanation_single_cell', formatLength(r.cellL), formatLength(r.cellW), formFactor, formatNumber(roomFF))
        : t('explanation_multi_cell', formatLength(r.L), formatLength(r.W), r.nx, r.ny, r.numFans,
            formatLength(r.cellL), formatLength(r.cellW), formFactor, formatNumber(r.ffCell), formatNumber(roomFF));
    if (!r.ffOk) cells += ` ${t('explanation_elongated')}`;
    paragraphs.push(cells);

    const first = r.fanPositions[0];
    paragraphs.push(r.numFans === 1
        ? t('explanation_single_placement', formatLength(first.x), formatLength(first.y), formatLength(r.distWall))
        : t('explanation_multi_placement', formatLength(r.distWall), formatLength(r.interDist)));

    paragraphs.push([
        t('explanation_mounting', buildMountingTooltip(r.mountingType), formatHeight(r.hPales), formatHeight(r.hMontage), formatHeight(r.securityHeight)),
        r.longRod ? '' : r.mountingType === 'Standard' ? t('explanation_mounting_standard') : t('explanation_mounting_low_profile', formatHeight(r.maxDrop)),
        r.longRod && !r.bladesTooHigh ? t('explanation_long_rod', formatHeight(r.hPalesMax)) : '',
        r.extraRod >= MIN_EXTRA_ROD
            ? t(r.longRod ? 'explanation_rod' : 'explanation_rod_optional', formatRod(r.extraRod, r.maxExtraRod), formatShort(Brasse2.TYPICAL_DROP))
            : '',
        r.bladesTooHigh ? t('explanation_too_high', formatHeight(r.hPalesMax)) : '',
    ].filter(Boolean).join(' '));

    if (r.vHigh !== null) {
        paragraphs.push(t('explanation_performance',
            formatRange(r.vLow, r.vHigh, speedValue, speedUnit()),
            formatRange(r.ceLow, r.ceHigh, effectValue, effectUnit()),
            formatSpeed(r.vReach)));
    }
    return paragraphs;
}

// What keeps the diameter from being larger
function describeLimit(r) {
    const limits = [
        ['limit_surface_size', r.dMaxFCC],
        ['limit_wall_distance', r.dMaxWall],
        ['limit_inter_fan_distance', r.dMaxInter],
        ['limit_available_height', r.dMaxHeight],
        [r.large ? 'limit_largest_made' : 'limit_largest_tested', r.dMaxProduct],
    ];
    const smallest = Math.min(...limits.map(([, value]) => value));
    return limits
        .filter(([, value]) => value - smallest < 1e-6)
        .map(([key]) => t(key))
        .join(t('limit_and'));
}

// Every rule of the BRASSE layout method, with its formula, its limits and the value of the layout shown
function buildConstraintChecks(r) {
    const { FCC_MIN, FCC_MAX, FF_LIMIT, SPACING, MOUNT_MIN, MOUNT_STANDARD, EPSILON, SECURITY_BRASSE } = window.Moteur;
    const status = (ok) => ok ? 'pass' : 'fail';
    const advised = (ok) => ok ? 'pass' : 'warn';
    const factor = (value) => formatNumber(value, 2);
    const several = r.numFans > 1;
    const roomFF = r.L / r.W;

    // A diameter outside its range always breaks another rule of the table: this row only sums them up
    const diameterOk = r.D <= r.dMaxGeo + EPSILON && r.D >= r.dMinFCC - EPSILON;
    const lowest = r.large ? 0.8 * r.D : 1.4 * r.D;
    const lowestOk = r.hPales + 0.005 >= lowest;

    return [
        {
            id: 'diameter', rule: 1, labelKey: 'constraint_diameter', formulaKey: 'formula_diameter', status: status(diameterOk),
            target: r.dMaxGeo > 0 ? `≤ ${formatDiameter(r.dMaxGeo)}` : '—', aim: t('aim_diameter'),
            value: `${chosenDiameterValue(r)} ${diameterUnit()}`,
            note: diameterOk && !r.manualDiameterCm && r.dMaxProduct < r.dMaxGeo - 0.01 ? t(r.large ? 'limit_largest_made' : 'limit_largest_tested') : '',
        },
        {
            id: 'symmetry', rule: 2, labelKey: 'constraint_symmetry', formulaKey: 'formula_symmetry', status: 'pass',
            target: `${formatLength(r.cellL / 2)} × ${formatLength(r.cellW / 2)}`, aim: t('aim_symmetry'),
            value: `${formatLength(r.fanPositions[0].x)} × ${formatLength(r.fanPositions[0].y)}`,
        },
        {
            id: 'ff', rule: 3, labelKey: 'constraint_ff', formulaKey: 'formula_ff', status: advised(r.cutOk && r.ffOk),
            target: several ? `≤ ${factor(roomFF)}` : `≤ ${factor(FF_LIMIT)}`, aim: t(several ? 'aim_ff_cells' : 'aim_ff_room'),
            value: factor(r.ffCell),
            note: !r.cutOk ? t('detail_ff_worse') : !r.ffOk ? t('detail_ff_long') : '',
        },
        {
            id: 'fcc', rule: 4, labelKey: 'constraint_fcc', formulaKey: 'formula_fcc', status: status(r.fccOk),
            target: `${factor(FCC_MIN)} – ${factor(FCC_MAX)}`, aim: t('aim_fcc', factor(FCC_MAX)), value: factor(r.fcc),
        },
        {
            id: 'wall', rule: 5, labelKey: 'constraint_wall', formulaKey: 'formula_wall', status: status(r.wallOk),
            target: `≥ ${formatHeight(r.D)}`, value: formatHeight(r.distWall),
        },
        {
            id: 'inter', rule: 6, labelKey: 'constraint_inter', formulaKey: 'formula_inter',
            status: r.interDist === null ? 'none' : status(r.interOk),
            target: `≥ ${formatHeight(SPACING * r.D)}`, value: r.interDist === null ? t('constraint_na_single') : formatHeight(r.interDist),
        },
        {
            id: 'mounting', rule: 7, labelKey: 'constraint_mounting', formulaKey: 'formula_mounting', status: status(r.hMontageOk),
            target: `≥ ${formatHeight(MOUNT_MIN * r.D)}`, aim: t('aim_mounting', formatHeight(MOUNT_STANDARD * r.D)), value: formatHeight(r.hMontage),
            note: r.hMontageOk && r.mountingType === 'Low-profile' ? t('detail_low_profile') : '',
        },
        {
            id: 'blade-height', rule: 8, labelKey: 'constraint_blade_height', formulaKey: 'formula_blade_height',
            status: status(r.hPales + EPSILON >= r.securityHeight),
            target: `≥ ${formatHeight(r.securityHeight)}`,
            aim: !r.large && r.securityHeight > SECURITY_BRASSE + EPSILON ? t('aim_brise', formatHeight(SECURITY_BRASSE)) : '',
            value: formatHeight(r.hPales),
        },
        {
            // A limit for large fans, a recommendation for the others
            id: 'blade-height', rule: 8, labelKey: r.large ? 'constraint_blades_flow' : 'constraint_blades_comfort',
            formulaKey: r.large ? 'formula_blades_flow' : 'formula_blades_comfort',
            status: (r.large ? status : advised)(lowestOk),
            target: `≥ ${formatHeight(lowest)}`, aim: r.large ? '' : t('aim_recommended'), value: formatHeight(r.hPales),
        },
        {
            id: 'blades-high', rule: 8, labelKey: 'constraint_blades_high', formulaKey: 'formula_blades_high', status: advised(!r.bladesTooHigh),
            target: `≤ ${formatHeight(r.hPalesMax)}`, value: formatHeight(r.hPales),
        },
    ];
}

const failedChecks = (r) => [...new Set(buildConstraintChecks(r)
    .filter(check => check.status === 'fail' && check.id !== 'diameter').map(check => check.id))];
const failureLabels = (r) => failedChecks(r).map(id => t(`badge_${id.replace('-', '_')}`));

// ── Drawings ──────────────────────────────────────

function drawViews(r) {
    drawPlanView(r);
    drawSectionView(r);
    const plan = document.getElementById('canvas-plan');
    const section = document.getElementById('canvas-section');
    plan.setAttribute('aria-label', t('canvas_plan_label', formatLength(r.L), formatLength(r.W), r.numFans,
        r.fanPositions.map((p, i) => t('explanation_fan_position', i + 1, formatLength(p.x), formatLength(p.y))).join(' ; ')));
    section.setAttribute('aria-label', t('canvas_section_label', formatLength(r.HSP), formatHeight(r.hPales), formatHeight(r.hMontage)));
}

// Sizes the canvas to its container and returns a context in CSS pixels
// On the printed sheet, the views are side by side: drawn small, their labels keep a readable size
const PRINT_VIEW = { width: 430, maxHeight: 300, scale: 3 };
let printing = false;

function prepareCanvas(id, heightFor) {
    const canvas = document.getElementById(id);
    const style = getComputedStyle(canvas.parentElement);
    const width = printing ? PRINT_VIEW.width
        : canvas.parentElement.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    const height = printing ? Math.min(PRINT_VIEW.maxHeight, heightFor(width)) : heightFor(width);
    const dpr = printing ? PRINT_VIEW.scale : window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    // Follows the width, so that a drawing wider than its container shrinks without being distorted
    canvas.style.height = 'auto';
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    return { ctx, displayW: width, displayH: height };
}

// ── Canvas Theme Helper ───────────────────────────

function getCanvasColors() {
    const s = getComputedStyle(document.documentElement);
    const v = (name) => s.getPropertyValue(name).trim();
    return {
        bg: v('--canvas-bg'),
        roomFill: v('--canvas-room-fill'),
        roomStroke: v('--canvas-room-stroke'),
        grid: v('--canvas-grid'),
        fanFill: v('--canvas-fan-fill'),
        fanStroke: v('--canvas-fan-stroke'),
        fanBladeFill: v('--canvas-fan-blade-fill'),
        fanBladeStroke: v('--canvas-fan-blade-stroke'),
        fanDot: v('--canvas-fan-dot'),
        dimColor: v('--canvas-dim-color'),
        wallColor: v('--canvas-wall-color'),
        floor: v('--canvas-floor'),
        rod: v('--canvas-rod'),
        body: v('--canvas-body'),
        bladeOk: v('--canvas-blade-ok'),
        flow: v('--canvas-flow'),
        secLine: v('--canvas-sec-line'),
        secText: v('--canvas-sec-text'),
        secFill: v('--canvas-sec-fill'),
        labelMuted: v('--canvas-label-muted'),
        diagBg: v('--canvas-diag-bg'),
        diagBorder: v('--canvas-diag-border'),
        diagText: v('--canvas-diag-text'),
        accent: v('--accent'),
        red: v('--red'),
        orange: v('--orange'),
    };
}

// ── Canvas Drawing: Plan View ─────────────────────

function drawPlanView(r) {
    const C = getCanvasColors();
    const { ctx, displayW, displayH } = prepareCanvas('canvas-plan', width => Math.min(500, (width - 90) * (r.W / r.L) + 90));

    // Clear
    ctx.fillStyle = C.bg;
    ctx.fillRect(0, 0, displayW, displayH);

    // Margins for dimension labels
    const margin = { top: 40, right: 40, bottom: 50, left: 50 };
    const drawW = displayW - margin.left - margin.right;
    const drawH = displayH - margin.top - margin.bottom;

    // Scale to fit room
    const scale = Math.min(drawW / r.L, drawH / r.W);
    const roomPxW = r.L * scale;
    const roomPxH = r.W * scale;
    const offsetX = margin.left + (drawW - roomPxW) / 2;
    const offsetY = margin.top + (drawH - roomPxH) / 2;
    const failedConstraintIds = new Set(failedChecks(r));
    const issueLabels = failureLabels(r);

    // Helper: room coords to canvas coords
    const toCanvasX = (x) => offsetX + x * scale;
    const toCanvasY = (y) => offsetY + y * scale;

    // ── Draw room outline ──
    ctx.strokeStyle = C.roomStroke;
    ctx.lineWidth = 2;
    ctx.fillStyle = C.roomFill;
    ctx.beginPath();
    ctx.rect(offsetX, offsetY, roomPxW, roomPxH);
    ctx.fill();
    ctx.stroke();

    // ── Draw grid lines ──
    ctx.strokeStyle = C.grid;
    ctx.lineWidth = 1;
    ctx.setLineDash([6, 4]);

    for (let ix = 1; ix < r.nx; ix++) {
        const x = toCanvasX(ix * r.cellL);
        ctx.beginPath();
        ctx.moveTo(x, offsetY);
        ctx.lineTo(x, offsetY + roomPxH);
        ctx.stroke();
    }
    for (let iy = 1; iy < r.ny; iy++) {
        const y = toCanvasY(iy * r.cellW);
        ctx.beginPath();
        ctx.moveTo(offsetX, y);
        ctx.lineTo(offsetX + roomPxW, y);
        ctx.stroke();
    }
    ctx.setLineDash([]);

    // ── Draw fans ──
    r.fanPositions.forEach((pos, idx) => {
        const cx = toCanvasX(pos.x);
        const cy = toCanvasY(pos.y);
        const radius = (r.D / 2) * scale;

        // Influence zone (large circle)
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fillStyle = C.fanFill;
        ctx.fill();
        ctx.strokeStyle = C.fanStroke;
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 3]);
        ctx.stroke();
        ctx.setLineDash([]);

        if (failedConstraintIds.has('fcc')) {
            ctx.beginPath();
            ctx.arc(cx, cy, radius, 0, Math.PI * 2);
            ctx.fillStyle = C.secFill;
            ctx.fill();
            ctx.strokeStyle = 'rgba(255, 107, 107, 0.65)';
            ctx.lineWidth = 2;
            ctx.setLineDash([6, 4]);
            ctx.stroke();
            ctx.setLineDash([]);
        }

        // Fan blades (stylized)
        drawFanIcon(ctx, cx, cy, radius * 0.6, C);

        // Center dot
        ctx.beginPath();
        ctx.arc(cx, cy, 3, 0, Math.PI * 2);
        ctx.fillStyle = failedConstraintIds.has('fcc') ? C.red : C.fanDot;
        ctx.fill();

        // Number used in the installation table, under the circle
        if (r.numFans > 1) {
            ctx.fillStyle = C.dimColor;
            ctx.font = '600 12px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(String(idx + 1), cx, cy + radius + 14);
        }
    });

    // ── Dimension annotations ──
    ctx.fillStyle = C.dimColor;
    ctx.font = '11px Inter, sans-serif';
    ctx.textAlign = 'center';

    // Room length (top)
    drawDimension(ctx, offsetX, offsetY - 18, offsetX + roomPxW, offsetY - 18, formatLength(r.L), C.dimColor);

    // Room width (left)
    drawDimensionVertical(ctx, offsetX - 18, offsetY, offsetX - 18, offsetY + roomPxH, formatLength(r.W), C.dimColor);

    // Cell dimensions (if multiple cells)
    if (r.nx > 1 || r.ny > 1) {
        const cellPxW = r.cellL * scale;
        const cellPxH = r.cellW * scale;
        const cellDimColor = C.dimColor;
        
        // Cell length (bottom of first cell)
        if (r.nx > 1) {
            drawDimension(ctx, offsetX, offsetY + roomPxH + 20, offsetX + cellPxW, offsetY + roomPxH + 20, formatLength(r.cellL), cellDimColor);
        }
        // Cell width (right of first cell)
        if (r.ny > 1) {
            drawDimensionVertical(ctx, offsetX + roomPxW + 20, offsetY, offsetX + roomPxW + 20, offsetY + cellPxH, formatLength(r.cellW), cellDimColor);
        }
    }

    // ── Distance P annotation (first fan to nearest wall) ──
    if (r.fanPositions.length > 0) {
        const fp = r.fanPositions[0];
        const cx = toCanvasX(fp.x);
        const cy = toCanvasY(fp.y);
        const wallCandidates = [
            { dist: fp.x, x: offsetX, y: cy },
            { dist: r.L - fp.x, x: offsetX + roomPxW, y: cy },
            { dist: fp.y, x: cx, y: offsetY },
            { dist: r.W - fp.y, x: cx, y: offsetY + roomPxH },
        ];
        wallCandidates.sort((a, b) => a.dist - b.dist);
        const nearest = wallCandidates[0];
        const wallColor = failedConstraintIds.has('wall') ? 'rgba(255, 107, 107, 0.9)' : C.wallColor;

        ctx.strokeStyle = wallColor;
        ctx.lineWidth = failedConstraintIds.has('wall') ? 2 : 1;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(nearest.x, nearest.y);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = wallColor;
        ctx.font = '10px Inter, sans-serif';
        ctx.textAlign = 'left';
        // Between the wall and the blades
        ctx.fillText(`P=${formatHeight(nearest.dist)}`, nearest.x + (cx - nearest.x) * 0.1 + 5, nearest.y + (cy - nearest.y) * 0.25 - 4);
    }

    if (failedConstraintIds.has('inter') && r.fanPositions.length > 1) {
        const pair = findClosestFanPair(r.fanPositions);
        if (pair) {
            const start = r.fanPositions[pair.first];
            const end = r.fanPositions[pair.second];
            const x1 = toCanvasX(start.x);
            const y1 = toCanvasY(start.y);
            const x2 = toCanvasX(end.x);
            const y2 = toCanvasY(end.y);

            ctx.strokeStyle = 'rgba(255, 107, 107, 0.9)';
            ctx.lineWidth = 2;
            ctx.setLineDash([6, 4]);
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
            ctx.setLineDash([]);

            ctx.fillStyle = 'rgba(255, 107, 107, 0.9)';
            ctx.font = '10px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(`E=${formatHeight(pair.distance)}`, (x1 + x2) / 2, (y1 + y2) / 2 - 8);
        }
    }

    drawDiagnosticBadges(ctx, issueLabels, offsetX + 8, offsetY + 8);
}

function drawFanIcon(ctx, cx, cy, size, C) {
    const blades = 4;
    const bladeLen = size;
    
    ctx.save();
    ctx.translate(cx, cy);
    
    for (let i = 0; i < blades; i++) {
        const angle = (i / blades) * Math.PI * 2 - Math.PI / 4;
        ctx.save();
        ctx.rotate(angle);
        
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(bladeLen * 0.3, -bladeLen * 0.15, bladeLen * 0.8, -bladeLen * 0.05);
        ctx.quadraticCurveTo(bladeLen, 0, bladeLen * 0.8, bladeLen * 0.08);
        ctx.quadraticCurveTo(bladeLen * 0.3, bladeLen * 0.1, 0, 0);
        
        ctx.fillStyle = C.fanBladeFill;
        ctx.fill();
        ctx.strokeStyle = C.fanBladeStroke;
        ctx.lineWidth = 1;
        ctx.stroke();
        
        ctx.restore();
    }
    
    ctx.restore();
}

function drawDimension(ctx, x1, y1, x2, y2, label, color) {
    const arrowSize = 4;
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 1;
    ctx.font = '10px Inter, sans-serif';
    ctx.textAlign = 'center';

    // Line
    ctx.beginPath();
    ctx.moveTo(x1 + arrowSize, y1);
    ctx.lineTo(x2 - arrowSize, y2);
    ctx.stroke();

    // Arrows
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x1 + arrowSize + 2, y1 - 3);
    ctx.lineTo(x1 + arrowSize + 2, y1 + 3);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - arrowSize - 2, y2 - 3);
    ctx.lineTo(x2 - arrowSize - 2, y2 + 3);
    ctx.fill();

    // Tick marks
    ctx.beginPath();
    ctx.moveTo(x1, y1 - 6);
    ctx.lineTo(x1, y1 + 6);
    ctx.moveTo(x2, y2 - 6);
    ctx.lineTo(x2, y2 + 6);
    ctx.stroke();

    // Label
    ctx.fillText(label, (x1 + x2) / 2, y1 - 6);
}

function drawDimensionVertical(ctx, x1, y1, x2, y2, label, color) {
    const arrowSize = 4;
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 1;

    // Line
    ctx.beginPath();
    ctx.moveTo(x1, y1 + arrowSize);
    ctx.lineTo(x2, y2 - arrowSize);
    ctx.stroke();

    // Arrows
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - 3, y1 + arrowSize + 2);
    ctx.lineTo(x1 + 3, y1 + arrowSize + 2);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - 3, y2 - arrowSize - 2);
    ctx.lineTo(x2 + 3, y2 - arrowSize - 2);
    ctx.fill();

    // Tick marks
    ctx.beginPath();
    ctx.moveTo(x1 - 6, y1);
    ctx.lineTo(x1 + 6, y1);
    ctx.moveTo(x2 - 6, y2);
    ctx.lineTo(x2 + 6, y2);
    ctx.stroke();

    // Label (rotated)
    ctx.save();
    ctx.translate(x1 - 8, (y1 + y2) / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.font = '10px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, 0, 0);
    ctx.restore();
}

// ── Canvas Drawing: Section View ──────────────────

function drawSectionView(r) {
    const C = getCanvasColors();
    // Cut along the side that shows the most fans, unless the room is too long to stay readable
    const alongLength = r.nx > r.ny && r.L <= 5 * r.HSP;
    const roomWidth = alongLength ? r.L : r.W;
    const fansInCut = alongLength ? r.nx : r.ny;
    const margin = { top: 30, right: 70, bottom: 30, left: 45 };
    const { ctx, displayW, displayH } = prepareCanvas('canvas-section', width => Math.min(420, Math.max(200,
        (width - margin.left - margin.right) * r.HSP / roomWidth + margin.top + margin.bottom)));

    // Clear
    ctx.fillStyle = C.bg;
    ctx.fillRect(0, 0, displayW, displayH);

    const drawW = displayW - margin.left - margin.right;
    const drawH = displayH - margin.top - margin.bottom;
    const scale = Math.min(drawW / roomWidth, drawH / r.HSP);

    const roomPxW = roomWidth * scale;
    const roomPxH = r.HSP * scale;
    const offsetX = margin.left + (drawW - roomPxW) / 2;
    const offsetY = margin.top + (drawH - roomPxH) / 2;
    const failedConstraintIds = new Set(failedChecks(r));
    const issueLabels = failureLabels(r);

    // Room outline
    ctx.strokeStyle = C.roomStroke;
    ctx.lineWidth = 2;
    ctx.fillStyle = C.roomFill;
    ctx.beginPath();
    ctx.rect(offsetX, offsetY, roomPxW, roomPxH);
    ctx.fill();
    ctx.stroke();

    // Floor
    ctx.fillStyle = C.floor;
    ctx.fillRect(offsetX, offsetY + roomPxH - 4, roomPxW, 4);

    // Ceiling
    ctx.fillStyle = C.floor;
    ctx.fillRect(offsetX, offsetY, roomPxW, 4);

    // ── Fans in section: every fan of the row, dimensions on the first one ──
    const fanXs = Array.from({ length: fansInCut }, (_, i) => offsetX + (i + 0.5) * roomPxW / fansInCut);
    const fanCenterX = fanXs[0];
    const hMontPx = r.hMontage * scale;
    const hPalesPx = r.hPales * scale;
    const fanY = offsetY + hMontPx;
    const fanRadius = (r.D / 2) * scale;
    const mountingColor = failedConstraintIds.has('mounting') ? 'rgba(255, 107, 107, 0.9)' : C.rod;
    const bladeColor = failedConstraintIds.has('blade-height') ? 'rgba(255, 107, 107, 0.85)' : C.bladeOk;
    const diameterColor = failedConstraintIds.has('fcc') ? 'rgba(255, 107, 107, 0.9)' : C.bladeOk;

    for (const x of fanXs) {
        // Mounting rod
        ctx.strokeStyle = mountingColor;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x, offsetY + 4);
        ctx.lineTo(x, fanY);
        ctx.stroke();

        // Fan body
        ctx.fillStyle = C.body;
        ctx.beginPath();
        ctx.arc(x, fanY, Math.min(8, Math.max(4, fanRadius * 0.15)), 0, Math.PI * 2);
        ctx.fill();

        // Blades
        ctx.strokeStyle = bladeColor;
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x - fanRadius, fanY + 2);
        ctx.lineTo(x + fanRadius, fanY + 2);
        ctx.stroke();
        ctx.lineCap = 'butt';

        // Blade tips
        ctx.fillStyle = bladeColor;
        ctx.beginPath();
        ctx.arc(x - fanRadius, fanY + 2, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x + fanRadius, fanY + 2, 3, 0, Math.PI * 2);
        ctx.fill();

        // ── Air flow arrows ──
        ctx.strokeStyle = C.flow;
        ctx.lineWidth = 1;
        const arrowCount = 5;
        for (let i = 0; i < arrowCount; i++) {
            const ratio = (i + 1) / (arrowCount + 1);
            const ax = x - fanRadius + ratio * 2 * fanRadius;
            const ay1 = fanY + 10;
            const ay2 = fanY + 10 + hPalesPx * 0.4;
            drawArrowDown(ctx, ax, ay1, ay2);
        }
    }

    // ── Dimension annotations ──

    // HSP (left side)
    drawDimensionVertical(ctx, offsetX - 25, offsetY, offsetX - 25, offsetY + roomPxH, `${t('canvas_hsp')} ${formatLength(r.HSP)}`, C.dimColor);

    // H_montage (right side, ceiling to fan)
    if (hMontPx > 15) {
        drawDimensionVertical(ctx, offsetX + roomPxW + 22, offsetY, offsetX + roomPxW + 22, fanY, formatHeight(r.hMontage), failedConstraintIds.has('mounting') ? C.red : C.orange);
    }

    // H_pales (right side, fan to floor)
    drawDimensionVertical(ctx, offsetX + roomPxW + 55, fanY, offsetX + roomPxW + 55, offsetY + roomPxH, formatHeight(r.hPales), failedConstraintIds.has('blade-height') ? C.red : C.accent);

    // Diameter (under fan)
    const dLabelY = fanY + 20;
    drawDimension(ctx, fanCenterX - fanRadius, dLabelY, fanCenterX + fanRadius, dLabelY, `D=${chosenDiameterValue(r)} ${diameterUnit()}`, diameterColor);

    // ── Labels ──

    // Security line
    const secY = offsetY + roomPxH - r.securityHeight * scale;
    ctx.strokeStyle = C.secLine;
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(offsetX, secY);
    ctx.lineTo(offsetX + roomPxW, secY);
    ctx.stroke();
    ctx.setLineDash([]);

    if (failedConstraintIds.has('blade-height')) {
        ctx.fillStyle = C.secFill;
        ctx.fillRect(offsetX, secY, roomPxW, offsetY + roomPxH - secY);
    }

    ctx.fillStyle = C.secText;
    ctx.font = '10px Inter, sans-serif';
    const secLabel = `${t('canvas_security')}: ${formatHeight(r.securityHeight)}`;
    const secRight = offsetX + 5 + ctx.measureText(secLabel).width;
    const hitsFan = secRight > fanCenterX - Math.max(fanRadius, 30) - 4 && secY - 14 < dLabelY + 6;
    const hitsBadge = issueLabels.length > 0 && secY - 14 < offsetY + 32;
    if (hitsFan || hitsBadge) {
        // No room beside the first fan: under the floor, after a sample of the line
        const x = offsetX + roomPxW / 2;
        const y = offsetY + roomPxH + 28;
        ctx.textAlign = 'center';
        ctx.fillText(secLabel, x + 12, y);
        const lineEnd = x + 12 - ctx.measureText(secLabel).width / 2 - 5;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(lineEnd - 20, y - 3);
        ctx.lineTo(lineEnd, y - 3);
        ctx.stroke();
        ctx.setLineDash([]);
    } else {
        ctx.textAlign = 'left';
        ctx.fillText(secLabel, offsetX + 5, secY - 4);
    }

    // Floor / Ceiling labels
    ctx.fillStyle = C.labelMuted;
    ctx.font = '10px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${t('canvas_ceiling')} · ${t('canvas_mounting', t(r.mountingType))}`, offsetX + roomPxW / 2, offsetY - 8);
    const floorLabel = fansInCut === r.numFans ? t('canvas_floor') : `${t('canvas_floor')} · ${t('canvas_row', fansInCut, r.numFans)}`;
    ctx.fillText(floorLabel, offsetX + roomPxW / 2, offsetY + roomPxH + 16);

    drawDiagnosticBadges(ctx, issueLabels, offsetX + 8, offsetY + 8);
}

function findClosestFanPair(fanPositions) {
    if (!fanPositions || fanPositions.length < 2) {
        return null;
    }

    let closest = null;
    for (let first = 0; first < fanPositions.length; first++) {
        for (let second = first + 1; second < fanPositions.length; second++) {
            const dx = fanPositions[first].x - fanPositions[second].x;
            const dy = fanPositions[first].y - fanPositions[second].y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            if (!closest || distance < closest.distance) {
                closest = { first, second, distance };
            }
        }
    }

    return closest;
}

function drawDiagnosticBadges(ctx, labels, startX, startY) {
    if (!labels.length) {
        return;
    }

    const C = getCanvasColors();
    ctx.save();
    ctx.font = '10px Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';

    labels.forEach((label, index) => {
        const textWidth = ctx.measureText(label).width;
        const x = startX;
        const y = startY + index * 24;
        const width = textWidth + 20;
        const height = 18;

        ctx.fillStyle = C.diagBg;
        ctx.strokeStyle = C.diagBorder;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(x, y, width, height, 6);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = C.diagText;
        ctx.fillText(label, x + 10, y + 4);
    });

    ctx.restore();
}

function drawArrowDown(ctx, x, y1, y2) {
    ctx.beginPath();
    ctx.moveTo(x, y1);
    ctx.lineTo(x, y2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x, y2);
    ctx.lineTo(x - 3, y2 - 5);
    ctx.moveTo(x, y2);
    ctx.lineTo(x + 3, y2 - 5);
    ctx.stroke();
}
