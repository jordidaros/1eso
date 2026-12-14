// Tauler principal de l'alumnat (Mapa de la Missió) amb disseny per Pestanyes (Estil PIAR)
import { state } from '../state.js';
import { BLOCS } from '../data/continguts.js';
import { sound } from '../audio.js';
import { getLevelForXP, CURRICULAR_TASKS, getBadgeById } from '../data/gamificacio.js';

export function renderDashboard() {
    const main = document.getElementById('main-content');
    if (!main) return;

    const student = state.currentStudent;
    const progress = student ? (state.progress[student.id] || {}) : {};
    const lvl = getLevelForXP(student ? student.punts : 0);

    // Determinar dinàmicament el Bloc Actiu (per defecte sempre Bloc 1 de moment, com ha demanat el professor)
    const activeBlocId = (() => {
        // En mode professor o si es consulta la classe, mirar la configuració real d'obertura de reptes de l'aula
        const classeId = (state.currentStudent && state.currentStudent.classeId) || (state.previewStudent && state.previewStudent.classeId) || state.getActiveTeacherClasseId();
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

    // Dades d'insígnies i classe de l'alumne (per a Hero, targetes dels blocs i panell de seguiment)
    const unlockedBadges = student ? state.getStudentBadges(student.id) : [];
    const manualBadges = (student && Array.isArray(student.insignies)) ? student.insignies : [];
    const studentClasseId = student ? student.classeId : null;

    // Una tasca es considera completada si consta al progrés web O ja té la insígnia oficial atorgada
    const isRepteCompletedByStudent = (repteId) => {
        if (!repteId) return false;
        const p = progress[repteId];
        return !!(p && p.completat) || unlockedBadges.includes(repteId);
    };

    // Detectar sempre la PRIMERA tasca pendent (no feta) que estiga OBERTA seguint l'ordre del temari (B1 -> B5)
    const bloc1 = BLOCS.find(b => b.id === 'B1');
    const blocAct = BLOCS.find(b => b.id === activeBlocId) || bloc1;

    let activeRepteHui = null;
    let activeRepteBloc = null;
    let heroBlocTitol = `${blocAct.titol}`;
    let heroBadgeText = 'Següent tasca pendent';
    let heroButtonText = 'Començar el Repte de hui 🚀';

    // 1. Primera tasca oberta i pendent en ordre curricular (B1 -> B5)
    for (const b of BLOCS) {
        const candidate = (b.reptes || []).find(r => state.isRepteUnlocked(r.id) && !isRepteCompletedByStudent(r.id));
        if (candidate) {
            activeRepteHui = candidate;
            activeRepteBloc = b;
            break;
        }
    }

    // 2. Si totes les tasques obertes ja estan fetes, mostrar l'última oberta (la més recent) en mode revisió
    if (!activeRepteHui) {
        for (let i = BLOCS.length - 1; i >= 0; i--) {
            const b = BLOCS[i];
            const reptes = b.reptes || [];
            for (let j = reptes.length - 1; j >= 0; j--) {
                if (state.isRepteUnlocked(reptes[j].id)) {
                    activeRepteHui = reptes[j];
                    activeRepteBloc = b;
                    break;
                }
            }
            if (activeRepteHui) break;
        }
    }

    const isRepteHuiCompleted = activeRepteHui ? isRepteCompletedByStudent(activeRepteHui.id) : false;

    if (activeRepteHui) {
        if (!isRepteHuiCompleted) {
            if (activeRepteHui.id === 'B1_R0') {
                heroBlocTitol = 'Bloc 1: Identitat Digital';
                heroBadgeText = 'Següent tasca pendent (+25 XP)';
                heroButtonText = 'Començar el Tour Virtual 🚀';
            } else if (activeRepteHui.id === 'B1_FINAL') {
                heroBlocTitol = 'Bloc 1: Missió Especial';
                heroBadgeText = 'Següent tasca pendent (+50 XP)';
                heroButtonText = 'Entrar a l\'Escape Room 🚀';
            } else {
                heroBlocTitol = activeRepteBloc ? `Bloc ${activeRepteBloc.numero}: ${activeRepteBloc.titol}` : blocAct.titol;
                heroBadgeText = 'Següent tasca pendent';
                heroButtonText = `Començar ${activeRepteHui.titol} 🚀`;
            }
        } else {
            heroBlocTitol = activeRepteBloc ? `Bloc ${activeRepteBloc.numero}: ${activeRepteBloc.titol}` : blocAct.titol;
            heroBadgeText = '✓ Al dia! (Revisió)';
            heroButtonText = 'Revisar Repte ➔';
        }
    }

    // Icona SVG nítida del check verd al costat de la puntuació aconseguida
    const greenCheckSvg = `<svg class="w-4 h-4 text-emerald-400 shrink-0 drop-shadow-[0_0_6px_rgba(52,211,153,0.75)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-label="Puntuació aconseguida" title="Puntuació aconseguida"><polyline points="20 6 9 17 4 12"></polyline></svg>`;

    // Obtenir el bloc seleccionat per la pestanya
    const activeBloc = BLOCS.find(b => b.id === currentBlocTab) || BLOCS[0]; // fallback a Bloc 1

    // Renderitzar els reptes del bloc seleccionat
    const hasUnlockedInBloc = activeBloc.reptes.some(r => state.isRepteUnlocked(r.id));
    const reptesHtml = activeBloc.reptes.map(repte => {
        const isUnlocked = state.isRepteUnlocked(repte.id);
        const userProg = progress[repte.id];
        const isCompletedWeb = !!(userProg && userProg.completat);
        const puntsGuanyatsWeb = userProg ? (userProg.punts || 0) : 0;

        const isWebOnly = repte.id === 'B1_R0' || repte.id === 'B1_FINAL';
        const badgeDef = getBadgeById(repte.id);
        const hasManualBadge = manualBadges.includes(repte.id);
        const webMaxXP = typeof repte.punts === 'number' ? repte.punts : 0;
        const fallbackTotalXP = repte.puntsTotals || (repte.id && repte.id.startsWith('B2_') ? 75 : (repte.id && repte.id.startsWith('B3_') ? 125 : (repte.id === 'B4_P2' ? 325 : (repte.id === 'B4_P1' ? 125 : (repte.id && repte.id.startsWith('B5_') ? 325 : (repte.punts || 50))))));
        const aulesXP = isWebOnly ? 0 : (badgeDef ? badgeDef.punts : Math.max(0, fallbackTotalXP - webMaxXP));
        const totalXP = isWebOnly ? (webMaxXP || (badgeDef ? badgeDef.punts : 25)) : (aulesXP + webMaxXP);
        const isHybrid = !isWebOnly && webMaxXP > 0;
        const isPast = student ? state.isTascaPassada(repte.id, studentClasseId) : false;

        // Estat oficial de la tasca:
        // - Web-only (Tour / Escape): completada a la web o insígnia atorgada
        // - Aules / Mixtes: insígnia oficial (superada a Aules >= 5)
        const isOfficialPassed = isWebOnly ? (isCompletedWeb || hasManualBadge) : hasManualBadge;
        const isFailedPast = !isOfficialPassed && isPast;

        let badgeHtml = '';
        let cardClass = '';
        let dividerClass = 'border-slate-800/80';

        if (isOfficialPassed) {
            // Tasca superada: ressaltat verd i sense píndola superior dreta
            badgeHtml = '';
            cardClass = 'border-2 border-emerald-500/80 bg-gradient-to-br from-emerald-950/75 via-emerald-950/40 to-slate-900/95 shadow-emerald-950/50 hover:border-emerald-400 hover:shadow-emerald-500/20';
            dividerClass = 'border-emerald-800/60';
        } else if (isFailedPast) {
            // Tasca acabada / passada i NO superada: ressaltat roig
            badgeHtml = `
                <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-rose-950/90 text-rose-300 border border-rose-500/60 shadow-sm">
                    ✗ No superada
                </span>
            `;
            cardClass = 'border-2 border-rose-500/80 bg-gradient-to-br from-rose-950/75 via-rose-950/40 to-slate-900/95 shadow-rose-950/50 hover:border-rose-400 hover:shadow-rose-500/20';
            dividerClass = 'border-rose-800/60';
        } else if (isCompletedWeb) {
            // Tasca oberta on ja ha completat la part web (pendent de nota oficial d'Aules)
            badgeHtml = `
                <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-blue-950/80 text-cyan-300 border border-cyan-500/50 shadow-sm">
                    ${webMaxXP > 0 ? `✓ Web (+${puntsGuanyatsWeb} XP)` : '📋 Guia Completada'}
                </span>
            `;
            cardClass = 'border border-blue-500/60 bg-slate-900/90 hover:border-cyan-400 hover:shadow-blue-950/50';
        } else if (isUnlocked) {
            // Tasca oberta no completada: deixar com estava
            badgeHtml = `
                <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-blue-950/80 text-blue-300 border border-blue-600/50">
                    ${webMaxXP === 0 ? '📋 Guia Disponible' : `⚡ Disponible (+${webMaxXP} XP)`}
                </span>
            `;
            cardClass = 'border border-blue-600/40 bg-slate-900/90 hover:border-blue-500 hover:shadow-blue-950/50';
        } else {
            // Tasca futura bloquejada: deixar com estava
            badgeHtml = `
                <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-slate-800 text-slate-400 border border-slate-700">
                    🔒 Pendent d'obrir pel professor
                </span>
            `;
            cardClass = 'border border-slate-800 bg-slate-900/40 opacity-70 cursor-not-allowed';
        }

        // Construcció de la puntuació inferior esquerra + check verd quan s'ha aconseguit
        let scoreHtml = '';
        if (isWebOnly) {
            const earnedWeb = isOfficialPassed;
            scoreHtml = `
                <span class="text-xs font-black ${earnedWeb ? 'text-emerald-300' : 'text-amber-400'} flex items-center gap-1.5">
                    <span>🏆 +${totalXP} XP</span>
                    ${earnedWeb ? greenCheckSvg : ''}
                </span>
            `;
        } else if (!isHybrid) {
            // Tasca 100% Aules (webMaxXP === 0)
            scoreHtml = `
                <span class="text-xs font-black ${isOfficialPassed ? 'text-emerald-300' : 'text-amber-400'} flex items-center gap-1.5">
                    <span>🏆 +${aulesXP} XP (Aules)</span>
                    ${isOfficialPassed ? greenCheckSvg : ''}
                </span>
            `;
        } else {
            // Tasca mixta (Aules + Web)
            const showBreakdown = isUnlocked || isCompletedWeb;
            if (!showBreakdown && (isOfficialPassed || isFailedPast)) {
                // Part web tancada i tasca ja avaluada a Aules (p. ex. Bloc 1 enguany): mostrar la puntuació oficial d'Aules
                scoreHtml = `
                    <span class="text-xs font-black ${isOfficialPassed ? 'text-emerald-300' : 'text-amber-400'} flex items-center gap-1.5" title="Puntuació oficial a Aules (+${aulesXP} XP)">
                        <span>🏆 +${aulesXP} XP (Aules)</span>
                        ${isOfficialPassed ? greenCheckSvg : ''}
                    </span>
                `;
            } else if (showBreakdown && (isOfficialPassed || isCompletedWeb)) {
                // Desglossament clar quan Web i Aules conviuen i alguna part ja està aconseguida
                const webGotFull = isCompletedWeb && puntsGuanyatsWeb >= webMaxXP;
                const webText = isCompletedWeb
                    ? (puntsGuanyatsWeb < webMaxXP ? `Web +${puntsGuanyatsWeb}/${webMaxXP}` : `Web +${puntsGuanyatsWeb}`)
                    : `Web +${webMaxXP}`;
                scoreHtml = `
                    <div class="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-black leading-tight" title="Aules: +${aulesXP} XP · Web: +${webMaxXP} XP">
                        <span class="${isOfficialPassed ? 'text-emerald-300' : 'text-amber-400'} inline-flex items-center gap-1">
                            <span>🏆 Aules +${aulesXP}</span>
                            ${isOfficialPassed ? greenCheckSvg : ''}
                        </span>
                        <span class="text-slate-600">·</span>
                        <span class="${isCompletedWeb ? (webGotFull ? 'text-emerald-300' : 'text-cyan-300') : 'text-slate-400'} inline-flex items-center gap-1">
                            <span>${webText} XP</span>
                            ${isCompletedWeb && puntsGuanyatsWeb > 0 ? greenCheckSvg : ''}
                        </span>
                    </div>
                `;
            } else {
                // Oberta sense començar o futura bloquejada
                scoreHtml = `
                    <span class="text-xs font-black text-amber-400 flex items-center gap-1" title="Aules (+${aulesXP} XP) + Web (+${webMaxXP} XP)">
                        🏆 +${totalXP} XP
                    </span>
                `;
            }
        }

        // Botó d'acció inferior dret
        let actionBtnHtml = '';
        if (isUnlocked) {
            const isReview = isCompletedWeb || (isWebOnly && isOfficialPassed);
            const btnStyle = isReview
                ? 'bg-slate-800/90 hover:bg-slate-700 text-emerald-300 border border-emerald-600/60'
                : (isOfficialPassed
                    ? 'bg-emerald-700/80 hover:bg-emerald-600 text-white border border-emerald-400/50 hover:scale-105'
                    : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-blue-500/20 hover:scale-105');
            actionBtnHtml = `
                <button data-repte-id="${repte.id}" class="btn-start-repte px-4 py-2 rounded-xl text-xs font-extrabold transition-all shadow-md shrink-0 ${btnStyle}">
                    ${isReview ? 'Revisar / Repetir' : 'Començar Repte 🚀'}
                </button>
            `;
        } else if (isOfficialPassed) {
            actionBtnHtml = `
                <span class="px-3 py-1.5 rounded-xl text-xs font-extrabold bg-emerald-950/90 text-emerald-300 border border-emerald-500/50 shrink-0">
                    ✓ Superada
                </span>
            `;
        } else if (isFailedPast) {
            actionBtnHtml = `
                <span class="px-3 py-1.5 rounded-xl text-xs font-extrabold bg-rose-950/90 text-rose-300 border border-rose-500/50 shrink-0">
                    Tancada
                </span>
            `;
        } else {
            actionBtnHtml = `
                <button disabled class="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-800 text-slate-500 cursor-not-allowed shrink-0">
                    Bloquejat
                </button>
            `;
        }

        return `
            <div class="repte-card relative p-5 rounded-2xl transition-all duration-200 shadow-lg flex flex-col justify-between ${cardClass}">
                <div>
                    <div class="flex items-center justify-between gap-2 mb-3">
                        <span class="text-xs font-black uppercase tracking-wider ${isOfficialPassed ? 'text-emerald-300/90' : (isFailedPast ? 'text-rose-300/90' : 'text-slate-400')}">
                            ${repte.etiqueta || `Repte ${repte.numero || ''}`}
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

                <div class="mt-auto pt-3 border-t ${dividerClass} flex items-center justify-between gap-2">
                    ${scoreHtml}
                    ${actionBtnHtml}
                </div>
            </div>
        `;
    }).join('');

    // Càlcul del seguiment de les 28 tasques curriculars de l'alumne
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
    const optNormalItems = optProg.items.filter(o => o.tipus === 'insignia');
    const optGymItems = optProg.items.filter(o => o.tipus === 'mecanografia');
    const optNormalDone = optNormalItems.filter(o => o.status === 'done').length;
    const optGymDone = optGymItems.filter(o => o.status === 'done').length;

    const tasksPanelHtml = `
        <div class="mb-8 p-5 sm:p-6 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl relative overflow-hidden">
            <!-- Capçalera Unificada del Panell -->
            <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-800">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-xl flex-shrink-0 shadow-inner">
                        📋
                    </div>
                    <div>
                        <div class="flex items-center gap-1.5 flex-wrap">
                            <h3 class="text-base sm:text-lg font-black text-white">
                                Seguiment de Tasques i Progrés
                            </h3>
                            <span class="text-[10px] font-black px-2 py-0.5 rounded-full bg-blue-900/60 text-blue-300 border border-blue-600/50">
                                ${totalTasksCount} Oficials
                            </span>
                            <span class="text-[10px] font-black px-2 py-0.5 rounded-full bg-slate-700/80 text-slate-200 border border-slate-500/70">
                                ${optNormalItems.length} Opcional
                            </span>
                            <span class="text-[10px] font-black px-2 py-0.5 rounded-full bg-slate-800 text-orange-300 border border-orange-500/70">
                                ⌨️ ${optGymItems.length} Gimnàs
                            </span>
                        </div>
                        <p class="text-xs text-slate-400 mt-0.5">
                            Passa el ratolí per qualsevol casella (oficial, opcional o gimnàs) per a veure'n el detall. Clica un bloc de Mecanografia per entrenar.
                        </p>
                    </div>
                </div>

                <div class="flex items-center gap-2.5 flex-wrap">
                    <span class="text-xs text-slate-300 font-bold">
                        <strong class="text-emerald-400 font-black">${completedTasksCount}</strong>/${totalTasksCount} oficials
                    </span>
                    <span class="px-2.5 py-0.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-black ${pctTasks >= 80 ? 'text-emerald-400' : (pctTasks >= 50 ? 'text-amber-400' : 'text-blue-400')}">
                        ${pctTasks}%
                    </span>
                </div>
            </div>

            <!-- Contenidor Únic de Barres (Oficials dalt + Opcionals i Gimnàs just baix) -->
            <div class="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800/80 shadow-inner overflow-x-auto scrollbar-thin space-y-2.5">
                <!-- Fila 1: 28 Tasques Curriculars -->
                <div class="flex items-center gap-3 min-w-[580px]">
                    <div class="flex items-center gap-1 sm:gap-1.5 flex-1">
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
                                cellClass = 'bg-[#004b87] hover:bg-[#003b6b] text-blue-200/70 border border-blue-900/60';
                                cellIcon = '<span class="text-[9px] sm:text-[10px] leading-none opacity-80">⏳</span>';
                                titleStatus = '⏳ Pendent (Tasca futura encara no oberta)';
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
                    <div class="w-24 text-right shrink-0 pl-2 border-l border-slate-800">
                        <span class="text-sm sm:text-base font-black text-white font-mono leading-none block">${pctTasks}%</span>
                        <span class="text-[10px] font-bold text-slate-400">${completedTasksCount}/${totalTasksCount} of.</span>
                    </div>
                </div>

                <!-- Fila 2: Opcionals + Gimnàs de Mecanografia (mateix estil i colors que el Panell Docent) -->
                <div class="flex items-center gap-3 min-w-[580px] pt-2 border-t border-slate-800/75">
                    <div class="flex items-center gap-1.5 flex-1">
                        ${optProg.items.map((opt, idx) => {
                            const separator = idx === optNormalItems.length ? '<span class="w-px h-6 bg-slate-700/80 mx-0.5 shrink-0"></span>' : '';

                            if (opt.tipus === 'mecanografia') {
                                const pctMeca = opt.totalLessons > 0 ? Math.round((opt.doneLessons / opt.totalLessons) * 100) : 0;
                                if (opt.status === 'done') {
                                    const statusLabel = '✓ Completat (5/5 lliçons)';
                                    return `${separator}
                                        <div
                                            data-opt-id="${opt.id}"
                                            data-opt-tipus="${opt.tipus}"
                                            data-opt-nom="${opt.nom}"
                                            data-opt-bloc="${opt.bloc}"
                                            data-opt-xp="${opt.xp}"
                                            data-opt-status="${opt.status}"
                                            data-opt-status-label="${statusLabel}"
                                            title="${opt.nom} (${opt.bloc} • +${opt.xp} XP) — ${statusLabel}"
                                            class="opt-task-cell flex-1 h-7 sm:h-8 px-2 rounded-md flex items-center justify-center text-[11px] font-black whitespace-nowrap cursor-pointer transition-all duration-200 hover:scale-[1.03] hover:z-10 bg-[#5cb85c] hover:bg-[#4cae4c] text-white border border-emerald-400/80 shadow-sm"
                                        >
                                            ✓ ${opt.short}
                                        </div>
                                    `;
                                }
                                const isLocked = opt.status === 'locked';
                                const baseCls = isLocked
                                    ? 'bg-slate-900/90 hover:bg-slate-800/90 text-slate-400 border border-slate-700/80'
                                    : 'bg-slate-800/95 hover:bg-slate-700/95 text-orange-100 border border-orange-500/80 shadow-sm';
                                const statusLabel = isLocked
                                    ? `⏳ Bloc pendent d'obrir pel professorat (${opt.doneLessons}/${opt.totalLessons} lliçons)`
                                    : (opt.doneLessons > 0 ? `⌨️ En progrés (${opt.doneLessons}/${opt.totalLessons} lliçons • ${pctMeca}%)` : `⌨️ Disponible al Gimnàs (0/${opt.totalLessons} lliçons)`);
                                const labelTxt = isLocked ? `⏳ ${opt.short}` : opt.short;
                                return `${separator}
                                    <div
                                        data-opt-id="${opt.id}"
                                        data-opt-tipus="${opt.tipus}"
                                        data-opt-nom="${opt.nom}"
                                        data-opt-bloc="${opt.bloc}"
                                        data-opt-xp="${opt.xp}"
                                        data-opt-status="${opt.status}"
                                        data-opt-status-label="${statusLabel}"
                                        title="${opt.nom} (${opt.bloc} • +${opt.xp} XP) — ${statusLabel}"
                                        class="opt-task-cell relative overflow-hidden flex-1 h-7 sm:h-8 px-2 rounded-md flex items-center justify-center text-[11px] font-black whitespace-nowrap cursor-pointer transition-all duration-200 hover:scale-[1.03] hover:z-10 ${baseCls}"
                                    >
                                        ${pctMeca > 0 ? `<div class="absolute inset-y-0 left-0 bg-[#f97316] transition-all" style="width:${pctMeca}%"></div>` : ''}
                                        <span class="relative z-10 drop-shadow-[0_1px_1px_rgba(0,0,0,0.75)]">${labelTxt}</span>
                                    </div>
                                `;
                            }

                            // Activitat opcional (insígnia)
                            let cellClass = '';
                            let cellLabel = opt.short;
                            let statusLabel = '';
                            if (opt.status === 'done') {
                                cellClass = 'bg-[#5cb85c] hover:bg-[#4cae4c] text-white border border-emerald-400/80 shadow-sm';
                                cellLabel = `✓ ${opt.short}`;
                                statusLabel = '✓ Superada (Insígnia Superador)';
                            } else if (opt.status === 'closed') {
                                cellClass = 'bg-slate-600 hover:bg-slate-500 text-slate-100 border border-slate-400/70 shadow-sm';
                                cellLabel = `🔒 ${opt.short}`;
                                statusLabel = '🔒 Opcional tancada / fora de termini (sense penalització)';
                            } else {
                                cellClass = 'bg-violet-700/80 hover:bg-violet-600 text-violet-100 border border-violet-400/60 shadow-sm';
                                cellLabel = opt.short;
                                statusLabel = '★ Opcional disponible';
                            }
                            return `${separator}
                                <div
                                    data-opt-id="${opt.id}"
                                    data-opt-tipus="${opt.tipus}"
                                    data-opt-nom="${opt.nom}"
                                    data-opt-bloc="${opt.bloc}"
                                    data-opt-xp="${opt.xp}"
                                    data-opt-status="${opt.status}"
                                    data-opt-status-label="${statusLabel}"
                                    title="${opt.nom} (${opt.bloc} • +${opt.xp} XP) — ${statusLabel}"
                                    class="opt-task-cell flex-1 h-7 sm:h-8 px-2 rounded-md flex items-center justify-center text-[11px] font-black whitespace-nowrap cursor-pointer transition-all duration-200 hover:scale-[1.03] hover:z-10 ${cellClass}"
                                >
                                    ${cellLabel}
                                </div>
                            `;
                        }).join('')}
                    </div>
                    <div class="w-24 text-right shrink-0 pl-2 border-l border-slate-800 text-[10px] font-black leading-tight">
                        <span class="${optNormalDone === optNormalItems.length ? 'text-emerald-400' : 'text-slate-300'} block">${optNormalDone}/${optNormalItems.length} opt.</span>
                        <span class="text-orange-300 block">${optGymDone}/${optGymItems.length} gym</span>
                    </div>
                </div>
            </div>

            <!-- Únic Quadre Interactiu de Detall + Llegenda Unificada (per a les 2 barres) -->
            <div id="task-detail-strip" class="mt-3 p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 text-xs text-slate-300 flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-2 min-w-0">
                    <span class="text-slate-500 font-bold shrink-0">ℹ️ Detall:</span>
                    <span id="task-detail-title" class="font-bold text-slate-300 truncate">Passa el ratolí per qualsevol casella per a veure els seus detalls</span>
                </div>
                <div class="flex flex-wrap items-center gap-3 text-[11px] shrink-0">
                    <span class="flex items-center gap-1 text-emerald-400 font-semibold" title="Tasques o blocs completats">
                        <span class="w-3 h-3 rounded bg-[#5cb85c] inline-block border border-emerald-400"></span> Superada (${completedTasksCount})
                    </span>
                    <span class="flex items-center gap-1 text-rose-400 font-semibold" title="Tasques oficials vençudes a Aules no aconseguides">
                        <span class="w-3 h-3 rounded bg-[#c9302c] inline-block border border-rose-500"></span> No superada (${failedTasksCount})
                    </span>
                    <span class="flex items-center gap-1 text-blue-300 font-semibold" title="Tasques oficials de pròximes sessions (pendents d'obrir)">
                        <span class="w-3 h-3 rounded bg-[#004b87] inline-block border border-blue-900"></span> Pendent ⏳ (${pendingTasksCount})
                    </span>
                    <span class="text-slate-700">|</span>
                    <span class="flex items-center gap-1 text-slate-300 font-semibold" title="Activitat opcional fora de termini no feta (tancada, sense penalització)">
                        <span class="w-3 h-3 rounded bg-slate-600 inline-block border border-slate-400"></span> Opt. tancada 🔒
                    </span>
                    <span class="flex items-center gap-1 text-orange-300 font-semibold" title="Blocs del Gimnàs de Mecanografia (barra de progrés)">
                        <span class="inline-flex overflow-hidden w-4 h-3 rounded bg-slate-800 border border-orange-500"><span class="w-1/2 h-full bg-[#f97316]"></span></span> Gimnàs
                    </span>
                </div>
            </div>

            <!-- Mini desglossament per blocs -->
            <div class="mt-3 pt-3 border-t border-slate-800/60 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
                <span class="font-bold text-slate-300">Progrés per blocs:</span>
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
                    <span class="px-2 py-0.5 rounded-lg bg-slate-950 border ${optNormalDone === optNormalItems.length ? 'text-emerald-400 border-emerald-800' : 'text-slate-300 border-slate-600/70'}">
                        <strong>⭐ Opt:</strong> ${optNormalDone}/${optNormalItems.length}
                    </span>
                    <span class="px-2 py-0.5 rounded-lg bg-slate-950 border ${optGymDone === optGymItems.length ? 'text-emerald-400 border-emerald-800' : 'text-orange-300 border-orange-500/40'}">
                        <strong>⌨️ Gym:</strong> ${optGymDone}/${optGymItems.length}
                    </span>
                </div>
            </div>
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
                                    ${activeRepteHui.etiqueta ? `${activeRepteHui.etiqueta}: ` : (activeRepteHui.numero !== undefined ? `Repte ${activeRepteHui.numero}: ` : '')}${activeRepteHui.titol}
                                </h3>
                                <p class="text-xs text-slate-300 mt-0.5">
                                    ${isRepteHuiCompleted ? '✓ Ja has completat totes les tasques obertes! Pots revisar este repte o practicar mecanografia.' : activeRepteHui.descripcio}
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

    // Connectar esdeveniments de les caselles d'Activitats Opcionals i Gimnàs (mateix quadre de detall)
    document.querySelectorAll('.opt-task-cell').forEach(cell => {
        const updateOptDetail = () => {
            if (!taskDetailTitle) return;
            const nom = cell.getAttribute('data-opt-nom');
            const bloc = cell.getAttribute('data-opt-bloc');
            const xp = cell.getAttribute('data-opt-xp');
            const status = cell.getAttribute('data-opt-status');
            const tipus = cell.getAttribute('data-opt-tipus');
            const statusLbl = cell.getAttribute('data-opt-status-label');
            const colorCls = status === 'done'
                ? 'text-emerald-400'
                : (tipus === 'mecanografia' ? 'text-orange-300' : (status === 'closed' ? 'text-slate-300' : 'text-violet-300'));
            taskDetailTitle.innerHTML = `<span class="text-white font-bold">${nom}</span> <span class="text-slate-400 font-normal">(${bloc} • +${xp} XP)</span> — <span class="${colorCls} font-bold">${statusLbl}</span>`;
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

