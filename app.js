import { examFacts, instructions, section1, section2, section3, section4, sectionLabels } from './exam-data.js';

const PYODIDE_VERSION = '0.26.2';
const CDN_BASES = [
    `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`,
    `https://unpkg.com/pyodide@${PYODIDE_VERSION}/`,
];

const BOOTSTRAP = String.raw`import sys, io, traceback

# حارس ضد اللوب اللي مالوش نهاية: بيعدّ سطور الكود اللي بتتنفذ ويقف لو زادت عن الحد.
_STEP_LIMIT = 400000
_steps = [0]
_STDIN = []
_TERM_NS = {}


def _guard(frame, event, arg):
    _steps[0] += 1
    if _steps[0] > _STEP_LIMIT:
        raise RuntimeError(
            "الكود لسه شغال. فيه لوب مالوش نهاية؟ محتاج break، أو عداد بيزيد كل لفة."
        )
    return _guard


def _exam_input(prompt=""):
    if prompt:
        print(prompt, end="")
    if _STDIN:
        value = _STDIN.pop(0)
        print(value)
        return value
    raise EOFError(
        "مفيش قيمة مستنية لـ input(). اكتب قيمة في خانة الإدخال بالتيرمينال، سطر لكل نداء."
    )


def _new_namespace():
    return {"__name__": "__main__", "input": _exam_input}


def _run(src, stdin_lines, namespace):
    global _STDIN
    _STDIN = list(stdin_lines)
    _steps[0] = 0
    buf = io.StringIO()
    old_out, old_err = sys.stdout, sys.stderr
    sys.stdout = buf
    sys.stderr = buf
    sys.settrace(_guard)
    try:
        code = compile(src, "<exam>", "exec")
        exec(code, namespace)
    except SystemExit:
        pass
    except BaseException as exc:
        # بنسيب بس سطور الطالب نفسه، عشان الـ traceback يوريه أرقام سطوره
        frames = [frame for frame in traceback.extract_tb(exc.__traceback__) if frame.filename == "<exam>"]
        if frames:
            buf.write("Traceback (most recent call last):\n")
            buf.write("".join(traceback.format_list(frames)))
        buf.write("".join(traceback.format_exception_only(type(exc), exc)))
    finally:
        sys.settrace(None)
        sys.stdout = old_out
        sys.stderr = old_err
    return buf.getvalue()


def _run_fresh(src, stdin_json):
    import json

    return _run(src, json.loads(stdin_json), _new_namespace())


def _run_term(src, stdin_json):
    import json

    return _run(src, json.loads(stdin_json), _TERM_NS)


def _reset_term():
    _TERM_NS.clear()
    _TERM_NS.update(_new_namespace())


_reset_term()
`;

const howTo = [
    'جاوب على الأسئلة في الخانات المخصصة لها.',
    'التيرمينال المنفصل أسفل الامتحان للتجربة الحرة فقط، مش جزء من الأسئلة.',
];

const SECTIONS = [
    { label: sectionLabels[0], mode: 'choice', questions: section1 },
    { label: sectionLabels[1], mode: 'predict', questions: section2 },
    { label: sectionLabels[2], mode: 'fix', questions: section3 },
    { label: sectionLabels[3], mode: 'write', questions: section4 },
];

const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const byId = (id) => document.getElementById(id);

/* ---------- محتوى الصفحة ---------- */

byId('facts').innerHTML = examFacts
    .map((fact) => `<div><dt>${esc(fact.label)}</dt><dd>${esc(fact.value)}</dd></div>`)
    .join('');
byId('instructions').innerHTML = instructions.map((line) => `<li>${esc(line)}</li>`).join('');
byId('howto').innerHTML = howTo.map((line) => `<li>${esc(line)}</li>`).join('');

