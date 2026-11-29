// Motor d'execució interactiu dels reptes didàctics
import { state } from '../state.js';
import { BLOCS } from '../data/continguts.js';
import { sound } from '../audio.js';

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

    // Càlcul de punts del repte
    const repteWebXP = currentRepte.punts || 25;
    const repteAulesXP = currentRepte.aulesPunts || (currentRepte.id && currentRepte.id.startsWith('B2_') ? 50 : (currentRepte.id && currentRepte.id.startsWith('B3_') ? 100 : (currentRepte.id === 'B4_P2' ? 300 : (currentRepte.id === 'B4_P1' ? 100 : (currentRepte.id && currentRepte.id.startsWith('B5_') ? 300 : 50)))));
    const repteTotalXP = currentRepte.puntsTotals || (repteWebXP + repteAulesXP);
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
        completedSteps = Object.values(savedPassos).filter(Boolean).length;
        const pct = totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0;

        // Generar targetes de conceptes de suport per a incrustar al pas 5
        let conceptesHtml = '';
        if (currentRepte.teoria && currentRepte.teoria.definicions) {
            const defs = currentRepte.teoria.definicions.map(d => `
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
                        ${defs}
                    </div>
                </div>
            `;
        }

        const passosHtml = currentRepte.guiaWord.passos.map((p, pIdx) => {
            const isChecked = !!savedPassos[pIdx];
            return `
                <div class="p-4 sm:p-5 rounded-2xl bg-slate-900/80 border ${isChecked ? 'border-emerald-500/50 bg-emerald-950/10' : 'border-slate-800'} transition-all">
                    <div class="flex items-start gap-3.5 mb-2.5">
                        <span class="w-7 h-7 rounded-xl ${isChecked ? 'bg-emerald-600/30 border border-emerald-400/50 text-emerald-300' : 'bg-blue-600/30 border border-blue-400/50 text-blue-300'} font-black text-xs flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                            ${p.num || (pIdx + 1)}
                        </span>
                        <div class="flex-1">
                            <strong class="text-white block font-bold text-xs sm:text-sm mb-1">${p.titol}</strong>
                            <p class="text-xs text-slate-300 leading-relaxed">${p.detall}</p>
                            ${p.consell ? `
                                <div class="mt-2.5 flex items-start gap-2 text-xs text-amber-200/95 bg-amber-950/30 border border-amber-800/40 rounded-xl p-2.5">
                                    <span class="text-sm shrink-0">💡</span>
                                    <span class="leading-relaxed">${p.consell}</span>
                                </div>
                            ` : ''}
                            ${p.revelarConceptes ? conceptesHtml : ''}
                        </div>
                    </div>

                    <!-- Casella de verificació integrada al peu de cada pas -->
                    <label class="pas-checkbox-label mt-3 flex items-start gap-3 p-3 rounded-xl bg-slate-800/80 hover:bg-slate-800 border ${isChecked ? 'border-emerald-500/60 bg-emerald-950/20' : 'border-slate-700/60'} transition cursor-pointer select-none">
                        <input type="checkbox" data-pas-idx="${pIdx}" ${isChecked ? 'checked' : ''} class="mt-0.5 w-4 h-4 rounded text-emerald-500 bg-slate-900 border-slate-700 focus:ring-emerald-500">
                        <span class="text-xs sm:text-sm font-bold ${isChecked ? 'line-through text-slate-400' : 'text-emerald-300'} leading-relaxed flex-1">
                            ${p.casella}
                        </span>
                    </label>
                </div>
            `;
        }).join('');

        guiaWordHtml = `
            <div class="mb-8 rounded-3xl bg-gradient-to-br from-blue-950/60 via-slate-900 to-indigo-950/50 border border-blue-500/40 p-5 sm:p-7 shadow-xl shadow-blue-950/30">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 border-b border-blue-800/40 pb-4">
                    <div class="flex items-center gap-3">
                        <span class="text-3xl">📝</span>
                        <div>
                            <h3 class="text-base sm:text-lg font-black text-white">${currentRepte.guiaWord.titol}</h3>
                            <p class="text-xs text-blue-300 font-medium">Llig cada pas, fes-lo al teu document de Word i marca la casella en acabar-lo</p>
                        </div>
                    </div>
                    <div class="flex items-center gap-2">
                        <span class="px-3.5 py-1.5 rounded-xl bg-blue-600/20 border border-blue-400/50 text-xs font-black text-blue-200 tracking-wide font-mono">
                            📁 ${currentRepte.guiaWord.arxiu || 'B2R1 - Dispositius Digitals.docx'}
                        </span>
                    </div>
                </div>

                <!-- Barra de progrés integrada dels passos -->
                <div class="mb-5 bg-slate-900/80 p-3.5 rounded-2xl border border-slate-800">
                    <div class="flex items-center justify-between gap-2 mb-2">
                        <span class="text-xs font-black uppercase tracking-wider text-slate-400">Progrés del Document Oficial:</span>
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

    // 3. Activitats de Resum i Avaluació Final (amb Bloqueig/Desbloqueig i 1 Sol Intent)
    const allStepsCompleted = totalSteps > 0 && completedSteps === totalSteps;
    const testStorageKey = `rdr_test_${studentId}_${currentRepte.id}`;
    let savedTest = {};
    try {
        savedTest = JSON.parse(localStorage.getItem(testStorageKey) || '{}');
    } catch(e) {}

    const activitatsLlista = currentRepte.activitatsAvaluacio || currentRepte.activitats || [];
    let finalTestHtml = '';

    if (activitatsLlista.length > 0) {
        // Càlcul de nota actual del test
        const totalPreguntes = activitatsLlista.length;
        let encerts = 0;
        let respostesTotals = 0;
        activitatsLlista.forEach((act, aIdx) => {
            if (savedTest[aIdx] !== undefined) {
                respostesTotals++;
                if (savedTest[aIdx].correcta) encerts++;
            }
        });

        const notaActual = respostesTotals > 0 ? ((encerts / totalPreguntes) * 10).toFixed(1) : '--';

        const activitatsRenders = activitatsLlista.map((act, actIdx) => {
            return renderEvaluationActivity(act, actIdx, savedTest[actIdx]);
        }).join('');

        finalTestHtml = `
            <div id="final-test-section" class="mt-8">
                ${allStepsCompleted ? `
                    <div id="final-test-unlocked" class="space-y-6 animate-fade-in">
                        <div class="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-emerald-950/50 via-slate-900 to-teal-950/40 border border-emerald-500/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
                            <div class="flex items-center gap-3">
                                <span class="text-3xl">🎯</span>
                                <div>
                                    <h3 class="text-base sm:text-lg font-black text-white">Test de Reforç i Avaluació Final</h3>
                                    <p class="text-xs text-emerald-300">Pensa bé abans de prémer: <strong>només disposes d'1 intent per pregunta</strong> per a fixar la teua nota!</p>
                                </div>
                            </div>
                            <div id="test-score-badge" class="px-4 py-2.5 rounded-2xl bg-slate-800 border border-slate-700 text-xs font-black text-amber-400 shrink-0 text-center shadow">
                                Nota del Test: <span class="text-white text-sm">${notaActual}</span> / 10 (${encerts}/${totalPreguntes} encerts)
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
                    ← Tornar al Mapa
                </button>
                <div class="flex items-center gap-2">
                    <div class="flex items-center gap-1.5">
                        <span class="text-xs font-black text-amber-400 bg-amber-950/60 border border-amber-700/50 px-3 py-1.5 rounded-xl shadow-sm" title="Puntuació Total del Repte">
                            🏆 ${repteTotalXP} XP Totals
                        </span>
                        <span class="text-[11px] font-bold text-blue-300 bg-blue-950/60 border border-blue-800/50 px-2.5 py-1.5 rounded-xl hidden sm:inline-block" title="${repteWebXP} XP del qüestionari web + ${repteAulesXP} XP per l'entrega a Aules">
                            💻 ${repteWebXP} XP Web + 📄 ${repteAulesXP} XP Aules
                        </span>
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
                    ${currentBloc.icon} Bloc ${currentBloc.numero}: ${currentBloc.titol} • Repte ${currentRepte.numero || ''}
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

            <!-- 2. Guia Oficial de Treball amb Caselles Integrades -->
            ${guiaWordHtml}

            <!-- 3. Activitats de Resum i Avaluació Final (Bloquejades fins a acabar la guia) -->
            ${finalTestHtml}

            <!-- Botó per a Finalitzar i Guardar Punts -->
            <div class="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span class="text-xs text-slate-400 text-center sm:text-left leading-relaxed">
                    Completa la guia i el test per a sumar <strong>+${repteWebXP} XP Web</strong>.<br/>
                    <span class="text-blue-300 text-[11px]">Recorda que en entregar la teua tasca a Aules el professor sumarà els <strong>+${repteAulesXP} XP restants</strong> (${repteTotalXP} XP totals).</span>
                </span>
                <button id="btn-submit-repte" class="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white font-extrabold text-sm rounded-2xl shadow-xl shadow-emerald-950/50 hover:scale-105 transition-all">
                    Registrar el Repte i Sumar XP 🚀
                </button>
            </div>
        </div>
    `;

    document.getElementById('btn-back-dashboard')?.addEventListener('click', () => {
        sound.playClick();
        state.setView('dashboard');
    });

    document.getElementById('btn-submit-repte')?.addEventListener('click', () => {
        handleSubmitRepte(currentBloc.id, currentRepte.id, currentRepte.punts);
    });

    // Inicialitzar interactius
    setupRepteInteractions(currentRepte, studentId, totalSteps);
}

// Renderització d'una activitat d'avaluació amb suport d'1 sol intent
function renderEvaluationActivity(act, actIdx, savedAnswer) {
    const isLocked = savedAnswer !== undefined;

    if (act.tipus === 'quiz') {
        const opcionsHtml = act.opcions.map((opt, oIdx) => {
            let extraClass = 'bg-slate-800 hover:bg-slate-700/80 border-slate-700 text-slate-200';
            let icon = '';

            if (isLocked) {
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
            }

            return `
                <button data-eval-act="${actIdx}" data-eval-opt="${oIdx}" data-correcta="${opt.correcta}" data-explicacio="${encodeURIComponent(opt.explicacio || '')}" ${isLocked ? 'disabled' : ''} class="btn-eval-opt w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all flex items-start justify-between gap-3 ${extraClass} ${isLocked ? 'cursor-default' : ''}">
                    <span class="leading-relaxed">${opt.text}</span>
                    <span class="feedback-icon text-base shrink-0">${icon}</span>
                </button>
            `;
        }).join('');

        let feedbackHtml = '';
        if (isLocked) {
            const exp = savedAnswer.explicacio || '';
            const isCorrect = savedAnswer.correcta;
            feedbackHtml = `
                <div class="mt-3.5 p-3.5 rounded-xl text-xs font-semibold leading-relaxed ${isCorrect ? 'bg-emerald-950/60 border border-emerald-800 text-emerald-200' : 'bg-rose-950/60 border border-rose-800 text-rose-200'}">
                    <strong>${isCorrect ? 'Resposta correcta!' : 'Resposta incorrecta!'}</strong>
                    ${exp ? `<p class="mt-1 text-slate-300 font-normal leading-relaxed">${exp}</p>` : ''}
                </div>
            `;
        } else {
            feedbackHtml = `<div id="eval-feedback-${actIdx}" class="hidden mt-3.5 p-3.5 rounded-xl text-xs font-semibold leading-relaxed"></div>`;
        }

        return `
            <div class="p-5 sm:p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-md">
                <div class="flex items-center justify-between gap-2 mb-1.5">
                    <span class="text-[11px] font-black text-amber-400 uppercase tracking-wider">
                        ${act.titol || `Pregunta ${actIdx + 1}`}
                    </span>
                    ${isLocked ? `
                        <span class="text-[11px] font-black ${savedAnswer.correcta ? 'text-emerald-400' : 'text-rose-400'}">
                            ${savedAnswer.correcta ? 'Encertat (+Punts)' : 'Fallat (0 Punts)'}
                        </span>
                    ` : '<span class="text-[11px] font-bold text-slate-500">1 sol intent</span>'}
                </div>
                <p class="text-sm sm:text-base font-bold text-white mb-4 leading-relaxed">${act.pregunta}</p>
                <div class="space-y-2.5">${opcionsHtml}</div>
                ${feedbackHtml}
            </div>
        `;
    }

    if (act.tipus === 'classificador') {
        const categories = act.categories || ['Digital', 'Analògic'];
        const savedElements = (isLocked && savedAnswer.elements) || {};

        const itemsHtml = act.elements.map((el, elIdx) => {
            const elAnswer = savedElements[elIdx];
            const isElLocked = elAnswer !== undefined;

            const catButtons = categories.map(cat => {
                let btnClass = 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700';
                if (isElLocked) {
                    if (elAnswer.tria === cat) {
                        btnClass = elAnswer.correcta ? 'bg-emerald-600 text-white border-emerald-500' : 'bg-rose-600 text-white border-rose-500';
                    } else if (cat.toLowerCase() === (el.categoria || el.tipus).toLowerCase()) {
                        btnClass = 'bg-emerald-950/40 text-emerald-300 border-emerald-800';
                    } else {
                        btnClass = 'bg-slate-900 text-slate-600 border-slate-800';
                    }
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

    return '';
}

function setupRepteInteractions(currentRepte, studentId, totalSteps) {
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

            // Recalcular passos
            const completed = Object.values(savedPassos).filter(Boolean).length;
            const pct = totalSteps > 0 ? Math.round((completed / totalSteps) * 100) : 0;
            const counter = document.getElementById('passos-counter');
            const bar = document.getElementById('passos-progress-bar');
            if (counter) counter.textContent = `${completed} / ${totalSteps} passos completats (${pct}%)`;
            if (bar) bar.style.width = `${pct}%`;

            const lockedBadge = document.getElementById('test-locked-badge');
            if (lockedBadge) lockedBadge.textContent = `Portes ${completed} de ${totalSteps} passos fets`;

            // Si s'han completat tots els passos, refrescar per a desbloquejar el test final
            if (completed === totalSteps) {
                renderRepteEngine();
            }
        });
    });

    // 3. Respostes d'1 sol intent per al test final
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
}

function handleSubmitRepte(blocId, repteId, puntsMax) {
    if (!state.currentStudent) {
        window.dispatchEvent(new CustomEvent('open-login-modal'));
        return;
    }

    const studentId = state.currentStudent.id;
    const testStorageKey = `rdr_test_${studentId}_${repteId}`;
    let savedTest = {};
    try { savedTest = JSON.parse(localStorage.getItem(testStorageKey) || '{}'); } catch(e) {}

    // Calcular nota del test
    const actList = (BLOCS.find(b => b.id === blocId)?.reptes.find(r => r.id === repteId)?.activitatsAvaluacio) || [];
    const totalActs = actList.length || 1;
    let encerts = 0;
    actList.forEach((a, idx) => {
        if (savedTest[idx] && savedTest[idx].correcta) encerts++;
    });

    const nota = totalActs > 0 ? Number(((encerts / totalActs) * 10).toFixed(1)) : 10;
    const puntsAconseguits = Math.round((nota / 10) * puntsMax);

    state.completeRepte(blocId, repteId, puntsAconseguits, { nota: nota, encerts: encerts, total: totalActs });

    // Modal de celebració amb la nota oficial aconseguida
    const container = document.getElementById('modal-container');
    if (container) {
        container.innerHTML = `
            <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fade-in">
                <div class="bg-slate-900 border border-emerald-500/60 rounded-3xl max-w-sm w-full p-6 text-center shadow-2xl relative text-slate-100">
                    <div class="w-16 h-16 mx-auto mb-3 bg-gradient-to-tr from-emerald-500 to-teal-400 rounded-2xl flex items-center justify-center text-3xl shadow-lg shadow-emerald-500/30">
                        🎉
                    </div>
                    <h3 class="text-xl font-black text-white">Repte Completat!</h3>
                    <div class="my-3 p-3 rounded-2xl bg-slate-800/80 border border-slate-700">
                        <span class="text-xs text-slate-400 block mb-0.5">La teua Nota al Test Final:</span>
                        <span class="text-2xl font-black text-emerald-400">${nota} / 10</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-5 leading-relaxed">
                        Has aconseguit <strong class="text-amber-400">+${puntsAconseguits} XP Web</strong> per al teu rànquing.<br/>
                        <span class="text-[11px] text-blue-300 mt-1.5 block">Recorda entregar la teua tasca a Aules per a sumar la insígnia oficial i la resta de punts!</span>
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

    const passosHtml = passos.map(p => `
        <div class="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-md flex items-start gap-4">
            <div class="w-12 h-12 rounded-2xl bg-gradient-to-tr ${p.color} text-2xl flex items-center justify-center shrink-0 shadow-lg">
                ${p.icon}
            </div>
            <div>
                <span class="text-[11px] font-black uppercase tracking-wider text-slate-400 block mb-1">Pas ${p.pas}</span>
                <h4 class="text-base font-bold text-white mb-1.5">${p.titol}</h4>
                <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">${p.desc}</p>
            </div>
        </div>
    `).join('');

    const quizHtml = quiz.map((q, qIdx) => `
        <div class="p-5 rounded-2xl bg-slate-900/80 border border-slate-800" data-tour-q="${qIdx}">
            <h5 class="text-xs sm:text-sm font-bold text-white mb-3">
                <span class="text-amber-400 font-black mr-1">${qIdx + 1}.</span> ${q.pregunta}
            </h5>
            <div class="space-y-2">
                ${q.opcions.map((opt, oIdx) => `
                    <label class="flex items-start gap-3 p-3 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/60 cursor-pointer transition select-none">
                        <input type="radio" name="tour_quiz_${qIdx}" value="${oIdx}" class="mt-0.5 text-blue-500 bg-slate-900 border-slate-700">
                        <span class="text-xs sm:text-sm text-slate-200 font-medium leading-relaxed">${opt.text}</span>
                    </label>
                `).join('')}
            </div>
            <div class="tour-q-feedback hidden mt-2.5 p-2.5 rounded-xl text-xs font-semibold"></div>
        </div>
    `).join('');

    main.innerHTML = `
        <div class="max-w-4xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
            <div class="flex items-center justify-between gap-4 mb-6">
                <button id="btn-back-dashboard-tour" class="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700/80 px-3.5 py-2 rounded-xl border border-slate-700 transition">
                    ← Tornar al Mapa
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

            <div class="bg-gradient-to-r from-blue-950/80 via-slate-900 to-indigo-950/70 border border-blue-500/40 rounded-3xl p-6 sm:p-8 mb-8 shadow-xl">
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

            <div class="space-y-4 mb-8">
                <h3 class="text-base sm:text-lg font-black text-white flex items-center gap-2">
                    <span>🗺️</span> Les 5 Estacions de la Nova Plataforma:
                </h3>
                ${passosHtml}
            </div>

            <div class="rounded-3xl bg-slate-900/90 border border-blue-500/40 p-6 sm:p-7 shadow-xl mb-8">
                <div class="flex items-center gap-2.5 mb-2">
                    <span class="text-2xl">⚡</span>
                    <h3 class="text-base sm:text-lg font-black text-white">Comprovació Ràpida del Tour</h3>
                </div>
                <p class="text-xs text-blue-300 font-medium mb-5">
                    Respon correctament a les 3 preguntes per a finalitzar el teu bateig digital i guanyar els teus primers <strong>+${currentRepte.punts || 25} XP</strong>!
                </p>
                <div class="space-y-4 mb-6">
                    ${quizHtml}
                </div>
                <button id="btn-submit-tour" class="w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-extrabold text-sm py-3.5 rounded-xl shadow-lg transition">
                    Verificar i Guanyar +${currentRepte.punts || 25} XP ➔
                </button>
            </div>
        </div>
    `;

    document.getElementById('btn-back-dashboard-tour')?.addEventListener('click', () => {
        sound.playClick();
        state.setView('dashboard');
    });

    document.getElementById('btn-submit-tour')?.addEventListener('click', () => {
        let allCorrect = true;
        let answeredAll = true;

        quiz.forEach((q, qIdx) => {
            const selected = document.querySelector(`input[name="tour_quiz_${qIdx}"]:checked`);
            const fb = document.querySelector(`[data-tour-q="${qIdx}"] .tour-q-feedback`);
            if (!selected) {
                answeredAll = false;
                if (fb) {
                    fb.className = 'tour-q-feedback mt-2.5 p-2.5 rounded-xl text-xs font-semibold bg-rose-950/60 border border-rose-700/60 text-rose-300';
                    fb.textContent = '⚠️ Cal seleccionar una resposta!';
                    fb.classList.remove('hidden');
                }
                return;
            }
            const optIdx = parseInt(selected.value, 10);
            const opt = q.opcions[optIdx];
            if (opt && opt.correcta) {
                if (fb) {
                    fb.className = 'tour-q-feedback mt-2.5 p-2.5 rounded-xl text-xs font-semibold bg-emerald-950/60 border border-emerald-700/60 text-emerald-300';
                    fb.textContent = `✓ Correcte! ${opt.explicacio || ''}`;
                    fb.classList.remove('hidden');
                }
            } else {
                allCorrect = false;
                if (fb) {
                    fb.className = 'tour-q-feedback mt-2.5 p-2.5 rounded-xl text-xs font-semibold bg-amber-950/60 border border-amber-700/60 text-amber-300';
                    fb.textContent = `✖ Revisa-ho: ${opt ? opt.explicacio : ''}`;
                    fb.classList.remove('hidden');
                }
            }
        });

        if (!answeredAll) {
            sound.playError();
            return;
        }

        if (allCorrect) {
            sound.playLevelUp();
            state.completeRepte(currentBloc.id, currentRepte.id, currentRepte.punts || 25, { nota: 10, encerts: 3, total: 3 });
            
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
                                Ja coneixes a la perfecció totes les eines de la plataforma. Ara estàs a punt per a l'Escape Room!
                            </p>
                            <div class="space-y-2">
                                <button id="btn-modal-to-escape" class="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white font-extrabold text-xs py-3.5 rounded-xl shadow-lg transition">
                                    🚀 Anar a l'Escape Room (+50 XP) ➔
                                </button>
                                <button id="btn-modal-to-dashboard" class="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs py-2.5 rounded-xl transition">
                                    Tornar al Tauler
                                </button>
                            </div>
                        </div>
                    </div>
                `;
                document.getElementById('btn-modal-to-escape')?.addEventListener('click', () => {
                    container.innerHTML = '';
                    state.setActiveRepte('B1_FINAL');
                });
                document.getElementById('btn-modal-to-dashboard')?.addEventListener('click', () => {
                    container.innerHTML = '';
                    state.setView('dashboard');
                });
            }
        } else {
            sound.playError();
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

        // Dreceres de teclat
        const dreceresKey = `rdr_escape_dreceres_${studentId}`;
        let currentDreceres = {};
        try { currentDreceres = JSON.parse(localStorage.getItem(dreceresKey) || '{}'); } catch(e) {}

        const dreceresList = f2Data.dreceresTeclat?.parelles || [];
        let dreceresCorrectCount = 0;
        const dreceresHtml = dreceresList.map((d, dIdx) => {
            const chosen = currentDreceres[dIdx];
            const isCorrect = chosen === d.funcio;
            if (isCorrect) dreceresCorrectCount++;

            return `
                <div class="p-3.5 rounded-2xl bg-slate-900/80 border ${isCorrect ? 'border-emerald-500/60 bg-emerald-950/20' : 'border-slate-800'} flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div class="flex items-center gap-2">
                        <kbd class="px-2.5 py-1.5 rounded-lg bg-slate-800 border border-slate-600 text-amber-300 font-mono text-xs font-black shadow-sm">${d.drecera}</kbd>
                        <span class="text-xs text-slate-300 font-semibold">${d.funcio}</span>
                    </div>
                    <div class="flex items-center gap-1.5 shrink-0">
                        ${isCorrect ? `
                            <span class="text-xs font-bold text-emerald-400 bg-emerald-950 border border-emerald-700/60 px-3 py-1 rounded-xl">✓ Associat</span>
                        ` : `
                            <button data-drecera-idx="${dIdx}" class="btn-drecera-confirm text-xs px-3 py-1.5 rounded-xl bg-blue-600/30 border border-blue-500/50 text-blue-300 hover:bg-blue-600 hover:text-white transition font-bold">
                                Clica per confirmar
                            </button>
                        `}
                    </div>
                </div>
            `;
        }).join('');
        const isDreceresDone = dreceresCorrectCount === dreceresList.length;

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
                            ${currentTree.length > 0 ? treeSlotsHtml : '<span class="text-xs text-slate-500 italic">Clica sobre les targetes de dalt per col·locar-les en ordre...</span>'}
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
                    <h4 class="text-sm font-black text-white mb-1.5">${f2Data.dreceresTeclat?.titol}</h4>
                    <p class="text-xs text-slate-400 mb-3.5">${f2Data.dreceresTeclat?.instruccions}</p>
                    <div class="space-y-2.5">
                        ${dreceresHtml}
                    </div>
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
        // HW vs SW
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
                        <button data-hw-idx="${idx}" data-hw-val="Hardware (Físic)" class="btn-hw-opt text-[11px] font-bold px-2.5 py-1 rounded-lg border transition ${chosen === 'Hardware (Físic)' ? (isCorrect ? 'bg-emerald-600 border-emerald-400 text-white' : 'bg-rose-900 border-rose-600 text-rose-200') : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'}">
                            🖥️ HW
                        </button>
                        <button data-hw-idx="${idx}" data-hw-val="Software (Programes)" class="btn-hw-opt text-[11px] font-bold px-2.5 py-1 rounded-lg border transition ${chosen === 'Software (Programes)' ? (isCorrect ? 'bg-emerald-600 border-emerald-400 text-white' : 'bg-rose-900 border-rose-600 text-rose-200') : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'}">
                            💾 SW
                        </button>
                    </div>
                </div>
            `;
        }).join('');

        // SSOO vs Apps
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
                        <button data-ssoo-idx="${idx}" data-ssoo-val="Sistema Operatiu (SSOO)" class="btn-ssoo-opt text-[11px] font-bold px-2.5 py-1 rounded-lg border transition ${chosen === 'Sistema Operatiu (SSOO)' ? (isCorrect ? 'bg-emerald-600 border-emerald-400 text-white' : 'bg-rose-900 border-rose-600 text-rose-200') : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'}">
                            ⚙️ SSOO
                        </button>
                        <button data-ssoo-idx="${idx}" data-ssoo-val="Aplicació (App)" class="btn-ssoo-opt text-[11px] font-bold px-2.5 py-1 rounded-lg border transition ${chosen === 'Aplicació (App)' ? (isCorrect ? 'bg-emerald-600 border-emerald-400 text-white' : 'bg-rose-900 border-rose-600 text-rose-200') : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'}">
                            📱 App
                        </button>
                    </div>
                </div>
            `;
        }).join('');

        const allF3Done = hwCorrectCount === hwList.length && ssooCorrectCount === ssooList.length;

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
                        ${hwCorrectCount + ssooCorrectCount} / 16 encertats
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

                ${allF3Done ? `
                    <div class="mt-6 pt-5 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 bg-emerald-950/30 border border-emerald-600/40 p-4 rounded-2xl">
                        <div class="flex items-center gap-3">
                            <span class="text-3xl">🔓</span>
                            <div>
                                <h4 class="text-sm font-black text-emerald-300">Fase 3 Superada amb Èxit!</h4>
                                <p class="text-xs text-slate-300">Classificació 100% impecable. Ja pots accedir al Test de Mestria Final per guanyar els teus +50 XP!</p>
                            </div>
                        </div>
                        <button id="btn-next-phase-3" class="px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-extrabold text-xs shadow-lg transition">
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
        const preguntes = f4Data.preguntes || [];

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
                            return `
                                <label class="flex items-start gap-3 p-3 rounded-xl bg-slate-900 hover:bg-slate-850 border ${isChecked ? 'border-amber-500/70 bg-amber-950/20' : 'border-slate-800'} cursor-pointer transition select-none">
                                    <input type="radio" name="escape_final_${qIdx}" value="${oIdx}" ${isChecked ? 'checked' : ''} class="mt-0.5 text-amber-500 bg-slate-900 border-slate-700">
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
                <div class="border-b border-slate-800 pb-3 flex items-center justify-between gap-3">
                    <div class="flex items-center gap-2.5">
                        <span class="text-2xl">🎯</span>
                        <div>
                            <h3 class="text-base sm:text-lg font-black text-white">${f4Data.titol}</h3>
                            <p class="text-xs text-slate-400">${f4Data.descripcio}</p>
                        </div>
                    </div>
                    <span class="text-xs font-black px-3 py-1.5 rounded-xl bg-amber-950 border border-amber-700 text-amber-300">
                        🏆 Recompensa: +50 XP
                    </span>
                </div>

                <div class="space-y-4">
                    ${questionsHtml}
                </div>

                <div class="pt-4 border-t border-slate-800">
                    <button id="btn-submit-escape-final" class="w-full bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-400 text-white font-black text-sm py-4 rounded-2xl shadow-xl shadow-amber-950/40 transition">
                        🏆 Finalitzar l'Escape Room i Reclamar els +50 XP ➔
                    </button>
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
                    ← Tornar al Mapa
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
        state.setView('dashboard');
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

                    const reversedLetters = letters.split('').reverse().join('');
                    const validWord = Object.keys(WORD_COORDS).find(w => w === letters || w === reversedLetters);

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
                    } else {
                        if (statusEl) statusEl.textContent = `❌ Cap paraula vàlida seleccionada («${letters}»). Torna-ho a provar!`;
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

        document.querySelectorAll('.btn-drecera-confirm').forEach(btn => {
            btn.addEventListener('click', () => {
                const dIdx = parseInt(btn.getAttribute('data-drecera-idx'), 10);
                const pair = f2Data.dreceresTeclat?.parelles[dIdx];
                if (pair) {
                    currentDreceres[dIdx] = pair.funcio;
                    localStorage.setItem(dreceresKey, JSON.stringify(currentDreceres));
                    sound.playClick();
                    renderEscapeRoom(main, currentBloc, currentRepte);
                }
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

        document.getElementById('btn-next-phase-3')?.addEventListener('click', () => {
            sound.playLevelUp();
            maxPhase = Math.max(maxPhase, 4);
            localStorage.setItem(maxPhaseKey, maxPhase.toString());
            localStorage.setItem(activePhaseKey, '4');
            renderEscapeRoom(main, currentBloc, currentRepte);
        });
    }

    // ESDEVENIMENTS FASE 4: TEST FINAL
    else if (activePhase === 4) {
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
                        fb.textContent = '⚠️ Respon a aquesta pregunta abans d\'entregar!';
                        fb.classList.remove('hidden');
                    }
                    return;
                }
                const optIdx = parseInt(selected.value, 10);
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

            const nota = encerts; // sobre 10
            sound.playLevelUp();
            state.completeRepte(currentBloc.id, currentRepte.id, 50, { nota: nota, encerts: encerts, total: 10 });

            const container = document.getElementById('modal-container');
            if (container) {
                container.innerHTML = `
                    <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fade-in">
                        <div class="bg-slate-900 border border-amber-500/60 rounded-3xl max-w-sm w-full p-6 text-center shadow-2xl relative text-slate-100">
                            <div class="w-16 h-16 mx-auto mb-3 bg-gradient-to-tr from-amber-500 to-orange-500 rounded-2xl flex items-center justify-center text-3xl shadow-lg shadow-amber-500/30">
                                🏆
                            </div>
                            <h3 class="text-xl font-black text-white">Escape Room Superat!</h3>
                            <div class="my-3 p-3 rounded-2xl bg-amber-950/60 border border-amber-700/60">
                                <span class="text-xs text-amber-300 block mb-0.5">Nota Test Final: ${nota} / 10</span>
                                <span class="text-2xl font-black text-amber-400">+50 XP Guanyats!</span>
                            </div>
                            <p class="text-xs text-slate-300 mb-5 leading-relaxed">
                                Enhorabona! Has desxifrat totes 4 fases de l'Escape Room, repassat el Bloc 1 i preparat el terreny per al maquinari del Bloc 2.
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
