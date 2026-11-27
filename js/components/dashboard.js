// Tauler principal de l'alumnat (Mapa de la Missió)
import { state } from '../state.js';
import { BLOCS } from '../data/continguts.js';
import { sound } from '../audio.js';

export function renderDashboard() {
    const main = document.getElementById('main-content');
    if (!main) return;

    const student = state.currentStudent;
    const progress = student ? (state.progress[student.id] || {}) : {};

    // Càlcul d'estadístiques
    let totalReptesCompletats = 0;
    Object.values(progress).forEach(p => {
        if (p.completat) totalReptesCompletats++;
    });

    // Construcció de la vista de blocs
    const blocsHtml = BLOCS.map(bloc => {
        const hasUnlocked = bloc.reptes.some(r => state.isRepteUnlocked(r.id));
        const reptesHtml = bloc.reptes.map(repte => {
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
                        <span class="text-xs font-bold text-amber-400 flex items-center gap-1">
                            🏆 ${repte.punts} punts en joc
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

        return `
            <div class="mb-12">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-800">
                    <div class="flex items-center gap-3">
                        <div class="w-12 h-12 rounded-2xl bg-gradient-to-tr ${bloc.color} flex items-center justify-center text-2xl shadow-lg">
                            ${bloc.icon}
                        </div>
                        <div>
                            <div class="flex items-center gap-2">
                                <span class="text-xs font-extrabold uppercase tracking-widest text-slate-400">
                                    Bloc ${bloc.numero}
                                </span>
                                ${bloc.numero === 2 ? '<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-900/60 text-blue-300 border border-blue-600/40">⭐ Tema Actual (Repte 1 Actiu)</span>' : ''}
                                ${!hasUnlocked ? '<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700">🔒 Bloc provisionalment tancat</span>' : ''}
                            </div>
                            <h3 class="text-xl sm:text-2xl font-black text-white">
                                ${bloc.titol}
                            </h3>
                        </div>
                    </div>
                    <p class="text-xs sm:text-sm text-slate-400 max-w-md">
                        ${bloc.subtitol}
                    </p>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                    ${reptesHtml}
                </div>
            </div>
        `;
    }).join('');

    main.innerHTML = `
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
            <!-- Capçalera Hero -->
            <div class="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 border border-slate-800 p-6 sm:p-10 mb-8 shadow-2xl">
                <div class="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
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

                    <!-- Estadístiques de progrés ràpid -->
                    <div class="flex items-center gap-4 bg-slate-900/80 border border-slate-800 p-4 rounded-2xl shadow-inner">
                        <div class="text-center px-3 border-r border-slate-800">
                            <span class="text-2xl sm:text-3xl font-black text-amber-400">
                                ${student ? student.punts : 0}
                            </span>
                            <span class="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">
                                Punts XP
                            </span>
                        </div>
                        <div class="text-center px-3 border-r border-slate-800">
                            <span class="text-2xl sm:text-3xl font-black text-emerald-400">
                                ${totalReptesCompletats}
                            </span>
                            <span class="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">
                                Reptes Fets
                            </span>
                        </div>
                        <div class="text-center px-3">
                            <span class="text-2xl sm:text-3xl font-black text-cyan-400">
                                ${student ? (student.grupId || student.classeId) : '1r ESO'}
                            </span>
                            <span class="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">
                                Grup
                            </span>
                        </div>
                    </div>
                </div>

                <!-- Banner Fast-Finisher: Mecanografia -->
                <div class="mt-6 pt-5 border-t border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-amber-950/20 border border-amber-900/30 p-4 rounded-2xl">
                    <div class="flex items-center gap-3">
                        <span class="text-3xl">⌨️</span>
                        <div>
                            <h4 class="text-sm font-black text-amber-200">
                                Has acabat prompte la tasca de hui a classe?
                            </h4>
                            <p class="text-xs text-amber-300/70">
                                Entra al <strong>Gimnàs de Mecanografia</strong> per a practicar la velocitat amb els dits i sumar punts extra per al rànquing.
                            </p>
                        </div>
                    </div>
                    <button id="btn-hero-mecanografia" class="px-4 py-2 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white font-extrabold text-xs rounded-xl shadow-md transition-all hover:scale-105 whitespace-nowrap">
                        Practicar Mecanografia ➔
                    </button>
                </div>
            </div>

            <!-- Mapa de Continguts i Reptes -->
            ${blocsHtml}
        </div>
    `;

    // Connectar esdeveniments dels botons de reptes
    document.querySelectorAll('.btn-start-repte').forEach(btn => {
        btn.addEventListener('click', () => {
            const repteId = btn.getAttribute('data-repte-id');
            sound.playClick();
            state.setView('repte', repteId);
        });
    });

    document.getElementById('btn-hero-mecanografia')?.addEventListener('click', () => {
        sound.playClick();
        state.setView('mecanografia');
    });
}