function questionHTML(question, mode) {
    const choices = mode === 'choice' && question.options
        ? `<div class="choices" role="group" aria-label="اختيارات السؤال ${question.n}">${question.options
            .map((option) => `<button type="button" class="choice" aria-pressed="false" data-choice="${esc(option)}"><span class="choice-dot" aria-hidden="true"></span><span class="choice-text">${esc(option)}</span></button>`)
            .join('')}</div>` : '';
    const snippet = question.code ? `<pre class="snippet" dir="ltr"><code>${esc(question.code.replace(/[\u2066\u2069]/g, ''))}</code></pre>` : '';
    const answer = mode === 'predict'
        ? `<label class="field"><span class="field-label">إجابتك: الناتج اللي متوقعه</span><input class="answer" dir="ltr" autocomplete="off" placeholder="اكتب الناتج هنا" aria-label="إجابة السؤال ${question.n}"></label>`
        : mode === 'fix' || mode === 'write'
            ? `<textarea class="code response" dir="ltr" autocomplete="off" spellcheck="false" rows="3" aria-label="إجابة السؤال ${question.n}" placeholder="${mode === 'fix' ? 'اكتب الكود بعد تصحيحه' : 'اكتب الكود هنا'}"></textarea>` : '';
    return `<article class="q" data-q="${question.n}" data-mode="${mode}">
        <p class="q-meta">${esc(`سؤال ${question.n} · ${question.kind} · درجة واحدة`)}</p>
        <p class="q-prompt">${esc(question.prompt)}</p>${choices}${snippet}${answer}
    </article>`;
}

byId('sections').innerHTML = SECTIONS.map((section) => `<section class="block">
    <h2>${esc(section.label)}</h2>
    ${section.questions.map((question) => questionHTML(question, section.mode)).join('')}
</section>`).join('');

/* ---------- محرك بايثون ---------- */

const diagnostics = [];

function watchDiagnostics() {
    window.addEventListener('error', (event) => diagnostics.push(`error: ${String(event && event.message)}`));
    window.addEventListener('unhandledrejection', (event) => diagnostics.push(`rejection: ${String(event && event.reason && event.reason.message)}`));
}

// Pyodide يقرأ تخزينًا مؤقتًا في الذاكرة فقط. لا نستخدم تخزينًا دائمًا أو كوكيز.
function shimStorage() {
    const store = new Map();
    const memory = {
        getItem: (key) => (store.has(key) ? store.get(key) : null),
        setItem: (key, value) => { store.set(key, String(value)); },
        removeItem: (key) => { store.delete(key); },
        clear: () => store.clear(),
        key: (index) => Array.from(store.keys())[index] || null,
        get length() { return store.size; },
    };
    for (const name of ['sessionStorage', 'localStorage']) {
        Object.defineProperty(window, name, { configurable: true, get: () => memory });
        if (window[name] !== memory) throw new Error('التخزين المؤقت غير متاح بأمان.');
    }
}

function loadScript(src) {
    return new Promise((resolve, reject) => {
        const element = document.createElement('script');
        element.src = src;
        element.async = true;
        element.onload = () => resolve();
        element.onerror = () => reject(new Error(`could not load ${src}`));
        document.head.appendChild(element);
    });
}

function importModule(url) {
    const dynamicImport = new Function('target', 'return import(target)');
    return dynamicImport(url);
}

async function engineFromBase(base, onStage) {
    const notes = [];
    onStage(`بنحمّل محرك بايثون من ${new URL(base).host}`);

    if (typeof window.loadPyodide !== 'function') {
        try {
            await loadScript(`${base}pyodide.js`);
            notes.push(`script:loadPyodide=${typeof window.loadPyodide}`);
        } catch (error) {
            notes.push(`script:${String((error && error.message) || error)}`);
        }
    }

    let loader = window.loadPyodide;
    if (typeof loader !== 'function') {
        const module = await importModule(`${base}pyodide.mjs`);
        loader = module.loadPyodide || (module.default && module.default.loadPyodide);
        notes.push(`esm:loadPyodide=${typeof loader}`);
    }
    if (typeof loader !== 'function') throw new Error(notes.join(' · ') || 'loadPyodide is missing');

    onStage('بننزّل ملفات بايثون، أول مرة بس');
    const engine = await loader({ indexURL: base });
    onStage('بنجهز بيئة التشغيل');
    engine.runPython(BOOTSTRAP);
    return engine;
}

let pyodide = null;
let bootPromise = null;
let bootTimer = null;
let bootStartedAt = 0;

