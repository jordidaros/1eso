// Vitrina d'Insígnies i Medalles de l'Alumnat
import { state } from '../state.js';
import { INSIGNIES, NIVELLS, CATEGORIES_INSIGNIA, getLevelForXP } from '../data/gamificacio.js';
import { sound } from '../audio.js';

let currentFilter = 'totes'; // 'totes', 'desbloquejades', 'nivells', 'pro', 'activitats', 'especials', 'kahoots'
let showPenaltiesGuide = false;

export function renderVitrina() {
    const main = document.getElementById('main-content');
    if (!main) return;

    const student = state.currentStudent;
    const isTeacher = state.isTeacherMode;

    if (!student && !isTeacher) {
        main.innerHTML = `
            <div class="max-w-4xl mx-auto px-4 py-16 text-center animate-fade-in">
                <div class="w-20 h-20 mx-auto rounded-3xl bg-slate-900 border border-slate-800 flex items-center justify-center text-4xl mb-4 shadow-xl">
                    🔒
                </div>
                <h2 class="text-2xl font-black text-white mb-2">Inicia sessió per a veure la teua Vitrina</h2>
                <p class="text-sm text-slate-400 mb-6 max-w-md mx-auto">
                    Identifica't amb el teu NIA per a consultar la teua col·lecció de medalles, reptes completats i el teu progrés de rang.
                </p>
                <button id="btn-vitrina-login" class="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-extrabold text-sm rounded-xl shadow-lg shadow-blue-500/20 hover:scale-105 transition-all">
                    🚀 Entra amb el teu NIA
                </button>
            </div>
        `;
        document.getElementById('btn-vitrina-login')?.addEventListener('click', () => {
            window.dispatchEvent(new CustomEvent('open-login-modal'));
        });
        return;
    }

    const studentId = student ? student.id : 'demo';
    const unlockedIds = state.getStudentBadges(studentId);
    const destacadaId = student ? student.insigniaDestacada : null;

    // 1. LLISTA EXCLUSIVA D'INSÍGNIES POSITIVES COL·LECCIONABLES (Èxits i Nivells)
    // Les insígnies negatives (PENALITZACIO) NO sumen ni compten en esta col·lecció!
    const collectibleBadges = [
        ...NIVELLS.map(n => ({
            id: n.codi,
            nom: `Nivell ${n.nivell}: ${n.nom}`,
            categoria: 'NIVELL',
            punts: 0,
            minXP: n.minXP,
            imatge: n.imatge,
            descripcio: `Assolit automàticament en arribar a ${n.minXP} punts XP acumulats.`,
            esNivell: true,
            nivellNum: n.nivell
        })),
        ...INSIGNIES.filter(ins => ins.categoria !== 'PENALITZACIO').map(ins => ({ ...ins, esNivell: false }))
    ];

    const totalBadgesCount = collectibleBadges.length; // 60 insígnies
    const unlockedCollectibleIds = collectibleBadges.filter(b => unlockedIds.includes(b.id)).map(b => b.id);
    const unlockedCount = unlockedCollectibleIds.length;
    const pctUnlocked = totalBadgesCount > 0 ? Math.round((unlockedCount / totalBadgesCount) * 100) : 0;

    // 2. APLICAR FILTRE SELECCIONAT
    const filteredBadges = collectibleBadges.filter(b => {
        const isUnlocked = unlockedIds.includes(b.id);
        if (currentFilter === 'desbloquejades') return isUnlocked;
        if (currentFilter === 'nivells') return b.categoria === 'NIVELL';
        if (currentFilter === 'pro') return b.categoria === 'PRO' || b.categoria === 'SUPERAT';
        if (currentFilter === 'activitats') return b.categoria === 'ACTIVITAT';
        if (currentFilter === 'especials') return b.categoria === 'ESPECIAL';
        if (currentFilter === 'kahoots') return b.categoria && b.categoria.startsWith('KAHOOT');
        return true;
    });

    const badgesCardsHtml = filteredBadges.map(b => {
        const isUnlocked = unlockedIds.includes(b.id);
        const isDestacada = destacadaId === b.id;
        const isLevel = b.categoria === 'NIVELL';

        // Estils visuals adaptats: Vores i aures netes
        let catStyle = CATEGORIES_INSIGNIA[b.categoria] || CATEGORIES_INSIGNIA.ACTIVITAT;
        let cardBg = isUnlocked ? 'bg-slate-900/90' : 'bg-slate-950/40 opacity-50';
        let cardBorder = isUnlocked ? catStyle.colorVora : 'border-slate-800/80';
        let auraEffect = isUnlocked ? catStyle.glow : '';
        let badgePill = catStyle.badgePill;
        let badgeIcon = catStyle.icon;

        // ELS NIVELLS TENEN UN DISSENY DIFERENCIAT DE RANG
        if (isLevel) {
            badgeIcon = '👑';
            badgePill = 'bg-indigo-950/90 text-indigo-200 border-indigo-400/60';
            if (isUnlocked) {
                cardBg = 'bg-gradient-to-b from-indigo-950/70 via-slate-900 to-slate-950';
                cardBorder = 'border-indigo-400/90';
                auraEffect = 'hover:shadow-[0_0_20px_rgba(99,102,241,0.6)]';
            }
        }

        return `
            <div data-badge-click="${b.id}" class="card-insignia cursor-pointer relative p-3 sm:p-4 rounded-2xl border transition-all duration-300 flex flex-col justify-between hover:scale-[1.03] shadow-lg ${cardBg} ${cardBorder} ${auraEffect}">
                ${isDestacada ? `
                    <div class="absolute -top-2.5 -right-2 px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-black text-[9px] shadow-md flex items-center gap-1 z-10 animate-pulse">
                        <span>⭐</span> Destacada
                    </div>
                ` : ''}

                ${isLevel ? `
                    <div class="mb-2 flex items-center justify-between">
                        <span class="text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-900/80 text-indigo-300 border border-indigo-500/40">
                            👑 RANG N${b.nivellNum}
                        </span>
                        <span class="text-[10px] font-extrabold text-indigo-300">
                            ${b.minXP} XP
                        </span>
                    </div>
                ` : ''}

                <div>
                    <!-- Emblema de la Insígnia (Sense doble requadre interior) -->
                    <div class="relative w-full aspect-square max-w-[110px] sm:max-w-[125px] mx-auto mb-2 flex items-center justify-center">
                        <img 
                            src="${b.imatge}" 
                            alt="${b.nom}" 
                            class="w-full h-full object-contain transition-transform duration-300 hover:scale-105 ${!isUnlocked ? 'grayscale contrast-75' : ''}"
                            style="${isUnlocked ? (isLevel ? 'filter: drop-shadow(0 0 10px rgba(99,102,241,0.7));' : 'filter: drop-shadow(0 0 8px rgba(0,0,0,0.5));') : ''}"
                            loading="lazy"
                        />
                        ${!isUnlocked ? `
                            <div class="absolute inset-0 rounded-2xl flex items-center justify-center bg-slate-950/50 backdrop-blur-[1px]">
                                <span class="text-2xl filter drop-shadow">🔒</span>
                            </div>
                        ` : ''}
                    </div>

                    <!-- Categoria i XP -->
                    <div class="flex items-center justify-between gap-1 mb-1">
                        <span class="text-[9px] font-black uppercase px-2 py-0.5 rounded-full ${badgePill} border truncate">
                            ${badgeIcon} ${isLevel ? 'RANG' : b.categoria}
                        </span>
                        ${isLevel ? `
                            <span class="text-[10px] font-black text-indigo-300 whitespace-nowrap">
                                ${b.minXP != null ? `${b.minXP} XP` : '0 XP'}
                            </span>
                        ` : (b.punts !== 0 ? `
                            <span class="text-[10px] font-black ${b.punts > 0 ? 'text-amber-400' : 'text-rose-400'} whitespace-nowrap">
                                +${b.punts} XP
                            </span>
                        ` : '')}
                    </div>

                    <!-- Títol -->
                    <h4 class="text-xs sm:text-sm font-black text-white leading-snug mb-1 truncate text-center" title="${b.nom}">
                        ${b.nom}
                    </h4>
                </div>

                <!-- Estat / Botó Destacar -->
                <div class="pt-2 border-t border-slate-800/80 flex items-center justify-between gap-1 mt-auto">
                    ${isUnlocked ? `
                        <span class="text-[10px] font-bold text-emerald-400 flex items-center gap-0.5">
                            ✓ Assolida
                        </span>
                        ${student ? `
                            <button data-badge-id="${b.id}" class="btn-destacar-insignia text-[10px] px-2.5 py-1 rounded-lg transition-all font-black ${isDestacada ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50' : 'bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white'}" title="${isDestacada ? 'Ja és la teua insígnia destacada al perfil i rànquing' : 'Fes clic per a destacar esta insígnia al teu perfil i al rànquing'}">
                                ${isDestacada ? 'Destacada ⭐' : 'Destacar'}
                            </button>
                        ` : ''}
                    ` : `
                        <span class="text-[10px] font-bold text-slate-500 flex items-center gap-0.5">
                            🔒 Bloquejada
                        </span>
                        <span class="text-[9px] text-slate-600 font-semibold">Detalls</span>
                    `}
                </div>
            </div>
        `;
    }).join('');

    // 3. TRACTAMENT SEPARAT DE LES INSÍGNIES NEGATIVES / INCIDÈNCIES
    const negativeBadgesList = INSIGNIES.filter(i => i.categoria === 'PENALITZACIO');
    const studentPenalties = negativeBadgesList.filter(b => unlockedIds.includes(b.id));
    const totalPuntsRestats = studentPenalties.reduce((sum, b) => sum + Math.abs(b.punts), 0);

    let conductSectionHtml = '';
    if (studentPenalties.length === 0) {
        conductSectionHtml = `
            <div class="p-6 rounded-3xl bg-slate-900/60 border border-emerald-500/30 backdrop-blur-sm shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
                <div class="flex items-center gap-4">
                    <div class="w-16 h-16 rounded-2xl bg-emerald-950/80 border border-emerald-500/50 flex items-center justify-center text-3xl shadow-lg shadow-emerald-950/50 flex-shrink-0">
                        🛡️
                    </div>
                    <div>
                        <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-950 border border-emerald-500/40 text-emerald-300 text-[10px] font-black uppercase mb-1">
                            ✓ Conducta Impecable
                        </div>
                        <h3 class="text-base font-black text-white">Expedient d'Aula Net (0 Incidències)</h3>
                        <p class="text-xs text-slate-400 max-w-xl">
                            ${student ? `<strong class="text-slate-300">${student.nomReal || student.alies}</strong>` : 'L\'alumne/a'} no té cap advertència ni falta registrada a les sessions d'aula d'informàtica. Continua respectant la netiqueta i el treball en equip!
                        </p>
                    </div>
                </div>
                <div class="flex items-center gap-3 w-full md:w-auto justify-end">
                    <span class="px-3.5 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-black">
                        0 XP restats
                    </span>
                    <button id="btn-toggle-penalties-guide" class="text-xs text-slate-400 hover:text-slate-200 underline font-medium">
                        ${showPenaltiesGuide ? 'Amagar Reglament' : 'Veure Reglament ℹ️'}
                    </button>
                </div>
            </div>
        `;
    } else {
        conductSectionHtml = `
            <div class="p-6 rounded-3xl bg-rose-950/30 border border-rose-500/40 backdrop-blur-sm shadow-xl">
                <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4 pb-4 border-b border-rose-900/50">
                    <div class="flex items-center gap-3">
                        <div class="w-12 h-12 rounded-2xl bg-rose-900/60 border border-rose-500/50 flex items-center justify-center text-2xl flex-shrink-0">
                            ⚠️
                        </div>
                        <div>
                            <h3 class="text-base font-black text-rose-200">Avisos d'Actitud Registrats (${studentPenalties.length})</h3>
                            <p class="text-xs text-rose-300/80">
                                Estes insígnies són assignades pel professorat quan no es respecten les normes de l'aula i resten punts XP.
                            </p>
                        </div>
                    </div>
                    <div class="flex items-center gap-3">
                        <span class="px-3.5 py-1.5 rounded-xl bg-rose-900/80 border border-rose-500/50 text-rose-200 text-xs font-black">
                            -${totalPuntsRestats} XP totals
                        </span>
                        <button id="btn-toggle-penalties-guide" class="text-xs text-rose-300 hover:text-white underline font-medium">
                            ${showPenaltiesGuide ? 'Amagar' : 'Reglament ℹ️'}
                        </button>
                    </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    ${studentPenalties.map(p => `
                        <div class="p-3.5 rounded-2xl bg-slate-900/90 border border-rose-500/40 flex items-center gap-3 shadow-md">
                            <img src="${p.imatge}" alt="${p.nom}" class="w-12 h-12 object-contain rounded-xl border border-rose-500/30 bg-rose-950/40" />
                            <div class="flex-1 min-w-0">
                                <div class="flex items-center justify-between gap-1">
                                    <h5 class="text-xs font-black text-rose-300 truncate">${p.nom}</h5>
                                    <span class="text-[10px] font-black text-rose-400 bg-rose-950 px-2 py-0.5 rounded-full border border-rose-800">${p.punts} XP</span>
                                </div>
                                <p class="text-[10px] text-slate-400 line-clamp-2 mt-0.5">${p.descripcio}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    const penaltiesGuideHtml = showPenaltiesGuide ? `
        <div class="mt-4 p-5 rounded-2xl bg-slate-900/95 border border-slate-800 shadow-2xl animate-fade-in">
            <h4 class="text-xs font-black text-slate-300 uppercase tracking-wider mb-3 flex items-center gap-2">
                <span>📋</span> Reglament Oficial de Conducta i Penalitzacions (IES Benigasló):
            </h4>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                ${negativeBadgesList.map(neg => `
                    <div class="p-3 rounded-xl bg-slate-950/80 border border-rose-900/30 flex flex-col justify-between">
                        <div class="flex items-center gap-2 mb-2">
                            <img src="${neg.imatge}" alt="${neg.nom}" class="w-10 h-10 object-contain rounded-lg" />
                            <div>
                                <span class="text-xs font-bold text-white block leading-tight">${neg.nom}</span>
                                <span class="text-[10px] font-black text-rose-400">${neg.punts} XP</span>
                            </div>
                        </div>
                        <p class="text-[10px] text-slate-400 leading-snug">${neg.descripcio}</p>
                    </div>
                `).join('')}
            </div>
        </div>
    ` : '';

    main.innerHTML = `
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
            <!-- Barra superior amb botó arrere -->
            <div class="flex items-center justify-between gap-4 mb-4">
                <button id="btn-vitrina-top-back" class="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700/80 px-3.5 py-2 rounded-xl border border-slate-700 transition">
                    ← Arrere
                </button>
            </div>

            <!-- Capçalera Hero de la Vitrina -->
            <div class="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-950 via-slate-900 to-blue-950 border border-slate-800 p-6 sm:p-8 mb-8 shadow-2xl">
                <div class="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div>
                        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-900/50 border border-indigo-500/40 text-indigo-300 text-xs font-bold mb-3">
                            <span>🏅</span> Vitrina d'Insígnies i Medalles
                        </div>
                        <h1 class="text-2xl sm:text-3xl font-black text-white tracking-tight">
                            ${student ? `La Col·lecció de <span class="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-300">${student.alies}</span> 🏆` : 'Catàleg Oficial d\'Insígnies 🏆'}
                        </h1>
                        <p class="text-xs sm:text-sm text-slate-300 mt-1.5 max-w-xl leading-relaxed">
                            Completa reptes a l'aula, aconsegueix bones qualificacions i destaca en mecanografia per a col·leccionar totes les medalles del curs!
                        </p>
                    </div>

                    <!-- Estadístiques de col·lecció (Només mèrits positius) -->
                    <div class="flex items-center gap-4 bg-slate-900/90 border border-slate-800 p-4 rounded-2xl shadow-inner w-full md:w-auto min-w-[260px]">
                        <div class="relative flex-shrink-0">
                            <div class="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 to-yellow-300 flex items-center justify-center text-2xl shadow-lg">
                                🎖️
                            </div>
                        </div>
                        <div class="flex flex-col flex-1 text-left min-w-0">
                            <div class="flex items-center justify-between gap-2">
                                <span class="text-xs font-black uppercase tracking-wider text-slate-400">Col·lecció d'Èxits</span>
                                <span class="text-xs font-black text-amber-400">${unlockedCount} / ${totalBadgesCount}</span>
                            </div>
                            <span class="text-sm font-black text-white">${pctUnlocked}% Completat</span>
                            <div class="w-full bg-slate-950 rounded-full h-2 mt-1.5 border border-slate-800 overflow-hidden">
                                <div class="bg-gradient-to-r from-amber-500 to-emerald-400 h-2 rounded-full transition-all duration-500" style="width: ${pctUnlocked}%"></div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Botó per a tornar al Tauler -->
                <div class="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                    <button id="btn-vitrina-tornar" class="text-xs font-bold text-slate-400 hover:text-white flex items-center gap-1.5 transition">
                        <span>⬅️</span> Tornar al Mapa de la Missió
                    </button>
                    ${student && student.insigniaDestacada ? `
                        <div class="text-xs text-amber-300 font-bold flex items-center gap-1.5">
                            <span>⭐</span> Destacada al teu perfil: <strong>${[...INSIGNIES, ...NIVELLS.map(n => ({ id: n.codi, nom: n.nom }))].find(i => i.id === student.insigniaDestacada)?.nom || 'Insígnia'}</strong>
                        </div>
                    ` : ''}
                </div>
            </div>

            <!-- Filtres per categoria (Exclusius de mèrits) -->
            <div class="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-thin">
                <button data-filter="totes" class="btn-filter px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap border ${currentFilter === 'totes' ? 'bg-blue-600 text-white border-blue-400 shadow-md' : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-slate-200'}">
                    Totes (${totalBadgesCount})
                </button>
                <button data-filter="desbloquejades" class="btn-filter px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap border ${currentFilter === 'desbloquejades' ? 'bg-emerald-600 text-white border-emerald-400 shadow-md' : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-slate-200'}">
                    ✓ Meues (${unlockedCount})
                </button>
                <button data-filter="nivells" class="btn-filter px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap border ${currentFilter === 'nivells' ? 'bg-indigo-600 text-white border-indigo-400 shadow-md' : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-slate-200'}">
                    👑 Nivells de Rang (12)
                </button>
                <button data-filter="pro" class="btn-filter px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap border ${currentFilter === 'pro' ? 'bg-amber-600 text-white border-amber-400 shadow-md' : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-slate-200'}">
                    🥇 PRO i Blocs (10)
                </button>
                <button data-filter="activitats" class="btn-filter px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap border ${currentFilter === 'activitats' ? 'bg-cyan-600 text-white border-cyan-400 shadow-md' : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-slate-200'}">
                    🔵 Reptes Curriculars (23)
                </button>
                <button data-filter="especials" class="btn-filter px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap border ${currentFilter === 'especials' ? 'bg-purple-600 text-white border-purple-400 shadow-md' : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-slate-200'}">
                    🟣 Especials de Mèrit (12)
                </button>
                <button data-filter="kahoots" class="btn-filter px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap border ${currentFilter === 'kahoots' ? 'bg-yellow-600 text-white border-yellow-400 shadow-md' : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-slate-200'}">
                    🏆 Podi Kahoot (3)
                </button>
            </div>

            <!-- Quadrícula d'Insígnies (Estil Vitrina / Trofeus) -->
            <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
                ${badgesCardsHtml}
            </div>

            <!-- SECCIÓ INDEPENDENT: CONVIVÈNCIA I INCIDÈNCIES -->
            <div class="mt-12 pt-8 border-t border-slate-800">
                <div class="mb-4">
                    <span class="text-xs font-bold text-slate-400 uppercase tracking-wider block">Convivència i Responsabilitat Digital</span>
                    <h2 class="text-xl font-black text-white">Registre de Conducta a l'Aula Informàtica</h2>
                </div>
                ${conductSectionHtml}
                ${penaltiesGuideHtml}
            </div>
        </div>
    `;

    document.getElementById('btn-vitrina-top-back')?.addEventListener('click', () => {
        sound.playClick();
        state.goBack();
    });

    document.getElementById('btn-vitrina-tornar')?.addEventListener('click', () => {
        sound.playClick();
        state.goBack();
    });

    document.getElementById('btn-toggle-penalties-guide')?.addEventListener('click', () => {
        sound.playClick();
        showPenaltiesGuide = !showPenaltiesGuide;
        renderVitrina();
    });

    document.querySelectorAll('.btn-filter').forEach(btn => {
        btn.addEventListener('click', () => {
            const f = btn.getAttribute('data-filter');
            if (f) {
                sound.playClick();
                currentFilter = f;
                renderVitrina();
            }
        });
    });

    document.querySelectorAll('.btn-destacar-insignia').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const bId = btn.getAttribute('data-badge-id');
            if (bId && student) {
                sound.playClick();
                state.setInsigniaDestacada(bId);
                renderVitrina();
            }
        });
    });

    document.querySelectorAll('.card-insignia').forEach(card => {
        card.addEventListener('click', () => {
            const bId = card.getAttribute('data-badge-click');
            const b = collectibleBadges.find(item => item.id === bId);
            if (b) {
                sound.playClick();
                showBadgeDetailModal(b, unlockedIds.includes(b.id), destacadaId === b.id);
            }
        });
    });
}

