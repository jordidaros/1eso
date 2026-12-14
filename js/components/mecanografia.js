// Gimnàs interactiu de Mecanografia per a l'atenció a la diversitat
import { state } from '../state.js';
import { MECANOGRAFIA_LESSONS, MECANOGRAFIA_BLOCS } from '../data/mecanografiaData.js';
import { AVATARS, calculateMecaSummary } from '../data/defaultStudents.js';
import { sound } from '../audio.js';

let activeMecaTab = 'entrenament'; // 'entrenament', 'ranquing'
let mecaSortBy = 'nivell'; // 'nivell', 'maxPpm', 'avgPpm', 'precisio'
let mecaClassFilter = null; // S'inicialitza automàticament a la classe de l'alumne o classe activa del docent
let mecaFilterOwnerKey = null;
let lastSyncedMecaClasse = null;

let activeLessonIndex = 0;
let activeStageIndex = 0;
let activeBlocFilter = 1;
let stageMetrics = [];
let targetText = '';
let currentInput = '';
let startTime = null;
let errorCount = 0;
let isFinished = false;
let isCapsLockOn = false;
let isMecaComposing = false;
let mecaErrorFlashTimer = null;
let mecaWrongKeyFlash = false;

function hasOpenModalInApp() {
    const mc = document.getElementById('modal-container');
    return !!(mc && mc.children && mc.children.length > 0);
}

if (typeof window !== 'undefined') {
    window.__isMecaTypingActive = () => (
        state.currentView === 'mecanografia' &&
        activeMecaTab === 'entrenament' &&
        !isFinished &&
        currentInput.length > 0 &&
        startTime !== null
    );
}

function updateCapsLockBanner(capsActive) {
    isCapsLockOn = !!capsActive;
    const banner = document.getElementById('meca-capslock-banner');
    if (banner) {
        if (isCapsLockOn) {
            banner.classList.remove('hidden');
        } else {
            banner.classList.add('hidden');
        }
    }
}

function ensureGlobalMecaKeyboardListener() {
    if (typeof window === 'undefined' || window._mecaGlobalKeydownAttached) return;
    window._mecaGlobalKeydownAttached = true;

    window.addEventListener('keydown', (e) => {
        if (state.currentView !== 'mecanografia' || activeMecaTab !== 'entrenament') return;
        if (isFinished || hasOpenModalInApp()) return;
        const maxUnlocked = state.getMecaMaxUnlockedLevel();
        if (maxUnlocked <= 0 || !targetText) return;

        // No interceptar si l'usuari està escrivint en un altre input/textarea/select visible
        const activeEl = document.activeElement;
        if (activeEl && activeEl.id !== 'hidden-typing-input' && ['INPUT', 'TEXTAREA', 'SELECT'].includes(activeEl.tagName)) {
            return;
        }

        // Detectar Bloq Mayús (Caps Lock) en temps real
        if (typeof e.getModifierState === 'function') {
            updateCapsLockBanner(e.getModifierState('CapsLock'));
        }

        // Ignorar dreceres del navegador (Ctrl+C, Ctrl+R, Alt+Tab, etc.), però permetre AltGr (Ctrl+Alt en Windows) per a @, #, €, etc.
        const isAltGr = (typeof e.getModifierState === 'function' && e.getModifierState('AltGraph')) || (e.ctrlKey && e.altKey);
        if ((e.ctrlKey && !isAltGr) || e.metaKey || (e.altKey && !isAltGr)) return;

        // Si és tecla morta (accents à, è, é, í, ò, ó, ú...) o composició IME (LliureX/IBus), enfocar l'input auxiliar perquè el navegador complete l'accent
        if (e.isComposing || e.key === 'Dead' || e.key === 'Process') {
            const hiddenIn = document.getElementById('hidden-typing-input');
            if (hiddenIn && document.activeElement !== hiddenIn) {
                hiddenIn.focus({ preventScroll: true });
            }
            return;
        }

        // Evitar que la barra espaiadora o tecles de navegació moguen la pàgina mentre escriu
        if (e.key === ' ') {
            e.preventDefault();
            handleTypingChar(' ');
            return;
        }

        if (e.key === 'Backspace' || e.key === 'Tab') {
            e.preventDefault();
            return;
        }

        // Qualsevol caràcter imprimible d'1 sola posició (lletres, majúscules, ñ, ç, signes, números, vocals accentuades ja compostes)
        if (e.key && e.key.length === 1) {
            e.preventDefault();
            handleTypingChar(e.key);
        }
    });

    // Actualitzar avís de Bloq Mayús també en soltar la tecla CapsLock
    window.addEventListener('keyup', (e) => {
        if (state.currentView !== 'mecanografia' || activeMecaTab !== 'entrenament') return;
        if (typeof e.getModifierState === 'function') {
            updateCapsLockBanner(e.getModifierState('CapsLock'));
        }
    });
}

function isLessonCompletedByStudent(student, lessonId) {
    return !!(student && student.mecaStats && student.mecaStats.records && student.mecaStats.records[lessonId] && student.mecaStats.records[lessonId].completions > 0);
}

function getStudentHighestSequentialAllowedIdx(student, maxUnlocked, isDirectTeacherView) {
    if (maxUnlocked <= 0) return -1;
    if (isDirectTeacherView) return Math.min(MECANOGRAFIA_LESSONS.length - 1, maxUnlocked - 1);
    let highest = 0;
    for (let i = 0; i < MECANOGRAFIA_LESSONS.length && i < maxUnlocked; i++) {
        if (i === 0 || isLessonCompletedByStudent(student, MECANOGRAFIA_LESSONS[i - 1].id)) {
            highest = i;
        } else {
            break;
        }
    }
    return highest;
}

function ensureDefaultMecaClassFilter(student) {
    const isDirectTeacher = state.isTeacherMode && !state.previewStudent && !student;
    const ownerKey = (state.previewStudent?.id || student?.id || state.currentTeacher?.id || 'anon') + '_' + (isDirectTeacher ? `T_${state.teacherSessionNonce || 1}` : 'S');
    if (isDirectTeacher) {
        const activeGlobalClasse = state.getActiveTeacherClasseId();
        if (mecaFilterOwnerKey !== ownerKey || !mecaClassFilter || lastSyncedMecaClasse !== activeGlobalClasse) {
            mecaFilterOwnerKey = ownerKey;
            lastSyncedMecaClasse = activeGlobalClasse;
            mecaClassFilter = activeGlobalClasse;
        }
        return;
    }
    if (mecaFilterOwnerKey !== ownerKey || !mecaClassFilter) {
        mecaFilterOwnerKey = ownerKey;
        lastSyncedMecaClasse = null;
        const activeSt = state.previewStudent || student;
        if (activeSt && activeSt.classeId) {
            mecaClassFilter = activeSt.classeId;
        } else {
            mecaClassFilter = 'BCE';
        }
    }
}

function triggerMecaRankingRefresh(force = false) {
    state.refreshStudentsFromCloud(force).then(changed => {
        if (changed && state.currentView === 'mecanografia' && activeMecaTab === 'ranquing') {
            renderMecanografia();
        }
    });
}

export function renderMecanografia() {
    const main = document.getElementById('main-content');
    if (!main) return;

    const student = state.currentStudent;
    ensureDefaultMecaClassFilter(student);

    // Barra de pestanyes superiors dins de mecanografia
    const navTabsHtml = `
        <div class="flex items-center justify-center gap-2 mb-6 border-b border-slate-800 pb-3">
            <button id="tab-btn-entrenament" class="px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold transition-all flex items-center gap-2 ${activeMecaTab === 'entrenament' ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow-lg shadow-amber-500/25 scale-105' : 'bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800'}">
                <span>⌨️</span> Entrenament de Teclat
            </button>
            <button id="tab-btn-ranquing" class="px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold transition-all flex items-center gap-2 ${activeMecaTab === 'ranquing' ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow-lg shadow-amber-500/25 scale-105' : 'bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800'}">
                <span>🏆</span> Classificació de Mecanografia
            </button>
        </div>
    `;

    if (activeMecaTab === 'ranquing') {
        renderMecaRanquingView(main, navTabsHtml, student);
        // Sincronització automàtica en segon pla per a veure els resultats recents dels companys sense recarregar
        triggerMecaRankingRefresh(false);
    } else {
        renderMecaExerciseView(main, navTabsHtml, student);
    }
}