function renderStatus(state) {
    const box = byId('status');
    if (state.status === 'ready') {
        box.className = 'status is-ready';
        box.innerHTML = `<span class="ready-dot" aria-hidden="true"></span>
            <div>
                <p class="status-title">${state.version ? `بايثون ${esc(state.version)} جاهز` : 'بايثون جاهز'}</p>
                <p class="status-note">اضغط شغّل تحت أي سؤال، أو استخدم التيرمينال اللي فوق.</p>
            </div>`;
        return;
    }
    if (state.status === 'error') {
        box.className = 'status is-error';
        box.innerHTML = `<div>
            <p class="status-title">بايثون مقدرش يبدأ في المتصفح ده</p>
            <p class="status-note">غالبًا التنزيل قطع. جرّب تاني، ولو اتكرر بص على النت.</p>
            ${state.error ? `<p class="status-raw">${esc(state.error)}</p>` : ''}
            <div class="actions" style="margin-top:10px"><button type="button" class="btn primary" id="retry">جرّب تاني</button></div>
        </div>`;
        byId('retry').addEventListener('click', startBoot);
        return;
    }
    box.className = 'status';
    box.innerHTML = `<span class="spin" aria-hidden="true"></span>
        <div>
            <p class="status-title">${esc(state.stage)}</p>
            <p class="status-note">${state.seconds} ثانية لحد دلوقتي. التنزيل ده بيحصل مرة واحدة، حوالي 15 ميجا، والمتصفح بيحفظه بعد كده.</p>
            <p class="status-note">التيرمينال المنفصل بيشتغل أول ما يجهز.</p>
        </div>`;
}

function setReadyButtons() {
    byId('term-run').disabled = false;
    byId('term-run').textContent = 'شغّل';
}

function startBoot() {
    if (bootTimer) window.clearInterval(bootTimer);
    bootStartedAt = Date.now();
    renderStatus({ status: 'loading', stage: 'بنبدأ', seconds: 0 });
    bootTimer = window.setInterval(() => {
        if (pyodide) return;
        renderStatus({ status: 'loading', stage: currentStage, seconds: Math.round((Date.now() - bootStartedAt) / 1000) });
    }, 1000);

    if (!bootPromise) {
        bootPromise = (async () => {
            const problems = [];
            for (const base of CDN_BASES) {
                try {
                    return await engineFromBase(base, (stage) => { currentStage = stage; renderStatus({ status: 'loading', stage, seconds: Math.round((Date.now() - bootStartedAt) / 1000) }); });
                } catch (error) {
                    problems.push(`${new URL(base).host}: ${String((error && error.message) || error)}`);
                }
            }
            const extra = diagnostics.length > 0 ? ` · ${diagnostics.slice(-3).join(' · ')}` : '';
            throw new Error(problems.join(' | ') + extra);
        })();
    }

    bootPromise
        .then((engine) => {
            pyodide = engine;
            window.clearInterval(bootTimer);
            let version = '';
            try { version = String(engine.runPython('import sys; sys.version.split()[0]')); } catch (error) { version = ''; }
            renderStatus({ status: 'ready', version });
            setReadyButtons();
        })
        .catch((error) => {
            bootPromise = null;
            window.clearInterval(bootTimer);
            renderStatus({ status: 'error', error: String((error && error.message) || error) });
        });
}

let currentStage = 'بنبدأ';

function execute(code, stdinLines) {
    pyodide.globals.set('_SRC', code);
    pyodide.globals.set('_STDIN_JSON', JSON.stringify(stdinLines));
    const result = pyodide.runPython('_run_term(_SRC, _STDIN_JSON)');
    return typeof result === 'string' ? result : String(result);
}

function stdinLinesOf(raw) {
    const lines = raw.split('\n');
    while (lines.length > 0 && lines[lines.length - 1] === '') lines.pop();
    return lines;
}

/* ---------- اختيار إجابة سؤال الاختيار من متعدد ---------- */

document.addEventListener('click', (event) => {
    const choice = event.target.closest('.choice');
    if (!choice) return;
    const group = choice.closest('.choices');
    for (const button of group.querySelectorAll('.choice')) {
        button.classList.remove('is-chosen');
        button.setAttribute('aria-pressed', 'false');
    }
    choice.classList.add('is-chosen');
    choice.setAttribute('aria-pressed', 'true');
});

