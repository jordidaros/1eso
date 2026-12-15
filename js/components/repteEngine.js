// Motor d'execució interactiu dels reptes didàctics
import { state } from '../state.js';
import { BLOCS } from '../data/continguts.js';
import { sound } from '../audio.js';

// Comprova si una activitat d'avaluació (quiz, classificador o emparellar) està completament contestada
function isEvalActivityAnswered(act, savedAnswer) {
    if (!savedAnswer) return false;
    if (act.tipus === 'quiz') {
        return savedAnswer.opcioIdx !== undefined;
    }
    if (act.tipus === 'classificador') {
        const total = (act.elements || []).length;
        return total > 0 && savedAnswer.elements && Object.keys(savedAnswer.elements).length >= total;
    }
    if (act.tipus === 'emparellar') {
        const total = (act.parelles || []).length;
        return total > 0 && savedAnswer.parelles && Object.keys(savedAnswer.parelles).length >= total;
    }
    return true;
}

export function renderRepteEngine() {
    const main = document.getElementById('main-content');
    if (!main) return;

    const repteId = state.activeRepteId;
    if (!repteId) {
        state.setView('dashboard');
        return;
    }

    // Buscar el repte i el seu bloc
    let currentBloc = null;
    let currentRepte = null;
    for (const b of BLOCS) {
        const r = b.reptes.find(item => item.id === repteId);
        if (r) {
            currentBloc = b;
            currentRepte = r;
            break;
        }
    }

    if (!currentRepte) {
        state.setView('dashboard');
        return;
    }

    // Comprovar si el repte està obert per a l'alumne actual (o mode professor)
    if (!state.isRepteUnlocked(repteId)) {
        sound.playError();
        state.setView('dashboard');
        return;
    }

    // Si és el Tour Virtual o l'Escape Room Digital, delegar a motors especialitzats
    if (currentRepte.tipus === 'tour_virtual') {
        renderTourVirtual(main, currentBloc, currentRepte);
        return;
    }

    if (currentRepte.tipus === 'escape_room') {
        renderEscapeRoom(main, currentBloc, currentRepte);
        return;
    }

    const student = state.currentStudent;
    const progress = (student && state.progress[student.id] && state.progress[student.id][repteId]) || null;
    const isCompleted = progress && progress.completat;

    // Càlcul de punts del repte (admet punts === 0 per a tasques exclusivament d'Aules amb guia)
    const repteWebXP = typeof currentRepte.punts === 'number' ? currentRepte.punts : 25;
    const repteAulesXP = typeof currentRepte.aulesPunts === 'number'
        ? currentRepte.aulesPunts
        : (currentRepte.id && currentRepte.id.startsWith('B2_') ? 50 : (currentRepte.id && currentRepte.id.startsWith('B3_') ? 100 : (currentRepte.id === 'B4_P2' ? 300 : (currentRepte.id === 'B4_P1' ? 100 : (currentRepte.id && currentRepte.id.startsWith('B5_') ? 300 : 50)))));
    const repteTotalXP = typeof currentRepte.puntsTotals === 'number' ? currentRepte.puntsTotals : (repteWebXP + repteAulesXP);
    const isAulesOnly = repteWebXP === 0;
    const studentId = (student && student.id) || 'convidat';

    // 1. Escalfament / Activitat Inicial
    let escalfamentHtml = '';
    if (currentRepte.activitatInicial) {
        const ai = currentRepte.activitatInicial;
        const opcionsHtml = ai.opcions.map((opt, oIdx) => `
            <button data-warmup-idx="${oIdx}" data-correcta="${opt.correcta}" data-explicacio="${encodeURIComponent(opt.explicacio || '')}" class="btn-warmup-opt w-full text-left p-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-xs sm:text-sm font-semibold text-slate-200 transition-all flex items-start justify-between gap-3">
                <span class="leading-relaxed">${opt.text}</span>
                <span class="feedback-icon text-base shrink-0"></span>
            </button>
        `).join('');

        escalfamentHtml = `
            <div class="mb-8 rounded-3xl bg-gradient-to-r from-amber-950/40 via-slate-900 to-orange-950/30 border border-amber-500/40 p-5 sm:p-7 shadow-xl shadow-amber-950/20">
                <div class="flex items-center gap-2.5 mb-2">
                    <span class="text-2xl">⚡</span>
                    <h3 class="text-base sm:text-lg font-black text-white">${ai.titol}</h3>
                </div>
                <p class="text-xs text-amber-300 font-medium mb-3">${ai.instruccions || ''}</p>
                <p class="text-xs sm:text-sm text-slate-200 font-bold mb-4 leading-relaxed">${ai.pregunta}</p>
                <div class="space-y-2.5">
                    ${opcionsHtml}
                </div>
                <div id="warmup-feedback" class="hidden mt-3.5 p-3.5 rounded-xl text-xs font-semibold leading-relaxed"></div>
            </div>
        `;
    }

    // 1.5. Explicació Prèvia / Targetes de Coneixement (si la tasca en requereix)
    let explicacioHtml = '';
    if (currentRepte.explicacioPrevia) {
        const exp = currentRepte.explicacioPrevia;
        const colsClass = (exp.targetes && exp.targetes.length === 2)
            ? 'grid-cols-1 md:grid-cols-2'
            : (exp.targetes && exp.targetes.length >= 3 ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1');

        const targetesHtml = (exp.targetes || []).map(t => `
            <div class="p-4 rounded-2xl bg-slate-900/90 border border-indigo-800/50 shadow-inner flex flex-col">
                <div class="flex items-center gap-2 mb-2">
                    <span class="text-lg shrink-0">${t.icon || '📌'}</span>
                    <h4 class="text-xs sm:text-sm font-black text-indigo-200 leading-snug">${t.titol}</h4>
                </div>
                ${t.desc ? `<p class="text-xs text-slate-300 leading-relaxed mb-2">${t.desc}</p>` : ''}
                ${t.punts && t.punts.length > 0 ? `
                    <ul class="space-y-1.5 text-xs text-slate-300 leading-relaxed">
                        ${t.punts.map(pt => `<li class="flex items-start gap-1.5"><span class="text-cyan-400 font-bold shrink-0">•</span><span>${pt}</span></li>`).join('')}
                    </ul>
                ` : ''}
            </div>
        `).join('');

        const enllacosHtml = (exp.enllacos && exp.enllacos.length > 0) ? `
            <div class="mt-4 flex flex-wrap gap-2">
                ${exp.enllacos.map(link => `
                    <a href="${link.url}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600/25 hover:bg-indigo-600/40 border border-indigo-400/50 text-xs font-bold text-indigo-200 transition">
                        <span>🔗</span> ${link.text} ↗
                    </a>
                `).join('')}
            </div>
        ` : '';

        explicacioHtml = `
            <div class="mb-8 rounded-3xl bg-gradient-to-br from-indigo-950/50 via-slate-900 to-cyan-950/30 border border-indigo-500/40 p-5 sm:p-7 shadow-xl shadow-indigo-950/20">
                <div class="flex items-center gap-3 mb-3">
                    <span class="text-2xl sm:text-3xl">${exp.icon || '📖'}</span>
                    <div>
                        <h3 class="text-base sm:text-lg font-black text-white">${exp.titol}</h3>
                        ${exp.subtitol ? `<p class="text-xs text-indigo-300 font-medium">${exp.subtitol}</p>` : ''}
                    </div>
                </div>
                ${exp.intro ? `<p class="text-xs sm:text-sm text-slate-200 leading-relaxed mb-4">${exp.intro}</p>` : ''}
                ${targetesHtml ? `<div class="grid ${colsClass} gap-3">${targetesHtml}</div>` : ''}
                ${enllacosHtml}
                ${exp.alerta ? `
                    <div class="mt-4 p-3.5 rounded-2xl bg-amber-950/40 border border-amber-500/40 text-xs text-amber-200 flex items-start gap-2.5 leading-relaxed">
                        <span class="text-base shrink-0">💡</span>
                        <span>${exp.alerta}</span>
                    </div>
                ` : ''}
            </div>
        `;
    }

    // 2. Guia de Treball amb Caselles de Verificació Integrades a Cada Pas
    let guiaWordHtml = '';
    let totalSteps = 0;
    let completedSteps = 0;
    const stepsStorageKey = `rdr_passos_${studentId}_${currentRepte.id}`;
    let savedPassos = {};
    try {
        savedPassos = JSON.parse(localStorage.getItem(stepsStorageKey) || '{}');
    } catch(e) {}

    if (currentRepte.guiaWord && currentRepte.guiaWord.passos) {
        totalSteps = currentRepte.guiaWord.passos.length;
        completedSteps = isCompleted ? totalSteps : Object.values(savedPassos).filter(Boolean).length;
        const pct = totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0;

        // Generar targetes de conceptes de suport (sempre visibles o revelables en marcar el pas)
        let conceptesHtml = '';
        let conceptesDefsHtml = '';
        if (currentRepte.teoria && currentRepte.teoria.definicions) {
            conceptesDefsHtml = currentRepte.teoria.definicions.map(d => `
                <div class="p-3.5 rounded-xl bg-slate-900/90 border border-blue-900/60 shadow-inner">
                    <span class="text-xs font-black text-blue-400 block mb-1">📌 ${d.terme}</span>
                    <p class="text-xs text-slate-300 leading-relaxed">${d.desc}</p>
                </div>
            `).join('');

            conceptesHtml = `
                <div class="mt-4 p-4 rounded-2xl bg-blue-950/30 border border-blue-500/40">
                    <div class="flex items-center gap-2 mb-2.5 text-xs font-black uppercase tracking-wider text-blue-300">
                        <span>📖</span> Definicions Fonamentals de Suport (Llig-les i redacta-les amb les teues pròpies paraules):
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                        ${conceptesDefsHtml}
                    </div>
                </div>
            `;
        }

        const passosHtml = currentRepte.guiaWord.passos.map((p, pIdx) => {
            const isChecked = isCompleted || !!savedPassos[pIdx];
            const revealOnCheck = p.revelarConceptes === 'al_marcar' && !!conceptesDefsHtml;
            return `
                <div class="p-4 sm:p-5 rounded-2xl bg-slate-900/80 border ${isChecked ? 'border-emerald-500/50 bg-emerald-950/10' : 'border-slate-800'} transition-all">
                    <div class="flex items-start gap-3.5 mb-2.5">
                        <span class="w-7 h-7 rounded-xl ${isChecked ? 'bg-emerald-600/30 border border-emerald-400/50 text-emerald-300' : 'bg-blue-600/30 border border-blue-400/50 text-blue-300'} font-black text-xs flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                            ${p.num || (pIdx + 1)}
                        </span>
                        <div class="flex-1">
                            <strong class="text-white block font-bold text-xs sm:text-sm mb-1">${p.titol}</strong>
                            <p class="text-xs text-slate-300 leading-relaxed">${p.detall}</p>
                            ${p.enllac ? `
                                <div class="mt-2.5">
                                    <a href="${p.enllac.url}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600/25 hover:bg-blue-600/40 border border-blue-400/50 text-xs font-bold text-blue-200 transition">
                                        <span>🔗</span> ${p.enllac.text} ↗
                                    </a>
                                </div>
                            ` : ''}
                            ${p.consell ? `
                                <div class="mt-2.5 flex items-start gap-2 text-xs text-amber-200/95 bg-amber-950/30 border border-amber-800/40 rounded-xl p-2.5">
                                    <span class="text-sm shrink-0">💡</span>
                                    <span class="leading-relaxed">${p.consell}</span>
                                </div>
                            ` : ''}
                            ${p.revelarConceptes === true ? conceptesHtml : ''}
                        </div>
                    </div>

                    <!-- Casella de verificació integrada al peu de cada pas -->
                    <label class="pas-checkbox-label mt-3 flex items-start gap-3 p-3 rounded-xl bg-slate-800/80 ${isCompleted ? 'opacity-80 cursor-default' : 'hover:bg-slate-800 cursor-pointer'} border ${isChecked ? 'border-emerald-500/60 bg-emerald-950/20' : 'border-slate-700/60'} transition select-none">
                        <input type="checkbox" data-pas-idx="${pIdx}" ${isChecked ? 'checked' : ''} ${isCompleted ? 'disabled' : ''} class="mt-0.5 w-4 h-4 rounded text-emerald-500 bg-slate-900 border-slate-700 focus:ring-emerald-500">
                        <span class="text-xs sm:text-sm font-bold ${isChecked ? 'line-through text-slate-400' : 'text-emerald-300'} leading-relaxed flex-1">
                            ${p.casella}
                        </span>
                    </label>

                    ${revealOnCheck ? `
                        <div data-conceptes-pas="${pIdx}" class="${isChecked ? '' : 'hidden'} mt-3.5 p-4 rounded-2xl bg-emerald-950/25 border border-emerald-500/40 animate-fade-in">
                            <div class="flex items-center gap-2 mb-2.5 text-xs font-black uppercase tracking-wider text-emerald-300">
                                <span>✅</span> Targetes de Comprovació (Compara-les amb el que has buscat i escrit amb les teues paraules):
                            </div>
                            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                                ${conceptesDefsHtml}
                            </div>
                        </div>
                    ` : ''}
                </div>
            `;
        }).join('');

        guiaWordHtml = `
            <div class="mb-8 rounded-3xl bg-gradient-to-br from-blue-950/60 via-slate-900 to-indigo-950/50 border border-blue-500/40 p-5 sm:p-7 shadow-xl shadow-blue-950/30">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 border-b border-blue-800/40 pb-4">
                    <div class="flex items-center gap-3">
                        <span class="text-3xl">${currentRepte.guiaWord.icon || '📝'}</span>
                        <div>
                            <h3 class="text-base sm:text-lg font-black text-white">${currentRepte.guiaWord.titol}</h3>
                            <p class="text-xs text-blue-300 font-medium">${currentRepte.guiaWord.subtitol || 'Llig cada pas, fes-lo al teu ordinador i marca la casella en acabar-lo'}</p>
                        </div>
                    </div>
                    ${currentRepte.guiaWord.arxiu ? `
                        <div class="flex items-center gap-2">
                            <span class="px-3.5 py-1.5 rounded-xl bg-blue-600/20 border border-blue-400/50 text-xs font-black text-blue-200 tracking-wide font-mono">
                                📁 ${currentRepte.guiaWord.arxiu}
                            </span>
                        </div>
                    ` : ''}
                </div>

                <!-- Barra de progrés integrada dels passos -->
                <div class="mb-5 bg-slate-900/80 p-3.5 rounded-2xl border border-slate-800">
                    <div class="flex items-center justify-between gap-2 mb-2">
                        <span class="text-xs font-black uppercase tracking-wider text-slate-400">Progrés de la Guia Pràctica:</span>
                        <span id="passos-counter" class="text-xs font-black text-emerald-400 bg-emerald-950/60 border border-emerald-700/60 px-3 py-1 rounded-xl">
                            ${completedSteps} / ${totalSteps} passos completats (${pct}%)
                        </span>
                    </div>
                    <div class="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
                        <div id="passos-progress-bar" class="bg-gradient-to-r from-emerald-500 to-teal-400 h-full transition-all duration-300 rounded-full" style="width: ${pct}%"></div>
                    </div>
                </div>

                <div class="space-y-3.5">
                    ${passosHtml}
                </div>
            </div>
        `;
    }

    // 3. Activitats de Resum i Avaluació Final (amb Bloqueig/Desbloqueig i 1 Sol Intent Estricte)
    const allStepsCompleted = isCompleted || totalSteps === 0 || completedSteps === totalSteps;
    const testStorageKey = `rdr_test_${studentId}_${currentRepte.id}`;
    let savedTest = {};
    try {
        savedTest = JSON.parse(localStorage.getItem(testStorageKey) || '{}');
    } catch(e) {}
    if (progress && progress.respostes && progress.respostes.testRespostes && typeof progress.respostes.testRespostes === 'object') {
        savedTest = { ...savedTest, ...progress.respostes.testRespostes };
    }

    const activitatsLlista = currentRepte.activitatsAvaluacio || currentRepte.activitats || [];
    const totalPreguntes = activitatsLlista.length;
    let encerts = 0;
    let answeredActs = 0;
    activitatsLlista.forEach((act, aIdx) => {
        if (isEvalActivityAnswered(act, savedTest[aIdx])) {
            answeredActs++;
            if (savedTest[aIdx] && savedTest[aIdx].correcta) encerts++;
        }
    });

    const allTestAnswered = totalPreguntes === 0 || answeredActs === totalPreguntes;
    const savedNota = (progress && typeof progress.nota === 'number')
        ? progress.nota.toFixed(1)
        : (progress && progress.respostes && typeof progress.respostes.nota === 'number'
            ? progress.respostes.nota.toFixed(1)
            : (answeredActs > 0 && totalPreguntes > 0 ? ((encerts / totalPreguntes) * 10).toFixed(1) : '--'));
    const savedEncerts = (isCompleted && progress && progress.respostes && typeof progress.respostes.encerts === 'number')
        ? progress.respostes.encerts
        : encerts;
    const notaPreviewNum = (answeredActs > 0 && totalPreguntes > 0)
        ? Number(((encerts / totalPreguntes) * 10).toFixed(1))
        : null;
    const xpPreview = (notaPreviewNum !== null && notaPreviewNum >= 5)
        ? Math.round((notaPreviewNum / 10) * repteWebXP)
        : 0;
    const canSubmit = !isCompleted && allStepsCompleted && (isAulesOnly ? true : allTestAnswered);

    let finalTestHtml = '';

    if (activitatsLlista.length > 0) {
        const notaActual = isCompleted ? savedNota : (answeredActs > 0 ? ((encerts / totalPreguntes) * 10).toFixed(1) : '--');
        const encertsDisplay = isCompleted ? savedEncerts : encerts;

        const activitatsRenders = activitatsLlista.map((act, actIdx) => {
            return renderEvaluationActivity(act, actIdx, savedTest[actIdx], isCompleted);
        }).join('');

        finalTestHtml = `
            <div id="final-test-section" class="mt-8">
                ${allStepsCompleted ? `
                    <div id="final-test-unlocked" class="space-y-6 animate-fade-in">
                        <div class="p-5 sm:p-6 rounded-3xl bg-gradient-to-r ${isCompleted ? 'from-slate-900 via-emerald-950/40 to-slate-900 border-emerald-500/60' : 'from-emerald-950/50 via-slate-900 to-teal-950/40 border-emerald-500/50'} border flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
                            <div class="flex items-center gap-3">
                                <span class="text-3xl">${isCompleted ? '🔒' : '🎯'}</span>
                                <div>
                                    <h3 class="text-base sm:text-lg font-black text-white">Test de Reforç i Avaluació Final</h3>
                                    ${isCompleted ? `
                                        <p class="text-xs text-emerald-300"><strong>Test ja entregat i bloquejat (1 sol intent).</strong> Has obtingut <strong>+${progress.punts || 0} XP Web</strong> (${(progress.punts || 0) > 0 ? 'proporcionals a la teua nota' : 'calia un mínim de 5 per a sumar XP web'}).</p>
                                    ` : `
                                        <p class="text-xs text-emerald-300">Pensa bé abans de prémer: <strong>1 sol intent definitiu</strong>. A partir del <strong>5/10</strong> sumes XP proporcional (fins a +${repteWebXP} XP); per davall del 5 són 0 XP.</p>
                                    `}
                                </div>
                            </div>
                            <div id="test-score-badge" class="px-4 py-2.5 rounded-2xl bg-slate-800 border border-slate-700 text-xs font-black text-amber-400 shrink-0 text-center shadow">
                                Nota del Test: <span class="text-white text-sm">${notaActual}</span> / 10 (${encertsDisplay}/${totalPreguntes} encerts)
                                ${isCompleted
                                    ? `<span class="block text-[11px] ${(progress.punts || 0) > 0 ? 'text-emerald-300' : 'text-rose-300'} mt-0.5">+${progress.punts || 0} XP registrats</span>`
                                    : (answeredActs > 0
                                        ? (notaPreviewNum >= 5
                                            ? `<span class="block text-[11px] text-cyan-300 mt-0.5">Provisió actual: +${xpPreview} / ${repteWebXP} XP</span>`
                                            : `<span class="block text-[11px] text-rose-300 mt-0.5">Sota el 5: 0 XP (cal ≥ 5)</span>`)
                                        : '')
                                }
                            </div>
                        </div>

                        ${activitatsRenders}
                    </div>
                ` : `
                    <div id="final-test-locked" class="rounded-3xl bg-slate-900/60 border border-slate-800 p-8 text-center">
                        <div class="w-14 h-14 mx-auto mb-3 bg-slate-800 rounded-2xl flex items-center justify-center text-2xl border border-slate-700">🔒</div>
                        <h3 class="text-base sm:text-lg font-black text-white">Activitats de Resum i Avaluació Final</h3>
                        <p class="text-xs text-slate-400 mt-1 max-w-md mx-auto">
                            Completa i marca tots els passos de la guia del document Word per a desbloquejar el test final i registrar la teua nota.
                        </p>
                        <div id="test-locked-badge" class="mt-4 inline-block px-3.5 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-xs font-black text-amber-400">
                            Portes ${completedSteps} de ${totalSteps} passos fets
                        </div>
                    </div>
                `}
            </div>
        `;
    }

    main.innerHTML = `
        <div class="max-w-4xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
            <!-- Barra superior de navegació del repte -->
            <div class="flex items-center justify-between gap-4 mb-6">
                <button id="btn-back-dashboard" class="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700/80 px-3.5 py-2 rounded-xl border border-slate-700 transition">
                    ← Arrere
                </button>
                <div class="flex items-center gap-2">
                    <div class="flex items-center gap-1.5">
                        ${isAulesOnly ? `
                            <span class="text-xs font-black text-amber-400 bg-amber-950/60 border border-amber-700/50 px-3 py-1.5 rounded-xl shadow-sm" title="Punts en entregar la tasca a Aules">
                                🏆 ${repteAulesXP} XP (Tasca Aules)
                            </span>
                            <span class="text-[11px] font-bold text-indigo-300 bg-indigo-950/60 border border-indigo-800/50 px-2.5 py-1.5 rounded-xl hidden sm:inline-block">
                                📋 Guia Pràctica
                            </span>
                        ` : `
                            <span class="text-xs font-black text-amber-400 bg-amber-950/60 border border-amber-700/50 px-3 py-1.5 rounded-xl shadow-sm" title="Puntuació Total del Repte">
                                🏆 ${repteTotalXP} XP Totals
                            </span>
                            <span class="text-[11px] font-bold text-blue-300 bg-blue-950/60 border border-blue-800/50 px-2.5 py-1.5 rounded-xl hidden sm:inline-block" title="${repteWebXP} XP del qüestionari web + ${repteAulesXP} XP per l'entrega a Aules">
                                💻 ${repteWebXP} XP Web + 📄 ${repteAulesXP} XP Aules
                            </span>
                        `}
                    </div>
                    ${isCompleted ? `
                        <span class="text-xs font-extrabold text-emerald-300 bg-emerald-950/60 border border-emerald-700/50 px-3 py-1.5 rounded-xl">
                            ✓ Completat
                        </span>
                    ` : ''}
                </div>
            </div>

            <!-- Títol del Repte -->
            <div class="bg-gradient-to-r from-slate-900 to-slate-800/90 border border-slate-700/80 rounded-3xl p-6 sm:p-8 mb-6 shadow-xl">
                <div class="flex items-center gap-2 text-xs font-black text-blue-400 uppercase tracking-widest mb-1.5">
                    ${currentBloc.icon} Bloc ${currentBloc.numero}: ${currentBloc.titol} • ${currentRepte.etiqueta || `Repte ${currentRepte.numero || ''}`}
                </div>
                <h1 class="text-2xl sm:text-3xl font-black text-white tracking-tight mb-2">
                    ${currentRepte.titol}
                </h1>
                <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    ${currentRepte.descripcio}
                </p>
            </div>

            <!-- 1. Escalfament / Activitat Inicial -->
            ${escalfamentHtml}

            <!-- 1.5. Explicació Prèvia / Targetes de Coneixement -->
            ${explicacioHtml}

            <!-- 2. Guia Oficial de Treball amb Caselles Integrades -->
            ${guiaWordHtml}

            <!-- 3. Activitats de Resum i Avaluació Final (Bloquejades fins a acabar la guia) -->
            ${finalTestHtml}

            <!-- Botó per a Finalitzar i Guardar Punts -->
            <div class="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                ${isCompleted ? `
                    <div class="flex items-center gap-3 text-left">
                        <span class="w-10 h-10 rounded-2xl bg-emerald-950/70 border border-emerald-500/50 flex items-center justify-center text-lg shrink-0">🔒</span>
                        <span class="text-xs text-slate-300 leading-relaxed">
                            ${isAulesOnly
                                ? `<strong class="text-emerald-300">Guia ja completada!</strong> Recorda entregar la tasca a Aules per a sumar <strong>+${repteAulesXP} XP</strong>.`
                                : `<strong class="text-emerald-300">Repte ja entregat i bloquejat (1 sol intent).</strong><br/><span class="text-slate-400 text-[11px]">Nota registrada: <strong class="text-white">${savedNota} / 10</strong> • <strong class="text-amber-400">+${progress.punts || 0} XP Web</strong></span>`
                            }
                        </span>
                    </div>
                    <button id="btn-back-dashboard-bottom" class="w-full sm:w-auto px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs sm:text-sm rounded-2xl border border-slate-700 transition">
                        ← Tornar al Tauler
                    </button>
                ` : (isAulesOnly ? `
                    <span class="text-xs text-slate-400 text-center sm:text-left leading-relaxed">
                        Esta activitat es qualifica directament amb l'entrega a Aules (<strong>+${repteAulesXP} XP i insígnia oficial</strong>).<br/>
                        <span class="text-blue-300 text-[11px]">Marca tots els passos de la guia i registra-la com a revisada quan l'hages entregada!</span>
                    </span>
                    <button id="btn-submit-repte" ${canSubmit ? '' : 'disabled'} class="w-full sm:w-auto px-8 py-3.5 ${canSubmit ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white shadow-xl shadow-indigo-950/50 hover:scale-105' : 'bg-slate-800 border border-slate-700 text-slate-500 cursor-not-allowed'} font-extrabold text-sm rounded-2xl transition-all">
                        ${canSubmit ? 'Marcar Guia com a Completada ✓' : `🔒 Completa la guia (${completedSteps}/${totalSteps})`}
                    </button>
                ` : `
                    <span class="text-xs text-slate-400 text-center sm:text-left leading-relaxed">
                        Completa tots els passos i respon totes les preguntes del test per a sumar fins a <strong>+${repteWebXP} XP Web</strong> (proporcional a partir del <strong>5/10</strong>, <strong>1 sol intent</strong>).<br/>
                        <span class="text-blue-300 text-[11px]">Recorda que en entregar la teua tasca a Aules el professor sumarà els <strong>+${repteAulesXP} XP restants</strong> (${repteTotalXP} XP totals).</span>
                    </span>
                    <button id="btn-submit-repte" ${canSubmit ? '' : 'disabled'} class="w-full sm:w-auto px-8 py-3.5 ${canSubmit ? 'bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white shadow-xl shadow-emerald-950/50 hover:scale-105' : 'bg-slate-800 border border-slate-700 text-slate-500 cursor-not-allowed'} font-extrabold text-sm rounded-2xl transition-all">
                        ${canSubmit
                            ? 'Registrar el Repte i Sumar XP 🚀'
                            : (!allStepsCompleted
                                ? `🔒 Completa tots els passos (${completedSteps}/${totalSteps})`
                                : `🔒 Contesta tot el test (${answeredActs}/${totalPreguntes})`)
                        }
                    </button>
                `)}
            </div>
        </div>
    `;

    document.getElementById('btn-back-dashboard')?.addEventListener('click', () => {
        sound.playClick();
        state.goBack();
    });

    document.getElementById('btn-back-dashboard-bottom')?.addEventListener('click', () => {
        sound.playClick();
        state.setView('dashboard');
    });

    document.getElementById('btn-submit-repte')?.addEventListener('click', () => {
        handleSubmitRepte(currentBloc.id, currentRepte.id, repteWebXP, repteAulesXP);
    });

    // Inicialitzar interactius
    setupRepteInteractions(currentRepte, studentId, totalSteps, isCompleted);
}

// Renderització d'una activitat d'avaluació amb suport d'1 sol intent (i bloqueig definitiu si ja entregat)
function renderEvaluationActivity(act, actIdx, savedAnswer, forceLocked = false) {
    const hasAnswer = savedAnswer !== undefined;
    const isLocked = hasAnswer || forceLocked;

    if (act.tipus === 'quiz') {
        const hasQuizAns = hasAnswer && savedAnswer.opcioIdx !== undefined;
        const quizLocked = hasQuizAns || forceLocked;
        const opcionsHtml = act.opcions.map((opt, oIdx) => {
            let extraClass = 'bg-slate-800 hover:bg-slate-700/80 border-slate-700 text-slate-200';
            let icon = '';

            if (hasQuizAns) {
                if (oIdx === savedAnswer.opcioIdx) {
                    if (savedAnswer.correcta) {
                        extraClass = 'bg-emerald-950/60 border-emerald-500 text-emerald-200';
                        icon = '✅';
                    } else {
                        extraClass = 'bg-rose-950/60 border-rose-500 text-rose-200';
                        icon = '❌';
                    }
                } else if (opt.correcta) {
                    extraClass = 'bg-emerald-950/30 border-emerald-700/60 text-emerald-300';
                    icon = '✓';
                } else {
                    extraClass = 'bg-slate-900 border-slate-800 text-slate-500';
                }
            } else if (forceLocked) {
                extraClass = opt.correcta
                    ? 'bg-emerald-950/30 border-emerald-700/60 text-emerald-300'
                    : 'bg-slate-900 border-slate-800 text-slate-500';
                icon = opt.correcta ? '✓' : '';
            }

            return `
                <button data-eval-act="${actIdx}" data-eval-opt="${oIdx}" data-correcta="${opt.correcta}" data-explicacio="${encodeURIComponent(opt.explicacio || '')}" ${quizLocked ? 'disabled' : ''} class="btn-eval-opt w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all flex items-start justify-between gap-3 ${extraClass} ${quizLocked ? 'cursor-default' : ''}">
                    <span class="leading-relaxed">${opt.text}</span>
                    <span class="feedback-icon text-base shrink-0">${icon}</span>
                </button>
            `;
        }).join('');

        let feedbackHtml = '';
        if (hasQuizAns) {
            const exp = savedAnswer.explicacio || '';
            const isCorrect = savedAnswer.correcta;
            feedbackHtml = `
                <div class="mt-3.5 p-3.5 rounded-xl text-xs font-semibold leading-relaxed ${isCorrect ? 'bg-emerald-950/60 border border-emerald-800 text-emerald-200' : 'bg-rose-950/60 border border-rose-800 text-rose-200'}">
                    <strong>${isCorrect ? 'Resposta correcta!' : 'Resposta incorrecta!'}</strong>
                    ${exp ? `<p class="mt-1 text-slate-300 font-normal leading-relaxed">${exp}</p>` : ''}
                </div>
            `;
        } else if (!forceLocked) {
            feedbackHtml = `<div id="eval-feedback-${actIdx}" class="hidden mt-3.5 p-3.5 rounded-xl text-xs font-semibold leading-relaxed"></div>`;
        }

        return `
            <div class="p-5 sm:p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-md">
                <div class="flex items-center justify-between gap-2 mb-1.5">
                    <span class="text-[11px] font-black text-amber-400 uppercase tracking-wider">
                        ${act.titol || `Pregunta ${actIdx + 1}`}
                    </span>
                    ${hasQuizAns ? `
                        <span class="text-[11px] font-black ${savedAnswer.correcta ? 'text-emerald-400' : 'text-rose-400'}">
                            ${savedAnswer.correcta ? 'Encertat (+Punts)' : 'Fallat (0 Punts)'}
                        </span>
                    ` : (forceLocked ? '<span class="text-[11px] font-bold text-slate-500">🔒 Bloquejat</span>' : '<span class="text-[11px] font-bold text-slate-500">1 sol intent</span>')}
                </div>
                <p class="text-sm sm:text-base font-bold text-white mb-4 leading-relaxed">${act.pregunta}</p>
                <div class="space-y-2.5">${opcionsHtml}</div>
                ${feedbackHtml}
            </div>
        `;
    }

    if (act.tipus === 'classificador') {
        const categories = act.categories || ['Digital', 'Analògic'];
        const savedElements = (hasAnswer && savedAnswer.elements) || {};

        const itemsHtml = act.elements.map((el, elIdx) => {
            const elAnswer = savedElements[elIdx];
            const isElLocked = elAnswer !== undefined || forceLocked;

            const catButtons = categories.map(cat => {
                let btnClass = 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700';
                if (elAnswer !== undefined) {
                    if (elAnswer.tria === cat) {
                        btnClass = elAnswer.correcta ? 'bg-emerald-600 text-white border-emerald-500' : 'bg-rose-600 text-white border-rose-500';
                    } else if (cat.toLowerCase() === (el.categoria || el.tipus).toLowerCase()) {
                        btnClass = 'bg-emerald-950/40 text-emerald-300 border-emerald-800';
                    } else {
                        btnClass = 'bg-slate-900 text-slate-600 border-slate-800';
                    }
                } else if (forceLocked) {
                    btnClass = cat.toLowerCase() === (el.categoria || el.tipus).toLowerCase()
                        ? 'bg-emerald-950/40 text-emerald-300 border-emerald-800'
                        : 'bg-slate-900 text-slate-600 border-slate-800';
                }

                return `
                    <button data-eval-classif-act="${actIdx}" data-el-idx="${elIdx}" data-cat="${cat}" data-correct="${el.categoria || el.tipus}" ${isElLocked ? 'disabled' : ''} class="btn-eval-classif px-3 py-1.5 text-xs font-black rounded-xl transition-all border ${btnClass} ${isElLocked ? 'cursor-default' : ''}">
                        ${cat}
                    </button>
                `;
            }).join('');

            return `
                <div class="p-3.5 rounded-2xl bg-slate-800/70 border border-slate-700/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <span class="text-xs sm:text-sm font-bold text-slate-200">${el.nom}</span>
                    <div class="flex items-center gap-1.5 flex-wrap">${catButtons}</div>
                </div>
            `;
        }).join('');

        return `
            <div class="p-5 sm:p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-md">
                <span class="text-[11px] font-black text-emerald-400 uppercase tracking-wider block mb-1">
                    ${act.titol || `Classificador Avaluat`}
                </span>
                <p class="text-xs text-slate-400 mb-4 leading-relaxed">${act.instruccions || 'Selecciona la categoria correcta a la primera:'}</p>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">${itemsHtml}</div>
            </div>
        `;
    }

    if (act.tipus === 'emparellar') {
        const parelles = act.parelles || [];
        const savedParelles = (hasAnswer && savedAnswer.parelles) || {};
        // Opcions ordenades alfabèticament de forma determinista per evitar l'ordre original
        const opcionsOrdenades = [...parelles.map(p => p.definicio)].sort((a, b) => a.localeCompare(b, 'ca'));

        const rowsHtml = parelles.map((par, pIdx) => {
            const ans = savedParelles[pIdx];
            const hasRowAns = ans !== undefined;
            const isRowLocked = hasRowAns || forceLocked;
            const rowBorder = hasRowAns
                ? (ans.correcta ? 'border-emerald-500/60 bg-emerald-950/20' : 'border-rose-500/60 bg-rose-950/20')
                : 'border-slate-700/60 bg-slate-800/70';

            return `
                <div class="p-3.5 rounded-2xl border ${rowBorder} flex flex-col gap-2">
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                        <span class="text-xs sm:text-sm font-black text-indigo-200 flex items-center gap-1.5">
                            <span>${hasRowAns ? (ans.correcta ? '✅' : '❌') : (forceLocked ? '🔒' : '🔗')}</span>
                            <span>${par.concepte}</span>
                        </span>
                        <select data-eval-match-act="${actIdx}" data-pair-idx="${pIdx}" data-correct-def="${encodeURIComponent(par.definicio)}" ${isRowLocked ? 'disabled' : ''} class="sel-eval-match w-full sm:w-auto sm:max-w-sm px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-slate-200 focus:outline-none focus:border-indigo-500 ${isRowLocked ? 'opacity-90 cursor-default' : 'cursor-pointer'}">
                            <option value="">-- Tria la definició o funció --</option>
                            ${opcionsOrdenades.map(def => `
                                <option value="${encodeURIComponent(def)}" ${hasRowAns && ans.tria === def ? 'selected' : ''}>${def}</option>
                            `).join('')}
                        </select>
                    </div>
                    ${(hasRowAns && !ans.correcta) || (forceLocked && !hasRowAns) ? `
                        <p class="text-[11px] text-emerald-300 font-semibold pl-5">✓ Correcta: ${par.definicio}</p>
                    ` : ''}
                </div>
            `;
        }).join('');

        return `
            <div class="p-5 sm:p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-md">
                <span class="text-[11px] font-black text-indigo-400 uppercase tracking-wider block mb-1">
                    ${act.titol || 'Activitat d\'Emparellar Conceptes'}
                </span>
                <p class="text-xs text-slate-400 mb-4 leading-relaxed">${act.instruccions || 'Relaciona cada concepte amb la seua definició o funció (1 sol intent per fila):'}</p>
                <div class="space-y-2.5">${rowsHtml}</div>
            </div>
        `;
    }

    return '';
}

function setupRepteInteractions(currentRepte, studentId, totalSteps, isCompleted = false) {
    // 1. Escalfament interactiu
    document.querySelectorAll('.btn-warmup-opt').forEach(btn => {
        btn.addEventListener('click', () => {
            const isCorrect = btn.getAttribute('data-correcta') === 'true';
            const rawExp = btn.getAttribute('data-explicacio') || '';
            const explicacio = decodeURIComponent(rawExp);
            const feedbackBox = document.getElementById('warmup-feedback');

            const siblings = btn.parentElement.querySelectorAll('.btn-warmup-opt');
            siblings.forEach(s => {
                s.classList.remove('border-emerald-500', 'bg-emerald-950/40', 'border-rose-500', 'bg-rose-950/40');
                s.querySelector('.feedback-icon').textContent = '';
            });

            if (isCorrect) {
                sound.playSuccess();
                btn.classList.add('border-emerald-500', 'bg-emerald-950/40');
                btn.querySelector('.feedback-icon').textContent = '✅';
                if (feedbackBox) {
                    feedbackBox.className = 'mt-3.5 p-3.5 rounded-xl text-xs font-semibold bg-emerald-950/60 border border-emerald-800 text-emerald-200 animate-fade-in';
                    feedbackBox.innerHTML = `<strong>Molt bé! Resposta correcta.</strong> ${explicacio ? `<p class="mt-1 text-slate-300 font-normal leading-relaxed">${explicacio}</p>` : ''}`;
                    feedbackBox.classList.remove('hidden');
                }
            } else {
                sound.playError();
                btn.classList.add('border-rose-500', 'bg-rose-950/40');
                btn.querySelector('.feedback-icon').textContent = '❌';
                if (feedbackBox) {
                    feedbackBox.className = 'mt-3.5 p-3.5 rounded-xl text-xs font-semibold bg-rose-950/60 border border-rose-800 text-rose-200 animate-fade-in';
                    feedbackBox.innerHTML = `<strong>Torna-ho a provar!</strong> ${explicacio ? `<p class="mt-1 text-slate-300 font-normal leading-relaxed">${explicacio}</p>` : ''}`;
                    feedbackBox.classList.remove('hidden');
                }
            }
        });
    });

    // 2. Caselles de verificació integrades a cada pas de la guia
    const stepsStorageKey = `rdr_passos_${studentId}_${currentRepte.id}`;
    document.querySelectorAll('input[data-pas-idx]').forEach(chk => {
        chk.addEventListener('change', () => {
            let savedPassos = {};
            try { savedPassos = JSON.parse(localStorage.getItem(stepsStorageKey) || '{}'); } catch(e) {}
            const idx = chk.getAttribute('data-pas-idx');
            savedPassos[idx] = chk.checked;
            localStorage.setItem(stepsStorageKey, JSON.stringify(savedPassos));

            const label = chk.closest('.pas-checkbox-label');
            const textSpan = label.querySelector('span');
            const stepCard = label.closest('.rounded-2xl');

            if (chk.checked) {
                sound.playSuccess();
                label.classList.add('border-emerald-500/60', 'bg-emerald-950/20');
                textSpan.classList.add('line-through', 'text-slate-400');
                textSpan.classList.remove('text-emerald-300');
                if (stepCard) {
                    stepCard.classList.add('border-emerald-500/50', 'bg-emerald-950/10');
                    stepCard.classList.remove('border-slate-800');
                }
            } else {
                sound.playClick();
                label.classList.remove('border-emerald-500/60', 'bg-emerald-950/20');
                textSpan.classList.remove('line-through', 'text-slate-400');
                textSpan.classList.add('text-emerald-300');
                if (stepCard) {
                    stepCard.classList.remove('border-emerald-500/50', 'bg-emerald-950/10');
                    stepCard.classList.add('border-slate-800');
                }
            }

            // Revelar o amagar targetes de comprovació vinculades a este pas (si en té)
            const conceptesBox = document.querySelector(`[data-conceptes-pas="${idx}"]`);
            if (conceptesBox) {
                conceptesBox.classList.toggle('hidden', !chk.checked);
            }

            // Recalcular passos
            const completed = Object.values(savedPassos).filter(Boolean).length;
            const pct = totalSteps > 0 ? Math.round((completed / totalSteps) * 100) : 0;
            const counter = document.getElementById('passos-counter');
            const bar = document.getElementById('passos-progress-bar');
            if (counter) counter.textContent = `${completed} / ${totalSteps} passos completats (${pct}%)`;
            if (bar) bar.style.width = `${pct}%`;

            const lockedBadge = document.getElementById('test-locked-badge');
            if (lockedBadge) lockedBadge.textContent = `Portes ${completed} de ${totalSteps} passos fets`;

            const submitBtn = document.getElementById('btn-submit-repte');
            if (submitBtn && submitBtn.disabled && completed < totalSteps) {
                submitBtn.textContent = currentRepte.punts === 0
                    ? `🔒 Completa la guia (${completed}/${totalSteps})`
                    : `🔒 Completa tots els passos (${completed}/${totalSteps})`;
            }

            // Si s'han completat tots els passos (o s'ha desmarcat un pas quan el test/botó ja estava obert), refrescar
            const isTestCurrentlyUnlocked = !!document.getElementById('final-test-unlocked');
            const isSubmitCurrentlyEnabled = !!(submitBtn && !submitBtn.disabled);
            if (completed === totalSteps || ((isTestCurrentlyUnlocked || isSubmitCurrentlyEnabled) && completed < totalSteps)) {
                renderRepteEngine();
            }
        });
    });

    // 3. Respostes d'1 sol intent per al test final (bloquejat definitivament si ja està completat)
    if (isCompleted) return;
    const testStorageKey = `rdr_test_${studentId}_${currentRepte.id}`;
    let savedTest = {};
    try { savedTest = JSON.parse(localStorage.getItem(testStorageKey) || '{}'); } catch(e) {}

    // A. Quiz d'avaluació
    document.querySelectorAll('.btn-eval-opt').forEach(btn => {
        btn.addEventListener('click', () => {
            const actIdx = btn.getAttribute('data-eval-act');
            const optIdx = parseInt(btn.getAttribute('data-eval-opt'), 10);
            const isCorrect = btn.getAttribute('data-correcta') === 'true';
            const rawExp = btn.getAttribute('data-explicacio') || '';
            const explicacio = decodeURIComponent(rawExp);

            if (savedTest[actIdx] !== undefined) return; // Ja respost

            savedTest[actIdx] = {
                opcioIdx: optIdx,
                correcta: isCorrect,
                explicacio: explicacio
            };
            localStorage.setItem(testStorageKey, JSON.stringify(savedTest));

            // So
            if (isCorrect) sound.playSuccess();
            else sound.playError();

            // Refrescar per a aplicar l'estat bloquejat i actualitzar nota
            renderRepteEngine();
        });
    });

    // B. Classificador d'avaluació
    document.querySelectorAll('.btn-eval-classif').forEach(btn => {
        btn.addEventListener('click', () => {
            const actIdx = btn.getAttribute('data-eval-classif-act');
            const elIdx = btn.getAttribute('data-el-idx');
            const cat = btn.getAttribute('data-cat');
            const correct = btn.getAttribute('data-correct');

            if (!savedTest[actIdx]) {
                savedTest[actIdx] = { elements: {} };
            }
            if (savedTest[actIdx].elements[elIdx] !== undefined) return;

            const isCorrect = cat.toLowerCase() === correct.toLowerCase();
            savedTest[actIdx].elements[elIdx] = {
                tria: cat,
                correcta: isCorrect
            };

            // Comprovar si s'han respost tots els elements per a determinar la correcta global de l'activitat
            const totalElements = (currentRepte.activitatsAvaluacio[actIdx].elements || []).length;
            const resposts = Object.keys(savedTest[actIdx].elements).length;
            if (resposts === totalElements) {
                const totalCorrects = Object.values(savedTest[actIdx].elements).filter(e => e.correcta).length;
                savedTest[actIdx].correcta = totalCorrects >= Math.ceil(totalElements * 0.7);
            }

            localStorage.setItem(testStorageKey, JSON.stringify(savedTest));

            if (isCorrect) sound.playSuccess();
            else sound.playError();

            renderRepteEngine();
        });
    });

    // C. Emparellar conceptes d'avaluació (1 sol intent per parella)
    document.querySelectorAll('.sel-eval-match').forEach(sel => {
        sel.addEventListener('change', () => {
            if (!sel.value) return;
            const actIdx = sel.getAttribute('data-eval-match-act');
            const pairIdx = sel.getAttribute('data-pair-idx');
            const tria = decodeURIComponent(sel.value);
            const correctaDef = decodeURIComponent(sel.getAttribute('data-correct-def') || '');

            if (!savedTest[actIdx]) {
                savedTest[actIdx] = { parelles: {} };
            }
            if (savedTest[actIdx].parelles[pairIdx] !== undefined) return;

            const isCorrect = tria === correctaDef;
            savedTest[actIdx].parelles[pairIdx] = {
                tria: tria,
                correcta: isCorrect
            };

            const totalParelles = (currentRepte.activitatsAvaluacio[actIdx].parelles || []).length;
            const respostes = Object.keys(savedTest[actIdx].parelles).length;
            if (respostes === totalParelles) {
                const totalCorrects = Object.values(savedTest[actIdx].parelles).filter(p => p.correcta).length;
                savedTest[actIdx].correcta = totalCorrects >= Math.ceil(totalParelles * 0.7);
            }

            localStorage.setItem(testStorageKey, JSON.stringify(savedTest));

            if (isCorrect) sound.playSuccess();
            else sound.playError();

            renderRepteEngine();
        });
    });
}

function handleSubmitRepte(blocId, repteId, puntsMax, aulesPunts = 50) {
    if (!state.currentStudent) {
        window.dispatchEvent(new CustomEvent('open-login-modal'));
        return;
    }

    const studentId = state.currentStudent.id;
    const existingProg = state.progress[studentId] && state.progress[studentId][repteId];
    if (existingProg && existingProg.completat) {
        sound.playError();
        return;
    }

    const repteObj = BLOCS.find(b => b.id === blocId)?.reptes.find(r => r.id === repteId);

    // Comprovar sempre que tots els passos de la guia estiguen marcats
    const stepsStorageKey = `rdr_passos_${studentId}_${repteId}`;
    let savedPassos = {};
    try { savedPassos = JSON.parse(localStorage.getItem(stepsStorageKey) || '{}'); } catch(e) {}
    const totalSteps = repteObj?.guiaWord?.passos?.length || 0;
    const completedSteps = Object.values(savedPassos).filter(Boolean).length;

    if (totalSteps > 0 && completedSteps < totalSteps) {
        sound.playError();
        alert(`Encara et falten ${totalSteps - completedSteps} passos per marcar a la guia pràctica abans de registrar el repte!`);
        return;
    }

    // Si és una tasca exclusivament de guia (0 XP Web, 50 XP Aules)
    if (puntsMax === 0) {
        state.completeRepte(blocId, repteId, 0, { guiaCompletada: true });

        const container = document.getElementById('modal-container');
        if (container) {
            container.innerHTML = `
                <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fade-in">
                    <div class="bg-slate-900 border border-blue-500/60 rounded-3xl max-w-sm w-full p-6 text-center shadow-2xl relative text-slate-100">
                        <div class="w-16 h-16 mx-auto mb-3 bg-gradient-to-tr from-blue-500 to-indigo-500 rounded-2xl flex items-center justify-center text-3xl shadow-lg shadow-blue-500/30">
                            📋
                        </div>
                        <h3 class="text-xl font-black text-white">Guia Completada!</h3>
                        <p class="text-xs text-slate-300 mt-3 mb-5 leading-relaxed">
                            Has completat tots els passos de la guia.<br/>
                            <span class="text-amber-300 font-bold mt-2 block">Recorda entregar l'activitat a Aules per a rebre la insígnia oficial i sumar +${aulesPunts} XP!</span>
                        </p>
                        <button id="modal-celebrate-close" class="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-extrabold text-xs py-3.5 rounded-xl shadow-lg transition">
                            Tornar al Tauler ➔
                        </button>
                    </div>
                </div>
            `;
            document.getElementById('modal-celebrate-close')?.addEventListener('click', () => {
                container.innerHTML = '';
                state.setView('dashboard');
            });
        }
        return;
    }

    const testStorageKey = `rdr_test_${studentId}_${repteId}`;
    let savedTest = {};
    try { savedTest = JSON.parse(localStorage.getItem(testStorageKey) || '{}'); } catch(e) {}

    // Comprovar que TOTES les activitats del test final estiguen completament contestades
    const actList = repteObj?.activitatsAvaluacio || [];
    const unanswered = actList.filter((a, idx) => !isEvalActivityAnswered(a, savedTest[idx])).length;
    if (actList.length > 0 && unanswered > 0) {
        sound.playError();
        alert(`Has de contestar totes les activitats del test final abans de registrar el repte! Encara te'n falten ${unanswered}.`);
        return;
    }

    // Calcular nota del test (proporcional a partir del 5/10; < 5 = 0 XP; 1 sol intent definitiu)
    const totalActs = actList.length || 1;
    let encerts = 0;
    actList.forEach((a, idx) => {
        if (savedTest[idx] && savedTest[idx].correcta) encerts++;
    });

    const nota = totalActs > 0 ? Number(((encerts / totalActs) * 10).toFixed(1)) : 10;
    const aprovat = nota >= 5;
    const puntsAconseguits = aprovat ? Math.round((nota / 10) * puntsMax) : 0;

    state.completeRepte(blocId, repteId, puntsAconseguits, { nota: nota, encerts: encerts, total: totalActs, testRespostes: savedTest });

    // Modal de celebració amb la nota oficial aconseguida
    const container = document.getElementById('modal-container');
    if (container) {
        container.innerHTML = `
            <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fade-in">
                <div class="bg-slate-900 border ${aprovat ? 'border-emerald-500/60' : 'border-amber-500/60'} rounded-3xl max-w-sm w-full p-6 text-center shadow-2xl relative text-slate-100">
                    <div class="w-16 h-16 mx-auto mb-3 bg-gradient-to-tr ${aprovat ? 'from-emerald-500 to-teal-400 shadow-emerald-500/30' : 'from-amber-500 to-rose-500 shadow-amber-500/30'} rounded-2xl flex items-center justify-center text-3xl shadow-lg">
                        ${aprovat ? '🎉' : '📝'}
                    </div>
                    <h3 class="text-xl font-black text-white">${aprovat ? 'Repte Completat!' : 'Test Registrat'}</h3>
                    <div class="my-3 p-3 rounded-2xl bg-slate-800/80 border border-slate-700">
                        <span class="text-xs text-slate-400 block mb-0.5">La teua Nota al Test Final:</span>
                        <span class="text-2xl font-black ${aprovat ? 'text-emerald-400' : 'text-rose-400'}">${nota} / 10</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-5 leading-relaxed">
                        ${aprovat
                            ? `Has aconseguit <strong class="text-amber-400">+${puntsAconseguits} XP Web</strong> per al teu rànquing.`
                            : `Com que la nota és inferior a 5, este test suma <strong class="text-rose-300">0 XP Web</strong>. Ànim per al pròxim!`
                        }<br/>
                        <span class="text-[11px] text-blue-300 mt-1.5 block">Recorda entregar la teua tasca a Aules per a sumar la insígnia oficial i els <strong>+${aulesPunts} XP</strong> d'Aules!</span>
                    </p>
                    <button id="modal-celebrate-close" class="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-xs py-3.5 rounded-xl shadow-lg transition">
                        Continuar la Missió ➔
                    </button>
                </div>
            </div>
        `;
        document.getElementById('modal-celebrate-close')?.addEventListener('click', () => {
            container.innerHTML = '';
            state.setView('dashboard');
        });
    }
}

// =========================================================================
// RENDERITZADOR DE TOUR VIRTUAL (B1_R0)
// =========================================================================
function renderTourVirtual(main, currentBloc, currentRepte) {
    const student = state.currentStudent;
    const studentId = student ? student.id : 'convidat';
    const progress = student && state.progress[student.id] && state.progress[student.id][currentRepte.id];
    const isCompleted = progress && progress.completat;

    const passos = currentRepte.passosTour || [];
    const quiz = currentRepte.quizTour || [];

    // Definició dels mockups visuals enriquits per a cadascun dels 6 passos
    const renderVisualMockupForStep = (pasNum) => {
        if (pasNum === 1) {
            return `
                <div class="mt-4 p-3.5 sm:p-4 rounded-2xl bg-slate-950/80 border border-blue-500/40 shadow-inner">
                    <div class="flex items-center justify-between text-[11px] font-black uppercase tracking-wider text-blue-300 mb-2">
                        <span>🔍 Captura Visual: La Barra Superior D'Esquerra a Dreta</span>
                        <span class="text-amber-400 font-bold">Tres Zones Clau</span>
                    </div>

                    <!-- Mockup fidel de la barra -->
                    <div class="flex flex-col lg:flex-row items-center justify-between gap-2.5 p-3 rounded-2xl bg-slate-900 border border-slate-800 shadow-md">
                        <!-- Zona 1: Arrere i Inici -->
                        <div class="flex items-center gap-2 p-1.5 rounded-xl bg-blue-950/60 border border-blue-500/50" title="Zona 1: Botó Arrere i Logotip per tornar al Tauler">
                            <span class="px-2 py-1 rounded-lg bg-slate-800 text-slate-200 border border-slate-700 text-[10px] font-black">⬅️ Arrere</span>
                            <span class="text-xl">⚡</span>
                            <div class="text-left">
                                <span class="text-xs font-black text-blue-200 block leading-tight">RELACIONS DIGITALS</span>
                                <span class="text-[9px] text-slate-400 font-semibold">1r ESO • Inici ➔</span>
                            </div>
                        </div>

                        <!-- Zona 2: Enllaços en 1 única paraula -->
                        <div class="flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-xl bg-slate-800/60 border border-slate-700/60" title="Zona 2: Accessos directes de navegació">
                            <span class="px-2.5 py-1 rounded-lg bg-blue-600 text-white text-[11px] font-extrabold shadow-sm">🗺️ Reptes</span>
                            <span class="px-2.5 py-1 rounded-lg bg-slate-900 text-amber-300 border border-amber-600/40 text-[11px] font-bold">⌨️ Gimnàs</span>
                            <span class="px-2.5 py-1 rounded-lg bg-slate-900 text-indigo-300 border border-indigo-600/40 text-[11px] font-bold">🏆 Rànquing</span>
                            <span class="px-2.5 py-1 rounded-lg bg-slate-900 text-purple-300 border border-purple-600/40 text-[11px] font-bold">🏅 Vitrina</span>
                            <span class="px-2.5 py-1 rounded-lg bg-slate-900 text-yellow-300 border border-yellow-600/40 text-[11px] font-bold">🪙 Tenda</span>
                        </div>

                        <!-- Zona 3: Monedes + Píndola compacta desplegable -->
                        <div class="flex items-center gap-1.5" title="Zona 3: Monedes i píndola compacta del perfil amb desplegable">
                            <span class="px-2 py-1.5 rounded-xl bg-amber-950/70 border border-amber-500/60 text-amber-300 text-[11px] font-black">🪙 3</span>
                            <div class="relative overflow-hidden flex items-center gap-1.5 px-2.5 py-1.5 rounded-2xl bg-indigo-950/60 border border-indigo-500/50">
                                <span class="text-lg leading-none" title="El teu Avatar">🤖</span>
                                <span class="text-[10px] px-1.5 py-0.5 rounded bg-slate-950 font-black text-amber-400 border border-amber-500/70" title="Emblema de Rang N1-N12">👑 N1</span>
                                <span class="text-[10px] px-1.5 py-0.5 rounded bg-amber-950/90 text-amber-300 border border-amber-500/70 font-black" title="Medalla Destacada">⭐</span>
                                <div class="text-left leading-tight">
                                    <div class="flex items-center gap-1">
                                        <span class="text-[11px] font-black text-white">CiberJoan</span>
                                        <span class="text-[8px] px-1 rounded bg-blue-900 text-blue-200 font-bold">1B</span>
                                    </div>
                                    <span class="text-[9px] text-amber-400 font-black block">⚡ 150 XP</span>
                                </div>
                                <span class="text-[10px] text-slate-300 pl-0.5" title="Desplegar perfil, so i eixir">▾</span>
                                <span class="absolute bottom-0 left-0 right-0 h-[2px] bg-slate-950"><span class="block h-full w-3/4 bg-gradient-to-r from-blue-500 to-emerald-400"></span></span>
                            </div>
                        </div>
                    </div>

                    <div class="mt-2.5 p-2.5 rounded-xl bg-emerald-950/50 border border-emerald-500/40 text-emerald-200 text-xs flex items-center gap-2">
                        <span class="text-base">🛡️</span>
                        <span><strong>Privadesa Protegida:</strong> A la barra apareix sempre el teu <u>Àlies i Grup</u> (mai el teu nom real ni el teu NIA públicament) per protegir la teua identitat digital davant de la resta de companys!</span>
                    </div>

                    <!-- Mini Activitat Interactiva de Relacionar del Pas 1 -->
                    <div class="mt-4 p-4 rounded-2xl bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-500/50 shadow-lg">
                        <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-3 pb-2 border-b border-indigo-900/50">
                            <div>
                                <h5 class="text-xs sm:text-sm font-black text-white flex items-center gap-2">
                                    <span>🧩</span> Activitat Pràctica: Relaciona cada part de la Barra amb la seua funció
                                </h5>
                                <p class="text-[11px] text-slate-300 mt-0.5">Clica sobre un element de l'esquerra i després clica la seua funció corresponent a la dreta per a emparellar-los:</p>
                            </div>
                            <span id="match-counter" class="text-xs font-black px-3 py-1 rounded-full bg-indigo-900 text-indigo-200 border border-indigo-400/50 whitespace-nowrap shadow-sm">
                                0 / 9 Parelles
                            </span>
                        </div>

                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3" id="match-activity-grid">
                            <!-- Columna Elements -->
                            <div class="space-y-2" id="match-col-items"></div>
                            <!-- Columna Definicions -->
                            <div class="space-y-2" id="match-col-defs"></div>
                        </div>

                        <div id="match-success-banner" class="hidden mt-3 p-3 rounded-xl bg-emerald-950/90 border border-emerald-500 text-emerald-200 text-xs font-bold text-center animate-fade-in shadow-lg">
                            🎉 Enhorabona! Has dominat i relacionat correctament tots els elements de la barra superior!
                        </div>
                    </div>
                </div>
            `;
        }

        if (pasNum === 2) {
            return `
                <div class="mt-4 p-3.5 sm:p-4 rounded-2xl bg-slate-950/80 border border-indigo-500/40 shadow-inner">
                    <div class="flex items-center justify-between text-[11px] font-black uppercase tracking-wider text-indigo-300 mb-2">
                        <span>🔍 Captura Visual: Com accedir i utilitzar el Tauler de Reptes</span>
                        <span class="text-cyan-400">Accés: «🗺️ Reptes» o Logotip ⚡</span>
                    </div>

                    <!-- Mockup de l'Hero i Pestanyes de Blocs -->
                    <div class="space-y-3 p-3 rounded-2xl bg-slate-900 border border-slate-800">
                        <!-- Botó Hero Destacat -->
                        <div class="p-3.5 rounded-xl bg-gradient-to-r from-blue-900/80 via-indigo-900/80 to-purple-900/80 border-2 border-amber-400 shadow-lg relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-3">
                            <div class="text-left">
                                <span class="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 font-bold inline-block mb-1">
                                    ⭐ BOTÓ D'ACCIÓ RÀPIDA (HERO)
                                </span>
                                <h5 class="text-sm font-black text-white leading-tight">Accés Immediat al Repte de hui</h5>
                                <p class="text-[11px] text-blue-200">En 1 sol clic comences a treballar directament sense perdre temps buscant!</p>
                            </div>
                            <span class="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-black text-xs shadow-md border border-blue-400/50 whitespace-nowrap animate-pulse">
                                🚀 Començar el Repte de hui ➔
                            </span>
                        </div>

                        <!-- Mockup del Panell Unificat de Seguiment (28 Oficials + Opcionals + Gimnàs) -->
                        <div class="p-3.5 rounded-xl bg-slate-950/90 border border-emerald-500/50 shadow-md text-left space-y-2">
                            <div class="flex flex-wrap items-center justify-between gap-2">
                                <div class="flex items-center gap-1.5 text-xs font-black text-emerald-300">
                                    <span>📋</span> Panell de Tasques i Progrés (Oficials + Opcionals + Gimnàs)
                                </div>
                                <span class="text-xs font-bold text-amber-300">11/28 oficials (39%)</span>
                            </div>
                            <!-- Fila 1: Oficials -->
                            <div class="flex items-center gap-1 overflow-x-auto pb-0.5">
                                <span class="w-6 h-6 rounded bg-[#5cb85c] text-white flex items-center justify-center font-black text-[10px] shadow shrink-0" title="B1_R0: Tour Virtual - Superada">✓</span>
                                <span class="w-6 h-6 rounded bg-[#5cb85c] text-white flex items-center justify-center font-black text-[10px] shadow shrink-0" title="B1_A1: Mailer - Superada">✓</span>
                                <span class="w-6 h-6 rounded bg-[#5cb85c] text-white flex items-center justify-center font-black text-[10px] shadow shrink-0" title="B1_A2: Auler - Superada">✓</span>
                                <span class="w-6 h-6 rounded bg-[#c9302c] text-white flex items-center justify-center font-black text-[10px] shadow shrink-0" title="B1_A3: Perfilat - No superada (Tasca passada)">✗</span>
                                <span class="w-6 h-6 rounded bg-[#5cb85c] text-white flex items-center justify-center font-black text-[10px] shadow shrink-0" title="B1_A4: OneDriver - Superada">✓</span>
                                <span class="w-6 h-6 rounded bg-[#5cb85c] text-white flex items-center justify-center font-black text-[10px] shadow shrink-0" title="B1_A5: Horari Digital - Superada">✓</span>
                                <span class="w-6 h-6 rounded bg-[#c9302c] text-white flex items-center justify-center font-black text-[10px] shadow shrink-0" title="B1_A6: Connectat - No superada (Tasca passada)">✗</span>
                                <span class="w-6 h-6 rounded bg-[#004b87] text-blue-200/70 flex items-center justify-center text-[9px] shrink-0" title="B1_A7: Avatar Creat - Pendent">⏳</span>
                                <span class="w-6 h-6 rounded bg-[#5cb85c] text-white flex items-center justify-center font-black text-[10px] shadow shrink-0" title="B1_A8: Investigador - Superada">✓</span>
                                <span class="w-6 h-6 rounded bg-[#5cb85c] text-white flex items-center justify-center font-black text-[10px] shadow shrink-0" title="B1_A9: Cibersegur - Superada">✓</span>
                                <span class="w-6 h-6 rounded bg-[#004b87] text-blue-200/70 flex items-center justify-center text-[9px] shrink-0" title="B1_A10: Netiquetat - Pendent">⏳</span>
                                <span class="w-6 h-6 rounded bg-[#004b87] text-blue-200/70 flex items-center justify-center text-[9px] shrink-0" title="B1_A11: Influencer - Pendent">⏳</span>
                                <span class="w-6 h-6 rounded bg-[#5cb85c] text-white flex items-center justify-center font-black text-[10px] shadow shrink-0" title="B1_A12: Test Superat - Superada">✓</span>
                                <span class="w-6 h-6 rounded bg-[#004b87] text-blue-200/70 flex items-center justify-center text-[9px] shrink-0" title="B1_FINAL: Escape Room - Pendent">⏳</span>
                                <span class="text-[11px] font-bold text-slate-400 pl-1 whitespace-nowrap">...fins a 28!</span>
                            </div>
                            <!-- Fila 2: Opcionals + Barres de progrés del Gimnàs -->
                            <div class="flex items-center gap-1.5 pt-1.5 border-t border-slate-800/80 overflow-x-auto">
                                <span class="h-6 px-2 rounded bg-slate-600 border border-slate-400/70 text-slate-100 text-[10px] font-black flex items-center justify-center shrink-0" title="Opcional tancada / fora de termini (sense creu)">🔒 Joc B1</span>
                                <span class="w-px h-5 bg-slate-700 shrink-0"></span>
                                <span class="relative overflow-hidden flex-1 min-w-[66px] h-6 px-2 rounded bg-slate-800 border border-orange-500/80 text-orange-100 text-[10px] font-black flex items-center justify-center"><span class="absolute inset-y-0 left-0 bg-[#f97316]" style="width:60%"></span><span class="relative z-10 drop-shadow">Meca B1</span></span>
                                <span class="flex-1 min-w-[66px] h-6 px-2 rounded bg-slate-800 border border-orange-500/80 text-orange-200 text-[10px] font-black flex items-center justify-center">Meca B2</span>
                                <span class="flex-1 min-w-[66px] h-6 px-2 rounded bg-slate-900 border border-slate-700 text-slate-400 text-[10px] font-black flex items-center justify-center">⏳ Meca B3</span>
                                <span class="text-[9px] font-black text-right leading-tight pl-1 shrink-0"><span class="text-slate-300 block">0/1 opt.</span><span class="text-orange-300 block">0/5 gym</span></span>
                            </div>
                            <p class="text-[10px] text-slate-400">
                                🟩 Verd (✓) Superada • 🟥 Roig (✗) Oficial no superada • 🟦 Blau (⏳) Pendent • ⬜ Gris (🔒) Opcional tancada • 🟧 Barra taronja Progrés del Gimnàs!
                            </p>
                        </div>

                        <!-- Selector de Blocs -->
                        <div class="pt-2">
                            <span class="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-1.5">
                                📂 Navegació per Blocs del Curs (5 Pestanyes Sense Scroll):
                            </span>
                            <div class="grid grid-cols-2 sm:grid-cols-5 gap-1.5 text-center">
                                <div class="p-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-[11px] font-black border-2 border-cyan-400 shadow-md">
                                    ✨ Bloc 1: Identitat (Actiu)
                                </div>
                                <div class="p-2 rounded-xl bg-slate-800/90 border border-slate-700 text-slate-400 text-[11px] font-bold">
                                    🔒 Bloc 2: Dispositius
                                </div>
                                <div class="p-2 rounded-xl bg-slate-800/90 border border-slate-700 text-slate-400 text-[11px] font-bold">
                                    Bloc 3: Buscadors
                                </div>
                                <div class="p-2 rounded-xl bg-slate-800/90 border border-slate-700 text-slate-400 text-[11px] font-bold">
                                    Bloc 4: Presentacions
                                </div>
                                <div class="p-2 rounded-xl bg-slate-800/90 border border-slate-700 text-slate-400 text-[11px] font-bold">
                                    Bloc 5: Codi
                                </div>
                            </div>
                        </div>

                        <!-- Targeta de Repte d'Exemple -->
                        <div class="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center justify-between text-left">
                            <div class="flex items-center gap-2.5">
                                <span class="text-xl">🗺️</span>
                                <div>
                                    <span class="text-xs font-bold text-white block">Repte 0: Tour Virtual</span>
                                    <span class="text-[10px] text-slate-400">Recorregut interactiu i coneixement de la plataforma</span>
                                </div>
                            </div>
                            <span class="px-2.5 py-1 rounded-lg bg-blue-950/80 text-blue-300 border border-blue-600 text-xs font-black">
                                ⚡ +25 XP
                            </span>
                        </div>
                    </div>
                </div>
            `;
        }

        if (pasNum === 3) {
            return `
                <div class="mt-4 p-3.5 sm:p-4 rounded-2xl bg-slate-950/80 border border-amber-500/40 shadow-inner">
                    <div class="flex items-center justify-between text-[11px] font-black uppercase tracking-wider text-amber-300 mb-2">
                        <span>🔍 Captura Visual: On polsar per anar a la Vitrina i Destacar Medalles</span>
                        <span class="text-amber-400">Dos accessos directes</span>
                    </div>

                    <!-- Indicador d'on clicar a la barra -->
                    <div class="p-3 rounded-xl bg-slate-900 border border-slate-800 mb-3">
                        <span class="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-1.5">
                            👆 On has de polsar a la Barra Superior per entrar a la teua Vitrina:
                        </span>
                        <div class="flex flex-wrap items-center gap-2.5">
                            <div class="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-950 border-2 border-purple-400 text-purple-200 text-xs font-black ring-4 ring-purple-500/30">
                                <span>🏅</span> Enllaç «Vitrina» a la barra
                            </div>
                            <span class="text-xs text-slate-500 font-bold">o també</span>
                            <div class="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-950 border-2 border-amber-400 text-amber-300 text-xs font-black ring-4 ring-amber-500/30">
                                <span>👑</span> Sobre el teu Emblema de Rang / Estrela
                            </div>
                        </div>
                    </div>

                    <!-- Mockup de la Targeta d'Insígnia amb botó Destacar -->
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 rounded-2xl bg-slate-900 border border-slate-800">
                        <div class="p-3 rounded-xl bg-gradient-to-b from-purple-950/50 to-slate-900 border border-purple-500/60 shadow-lg relative flex flex-col justify-between">
                            <div class="absolute -top-2 -right-2 px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-black text-[9px] shadow flex items-center gap-1">
                                <span>⭐</span> Destacada Pública
                            </div>
                            <div class="flex items-center gap-3 mb-2">
                                <div class="w-12 h-12 rounded-xl bg-slate-950 border border-amber-400 flex items-center justify-center text-2xl shadow">
                                    🛡️
                                </div>
                                <div class="text-left">
                                    <span class="text-xs font-black text-white block">Mentor Digital</span>
                                    <span class="text-[10px] text-amber-300 font-bold">+50 XP • Mèrit Especial</span>
                                </div>
                            </div>
                            <button type="button" class="mt-2 w-full py-1.5 rounded-lg bg-amber-500/20 text-amber-300 border-2 border-amber-400 text-xs font-black flex items-center justify-center gap-1 ring-2 ring-amber-400/50 animate-pulse">
                                <span>⭐</span> Insígnia Destacada (Visible per tots)
                            </button>
                        </div>

                        <div class="p-3 rounded-xl bg-slate-950/60 border border-slate-800 opacity-60 flex flex-col justify-between text-left">
                            <div class="flex items-center gap-3 mb-2">
                                <div class="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-xl text-slate-500">
                                    🔒
                                </div>
                                <div>
                                    <span class="text-xs font-bold text-slate-400 block">Mestre del Teclat</span>
                                    <span class="text-[10px] text-slate-500">Supera les 25 lliçons del Gimnàs (+1 🪙)</span>
                                </div>
                            </div>
                            <span class="text-[10px] font-bold text-slate-500 py-1">🔒 Bloquejada (Pendent d'assolir)</span>
                        </div>
                    </div>
                </div>
            `;
        }

        if (pasNum === 4) {
            return `
                <div class="mt-4 p-3.5 sm:p-4 rounded-2xl bg-slate-950/80 border border-emerald-500/40 shadow-inner">
                    <div class="flex items-center justify-between text-[11px] font-black uppercase tracking-wider text-emerald-300 mb-2">
                        <span>🔍 Captura Visual: El Rànquing, el Podi i els Filtres</span>
                        <span class="text-teal-400">Accés: «🏆 Rànquing»</span>
                    </div>

                    <div class="space-y-3 p-3 rounded-2xl bg-slate-900 border border-slate-800 text-left">
                        <!-- Podi de 3 Columnes Mockup -->
                        <div class="grid grid-cols-3 gap-2 max-w-sm mx-auto text-center items-end py-2">
                            <div class="p-2 rounded-xl bg-slate-800/90 border border-slate-700 h-24 flex flex-col justify-between">
                                <span class="text-lg">🥈</span>
                                <span class="text-[10px] font-extrabold text-white truncate">PixelMarc</span>
                                <span class="text-[10px] font-black text-amber-400">250 XP</span>
                            </div>
                            <div class="p-2.5 rounded-xl bg-gradient-to-b from-amber-950/70 to-slate-900 border-2 border-amber-400 h-28 flex flex-col justify-between shadow-lg">
                                <span class="text-xl">🥇</span>
                                <span class="text-[11px] font-black text-amber-300 truncate">CiberJoan ⭐</span>
                                <span class="text-xs font-black text-amber-400">325 XP</span>
                            </div>
                            <div class="p-2 rounded-xl bg-slate-800/90 border border-slate-700 h-20 flex flex-col justify-between">
                                <span class="text-lg">🥉</span>
                                <span class="text-[10px] font-extrabold text-white truncate">TecnoLaura</span>
                                <span class="text-[10px] font-black text-amber-400">200 XP</span>
                            </div>
                        </div>

                        <!-- Filtres Explicats -->
                        <div class="border-t border-slate-800 pt-2.5">
                            <span class="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-1">
                                🔘 Filtres del Rànquing:
                            </span>
                            <div class="flex flex-wrap gap-1.5 mb-2.5">
                                <span class="px-2.5 py-1 rounded-lg bg-indigo-600 text-white text-[10px] font-bold">🏫 La meua Classe (per defecte)</span>
                                <span class="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 text-[10px] font-bold">👥 El meu Grup (1B, 1F...)</span>
                                <span class="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 text-[10px] font-bold">🌍 Global 1r d'ESO</span>
                            </div>

                            <span class="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-1">
                                🔘 Filtres de la Vitrina:
                            </span>
                            <div class="flex flex-wrap gap-1.5">
                                <span class="px-2 py-0.5 rounded-md bg-blue-900/60 text-blue-200 border border-blue-700 text-[9px] font-bold">Totes</span>
                                <span class="px-2 py-0.5 rounded-md bg-emerald-900/60 text-emerald-200 border border-emerald-700 text-[9px] font-bold">✓ Meues</span>
                                <span class="px-2 py-0.5 rounded-md bg-cyan-900/60 text-cyan-200 border border-cyan-700 text-[9px] font-bold">💎 Trofeu Platí</span>
                                <span class="px-2 py-0.5 rounded-md bg-indigo-900/60 text-indigo-200 border border-indigo-700 text-[9px] font-bold">👑 Nivells N1-N12</span>
                                <span class="px-2 py-0.5 rounded-md bg-amber-900/60 text-amber-200 border border-amber-700 text-[9px] font-bold">🥇 PRO i Blocs</span>
                                <span class="px-2 py-0.5 rounded-md bg-sky-900/60 text-sky-200 border border-sky-700 text-[9px] font-bold">🔵 Curriculars</span>
                                <span class="px-2 py-0.5 rounded-md bg-purple-900/60 text-purple-200 border border-purple-700 text-[9px] font-bold">🟣 Especials</span>
                                <span class="px-2 py-0.5 rounded-md bg-orange-900/60 text-orange-200 border border-orange-700 text-[9px] font-bold">⌨️ Mecanografia</span>
                                <span class="px-2 py-0.5 rounded-md bg-yellow-900/60 text-yellow-200 border border-yellow-700 text-[9px] font-bold">🏆 Kahoot</span>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        if (pasNum === 5) {
            return `
                <div class="mt-4 p-3.5 sm:p-4 rounded-2xl bg-slate-950/80 border border-pink-500/40 shadow-inner">
                    <div class="flex items-center justify-between text-[11px] font-black uppercase tracking-wider text-pink-300 mb-2">
                        <span>🔍 Captura Visual: El Gimnàs i les Normes d'Aula</span>
                        <span class="text-rose-400 font-bold">Accés: «⌨️ Gimnàs»</span>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-3 text-left">
                        <!-- Obertura progressiva del Gimnàs -->
                        <div class="p-3 rounded-xl bg-orange-950/45 border border-orange-500/60 text-orange-100 text-xs flex items-start gap-2.5">
                            <span class="text-lg shrink-0">🔓</span>
                            <div>
                                <strong class="text-white block mb-0.5 uppercase tracking-wide text-[11px]">OBERTURA PROGRESSIVA (5 BLOCS)</strong>
                                El professorat obri els 5 blocs (de 5 en 5 lliçons) al llarg del curs i pots vore el teu progrés taronja al Tauler.
                            </div>
                        </div>

                        <!-- Norma d'aula estricta -->
                        <div class="p-3 rounded-xl bg-rose-950/60 border border-rose-600/70 text-rose-200 text-xs flex items-start gap-2.5">
                            <span class="text-lg shrink-0">⛔</span>
                            <div>
                                <strong class="text-rose-300 block mb-0.5 uppercase tracking-wide text-[11px]">NORMA D'OR D'AULA</strong>
                                Permés <u>NOMÉS quan ja has acabat i entregat</u> la tasca del dia!
                            </div>
                        </div>
                    </div>

                    <!-- Mockup dels 5 blocs i teclat -->
                    <div class="p-3 rounded-2xl bg-slate-900 border border-slate-800 text-left">
                        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                            <span class="text-[10px] font-black uppercase tracking-wider text-slate-400">
                                ⌨️ 5 Blocs Progressius (25 Lliçons × 3 fases)
                            </span>
                            <span class="text-[10px] font-bold text-amber-300 bg-amber-950/60 border border-amber-700/50 px-2 py-0.5 rounded-lg">
                                🥇 +1 🪙 al 1r de classe en Precisió / Dit de Llamp (Blocs 4–5)
                            </span>
                        </div>
                        <div class="flex flex-wrap gap-1.5 mb-3">
                            <span class="px-2.5 py-1 rounded-lg bg-slate-800 text-orange-200 border border-orange-500/80 text-[11px] font-bold">⌨️ B1: Fila Guia (1–5)</span>
                            <span class="px-2.5 py-1 rounded-lg bg-slate-950 text-slate-400 border border-slate-800 text-[11px] font-bold">🔒 B2: Superior (6–10)</span>
                            <span class="px-2.5 py-1 rounded-lg bg-slate-950 text-slate-400 border border-slate-800 text-[11px] font-bold">🔒 B3: Inferior (11–15)</span>
                            <span class="px-2.5 py-1 rounded-lg bg-slate-950 text-slate-400 border border-slate-800 text-[11px] font-bold">🔒 B4: Accents/Núm. (16–20)</span>
                            <span class="px-2.5 py-1 rounded-lg bg-slate-950 text-slate-400 border border-slate-800 text-[11px] font-bold">🔒 B5: Reptes TIC (21–25)</span>
                        </div>

                        <!-- Mini Teclat visual QWERTY de colors -->
                        <div class="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-center font-mono text-[10px] text-slate-300">
                            <div class="flex justify-center gap-1 mb-1">
                                <span class="px-1.5 py-0.5 rounded bg-slate-800">Q</span><span class="px-1.5 py-0.5 rounded bg-slate-800">W</span><span class="px-1.5 py-0.5 rounded bg-slate-800">E</span><span class="px-1.5 py-0.5 rounded bg-slate-800">R</span><span class="px-1.5 py-0.5 rounded bg-slate-800">T</span><span class="px-1.5 py-0.5 rounded bg-slate-800">Y</span><span class="px-1.5 py-0.5 rounded bg-slate-800">U</span><span class="px-1.5 py-0.5 rounded bg-slate-800">I</span><span class="px-1.5 py-0.5 rounded bg-slate-800">O</span><span class="px-1.5 py-0.5 rounded bg-slate-800">P</span>
                            </div>
                            <div class="flex justify-center gap-1 mb-1">
                                <span class="px-2 py-0.5 rounded bg-amber-500 text-slate-950 font-black shadow">A</span><span class="px-2 py-0.5 rounded bg-amber-500 text-slate-950 font-black shadow">S</span><span class="px-2 py-0.5 rounded bg-amber-500 text-slate-950 font-black shadow">D</span><span class="px-2 py-0.5 rounded bg-amber-500 text-slate-950 font-black shadow">F</span>
                                <span class="px-1.5 py-0.5 rounded bg-slate-800">G</span><span class="px-1.5 py-0.5 rounded bg-slate-800">H</span>
                                <span class="px-2 py-0.5 rounded bg-amber-500 text-slate-950 font-black shadow">J</span><span class="px-2 py-0.5 rounded bg-amber-500 text-slate-950 font-black shadow">K</span><span class="px-2 py-0.5 rounded bg-amber-500 text-slate-950 font-black shadow">L</span><span class="px-2 py-0.5 rounded bg-amber-500 text-slate-950 font-black shadow">Ñ</span>
                            </div>
                            <span class="text-[9px] text-amber-400 font-sans block mt-1">Col·locació dels 8 dits a la fila guia: aprén a escriure sense mirar el teclat!</span>
                        </div>
                    </div>
                </div>
            `;
        }

        if (pasNum === 6) {
            return `
                <div class="mt-4 p-3.5 sm:p-4 rounded-2xl bg-slate-950/80 border border-yellow-500/40 shadow-inner">
                    <div class="flex items-center justify-between text-[11px] font-black uppercase tracking-wider text-yellow-300 mb-2">
                        <span>🔍 Captura Visual: La Tenda i les CiberCoins</span>
                        <span class="text-emerald-400 font-bold">✅ Ja en marxa!</span>
                    </div>

                    <!-- Indicador d'on polsar a la barra superior -->
                    <div class="p-3 rounded-xl bg-slate-900 border border-slate-800 mb-3 text-left">
                        <span class="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-1.5">
                            👆 Dos accessos directes a la Barra Superior:
                        </span>
                        <div class="flex flex-wrap items-center gap-2.5">
                            <div class="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-950/90 border-2 border-amber-400 text-amber-300 text-xs font-black shadow-md">
                                <span>🪙</span> Enllaç «🪙 Tenda»
                            </div>
                            <span class="text-xs text-slate-500 font-bold">o</span>
                            <div class="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-950 border-2 border-yellow-400 text-yellow-300 text-xs font-black shadow-md">
                                <span>🪙</span> Comptador de Monedes al perfil
                            </div>
                        </div>
                    </div>

                    <!-- Estat operatiu de la Tenda -->
                    <div class="p-3 rounded-xl bg-emerald-950/50 border border-emerald-500/60 text-emerald-200 text-xs mb-3 flex items-start gap-2.5 text-left">
                        <span class="text-lg shrink-0">🛍️</span>
                        <div>
                            <strong class="text-white block mb-0.5 uppercase tracking-wide text-[11px]">TENDA EN MARXA I OPERATIVA (19 PRIVILEGIS)</strong>
                            En bescanviar CiberCoins el professor rep l'avís al moment; el Pack d'Avatars i el Títol VIP s'activen a l'instant!
                        </div>
                    </div>

                    <div class="space-y-3 p-3 rounded-2xl bg-gradient-to-r from-amber-950/40 via-slate-900 to-yellow-950/40 border border-amber-500/50 text-left">
                        <!-- Principi Clau -->
                        <div class="p-2.5 rounded-xl bg-amber-950/70 border border-amber-500/60 text-amber-200 text-xs">
                            ⚖️ <strong>Saldo Paral·lel:</strong> Gastar CiberCoins <u>mai resta punts XP ni baixa de rang</u> (N1–N12)!
                        </div>

                        <!-- Botiga de Privilegis Mockup -->
                        <div>
                            <span class="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-1.5">
                                🛍️ Exemples del Catàleg Real (1 a 5 CiberCoins):
                            </span>
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                <div class="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between gap-2">
                                    <div class="flex items-center gap-2 min-w-0">
                                        <span class="text-base">🎭</span>
                                        <span class="text-xs font-bold text-white truncate">Pack de 6 Avatars Exclusius</span>
                                    </div>
                                    <span class="px-2 py-0.5 rounded-lg bg-amber-950 text-amber-300 font-black text-xs border border-amber-600 shrink-0">🪙 1</span>
                                </div>
                                <div class="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between gap-2">
                                    <div class="flex items-center gap-2 min-w-0">
                                        <span class="text-base">🤝</span>
                                        <span class="text-xs font-bold text-white truncate">Escollir parella o equip</span>
                                    </div>
                                    <span class="px-2 py-0.5 rounded-lg bg-amber-950 text-amber-300 font-black text-xs border border-amber-600 shrink-0">🪙 1</span>
                                </div>
                                <div class="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between gap-2">
                                    <div class="flex items-center gap-2 min-w-0">
                                        <span class="text-base">👑</span>
                                        <span class="text-xs font-bold text-white truncate">Títol VIP al Rànquing</span>
                                    </div>
                                    <span class="px-2 py-0.5 rounded-lg bg-amber-950 text-amber-300 font-black text-xs border border-amber-600 shrink-0">🪙 2</span>
                                </div>
                                <div class="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between gap-2">
                                    <div class="flex items-center gap-2 min-w-0">
                                        <span class="text-base">📈</span>
                                        <span class="text-xs font-bold text-white truncate">+1 punt en una pràctica</span>
                                    </div>
                                    <span class="px-2 py-0.5 rounded-lg bg-amber-950 text-amber-300 font-black text-xs border border-amber-600 shrink-0">🪙 2</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        if (pasNum === 7) {
            return `
                <div class="mt-4 p-4 rounded-2xl bg-slate-950 border border-rose-700/50 shadow-inner space-y-3">
                    <div class="text-[10px] font-black text-rose-300 uppercase tracking-wider">🛡️ Resum del Reglament de Convivència (sempre visible al peu de la Vitrina):</div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[11px]">
                        <div class="p-3 rounded-xl bg-amber-950/30 border border-amber-600/40">
                            <span class="font-black text-amber-300 block mb-1">🟡 Progressives (5 avisos → 14 dies bloqueig)</span>
                            <ul class="text-slate-300 space-y-0.5 text-[10px]">
                                <li>• <strong>El Pesat / Fora de Joc / Trencacables:</strong> -10 XP/avís (-50 XP)</li>
                                <li>• <strong>Mòbilmaníac:</strong> -20 XP/avís (-100 XP)</li>
                            </ul>
                        </div>
                        <div class="p-3 rounded-xl bg-rose-950/40 border border-rose-600/50">
                            <span class="font-black text-rose-300 block mb-1">🔴 Directes (Aplicació immediata)</span>
                            <ul class="text-slate-300 space-y-0.5 text-[10px]">
                                <li>• <strong>Absent / Escapista / El Fotocòpia:</strong> -50 XP (🔒 7 dies)</li>
                                <li>• <strong>El Troll (falta greu):</strong> -100 XP (🔒 TOT EL CURS)</li>
                            </ul>
                        </div>
                    </div>
                    <div class="text-[10px] text-rose-200/90 bg-rose-950/40 border border-rose-700/40 rounded-xl px-3 py-2 font-bold">
                        🛍️ Mentre tingues una sanció activa, les teues CiberCoins no es perden però la <strong>Tenda de Recompenses queda congelada</strong> fins que finalitze el bloqueig.
                    </div>
                </div>
            `;
        }

        return '';
    };

    const renderStepBody = (p) => {
        if (Array.isArray(p.punts) && p.punts.length > 0) {
            return `
                ${p.resum ? `<p class="text-xs sm:text-sm text-slate-300 font-medium mb-3">${p.resum}</p>` : ''}
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    ${p.punts.map(pt => `
                        <div class="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/90">
                            <span class="text-base shrink-0 leading-tight mt-0.5">${pt.icon || '•'}</span>
                            <div class="text-xs text-slate-300 leading-snug">
                                <strong class="text-white">${pt.clau}:</strong> ${pt.text}
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;
        }
        return `<p class="text-xs sm:text-sm text-slate-300 leading-relaxed">${p.desc || ''}</p>`;
    };

    const stationTabsHtml = passos.map((p, idx) => `
        <button type="button" data-tour-tab="${p.pas}" class="tour-step-tab flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer whitespace-nowrap ${idx === 0 ? 'bg-blue-600 text-white border-blue-400 shadow-md' : 'bg-slate-900/90 text-slate-300 border-slate-800 hover:border-slate-600'}">
            <span class="tour-tab-check text-[10px] font-black">${idx === 0 ? '●' : p.pas}</span>
            <span>${p.icon}</span>
            <span>${p.titolCurta || `Estació ${p.pas}`}</span>
        </button>
    `).join('');

    const passosHtml = passos.map((p, idx) => `
        <div class="tour-station-card p-5 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-md ${idx === 0 ? '' : 'hidden'}" data-tour-station="${p.pas}">
            <div class="flex items-start gap-3.5 mb-3">
                <div class="w-11 h-11 rounded-2xl bg-gradient-to-tr ${p.color} text-2xl flex items-center justify-center shrink-0 shadow-lg">
                    ${p.icon}
                </div>
                <div class="flex-1 min-w-0">
                    <span class="text-[10px] font-black uppercase tracking-wider text-slate-400 block">Estació ${p.pas} de ${passos.length}</span>
                    <h4 class="text-base sm:text-lg font-black text-white leading-snug">${p.titol}</h4>
                </div>
            </div>
            ${renderStepBody(p)}
            ${renderVisualMockupForStep(p.pas)}
            <div class="tour-station-footer mt-4 pt-3.5 border-t border-slate-800/80 flex items-center justify-between gap-2">
                <button type="button" data-tour-nav="prev" class="btn-tour-step-nav px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${idx === 0 ? 'invisible pointer-events-none' : 'bg-slate-800/80 hover:bg-slate-700 text-slate-200 border-slate-700'}">
                    ⬅️ Anterior
                </button>
                <span class="text-[11px] font-bold text-slate-400">${p.pas} / ${passos.length}</span>
                ${idx < passos.length - 1 ? `
                    <button type="button" data-tour-nav="next" class="btn-tour-step-nav px-4 py-2 rounded-xl text-xs font-extrabold bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-md transition cursor-pointer">
                        Estació ${p.pas + 1}: ${passos[idx + 1].titolCurta || 'Següent'} ➔
                    </button>
                ` : `
                    <button type="button" id="btn-tour-go-quiz" class="px-4 py-2 rounded-xl text-xs font-extrabold bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white shadow-md transition cursor-pointer">
                        ⚡ Anar al Test Final ↓
                    </button>
                `}
            </div>
        </div>
    `).join('');

    const tourStudentId = (state.currentStudent && state.currentStudent.id) || 'convidat';
    const tourDraftKey = `rdr_tour_quiz_v2_${tourStudentId}`;
    const tourVisitedKey = `rdr_tour_visited_${tourStudentId}`;
    const isDirectTeacherTour = state.isTeacherMode && !state.previewStudent;
    const isPreviewSimTour = state.isPreviewSimulation ? state.isPreviewSimulation() : false;

    const visitedTourSteps = new Set([1]);
    if (isCompleted || isDirectTeacherTour) {
        passos.forEach(p => visitedTourSteps.add(p.pas));
    } else if (!isPreviewSimTour) {
        try {
            const savedVisited = JSON.parse(localStorage.getItem(tourVisitedKey) || '[]');
            if (Array.isArray(savedVisited)) {
                savedVisited.forEach(n => {
                    const num = parseInt(n, 10);
                    if (!isNaN(num) && num >= 1 && num <= passos.length) visitedTourSteps.add(num);
                });
            }
        } catch (e) {}
    }

    const saveVisitedSteps = () => {
        if (isPreviewSimTour) return;
        try {
            localStorage.setItem(tourVisitedKey, JSON.stringify([...visitedTourSteps]));
        } catch (e) {}
    };

    const isQuizUnlockedInitial = visitedTourSteps.size >= passos.length;

    let savedTourAnswers = {};
    try {
        savedTourAnswers = JSON.parse(localStorage.getItem(tourDraftKey) || '{}') || {};
    } catch (e) {
        savedTourAnswers = {};
    }

    const initialAnsweredCount = Object.keys(savedTourAnswers).filter(k => {
        const idx = parseInt(k, 10);
        return !isNaN(idx) && idx >= 0 && idx < quiz.length;
    }).length;

    const quizHtml = quiz.map((q, qIdx) => {
        const savedOpt = savedTourAnswers[qIdx];
        return `
        <div class="p-4 sm:p-5 rounded-2xl bg-slate-900/80 border border-slate-800" data-tour-q="${qIdx}">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <h5 class="text-xs sm:text-sm font-bold text-white leading-snug flex-1 min-w-[200px]">
                    <span class="text-amber-400 font-black mr-1">${qIdx + 1}.</span> ${q.pregunta}
                </h5>
                ${q.estacio ? `
                    <button type="button" data-jump-station="${q.estacio}" class="btn-jump-station text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-slate-800 hover:bg-blue-950 text-slate-300 hover:text-blue-300 border border-slate-700 hover:border-blue-500/60 transition cursor-pointer shrink-0" title="Consultar Estació ${q.estacio} a la guia">
                        📍 ${q.etiqueta || `Estació ${q.estacio}`}
                    </button>
                ` : ''}
            </div>
            <div class="space-y-2">
                ${q.opcions.map((opt, oIdx) => {
                    const isChecked = savedOpt !== undefined && parseInt(savedOpt, 10) === oIdx;
                    return `
                    <label data-tour-opt-label="${qIdx}_${oIdx}" class="tour-opt-label flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition select-none ${isChecked ? 'bg-blue-950/60 border-blue-500 ring-1 ring-blue-500/40' : 'bg-slate-800/80 hover:bg-slate-800 border-slate-700/60'}">
                        <input type="radio" name="tour_quiz_${qIdx}" value="${oIdx}" ${isChecked ? 'checked' : ''} class="mt-0.5 text-blue-500 bg-slate-900 border-slate-700">
                        <span class="text-xs sm:text-sm text-slate-200 font-medium leading-relaxed">${opt.text}</span>
                    </label>
                `;
                }).join('')}
            </div>
            <div class="tour-q-feedback hidden mt-2.5 p-2.5 rounded-xl text-xs font-semibold"></div>
        </div>
    `;
    }).join('');

    main.innerHTML = `
        <div class="max-w-4xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
            <div class="flex items-center justify-between gap-4 mb-6">
                <button id="btn-back-dashboard-tour" class="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700/80 px-3.5 py-2 rounded-xl border border-slate-700 transition">
                    ← Arrere
                </button>
                <div class="flex items-center gap-2">
                    <span class="text-xs font-black text-amber-400 bg-amber-950/60 border border-amber-700/50 px-3 py-1.5 rounded-xl shadow-sm">
                        🏆 +${currentRepte.punts || 25} XP
                    </span>
                    ${isCompleted ? `
                        <span class="text-xs font-extrabold text-emerald-300 bg-emerald-950/60 border border-emerald-700/50 px-3 py-1.5 rounded-xl">
                            ✓ Completat
                        </span>
                    ` : ''}
                </div>
            </div>

            <div class="bg-gradient-to-r from-blue-950/80 via-slate-900 to-indigo-950/70 border border-blue-500/40 rounded-3xl p-6 sm:p-7 mb-6 shadow-xl">
                <div class="flex items-center gap-3 text-xs font-black text-blue-400 uppercase tracking-widest mb-2">
                    <span>${currentBloc.icon}</span> ${currentBloc.titol} • Repte Inicial
                </div>
                <h2 class="text-xl sm:text-3xl font-black text-white mb-2 leading-tight">
                    ${currentRepte.titol}
                </h2>
                <p class="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
                    ${currentRepte.descripcio}
                </p>
            </div>

            <div id="tour-guide-section" class="space-y-4 mb-8">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <h3 class="text-base sm:text-lg font-black text-white flex items-center gap-2">
                        <span>🗺️</span> Guia Ràpida (${passos.length} Estacions)
                    </h3>
                    <div class="flex items-center gap-2">
                        <span id="tour-visited-badge" class="text-[11px] font-bold px-2.5 py-1 rounded-lg border ${isQuizUnlockedInitial ? 'bg-emerald-950/70 border-emerald-500/50 text-emerald-300' : 'bg-slate-900 border-slate-800 text-slate-300'}">
                            ${isQuizUnlockedInitial ? '✓ ' : ''}${visitedTourSteps.size} / ${passos.length} visitades
                        </span>
                        <button type="button" id="btn-toggle-tour-all" class="${isQuizUnlockedInitial ? '' : 'hidden '}text-xs font-bold px-3 py-1.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700 transition cursor-pointer">
                            📋 Veure totes
                        </button>
                    </div>
                </div>

                <!-- Barra de pestanyes de les 7 estacions -->
                <div id="tour-tabs-bar" class="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
                    ${stationTabsHtml}
                </div>

                <div class="space-y-5">
                    ${passosHtml}
                </div>
            </div>

            <!-- Avís de bloqueig del Test fins a visitar les 7 estacions -->
            <div id="tour-quiz-locked" class="${isQuizUnlockedInitial ? 'hidden ' : ''}rounded-3xl bg-slate-900/85 border-2 border-dashed border-slate-700 p-6 sm:p-7 text-center shadow-lg mb-8">
                <div class="w-14 h-14 mx-auto mb-3 rounded-2xl bg-slate-950 border border-slate-700 flex items-center justify-center text-3xl shadow-inner">
                    🔒
                </div>
                <h3 class="text-base sm:text-lg font-black text-white mb-1">
                    Test Final Bloquejat (${quiz.length} Preguntes)
                </h3>
                <p class="text-xs sm:text-sm text-slate-400 max-w-md mx-auto mb-4">
                    Recorre les <strong class="text-slate-200">${passos.length} estacions de la guia</strong> per desbloquejar automàticament el test i guanyar <strong class="text-amber-400">+${currentRepte.punts || 25} XP</strong>!
                </p>
                <div class="max-w-sm mx-auto mb-3">
                    <div class="w-full bg-slate-950 rounded-full h-2 border border-slate-800 overflow-hidden">
                        <div id="tour-lock-bar" class="bg-gradient-to-r from-blue-500 via-indigo-400 to-emerald-400 h-2 rounded-full transition-all duration-300" style="width: ${Math.round((visitedTourSteps.size / passos.length) * 100)}%"></div>
                    </div>
                    <span id="tour-lock-progress-text" class="text-[11px] font-bold text-blue-300 block mt-1.5">
                        Has visitat ${visitedTourSteps.size} de ${passos.length} estacions
                    </span>
                </div>
                <div id="tour-missing-stations" class="flex flex-wrap items-center justify-center gap-1.5 mt-3"></div>
            </div>

            <div id="tour-quiz-section" class="${isQuizUnlockedInitial ? '' : 'hidden '}rounded-3xl bg-slate-900/90 border border-blue-500/40 p-5 sm:p-7 shadow-xl mb-8 animate-fade-in">
                <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div class="flex items-center gap-2.5">
                        <span class="text-2xl">⚡</span>
                        <h3 class="text-base sm:text-lg font-black text-white">Test Complet de la Plataforma (${quiz.length} Preguntes)</h3>
                    </div>
                    <span id="tour-answered-counter" class="text-xs font-black px-3 py-1 rounded-full bg-blue-950/80 border border-blue-500/50 text-blue-300">
                        ${initialAnsweredCount} / ${quiz.length} respostes
                    </span>
                </div>
                <p class="text-xs text-blue-300 font-medium mb-5">
                    Demostra que coneixes tots els racons de la web per guanyar <strong>+${currentRepte.punts || 25} XP</strong>. Si dubtes en alguna pregunta, clica la seua etiqueta 📍 per consultar l'estació!
                </p>
                <div class="space-y-4 mb-5">
                    ${quizHtml}
                </div>
                <div id="tour-submit-summary" class="hidden mb-4 p-3.5 rounded-xl text-xs font-bold"></div>
                <button type="button" id="btn-submit-tour" class="w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-extrabold text-sm py-3.5 rounded-xl shadow-lg transition cursor-pointer">
                    Verificar i Guanyar +${currentRepte.punts || 25} XP ➔
                </button>
            </div>
        </div>
    `;

    document.getElementById('btn-back-dashboard-tour')?.addEventListener('click', () => {
        sound.playClick();
        state.goBack();
    });

    // Navegació interactiva pas a pas per les 7 estacions (el test es desbloqueja en visitar les 7)
    let activeTourStep = 1;
    let showAllTourSteps = false;
    let quizUnlockedNow = isQuizUnlockedInitial;

    const getFirstMissingStation = () => {
        for (const p of passos) {
            if (!visitedTourSteps.has(p.pas)) return p;
        }
        return null;
    };

    const updateTourGuideUI = (scrollToGuide = false) => {
        const cards = main.querySelectorAll('.tour-station-card');
        const tabs = main.querySelectorAll('.tour-step-tab');
        const toggleBtn = document.getElementById('btn-toggle-tour-all');
        const visitedBadge = document.getElementById('tour-visited-badge');
        const quizLockedEl = document.getElementById('tour-quiz-locked');
        const quizSectionEl = document.getElementById('tour-quiz-section');
        const lockBarEl = document.getElementById('tour-lock-bar');
        const lockTextEl = document.getElementById('tour-lock-progress-text');
        const missingWrapEl = document.getElementById('tour-missing-stations');
        const goQuizBtn = document.getElementById('btn-tour-go-quiz');

        saveVisitedSteps();

        const allVisited = visitedTourSteps.size >= passos.length;
        if (allVisited && !quizUnlockedNow) {
            quizUnlockedNow = true;
            sound.playSuccess();
        }

        cards.forEach(card => {
            const stNum = parseInt(card.getAttribute('data-tour-station'), 10);
            const footer = card.querySelector('.tour-station-footer');
            if (showAllTourSteps && allVisited) {
                card.classList.remove('hidden');
                if (footer) footer.classList.add('hidden');
            } else {
                if (stNum === activeTourStep) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
                if (footer) footer.classList.remove('hidden');
            }
        });

        tabs.forEach(tab => {
            const stNum = parseInt(tab.getAttribute('data-tour-tab'), 10);
            const isAct = !(showAllTourSteps && allVisited) && stNum === activeTourStep;
            const isVis = visitedTourSteps.has(stNum);
            const chk = tab.querySelector('.tour-tab-check');

            if (isAct) {
                tab.className = 'tour-step-tab flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer whitespace-nowrap bg-blue-600 text-white border-blue-400 shadow-md';
                if (chk) chk.textContent = '●';
            } else if (isVis) {
                tab.className = 'tour-step-tab flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer whitespace-nowrap bg-emerald-950/60 text-emerald-300 border-emerald-700/60 hover:border-emerald-500';
                if (chk) chk.textContent = '✓';
            } else {
                tab.className = 'tour-step-tab flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer whitespace-nowrap bg-slate-900/90 text-slate-300 border-slate-800 hover:border-slate-600';
                if (chk) chk.textContent = String(stNum);
            }
        });

        if (toggleBtn) {
            if (allVisited) {
                toggleBtn.classList.remove('hidden');
                toggleBtn.textContent = showAllTourSteps ? '📖 Mode pas a pas' : '📋 Veure totes';
            } else {
                toggleBtn.classList.add('hidden');
            }
        }

        if (visitedBadge) {
            visitedBadge.textContent = `${allVisited ? '✓ ' : ''}${visitedTourSteps.size} / ${passos.length} visitades`;
            visitedBadge.className = allVisited
                ? 'text-[11px] font-bold px-2.5 py-1 rounded-lg border bg-emerald-950/70 border-emerald-500/50 text-emerald-300'
                : 'text-[11px] font-bold px-2.5 py-1 rounded-lg border bg-slate-900 border-slate-800 text-slate-300';
        }

        if (allVisited) {
            if (quizLockedEl) quizLockedEl.classList.add('hidden');
            if (quizSectionEl) quizSectionEl.classList.remove('hidden');
            if (goQuizBtn) {
                goQuizBtn.textContent = '⚡ Començar el Test Final ↓';
                goQuizBtn.className = 'px-4 py-2 rounded-xl text-xs font-extrabold bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white shadow-md transition cursor-pointer';
            }
        } else {
            if (quizLockedEl) quizLockedEl.classList.remove('hidden');
            if (quizSectionEl) quizSectionEl.classList.add('hidden');
            const pct = Math.round((visitedTourSteps.size / passos.length) * 100);
            if (lockBarEl) lockBarEl.style.width = `${pct}%`;
            if (lockTextEl) lockTextEl.textContent = `Has visitat ${visitedTourSteps.size} de ${passos.length} estacions`;

            const missingList = passos.filter(p => !visitedTourSteps.has(p.pas));
            if (missingWrapEl) {
                missingWrapEl.innerHTML = missingList.map(p => `
                    <button type="button" data-missing-station="${p.pas}" class="btn-missing-station px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-blue-900/70 text-slate-300 hover:text-white border border-slate-700 hover:border-blue-500 text-[11px] font-bold transition cursor-pointer">
                        ${p.icon} Falta Estació ${p.pas}: ${p.titolCurta || ''}
                    </button>
                `).join('');
                missingWrapEl.querySelectorAll('.btn-missing-station').forEach(btn => {
                    btn.addEventListener('click', () => {
                        const target = parseInt(btn.getAttribute('data-missing-station'), 10);
                        if (isNaN(target)) return;
                        sound.playClick();
                        showAllTourSteps = false;
                        activeTourStep = target;
                        visitedTourSteps.add(target);
                        updateTourGuideUI(true);
                    });
                });
            }

            const firstMissing = missingList[0];
            if (goQuizBtn && firstMissing) {
                goQuizBtn.textContent = `🔎 Falta Estació ${firstMissing.pas}: ${firstMissing.titolCurta || ''} ➔`;
                goQuizBtn.className = 'px-4 py-2 rounded-xl text-xs font-extrabold bg-gradient-to-r from-amber-600 to-orange-500 hover:from-amber-500 hover:to-orange-400 text-white shadow-md transition cursor-pointer';
            }
        }

        if (scrollToGuide) {
            document.getElementById('tour-guide-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    // Sincronitzar estat inicial (pestanyes, estacions pendents i botó de l'Estació 7)
    updateTourGuideUI(false);

    main.querySelectorAll('.tour-step-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            const targetStep = parseInt(tab.getAttribute('data-tour-tab'), 10);
            if (isNaN(targetStep)) return;
            sound.playClick();
            showAllTourSteps = false;
            activeTourStep = targetStep;
            visitedTourSteps.add(targetStep);
            updateTourGuideUI(false);
        });
    });

    main.querySelectorAll('.btn-tour-step-nav').forEach(btn => {
        btn.addEventListener('click', () => {
            const dir = btn.getAttribute('data-tour-nav');
            const nextStep = dir === 'prev' ? Math.max(1, activeTourStep - 1) : Math.min(passos.length, activeTourStep + 1);
            sound.playClick();
            showAllTourSteps = false;
            activeTourStep = nextStep;
            visitedTourSteps.add(nextStep);
            updateTourGuideUI(true);
        });
    });

    document.getElementById('btn-toggle-tour-all')?.addEventListener('click', () => {
        if (visitedTourSteps.size < passos.length) return;
        sound.playClick();
        showAllTourSteps = !showAllTourSteps;
        updateTourGuideUI(false);
    });

    document.getElementById('btn-tour-go-quiz')?.addEventListener('click', () => {
        sound.playClick();
        const missing = getFirstMissingStation();
        if (missing) {
            showAllTourSteps = false;
            activeTourStep = missing.pas;
            visitedTourSteps.add(missing.pas);
            updateTourGuideUI(true);
            return;
        }
        document.getElementById('tour-quiz-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    main.querySelectorAll('.btn-jump-station').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetStep = parseInt(btn.getAttribute('data-jump-station'), 10);
            if (isNaN(targetStep)) return;
            sound.playClick();
            showAllTourSteps = false;
            activeTourStep = targetStep;
            visitedTourSteps.add(targetStep);
            updateTourGuideUI(true);
        });
    });

    // Inicialitzar la Mini Activitat Interactiva de Relacionar de la Barra Superior
    function initMatchActivity() {
        const colItems = document.getElementById('match-col-items');
        const colDefs = document.getElementById('match-col-defs');
        const counterEl = document.getElementById('match-counter');
        const successBanner = document.getElementById('match-success-banner');
        if (!colItems || !colDefs) return;

        const MATCH_DATA = [
            { id: 'logo', text: '⚡ Logotip / Inici', def: 'Tornar al Tauler principal en 1 sol clic' },
            { id: 'missio', text: '🗺️ Reptes', def: 'Accedir al mapa del curs i als 5 Blocs de treball' },
            { id: 'meca', text: '⌨️ Gimnàs', def: 'Espai de teclat per a practicar (en acabar la faena)' },
            { id: 'ranquing', text: '🏆 Rànquing', def: 'Consultar les posicions i punts XP de tota la classe' },
            { id: 'vitrina', text: '🏅 Vitrina', def: 'Àlbum amb totes les medalles i trofeus del curs' },
            { id: 'nivell', text: '👑 Emblema N1-N12', def: 'Mostra el teu rang i veterania d\'experiència actual' },
            { id: 'destacada', text: '⭐ Insígnia Destacada', def: 'La medalla pública que tries lluir davant de tothom' },
            { id: 'tenda', text: '🪙 Tenda', def: 'Bescanviar CiberCoins per privilegis d\'aula' },
            { id: 'alies', text: '🔒 Àlies i Grup', def: 'La teua identitat protegida (mai el teu nom real)' }
        ];

        let selectedItemId = null;
        let matchedIds = [];

        // Generar columna elements
        colItems.innerHTML = MATCH_DATA.map(item => `
            <button type="button" data-match-item="${item.id}" class="btn-match-item w-full p-2.5 rounded-xl bg-slate-800/90 hover:bg-slate-700/90 border border-slate-700 text-left text-xs font-bold text-white transition flex items-center justify-between cursor-pointer">
                <span>${item.text}</span>
                <span class="text-xs text-slate-500 font-normal">➔</span>
            </button>
        `).join('');

        // Definicions barrejades
        const shuffledDefs = [...MATCH_DATA].sort(() => Math.random() - 0.5);
        colDefs.innerHTML = shuffledDefs.map(def => `
            <button type="button" data-match-def="${def.id}" class="btn-match-def w-full p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/80 text-left text-xs font-medium text-slate-200 transition cursor-pointer">
                ${def.def}
            </button>
        `).join('');

        const updateCounter = () => {
            if (counterEl) {
                counterEl.textContent = `${matchedIds.length} / ${MATCH_DATA.length} Parelles`;
                if (matchedIds.length === MATCH_DATA.length) {
                    counterEl.className = 'text-xs font-black px-3 py-1 rounded-full bg-emerald-600 text-white shadow-md';
                    if (successBanner) successBanner.classList.remove('hidden');
                    sound.playBadge();
                }
            }
        };

        const itemButtons = colItems.querySelectorAll('.btn-match-item');
        const defButtons = colDefs.querySelectorAll('.btn-match-def');

        itemButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-match-item');
                if (matchedIds.includes(id)) return;

                selectedItemId = id;
                sound.playClick();

                itemButtons.forEach(b => {
                    if (!matchedIds.includes(b.getAttribute('data-match-item'))) {
                        b.classList.remove('ring-2', 'ring-blue-400', 'bg-blue-950', 'border-blue-400');
                    }
                });

                btn.classList.add('ring-2', 'ring-blue-400', 'bg-blue-950', 'border-blue-400');
            });
        });

        defButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-match-def');
                if (matchedIds.includes(id)) return;

                if (!selectedItemId) {
                    sound.playError();
                    btn.classList.add('animate-shake');
                    setTimeout(() => btn.classList.remove('animate-shake'), 400);
                    return;
                }

                if (selectedItemId === id) {
                    // Acert!
                    sound.playSuccess();
                    matchedIds.push(id);

                    const matchedItemBtn = colItems.querySelector(`[data-match-item="${id}"]`);
                    if (matchedItemBtn) {
                        matchedItemBtn.className = 'btn-match-item w-full p-2.5 rounded-xl bg-emerald-950/80 border border-emerald-500 text-emerald-200 text-xs font-black pointer-events-none flex items-center justify-between shadow-sm';
                        matchedItemBtn.innerHTML = `<span>${matchedItemBtn.querySelector('span')?.textContent || ''}</span> <span>✓</span>`;
                    }

                    btn.className = 'btn-match-def w-full p-2.5 rounded-xl bg-emerald-950/80 border border-emerald-500 text-emerald-200 text-xs font-bold pointer-events-none shadow-sm';
                    btn.innerHTML = `✓ ${btn.textContent}`;

                    selectedItemId = null;
                    updateCounter();
                } else {
                    // Fallada
                    sound.playError();
                    btn.classList.add('bg-rose-950/80', 'border-rose-600', 'text-rose-200');
                    setTimeout(() => {
                        btn.classList.remove('bg-rose-950/80', 'border-rose-600', 'text-rose-200');
                    }, 600);
                }
            });
        });
    }

    initMatchActivity();

    // Guardar respostes del Tour immediatament per a evitar que qualsevol sincronització en segon pla les esborre
    document.querySelectorAll('input[name^="tour_quiz_"]').forEach(radio => {
        radio.addEventListener('change', () => {
            const qIdx = parseInt(radio.name.replace('tour_quiz_', ''), 10);
            const oIdx = parseInt(radio.value, 10);
            if (isNaN(qIdx) || isNaN(oIdx)) return;
            savedTourAnswers[qIdx] = oIdx;
            try {
                localStorage.setItem(tourDraftKey, JSON.stringify(savedTourAnswers));
            } catch (e) {}

            // Ressaltar visualment l'opció triada
            const qBox = document.querySelector(`[data-tour-q="${qIdx}"]`);
            if (qBox) {
                qBox.querySelectorAll('.tour-opt-label').forEach(lbl => {
                    lbl.classList.remove('bg-blue-950/60', 'border-blue-500', 'ring-1', 'ring-blue-500/40');
                    lbl.classList.add('bg-slate-800/80', 'border-slate-700/60');
                });
                const activeLbl = qBox.querySelector(`[data-tour-opt-label="${qIdx}_${oIdx}"]`);
                if (activeLbl) {
                    activeLbl.classList.remove('bg-slate-800/80', 'border-slate-700/60');
                    activeLbl.classList.add('bg-blue-950/60', 'border-blue-500', 'ring-1', 'ring-blue-500/40');
                }
                const fb = qBox.querySelector('.tour-q-feedback');
                if (fb) fb.classList.add('hidden');
            }
            const summaryEl = document.getElementById('tour-submit-summary');
            if (summaryEl) summaryEl.classList.add('hidden');

            const counterBadge = document.getElementById('tour-answered-counter');
            if (counterBadge) {
                const answeredNow = Object.keys(savedTourAnswers).filter(k => {
                    const idx = parseInt(k, 10);
                    return !isNaN(idx) && idx >= 0 && idx < quiz.length;
                }).length;
                counterBadge.textContent = `${answeredNow} / ${quiz.length} respostes`;
                if (answeredNow === quiz.length) {
                    counterBadge.className = 'text-xs font-black px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/60 text-emerald-300';
                }
            }
        });
    });

    document.getElementById('btn-submit-tour')?.addEventListener('click', () => {
        let allCorrect = true;
        let unansweredCount = 0;
        let correctCount = 0;
        let firstProblemEl = null;

        quiz.forEach((q, qIdx) => {
            const qBox = document.querySelector(`[data-tour-q="${qIdx}"]`);
            const selected = document.querySelector(`input[name="tour_quiz_${qIdx}"]:checked`);
            let optIdx = selected ? parseInt(selected.value, 10) : NaN;
            if (isNaN(optIdx) && savedTourAnswers[qIdx] !== undefined) {
                optIdx = parseInt(savedTourAnswers[qIdx], 10);
            }
            const fb = qBox ? qBox.querySelector('.tour-q-feedback') : null;

            if (isNaN(optIdx)) {
                unansweredCount++;
                if (!firstProblemEl) firstProblemEl = qBox;
                if (fb) {
                    fb.className = 'tour-q-feedback mt-2.5 p-2.5 rounded-xl text-xs font-semibold bg-rose-950/60 border border-rose-700/60 text-rose-300';
                    fb.textContent = '⚠️ Cal seleccionar una resposta!';
                    fb.classList.remove('hidden');
                }
                return;
            }
            const opt = q.opcions[optIdx];
            if (opt && opt.correcta) {
                correctCount++;
                if (fb) {
                    fb.className = 'tour-q-feedback mt-2.5 p-2.5 rounded-xl text-xs font-semibold bg-emerald-950/60 border border-emerald-700/60 text-emerald-300';
                    fb.textContent = `✓ Correcte! ${opt.explicacio || ''}`;
                    fb.classList.remove('hidden');
                }
            } else {
                allCorrect = false;
                if (!firstProblemEl) firstProblemEl = qBox;
                if (fb) {
                    fb.className = 'tour-q-feedback mt-2.5 p-2.5 rounded-xl text-xs font-semibold bg-amber-950/60 border border-amber-700/60 text-amber-300';
                    fb.textContent = `✖ Revisa-ho: ${opt ? opt.explicacio : ''}`;
                    fb.classList.remove('hidden');
                }
            }
        });

        const summaryEl = document.getElementById('tour-submit-summary');

        if (unansweredCount > 0) {
            sound.playError();
            if (summaryEl) {
                summaryEl.className = 'mb-4 p-3.5 rounded-xl text-xs font-bold bg-rose-950/70 border border-rose-600/70 text-rose-200';
                summaryEl.textContent = `⚠️ Et falten ${unansweredCount} ${unansweredCount === 1 ? 'pregunta' : 'preguntes'} per respondre. Revisa les marcades en roig!`;
                summaryEl.classList.remove('hidden');
            }
            if (firstProblemEl) firstProblemEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            return;
        }

        if (allCorrect) {
            try { localStorage.removeItem(tourDraftKey); } catch (e) {}
            sound.playLevelUp();
            state.completeRepte(currentBloc.id, currentRepte.id, currentRepte.punts || 25, { nota: 10, encerts: quiz.length, total: quiz.length });
            const isEscapeOpen = state.isRepteUnlocked('B1_FINAL');

            const container = document.getElementById('modal-container');
            if (container) {
                container.innerHTML = `
                    <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fade-in">
                        <div class="bg-slate-900 border border-blue-500/60 rounded-3xl max-w-sm w-full p-6 text-center shadow-2xl relative text-slate-100">
                            <div class="w-16 h-16 mx-auto mb-3 bg-gradient-to-tr from-blue-500 to-cyan-400 rounded-2xl flex items-center justify-center text-3xl shadow-lg shadow-blue-500/30">
                                🚀
                            </div>
                            <h3 class="text-xl font-black text-white">Tour Superat amb Èxit!</h3>
                            <div class="my-3 p-3 rounded-2xl bg-blue-950/60 border border-blue-800">
                                <span class="text-xs text-blue-300 block mb-0.5">Has guanyat:</span>
                                <span class="text-2xl font-black text-amber-400">+${currentRepte.punts || 25} XP</span>
                            </div>
                            <p class="text-xs text-slate-300 mb-5 leading-relaxed">
                                ${isEscapeOpen
                                    ? 'Ja coneixes a la perfecció totes les eines de la plataforma. Ara estàs a punt per a l\'Escape Room!'
                                    : 'Ja coneixes a la perfecció totes les eines de la plataforma. Torna al Tauler per a consultar les teues medalles i el progrés!'}
                            </p>
                            <div class="space-y-2">
                                ${isEscapeOpen ? `
                                    <button id="btn-modal-to-escape" class="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white font-extrabold text-xs py-3.5 rounded-xl shadow-lg transition">
                                        🚀 Anar a l'Escape Room (+50 XP) ➔
                                    </button>
                                ` : ''}
                                <button id="btn-modal-to-dashboard" class="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs py-2.5 rounded-xl transition">
                                    Tornar al Tauler
                                </button>
                            </div>
                        </div>
                    </div>
                `;
                document.getElementById('btn-modal-to-escape')?.addEventListener('click', () => {
                    container.innerHTML = '';
                    state.setView('repte', 'B1_FINAL');
                });
                document.getElementById('btn-modal-to-dashboard')?.addEventListener('click', () => {
                    container.innerHTML = '';
                    state.setView('dashboard');
                });
            }
        } else {
            sound.playError();
            if (summaryEl) {
                summaryEl.className = 'mb-4 p-3.5 rounded-xl text-xs font-bold bg-amber-950/70 border border-amber-600/70 text-amber-200';
                summaryEl.textContent = `⚠️ Has encertat ${correctCount} de ${quiz.length} preguntes. Revisa les marcades en groc i torna a polsar el botó!`;
                summaryEl.classList.remove('hidden');
            }
            if (firstProblemEl) firstProblemEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    });
}