// --------------------------------------------------------------------------
// VISTA 1: ENTRENAMENT DE TECLAT
// --------------------------------------------------------------------------
function renderMecaExerciseView(main, navTabsHtml, student) {
    const maxUnlocked = state.getMecaMaxUnlockedLevel();
    const isGymClosed = maxUnlocked <= 0;
    const isDirectTeacherView = state.isTeacherMode && !state.previewStudent;
    const maxSeqIdx = getStudentHighestSequentialAllowedIdx(student, maxUnlocked, isDirectTeacherView);

    if (!isGymClosed && (activeLessonIndex + 1 > maxUnlocked || (!isDirectTeacherView && activeLessonIndex > maxSeqIdx))) {
        activeLessonIndex = Math.max(0, maxSeqIdx);
        activeStageIndex = 0;
        stageMetrics = [];
        targetText = '';
    }

    const lesson = MECANOGRAFIA_LESSONS[activeLessonIndex] || MECANOGRAFIA_LESSONS[0];
    if (!isGymClosed && (!targetText || isFinished)) {
        if (activeStageIndex >= lesson.textos.length) activeStageIndex = 0;
        targetText = lesson.textos[activeStageIndex] || lesson.textos[0];
        currentInput = '';
        startTime = null;
        errorCount = 0;
        isFinished = false;
    }

    const lessonBloc = lesson.bloc || 1;
    if (activeBlocFilter < 1 || activeBlocFilter > MECANOGRAFIA_BLOCS.length) {
        activeBlocFilter = lessonBloc;
    }

    // Pestanyes dels 5 Blocs del Gimnàs (estil AgileFingers)
    const blocTabsHtml = MECANOGRAFIA_BLOCS.map(bl => {
        const isSel = activeBlocFilter === bl.id;
        const blocLessons = MECANOGRAFIA_LESSONS.filter(l => l.bloc === bl.id);
        const doneInBloc = blocLessons.filter(l => isLessonCompletedByStudent(student, l.id)).length;
        const isBlocOpen = maxUnlocked >= bl.rang[0];
        return `
            <button data-meca-bloc="${bl.id}" class="btn-select-meca-bloc px-3 py-1.5 rounded-xl text-[11px] font-black transition-all flex items-center gap-1.5 cursor-pointer border ${isSel ? 'bg-amber-500/20 text-amber-200 border-amber-400/80 shadow' : (isBlocOpen ? 'bg-slate-900/90 text-slate-300 border-slate-700 hover:border-slate-500' : 'bg-slate-950/70 text-slate-500 border-slate-800 opacity-70')}">
                <span>${isBlocOpen ? bl.icona : '🔒'}</span>
                <span>${bl.nom}</span>
                <span class="text-[10px] px-1.5 py-0.2 rounded-full ${doneInBloc === blocLessons.length ? 'bg-emerald-500/25 text-emerald-300' : 'bg-slate-800 text-slate-400'}">${doneInBloc}/${blocLessons.length}</span>
            </button>
        `;
    }).join('');

    // Llistat de les 5 lliçons del bloc seleccionat respectant el bloqueig docent + ordre seqüencial
    const levelsNavHtml = MECANOGRAFIA_LESSONS.map((l, idx) => ({ l, idx }))
        .filter(({ l }) => l.bloc === activeBlocFilter)
        .map(({ l, idx }) => {
            const isCurrent = !isGymClosed && idx === activeLessonIndex;
            const isOpenByTeacher = (idx + 1) <= maxUnlocked;
            const isSeqAllowed = isDirectTeacherView || idx <= maxSeqIdx;
            const alreadyDone = isLessonCompletedByStudent(student, l.id);

            if (isOpenByTeacher && isSeqAllowed) {
                return `
                    <button data-level-idx="${idx}" class="btn-select-level px-3 py-2 rounded-xl text-xs font-extrabold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${isCurrent ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow-md shadow-amber-500/30 scale-105' : (alreadyDone ? 'bg-emerald-950/60 text-emerald-300 hover:bg-emerald-900/60 border border-emerald-700/60' : 'bg-slate-800/90 text-slate-200 hover:bg-slate-700 hover:text-white border border-slate-700/60')}">
                        <span>${alreadyDone ? '✓' : '⌨️'}</span>
                        <span>Lliçó ${idx + 1}</span>
                        <span class="text-[10px] opacity-80">(+${l.puntsPerSuperacio} XP)</span>
                    </button>
                `;
            } else if (isOpenByTeacher && !isSeqAllowed) {
                return `
                    <button data-seq-locked="${idx + 1}" class="btn-seq-locked-level px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap bg-slate-950/70 border border-amber-900/40 text-slate-400 opacity-75 cursor-not-allowed flex items-center gap-1" title="Supera primer la Lliçó ${idx} per desbloquejar esta!">
                        <span>⏳</span> Lliçó ${idx + 1}
                    </button>
                `;
            } else {
                return `
                    <button data-locked-level="${idx + 1}" class="btn-locked-level px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap bg-slate-950/70 border border-slate-800 text-slate-500 opacity-60 cursor-not-allowed flex items-center gap-1" title="${maxUnlocked === 0 ? 'Gimnàs tancat pel professorat' : `Esta lliçó està bloquejada pel professor (Obertes de l'1 al ${maxUnlocked})`}">
                        <span>🔒</span> Lliçó ${idx + 1}
                    </button>
                `;
            }
        }).join('');

    // Indicador visual de fases de la lliçó actual (Fase 1/3 -> 2/3 -> 3/3)
    const stagesPillsHtml = !isGymClosed ? lesson.textos.map((_, sIdx) => {
        const isDoneStage = sIdx < activeStageIndex;
        const isCurStage = sIdx === activeStageIndex;
        return `
            <span class="px-2.5 py-1 rounded-lg text-[10px] font-black border ${isDoneStage ? 'bg-emerald-950/70 border-emerald-500/50 text-emerald-300' : (isCurStage ? 'bg-amber-500/20 border-amber-400 text-amber-300 animate-pulse' : 'bg-slate-950 border-slate-800 text-slate-500')}">
                ${isDoneStage ? '✓ ' : ''}Fase ${sIdx + 1}/${lesson.textos.length}
            </span>
        `;
    }).join('') : '';

    const totalDoneAll = MECANOGRAFIA_LESSONS.filter(l => isLessonCompletedByStudent(student, l.id)).length;

    // Dibuixar el text amb colors segons s'escriu (només si el gimnàs està obert!)
    const renderedTextHtml = !isGymClosed ? buildRenderedTextHtml(targetText, currentInput) : '';
    const nextChar = !isGymClosed ? (targetText[currentInput.length] || '') : '';
    const keyboardHtml = !isGymClosed ? renderVirtualKeyboard(nextChar) : '';

    const teacherInfoBanner = isDirectTeacherView ? `
        <div class="mb-4 p-3 rounded-2xl bg-purple-950/50 border border-purple-700/50 text-purple-200 text-xs flex flex-wrap items-center justify-between gap-2">
            <span>👨‍🏫 <strong>Mode Professorat:</strong> Pots provar totes les ${MECANOGRAFIA_LESSONS.length} lliçons. Configuració actual per a l'alumnat: ${state.getTeacherClasses().map(c => `<strong>${c.id}</strong>: ${state.getClassMecaMaxLevel(c.id) === 0 ? '🔒 Tancat' : `1–${state.getClassMecaMaxLevel(c.id)}`}`).join(' · ')}</span>
        </div>
    ` : '';

    const reqText = lesson.minPpm > 0
        ? `≥ ${lesson.minPrecisio || 88}% precisió i ≥ ${lesson.minPpm} PPM`
        : `≥ ${lesson.minPrecisio || 88}% precisió`;

    const exerciseBodyHtml = isGymClosed ? `
        <!-- Gimnàs bloquejat (Nivell 0): NO es renderitza cap caixa d'escriptura ni input actiu -->
        <div class="bg-slate-900 border-2 border-amber-600/50 rounded-3xl p-8 sm:p-10 text-center shadow-2xl">
            <div class="w-16 h-16 mx-auto mb-4 rounded-2xl bg-amber-950/70 border border-amber-500/50 flex items-center justify-center text-4xl shadow-lg">
                🔒
            </div>
            <h2 class="text-xl sm:text-2xl font-black text-white mb-2">Gimnàs de Mecanografia Tancat</h2>
            <p class="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto leading-relaxed mb-5">
                Les 25 lliçons del curs de mecanografia estan tancades actualment pel professorat.
                Quan el professor òbriga el primer bloc des del panell de control, podràs entrenar ací quan acabes les tasques de classe!
            </p>
            <button id="btn-closed-back-dashboard" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-extrabold text-xs shadow-lg transition cursor-pointer">
                🗺️ Tornar als Reptes de Classe
            </button>
        </div>
    ` : `
        <!-- Panell d'escriptura -->
        <div class="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 mb-6 shadow-2xl relative">
            <!-- Barra de fases i requisit mínim -->
            <div class="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-800/80">
                <div class="flex items-center gap-1.5 flex-wrap">
                    ${stagesPillsHtml}
                </div>
                <span class="text-[11px] font-extrabold text-cyan-300 bg-cyan-950/50 border border-cyan-700/50 px-2.5 py-1 rounded-lg">
                    🎯 Objectiu d'aprovat: ${reqText}
                </span>
            </div>

            <!-- Estadístiques en temps real -->
            <div class="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-slate-800 text-xs sm:text-sm font-bold">
                <div class="flex items-center gap-2 text-cyan-400">
                    <span>⚡ Velocitat:</span>
                    <span id="stat-ppm" class="text-base sm:text-lg font-black text-white">0 PPM</span>
                </div>
                <div class="flex items-center gap-2 text-emerald-400">
                    <span>🎯 Precisió:</span>
                    <span id="stat-precisio" class="text-base sm:text-lg font-black text-white">100%</span>
                </div>
                <div class="flex items-center gap-2 text-amber-400">
                    <span>⏳ Progrés:</span>
                    <span id="stat-progres" class="text-base sm:text-lg font-black text-white">${currentInput.length} / ${targetText.length}</span>
                </div>
            </div>

            <!-- Alerta de Bloq Mayús (Caps Lock) -->
            <div id="meca-capslock-banner" class="${isCapsLockOn ? '' : 'hidden'} mb-4 px-3.5 py-2.5 rounded-xl bg-rose-950/85 border border-rose-500/80 text-rose-200 text-xs font-extrabold flex items-center justify-between gap-2 animate-pulse shadow-md">
                <span>⚠️ <strong>Tens el «Bloq Mayús» (Caps Lock) activat!</strong> Desactiva'l si el text demana minúscules.</span>
                <span class="px-2 py-0.5 rounded bg-rose-900/90 border border-rose-500/60 text-[10px] font-mono">CAPS ON</span>
            </div>

            <!-- Caixa de visualització de text amb suport complet de salt de línia i sense desbordament -->
            <div id="typing-display" class="font-mono text-base sm:text-lg md:text-xl p-6 rounded-2xl bg-slate-950/90 border-2 border-slate-800/80 leading-relaxed sm:leading-loose tracking-wide min-h-[140px] max-h-[260px] overflow-y-auto whitespace-pre-wrap break-words select-none transition-all duration-150 cursor-text shadow-inner">
                <div class="w-full">${renderedTextHtml}</div>
            </div>

            <!-- Input auxiliar fora de flux per a accents/IME (LliureX/mòbil) sense tapar ni bloquejar l'scroll -->
            <input id="hidden-typing-input" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="Entrada de mecanografia" class="opacity-0 fixed top-0 left-0 w-px h-px pointer-events-none" />

            <!-- Feedback en temps real d'estat i darrera errada -->
            <div class="mt-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 min-h-[24px]">
                <span class="text-xs text-slate-400 flex items-center gap-1.5">
                    <span class="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span>Teclat llest — escriu directament buscant precisió (${lesson.textos.length} fases per lliçó).</span>
                </span>
                <span id="meca-last-error" class="hidden text-xs font-extrabold text-rose-300 bg-rose-950/80 border border-rose-600/60 px-2.5 py-1 rounded-lg"></span>
            </div>
        </div>

        <!-- Teclat Visual -->
        <div class="bg-slate-900/60 border border-slate-800/80 rounded-3xl p-5 shadow-lg">
            <div class="text-center mb-3">
                <span class="text-[11px] font-black uppercase tracking-wider text-slate-400">
                    Guia Visual de Dits (Dits guia: <span class="text-amber-400">${lesson.ditsGuia}</span>)
                </span>
            </div>
            <div id="virtual-keyboard-container">
                ${keyboardHtml}
            </div>
        </div>
    `;

    main.innerHTML = `
        <div class="max-w-4xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
            <!-- Barra superior -->
            <div class="flex items-center justify-between gap-4 mb-4">
                <button id="btn-back-dashboard" class="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700/80 px-3.5 py-2 rounded-xl border border-slate-700 transition">
                    ← Arrere
                </button>
                <div class="flex items-center gap-2 flex-wrap justify-end">
                    ${student ? `
                        <span class="text-xs font-black text-emerald-300 bg-emerald-950/60 border border-emerald-700/50 px-3 py-1.5 rounded-xl">
                            ✓ ${totalDoneAll} / ${MECANOGRAFIA_LESSONS.length} lliçons
                        </span>
                    ` : ''}
                    ${isGymClosed ? `
                        <span class="text-xs font-black text-rose-300 bg-rose-950/60 border border-rose-700/50 px-3 py-1.5 rounded-xl">
                            🔒 Tancat pel professorat
                        </span>
                    ` : `
                        <span class="text-xs font-black text-amber-400 bg-amber-950/60 border border-amber-700/50 px-3 py-1.5 rounded-xl">
                            ⚡ +${lesson.puntsPerSuperacio} XP (1r cop per lliçó)
                        </span>
                    `}
                </div>
            </div>

            ${navTabsHtml}
            ${teacherInfoBanner}

            <!-- Alerta dinàmica de nivell bloquejat -->
            <div id="meca-locked-alert" class="hidden mb-4 p-3.5 rounded-2xl bg-amber-950/80 border border-amber-500/70 text-amber-200 text-xs font-semibold flex items-center gap-2.5 animate-fade-in shadow-lg"></div>

            <!-- Hero Gimnàs -->
            <div class="bg-gradient-to-r from-amber-950/60 via-slate-900 to-slate-900 border border-amber-900/50 rounded-3xl p-6 sm:p-8 mb-6 shadow-xl">
                <div class="flex items-center justify-between flex-wrap gap-2 mb-2">
                    <div class="flex items-center gap-2 text-xs font-black text-amber-400 uppercase tracking-widest">
                        ⌨️ Curs de Mecanografia • 5 Blocs Progressius
                    </div>
                    <span class="text-xs font-bold text-slate-400 bg-slate-800/80 px-2.5 py-1 rounded-full border border-slate-700">
                        ${isGymClosed ? `0 de ${MECANOGRAFIA_LESSONS.length} lliçons obertes` : `Lliçó ${activeLessonIndex + 1} de ${MECANOGRAFIA_LESSONS.length}`}
                    </span>
                </div>
                <h1 class="text-xl sm:text-3xl font-black text-white tracking-tight mb-2">
                    ${isGymClosed ? 'Gimnàs de Mecanografia (Tancat)' : lesson.titol}
                </h1>
                <p class="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                    ${isGymClosed ? 'Quan el professor desbloquege el primer bloc, apareixeran disponibles les lliçons ací baix per entrenar velocitat i precisió.' : lesson.descripcio}
                </p>

                <!-- Barra d'insígnies automàtiques del Gimnàs -->
                <div class="mt-4 flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                    <span class="px-2.5 py-1 rounded-lg border ${totalDoneAll >= 15 ? 'bg-amber-950/70 border-amber-500/60 text-amber-300' : 'bg-slate-950/60 border-slate-800 text-slate-400'}">🥉 Blocs 1–3 (15/25): Mecanògraf Bronze</span>
                    <span class="px-2.5 py-1 rounded-lg border ${totalDoneAll >= 20 ? 'bg-slate-800 border-slate-400/70 text-slate-100' : 'bg-slate-950/60 border-slate-800 text-slate-400'}">🥈 Bloc 4 (20/25): Mecanògraf Plata</span>
                    <span class="px-2.5 py-1 rounded-lg border ${totalDoneAll >= 25 ? 'bg-yellow-950/80 border-yellow-400 text-yellow-300' : 'bg-slate-950/60 border-slate-800 text-slate-400'}">🏆 Bloc 5 (25/25): Mestre del Teclat (+1 🪙)</span>
                    <span class="px-2.5 py-1 rounded-lg border ${(student?.insignies || []).includes('MEC_04') ? 'bg-orange-950/80 border-orange-400 text-orange-200' : 'bg-slate-950/60 border-slate-800 text-slate-400'}" title="En les 3 fases d'una lliçó dels Blocs 4 o 5 (tot el teclat): 0 errades reals i mínim 25 PPM. El 1r de cada classe guanya 1 CiberCoin extra!">🎯 Precisió Quirúrgica (0 errades · ≥25 PPM · Blocs 4–5 · +50 XP · 1r classe +1 🪙)</span>
                    <span class="px-2.5 py-1 rounded-lg border ${(student?.insignies || []).includes('MEC_05') ? 'bg-orange-950/80 border-orange-400 text-orange-200' : 'bg-slate-950/60 border-slate-800 text-slate-400'}" title="En les 3 fases d'una lliçó dels Blocs 4 o 5 (tot el teclat): ≥40 PPM i ≥95% de precisió. El 1r de cada classe guanya 1 CiberCoin extra!">⚡ Dit de Llamp (≥40 PPM · ≥95% · Blocs 4–5 · +50 XP · 1r classe +1 🪙)</span>
                </div>

                <!-- Selectors de bloc i lliçó -->
                <div class="mt-5 pt-4 border-t border-slate-800/80 space-y-3">
                    <div class="flex flex-wrap items-center gap-1.5">
                        ${blocTabsHtml}
                    </div>
                    <div class="flex flex-wrap items-center gap-2">
                        ${levelsNavHtml}
                    </div>
                </div>
            </div>

            ${exerciseBodyHtml}
        </div>
    `;

    // Connectar esdeveniments
    document.getElementById('btn-back-dashboard')?.addEventListener('click', () => {
        sound.playClick();
        state.goBack();
    });

    document.getElementById('btn-closed-back-dashboard')?.addEventListener('click', () => {
        sound.playClick();
        state.setView('dashboard');
    });

    document.getElementById('tab-btn-entrenament')?.addEventListener('click', () => {
        activeMecaTab = 'entrenament';
        sound.playClick();
        renderMecanografia();
    });

    document.getElementById('tab-btn-ranquing')?.addEventListener('click', () => {
        activeMecaTab = 'ranquing';
        sound.playClick();
        renderMecanografia();
        triggerMecaRankingRefresh(true);
    });

    document.querySelectorAll('.btn-select-meca-bloc').forEach(btn => {
        btn.addEventListener('click', () => {
            const bId = parseInt(btn.getAttribute('data-meca-bloc'), 10);
            if (!isNaN(bId)) {
                activeBlocFilter = bId;
                sound.playClick();
                renderMecanografia();
            }
        });
    });

    document.querySelectorAll('.btn-select-level').forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = parseInt(btn.getAttribute('data-level-idx'), 10);
            if (isNaN(idx) || idx + 1 > state.getMecaMaxUnlockedLevel()) return;
            if (!isDirectTeacherView && idx > maxSeqIdx) return;
            activeLessonIndex = idx;
            activeStageIndex = 0;
            stageMetrics = [];
            activeBlocFilter = MECANOGRAFIA_LESSONS[idx].bloc || 1;
            targetText = MECANOGRAFIA_LESSONS[idx].textos[0];
            currentInput = '';
            startTime = null;
            errorCount = 0;
            isFinished = false;
            sound.playClick();
            renderMecanografia();
        });
    });

    document.querySelectorAll('.btn-seq-locked-level').forEach(btn => {
        btn.addEventListener('click', () => {
            sound.playError();
            const seqLvl = parseInt(btn.getAttribute('data-seq-locked'), 10);
            const alertEl = document.getElementById('meca-locked-alert');
            if (alertEl) {
                alertEl.innerHTML = `<span>⏳</span> <span><strong>Ordre progressiu:</strong> Per desbloquejar la Lliçó ${seqLvl}, primer has de superar totes les fases de la <strong>Lliçó ${seqLvl - 1}</strong>!</span>`;
                alertEl.classList.remove('hidden');
                setTimeout(() => alertEl.classList.add('hidden'), 5000);
            }
        });
    });

    document.querySelectorAll('.btn-locked-level').forEach(btn => {
        btn.addEventListener('click', () => {
            sound.playError();
            const lockedLvl = btn.getAttribute('data-locked-level');
            const alertEl = document.getElementById('meca-locked-alert');
            if (alertEl) {
                if (maxUnlocked === 0) {
                    alertEl.innerHTML = `<span>🚧</span> <span><strong>Gimnàs tancat:</strong> Les lliçons s'obriran quan el professor active el primer bloc!</span>`;
                } else {
                    alertEl.innerHTML = `<span>🔒</span> <span><strong>Lliçó ${lockedLvl} bloquejada pel professorat:</strong> Actualment estan obertes de la 1 a la ${maxUnlocked}. Continua entrenant per a quan s'òbriga el següent bloc!</span>`;
                }
                alertEl.classList.remove('hidden');
                setTimeout(() => alertEl.classList.add('hidden'), 5000);
            }
        });
    });

    if (!isGymClosed) {
        ensureGlobalMecaKeyboardListener();
        const inputEl = document.getElementById('hidden-typing-input');
        const displayEl = document.getElementById('typing-display');
        const kbEl = document.getElementById('virtual-keyboard-container');

        if (inputEl) {
            isMecaComposing = false;
            try { inputEl.focus({ preventScroll: true }); } catch (e) { inputEl.focus(); }

            inputEl.addEventListener('compositionstart', () => {
                isMecaComposing = true;
            });

            inputEl.addEventListener('compositionend', (e) => {
                isMecaComposing = false;
                const val = e.target.value || e.data || '';
                e.target.value = '';
                if (val) handleTyping(val);
            });

            inputEl.addEventListener('input', (e) => {
                if (e.isComposing || isMecaComposing) return;
                const val = e.target.value;
                e.target.value = '';
                if (val) handleTyping(val);
            });

            const focusHidden = () => {
                try { inputEl.focus({ preventScroll: true }); } catch (e) { inputEl.focus(); }
            };
            displayEl?.addEventListener('click', focusHidden);
            kbEl?.addEventListener('click', focusHidden);
        }
    }
}

