// Tauler principal de l'alumnat (Mapa de la Missió) amb disseny per Pestanyes (Estil PIAR)
import { state } from '../state.js';
import { BLOCS } from '../data/continguts.js';
import { sound } from '../audio.js';
import { getLevelForXP, CURRICULAR_TASKS } from '../data/gamificacio.js';

export function renderDashboard() {
    const main = document.getElementById('main-content');
    if (!main) return;

    const student = state.currentStudent;
    const progress = student ? (state.progress[student.id] || {}) : {};
    const lvl = getLevelForXP(student ? student.punts : 0);

    // Determinar dinàmicament el Bloc Actiu (per defecte sempre Bloc 1 de moment, com ha demanat el professor)
    const activeBlocId = (() => {
        // En mode professor o si es consulta la classe, mirar la configuració real d'obertura de reptes de l'aula
        const classeId = (state.currentStudent && state.currentStudent.classeId) || (state.previewStudent && state.previewStudent.classeId) || 'BCE';
        const config = state.classConfig ? state.classConfig[classeId] : null;
        if (config && Array.isArray(config.reptesOberts) && config.reptesOberts.length > 0) {
            for (let i = BLOCS.length - 1; i >= 0; i--) {
                const b = BLOCS[i];
                // Ignorar Tour Virtual i Escape Room de B1 per a determinar el bloc curricular actiu
                if (b.reptes && b.reptes.some(r => config.reptesOberts.includes(r.id) && r.id !== 'B1_R0' && r.id !== 'B1_FINAL')) {
                    return b.id;
                }
            }
        }
        return 'B1';
    })();

    // Pestanya activa de blocs (per defecte sempre ha d'eixir el Bloc 1 de moment)
    if (!state.activeBlocTab) {
        state.activeBlocTab = 'B1';
    }
    const currentBlocTab = state.activeBlocTab || 'B1';

    // Càlcul d'estadístiques globals
    let totalReptesCompletats = 0;
    Object.values(progress).forEach(p => {
        if (p.completat) totalReptesCompletats++;
    });

    // Detectar el repte actiu de hui (estil PIAR / Gerard)
    const bloc1 = BLOCS.find(b => b.id === 'B1');
    const blocAct = BLOCS.find(b => b.id === activeBlocId) || bloc1;
    
    let activeRepteHui = null;
    let heroBlocTitol = `${blocAct.titol}`;
    let heroBadgeText = 'Repte Actiu a l\'Aula';
    let heroButtonText = 'Començar el Repte de hui 🚀';
    
    const tourProg = progress['B1_R0'];
    const escapeProg = progress['B1_FINAL'];

    if ((!tourProg || !tourProg.completat) && state.isRepteUnlocked('B1_R0')) {
        activeRepteHui = bloc1?.reptes.find(r => r.id === 'B1_R0');
        heroBlocTitol = 'Bloc 1: Identitat Digital';
        heroBadgeText = 'Pas 1: Benvinguda (+25 XP)';
        heroButtonText = 'Començar el Tour Virtual 🚀';
    } else if ((!escapeProg || !escapeProg.completat) && state.isRepteUnlocked('B1_FINAL')) {
        activeRepteHui = bloc1?.reptes.find(r => r.id === 'B1_FINAL');
        heroBlocTitol = 'Bloc 1: Missió Especial';
        heroBadgeText = 'Pas 2: Escape Room (+50 XP)';
        heroButtonText = 'Entrar a l\'Escape Room 🚀';
    } else {
        if (blocAct && blocAct.reptes) {
            activeRepteHui = blocAct.reptes.find(r => state.isRepteUnlocked(r.id) && !(progress[r.id] && progress[r.id].completat));
            if (!activeRepteHui) {
                activeRepteHui = blocAct.reptes.find(r => state.isRepteUnlocked(r.id));
            }
        }
        if (!activeRepteHui) {
            for (const b of BLOCS) {
                const candidate = b.reptes?.find(r => state.isRepteUnlocked(r.id) && !(progress[r.id] && progress[r.id].completat));
                if (candidate) {
                    activeRepteHui = candidate;
                    heroBlocTitol = b.titol;
                    break;
                }
            }
        }
        if (!activeRepteHui) {
            for (const b of BLOCS) {
                const candidate = b.reptes?.find(r => state.isRepteUnlocked(r.id));
                if (candidate) {
                    activeRepteHui = candidate;
                    heroBlocTitol = b.titol;
                    break;
                }
            }
        }
        if (activeRepteHui) {
            const isCompleted = progress[activeRepteHui.id] && progress[activeRepteHui.id].completat;
            heroBlocTitol = heroBlocTitol || blocAct.titol;
            heroBadgeText = isCompleted ? 'Repte Superat (Revisió)' : 'Repte Actiu a l\'Aula';
            heroButtonText = isCompleted ? 'Revisar Repte ➔' : `Començar ${activeRepteHui.titol} 🚀`;
        }
    }

    const isRepteHuiCompleted = activeRepteHui && progress[activeRepteHui.id] && progress[activeRepteHui.id].completat;

    // Obtenir el bloc seleccionat per la pestanya
    const activeBloc = BLOCS.find(b => b.id === currentBlocTab) || BLOCS[0]; // fallback a Bloc 1

    // Renderitzar els reptes del bloc seleccionat
    const hasUnlockedInBloc = activeBloc.reptes.some(r => state.isRepteUnlocked(r.id));
    const reptesHtml = activeBloc.reptes.map(repte => {
        const isUnlocked = state.isRepteUnlocked(repte.id);
        const userProg = progress[repte.id];
        const isCompleted = userProg && userProg.completat;
        const puntsGuanyats = userProg ? userProg.punts : 0;

        let badgeHtml = '';
        let cardClass = '';

        if (isCompleted) {
            badgeHtml = `
                <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-950/80 text-emerald-300 border border-emerald-600/50 shadow-sm">
                    ✓ Superat (+${puntsGuanyats} XP)
                </span>
            `;
            cardClass = 'border-emerald-600/40 bg-slate-900/90 hover:border-emerald-500/80 hover:shadow-emerald-950/30';
        } else if (isUnlocked) {
            badgeHtml = `
                <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-blue-950/80 text-blue-300 border border-blue-600/50">
                    ⚡ Disponible (+${repte.punts} XP)
                </span>
            `;
            cardClass = 'border-blue-600/40 bg-slate-900/90 hover:border-blue-500 hover:shadow-blue-950/50';
        } else {
            badgeHtml = `
                <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-slate-800 text-slate-400 border border-slate-700">
                    🔒 Pendent d'obrir pel professor
                </span>
            `;
            cardClass = 'border-slate-800 bg-slate-900/40 opacity-70 cursor-not-allowed';
        }

        return `
            <div class="repte-card relative p-5 rounded-2xl border transition-all duration-200 shadow-lg flex flex-col justify-between ${cardClass}">
                <div>
                    <div class="flex items-center justify-between gap-2 mb-3">
                        <span class="text-xs font-black uppercase tracking-wider text-slate-400">
                            Repte ${repte.numero || ''}
                        </span>
                        ${badgeHtml}
                    </div>
                    <h4 class="text-base sm:text-lg font-bold text-white mb-1.5 flex items-center gap-2">
                        ${repte.titol}
                    </h4>
                    <p class="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                        ${repte.descripcio}
                    </p>
                </div>

                <div class="mt-auto pt-3 border-t border-slate-800/80 flex items-center justify-between">
                    <span class="text-xs font-black text-amber-400 flex items-center gap-1">
                        🏆 +${repte.puntsTotals || (repte.id && repte.id.startsWith('B2_') ? 75 : (repte.id && repte.id.startsWith('B3_') ? 125 : (repte.id === 'B4_P2' ? 325 : (repte.id === 'B4_P1' ? 125 : (repte.id && repte.id.startsWith('B5_') ? 325 : (repte.punts || 50))))))} XP
                    </span>
                    ${isUnlocked ? `
                        <button data-repte-id="${repte.id}" class="btn-start-repte px-4 py-2 rounded-xl text-xs font-extrabold transition-all shadow-md ${isCompleted ? 'bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-700/50' : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-blue-500/20 hover:scale-105'}">
                            ${isCompleted ? 'Revisar / Repetir' : 'Començar Repte 🚀'}
                        </button>
                    ` : `
                        <button disabled class="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-800 text-slate-500 cursor-not-allowed">
                            Bloquejat
                        </button>
                    `}
                </div>
            </div>
        `;
    }).join('');

    // Càlcul del seguiment de les 28 tasques curriculars de l'alumne
    const unlockedBadges = student ? state.getStudentBadges(student.id) : [];
    const studentClasseId = student ? student.classeId : null;
    const tasksProgress = CURRICULAR_TASKS.map(task => {
        const isDone = unlockedBadges.includes(task.id);
        const isPast = state.isTascaPassada(task.id, studentClasseId);
        let status = 'pending'; // 'done', 'failed', 'pending'
        if (isDone) {
            status = 'done';
        } else if (isPast) {
            status = 'failed';
        }
        return {
            ...task,
            isDone,
            isPast,
            status
        };
    });
    const completedTasksCount = tasksProgress.filter(t => t.status === 'done').length;
    const failedTasksCount = tasksProgress.filter(t => t.status === 'failed').length;
    const pendingTasksCount = tasksProgress.filter(t => t.status === 'pending').length;
    const totalTasksCount = CURRICULAR_TASKS.length;
    const pctTasks = totalTasksCount > 0 ? Math.round((completedTasksCount / totalTasksCount) * 100) : 0;

    // Resum per Blocs
    const b1Tasks = tasksProgress.filter(t => t.blocCurt === 'B1');
    const b2Tasks = tasksProgress.filter(t => t.blocCurt === 'B2');
    const b3Tasks = tasksProgress.filter(t => t.blocCurt === 'B3');
    const b4Tasks = tasksProgress.filter(t => t.blocCurt === 'B4');
    const b5Tasks = tasksProgress.filter(t => t.blocCurt === 'B5');

    const b1Done = b1Tasks.filter(t => t.isDone).length;
    const b2Done = b2Tasks.filter(t => t.isDone).length;
    const b3Done = b3Tasks.filter(t => t.isDone).length;
    const b4Done = b4Tasks.filter(t => t.isDone).length;
    const b5Done = b5Tasks.filter(t => t.isDone).length;

    // Càlcul del seguiment de les Activitats Opcionals (Joc de Programació B1 + 5 Blocs de Mecanografia)
    const optProg = state.getStudentOptionalTasksProgress(student);

    const optionalBarHtml = `
            <!-- Segona barra: Activitats Opcionals (sense penalització en roig) -->
            <div class="mt-5 pt-5 border-t border-slate-800/90">
                <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-3">
                    <div class="flex items-center gap-2.5">
                        <div class="w-8 h-8 rounded-xl bg-violet-500/20 border border-violet-500/40 flex items-center justify-center text-base flex-shrink-0">
                            ⭐
                        </div>
                        <div>
                            <div class="flex items-center gap-2 flex-wrap">
                                <h4 class="text-sm sm:text-base font-black text-white">
                                    Activitats Opcionals
                                </h4>
                                <span class="text-[10px] font-black px-2 py-0.5 rounded-full bg-violet-950/80 text-violet-300 border border-violet-500/50">
                                    XP Extra • Sense penalització
                                </span>
                            </div>
                            <p class="text-[11px] text-slate-400">
                                Activitats voluntàries per guanyar punts i insígnies extra. No resten ni apareixen en roig si no es fan.
                            </p>
                        </div>
                    </div>
                    <div class="flex items-center gap-2.5">
                        <span class="text-xs text-slate-300 font-bold">
                            <strong class="text-emerald-400 font-black">${optProg.doneCount}</strong> / ${optProg.totalCount} completades
                        </span>
                        <span class="px-2.5 py-0.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-black ${optProg.pct >= 80 ? 'text-emerald-400' : (optProg.pct > 0 ? 'text-violet-300' : 'text-slate-400')}">
                            ${optProg.pct}%
                        </span>
                    </div>
                </div>

                <!-- Barra de caselles opcionals -->
                <div class="flex items-center gap-3 bg-slate-950/80 p-3 rounded-2xl border border-violet-900/40 shadow-inner overflow-x-auto scrollbar-thin">
                    <div class="flex items-center gap-1.5 flex-1 min-w-[540px]">
                        ${optProg.items.map((opt, idx) => {
                            let cellClass = '';
                            let cellLabel = '';
                            let statusLabel = '';
                            if (opt.status === 'done') {
                                cellClass = 'bg-[#5cb85c] hover:bg-[#4cae4c] text-white border border-emerald-400/80 shadow-sm';
                                cellLabel = `✓ ${opt.short}`;
                                statusLabel = opt.tipus === 'mecanografia' ? '✓ Completat (5/5 lliçons)' : '✓ Superada (Insígnia Superador)';
                            } else if (opt.status === 'in_progress') {
                                cellClass = 'bg-amber-600/90 hover:bg-amber-500 text-slate-950 border border-amber-400 shadow-sm';
                                cellLabel = `${opt.short} · ${opt.doneLessons}/${opt.totalLessons}`;
                                statusLabel = `⏳ En progrés (${opt.doneLessons}/${opt.totalLessons} lliçons)`;
                            } else if (opt.status === 'closed') {
                                cellClass = 'bg-slate-800/85 hover:bg-slate-800 text-slate-400 border border-dashed border-slate-600/80';
                                cellLabel = `⊘ ${opt.short}`;
                                statusLabel = '⊘ Opcional passada (ja no disponible — sense penalització)';
                            } else if (opt.status === 'available') {
                                cellClass = 'bg-violet-700/85 hover:bg-violet-600 text-violet-100 border border-violet-400/70 shadow-sm';
                                cellLabel = `${opt.tipus === 'mecanografia' ? '⌨️ ' : '★ '}${opt.short}`;
                                statusLabel = opt.tipus === 'mecanografia' ? '★ Disponible al Gimnàs (0/5 lliçons)' : '★ Opcional disponible';
                            } else {
                                cellClass = 'bg-violet-950/60 hover:bg-violet-950/90 text-violet-300/65 border border-violet-800/60';
                                cellLabel = `🔒 ${opt.short}`;
                                statusLabel = '🔒 Bloc opcional pendent d\'obrir pel professorat';
                            }

                            const separator = idx === 1 ? '<span class="w-px h-7 bg-slate-800 mx-0.5 shrink-0"></span>' : '';
                            return `${separator}
                                <div
                                    data-opt-id="${opt.id}"
                                    data-opt-tipus="${opt.tipus}"
                                    data-opt-nom="${opt.nom}"
                                    data-opt-bloc="${opt.bloc}"
                                    data-opt-xp="${opt.xp}"
                                    data-opt-status="${opt.status}"
                                    data-opt-status-label="${statusLabel}"
                                    data-opt-desc="${(opt.descripcio || '').replace(/"/g, '&quot;')}"
                                    title="${opt.nom} (${opt.bloc} • +${opt.xp} XP) — ${statusLabel}"
                                    class="opt-task-cell flex-1 h-9 px-2 rounded-lg flex items-center justify-center text-[11px] font-black whitespace-nowrap cursor-pointer transition-all duration-200 hover:scale-[1.04] hover:z-10 ${cellClass}"
                                >
                                    ${cellLabel}
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>

                <!-- Detall interactiu i llegenda d'opcionals -->
                <div class="mt-2.5 p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 text-xs text-slate-300 flex flex-wrap items-center justify-between gap-2">
                    <div class="flex items-center gap-2 min-w-0">
                        <span class="text-violet-400 font-bold shrink-0">⭐ Opcional:</span>
                        <span id="opt-task-detail-title" class="font-semibold text-slate-300 truncate">Passa el ratolí per una activitat opcional per veure detalls (clica Mecanografia per entrenar)</span>
                    </div>
                    <div class="flex flex-wrap items-center gap-3 text-[11px] shrink-0">
                        <span class="flex items-center gap-1 text-emerald-400 font-semibold">
                            <span class="w-3 h-3 rounded bg-[#5cb85c] inline-block border border-emerald-400"></span> Feta (${optProg.doneCount})
                        </span>
                        ${optProg.inProgressCount > 0 ? `
                            <span class="flex items-center gap-1 text-amber-300 font-semibold">
                                <span class="w-3 h-3 rounded bg-amber-500 inline-block border border-amber-300"></span> En progrés (${optProg.inProgressCount})
                            </span>
                        ` : ''}
                        <span class="flex items-center gap-1 text-violet-300 font-semibold" title="Activitat opcional disponible o pròxima">
                            <span class="w-3 h-3 rounded bg-violet-700 inline-block border border-violet-400"></span> Opcional (${optProg.availableCount + optProg.lockedCount})
                        </span>
                        <span class="flex items-center gap-1 text-slate-400 font-semibold" title="Activitat opcional fora de termini: ja no es pot fer, però no penalitza">
                            <span class="w-3 h-3 rounded bg-slate-800 inline-block border border-dashed border-slate-500"></span> Passada / Tancada (${optProg.closedCount})
                        </span>
                    </div>
                </div>
            </div>
    `;

    const tasksPanelHtml = `
        <div class="mb-8 p-5 sm:p-6 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl relative overflow-hidden">
            <!-- Capçalera del Panell -->
            <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-800">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-xl flex-shrink-0 shadow-inner">
                        📋
                    </div>
                    <div>
                        <div class="flex items-center gap-2">
                            <h3 class="text-base sm:text-lg font-black text-white">
                                Seguiment de Tasques Curriculars
                            </h3>
                            <span class="text-[10px] font-black px-2 py-0.5 rounded-full bg-blue-900/60 text-blue-300 border border-blue-600/50">
                                28 Tasques Oficials
                            </span>
                        </div>
                        <p class="text-xs text-slate-400 mt-0.5">
                            Barra d'estat interactiva (estil Aules). Passa el ratolí per cada casella per a veure el nom i l'estat de cada tasca:
                        </p>
                    </div>
                </div>

                <div class="flex items-center gap-3">
                    <span class="text-xs text-slate-300 font-bold">
                        <strong class="text-emerald-400 font-black">${completedTasksCount}</strong> / ${totalTasksCount} superades
                    </span>
                    <span class="px-3 py-1 rounded-xl bg-slate-950 border border-slate-800 text-sm font-black ${pctTasks >= 80 ? 'text-emerald-400' : (pctTasks >= 50 ? 'text-amber-400' : 'text-blue-400')}">
                        ${pctTasks}%
                    </span>
                </div>
            </div>

            <!-- La Barra de 28 caselles (estil Moodle / Aules) -->
            <div class="flex items-center gap-3 bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800/80 shadow-inner overflow-x-auto scrollbar-thin">
                <div class="flex items-center gap-1 sm:gap-1.5 flex-1 min-w-[560px]">
                    ${tasksProgress.map((t, idx) => {
                        let cellClass = '';
                        let cellIcon = '';
                        let titleStatus = '';
                        if (t.status === 'done') {
                            cellClass = 'bg-[#5cb85c] hover:bg-[#4cae4c] text-white border border-emerald-400/80 shadow-sm';
                            cellIcon = '✓';
                            titleStatus = '✓ Superada';
                        } else if (t.status === 'failed') {
                            cellClass = 'bg-[#c9302c] hover:bg-[#d9534f] text-white border border-rose-500/80 shadow-sm';
                            cellIcon = '✗';
                            titleStatus = '✗ No superada (Tasca passada a Aules)';
                        } else {
                            cellClass = 'bg-[#004b87] hover:bg-[#003b6b] text-blue-300/40 border border-blue-900/60';
                            cellIcon = '';
                            titleStatus = '⏳ Pendent (Tasca futura)';
                        }
                        return `
                            <div 
                                data-task-idx="${idx}"
                                data-task-id="${t.id}"
                                data-task-nom="${t.nom}"
                                data-task-bloc="${t.bloc}"
                                data-task-xp="${t.xp}"
                                data-task-done="${t.isDone ? '1' : '0'}"
                                data-task-status="${t.status}"
                                title="${t.nom} (${t.bloc} • ${t.xp} XP) - ${titleStatus}"
                                class="task-cell flex-1 h-8 sm:h-9 rounded-md flex items-center justify-center text-xs font-black cursor-pointer transition-all duration-200 hover:scale-110 hover:z-10 ${cellClass}"
                            >
                                ${cellIcon}
                            </div>
                        `;
                    }).join('')}
                </div>
                <div class="text-base sm:text-lg font-black text-white shrink-0 pl-2 border-l border-slate-800 font-mono">
                    ${pctTasks}%
                </div>
            </div>

            <!-- Fila interactiva de detall (mostra la tasca seleccionada o hovered) -->
            <div id="task-detail-strip" class="mt-3 p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 text-xs text-slate-300 flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-2 min-w-0">
                    <span class="text-slate-500 font-bold shrink-0">ℹ️ Tasca:</span>
                    <span id="task-detail-title" class="font-bold text-slate-300 truncate">Passa el ratolí per una casella per a veure els seus detalls</span>
                </div>
                <div class="flex items-center gap-3 text-[11px] shrink-0">
                    <span class="flex items-center gap-1 text-emerald-400 font-semibold" title="Tasques aprovades amb qualificació >= 5">
                        <span class="w-3 h-3 rounded bg-[#5cb85c] inline-block border border-emerald-400"></span> Superada (${completedTasksCount})
                    </span>
                    <span class="flex items-center gap-1 text-rose-400 font-semibold" title="Tasques vençudes a Aules no aconseguides">
                        <span class="w-3 h-3 rounded bg-[#c9302c] inline-block border border-rose-500"></span> No superada (${failedTasksCount})
                    </span>
                    <span class="flex items-center gap-1 text-blue-300 font-semibold" title="Tasques de pròximes sessions">
                        <span class="w-3 h-3 rounded bg-[#004b87] inline-block border border-blue-900"></span> Pendent (${pendingTasksCount})
                    </span>
                </div>
            </div>

            <!-- Mini desglossament per blocs -->
            <div class="mt-3 pt-3 border-t border-slate-800/60 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
                <span class="font-bold text-slate-300">Progrés per blocs curriculars:</span>
                <div class="flex flex-wrap items-center gap-2">
                    <span class="px-2 py-0.5 rounded-lg bg-slate-950 border border-slate-800 ${b1Done === 14 ? 'text-emerald-400 border-emerald-800' : 'text-slate-300'}">
                        <strong>Bloc 1:</strong> ${b1Done}/14
                    </span>
                    <span class="px-2 py-0.5 rounded-lg bg-slate-950 border border-slate-800 ${b2Done === 7 ? 'text-emerald-400 border-emerald-800' : 'text-slate-300'}">
                        <strong>Bloc 2:</strong> ${b2Done}/7
                    </span>
                    <span class="px-2 py-0.5 rounded-lg bg-slate-950 border border-slate-800 ${b3Done === 4 ? 'text-emerald-400 border-emerald-800' : 'text-slate-300'}">
                        <strong>Bloc 3:</strong> ${b3Done}/4
                    </span>
                    <span class="px-2 py-0.5 rounded-lg bg-slate-950 border border-slate-800 ${b4Done === 2 ? 'text-emerald-400 border-emerald-800' : 'text-slate-300'}">
                        <strong>Bloc 4:</strong> ${b4Done}/2
                    </span>
                    <span class="px-2 py-0.5 rounded-lg bg-slate-950 border border-slate-800 ${b5Done === 1 ? 'text-emerald-400 border-emerald-800' : 'text-slate-300'}">
                        <strong>Bloc 5:</strong> ${b5Done}/1
                    </span>
                </div>
            </div>

            ${optionalBarHtml}
        </div>
    `;

    main.innerHTML = `
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
            <!-- Capçalera Hero -->
            <div class="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 border border-slate-800 p-6 sm:p-10 mb-8 shadow-2xl">
                <div class="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                    <div>
                        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/50 border border-blue-500/40 text-blue-300 text-xs font-bold mb-3">
                            <span>🎮</span> Plataforma Interactiva de 1r d'ESO
                        </div>
                        <h1 class="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                            ${student ? `Hola, <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">${student.alies}</span>! 🚀` : 'Benvingut/da a la Missió Digital! 🚀'}
                        </h1>
                        <p class="text-sm sm:text-base text-slate-300 mt-2 max-w-2xl leading-relaxed">
                            Supera cadascun dels reptes interactius sobre dispositius digitals, xarxes, buscadors i seguretat. Guanya punts d'experiència (XP) i converteix-te en un ciutadà digital responsable!
                        </p>
                    </div>

                    <!-- Targeta destacada de Rang i Nivell d'XP -->
                    <div class="flex items-center gap-4 bg-slate-900/90 border border-slate-800 p-4 rounded-2xl shadow-inner w-full lg:w-auto min-w-[300px]">
                        <div class="relative flex-shrink-0">
                            <img src="${lvl.imatge}" alt="${lvl.nom}" class="w-14 h-14 rounded-2xl object-cover border-2 border-slate-700 shadow-md" />
                            <span class="absolute -bottom-1 -right-1 text-[10px] font-black px-1.5 py-0.2 rounded-full ${lvl.colorBadge} border border-slate-700 shadow-sm">
                                ${lvl.codi}
                            </span>
                        </div>
                        <div class="flex flex-col flex-1 text-left min-w-0">
                            <div class="flex items-center justify-between gap-2">
                                <span class="text-xs font-black uppercase tracking-wider text-slate-400">Nivell Actual</span>
                                <span class="text-xs font-extrabold text-amber-400">⚡ ${student ? student.punts : 0} XP</span>
                            </div>
                            <span class="text-sm sm:text-base font-black text-white truncate">${lvl.nom}</span>
                            
                            <!-- Barra de càrrega d'XP cap al següent nivell -->
                            <div class="w-full bg-slate-950 rounded-full h-2 mt-1.5 border border-slate-800 overflow-hidden">
                                <div class="bg-gradient-to-r from-blue-500 via-indigo-400 to-emerald-400 h-2 rounded-full transition-all duration-500" style="width: ${lvl.percentatgeProgres}%"></div>
                            </div>
                            <span class="text-[10px] text-slate-400 mt-1 font-semibold truncate">
                                ${lvl.missatgeProgres}
                            </span>
                            <button id="btn-hero-vitrina" class="mt-2 text-[11px] font-extrabold text-cyan-300 hover:text-cyan-100 flex items-center gap-1 transition">
                                <span>🏅</span> Veure la teua Vitrina d'Insígnies ➔
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Banner Acció Immediata Hero (Estil PIAR / Gerard) -->
                ${activeRepteHui ? `
                    <div class="mt-6 pt-5 border-t border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-gradient-to-r from-blue-900/40 via-indigo-900/30 to-cyan-950/40 border border-blue-500/30 p-4 sm:p-5 rounded-2xl shadow-lg">
                        <div class="flex items-center gap-3.5">
                            <div class="w-12 h-12 rounded-2xl bg-blue-600/30 border border-blue-400/40 flex items-center justify-center text-2xl shadow-inner flex-shrink-0">
                                🎯
                            </div>
                            <div>
                                <div class="flex items-center gap-2">
                                    <span class="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-500/40">
                                        ${heroBadgeText}
                                    </span>
                                    <span class="text-xs text-slate-400 font-semibold">${heroBlocTitol}</span>
                                </div>
                                <h3 class="text-base sm:text-lg font-black text-white mt-0.5">
                                    ${activeRepteHui.numero !== undefined ? `Repte ${activeRepteHui.numero}: ` : ''}${activeRepteHui.titol}
                                </h3>
                                <p class="text-xs text-slate-300 mt-0.5">
                                    ${isRepteHuiCompleted ? '✓ Ja l\'has completat! Pots revisar les teues respostes o practicar mecanografia.' : activeRepteHui.descripcio}
                                </p>
                            </div>
                        </div>
                        <button data-repte-id="${activeRepteHui.id}" class="btn-start-repte w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-500 hover:from-blue-400 hover:to-cyan-400 text-white font-black text-sm rounded-xl shadow-lg shadow-blue-500/30 hover:scale-105 transition-all whitespace-nowrap flex items-center justify-center gap-2">
                            <span>${isRepteHuiCompleted ? 'Revisar Repte ➔' : heroButtonText}</span>
                        </button>
                    </div>
                ` : `
                    <div class="mt-6 pt-5 border-t border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900/60 border border-slate-800/80 p-4 sm:p-5 rounded-2xl">
                        <div class="flex items-center gap-3.5">
                            <div class="w-12 h-12 rounded-2xl bg-slate-800/90 border border-slate-700/80 flex items-center justify-center text-2xl flex-shrink-0">
                                🔒
                            </div>
                            <div>
                                <span class="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
                                    Reptes d'aula en pausa
                                </span>
                                <h3 class="text-sm sm:text-base font-bold text-slate-300 mt-1">
                                    L'Escape Room i els reptes estan bloquejats pel docent
                                </h3>
                                <p class="text-xs text-slate-400 mt-0.5">
                                    El professor obrirà l'accés des del panell de control quan siga el moment de començar a classe.
                                </p>
                            </div>
                        </div>
                    </div>
                `}

                <!-- Banner Fast-Finisher: Mecanografia -->
                <div class="mt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-amber-950/20 border border-amber-900/30 p-3 sm:p-4 rounded-2xl">
                    <div class="flex items-center gap-3">
                        <span class="text-2xl">⌨️</span>
                        <div>
                            <h4 class="text-xs sm:text-sm font-black text-amber-200">
                                Has acabat prompte la tasca de hui a classe?
                            </h4>
                            <p class="text-[11px] sm:text-xs text-amber-300/70">
                                Entra al <strong>Gimnàs de Mecanografia</strong> per a practicar la velocitat amb els dits i sumar punts extra per al rànquing.
                            </p>
                        </div>
                    </div>
                    <button id="btn-hero-mecanografia" class="px-4 py-2 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white font-extrabold text-xs rounded-xl shadow-md transition-all hover:scale-105 whitespace-nowrap">
                        Practicar Mecanografia ➔
                    </button>
                </div>
            </div>

            <!-- Panell de Seguiment de les 28 Tasques Curriculars (Estil Moodle / Aules) -->
            ${tasksPanelHtml}

            <!-- Navegador de Pestanyes per Blocs (Compacte i sense scroll) -->
            <div class="mb-6">
                <div class="flex items-center justify-between mb-2.5">
                    <h2 class="text-base sm:text-lg font-black text-white flex items-center gap-2">
                        <span>🗺️</span> Temari i Blocs Didàctics
                    </h2>
                    <span class="text-[11px] text-slate-400 hidden sm:inline">Tria un bloc per a veure els seus reptes</span>
                </div>

                <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                    ${BLOCS.map(b => {
                        const isActive = b.id === currentBlocTab;
                        const isCurrentActiveBlock = b.id === activeBlocId;
                        return `
                            <button data-bloc-tab-id="${b.id}" class="btn-bloc-tab relative flex items-center gap-2 p-2 sm:p-2.5 rounded-xl text-left transition-all border ${isActive ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-blue-400 shadow-md shadow-blue-500/25 ring-2 ring-blue-500/40' : 'bg-slate-900/90 text-slate-400 border-slate-800 hover:text-white hover:bg-slate-800/80 hover:border-slate-700'}">
                                <span class="text-xl sm:text-2xl flex-shrink-0">${b.icon}</span>
                                <div class="flex-1 min-w-0">
                                    <div class="flex items-center gap-1">
                                        <span class="text-[10px] font-black uppercase tracking-wider ${isActive ? 'text-blue-100' : 'text-slate-400'}">Bloc ${b.numero}</span>
                                        ${isCurrentActiveBlock ? '<span class="text-[8px] px-1 rounded bg-amber-500/30 text-amber-300 border border-amber-500/40 font-black">ACTIU</span>' : ''}
                                    </div>
                                    <span class="text-xs font-bold block truncate ${isActive ? 'text-white' : 'text-slate-300'}">${b.titol}</span>
                                </div>
                            </button>
                        `;
                    }).join('')}
                </div>
            </div>

            <!-- Contingut del Bloc seleccionat -->
            <div class="mb-12 bg-slate-950/60 border border-slate-850 p-6 rounded-3xl shadow-xl">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-800">
                    <div class="flex items-center gap-3">
                        <div class="w-12 h-12 rounded-2xl bg-gradient-to-tr ${activeBloc.color} flex items-center justify-center text-2xl shadow-lg flex-shrink-0">
                            ${activeBloc.icon}
                        </div>
                        <div>
                            <div class="flex items-center gap-2">
                                <span class="text-xs font-extrabold uppercase tracking-widest text-slate-400">
                                    Bloc ${activeBloc.numero}
                                </span>
                                ${activeBloc.id === activeBlocId ? '<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-900/60 text-blue-300 border border-blue-600/40">⭐ Tema Actual (Reptes Oberts)</span>' : ''}
                                ${!hasUnlockedInBloc ? '<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700">🔒 Bloc provisionalment tancat</span>' : ''}
                            </div>
                            <h3 class="text-xl sm:text-2xl font-black text-white">
                                ${activeBloc.titol}
                            </h3>
                        </div>
                    </div>
                    <p class="text-xs sm:text-sm text-slate-400 max-w-md">
                        ${activeBloc.subtitol}
                    </p>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                    ${reptesHtml}
                </div>
            </div>
        </div>
    `;

    // Connectar esdeveniments dels botons de pestanyes
    document.querySelectorAll('.btn-bloc-tab').forEach(btn => {
        btn.addEventListener('click', () => {
            const blocId = btn.getAttribute('data-bloc-tab-id');
            if (blocId && blocId !== state.activeBlocTab) {
                sound.playClick();
                state.activeBlocTab = blocId;
                renderDashboard();
            }
        });
    });

    // Connectar esdeveniments dels botons de reptes
    document.querySelectorAll('.btn-start-repte').forEach(btn => {
        btn.addEventListener('click', () => {
            const repteId = btn.getAttribute('data-repte-id');
            sound.playClick();
            state.setView('repte', repteId);
        });
    });

    // Connectar esdeveniments de les caselles de tasques (Seguiment)
    const taskDetailTitle = document.getElementById('task-detail-title');
    document.querySelectorAll('.task-cell').forEach(cell => {
        const updateDetail = () => {
            if (!taskDetailTitle) return;
            const nom = cell.getAttribute('data-task-nom');
            const bloc = cell.getAttribute('data-task-bloc');
            const xp = cell.getAttribute('data-task-xp');
            const status = cell.getAttribute('data-task-status');
            let statusText = '';
            if (status === 'done') {
                statusText = '<span class="text-emerald-400 font-bold">✓ Superada (Tens la insígnia)</span>';
            } else if (status === 'failed') {
                statusText = '<span class="text-rose-400 font-bold">✗ No superada (Tasca ja passada a Aules)</span>';
            } else {
                statusText = '<span class="text-blue-300 font-bold">⏳ Pendent (Tasca futura)</span>';
            }
            taskDetailTitle.innerHTML = `<span class="text-white font-bold">${nom}</span> <span class="text-slate-400 font-normal">(${bloc} • +${xp} XP)</span> — ${statusText}`;
        };
        cell.addEventListener('mouseenter', updateDetail);
        cell.addEventListener('click', updateDetail);
    });

    // Connectar esdeveniments de les caselles d'Activitats Opcionals
    const optDetailTitle = document.getElementById('opt-task-detail-title');
    document.querySelectorAll('.opt-task-cell').forEach(cell => {
        const updateOptDetail = () => {
            if (!optDetailTitle) return;
            const nom = cell.getAttribute('data-opt-nom');
            const bloc = cell.getAttribute('data-opt-bloc');
            const xp = cell.getAttribute('data-opt-xp');
            const status = cell.getAttribute('data-opt-status');
            const statusLbl = cell.getAttribute('data-opt-status-label');
            const colorCls = status === 'done'
                ? 'text-emerald-400'
                : (status === 'in_progress' ? 'text-amber-300' : (status === 'closed' ? 'text-slate-400' : 'text-violet-300'));
            optDetailTitle.innerHTML = `<span class="text-white font-bold">${nom}</span> <span class="text-slate-400 font-normal">(${bloc} • +${xp} XP)</span> — <span class="${colorCls} font-bold">${statusLbl}</span>`;
        };
        cell.addEventListener('mouseenter', updateOptDetail);
        cell.addEventListener('click', () => {
            updateOptDetail();
            const tipus = cell.getAttribute('data-opt-tipus');
            const status = cell.getAttribute('data-opt-status');
            if (tipus === 'mecanografia' && status !== 'locked') {
                sound.playClick();
                state.setView('mecanografia');
            }
        });
    });

    document.getElementById('btn-hero-mecanografia')?.addEventListener('click', () => {
        sound.playClick();
        state.setView('mecanografia');
    });

    document.getElementById('btn-hero-vitrina')?.addEventListener('click', () => {
        sound.playClick();
        state.setView('vitrina');
    });
}

