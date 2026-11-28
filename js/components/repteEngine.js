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
