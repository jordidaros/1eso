// Gimnàs interactiu de Mecanografia per a l'atenció a la diversitat
import { state } from '../state.js';
import { MECANOGRAFIA_LESSONS } from '../data/mecanografiaData.js';
import { AVATARS, calculateMecaSummary } from '../data/defaultStudents.js';
import { sound } from '../audio.js';

let activeMecaTab = 'entrenament'; // 'entrenament', 'ranquing'
let mecaSortBy = 'nivell'; // 'nivell', 'maxPpm', 'avgPpm', 'precisio'
let mecaClassFilter = 'global'; // 'global', 'BCE', 'FG', 'AD'

let activeLessonIndex = 0;
let targetText = '';
let currentInput = '';
let startTime = null;
let errorCount = 0;
let isFinished = false;

export function renderMecanografia() {
    const main = document.getElementById('main-content');
    if (!main) return;

    const student = state.currentStudent;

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
    } else {
        renderMecaExerciseView(main, navTabsHtml, student);
    }
}

// --------------------------------------------------------------------------
// VISTA 1: ENTRENAMENT DE TECLAT
// --------------------------------------------------------------------------
function renderMecaExerciseView(main, navTabsHtml, student) {
    const maxUnlocked = state.getMecaMaxUnlockedLevel();
    if (activeLessonIndex + 1 > maxUnlocked) {
        activeLessonIndex = 0;
    }

    const lesson = MECANOGRAFIA_LESSONS[activeLessonIndex] || MECANOGRAFIA_LESSONS[0];
    if (!targetText || isFinished) {
        targetText = lesson.textos[0];
        currentInput = '';
        startTime = null;
        errorCount = 0;
        isFinished = false;
    }

    // Llistat de nivells (15 nivells) respectant el bloqueig docent
    const levelsNavHtml = MECANOGRAFIA_LESSONS.map((l, idx) => {
        const isCurrent = idx === activeLessonIndex;
        const isUnlocked = (idx + 1) <= maxUnlocked;

        if (isUnlocked) {
            return `
                <button data-level-idx="${idx}" class="btn-select-level px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all whitespace-nowrap cursor-pointer ${isCurrent ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow-md shadow-amber-500/30 scale-105' : 'bg-slate-800/90 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700/60'}">
                    Nivell ${idx + 1}
                </button>
            `;
        } else {
            return `
                <button data-locked-level="${idx + 1}" class="btn-locked-level px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap bg-slate-950/70 border border-slate-800 text-slate-500 opacity-60 cursor-not-allowed flex items-center gap-1" title="Este nivell està bloquejat pel professor (Disponibles de l'1 al ${maxUnlocked})">
                    <span>🔒</span> Nivell ${idx + 1}
                </button>
            `;
        }
    }).join('');

    // Dibuixar el text amb colors segons s'escriu (Sense forçar &nbsp; per a permetre el salt de línia natural!)
    const renderedTextHtml = buildRenderedTextHtml(targetText, currentInput);

    // Teclat visual QWERTY complet
    const nextChar = targetText[currentInput.length] || '';
    const keyboardHtml = renderVirtualKeyboard(nextChar);

    main.innerHTML = `
        <div class="max-w-4xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
            <!-- Barra superior -->
            <div class="flex items-center justify-between gap-4 mb-4">
                <button id="btn-back-dashboard" class="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700/80 px-3.5 py-2 rounded-xl border border-slate-700 transition">
                    ← Arrere
                </button>
                <div class="flex items-center gap-2">
                    <span class="text-xs font-black text-amber-400 bg-amber-950/60 border border-amber-700/50 px-3 py-1.5 rounded-xl">
                        ⚡ +${lesson.puntsPerSuperacio} XP per exercici
                    </span>
                </div>
            </div>

            ${navTabsHtml}

            <!-- Avís permanent si el gimnàs està tancat -->
            ${maxUnlocked === 0 ? `
                <div class="mb-5 p-4 rounded-2xl bg-amber-950/60 border border-amber-500/70 flex items-start sm:items-center gap-3.5 text-amber-200 shadow-xl">
                    <span class="text-3xl flex-shrink-0">🚧</span>
                    <div class="text-xs sm:text-sm leading-relaxed">
                        <strong class="text-white block sm:inline font-black uppercase tracking-wide">Gimnàs en preparació:</strong>
                        Els nivells de mecanografia estan sent revisats i ampliats pel professor per a fer-los més llargs i complets. Estaran disponibles pròximament per a practicar quan acabes les tasques de classe!
                    </div>
                </div>
            ` : ''}

            <!-- Alerta dinàmica de nivell bloquejat -->
            <div id="meca-locked-alert" class="hidden mb-4 p-3.5 rounded-2xl bg-amber-950/80 border border-amber-500/70 text-amber-200 text-xs font-semibold flex items-center gap-2.5 animate-fade-in shadow-lg"></div>

            <!-- Hero Gimnàs -->
            <div class="bg-gradient-to-r from-amber-950/60 via-slate-900 to-slate-900 border border-amber-900/50 rounded-3xl p-6 sm:p-8 mb-6 shadow-xl">
                <div class="flex items-center justify-between flex-wrap gap-2 mb-2">
                    <div class="flex items-center gap-2 text-xs font-black text-amber-400 uppercase tracking-widest">
                        ⌨️ Gimnàs de Teclat • Atenció al Ritme
                    </div>
                    <span class="text-xs font-bold text-slate-400 bg-slate-800/80 px-2.5 py-1 rounded-full border border-slate-700">
                        Nivell ${activeLessonIndex + 1} de ${MECANOGRAFIA_LESSONS.length}
                    </span>
                </div>
                <h1 class="text-2xl sm:text-3xl font-black text-white tracking-tight mb-2">
                    ${lesson.titol}
                </h1>
                <p class="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                    ${lesson.descripcio}
                </p>

                <!-- Selectors de nivell (Scroll horitzontal amigable) -->
                <div class="mt-5 pt-4 border-t border-slate-800/80">
                    <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                        Selecciona el teu nivell d'entrenament:
                    </div>
                    <div class="flex flex-wrap items-center gap-2">
                        ${levelsNavHtml}
                    </div>
                </div>
            </div>

            <!-- Panell d'escriptura -->
            <div class="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 mb-6 shadow-2xl relative">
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

                <!-- Caixa de visualització de text amb suport complet de salt de línia i sense desbordament -->
                <div id="typing-display" class="font-mono text-base sm:text-lg md:text-xl p-6 rounded-2xl bg-slate-950/90 border border-slate-800/80 leading-relaxed sm:leading-loose tracking-wide min-h-[140px] max-h-[260px] overflow-y-auto whitespace-pre-wrap break-words select-none transition-all cursor-text shadow-inner">
                    <div class="w-full">${renderedTextHtml}</div>
                </div>

                <!-- Input amagat però enfocat per a capturar tecles -->
                <input id="hidden-typing-input" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" class="opacity-0 absolute inset-0 cursor-text h-full w-full" />

                <div class="mt-4 text-center">
                    <span class="text-xs text-slate-400 flex items-center justify-center gap-2">
                        <span>💡</span> Fes clic sobre la caixa de text i comença a escriure. Usa les dos mans a la fila guia!
                    </span>
                </div>
            </div>

            <!-- Teclat Visual -->
            <div class="bg-slate-900/60 border border-slate-800/80 rounded-3xl p-5 shadow-lg">
                <div class="text-center mb-3">
                    <span class="text-[11px] font-black uppercase tracking-wider text-slate-400">
                        Guia Visual de Dits (Dits guia: <span class="text-amber-400">${lesson.ditsGuia}</span>)
                    </span>
                </div>
                ${keyboardHtml}
            </div>
        </div>
    `;

    // Connectar esdeveniments
    document.getElementById('btn-back-dashboard')?.addEventListener('click', () => {
        sound.playClick();
        state.goBack();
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
    });

    document.querySelectorAll('.btn-select-level').forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = parseInt(btn.getAttribute('data-level-idx'), 10);
            activeLessonIndex = idx;
            targetText = MECANOGRAFIA_LESSONS[idx].textos[0];
            currentInput = '';
            startTime = null;
            errorCount = 0;
            isFinished = false;
            sound.playClick();
            renderMecanografia();
        });
    });

    document.querySelectorAll('.btn-locked-level').forEach(btn => {
        btn.addEventListener('click', () => {
            sound.playError();
            const lockedLvl = btn.getAttribute('data-locked-level');
            const alertEl = document.getElementById('meca-locked-alert');
            if (alertEl) {
                if (maxUnlocked === 0) {
                    alertEl.innerHTML = `<span>🚧</span> <span><strong>Gimnàs en preparació:</strong> Els nivells s'obriran pròximament quan el professor acabe d'actualitzar els textos!</span>`;
                } else {
                    alertEl.innerHTML = `<span>🔒</span> <span><strong>Nivell ${lockedLvl} bloquejat pel professorat:</strong> Actualment estan disponibles els nivells de l'1 al ${maxUnlocked}. Continua practicant per a quan s'òbriga el següent bloc!</span>`;
                }
                alertEl.classList.remove('hidden');
                setTimeout(() => alertEl.classList.add('hidden'), 5000);
            }
        });
    });

    const inputEl = document.getElementById('hidden-typing-input');
    const displayEl = document.getElementById('typing-display');

    if (inputEl) {
        inputEl.focus();
        inputEl.addEventListener('input', (e) => {
            handleTyping(e.target.value);
            e.target.value = '';
        });

        displayEl?.addEventListener('click', () => {
            inputEl.focus();
        });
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
                        Nivell ${s.summary.maxLevel || 1} / 15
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
                <button id="btn-back-to-practice" class="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-slate-950 bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 px-4 py-2 rounded-xl shadow-lg transition">
                    ⌨️ Tornar a l'Entrenament
                </button>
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

                <!-- Selectors de filtre de classe -->
                <div class="flex flex-wrap items-center justify-center gap-2 mt-5">
                    <button data-class-filter="global" class="btn-class-filter px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all ${mecaClassFilter === 'global' ? 'bg-amber-500 text-slate-950 shadow-md font-black' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                        🌍 Global 1r ESO
                    </button>
                    <button data-class-filter="BCE" class="btn-class-filter px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all ${mecaClassFilter === 'BCE' ? 'bg-amber-500 text-slate-950 shadow-md font-black' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                        Classe BCE (B, C, E)
                    </button>
                    <button data-class-filter="FG" class="btn-class-filter px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all ${mecaClassFilter === 'FG' ? 'bg-amber-500 text-slate-950 shadow-md font-black' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                        Classe FG (F, G)
                    </button>
                    <button data-class-filter="AD" class="btn-class-filter px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all ${mecaClassFilter === 'AD' ? 'bg-amber-500 text-slate-950 shadow-md font-black' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                        Classe AD (A, D)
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

    document.getElementById('tab-btn-ranquing')?.addEventListener('click', () => {
        activeMecaTab = 'ranquing';
        sound.playClick();
        renderMecanografia();
    });

    document.querySelectorAll('.btn-class-filter').forEach(btn => {
        btn.addEventListener('click', () => {
            mecaClassFilter = btn.getAttribute('data-class-filter');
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
            if (char === ' ') {
                html += `<span class="active-cursor bg-amber-400 text-slate-950 font-black px-1 rounded animate-pulse underline select-none">&nbsp;</span>`;
            } else {
                html += `<span class="active-cursor bg-amber-400 text-slate-950 font-black px-0.5 rounded animate-pulse">${escapeChar(char)}</span>`;
            }
        } else {
            html += `<span class="text-slate-500">${escapeChar(char)}</span>`;
        }
    }
    return html;
}

function handleTyping(val) {
    if (isFinished || !targetText) return;

    if (!startTime) {
        startTime = Date.now();
    }

    const lastCharTyped = val.slice(-1);
    if (!lastCharTyped) return;

    const expectedChar = targetText[currentInput.length];
    
    if (lastCharTyped === expectedChar) {
        currentInput += lastCharTyped;
        sound.playKeypress();
    } else {
        errorCount++;
        sound.playError();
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

    // Si ha acabat el text
    if (currentInput.length >= targetText.length) {
        isFinished = true;
        const lesson = MECANOGRAFIA_LESSONS[activeLessonIndex];
        const punts = lesson.puntsPerSuperacio;
        state.recordMecanografia(lesson.id, ppm, precisio, punts);

        // Mostrar celebració
        showMecanografiaCompletionModal(ppm, precisio, punts);
        return;
    }

    // Actualitzar el display
    updateTypingDisplay();
}

function updateTypingDisplay() {
    const display = document.getElementById('typing-display');
    if (!display) return;

    const rendered = buildRenderedTextHtml(targetText, currentInput);
    display.innerHTML = `<div class="w-full">${rendered}</div>`;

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

function showMecanografiaCompletionModal(ppm, precisio, punts) {
    const container = document.getElementById('modal-container');
    if (!container) return;

    container.innerHTML = `
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fade-in">
            <div class="bg-slate-900 border border-amber-500/60 rounded-3xl max-w-sm w-full p-6 text-center shadow-2xl relative text-slate-100">
                <div class="w-16 h-16 mx-auto mb-3 bg-gradient-to-tr from-amber-500 to-orange-500 rounded-2xl flex items-center justify-center text-3xl shadow-lg shadow-amber-500/30">
                    ⚡
                </div>
                <h3 class="text-xl font-black text-white">Exercici Superat!</h3>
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
                <p class="text-xs text-amber-300 font-bold mb-4">
                    +${punts} punts XP sumats al teu casiller!
                </p>
                <div class="flex flex-col gap-2">
                    <button id="modal-next-meca" class="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs py-3 rounded-xl shadow-lg transition">
                        Següent Exercici ➔
                    </button>
                    <button id="modal-view-meca-rank" class="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs py-2.5 rounded-xl border border-slate-700 transition">
                        🏆 Veure Classificació de Mecanografia
                    </button>
                </div>
            </div>
        </div>
    `;

    document.getElementById('modal-next-meca')?.addEventListener('click', () => {
        container.innerHTML = '';
        advanceToNextTextOrLevel();
        renderMecanografia();
    });

    document.getElementById('modal-view-meca-rank')?.addEventListener('click', () => {
        container.innerHTML = '';
        advanceToNextTextOrLevel();
        activeMecaTab = 'ranquing';
        renderMecanografia();
    });
}

function advanceToNextTextOrLevel() {
    const lesson = MECANOGRAFIA_LESSONS[activeLessonIndex];
    const nextTextIdx = (lesson.textos.indexOf(targetText) + 1);
    if (nextTextIdx < lesson.textos.length) {
        targetText = lesson.textos[nextTextIdx];
    } else {
        if (activeLessonIndex + 1 < MECANOGRAFIA_LESSONS.length) {
            activeLessonIndex++;
            targetText = MECANOGRAFIA_LESSONS[activeLessonIndex].textos[0];
        } else {
            targetText = lesson.textos[0];
        }
    }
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