function showBadgeDetailModal(badge, isUnlocked, isDestacada) {
    const container = document.getElementById('modal-container');
    if (!container) return;

    const isLevel = badge.categoria === 'NIVELL';
    let catStyle = CATEGORIES_INSIGNIA[badge.categoria] || CATEGORIES_INSIGNIA.ACTIVITAT;
    let badgePill = catStyle.badgePill;
    let badgeIcon = catStyle.icon;

    if (isLevel) {
        badgeIcon = '👑';
        badgePill = 'bg-indigo-950/90 text-indigo-200 border-indigo-400/60';
    }

    container.innerHTML = `
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
            <div class="bg-slate-900 border ${isLevel ? 'border-indigo-400/80' : catStyle.colorVora} rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative text-slate-100">
                <button id="modal-close-badge" class="absolute top-5 right-5 text-slate-400 hover:text-white text-xl">✕</button>

                <div class="text-center">
                    <div class="relative w-36 h-36 mx-auto mb-4 flex items-center justify-center">
                        <img src="${badge.imatge}" alt="${badge.nom}" class="w-full h-full object-contain ${!isUnlocked ? 'grayscale contrast-75' : ''}" style="${isUnlocked ? (isLevel ? 'filter: drop-shadow(0 0 16px rgba(99,102,241,0.8));' : 'filter: drop-shadow(0 0 12px rgba(0,0,0,0.6));') : ''}" />
                        ${!isUnlocked ? `
                            <div class="absolute inset-0 bg-slate-950/60 rounded-2xl flex items-center justify-center backdrop-blur-[1px]">
                                <span class="text-4xl filter drop-shadow">🔒</span>
                            </div>
                        ` : ''}
                    </div>

                    <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full ${badgePill} border text-[10px] font-black uppercase mb-2">
                        <span>${badgeIcon}</span> ${isLevel ? `RANG DE NIVELL (N${badge.nivellNum})` : badge.categoria}
                    </div>

                    <h3 class="text-xl font-black text-white mb-1">${badge.nom}</h3>
                    
                    <div class="flex items-center justify-center gap-3 text-xs font-bold mb-4">
                        ${isLevel ? `
                            <span class="text-indigo-300 font-black">👑 Requereix ${badge.minXP != null ? badge.minXP : 0} XP Acumulats</span>
                        ` : (badge.punts !== 0 ? `
                            <span class="${badge.punts > 0 ? 'text-amber-400' : 'text-rose-400'}">
                                ${badge.punts > 0 ? `+${badge.punts} XP Recompensa` : `${badge.punts} XP`}
                            </span>
                        ` : '<span class="text-slate-400">Reconeixement de Fita (0 XP)</span>')}
                        <span class="text-slate-600">•</span>
                        <span class="${isUnlocked ? 'text-emerald-400' : 'text-slate-500'}">
                            ${isUnlocked ? '✓ Aconseguida' : '🔒 Pendent d\'aconseguir'}
                        </span>
                    </div>

                    <div class="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80 text-left mb-6">
                        <h5 class="text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5">Descripció i Criteris d'Aules:</h5>
                        <p class="text-xs text-slate-300 leading-relaxed">${badge.descripcio || 'Sense descripció disponible.'}</p>
                    </div>

                    <div class="flex items-center gap-3">
                        ${isUnlocked && state.currentStudent ? `
                            <button id="btn-modal-destacar" class="flex-1 py-2.5 px-4 rounded-xl font-black text-xs transition ${isDestacada ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50' : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:scale-[1.02] shadow-md'}">
                                ${isDestacada ? '⭐ Destacada al Perfil i Rànquing' : '⭐ Destacar al Perfil i Rànquing'}
                            </button>
                        ` : ''}
                        <button id="btn-modal-tancar" class="flex-1 py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition">
                            Tancar
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;

    const closeBadgeModal = () => { container.innerHTML = ''; };
    document.getElementById('modal-close-badge')?.addEventListener('click', closeBadgeModal);
    document.getElementById('btn-modal-tancar')?.addEventListener('click', closeBadgeModal);
    document.getElementById('btn-modal-destacar')?.addEventListener('click', () => {
        state.setInsigniaDestacada(badge.id);
        closeBadgeModal();
        renderVitrina();
    });
}