// =========================================================================
// RENDERITZADOR D'ESCAPE ROOM DIGITAL (B1_FINAL)
// =========================================================================
function renderEscapeRoom(main, currentBloc, currentRepte) {
    const student = state.currentStudent;
    const studentId = student ? student.id : 'convidat';
    const progress = student && state.progress[student.id] && state.progress[student.id][currentRepte.id];
    const isCompleted = progress && progress.completat;

    const maxPhaseKey = `rdr_escape_max_${studentId}`;
    let maxPhase = isCompleted ? 4 : parseInt(localStorage.getItem(maxPhaseKey) || '1', 10);
    const activePhaseKey = `rdr_escape_active_${studentId}`;
    let activePhase = parseInt(localStorage.getItem(activePhaseKey) || maxPhase.toString(), 10);
    if (activePhase > maxPhase) activePhase = maxPhase;

    // Fases de l'escape room
    const fases = currentRepte.fases || [];
    const f1Data = fases[0] || {};
    const f2Data = fases[1] || {};
    const f3Data = fases[2] || {};
    const f4Data = fases[3] || {};

    // Sopa de Lletres (Fase 1)
    const sopaKey = `rdr_escape_sopa_${studentId}`;
    let foundWords = [];
    try { foundWords = JSON.parse(localStorage.getItem(sopaKey) || '[]'); } catch(e) {}

    const WORD_COORDS = {
        'NETIQUETA': [[0,0],[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[0,7],[0,8]],
        'OUTLOOK':   [[1,0],[2,0],[3,0],[4,0],[5,0],[6,0],[7,0]],
        'AVATAR':    [[2,2],[2,3],[2,4],[2,5],[2,6],[2,7]],
        'AULES':     [[4,3],[4,4],[4,5],[4,6],[4,7]],
        'ALIES':     [[6,3],[6,4],[6,5],[6,6],[6,7]],
        'ONEDRIVE':  [[8,1],[8,2],[8,3],[8,4],[8,5],[8,6],[8,7],[8,8]]
    };

    // Construcció de pestanyes de fases
    const phaseTabs = [
        { num: 1, titol: 'Sopa de Lletres', icon: '🧩' },
        { num: 2, titol: 'OneDrive & Word', icon: '📁' },
        { num: 3, titol: 'Classificador', icon: '⚡' },
        { num: 4, titol: 'Test Final', icon: '🎯' }
    ];

    const phaseTabsHtml = phaseTabs.map(pt => {
        const isUnlocked = pt.num <= maxPhase;
        const isActive = pt.num === activePhase;
        const isDone = pt.num < maxPhase || (pt.num === 4 && isCompleted);

        let style = 'bg-slate-900/60 border-slate-800 text-slate-500 opacity-60 cursor-not-allowed';
        if (isActive) {
            style = 'bg-amber-500/20 border-amber-500/80 text-amber-300 font-black shadow-lg shadow-amber-950/40 ring-1 ring-amber-400';
        } else if (isDone) {
            style = 'bg-emerald-950/40 border-emerald-600/50 text-emerald-300 font-bold hover:bg-emerald-900/40 cursor-pointer';
        } else if (isUnlocked) {
            style = 'bg-slate-800/80 border-slate-700 text-slate-300 font-bold hover:bg-slate-700 cursor-pointer';
        }

        return `
            <button data-phase-target="${pt.num}" class="btn-escape-phase-tab flex-1 py-3 px-3 rounded-2xl border text-center transition flex flex-col items-center justify-center gap-1 min-w-[120px] ${style}" ${isUnlocked ? '' : 'disabled'}>
                <div class="flex items-center gap-1.5 text-xs">
                    <span>${pt.icon}</span>
                    <span class="uppercase tracking-wider">Fase ${pt.num}</span>
                    ${isDone ? '<span class="text-emerald-400 text-[10px]">✓</span>' : (!isUnlocked ? '<span class="text-[10px]">🔒</span>' : '')}
                </div>
                <span class="text-[11px] truncate max-w-full">${pt.titol}</span>
            </button>
        `;
    }).join('');

    // RENDER DE CADA FASE
    let phaseContentHtml = '';

    // --- FASE 1: SOPA DE LLETRES ---
    if (activePhase === 1) {
        const grid = f1Data.graella || [];
        const isCellInFoundWord = (r, c) => {
            for (const w of foundWords) {
                const coords = WORD_COORDS[w];
                if (coords && coords.some(([cr, cc]) => cr === r && cc === c)) return true;
            }
            return false;
        };

        const gridCellsHtml = grid.map((row, r) => 
            row.map((letter, c) => {
                const inFound = isCellInFoundWord(r, c);
                return `
                    <button data-sopa-r="${r}" data-sopa-c="${c}" data-letter="${letter}" class="btn-sopa-cell w-8 h-8 sm:w-10 sm:h-10 text-xs sm:text-sm font-black rounded-xl border flex items-center justify-center transition-all select-none ${inFound ? 'bg-emerald-500 border-emerald-400 text-white shadow-md shadow-emerald-500/30' : 'bg-slate-900/90 border-slate-800 text-slate-200 hover:bg-slate-800 hover:border-blue-500/60'}">
                        ${letter}
                    </button>
                `;
            }).join('')
        ).join('');

        const pistesHtml = (f1Data.paraules || []).map(p => {
            const found = foundWords.includes(p.paraula);
            return `
                <div class="p-3.5 rounded-xl border transition ${found ? 'bg-emerald-950/40 border-emerald-600/60 text-emerald-200' : 'bg-slate-900/80 border-slate-800 text-slate-300'}">
                    <div class="flex items-center justify-between gap-2 mb-1">
                        <span class="text-xs font-black ${found ? 'line-through text-emerald-400' : 'text-amber-400'}">
                            ${found ? '✓ ' + p.paraula : '❓ ??? (' + p.paraula.length + ' lletres)'}
                        </span>
                        ${found ? '<span class="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-emerald-900/80 border border-emerald-500/50 text-emerald-300">Desxifrada</span>' : '<span class="text-[10px] font-bold text-slate-500">Pendent</span>'}
                    </div>
                    <p class="text-xs text-slate-300 leading-relaxed">${p.pista}</p>
                </div>
            `;
        }).join('');

        const allF1Done = foundWords.length >= 6;

        phaseContentHtml = `
            <div class="p-6 sm:p-7 rounded-3xl bg-slate-900/90 border border-amber-500/40 shadow-xl">
                <div class="flex items-center justify-between gap-3 mb-3 border-b border-slate-800 pb-3">
                    <div class="flex items-center gap-2.5">
                        <span class="text-2xl">🧩</span>
                        <div>
                            <h3 class="text-base sm:text-lg font-black text-white">${f1Data.titol}</h3>
                            <p class="text-xs text-slate-400">Troba les paraules a la sopa fent clic a la primera lletra i després a l'última lletra (en horitzontal o vertical).</p>
                        </div>
                    </div>
                    <span id="sopa-counter" class="text-xs font-black px-3 py-1.5 rounded-xl ${allF1Done ? 'bg-emerald-950 border border-emerald-600 text-emerald-300' : 'bg-slate-800 border border-slate-700 text-amber-400'}">
                        ${foundWords.length} / 6 trobades
                    </span>
                </div>

                <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mt-4">
                    <!-- Graella interactiva -->
                    <div class="lg:col-span-7 flex flex-col items-center">
                        <div id="sopa-grid" class="grid grid-cols-10 gap-1 sm:gap-1.5 p-3 rounded-2xl bg-slate-950 border border-slate-800 shadow-inner max-w-full overflow-x-auto">
                            ${gridCellsHtml}
                        </div>
                        <div id="sopa-status" class="mt-3 text-xs font-semibold text-slate-400 text-center min-h-[20px]">
                            ${allF1Done ? '🎉 Totes les paraules trobades! Pots continuar a la Fase 2.' : 'Clica a la primera lletra i després a l\'última lletra d\'una paraula.'}
                        </div>
                    </div>

                    <!-- Definicions / Pistes -->
                    <div class="lg:col-span-5 space-y-2.5">
                        <span class="text-xs font-black uppercase tracking-wider text-slate-400 block mb-1">📖 Definicions a Desxifrar:</span>
                        ${pistesHtml}
                    </div>
                </div>

                ${allF1Done ? `
                    <div class="mt-8 pt-5 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 bg-emerald-950/30 border border-emerald-600/40 p-4 rounded-2xl">
                        <div class="flex items-center gap-3">
                            <span class="text-3xl">🔓</span>
                            <div>
                                <h4 class="text-sm font-black text-emerald-300">Fase 1 Superada amb Èxit!</h4>
                                <p class="text-xs text-slate-300">Has trobat tots els conceptes clau del Bloc 1. El cadenat de la Fase 2 s'ha obert.</p>
                            </div>
                        </div>
                        <button id="btn-next-phase-1" class="px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-extrabold text-xs shadow-lg transition">
                            Avançar a la Fase 2 (OneDrive i Word) ➔
                        </button>
                    </div>
                ` : ''}
            </div>
        `;
    }

    // --- FASE 2: ONEDRIVE I WORD ---
    else if (activePhase === 2) {
        // Estat arbre
        const treeKey = `rdr_escape_tree_${studentId}`;
        let currentTree = [];
        try { currentTree = JSON.parse(localStorage.getItem(treeKey) || '[]'); } catch(e) {}
        const isTreeDone = currentTree.length === 4 && JSON.stringify(currentTree) === JSON.stringify(['arrel', 'curs', 'materia', 'fitxer']);

        const treeElements = f2Data.arbreCarpetes?.elementsMesclats || [];
        const treeButtonsHtml = treeElements.map(el => {
            const isPicked = currentTree.includes(el.id);
            return `
                <button data-tree-id="${el.id}" class="btn-tree-pick p-3 rounded-xl border text-xs sm:text-sm font-bold transition flex items-center justify-between gap-2 ${isPicked ? 'bg-slate-900 border-slate-800 text-slate-500 opacity-40 cursor-not-allowed' : 'bg-slate-800/90 hover:bg-slate-700 border-slate-700 text-slate-200 cursor-pointer shadow-sm'}" ${isPicked ? 'disabled' : ''}>
                    <span>${el.text}</span>
                    <span class="text-xs opacity-60">➕</span>
                </button>
            `;
        }).join('');

        const treeSlotsHtml = currentTree.map((id, idx) => {
            const found = treeElements.find(e => e.id === id);
            return `
                <div class="flex items-center gap-2 p-2.5 rounded-xl bg-blue-950/60 border border-blue-500/50 text-xs sm:text-sm font-bold text-blue-200">
                    <span class="w-6 h-6 rounded-lg bg-blue-600/40 text-blue-300 flex items-center justify-center text-xs shrink-0">${idx + 1}</span>
                    <span class="truncate">${found ? found.text : id}</span>
                </div>
            `;
        }).join('');

        // Estat menús de word
        const menusKey = `rdr_escape_menus_${studentId}`;
        let currentMenus = {};
        try { currentMenus = JSON.parse(localStorage.getItem(menusKey) || '{}'); } catch(e) {}

        const menusList = f2Data.menusWord?.preguntes || [];
        let menusCorrectCount = 0;
        const menusHtml = menusList.map((m, mIdx) => {
            const chosen = currentMenus[mIdx];
            const isCorrect = chosen !== undefined && chosen === m.correcta;
            if (isCorrect) menusCorrectCount++;

            return `
                <div class="p-3.5 rounded-2xl bg-slate-900/80 border ${isCorrect ? 'border-emerald-500/60 bg-emerald-950/20' : 'border-slate-800'}">
                    <p class="text-xs sm:text-sm font-bold text-slate-200 mb-2.5">${m.accio}</p>
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        ${m.opcions.map((opt, oIdx) => {
                            const isSelected = chosen === oIdx;
                            let btnStyle = 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-300';
                            if (isSelected) {
                                btnStyle = oIdx === m.correcta ? 'bg-emerald-600 border-emerald-400 text-white font-black' : 'bg-rose-900 border-rose-600 text-rose-200 font-black';
                            }
                            return `
                                <button data-menu-q="${mIdx}" data-menu-opt="${oIdx}" class="btn-menu-choice py-2 px-3 rounded-xl border text-xs font-semibold transition ${btnStyle}">
                                    ${opt}
                                </button>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;
        }).join('');
        const isMenusDone = menusCorrectCount === menusList.length;

        // Dreceres de teclat (Estació 3: Emparellar interactiu)
        const dreceresKey = `rdr_escape_dreceres_${studentId}`;
        let currentDreceres = {};
        try { currentDreceres = JSON.parse(localStorage.getItem(dreceresKey) || '{}'); } catch(e) {}

        const dreceresList = f2Data.dreceresTeclat?.parelles || [];
        const shuffledFuncs = [
            { funcio: 'Desfer l\'última acció si m\'equivoque', drecera: 'Ctrl + Z' },
            { funcio: 'Apegar / Pegar allò que hem copiat', drecera: 'Ctrl + V' },
            { funcio: 'Tallar (llevar d\'un lloc per a moure\'l a un altre)', drecera: 'Ctrl + X' },
            { funcio: 'Copiar el text o imatge seleccionat', drecera: 'Ctrl + C' }
        ];

        let dreceresCorrectCount = 0;
        dreceresList.forEach(p => {
            if (currentDreceres[p.drecera] === p.funcio) {
                dreceresCorrectCount++;
            }
        });
        const isDreceresDone = dreceresCorrectCount === dreceresList.length;

        const dreceresKeysHtml = dreceresList.map(p => {
            const isMatched = currentDreceres[p.drecera] === p.funcio;
            if (isMatched) {
                return `
                    <div class="p-3 rounded-xl bg-emerald-950/70 border border-emerald-500/80 text-emerald-200 text-xs font-bold flex items-center justify-between shadow-sm">
                        <span class="flex items-center gap-2">
                            <kbd class="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-emerald-500/70 text-emerald-300 font-mono text-xs font-black shadow-inner">${p.drecera}</kbd>
                            <span class="text-[11px] text-emerald-300/90 font-medium">Emparellada</span>
                        </span>
                        <span class="text-emerald-400 font-black text-sm">✓</span>
                    </div>
                `;
            } else {
                return `
                    <button type="button" data-drecera-key="${p.drecera}" class="btn-drecera-key w-full p-3 rounded-xl bg-slate-900 border border-slate-700 hover:border-amber-400 text-left transition flex items-center justify-between cursor-pointer group">
                        <kbd class="px-2.5 py-1.5 rounded-lg bg-slate-800 border border-slate-600 text-amber-300 font-mono text-xs font-black shadow-sm group-hover:bg-slate-700">${p.drecera}</kbd>
                        <span class="text-[11px] text-slate-400 font-bold group-hover:text-amber-300 transition flex items-center gap-1">
                            <span class="drecera-status-text">Tria funció</span>
                            <span>➔</span>
                        </span>
                    </button>
                `;
            }
        }).join('');

        const dreceresFuncsHtml = shuffledFuncs.map(f => {
            const isMatched = currentDreceres[f.drecera] === f.funcio;
            if (isMatched) {
                return `
                    <div class="p-3 rounded-xl bg-emerald-950/70 border border-emerald-500/80 text-emerald-200 text-xs font-bold flex items-center justify-between shadow-sm">
                        <span class="text-xs text-emerald-200">${f.funcio}</span>
                        <span class="text-emerald-400 font-black text-sm ml-2 shrink-0">✓</span>
                    </div>
                `;
            } else {
                return `
                    <button type="button" data-drecera-func="${f.funcio}" data-expected-key="${f.drecera}" class="btn-drecera-func w-full p-3 rounded-xl bg-slate-900 border border-slate-700 hover:border-blue-400 text-left text-xs font-semibold text-slate-200 transition cursor-pointer hover:bg-slate-800">
                        ${f.funcio}
                    </button>
                `;
            }
        }).join('');

        const dreceresHtml = `
            <div class="space-y-3">
                <div class="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 text-[11px] text-amber-300/90 font-medium flex items-center gap-2">
                    <span>💡</span>
                    <span>Clica primer sobre una drecera (a l'esquerra) i després sobre la seua funció corresponent (a la dreta):</span>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    <div class="space-y-2">
                        <div class="text-[10px] font-black uppercase tracking-wider text-slate-400 px-1">Combinació de Tecles</div>
                        ${dreceresKeysHtml}
                    </div>
                    <div class="space-y-2">
                        <div class="text-[10px] font-black uppercase tracking-wider text-slate-400 px-1">Funció / Acció de Word</div>
                        ${dreceresFuncsHtml}
                    </div>
                </div>
                ${isDreceresDone ? `
                    <div class="mt-2 p-2.5 rounded-xl bg-emerald-950/60 border border-emerald-500/60 text-emerald-300 text-xs font-bold flex items-center justify-between">
                        <span>🎉 Totes les 4 dreceres de teclat emparellades correctament!</span>
                        <button type="button" id="btn-reset-dreceres" class="text-[10px] text-emerald-400 hover:text-white underline cursor-pointer">Reiniciar</button>
                    </div>
                ` : (dreceresCorrectCount > 0 ? `
                    <div class="flex justify-end">
                        <button type="button" id="btn-reset-dreceres" class="text-[11px] text-slate-400 hover:text-amber-300 underline cursor-pointer">Reiniciar dreceres</button>
                    </div>
                ` : '')}
            </div>
        `;

        // Noms de fitxers
        const bonesKey = `rdr_escape_bones_${studentId}`;
        let currentBones = localStorage.getItem(bonesKey);
        const isBonesDone = currentBones === '0'; // 0 és la correcta
        const bonesData = f2Data.bonesPractiques || {};
        const bonesHtml = (bonesData.opcions || []).map((opt, oIdx) => {
            const isSelected = currentBones === oIdx.toString();
            let style = 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-300';
            if (isSelected) {
                style = opt.correcta ? 'bg-emerald-600 border-emerald-400 text-white font-black' : 'bg-rose-900 border-rose-600 text-rose-200 font-black';
            }
            return `
                <button data-bones-idx="${oIdx}" class="btn-bones-choice w-full text-left p-3 rounded-xl border text-xs sm:text-sm font-semibold transition ${style}">
                    ${opt.text}
                </button>
            `;
        }).join('');

        const allF2Done = isTreeDone && isMenusDone && isDreceresDone && isBonesDone;

        phaseContentHtml = `
            <div class="p-6 sm:p-7 rounded-3xl bg-slate-900/90 border border-blue-500/40 shadow-xl space-y-7">
                <div class="border-b border-slate-800 pb-3 flex items-center justify-between gap-3">
                    <div class="flex items-center gap-2.5">
                        <span class="text-2xl">📁</span>
                        <div>
                            <h3 class="text-base sm:text-lg font-black text-white">${f2Data.titol}</h3>
                            <p class="text-xs text-slate-400">${f2Data.descripcio}</p>
                        </div>
                    </div>
                    <span class="text-xs font-black px-3 py-1.5 rounded-xl ${allF2Done ? 'bg-emerald-950 border border-emerald-600 text-emerald-300' : 'bg-slate-800 border border-slate-700 text-blue-300'}">
                        ${[isTreeDone, isMenusDone, isDreceresDone, isBonesDone].filter(Boolean).length} / 4 estacions
                    </span>
                </div>

                <!-- 1. Arbre de carpetes -->
                <div class="p-5 rounded-2xl bg-slate-950 border border-slate-800">
                    <h4 class="text-sm font-black text-white mb-1.5">${f2Data.arbreCarpetes?.titol}</h4>
                    <p class="text-xs text-slate-400 mb-3.5">${f2Data.arbreCarpetes?.instruccions}</p>
                    
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
                        ${treeButtonsHtml}
                    </div>

                    <div class="p-3.5 rounded-xl bg-slate-900 border border-slate-800 min-h-[60px]">
                        <div class="flex items-center justify-between mb-2">
                            <span class="text-[11px] font-black uppercase tracking-wider text-slate-400">Ruta seleccionada (${currentTree.length} / 4):</span>
                            ${currentTree.length > 0 ? `<button id="btn-tree-reset" class="text-[11px] font-bold text-amber-400 hover:text-amber-200 transition">🔄 Reiniciar</button>` : ''}
                        </div>
                        <div class="space-y-1.5">
                            ${currentTree.length > 0 ? treeSlotsHtml : '<span class="text-xs text-slate-500 italic">Clica sobre les targetes de dalt per a col·locar-les en ordre...</span>'}
                        </div>
                        ${isTreeDone ? '<div class="mt-2.5 text-xs font-bold text-emerald-400">✓ Excel·lent! Jerarquia de OneDrive correcta.</div>' : (currentTree.length === 4 ? '<div class="mt-2.5 text-xs font-bold text-rose-400">❌ Ordre incorrecte. Clica a «Reiniciar» per a tornar-ho a provar!</div>' : '')}
                    </div>
                </div>

                <!-- 2. Menús de Word -->
                <div class="p-5 rounded-2xl bg-slate-950 border border-slate-800">
                    <h4 class="text-sm font-black text-white mb-1.5">${f2Data.menusWord?.titol}</h4>
                    <p class="text-xs text-slate-400 mb-3.5">${f2Data.menusWord?.instruccions}</p>
                    <div class="space-y-3">
                        ${menusHtml}
                    </div>
                </div>

                <!-- 3. Dreceres de Teclat -->
                <div class="p-5 rounded-2xl bg-slate-950 border border-slate-800">
                    <div class="flex items-center justify-between gap-2 mb-2">
                        <div>
                            <h4 class="text-sm font-black text-white">${f2Data.dreceresTeclat?.titol}</h4>
                            <p class="text-xs text-slate-400">${f2Data.dreceresTeclat?.instruccions}</p>
                        </div>
                        <span class="text-xs font-black px-2.5 py-1 rounded-full ${isDreceresDone ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-amber-400 border border-slate-700'}">
                            ${dreceresCorrectCount} / 4 Parelles
                        </span>
                    </div>
                    ${dreceresHtml}
                </div>

                <!-- 4. Bones pràctiques -->
                <div class="p-5 rounded-2xl bg-slate-950 border border-slate-800">
                    <h4 class="text-sm font-black text-white mb-1.5">${bonesData.titol}</h4>
                    <p class="text-xs text-slate-400 mb-3.5">${bonesData.pregunta}</p>
                    <div class="space-y-2">
                        ${bonesHtml}
                    </div>
                </div>

                ${allF2Done ? `
                    <div class="mt-6 pt-5 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 bg-emerald-950/30 border border-emerald-600/40 p-4 rounded-2xl">
                        <div class="flex items-center gap-3">
                            <span class="text-3xl">🔓</span>
                            <div>
                                <h4 class="text-sm font-black text-emerald-300">Fase 2 Superada amb Èxit!</h4>
                                <p class="text-xs text-slate-300">Domines OneDrive i Word a la perfecció. S'ha desbloquejat el Gran Classificador del Bloc 2.</p>
                            </div>
                        </div>
                        <button id="btn-next-phase-2" class="px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-extrabold text-xs shadow-lg transition">
                            Avançar a la Fase 3 (El Gran Classificador) ➔
                        </button>
                    </div>
                ` : ''}
            </div>
        `;
    }

    // --- FASE 3: EL GRAN CLASSIFICADOR ---
    else if (activePhase === 3) {
        // 1. HW vs SW
        const hwKey = `rdr_escape_hw_${studentId}`;
        let currentHw = {};
        try { currentHw = JSON.parse(localStorage.getItem(hwKey) || '{}'); } catch(e) {}
        const hwList = f3Data.classificadorHW_SW?.elements || [];
        let hwCorrectCount = 0;

        const hwHtml = hwList.map((item, idx) => {
            const chosen = currentHw[idx];
            const isCorrect = chosen === item.cat;
            if (isCorrect) hwCorrectCount++;

            return `
                <div class="p-3 rounded-xl bg-slate-900 border ${isCorrect ? 'border-emerald-500/60' : 'border-slate-800'} flex items-center justify-between gap-2">
                    <span class="text-xs font-bold text-slate-200">${item.nom}</span>
                    <div class="flex items-center gap-1.5 shrink-0">
                        <button type="button" data-hw-idx="${idx}" data-hw-val="Hardware (Físic)" class="btn-hw-opt text-[11px] font-bold px-2.5 py-1 rounded-lg border transition cursor-pointer ${chosen === 'Hardware (Físic)' ? (isCorrect ? 'bg-emerald-600 border-emerald-400 text-white' : 'bg-rose-900 border-rose-600 text-rose-200') : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'}">
                            🖥️ HW
                        </button>
                        <button type="button" data-hw-idx="${idx}" data-hw-val="Software (Programes)" class="btn-hw-opt text-[11px] font-bold px-2.5 py-1 rounded-lg border transition cursor-pointer ${chosen === 'Software (Programes)' ? (isCorrect ? 'bg-emerald-600 border-emerald-400 text-white' : 'bg-rose-900 border-rose-600 text-rose-200') : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'}">
                            💾 SW
                        </button>
                    </div>
                </div>
            `;
        }).join('');

        // 2. SSOO vs Apps
        const ssooKey = `rdr_escape_ssoo_${studentId}`;
        let currentSsoo = {};
        try { currentSsoo = JSON.parse(localStorage.getItem(ssooKey) || '{}'); } catch(e) {}
        const ssooList = f3Data.classificadorSSOO_Apps?.elements || [];
        let ssooCorrectCount = 0;

        const ssooHtml = ssooList.map((item, idx) => {
            const chosen = currentSsoo[idx];
            const isCorrect = chosen === item.cat;
            if (isCorrect) ssooCorrectCount++;

            return `
                <div class="p-3 rounded-xl bg-slate-900 border ${isCorrect ? 'border-emerald-500/60' : 'border-slate-800'} flex items-center justify-between gap-2">
                    <span class="text-xs font-bold text-slate-200">${item.nom}</span>
                    <div class="flex items-center gap-1.5 shrink-0">
                        <button type="button" data-ssoo-idx="${idx}" data-ssoo-val="Sistema Operatiu (SSOO)" class="btn-ssoo-opt text-[11px] font-bold px-2.5 py-1 rounded-lg border transition cursor-pointer ${chosen === 'Sistema Operatiu (SSOO)' ? (isCorrect ? 'bg-emerald-600 border-emerald-400 text-white' : 'bg-rose-900 border-rose-600 text-rose-200') : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'}">
                            ⚙️ SSOO
                        </button>
                        <button type="button" data-ssoo-idx="${idx}" data-ssoo-val="Aplicació (App)" class="btn-ssoo-opt text-[11px] font-bold px-2.5 py-1 rounded-lg border transition cursor-pointer ${chosen === 'Aplicació (App)' ? (isCorrect ? 'bg-emerald-600 border-emerald-400 text-white' : 'bg-rose-900 border-rose-600 text-rose-200') : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'}">
                            📱 App
                        </button>
                    </div>
                </div>
            `;
        }).join('');

        // 3. Perifèrics: Entrada, Eixida i Mixtes
        const periKey = `rdr_escape_peri_${studentId}`;
        let currentPeri = {};
        try { currentPeri = JSON.parse(localStorage.getItem(periKey) || '{}'); } catch(e) {}
        const periList = f3Data.classificadorPeriferics?.elements || [];
        let periCorrectCount = 0;

        const periHtml = periList.map((item, idx) => {
            const chosen = currentPeri[idx];
            const isCorrect = chosen === item.cat;
            if (isCorrect) periCorrectCount++;

            return `
                <div class="p-3.5 rounded-xl bg-slate-900 border ${isCorrect ? 'border-emerald-500/60 bg-emerald-950/20' : 'border-slate-800'} flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <div>
                        <span class="text-xs font-bold text-slate-200 block">${item.nom}</span>
                        ${item.desc ? `<span class="text-[10px] text-slate-400">${item.desc}</span>` : ''}
                    </div>
                    <div class="flex items-center gap-1.5 shrink-0 flex-wrap">
                        <button type="button" data-peri-idx="${idx}" data-peri-val="Entrada" class="btn-peri-opt text-[11px] font-bold px-2.5 py-1 rounded-lg border transition cursor-pointer ${chosen === 'Entrada' ? (isCorrect ? 'bg-emerald-600 border-emerald-400 text-white' : 'bg-rose-900 border-rose-600 text-rose-200') : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'}">
                            📥 Entrada
                        </button>
                        <button type="button" data-peri-idx="${idx}" data-peri-val="Eixida" class="btn-peri-opt text-[11px] font-bold px-2.5 py-1 rounded-lg border transition cursor-pointer ${chosen === 'Eixida' ? (isCorrect ? 'bg-emerald-600 border-emerald-400 text-white' : 'bg-rose-900 border-rose-600 text-rose-200') : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'}">
                            📤 Eixida
                        </button>
                        <button type="button" data-peri-idx="${idx}" data-peri-val="Mixtes" class="btn-peri-opt text-[11px] font-bold px-2.5 py-1 rounded-lg border transition cursor-pointer ${chosen === 'Mixtes' ? (isCorrect ? 'bg-emerald-600 border-emerald-400 text-white' : 'bg-rose-900 border-rose-600 text-rose-200') : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'}">
                            🔄 Mixt
                        </button>
                    </div>
                </div>
            `;
        }).join('');

        const totalF3Items = hwList.length + ssooList.length + periList.length;
        const totalF3Correct = hwCorrectCount + ssooCorrectCount + periCorrectCount;
        const allF3Done = hwCorrectCount === hwList.length && ssooCorrectCount === ssooList.length && periCorrectCount === periList.length;

        phaseContentHtml = `
            <div class="p-6 sm:p-7 rounded-3xl bg-slate-900/90 border border-indigo-500/40 shadow-xl space-y-7">
                <div class="border-b border-slate-800 pb-3 flex items-center justify-between gap-3">
                    <div class="flex items-center gap-2.5">
                        <span class="text-2xl">⚡</span>
                        <div>
                            <h3 class="text-base sm:text-lg font-black text-white">${f3Data.titol}</h3>
                            <p class="text-xs text-slate-400">${f3Data.descripcio}</p>
                        </div>
                    </div>
                    <span class="text-xs font-black px-3 py-1.5 rounded-xl ${allF3Done ? 'bg-emerald-950 border border-emerald-600 text-emerald-300' : 'bg-slate-800 border border-slate-700 text-indigo-300'}">
                        ${totalF3Correct} / ${totalF3Items} encertats
                    </span>
                </div>

                <!-- 1. HW vs SW -->
                <div class="p-5 rounded-2xl bg-slate-950 border border-slate-800">
                    <div class="flex items-center justify-between gap-2 mb-2">
                        <h4 class="text-sm font-black text-white">${f3Data.classificadorHW_SW?.titol}</h4>
                        <span class="text-xs font-bold text-cyan-400">${hwCorrectCount} / ${hwList.length}</span>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-3">
                        ${hwHtml}
                    </div>
                </div>

                <!-- 2. SSOO vs Apps -->
                <div class="p-5 rounded-2xl bg-slate-950 border border-slate-800">
                    <div class="flex items-center justify-between gap-2 mb-2">
                        <h4 class="text-sm font-black text-white">${f3Data.classificadorSSOO_Apps?.titol}</h4>
                        <span class="text-xs font-bold text-indigo-400">${ssooCorrectCount} / ${ssooList.length}</span>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-3">
                        ${ssooHtml}
                    </div>
                </div>

                <!-- 3. Perifèrics: Entrada, Eixida i Mixtes -->
                <div class="p-5 rounded-2xl bg-slate-950 border border-slate-800">
                    <div class="flex items-center justify-between gap-2 mb-2">
                        <h4 class="text-sm font-black text-white">${f3Data.classificadorPeriferics?.titol || '3. Perifèrics'}</h4>
                        <span class="text-xs font-bold text-amber-400">${periCorrectCount} / ${periList.length}</span>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-3">
                        ${periHtml}
                    </div>
                </div>

                ${allF3Done ? `
                    <div class="mt-6 pt-5 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 bg-emerald-950/30 border border-emerald-600/40 p-4 rounded-2xl">
                        <div class="flex items-center gap-3">
                            <span class="text-3xl">🔓</span>
                            <div>
                                <h4 class="text-sm font-black text-emerald-300">Fase 3 Superada amb Èxit!</h4>
                                <p class="text-xs text-slate-300">Classificació 100% impecable. Ja pots accedir al Test de Mestria Final per a guanyar els teus +50 XP!</p>
                            </div>
                        </div>
                        <button type="button" id="btn-next-phase-3" class="px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-extrabold text-xs shadow-lg transition cursor-pointer">
                            Avançar a la Fase 4 (Test Final +50 XP) ➔
                        </button>
                    </div>
                ` : ''}
            </div>
        `;
    }

    // --- FASE 4: TEST FINAL DE 10 PREGUNTES ---
    else if (activePhase === 4) {
        const quizKey = `rdr_escape_quiz_${studentId}`;
        let currentQuiz = {};
        try { currentQuiz = JSON.parse(localStorage.getItem(quizKey) || '{}'); } catch(e) {}
        if (progress && progress.respostes && progress.respostes.escapeQuiz && typeof progress.respostes.escapeQuiz === 'object') {
            currentQuiz = { ...currentQuiz, ...progress.respostes.escapeQuiz };
        }
        const preguntes = f4Data.preguntes || [];
        const savedNotaEsc = (progress && typeof progress.nota === 'number')
            ? progress.nota
            : (progress && progress.respostes && typeof progress.respostes.nota === 'number' ? progress.respostes.nota : null);

        const questionsHtml = preguntes.map((q, qIdx) => {
            const chosen = currentQuiz[qIdx];
            return `
                <div class="p-5 rounded-2xl bg-slate-950 border border-slate-800" data-final-q="${qIdx}">
                    <h5 class="text-xs sm:text-sm font-bold text-white mb-3">
                        <span class="text-amber-400 font-black mr-1">${q.p}</span>
                    </h5>
                    <div class="space-y-2">
                        ${q.opcions.map((opt, oIdx) => {
                            const isChecked = chosen === oIdx;
                            let optStyle = isChecked ? 'border-amber-500/70 bg-amber-950/20' : 'border-slate-800';
                            if (isCompleted) {
                                if (isChecked && opt.correcta) optStyle = 'border-emerald-500/80 bg-emerald-950/30';
                                else if (isChecked && !opt.correcta) optStyle = 'border-rose-500/80 bg-rose-950/30';
                                else if (opt.correcta) optStyle = 'border-emerald-700/60 bg-emerald-950/15';
                                else optStyle = 'border-slate-800/80 opacity-60';
                            }
                            return `
                                <label class="flex items-start gap-3 p-3 rounded-xl bg-slate-900 ${isCompleted ? 'cursor-default' : 'hover:bg-slate-850 cursor-pointer'} border ${optStyle} transition select-none">
                                    <input type="radio" name="escape_final_${qIdx}" value="${oIdx}" ${isChecked ? 'checked' : ''} ${isCompleted ? 'disabled' : ''} class="mt-0.5 text-amber-500 bg-slate-900 border-slate-700">
                                    <span class="text-xs sm:text-sm text-slate-200 font-medium leading-relaxed">${opt.text}</span>
                                </label>
                            `;
                        }).join('')}
                    </div>
                    <div class="final-q-feedback hidden mt-2.5 p-2.5 rounded-xl text-xs font-semibold"></div>
                </div>
            `;
        }).join('');

        phaseContentHtml = `
            <div class="p-6 sm:p-7 rounded-3xl bg-slate-900/90 border border-amber-500/40 shadow-xl space-y-6">
                <div class="border-b border-slate-800 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div class="flex items-center gap-2.5">
                        <span class="text-2xl">${isCompleted ? '🔒' : '🎯'}</span>
                        <div>
                            <h3 class="text-base sm:text-lg font-black text-white">${f4Data.titol}</h3>
                            <p class="text-xs text-slate-400">
                                ${isCompleted
                                    ? `Escape Room completat i bloquejat (1 sol intent). Nota Fase 4: <strong class="text-white">${savedNotaEsc !== null ? `${savedNotaEsc}/10` : '--'}</strong> • <strong class="text-amber-400">+${progress.punts || 0} XP registrats</strong>.`
                                    : `${f4Data.descripcio} <strong>1 sol intent definitiu:</strong> +25 XP assegurats per les Fases 1–3 + fins a +25 XP proporcionals si traus ≥ 5/10.`
                                }
                            </p>
                        </div>
                    </div>
                    <span class="text-xs font-black px-3 py-1.5 rounded-xl bg-amber-950 border border-amber-700 text-amber-300 shrink-0 text-center">
                        🏆 25 XP (F1–3) + fins a 25 XP (F4)
                    </span>
                </div>

                <div class="space-y-4">
                    ${questionsHtml}
                </div>

                <div class="pt-4 border-t border-slate-800">
                    ${isCompleted ? `
                        <div class="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-2xl bg-emerald-950/30 border border-emerald-600/40">
                            <span class="text-xs font-bold text-emerald-300">
                                🔒 Escape Room ja entregat i tancat (Nota Fase 4: <strong class="text-white">${savedNotaEsc !== null ? `${savedNotaEsc}/10` : '--'}</strong> • <strong class="text-amber-400">+${progress.punts || 0} XP Web</strong>)
                            </span>
                            <button id="btn-escape-done-dashboard" class="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 transition">
                                ← Tornar al Tauler
                            </button>
                        </div>
                    ` : `
                        <button id="btn-submit-escape-final" class="w-full bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-400 text-white font-black text-sm py-4 rounded-2xl shadow-xl shadow-amber-950/40 transition">
                            🏆 Finalitzar l'Escape Room (1 Sol Intent) i Reclamar els XP ➔
                        </button>
                    `}
                </div>
            </div>
        `;
    }

    // ESTRUCTURA PRINCIPAL DEL CONTENIDOR
    main.innerHTML = `
        <div class="max-w-4xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
            <!-- Barra superior -->
            <div class="flex items-center justify-between gap-4 mb-6">
                <button id="btn-back-dashboard-escape" class="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700/80 px-3.5 py-2 rounded-xl border border-slate-700 transition">
                    ← Arrere
                </button>
                <div class="flex items-center gap-2">
                    <span class="text-xs font-black text-amber-400 bg-amber-950/60 border border-amber-700/50 px-3 py-1.5 rounded-xl shadow-sm">
                        🏆 +${currentRepte.punts || 50} XP
                    </span>
                    ${isCompleted ? `
                        <span class="text-xs font-extrabold text-emerald-300 bg-emerald-950/60 border border-emerald-700/50 px-3 py-1.5 rounded-xl">
                            ✓ Superat
                        </span>
                    ` : ''}
                </div>
            </div>

            <!-- Capçalera Hero -->
            <div class="bg-gradient-to-r from-amber-950/80 via-slate-900 to-orange-950/70 border border-amber-500/40 rounded-3xl p-6 sm:p-8 mb-6 shadow-xl">
                <div class="flex items-center gap-3 text-xs font-black text-amber-400 uppercase tracking-widest mb-2">
                    <span>${currentBloc.icon}</span> ${currentBloc.titol} • Missió Especial de Repàs
                </div>
                <h2 class="text-xl sm:text-3xl font-black text-white mb-2 leading-tight">
                    ${currentRepte.titol}
                </h2>
                <p class="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
                    ${currentRepte.descripcio}
                </p>
            </div>

            <!-- Selector de Fases -->
            <div class="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
                ${phaseTabsHtml}
            </div>

            <!-- Contingut de la Fase Activa -->
            <div id="escape-phase-content">
                ${phaseContentHtml}
            </div>
        </div>
    `;

    // ESDEVENIMENTS NAVEGACIÓ
    document.getElementById('btn-back-dashboard-escape')?.addEventListener('click', () => {
        sound.playClick();
        state.goBack();
    });

    document.querySelectorAll('.btn-escape-phase-tab').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const target = parseInt(btn.getAttribute('data-phase-target'), 10);
            if (target && target <= maxPhase) {
                sound.playClick();
                localStorage.setItem(activePhaseKey, target.toString());
                renderEscapeRoom(main, currentBloc, currentRepte);
            }
        });
    });

    // ESDEVENIMENTS FASE 1: SOPA DE LLETRES
    if (activePhase === 1) {
        let selectedStart = null;
        const gridEl = document.getElementById('sopa-grid');
        const statusEl = document.getElementById('sopa-status');

        document.querySelectorAll('.btn-sopa-cell').forEach(btn => {
            btn.addEventListener('click', () => {
                const r = parseInt(btn.getAttribute('data-sopa-r'), 10);
                const c = parseInt(btn.getAttribute('data-sopa-c'), 10);
                sound.playClick();

                if (!selectedStart) {
                    selectedStart = { r, c };
                    btn.classList.add('ring-2', 'ring-cyan-400', 'bg-cyan-600', 'text-white');
                    if (statusEl) statusEl.textContent = `📍 Inici marcat a la fila ${r + 1}, columna ${c + 1}. Ara clica a la lletra final de la paraula!`;
                } else {
                    const start = selectedStart;
                    const end = { r, c };
                    selectedStart = null;

                    // Treure estil temporal
                    document.querySelectorAll('.btn-sopa-cell').forEach(b => b.classList.remove('ring-2', 'ring-cyan-400', 'bg-cyan-600'));

                    let letters = '';
                    let matchedCoords = [];

                    // Comprovar si és horitzontal
                    if (start.r === end.r) {
                        const minC = Math.min(start.c, end.c);
                        const maxC = Math.max(start.c, end.c);
                        for (let col = minC; col <= maxC; col++) {
                            letters += f1Data.graella[start.r][col];
                            matchedCoords.push([start.r, col]);
                        }
                    }
                    // Comprovar si és vertical
                    else if (start.c === end.c) {
                        const minR = Math.min(start.r, end.r);
                        const maxR = Math.max(start.r, end.r);
                        for (let row = minR; row <= maxR; row++) {
                            letters += f1Data.graella[row][start.c];
                            matchedCoords.push([row, start.c]);
                        }
                    }
                    // Comprovar si és diagonal
                    else if (Math.abs(start.r - end.r) === Math.abs(start.c - end.c)) {
                        const stepR = end.r > start.r ? 1 : -1;
                        const stepC = end.c > start.c ? 1 : -1;
                        let curR = start.r;
                        let curC = start.c;
                        while (true) {
                            letters += f1Data.graella[curR][curC];
                            matchedCoords.push([curR, curC]);
                            if (curR === end.r && curC === end.c) break;
                            curR += stepR;
                            curC += stepC;
                        }
                    }

                    const reversedLetters = letters.split('').reverse().join('');
                    const matchesExactWordCoords = (word) => {
                        const coords = WORD_COORDS[word];
                        if (!coords || coords.length !== matchedCoords.length) return false;
                        const forwardMatch = coords.every(([cr, cc], idx) => matchedCoords[idx][0] === cr && matchedCoords[idx][1] === cc);
                        if (forwardMatch) return true;
                        const reverseMatch = coords.every(([cr, cc], idx) => {
                            const rev = matchedCoords[matchedCoords.length - 1 - idx];
                            return rev[0] === cr && rev[1] === cc;
                        });
                        return reverseMatch;
                    };
                    const validWord = Object.keys(WORD_COORDS).find(w =>
                        (letters === w || reversedLetters === w) && matchesExactWordCoords(w)
                    );

                    if (validWord && !foundWords.includes(validWord)) {
                        foundWords.push(validWord);
                        localStorage.setItem(sopaKey, JSON.stringify(foundWords));
                        sound.playBadge();

                        if (foundWords.length >= 6) {
                            maxPhase = Math.max(maxPhase, 2);
                            localStorage.setItem(maxPhaseKey, maxPhase.toString());
                            sound.playLevelUp();
                        }
                        renderEscapeRoom(main, currentBloc, currentRepte);
                    } else if (validWord && foundWords.includes(validWord)) {
                        if (statusEl) statusEl.textContent = `ℹ️ La paraula ${validWord} ja l'havies trobada!`;
                    } else if (!letters) {
                        if (statusEl) statusEl.textContent = `❌ Has de clicar en línia recta (horitzontal o vertical), des de la primera fins a l'última lletra de la paraula.`;
                    } else {
                        if (statusEl) statusEl.textContent = `❌ Cap paraula vàlida seleccionada («${letters}»). Marca exactament de la primera a l'última lletra!`;
                    }
                }
            });
        });

        document.getElementById('btn-next-phase-1')?.addEventListener('click', () => {
            sound.playLevelUp();
            maxPhase = Math.max(maxPhase, 2);
            localStorage.setItem(maxPhaseKey, maxPhase.toString());
            localStorage.setItem(activePhaseKey, '2');
            renderEscapeRoom(main, currentBloc, currentRepte);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ESDEVENIMENTS FASE 2: ONEDRIVE I WORD
    else if (activePhase === 2) {
        const treeKey = `rdr_escape_tree_${studentId}`;
        let currentTree = [];
        try { currentTree = JSON.parse(localStorage.getItem(treeKey) || '[]'); } catch(e) {}

        document.querySelectorAll('.btn-tree-pick').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-tree-id');
                if (!currentTree.includes(id) && currentTree.length < 4) {
                    currentTree.push(id);
                    localStorage.setItem(treeKey, JSON.stringify(currentTree));
                    sound.playClick();
                    renderEscapeRoom(main, currentBloc, currentRepte);
                }
            });
        });

        document.getElementById('btn-tree-reset')?.addEventListener('click', () => {
            sound.playClick();
            localStorage.removeItem(treeKey);
            renderEscapeRoom(main, currentBloc, currentRepte);
        });

        // Menús de word
        const menusKey = `rdr_escape_menus_${studentId}`;
        let currentMenus = {};
        try { currentMenus = JSON.parse(localStorage.getItem(menusKey) || '{}'); } catch(e) {}

        document.querySelectorAll('.btn-menu-choice').forEach(btn => {
            btn.addEventListener('click', () => {
                const qIdx = parseInt(btn.getAttribute('data-menu-q'), 10);
                const optIdx = parseInt(btn.getAttribute('data-menu-opt'), 10);
                currentMenus[qIdx] = optIdx;
                localStorage.setItem(menusKey, JSON.stringify(currentMenus));
                sound.playClick();
                renderEscapeRoom(main, currentBloc, currentRepte);
            });
        });

        // Dreceres
        const dreceresKey = `rdr_escape_dreceres_${studentId}`;
        let currentDreceres = {};
        try { currentDreceres = JSON.parse(localStorage.getItem(dreceresKey) || '{}'); } catch(e) {}

        let selectedDreceraKey = null;
        const keyBtns = document.querySelectorAll('.btn-drecera-key');
        const funcBtns = document.querySelectorAll('.btn-drecera-func');

        keyBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const key = btn.getAttribute('data-drecera-key');
                sound.playClick();
                if (selectedDreceraKey === key) {
                    selectedDreceraKey = null;
                    btn.classList.remove('ring-2', 'ring-amber-400', 'bg-amber-950/60', 'border-amber-400');
                    const label = btn.querySelector('.drecera-status-text');
                    if (label) label.textContent = 'Tria funció';
                } else {
                    selectedDreceraKey = key;
                    keyBtns.forEach(b => {
                        b.classList.remove('ring-2', 'ring-amber-400', 'bg-amber-950/60', 'border-amber-400');
                        const label = b.querySelector('.drecera-status-text');
                        if (label) label.textContent = 'Tria funció';
                    });
                    btn.classList.add('ring-2', 'ring-amber-400', 'bg-amber-950/60', 'border-amber-400');
                    const label = btn.querySelector('.drecera-status-text');
                    if (label) label.textContent = '👉 Seleccionada';
                }
            });
        });

        funcBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const expectedKey = btn.getAttribute('data-expected-key');
                const funcVal = btn.getAttribute('data-drecera-func');

                if (!selectedDreceraKey) {
                    sound.playError();
                    btn.classList.add('ring-2', 'ring-rose-500', 'border-rose-500');
                    setTimeout(() => {
                        btn.classList.remove('ring-2', 'ring-rose-500', 'border-rose-500');
                    }, 500);
                    return;
                }

                if (selectedDreceraKey === expectedKey) {
                    currentDreceres[selectedDreceraKey] = funcVal;
                    localStorage.setItem(dreceresKey, JSON.stringify(currentDreceres));
                    sound.playSuccess();
                    selectedDreceraKey = null;
                    renderEscapeRoom(main, currentBloc, currentRepte);
                } else {
                    sound.playError();
                    btn.classList.add('bg-rose-950/80', 'border-rose-500', 'text-rose-200');
                    setTimeout(() => {
                        btn.classList.remove('bg-rose-950/80', 'border-rose-500', 'text-rose-200');
                    }, 700);
                }
            });
        });

        document.querySelectorAll('#btn-reset-dreceres').forEach(btn => {
            btn.addEventListener('click', () => {
                sound.playClick();
                localStorage.removeItem(dreceresKey);
                renderEscapeRoom(main, currentBloc, currentRepte);
            });
        });

        // Bones pràctiques
        const bonesKey = `rdr_escape_bones_${studentId}`;
        document.querySelectorAll('.btn-bones-choice').forEach(btn => {
            btn.addEventListener('click', () => {
                const oIdx = btn.getAttribute('data-bones-idx');
                localStorage.setItem(bonesKey, oIdx);
                sound.playClick();
                renderEscapeRoom(main, currentBloc, currentRepte);
            });
        });

        document.getElementById('btn-next-phase-2')?.addEventListener('click', () => {
            sound.playLevelUp();
            maxPhase = Math.max(maxPhase, 3);
            localStorage.setItem(maxPhaseKey, maxPhase.toString());
            localStorage.setItem(activePhaseKey, '3');
            renderEscapeRoom(main, currentBloc, currentRepte);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ESDEVENIMENTS FASE 3: EL GRAN CLASSIFICADOR
    else if (activePhase === 3) {
        const hwKey = `rdr_escape_hw_${studentId}`;
        let currentHw = {};
        try { currentHw = JSON.parse(localStorage.getItem(hwKey) || '{}'); } catch(e) {}

        document.querySelectorAll('.btn-hw-opt').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = btn.getAttribute('data-hw-idx');
                const val = btn.getAttribute('data-hw-val');
                currentHw[idx] = val;
                localStorage.setItem(hwKey, JSON.stringify(currentHw));
                sound.playClick();
                renderEscapeRoom(main, currentBloc, currentRepte);
            });
        });

        const ssooKey = `rdr_escape_ssoo_${studentId}`;
        let currentSsoo = {};
        try { currentSsoo = JSON.parse(localStorage.getItem(ssooKey) || '{}'); } catch(e) {}

        document.querySelectorAll('.btn-ssoo-opt').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = btn.getAttribute('data-ssoo-idx');
                const val = btn.getAttribute('data-ssoo-val');
                currentSsoo[idx] = val;
                localStorage.setItem(ssooKey, JSON.stringify(currentSsoo));
                sound.playClick();
                renderEscapeRoom(main, currentBloc, currentRepte);
            });
        });

        const periKey = `rdr_escape_peri_${studentId}`;
        let currentPeri = {};
        try { currentPeri = JSON.parse(localStorage.getItem(periKey) || '{}'); } catch(e) {}

        document.querySelectorAll('.btn-peri-opt').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = btn.getAttribute('data-peri-idx');
                const val = btn.getAttribute('data-peri-val');
                currentPeri[idx] = val;
                localStorage.setItem(periKey, JSON.stringify(currentPeri));
                sound.playClick();
                renderEscapeRoom(main, currentBloc, currentRepte);
            });
        });

        document.getElementById('btn-next-phase-3')?.addEventListener('click', () => {
            sound.playLevelUp();
            maxPhase = Math.max(maxPhase, 4);
            localStorage.setItem(maxPhaseKey, maxPhase.toString());
            localStorage.setItem(activePhaseKey, '4');
            renderEscapeRoom(main, currentBloc, currentRepte);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ESDEVENIMENTS FASE 4: TEST FINAL
    else if (activePhase === 4) {
        document.getElementById('btn-escape-done-dashboard')?.addEventListener('click', () => {
            sound.playClick();
            state.setView('dashboard');
        });
        if (isCompleted) return;

        const quizKey = `rdr_escape_quiz_${studentId}`;
        let currentQuiz = {};
        try { currentQuiz = JSON.parse(localStorage.getItem(quizKey) || '{}'); } catch(e) {}

        document.querySelectorAll('input[name^="escape_final_"]').forEach(radio => {
            radio.addEventListener('change', () => {
                const name = radio.getAttribute('name');
                const qIdx = parseInt(name.replace('escape_final_', ''), 10);
                const oIdx = parseInt(radio.value, 10);
                currentQuiz[qIdx] = oIdx;
                localStorage.setItem(quizKey, JSON.stringify(currentQuiz));
            });
        });

        document.getElementById('btn-submit-escape-final')?.addEventListener('click', () => {
            const existingEsc = student && state.progress[student.id] && state.progress[student.id][currentRepte.id];
            if (existingEsc && existingEsc.completat) {
                sound.playError();
                return;
            }

            const preguntes = f4Data.preguntes || [];
            let answeredAll = true;
            let encerts = 0;

            preguntes.forEach((q, qIdx) => {
                const selected = document.querySelector(`input[name="escape_final_${qIdx}"]:checked`);
                const fb = document.querySelector(`[data-final-q="${qIdx}"] .final-q-feedback`);
                if (!selected) {
                    answeredAll = false;
                    if (fb) {
                        fb.className = 'final-q-feedback mt-2.5 p-2.5 rounded-xl text-xs font-semibold bg-rose-950/60 border border-rose-700/60 text-rose-300';
                        fb.textContent = '⚠️ Respon a esta pregunta abans d\'entregar!';
                        fb.classList.remove('hidden');
                    }
                    return;
                }
                const optIdx = parseInt(selected.value, 10);
                currentQuiz[qIdx] = optIdx;
                const opt = q.opcions[optIdx];
                if (opt && opt.correcta) {
                    encerts++;
                    if (fb) {
                        fb.className = 'final-q-feedback mt-2.5 p-2.5 rounded-xl text-xs font-semibold bg-emerald-950/60 border border-emerald-700/60 text-emerald-300';
                        fb.textContent = `✓ Correcte! ${opt.exp || ''}`;
                        fb.classList.remove('hidden');
                    }
                } else {
                    if (fb) {
                        fb.className = 'final-q-feedback mt-2.5 p-2.5 rounded-xl text-xs font-semibold bg-amber-950/60 border border-amber-700/60 text-amber-300';
                        fb.textContent = `✖ Revisa-ho: ${opt ? opt.exp : ''}`;
                        fb.classList.remove('hidden');
                    }
                }
            });

            if (!answeredAll) {
                sound.playError();
                return;
            }

            const totalPregs = preguntes.length || 10;
            const nota = Number(((encerts / totalPregs) * 10).toFixed(1));
            const xpFases13 = 25;
            const xpFase4 = nota >= 5 ? Math.round((nota / 10) * 25) : 0;
            const xpTotals = xpFases13 + xpFase4;

            localStorage.setItem(quizKey, JSON.stringify(currentQuiz));
            sound.playLevelUp();
            state.completeRepte(currentBloc.id, currentRepte.id, xpTotals, {
                nota: nota,
                encerts: encerts,
                total: totalPregs,
                xpFases13: xpFases13,
                xpFase4: xpFase4,
                escapeQuiz: currentQuiz
            });

            const container = document.getElementById('modal-container');
            if (container) {
                container.innerHTML = `
                    <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fade-in">
                        <div class="bg-slate-900 border border-amber-500/60 rounded-3xl max-w-sm w-full p-6 text-center shadow-2xl relative text-slate-100">
                            <div class="w-16 h-16 mx-auto mb-3 bg-gradient-to-tr from-amber-500 to-orange-500 rounded-2xl flex items-center justify-center text-3xl shadow-lg shadow-amber-500/30">
                                🏆
                            </div>
                            <h3 class="text-xl font-black text-white">Escape Room Completat!</h3>
                            <div class="my-3 p-3.5 rounded-2xl bg-amber-950/60 border border-amber-700/60 space-y-1">
                                <span class="text-xs text-amber-200 block">Nota Fase 4: <strong class="text-white">${nota} / 10</strong> (${encerts}/${totalPregs})</span>
                                <span class="text-2xl font-black text-amber-400 block">+${xpTotals} XP Guanyats!</span>
                                <span class="text-[11px] text-slate-300 block">
                                    Fases 1–3: <strong>+${xpFases13} XP</strong> · Fase 4: <strong class="${xpFase4 > 0 ? 'text-emerald-300' : 'text-rose-300'}">+${xpFase4} XP</strong>${xpFase4 === 0 ? ' (< 5/10)' : ''}
                                </span>
                            </div>
                            <p class="text-xs text-slate-300 mb-5 leading-relaxed">
                                Has completat totes 4 fases de l'Escape Room i repassat el Bloc 1. Ja estàs preparat/da per al Bloc 2!
                            </p>
                            <button id="modal-escape-close" class="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-xs py-3.5 rounded-xl shadow-lg transition">
                                Tornar al Tauler Triomfant ➔
                            </button>
                        </div>
                    </div>
                `;
                document.getElementById('modal-escape-close')?.addEventListener('click', () => {
                    container.innerHTML = '';
                    state.setView('dashboard');
                });
            }
        });
    }
}