function clearStudentEntries() {
    document.querySelectorAll('#sections input.answer, #sections textarea.response, #term-code, #term-stdin').forEach((field) => { field.value = ''; });
    document.querySelectorAll('#sections .choice').forEach((choice) => {
        choice.classList.remove('is-chosen');
        choice.setAttribute('aria-pressed', 'false');
    });
    if (termOut) termOut.replaceChildren();
    try { pyodide?.runPython('_reset_term()'); } catch (_) { /* المحرك قد لا يكون جاهزًا بعد */ }
}
window.addEventListener('pagehide', clearStudentEntries);
window.addEventListener('pageshow', clearStudentEntries);

/* ---------- التيرمينال ---------- */

const termOut = byId('term-out');
const termCode = byId('term-code');
const termStdin = byId('term-stdin');
const termRun = byId('term-run');
let termBusy = false;

function emptyTerminal() {
    termOut.innerHTML = '<div class="out-empty">لسه مفيش حاجة. اكتب أول أمر تحت واضغط شغّل.</div>';
}

function appendEntry(code, output, failed) {
    if (termOut.querySelector('.out-empty')) termOut.innerHTML = '';
    const entry = document.createElement('div');
    entry.className = 'term-entry';
    code.split('\n').forEach((line, index) => {
        const cmd = document.createElement('div');
        cmd.className = 'term-cmd';
        cmd.textContent = `${index === 0 ? '>>>' : '...'} ${line}`;
        entry.appendChild(cmd);
    });
    if (output) {
        const result = document.createElement('div');
        result.className = `term-result${failed ? ' is-error' : ''}`;
        result.textContent = output;
        entry.appendChild(result);
    }
    termOut.appendChild(entry);
    termOut.scrollTop = termOut.scrollHeight;
}


const PYODIDE_VERSION = '0.26.2';
const CDN_BASES = [
    `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`,
    `https://unpkg.com/pyodide@${PYODIDE_VERSION}/`,
];

const BOOTSTRAP = String.raw`import sys, io, traceback

# حارس ضد اللوب اللي مالوش نهاية: بيعدّ سطور الكود اللي بتتنفذ ويقف لو زادت عن الحد.
_STEP_LIMIT = 400000
_steps = [0]
_STDIN = []
_TERM_NS = {}


def _guard(frame, event, arg):
    _steps[0] += 1
    if _steps[0] > _STEP_LIMIT:
        raise RuntimeError(
            "الكود لسه شغال. فيه لوب مالوش نهاية؟ محتاج break، أو عداد بيزيد كل لفة."
        )
    return _guard


def _exam_input(prompt=""):
    if prompt:
        print(prompt, end="")
    if _STDIN:
        value = _STDIN.pop(0)
        print(value)
        return value
    raise EOFError(
        "مفيش قيمة مستنية لـ input(). اكتب قيمة في خانة الإدخال بالتيرمينال، سطر لكل نداء."
    )


def _new_namespace():
    return {"__name__": "__main__", "input": _exam_input}


def _run(src, stdin_lines, namespace):
    global _STDIN
    _STDIN = list(stdin_lines)
    _steps[0] = 0
    buf = io.StringIO()
    old_out, old_err = sys.stdout, sys.stderr
    sys.stdout = buf
    sys.stderr = buf
    sys.settrace(_guard)
    try:
        code = compile(src, "<exam>", "exec")
        exec(code, namespace)
    except SystemExit:
        pass
    except BaseException as exc:
        # بنسيب بس سطور الطالب نفسه، عشان الـ traceback يوريه أرقام سطوره
        frames = [frame for frame in traceback.extract_tb(exc.__traceback__) if frame.filename == "<exam>"]
        if frames:
            buf.write("Traceback (most recent call last):\n")
            buf.write("".join(traceback.format_list(frames)))
        buf.write("".join(traceback.format_exception_only(type(exc), exc)))
    finally:
        sys.settrace(None)
        sys.stdout = old_out
        sys.stderr = old_err
    return buf.getvalue()


def _run_fresh(src, stdin_json):
    import json

    return _run(src, json.loads(stdin_json), _new_namespace())


def _run_term(src, stdin_json):
    import json

    return _run(src, json.loads(stdin_json), _TERM_NS)


def _reset_term():
    _TERM_NS.clear()
    _TERM_NS.update(_new_namespace())


_reset_term()
`;

const howTo = [
    'جاوب على الأسئلة في الخانات المخصصة لها.',
    'التيرمينال المنفصل أسفل الامتحان للتجربة الحرة فقط، مش جزء من الأسئلة.',
];