// --------------------------------------------------------------------------
// VISTA 2: CLASSIFICACIÓ / SUBRÀNQUING DE MECANOGRAFIA (REQUISIT 5)
// --------------------------------------------------------------------------
function renderMecaRanquingView(main, navTabsHtml, student) {
    const allStudents = [...state.students];

    // Calcular dades estadístiques per a cadascun
    const studentData = allStudents.map(s => {
        const summary = calculateMecaSummary(s);
        return {
            ...s,
            summary
        };
    });

    // Filtre de classe
    let filteredList = studentData;
    if (mecaClassFilter !== 'global') {
        filteredList = studentData.filter(s => s.classeId === mecaClassFilter);
    }

    // Ordenació segons criteri triat
    filteredList.sort((a, b) => {
        if (mecaSortBy === 'nivell') {
            if (b.summary.maxLevel !== a.summary.maxLevel) {
                return b.summary.maxLevel - a.summary.maxLevel;
            }
            return b.summary.avgPpm - a.summary.avgPpm;
        } else if (mecaSortBy === 'maxPpm') {
            if (b.summary.maxPpm !== a.summary.maxPpm) {
                return b.summary.maxPpm - a.summary.maxPpm;
            }
            return b.summary.avgPpm - a.summary.avgPpm;
        } else if (mecaSortBy === 'avgPpm') {
            if (b.summary.avgPpm !== a.summary.avgPpm) {
                return b.summary.avgPpm - a.summary.avgPpm;
            }
            return b.summary.maxPpm - a.summary.maxPpm;
        } else if (mecaSortBy === 'avgPrecisio' || mecaSortBy === 'precisio') {
            if (b.summary.avgPrecisio !== a.summary.avgPrecisio) {
                return b.summary.avgPrecisio - a.summary.avgPrecisio;
            }
            return b.summary.bestPrecisio - a.summary.bestPrecisio;
        } else if (mecaSortBy === 'bestPrecisio') {
            if (b.summary.bestPrecisio !== a.summary.bestPrecisio) {
                return b.summary.bestPrecisio - a.summary.bestPrecisio;
            }
            return b.summary.avgPrecisio - a.summary.avgPrecisio;
        }
        return (b.punts || 0) - (a.punts || 0);
    });

    // Podi Top 3
    const top1 = filteredList[0] || null;
    const top2 = filteredList[1] || null;
    const top3 = filteredList[2] || null;

    const podiHtml = filteredList.length > 0 ? `
        <div class="grid grid-cols-3 gap-3 max-w-lg mx-auto mb-8 items-end">
            <!-- 2n lloc -->
            ${top2 ? `
                <div class="bg-slate-900/90 border border-slate-700/60 rounded-2xl p-3 sm:p-4 text-center shadow-lg flex flex-col items-center">
                    <span class="text-3xl sm:text-4xl mb-1">🥈</span>
                    <span class="text-xs sm:text-sm font-bold text-white truncate max-w-[90px] sm:max-w-[120px]" title="${state.isTeacherMode ? (top2.nomReal || top2.alies) : (top2.alies || top2.nomReal)}">${state.isTeacherMode ? (top2.nomReal || top2.alies || `Alumne ${top2.nia || ''}`) : (top2.alies || top2.nomReal || `Alumne ${top2.nia || ''}`)}</span>
                    <span class="text-[11px] font-black text-amber-400 mt-1">${top2.summary.maxPpm} PPM</span>
                    <span class="text-[10px] text-emerald-400 font-bold">${top2.summary.avgPrecisio}% prec. mitjana</span>
                    <div class="w-full h-10 bg-slate-800 rounded-t-lg mt-2 flex items-center justify-center font-black text-xs text-slate-400">2n</div>
                </div>
            ` : '<div class="opacity-0"></div>'}

            <!-- 1r lloc -->
            ${top1 ? `
                <div class="bg-gradient-to-b from-amber-950/70 to-slate-900 border-2 border-amber-500/80 rounded-2xl p-4 text-center shadow-2xl flex flex-col items-center scale-105">
                    <span class="text-4xl sm:text-5xl mb-1">🥇</span>
                    <span class="text-xs sm:text-base font-black text-amber-300 truncate max-w-[100px] sm:max-w-[140px]" title="${state.isTeacherMode ? (top1.nomReal || top1.alies) : (top1.alies || top1.nomReal)}">${state.isTeacherMode ? (top1.nomReal || top1.alies || `Alumne ${top1.nia || ''}`) : (top1.alies || top1.nomReal || `Alumne ${top1.nia || ''}`)}</span>
                    <span class="text-xs sm:text-sm font-black text-white mt-1">${top1.summary.maxPpm} PPM</span>
                    <span class="text-[10px] text-emerald-400 font-bold">Mitjana: ${top1.summary.avgPrecisio}% (Màx: ${top1.summary.bestPrecisio}%)</span>
                    <div class="w-full h-16 bg-gradient-to-t from-amber-600 to-amber-500 rounded-t-lg mt-2 flex items-center justify-center font-black text-sm text-slate-950 shadow-md">1r Campió</div>
                </div>
            ` : '<div class="opacity-0"></div>'}

            <!-- 3r lloc -->
            ${top3 ? `
                <div class="bg-slate-900/90 border border-slate-700/60 rounded-2xl p-3 sm:p-4 text-center shadow-lg flex flex-col items-center">
                    <span class="text-3xl sm:text-4xl mb-1">🥉</span>
                    <span class="text-xs sm:text-sm font-bold text-white truncate max-w-[90px] sm:max-w-[120px]" title="${state.isTeacherMode ? (top3.nomReal || top3.alies) : (top3.alies || top3.nomReal)}">${state.isTeacherMode ? (top3.nomReal || top3.alies || `Alumne ${top3.nia || ''}`) : (top3.alies || top3.nomReal || `Alumne ${top3.nia || ''}`)}</span>
                    <span class="text-[11px] font-black text-amber-400 mt-1">${top3.summary.maxPpm} PPM</span>
                    <span class="text-[10px] text-emerald-400 font-bold">${top3.summary.avgPrecisio}% prec. mitjana</span>
                    <div class="w-full h-7 bg-slate-800 rounded-t-lg mt-2 flex items-center justify-center font-black text-xs text-slate-400">3r</div>
                </div>
            ` : '<div class="opacity-0"></div>'}
        </div>
    ` : '';

    // Taula de resultats
    const rowsHtml = filteredList.length === 0 ? `
        <tr>
            <td colspan="8" class="text-center py-12 text-slate-400">
                <div class="text-3xl mb-2">⌨️</div>
                <p class="font-bold text-sm text-slate-300">Encara no hi ha dades registrades per a esta classe al núvol.</p>
                <p class="text-xs text-slate-500 mt-1">A mesura que els alumnes completen exercicis de mecanografia a classe, apareixeran ací ordenats.</p>
            </td>
        </tr>
    ` : filteredList.map((s, idx) => {
        const isCurrent = student && s.id === student.id;
        const avatarObj = AVATARS.find(a => a.id === s.avatar) || AVATARS[0];
        const pos = idx + 1;

        let medal = `#${pos}`;
        if (pos === 1) medal = '🥇';
        else if (pos === 2) medal = '🥈';
        else if (pos === 3) medal = '🥉';

        const displayName = state.isTeacherMode
            ? (s.nomReal || s.alies || `Alumne ${s.nia || ''}`)
            : (s.alies || s.nomReal || `Alumne ${s.nia || ''}`);

        const aliasSubtext = (state.isTeacherMode && s.nomReal && s.alies)
            ? `<span class="text-[10px] text-purple-300 font-semibold block">Àlies: «${s.alies}»</span>`
            : (state.isTeacherMode && !s.alies ? `<span class="text-[10px] text-amber-400/90 italic block">Pendent d'àlies</span>` : '');

        const niaBadge = (state.isTeacherMode && s.nia)
            ? `<span class="text-[9px] font-mono text-cyan-300 bg-cyan-950/70 border border-cyan-800/60 px-1.5 py-0.2 rounded font-bold">NIA: ${s.nia}</span>`
            : '';

        return `
            <tr class="border-b border-slate-800/80 transition-colors ${isCurrent ? 'bg-amber-950/30 text-amber-200 font-bold border-l-4 border-l-amber-500' : 'hover:bg-slate-800/40 text-slate-300'}">
                <td class="px-3 sm:px-4 py-3.5 text-center text-sm font-black whitespace-nowrap">
                    ${medal}
                </td>
                <td class="px-3 sm:px-4 py-3.5 flex items-center gap-2.5">
                    <span class="text-2xl">${avatarObj.icon}</span>
                    <div class="flex flex-col text-left">
                        <span class="text-xs sm:text-sm font-bold text-white flex items-center gap-1.5 flex-wrap">
                            ${displayName}
                            ${isCurrent ? '<span class="text-[10px] bg-amber-500 text-slate-950 font-black px-2 py-0.5 rounded-full">Tu</span>' : ''}
                            ${niaBadge}
                        </span>
                        ${aliasSubtext}
                        <span class="text-[10px] text-slate-400">
                            ${s.grupId ? `1r ${s.grupId.replace('1', '')}` : `Classe ${s.classeId}`}
                        </span>
                    </div>
                </td>
                <td class="px-3 sm:px-4 py-3.5 text-xs text-center font-bold">
                    <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full ${s.summary.maxLevel > 0 ? 'bg-blue-950 text-blue-300 border border-blue-600/40' : 'bg-slate-800 text-slate-400'}">
                        Lliçó ${s.summary.maxLevel || 0} / ${MECANOGRAFIA_LESSONS.length}
                    </span>
                </td>
                <td class="px-3 sm:px-4 py-3.5 text-right font-black text-amber-400 text-xs sm:text-sm">
                    ${s.summary.maxPpm > 0 ? `${s.summary.maxPpm} PPM` : '<span class="text-slate-600">-</span>'}
                </td>
                <td class="px-3 sm:px-4 py-3.5 text-right font-bold text-cyan-300 text-xs sm:text-sm hidden sm:table-cell">
                    ${s.summary.avgPpm > 0 ? `${s.summary.avgPpm} PPM` : '<span class="text-slate-600">-</span>'}
                </td>
                <td class="px-3 sm:px-4 py-3.5 text-right font-black text-emerald-400 text-xs sm:text-sm">
                    ${s.summary.avgPrecisio > 0 ? `${s.summary.avgPrecisio}%` : '<span class="text-slate-600">-</span>'}
                </td>
                <td class="px-3 sm:px-4 py-3.5 text-right font-bold text-teal-300 text-xs sm:text-sm hidden md:table-cell">
                    ${s.summary.bestPrecisio > 0 ? `${s.summary.bestPrecisio}%` : '<span class="text-slate-600">-</span>'}
                </td>
                <td class="px-3 sm:px-4 py-3.5 text-right font-black text-amber-400 text-xs sm:text-sm hidden lg:table-cell">
                    ${s.punts || 0} XP
                </td>
            </tr>
        `;
    }).join('');

    main.innerHTML = `
        <div class="max-w-5xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
                <!-- Barra superior -->
            <div class="flex items-center justify-between gap-4 mb-4">
                <button id="btn-back-dashboard" class="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700/80 px-3.5 py-2 rounded-xl border border-slate-700 transition">
                    ← Arrere
                </button>
                <div class="flex items-center gap-2">
                    <button id="btn-refresh-meca-rank" class="flex items-center gap-1.5 text-xs font-bold text-cyan-300 bg-cyan-950/60 hover:bg-cyan-900/60 px-3 py-2 rounded-xl border border-cyan-700/60 transition cursor-pointer" title="Actualitzar dades dels companys des del servidor">
                        🔄 Actualitzar
                    </button>
                    <button id="btn-back-to-practice" class="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-slate-950 bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 px-4 py-2 rounded-xl shadow-lg transition">
                        ⌨️ Tornar a l'Entrenament
                    </button>
                </div>
            </div>

            ${navTabsHtml}

            <!-- Hero Rànquing Mecanografia -->
            <div class="bg-gradient-to-r from-amber-950/60 via-slate-900 to-orange-950/40 border border-amber-900/50 rounded-3xl p-6 sm:p-8 mb-6 shadow-xl text-center">
                <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-900/50 border border-amber-500/40 text-amber-300 text-xs font-bold mb-2">
                    🏆 Gimnàs de Teclat • Tauler d'Honor
                </div>
                <h1 class="text-2xl sm:text-4xl font-black text-white tracking-tight">
                    Classificació de Mecanografia
                </h1>
                <p class="text-xs sm:text-sm text-slate-300 mt-2 max-w-xl mx-auto">
                    Consulta el rànquing d'agilitat i velocitat. Pots ordenar per nivell superat, per velocitat punta (PPM màxim), per mitjana o per precisió mitjana.
                </p>

                <!-- Selectors de filtre de classe (classes primer, Global al final) -->
                <div class="flex flex-wrap items-center justify-center gap-2 mt-5">
                    <button data-class-filter="BCE" class="btn-class-filter px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${mecaClassFilter === 'BCE' ? 'bg-amber-500 text-slate-950 shadow-md font-black' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                        🏫 Classe BCE (B, C, E)
                    </button>
                    <button data-class-filter="FG" class="btn-class-filter px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${mecaClassFilter === 'FG' ? 'bg-amber-500 text-slate-950 shadow-md font-black' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                        🏫 Classe FG (F, G)
                    </button>
                    <button data-class-filter="AD" class="btn-class-filter px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${mecaClassFilter === 'AD' ? 'bg-amber-500 text-slate-950 shadow-md font-black' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                        🏫 Classe AD (A, D)
                    </button>
                    <button data-class-filter="global" class="btn-class-filter px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${mecaClassFilter === 'global' ? 'bg-amber-500 text-slate-950 shadow-md font-black' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                        🌍 Global 1r ESO
                    </button>
                </div>
            </div>

            ${podiHtml}

            <!-- Selector de criteris d'ordenació (Requisit 5) -->
            <div class="bg-slate-900 border border-slate-800 rounded-2xl p-4 mb-4 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-lg">
                <span class="text-xs font-bold text-slate-400 flex items-center gap-1.5">
                    <span>⚡</span> Ordenar la classificació per:
                </span>
                <div class="flex flex-wrap items-center gap-2">
                    <button data-sort="nivell" class="btn-sort-meca px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${mecaSortBy === 'nivell' ? 'bg-amber-500 text-slate-950 font-black shadow-md' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                        🥇 Nivell Assolit
                    </button>
                    <button data-sort="maxPpm" class="btn-sort-meca px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${mecaSortBy === 'maxPpm' ? 'bg-amber-500 text-slate-950 font-black shadow-md' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                        ⚡ PPM Màxim
                    </button>
                    <button data-sort="avgPpm" class="btn-sort-meca px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${mecaSortBy === 'avgPpm' ? 'bg-amber-500 text-slate-950 font-black shadow-md' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                        📊 PPM Mitjà
                    </button>
                    <button data-sort="avgPrecisio" class="btn-sort-meca px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${(mecaSortBy === 'avgPrecisio' || mecaSortBy === 'precisio') ? 'bg-amber-500 text-slate-950 font-black shadow-md' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                        🎯 Precisió Mitjana
                    </button>
                    <button data-sort="bestPrecisio" class="btn-sort-meca px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${mecaSortBy === 'bestPrecisio' ? 'bg-amber-500 text-slate-950 font-black shadow-md' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                        ⭐ Precisió Màx.
                    </button>
                </div>
            </div>

            <!-- Taula de classificació -->
            <div class="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
                <div class="overflow-x-auto">
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr class="bg-slate-950/80 text-[11px] font-extrabold uppercase tracking-wider text-slate-400 border-b border-slate-800">
                                <th class="px-3 sm:px-4 py-3 text-center w-12">Pos.</th>
                                <th class="px-3 sm:px-4 py-3">Alumne</th>
                                <th class="px-3 sm:px-4 py-3 text-center">Nivell Màx.</th>
                                <th class="px-3 sm:px-4 py-3 text-right">PPM Màxim</th>
                                <th class="px-3 sm:px-4 py-3 text-right hidden sm:table-cell">PPM Mitjà</th>
                                <th class="px-3 sm:px-4 py-3 text-right">Precisió Mitjana</th>
                                <th class="px-3 sm:px-4 py-3 text-right hidden md:table-cell">Precisió Màx.</th>
                                <th class="px-3 sm:px-4 py-3 text-right hidden lg:table-cell">Punts XP</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-800/60">
                            ${rowsHtml}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;

    // Connectar esdeveniments
    document.getElementById('btn-back-dashboard')?.addEventListener('click', () => {
        sound.playClick();
        state.goBack();
    });

    document.getElementById('btn-back-to-practice')?.addEventListener('click', () => {
        activeMecaTab = 'entrenament';
        sound.playClick();
        renderMecanografia();
    });

    document.getElementById('tab-btn-entrenament')?.addEventListener('click', () => {
        activeMecaTab = 'entrenament';
        sound.playClick();
        renderMecanografia();
    });

    document.getElementById('btn-refresh-meca-rank')?.addEventListener('click', () => {
        sound.playClick();
        triggerMecaRankingRefresh(true);
    });

    document.getElementById('tab-btn-ranquing')?.addEventListener('click', () => {
        activeMecaTab = 'ranquing';
        sound.playClick();
        renderMecanografia();
        triggerMecaRankingRefresh(true);
    });

    document.querySelectorAll('.btn-class-filter').forEach(btn => {
        btn.addEventListener('click', () => {
            mecaClassFilter = btn.getAttribute('data-class-filter');
            if (state.isTeacherMode && !state.previewStudent && !state.currentStudent) {
                if (state.setActiveTeacherClasseId(mecaClassFilter)) {
                    lastSyncedMecaClasse = mecaClassFilter;
                }
            }
            sound.playClick();
            renderMecanografia();
        });
    });

    document.querySelectorAll('.btn-sort-meca').forEach(btn => {
        btn.addEventListener('click', () => {
            mecaSortBy = btn.getAttribute('data-sort');
            sound.playClick();
            renderMecanografia();
        });
    });
}

// --------------------------------------------------------------------------
// LÒGICA D'ESCRIPTURA I GESTIÓ DE TEXTOS
// --------------------------------------------------------------------------
function buildRenderedTextHtml(target, input) {
    let html = '';
    for (let i = 0; i < target.length; i++) {
        const char = target[i];
        if (i < input.length) {
            if (input[i] === char) {
                html += `<span class="text-emerald-400 font-bold">${escapeChar(char)}</span>`;
            } else {
                html += `<span class="bg-rose-950/80 text-rose-300 underline font-bold">${escapeChar(char)}</span>`;
            }
        } else if (i === input.length) {
            const cursorColors = mecaWrongKeyFlash
                ? 'bg-rose-500 text-white ring-2 ring-rose-300'
                : 'bg-amber-400 text-slate-950 animate-pulse';
            if (char === ' ') {
                html += `<span class="active-cursor ${cursorColors} font-black px-1 rounded underline select-none">&nbsp;</span>`;
            } else {
                html += `<span class="active-cursor ${cursorColors} font-black px-0.5 rounded">${escapeChar(char)}</span>`;
            }
        } else {
            html += `<span class="text-slate-500">${escapeChar(char)}</span>`;
        }
    }
    return html;
}

function handleTyping(val) {
    if (!val || typeof val !== 'string') return;
    for (const ch of val) {
        if (isFinished) break;
        handleTypingChar(ch);
    }
}

function showMecaErrorFeedback(typedChar, expectedChar) {
    const errEl = document.getElementById('meca-last-error');
    const displayEl = document.getElementById('typing-display');
    const formatVis = (c) => c === ' ' ? 'Espai' : c;
    const isCaseMismatch = typedChar.toLowerCase() === expectedChar.toLowerCase() && typedChar !== expectedChar;

    mecaWrongKeyFlash = true;
    if (displayEl) {
        displayEl.classList.remove('border-slate-800/80');
        displayEl.classList.add('border-rose-500');
    }
    if (errEl) {
        errEl.textContent = isCaseMismatch
            ? `❌ Has polsat «${formatVis(typedChar)}» i toca «${formatVis(expectedChar)}» (Revisa Bloq Mayús / Shift!)`
            : `❌ Has polsat «${formatVis(typedChar)}» però toca «${formatVis(expectedChar)}»`;
        errEl.classList.remove('hidden');
    }
    if (mecaErrorFlashTimer) clearTimeout(mecaErrorFlashTimer);
    mecaErrorFlashTimer = setTimeout(() => {
        mecaWrongKeyFlash = false;
        const dEl = document.getElementById('typing-display');
        if (dEl) {
            dEl.classList.remove('border-rose-500');
            dEl.classList.add('border-slate-800/80');
        }
        updateTypingDisplay();
    }, 320);
}

function handleTypingChar(lastCharTyped) {
    const maxUnlocked = state.getMecaMaxUnlockedLevel();
    if (isFinished || !targetText || maxUnlocked <= 0 || activeLessonIndex + 1 > maxUnlocked) return;
    if (!lastCharTyped) return;

    if (!startTime) {
        startTime = Date.now();
    }

    const expectedChar = targetText[currentInput.length];
    
    if (lastCharTyped === expectedChar) {
        currentInput += lastCharTyped;
        mecaWrongKeyFlash = false;
        const errEl = document.getElementById('meca-last-error');
        if (errEl) errEl.classList.add('hidden');
        const displayEl = document.getElementById('typing-display');
        if (displayEl) {
            displayEl.classList.remove('border-rose-500');
            displayEl.classList.add('border-slate-800/80');
        }
        sound.playKeypress();
    } else {
        errorCount++;
        sound.playError();
        showMecaErrorFeedback(lastCharTyped, expectedChar);
    }

    // Càlcul de mètriques
    const elapsedMinutes = Math.max(0.01, (Date.now() - startTime) / 60000);
    const wordsTyped = currentInput.length / 5;
    const ppm = Math.round(wordsTyped / elapsedMinutes);
    const totalStrokes = currentInput.length + errorCount;
    const precisio = totalStrokes > 0 ? Math.round((currentInput.length / totalStrokes) * 100) : 100;

    // Actualitzar textos d'estadístiques
    const ppmEl = document.getElementById('stat-ppm');
    const precEl = document.getElementById('stat-precisio');
    const progEl = document.getElementById('stat-progres');
    if (ppmEl) ppmEl.textContent = `${ppm} PPM`;
    if (precEl) precEl.textContent = `${precisio}%`;
    if (progEl) progEl.textContent = `${currentInput.length} / ${targetText.length}`;

    // Si ha acabat el text d'esta fase
    if (currentInput.length >= targetText.length) {
        const maxUnlocked = state.getMecaMaxUnlockedLevel();
        if (maxUnlocked <= 0 || activeLessonIndex + 1 > maxUnlocked) return;
        isFinished = true;
        const lesson = MECANOGRAFIA_LESSONS[activeLessonIndex];
        const minPrec = lesson.minPrecisio || 88;
        const minPpm = lesson.minPpm || 0;

        // Comprovar requisits mínims de precisió i PPM per aprovar la fase
        if (precisio < minPrec || ppm < minPpm) {
            sound.playError();
            showMecanografiaRetryModal(lesson, activeStageIndex, ppm, precisio, minPrec, minPpm);
            return;
        }

        // Guardar mètriques d'esta fase superada
        stageMetrics[activeStageIndex] = {
            ppm,
            precisio,
            chars: currentInput.length,
            errors: errorCount
        };

        // Si queden fases dins la mateixa lliçó -> passar a la següent fase
        if (activeStageIndex + 1 < lesson.textos.length) {
            sound.playSuccess();
            showMecanografiaStageModal(lesson, activeStageIndex, ppm, precisio);
            return;
        }

        // Ha completat TOTES les fases de la lliçó! Calcular mitjana global i precisió total real
        const validStages = stageMetrics.filter(Boolean);
        const avgPpm = Math.round(validStages.reduce((acc, m) => acc + m.ppm, 0) / Math.max(1, validStages.length));
        const sumChars = validStages.reduce((acc, m) => acc + m.chars, 0);
        const sumErrors = validStages.reduce((acc, m) => acc + m.errors, 0);
        const lessonPrecisio = (sumChars + sumErrors) > 0 ? Math.round((sumChars / (sumChars + sumErrors)) * 100) : 100;

        const punts = lesson.puntsPerSuperacio;
        state.recordMecanografia(lesson.id, avgPpm, lessonPrecisio, punts, { totalErrors: sumErrors }).then(res => {
            if (res && res.blocked) return;
            // Mostrar celebració completa amb XP reals i noves insígnies automàtiques desbloquejades
            showMecanografiaCompletionModal(
                avgPpm,
                lessonPrecisio,
                res ? res.awardedPoints : punts,
                res ? res.alreadyCompleted : false,
                res ? (res.newBadges || []) : []
            );
        });
        return;
    }

    // Actualitzar el display i el teclat visual en directe
    updateTypingDisplay();
}

function updateTypingDisplay() {
    const display = document.getElementById('typing-display');
    if (!display) return;

    const rendered = buildRenderedTextHtml(targetText, currentInput);
    display.innerHTML = `<div class="w-full">${rendered}</div>`;

    const kbContainer = document.getElementById('virtual-keyboard-container');
    if (kbContainer) {
        const nextChar = targetText[currentInput.length] || '';
        kbContainer.innerHTML = renderVirtualKeyboard(nextChar);
    }

    // Desplaçar el cursor actiu suaument a la vista per a textos llargs
    const cursor = display.querySelector('.active-cursor');
    if (cursor) {
        cursor.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
    }
}

// Teclat visual QWERTY amb fila numèrica i suport d'accents
function renderVirtualKeyboard(activeChar) {
    const row0 = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
    const row1 = ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'];
    const row2 = ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'ñ', 'ç'];
    const row3 = ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '-'];

    const normalizeChar = (c) => (c || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const normActive = normalizeChar(activeChar);

    const renderKey = (k) => {
        const isExactMatch = activeChar.toLowerCase() === k.toLowerCase();
        const isBaseMatch = normActive === k.toLowerCase();
        const isHighlighted = isExactMatch || isBaseMatch;

        return `
            <div class="h-8 sm:h-9 px-2 sm:px-2.5 rounded-lg flex items-center justify-center font-bold text-xs transition-all uppercase ${isHighlighted ? 'bg-amber-400 text-slate-950 ring-4 ring-amber-400/30 scale-110 font-black' : 'bg-slate-800 text-slate-300 border border-slate-700/80'}">
                ${k}
            </div>
        `;
    };

    return `
        <div class="flex flex-col items-center gap-1.5 max-w-2xl mx-auto select-none">
            <div class="flex gap-1">${row0.map(renderKey).join('')}</div>
            <div class="flex gap-1">${row1.map(renderKey).join('')}</div>
            <div class="flex gap-1">${row2.map(renderKey).join('')}</div>
            <div class="flex gap-1">${row3.map(renderKey).join('')}</div>
            <div class="flex gap-1 mt-1">
                <div class="h-8 sm:h-9 w-48 sm:w-64 rounded-lg flex items-center justify-center font-bold text-xs bg-slate-800 text-slate-400 border border-slate-700 ${activeChar === ' ' ? 'bg-amber-400 text-slate-950 ring-4 ring-amber-400/30 font-black' : ''}">
                    Espai
                </div>
            </div>
        </div>
    `;
}

function showMecanografiaRetryModal(lesson, stageIdx, ppm, precisio, minPrec, minPpm) {
    const container = document.getElementById('modal-container');
    if (!container) return;

    const reasons = [];
    if (precisio < minPrec) reasons.push(`Precisió: <strong>${precisio}%</strong> (cal mínim <strong>${minPrec}%</strong>)`);
    if (ppm < minPpm) reasons.push(`Velocitat: <strong>${ppm} PPM</strong> (cal mínim <strong>${minPpm} PPM</strong>)`);

    container.innerHTML = `
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fade-in">
            <div class="bg-slate-900 border border-rose-500/60 rounded-3xl max-w-sm w-full p-6 text-center shadow-2xl relative text-slate-100">
                <div class="w-16 h-16 mx-auto mb-3 bg-rose-950/80 border border-rose-500/50 rounded-2xl flex items-center justify-center text-3xl shadow-lg">
                    🎯
                </div>
                <h3 class="text-xl font-black text-white">Quasi ho tens!</h3>
                <p class="text-xs text-slate-400 mt-1 mb-4">Fase ${stageIdx + 1} de ${lesson.textos.length} — Encara no s'ha arribat a l'objectiu mínim</p>
                <div class="p-3 rounded-2xl bg-rose-950/35 border border-rose-700/40 text-xs text-rose-200 space-y-1 mb-4">
                    ${reasons.map(r => `<p>• ${r}</p>`).join('')}
                </div>
                <p class="text-[11px] text-slate-400 mb-5 leading-relaxed">
                    Consell: baixa un poc el ritme, col·loca els dits a la fila guia i busca escriure sense errades. La velocitat arriba sola!
                </p>
                <button id="modal-retry-stage" class="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs py-3 rounded-xl shadow-lg transition cursor-pointer">
                    🔄 Repetir Fase ${stageIdx + 1}/${lesson.textos.length}
                </button>
            </div>
        </div>
    `;

    document.getElementById('modal-retry-stage')?.addEventListener('click', () => {
        container.innerHTML = '';
        currentInput = '';
        startTime = null;
        errorCount = 0;
        isFinished = false;
        renderMecanografia();
    });
}

function showMecanografiaStageModal(lesson, stageIdx, ppm, precisio) {
    const container = document.getElementById('modal-container');
    if (!container) return;

    container.innerHTML = `
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fade-in">
            <div class="bg-slate-900 border border-emerald-500/60 rounded-3xl max-w-sm w-full p-6 text-center shadow-2xl relative text-slate-100">
                <div class="w-16 h-16 mx-auto mb-3 bg-gradient-to-tr from-emerald-500 to-teal-400 rounded-2xl flex items-center justify-center text-3xl shadow-lg shadow-emerald-500/30">
                    ✓
                </div>
                <h3 class="text-xl font-black text-white">Fase ${stageIdx + 1}/${lesson.textos.length} Superada!</h3>
                <p class="text-xs text-slate-400 mt-1">Continua per completar la lliçó i sumar els +${lesson.puntsPerSuperacio} XP</p>
                <div class="grid grid-cols-2 gap-2 my-4">
                    <div class="p-3 bg-slate-800/80 rounded-xl">
                        <span class="text-lg font-black text-cyan-400">${ppm}</span>
                        <span class="block text-[10px] text-slate-400">PPM</span>
                    </div>
                    <div class="p-3 bg-slate-800/80 rounded-xl">
                        <span class="text-lg font-black text-emerald-400">${precisio}%</span>
                        <span class="block text-[10px] text-slate-400">Precisió</span>
                    </div>
                </div>
                <button id="modal-next-stage" class="w-full bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-black text-xs py-3 rounded-xl shadow-lg transition cursor-pointer">
                    Següent Fase (${stageIdx + 2}/${lesson.textos.length}) ➔
                </button>
            </div>
        </div>
    `;

    document.getElementById('modal-next-stage')?.addEventListener('click', () => {
        container.innerHTML = '';
        activeStageIndex = stageIdx + 1;
        targetText = lesson.textos[activeStageIndex];
        currentInput = '';
        startTime = null;
        errorCount = 0;
        isFinished = false;
        renderMecanografia();
    });
}

function showMecanografiaCompletionModal(ppm, precisio, punts, alreadyCompleted = false, newBadges = []) {
    const container = document.getElementById('modal-container');
    if (!container) return;

    const xpTextHtml = punts > 0
        ? `<p class="text-xs text-amber-300 font-bold mb-3">+${punts} punts XP sumats al teu casiller!</p>`
        : `<p class="text-xs text-cyan-300 font-semibold mb-3">Rècord actualitzat! (Els punts XP d'esta lliçó ja els havies guanyat — segueix entrenant velocitat i precisió!)</p>`;

    const newBadgesHtml = (Array.isArray(newBadges) && newBadges.length > 0) ? `
        <div class="p-3 rounded-2xl bg-amber-950/40 border border-amber-400/60 mb-4 text-left space-y-2">
            <span class="text-[10px] font-black uppercase tracking-wider text-amber-300 block">🏅 Noves Insígnies Desbloquejades!</span>
            ${newBadges.map(b => {
                const coins = typeof b.monedesAtorgades === 'number' ? b.monedesAtorgades : (b.monedes || 0);
                return `
                    <div class="space-y-0.5">
                        <div class="flex items-center justify-between gap-2 text-xs font-extrabold text-white">
                            <span>✨ ${b.nom}</span>
                            <span class="text-amber-300 whitespace-nowrap">${b.punts > 0 ? `+${b.punts} XP` : ''}${coins > 0 ? ` 🪙+${coins}` : ''}</span>
                        </div>
                        ${b.firstInClassCoin ? `
                            <div class="text-[10px] font-black text-yellow-300 bg-yellow-950/70 border border-yellow-500/50 px-2 py-0.5 rounded-lg inline-block">
                                🥇 1r de la teua classe! +1 🪙 CiberCoin extra!
                            </div>
                        ` : ''}
                    </div>
                `;
            }).join('')}
        </div>
    ` : '';

    container.innerHTML = `
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fade-in">
            <div class="bg-slate-900 border border-amber-500/60 rounded-3xl max-w-sm w-full p-6 text-center shadow-2xl relative text-slate-100">
                <div class="w-16 h-16 mx-auto mb-3 bg-gradient-to-tr from-amber-500 to-orange-500 rounded-2xl flex items-center justify-center text-3xl shadow-lg shadow-amber-500/30">
                    🏆
                </div>
                <h3 class="text-xl font-black text-white">Lliçó ${activeLessonIndex + 1} Completada!</h3>
                <p class="text-[11px] text-slate-400 mt-0.5">Totes les fases superades amb èxit</p>
                <div class="grid grid-cols-2 gap-2 my-4">
                    <div class="p-3 bg-slate-800/80 rounded-xl">
                        <span class="text-lg font-black text-cyan-400">${ppm}</span>
                        <span class="block text-[10px] text-slate-400">PPM Mitjans</span>
                    </div>
                    <div class="p-3 bg-slate-800/80 rounded-xl">
                        <span class="text-lg font-black text-emerald-400">${precisio}%</span>
                        <span class="block text-[10px] text-slate-400">Precisió Global</span>
                    </div>
                </div>
                ${xpTextHtml}
                ${newBadgesHtml}
                <div class="flex flex-col gap-2">
                    <button id="modal-next-meca" class="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs py-3 rounded-xl shadow-lg transition cursor-pointer">
                        Següent Lliçó ➔
                    </button>
                    <button id="modal-view-meca-rank" class="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs py-2.5 rounded-xl border border-slate-700 transition cursor-pointer">
                        🏆 Veure Classificació de Mecanografia
                    </button>
                </div>
            </div>
        </div>
    `;

    document.getElementById('modal-next-meca')?.addEventListener('click', async () => {
        // Si la següent lliçó encara figurava tancada en local, comprovar al núvol per si el professor acaba d'obrir-la
        if (activeLessonIndex + 1 >= state.getMecaMaxUnlockedLevel()) {
            await state.refreshLiveStateFromCloud({ force: true, source: 'meca_next' });
        }
        container.innerHTML = '';
        advanceToNextLesson();
        renderMecanografia();
    });

    document.getElementById('modal-view-meca-rank')?.addEventListener('click', () => {
        container.innerHTML = '';
        advanceToNextLesson();
        activeMecaTab = 'ranquing';
        renderMecanografia();
        triggerMecaRankingRefresh(true);
    });
}

function advanceToNextLesson() {
    const maxUnlocked = state.getMecaMaxUnlockedLevel();
    if (activeLessonIndex + 1 < maxUnlocked && activeLessonIndex + 1 < MECANOGRAFIA_LESSONS.length) {
        activeLessonIndex++;
    }
    const nextLesson = MECANOGRAFIA_LESSONS[activeLessonIndex] || MECANOGRAFIA_LESSONS[0];
    activeStageIndex = 0;
    stageMetrics = [];
    activeBlocFilter = nextLesson.bloc || 1;
    targetText = nextLesson.textos[0];
    currentInput = '';
    startTime = null;
    errorCount = 0;
    isFinished = false;
}

// Escapament segur de caràcters mantenint espais normals per a trencar línies
function escapeChar(char) {
    if (char === ' ') return ' ';
    return char.replace(/[&<>"']/g, m => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
    })[m]);
}
