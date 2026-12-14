// Classificació i Rànquing de l'alumnat
import { state } from '../state.js';
import { AVATARS } from '../data/defaultStudents.js';
import { getLevelForXP, INSIGNIES, NIVELLS } from '../data/gamificacio.js';
import { sound } from '../audio.js';

let activeFilter = null; // S'inicialitza automàticament a la classe de l'alumne o classe activa del docent
let ranquingFilterOwnerKey = null;
let lastSyncedRanquingClasse = null;

function ensureDefaultRanquingFilter(student, isTeacher, teacherClasses) {
    const ownerKey = (state.previewStudent?.id || student?.id || state.currentTeacher?.id || 'anon') + '_' + (isTeacher && !state.previewStudent ? `T_${state.teacherSessionNonce || 1}` : 'S');
    if (isTeacher && !state.previewStudent && teacherClasses.length > 0) {
        const activeGlobalClasse = state.getActiveTeacherClasseId();
        if (ranquingFilterOwnerKey !== ownerKey || !activeFilter || lastSyncedRanquingClasse !== activeGlobalClasse) {
            ranquingFilterOwnerKey = ownerKey;
            lastSyncedRanquingClasse = activeGlobalClasse;
            activeFilter = 'classe_' + activeGlobalClasse;
        }
        return;
    }
    if (ranquingFilterOwnerKey !== ownerKey || !activeFilter) {
        ranquingFilterOwnerKey = ownerKey;
        lastSyncedRanquingClasse = null;
        if (student) {
            activeFilter = 'classe'; // Per defecte la seua classe (BCE o FG)
        } else {
            activeFilter = 'global';
        }
    }
}

function triggerRanquingRefresh(force = false) {
    state.refreshStudentsFromCloud(force).then(changed => {
        if (changed && state.currentView === 'ranquing') {
            renderRanquing();
        }
    });
}