const SECTIONS = [
    { label: sectionLabels[0], mode: 'choice', questions: section1 },
    { label: sectionLabels[1], mode: 'predict', questions: section2 },
    { label: sectionLabels[2], mode: 'fix', questions: section3 },
    { label: sectionLabels[3], mode: 'write', questions: section4 },
];

const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const byId = (id) => document.getElementById(id);

/* ---------- محتوى الصفحة ---------- */

byId('facts').innerHTML = examFacts
    .map((fact) => `<div><dt>${esc(fact.label)}</dt><dd>${esc(fact.value)}</dd></div>`)
    .join('');
byId('instructions').innerHTML = instructions.map((line) => `<li>${esc(line)}</li>`).join('');
byId('howto').innerHTML = howTo.map((line) => `<li>${esc(line)}</li>`).join('');

function questionHTML(question, mode) {
    const choices = mode === 'choice' && question.options
        ? `<div class="choices" role="group" aria-label="اختيارات السؤال ${question.n}">${question.options
            .map((option) => `<button type="button" class="choice" aria-pressed="false" data-choice="${esc(option)}"><span class="choice-dot" aria-hidden="true"></span><span class="choice-text">${esc(option)}</span></button>`)
            .join('')}</div>` : '';
    const snippet = question.code ? `<pre class="snippet" dir="ltr"><code>${esc(question.code.replace(/[\u2066\u2069]/g, ''))}</code></pre>` : '';
    const answer = mode === 'predict'
        ? `<label class="field"><span class="field-label">إجابتك: الناتج اللي متوقعه</span><input class="answer" dir="ltr" autocomplete="off" placeholder="اكتب الناتج هنا" aria-label="إجابة السؤال ${question.n}"></label>`
        : mode === 'fix' || mode === 'write'
            ? `<textarea class="code response" dir="ltr" autocomplete="off" spellcheck="false" rows="3" aria-label="إجابة السؤال ${question.n}" placeholder="${mode === 'fix' ? 'اكتب الكود بعد تصحيحه' : 'اكتب الكود هنا'}"></textarea>` : '';
    return `<article class="q" data-q="${question.n}" data-mode="${mode}">
        <p class="q-meta">${esc(`سؤال ${question.n} · ${question.kind} · درجة واحدة`)}</p>
        <p class="q-prompt">${esc(question.prompt)}</p>${choices}${snippet}${answer}
    </article>`;
}

byId('sections').innerHTML = SECTIONS.map((section) => `<section class="block">
    <h2>${esc(section.label)}</h2>
    ${section.questions.map((question) => questionHTML(question, section.mode)).join('')}
</section>`).join('');

/* ---------- محرك بايثون ---------- */

const diagnostics = [];

function watchDiagnostics() {
    window.addEventListener('error', (event) => diagnostics.push(`error: ${String(event && event.message)}`));
    window.addEventListener('unhandledrejection', (event) => diagnostics.push(`rejection: ${String(event && event.reason && event.reason.message)}`));
}

// Pyodide يقرأ تخزينًا مؤقتًا في الذاكرة فقط. لا نستخدم تخزينًا دائمًا أو كوكيز.
function shimStorage() {
    const store = new Map();
    const memory = {
        getItem: (key) => (store.has(key) ? store.get(key) : null),
        setItem: (key, value) => { store.set(key, String(value)); },
        removeItem: (key) => { store.delete(key); },
        clear: () => store.clear(),
        key: (index) => Array.from(store.keys())[index] || null,
        get length() { return store.size; },
    };
    for (const name of ['sessionStorage', 'localStorage']) {
        Object.defineProperty(window, name, { configurable: true, get: () => memory });
        if (window[name] !== memory) throw new Error('التخزين المؤقت غير متاح بأمان.');
    }
}

function loadScript(src) {
    return new Promise((resolve, reject) => {
        const element = document.createElement('script');
        element.src = src;
        element.async = true;
        element.onload = () => resolve();
        element.onerror = () => reject(new Error(`could not load ${src}`));
        document.head.appendChild(element);
    });
}

function importModule(url) {
    const dynamicImport = new Function('target', 'return import(target)');
    return dynamicImport(url);
}