export function renderRanquing() {
    const main = document.getElementById('main-content');
    if (!main) return;

    const student = state.currentStudent;
    const isTeacher = state.isTeacherMode && !state.previewStudent;
    const teacherClasses = isTeacher ? state.getTeacherClasses() : [];
    ensureDefaultRanquingFilter(student, isTeacher, teacherClasses);
    const allStudents = [...state.students];

    // Ordenar per punts descendents
    allStudents.sort((a, b) => (b.punts || 0) - (a.punts || 0));

    // Aplicar filtres
    let filteredList = allStudents;
    if (activeFilter === 'classe' && student) {
        filteredList = allStudents.filter(s => s.classeId === student.classeId);
    } else if (activeFilter === 'grup' && student && student.grupId) {
        filteredList = allStudents.filter(s => s.grupId === student.grupId);
    } else if (isTeacher && activeFilter.startsWith('classe_')) {
        const targetClasse = activeFilter.replace('classe_', '');
        filteredList = allStudents.filter(s => s.classeId === targetClasse);
    }

    // Top 3 per al podi
    const top1 = filteredList[0] || null;
    const top2 = filteredList[1] || null;
    const top3 = filteredList[2] || null;

    // Generar files de la taula
    const rowsHtml = filteredList.length === 0 ? `
        <tr>
            <td colspan="5" class="text-center py-12 text-slate-400">
                <div class="text-3xl mb-2">🏆</div>
                <p class="font-bold text-sm text-slate-300">Encara no hi ha cap alumne registrat en este filtre.</p>
                <p class="text-xs text-slate-500 mt-1">Quan els alumnes entren amb el seu NIA i contrasenya, apareixeran ací ordenats per XP.</p>
            </td>
        </tr>
    ` : filteredList.map((s, idx) => {
        const isCurrent = student && s.id === student.id;
        const avatarObj = AVATARS.find(a => a.id === s.avatar) || AVATARS[0];
        const pos = idx + 1;
        const sLvl = getLevelForXP(s.punts || 0);
        const allBadgesCatalog = [...INSIGNIES, ...NIVELLS.map(n => ({ id: n.codi, nom: n.nom, imatge: n.imatge }))];
        const sForced = state.getActiveForcedPenaltyBadge(s);
        const sDestacada = sForced
            ? sForced.badge
            : (s.insigniaDestacada ? allBadgesCatalog.find(b => b.id === s.insigniaDestacada) : null);
        const isSForced = !!sForced;

        let medal = `#${pos}`;
        if (pos === 1) medal = '🥇';
        else if (pos === 2) medal = '🥈';
        else if (pos === 3) medal = '🥉';

        // Resolució de noms:
        // En mode professor/admin es prioritza el Nom Real complet. En mode alumne, l'àlies públic (o nom real si encara no té àlies).
        const primaryName = isTeacher
            ? (s.nomReal || s.alies || `Alumne ${s.nia || ''}`)
            : (s.alies || s.nomReal || `Alumne ${s.nia || ''}`);

        const aliasSubtext = (isTeacher && s.nomReal && s.alies)
            ? `<span class="text-[10px] text-purple-300 font-semibold">Àlies públic: «${s.alies}»</span>`
            : (isTeacher && !s.alies ? `<span class="text-[10px] text-amber-400/90 italic">Sense àlies (pendent de primer accés)</span>` : '');

        const sVipPill = state.renderVipTitlePillHtml(s, false);

        return `
            <tr class="border-b border-slate-800/80 transition-colors ${isCurrent ? 'bg-blue-950/40 text-blue-200 font-extrabold border-l-4 border-l-blue-500' : 'hover:bg-slate-800/40 text-slate-300'}">
                <td class="px-4 py-3.5 text-center text-sm font-black whitespace-nowrap">
                    ${medal}
                </td>
                <td class="px-4 py-3.5 flex items-center gap-2.5">
                    <span class="text-2xl">${avatarObj.icon}</span>
                    <div class="flex flex-col text-left">
                        <div class="flex items-center gap-1.5 flex-wrap">
                            <span class="text-sm font-bold text-white">${primaryName}</span>
                            ${sVipPill}
                            ${isCurrent ? '<span class="text-[9px] bg-blue-600 text-white px-1.5 py-0.2 rounded-full font-black">Tu</span>' : ''}
                            ${isTeacher && s.nia ? `<span class="text-[9px] font-mono text-cyan-300 bg-cyan-950/70 border border-cyan-800/60 px-1.5 py-0.2 rounded font-bold">NIA: ${s.nia}</span>` : ''}
                            <span class="text-[9px] font-black px-1.5 py-0.2 rounded ${sLvl.colorBadge} border border-slate-700" title="${sLvl.nom}">
                                ${sLvl.codi}
                            </span>
                            ${sDestacada ? `
                                <span class="inline-flex items-center gap-1 px-1.5 py-0.2 rounded ${isSForced ? 'bg-rose-950/90 border border-rose-500/80 text-rose-200' : 'bg-amber-950/60 border border-amber-500/40 text-amber-300'} text-[10px] font-black" title="${isSForced ? `⚠️ Sanció activa: ${sDestacada.nom} (${sForced.textDurada})` : `Insígnia destacada: ${sDestacada.nom}`}">
                                    <img src="${sDestacada.imatge}" alt="${sDestacada.nom}" class="w-4 h-4 object-contain rounded" />
                                    <span class="hidden sm:inline">${sDestacada.nom}</span>
                                    <span>${isSForced ? '⚠️' : '⭐'}</span>
                                </span>
                            ` : ''}
                        </div>
                        <div class="flex items-center gap-2 mt-0.5">
                            ${aliasSubtext}
                            <span class="text-[10px] text-slate-400 sm:hidden">
                                ${s.grupId || s.classeId}
                            </span>
                        </div>
                    </div>
                </td>
                <td class="px-4 py-3.5 text-xs text-slate-400 hidden sm:table-cell">
                    ${s.grupId ? `1r ${s.grupId.replace('1', '')}` : s.classeId}
                </td>
                <td class="px-4 py-3.5 text-xs text-slate-400 hidden md:table-cell">
                    Classe ${s.classeId}
                </td>
                <td class="px-4 py-3.5 text-right font-black text-amber-400 text-sm sm:text-base">
                    ${s.punts || 0} <span class="text-xs font-semibold text-slate-500">XP</span>
                </td>
            </tr>
        `;
    }).join('');

    let filterButtonsHtml = '';

    if (student) {
        filterButtonsHtml += `
            <button type="button" data-filter="classe" class="btn-filter-rank px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${activeFilter === 'classe' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'}">
                🏫 La meua Classe (${student.classeId})
            </button>
            <button type="button" data-filter="grup" class="btn-filter-rank px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${activeFilter === 'grup' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'}">
                👥 El meu Grup (${student.grupId || student.classeId})
            </button>
        `;
    } else if (isTeacher && teacherClasses.length > 0) {
        teacherClasses.forEach(c => {
            const isSel = activeFilter === 'classe_' + c.id;
            filterButtonsHtml += `
                <button type="button" data-filter="classe_${c.id}" class="btn-filter-rank px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${isSel ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30' : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'}">
                    🏫 Classe ${c.id} (${c.nom || c.id})
                </button>
            `;
        });
    }

    filterButtonsHtml += `
        <button type="button" data-filter="global" class="btn-filter-rank px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${activeFilter === 'global' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'}">
            🌍 Global 1r d'ESO
        </button>
    `;

    const heroSubtitle = isTeacher
        ? `<p class="text-xs sm:text-sm text-purple-200 mt-2 max-w-lg mx-auto"><strong>Mode Professorat:</strong> Visualitzant els noms reals oficials de l'alumnat, àlies i NIA per al seguiment docent.</p>`
        : `<p class="text-xs sm:text-sm text-slate-300 mt-2 max-w-lg mx-auto">Comprova com va la teua classe i el teu grup. Supera reptes i practica mecanografia per a pujar al podi!</p>`;

    main.innerHTML = `
        <div class="max-w-5xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
            <!-- Barra superior -->
            <div class="flex items-center justify-between gap-4 mb-6">
                <button type="button" id="btn-back-dashboard" class="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700/80 px-3.5 py-2 rounded-xl border border-slate-700 transition cursor-pointer">
                    ← Arrere
                </button>
                <button type="button" id="btn-refresh-ranquing" class="flex items-center gap-1.5 text-xs font-bold text-cyan-300 bg-cyan-950/60 hover:bg-cyan-900/60 px-3 py-2 rounded-xl border border-cyan-700/60 transition cursor-pointer" title="Actualitzar puntuacions des del servidor">
                    🔄 Actualitzar
                </button>
            </div>

            <!-- Hero Rànquing -->
            <div class="bg-gradient-to-r from-indigo-950 via-slate-900 to-purple-950 border border-indigo-900/50 rounded-3xl p-6 sm:p-8 mb-8 shadow-xl text-center">
                <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-900/50 border border-indigo-500/40 text-indigo-300 text-xs font-bold mb-2">
                    🏆 Tauler d'Honor de 1r d'ESO
                </div>
                <h1 class="text-2xl sm:text-4xl font-black text-white tracking-tight">
                    Classificació de Punts XP
                </h1>
                ${heroSubtitle}

                <!-- Selectors de filtre -->
                <div class="flex flex-wrap items-center justify-center gap-2 mt-6">
                    ${filterButtonsHtml}
                </div>
            </div>

            <!-- Podi dels 3 millors -->
            ${top1 ? `
                <div class="grid grid-cols-3 gap-2.5 sm:gap-5 max-w-2xl mx-auto mb-8 items-end">
                    <!-- Segon lloc -->
                    ${top2 ? renderPodiumCard(top2, 2, '🥈', 'min-h-[160px] sm:min-h-[180px] bg-slate-800/80 border-slate-700', isTeacher) : '<div></div>'}
                    
                    <!-- Primer lloc -->
                    ${renderPodiumCard(top1, 1, '🥇', 'min-h-[185px] sm:min-h-[210px] bg-gradient-to-t from-amber-950/70 to-amber-900/50 border-2 border-amber-400 shadow-xl shadow-amber-500/20', isTeacher)}
                    
                    <!-- Tercer lloc -->
                    ${top3 ? renderPodiumCard(top3, 3, '🥉', 'min-h-[150px] sm:min-h-[170px] bg-slate-800/70 border-slate-700', isTeacher) : '<div></div>'}
                </div>
            ` : ''}

            <!-- Taula de classificació -->
            <div class="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
                <div class="overflow-x-auto">
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr class="bg-slate-950/80 border-b border-slate-800 text-[11px] font-black uppercase tracking-wider text-slate-400">
                                <th class="px-4 py-3 text-center w-16">Pos</th>
                                <th class="px-4 py-3">${isTeacher ? 'Alumne (Nom Real / Àlies)' : 'Alumne (Àlies)'}</th>
                                <th class="px-4 py-3 hidden sm:table-cell">Grup</th>
                                <th class="px-4 py-3 hidden md:table-cell">Classe</th>
                                <th class="px-4 py-3 text-right">Punts XP</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${rowsHtml}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;

    document.getElementById('btn-back-dashboard')?.addEventListener('click', () => {
        sound.playClick();
        state.goBack();
    });

    document.getElementById('btn-refresh-ranquing')?.addEventListener('click', () => {
        sound.playClick();
        triggerRanquingRefresh(true);
    });

    document.querySelectorAll('.btn-filter-rank').forEach(btn => {
        btn.addEventListener('click', () => {
            activeFilter = btn.getAttribute('data-filter');
            if (isTeacher && activeFilter && activeFilter.startsWith('classe_')) {
                const targetClasse = activeFilter.replace('classe_', '');
                if (state.setActiveTeacherClasseId(targetClasse)) {
                    lastSyncedRanquingClasse = targetClasse;
                }
            }
            sound.playClick();
            renderRanquing();
        });
    });

    // Sincronització automàtica en segon pla en obrir el rànquing
    triggerRanquingRefresh(false);
}

function renderPodiumCard(st, pos, medal, classes, isTeacher = false) {
    const avatarObj = AVATARS.find(a => a.id === st.avatar) || AVATARS[0];
    const sLvl = getLevelForXP(st.punts || 0);
    const displayName = isTeacher
        ? (st.nomReal || st.alies || `Alumne ${st.nia || ''}`)
        : (st.alies || st.nomReal || `Alumne ${st.nia || ''}`);
    const aliasInfo = (isTeacher && st.nomReal && st.alies)
        ? `<span class="text-[10px] text-purple-300 font-semibold block truncate max-w-full">«${st.alies}»</span>`
        : (isTeacher && !st.alies ? `<span class="text-[9px] text-amber-400/90 font-medium italic block truncate max-w-full">Pendent d'àlies</span>` : '');

    const vipPillPodium = state.renderVipTitlePillHtml(st, true);

    return `
        <div class="flex flex-col items-center justify-between p-3 sm:p-4 rounded-2xl border text-center shadow-lg transition-transform hover:scale-[1.02] ${classes}">
            <div class="flex flex-col items-center w-full">
                <span class="text-2xl sm:text-3xl filter drop-shadow">${medal}</span>
                <span class="text-3xl sm:text-4xl my-1.5 filter drop-shadow">${avatarObj.icon}</span>
                <span class="text-xs sm:text-sm font-extrabold text-white truncate max-w-full px-1" title="${displayName}">
                    ${displayName}
                </span>
                ${vipPillPodium ? `<div class="mt-0.5 max-w-full">${vipPillPodium}</div>` : ''}
                ${aliasInfo}
                <span class="text-[10px] font-bold text-slate-400 mt-0.5">
                    ${st.grupId || st.classeId} • Nivell ${sLvl.codi}
                </span>
            </div>
            <div class="mt-2 pt-2 border-t border-white/10 w-full">
                <span class="text-xs sm:text-sm font-black text-amber-400">
                    ⚡ ${st.punts || 0} XP
                </span>
            </div>
        </div>
    `;
}