async function engineFromBase(base, onStage) {
    const notes = [];
    onStage(`بنحمّل محرك بايثون من ${new URL(base).host}`);

    if (typeof window.loadPyodide !== 'function') {
        try {
            await loadScript(`${base}pyodide.js`);
            notes.push(`script:loadPyodide=${typeof window.loadPyodide}`);
        } catch (error) {
            notes.push(`script:${String((error && error.message) || error)}`);
        }
    }

    let loader = window.loadPyodide;
    if (typeof loader !== 'function') {
        const module = await importModule(`${base}pyodide.mjs`);
        loader = module.loadPyodide || (module.default && module.default.loadPyodide);
        notes.push(`esm:loadPyodide=${typeof loader}`);
    }
    if (typeof loader !== 'function') throw new Error(notes.join(' · ') || 'loadPyodide is missing');

    onStage('بننزّل ملفات بايثون، أول مرة بس');
    const engine = await loader({ indexURL: base });
    onStage('بنجهز بيئة التشغيل');
    engine.runPython(BOOTSTRAP);
    return engine;
}

let pyodide = null;
let bootPromise = null;
let bootTimer = null;
let bootStartedAt = 0;

function renderStatus(state) {
    const box = byId('status');
    if (state.status === 'ready') {
        box.className = 'status is-ready';
        box.innerHTML = `<span class="ready-dot" aria-hidden="true"></span>
            <div>
                <p class="status-title">${state.version ? `بايثون ${esc(state.version)} جاهز` : 'بايثون جاهز'}</p>
                <p class="status-note">اضغط شغّل تحت أي سؤال، أو استخدم التيرمينال اللي فوق.</p>
            </div>`;
        return;
    }
    if (state.status === 'error') {
        box.className = 'status is-error';
        box.innerHTML = `<div>
            <p class="status-title">بايثون مقدرش يبدأ في المتصفح ده</p>
            <p class="status-note">غالبًا التنزيل قطع. جرّب تاني، ولو اتكرر بص على النت.</p>
            ${state.error ? `<p class="status-raw">${esc(state.error)}</p>` : ''}
            <div class="actions" style="margin-top:10px"><button type="button" class="btn primary" id="retry">جرّب تاني</button></div>
        </div>`;
        byId('retry').addEventListener('click', startBoot);
        return;
    }
    box.className = 'status';
    box.innerHTML = `<span class="spin" aria-hidden="true"></span>
        <div>
            <p class="status-title">${esc(state.stage)}</p>
            <p class="status-note">${state.seconds} ثانية لحد دلوقتي. التنزيل ده بيحصل مرة واحدة، حوالي 15 ميجا، والمتصفح بيحفظه بعد كده.</p>
            <p class="status-note">التيرمينال المنفصل بيشتغل أول ما يجهز.</p>
        </div>`;
}

function setReadyButtons() {
    byId('term-run').disabled = false;
    byId('term-run').textContent = 'شغّل';
}

function startBoot() {
    if (bootTimer) window.clearInterval(bootTimer);
    bootStartedAt = Date.now();
    renderStatus({ status: 'loading', stage: 'بنبدأ', seconds: 0 });
    bootTimer = window.setInterval(() => {
        if (pyodide) return;
        renderStatus({ status: 'loading', stage: currentStage, seconds: Math.round((Date.now() - bootStartedAt) / 1000) });
    }, 1000);

    if (!bootPromise) {
        bootPromise = (async () => {
            const problems = [];
            for (const base of CDN_BASES) {
                try {
                    return await engineFromBase(base, (stage) => { currentStage = stage; renderStatus({ status: 'loading', stage, seconds: Math.round((Date.now() - bootStartedAt) / 1000) }); });
                } catch (error) {
                    problems.push(`${new URL(base).host}: ${String((error && error.message) || error)}`);
                }
            }
            const extra = diagnostics.length > 0 ? ` · ${diagnostics.slice(-3).join(' · ')}` : '';
            throw new Error(problems.join(' | ') + extra);
        })();
    }

    bootPromise
        .then((engine) => {
            pyodide = engine;
            window.clearInterval(bootTimer);
            let version = '';
            try { version = String(engine.runPython('import sys; sys.version.split()[0]')); } catch (error) { version = ''; }
            renderStatus({ status: 'ready', version });
            setReadyButtons();
        })
        .catch((error) => {
            bootPromise = null;
            window.clearInterval(bootTimer);
            renderStatus({ status: 'error', error: String((error && error.message) || error) });
        });
}

let currentStage = 'بنبدأ';

function execute(code, stdinLines) {
    pyodide.globals.set('_SRC', code);
    pyodide.globals.set('_STDIN_JSON', JSON.stringify(stdinLines));
    const result = pyodide.runPython('_run_term(_SRC, _STDIN_JSON)');
    return typeof result === 'string' ? result : String(result);
}

function stdinLinesOf(raw) {
    const lines = raw.split('\n');
    while (lines.length > 0 && lines[lines.length - 1] === '') lines.pop();
    return lines;
}

/* ---------- اختيار إجابة سؤال الاختيار من متعدد ---------- */

document.addEventListener('click', (event) => {
    const choice = event.target.closest('.choice');
    if (!choice) return;
    const group = choice.closest('.choices');
    for (const button of group.querySelectorAll('.choice')) {
        button.classList.remove('is-chosen');
        button.setAttribute('aria-pressed', 'false');
    }
    choice.classList.add('is-chosen');
    choice.setAttribute('aria-pressed', 'true');
});

function clearStudentEntries() {
    document.querySelectorAll('#sections input.answer, #sections textarea.response, #term-code, #term-stdin').forEach((field) => { field.value = ''; });
    document.querySelectorAll('#sections .choice').forEach((choice) => {
        choice.classList.remove('is-chosen');
        choice.setAttribute('aria-pressed', 'false');
    });
    if (termOut) termOut.replaceChildren();
    try { pyodide?.runPython('_reset_term()'); } catch (_) { /* المحرك قد لا يكون جاهزًا بعد */ }
}
window.addEventListener('pagehide', clearStudentEntries);
window.addEventListener('pageshow', clearStudentEntries);

/* ---------- التيرمينال ---------- */

const termOut = byId('term-out');
const termCode = byId('term-code');
const termStdin = byId('term-stdin');
const termRun = byId('term-run');
let termBusy = false;

function emptyTerminal() {
    termOut.innerHTML = '<div class="out-empty">لسه مفيش حاجة. اكتب أول أمر تحت واضغط شغّل.</div>';
}

function appendEntry(code, output, failed) {
    if (termOut.querySelector('.out-empty')) termOut.innerHTML = '';
    const entry = document.createElement('div');
    entry.className = 'term-entry';
    code.split('\n').forEach((line, index) => {
        const cmd = document.createElement('div');
        cmd.className = 'term-cmd';
        cmd.textContent = `${index === 0 ? '>>>' : '...'} ${line}`;
        entry.appendChild(cmd);
    });
    if (output) {
        const result = document.createElement('div');
        result.className = `term-result${failed ? ' is-error' : ''}`;
        result.textContent = output;
        entry.appendChild(result);
    }
    termOut.appendChild(entry);
    termOut.scrollTop = termOut.scrollHeight;
}

function runTerminal() {
    if (!pyodide || termBusy) return;
    const source = termCode.value;
    if (!source.trim()) return;
    termBusy = true;
    termRun.disabled = true;
    termRun.textContent = 'بيشتغل…';
    window.setTimeout(() => {
        let text = '';
        let failed = false;
        try {
            text = execute(source, stdinLinesOf(termStdin.value));
        } catch (error) {
            text = String((error && error.message) || error);
            failed = true;
        }
        appendEntry(source, text, failed);
        termBusy = false;
        termRun.disabled = !pyodide;
        termRun.textContent = pyodide ? 'شغّل' : 'بيستنى بايثون…';
    }, 30);
}

termRun.addEventListener('click', runTerminal);
byId('term-clear').addEventListener('click', emptyTerminal);
byId('term-reset').addEventListener('click', () => {
    emptyTerminal();
    termCode.value = '';
    termStdin.value = '';
    if (pyodide) {
        try { pyodide.runPython('_reset_term()'); } catch (error) { /* مفيش حاجة تتصفّر قبل ما المحرك يبقى جاهز */ }
    }
});
termCode.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
        event.preventDefault();
        runTerminal();
    }
});

/* ---------- البداية ---------- */

clearStudentEntries();
emptyTerminal();
watchDiagnostics();
shimStorage();
startBoot();
