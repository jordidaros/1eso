// Vitrina d'Insígnies i Medalles de l'Alumnat
import { state } from '../state.js';
import { INSIGNIES, NIVELLS, CATEGORIES_INSIGNIA, getLevelForXP } from '../data/gamificacio.js';
import { sound } from '../audio.js';

let currentFilter = 'totes'; // 'totes', 'desbloquejades', 'nivells', 'pro', 'activitats', 'especials', 'kahoots'
let showPenaltiesGuide = true; // Visible per defecte perquè tot l'alumnat conega el reglament de convivència

export function renderVitrina() {
    const main = document.getElementById('main-content');
    if (!main) return;

    const student = state.currentStudent;
    const isTeacher = state.isTeacherMode;
    const isDirectTeacher = isTeacher && !student && !state.previewStudent;
    const activeTeacherClasse = isDirectTeacher ? state.getActiveTeacherClasseId() : null;
    const teacherClasses = isDirectTeacher ? state.getTeacherClasses() : [];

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
    // El Trofeu Platí és la primera medalla absoluta de la col·lecció (a l'esquerra de tot)
    // Les insígnies negatives (PENALITZACIO) i les inactives/amagades pel docent NO sumen ni es mostren!
    const inactiveBadges = state.getInactiveBadges ? state.getInactiveBadges() : [];
    const platiBadge = INSIGNIES.find(b => b.id === 'TROFEU_PLATI');
    const allCollectible = [
        ...(platiBadge ? [{ ...platiBadge, esNivell: false }] : []),
        ...NIVELLS.map(n => ({
            id: n.codi,
            nom: n.nom,
            categoria: 'NIVELL',
            punts: 0,
            monedes: n.monedes || 0,
            minXP: n.minXP,
            imatge: n.imatge,
            descripcio: n.descripcio || `Assolit automàticament en arribar a ${n.minXP} punts XP acumulats.`,
            esNivell: true,
            nivellNum: n.nivell
        })),
        ...INSIGNIES.filter(ins => ins.categoria !== 'PENALITZACIO' && ins.id !== 'TROFEU_PLATI').map(ins => ({ ...ins, esNivell: false }))
    ];

    const collectibleBadges = allCollectible.filter(b => !inactiveBadges.includes(b.id));

    const totalBadgesCount = collectibleBadges.length;
    const unlockedCollectibleIds = collectibleBadges.filter(b => unlockedIds.includes(b.id)).map(b => b.id);
    const unlockedCount = unlockedCollectibleIds.length;
    const pctUnlocked = totalBadgesCount > 0 ? Math.round((unlockedCount / totalBadgesCount) * 100) : 0;

    // Càlcul exacte del progrés cap al Trofeu Platí (alineat 100% amb state.checkAndAwardPlatinumBadge)
    // Inclou: 12 Nivells + Blocs/PRO actius + Curriculars actives + Especials actives + Mecanografia actives + Or Kahoot (KHT_01)
    // Exclou: Plata/Bronze Kahoot (KHT_02, KHT_03) i el propi TROFEU_PLATI
    const platinumRequiredBadges = collectibleBadges.filter(b => {
        if (b.id === 'TROFEU_PLATI') return false;
        if (b.id === 'KHT_02' || b.id === 'KHT_03') return false;
        return true;
    });
    const platinumTotalCount = platinumRequiredBadges.length;
    const platinumUnlockedCount = platinumRequiredBadges.filter(b => unlockedIds.includes(b.id)).length;
    const pctPlatinum = platinumTotalCount > 0 ? Math.round((platinumUnlockedCount / platinumTotalCount) * 100) : 0;
    const hasPlatinum = unlockedIds.includes('TROFEU_PLATI');

    // Recompte dinàmic per categoria d'insígnies actives
    const countNivells = collectibleBadges.filter(b => b.categoria === 'NIVELL').length;
    const countPro = collectibleBadges.filter(b => b.categoria === 'PRO' || b.categoria === 'SUPERAT').length;
    const countActivitats = collectibleBadges.filter(b => b.categoria === 'ACTIVITAT').length;
    const countEspecials = collectibleBadges.filter(b => b.categoria === 'ESPECIAL').length;
    const countMecanografia = collectibleBadges.filter(b => b.categoria === 'MECANOGRAFIA').length;
    const countKahoots = collectibleBadges.filter(b => b.categoria && b.categoria.startsWith('KAHOOT')).length;
    const countPlati = collectibleBadges.filter(b => b.categoria === 'PLATINUM').length;

    // 2. RENDERITZADOR DE TARGETA INDIVIDUAL D'INSÍGNIA
    function renderBadgeCard(b, customOptions = {}) {
        const opts = (typeof customOptions === 'object' && customOptions !== null) ? customOptions : {};
        const isLarge = !!opts.isLarge;
        const isUnlocked = unlockedIds.includes(b.id);
        const isDestacada = destacadaId === b.id;
        const isLevel = b.categoria === 'NIVELL';
        const isPlatinum = b.categoria === 'PLATINUM';

        // Estils visuals adaptats: Vores i aures netes
        let catStyle = CATEGORIES_INSIGNIA[b.categoria] || CATEGORIES_INSIGNIA.ACTIVITAT;
        let cardBg = isUnlocked ? 'bg-slate-900/90' : 'bg-slate-950/40 opacity-50';
        let cardBorder = isUnlocked ? catStyle.colorVora : 'border-slate-800/80';
        let auraEffect = isUnlocked ? catStyle.glow : '';
        let badgePill = catStyle.badgePill;
        let badgeIcon = catStyle.icon;

        // Els nivells i el trofeu platí tenen aures i dissenys especials
        if (isLevel) {
            badgeIcon = '👑';
            badgePill = 'bg-indigo-950/90 text-indigo-200 border-indigo-400/60';
            if (isUnlocked) {
                cardBg = 'bg-gradient-to-b from-indigo-950/70 via-slate-900 to-slate-950';
                cardBorder = 'border-indigo-400/90';
                auraEffect = 'hover:shadow-[0_0_20px_rgba(99,102,241,0.6)]';
            }
        } else if (isPlatinum) {
            badgeIcon = '💎';
            badgePill = 'bg-cyan-950/90 text-cyan-200 border-cyan-400/80 animate-pulse';
            if (isUnlocked) {
                cardBg = 'bg-gradient-to-b from-cyan-950/80 via-slate-900 to-slate-950';
                cardBorder = 'border-cyan-300';
                auraEffect = 'hover:shadow-[0_0_25px_rgba(34,211,238,0.9)]';
            }
        }

        // Monedes en joc per a reptes especials (ESP_04, ESP_05 i ESP_10)
        const studentClass = student ? student.classeId : (activeTeacherClasse || state.getActiveTeacherClasseId());
        const relevantStudents = studentClass ? state.students.filter(s => s.classeId === studentClass) : state.students;

        let coinBountyBadgeHtml = '';
        let coinBountyPillHtml = '';
        if (b.id === 'ESP_04') {
            const hasWinner = relevantStudents.some(s => (s.insignies || []).includes('ESP_04'));
            if (!hasWinner) {
                coinBountyPillHtml = `<span class="text-[9px] font-black px-1.5 py-0.5 rounded-full bg-amber-500/20 text-yellow-300 border border-amber-500/50 flex items-center gap-0.5 animate-pulse" title="1 CiberCoin per al primer alumne de la classe que la demane!">🪙 1 en joc!</span>`;
                coinBountyBadgeHtml = `
                    <div class="absolute -top-2 -right-1 px-1.5 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-black text-[9px] shadow flex items-center gap-0.5 z-10 animate-bounce" title="Hi ha 1 CiberCoin en joc per a la teua classe!">
                        🪙 1 en joc
                    </div>
                `;
            } else {
                coinBountyPillHtml = `<span class="text-[9px] font-bold text-slate-500 flex items-center gap-0.5" title="La CiberCoin ja ha sigut guanyada pel primer alumne de la classe">🪙 Reclamada</span>`;
            }
        } else if (b.id === 'ESP_05') {
            const winnersCount = relevantStudents.filter(s => (s.insignies || []).includes('ESP_05')).length;
            const remaining = Math.max(0, 5 - winnersCount);
            if (remaining > 0) {
                coinBountyPillHtml = `<span class="text-[9px] font-black px-1.5 py-0.5 rounded-full bg-amber-500/20 text-yellow-300 border border-amber-500/50 flex items-center gap-0.5 animate-pulse" title="Queden ${remaining} de 5 CiberCoins en joc (1 per a cadascun dels 5 primers alumnes de la classe que reporten una errada)!">🪙 ${remaining}/5 en joc!</span>`;
                coinBountyBadgeHtml = `
                    <div class="absolute -top-2 -right-1 px-1.5 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-black text-[9px] shadow flex items-center gap-0.5 z-10 animate-bounce" title="Hi ha ${remaining} de 5 CiberCoins en joc per als 5 primers de la classe que reporten una errada!">
                        🪙 ${remaining}/5 en joc
                    </div>
                `;
            } else {
                coinBountyPillHtml = `<span class="text-[9px] font-bold text-slate-500 flex items-center gap-0.5" title="Les 5 CiberCoins ja han sigut guanyades a la teua classe">🪙 5/5 Reclamades</span>`;
            }
        } else if (b.id === 'ESP_10') {
            const winnersCount = relevantStudents.filter(s => (s.insignies || []).includes('ESP_10')).length;
            const remaining = Math.max(0, 2 - winnersCount);
            if (remaining > 0) {
                coinBountyPillHtml = `<span class="text-[9px] font-black px-1.5 py-0.5 rounded-full bg-amber-500/20 text-yellow-300 border border-amber-500/50 flex items-center gap-0.5 animate-pulse" title="${remaining} CiberCoins en joc (Pregunta 1 i Pregunta 7)!">🪙 ${remaining === 2 ? '🪙 2 en joc!' : '1 en joc!'}</span>`;
                coinBountyBadgeHtml = `
                    <div class="absolute -top-2 -right-1 px-1.5 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-black text-[9px] shadow flex items-center gap-0.5 z-10 animate-bounce" title="Hi ha 2 CiberCoins en joc per classe (Pregunta 1 i Pregunta 7)!">
                        ${remaining === 2 ? '🪙🪙 2 en joc' : '🪙 1 en joc'}
                    </div>
                `;
            } else {
                coinBountyPillHtml = `<span class="text-[9px] font-bold text-slate-500 flex items-center gap-0.5" title="Les 2 CiberCoins ja han sigut reclamades a la classe">🪙 Reclamades</span>`;
            }
        }

        return `
            <div data-badge-click="${b.id}" class="card-insignia cursor-pointer relative ${isLarge ? 'p-3.5 sm:p-5' : 'p-3 sm:p-4'} rounded-2xl border transition-all duration-300 flex flex-col justify-between hover:scale-[1.03] shadow-lg ${cardBg} ${cardBorder} ${auraEffect}">
                ${isDestacada ? `
                    <div class="absolute -top-2.5 -right-2 px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-black text-[9px] shadow-md flex items-center gap-1 z-10 animate-pulse">
                        <span>⭐</span> Destacada
                    </div>
                ` : coinBountyBadgeHtml}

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
                    <!-- Emblema de la Insígnia -->
                    <div class="relative w-full aspect-square ${isLarge ? 'max-w-[125px] sm:max-w-[145px]' : 'max-w-[110px] sm:max-w-[125px]'} mx-auto mb-2 flex items-center justify-center">
                        <img 
                            src="${b.imatge}" 
                            alt="${b.nom}" 
                            class="w-full h-full object-contain ${(isLevel || isPlatinum || b.categoria === 'ACTIVITAT' || b.categoria === 'ESPECIAL' || b.categoria === 'MECANOGRAFIA' || b.categoria === 'SUPERAT' || b.categoria === 'PRO' || (b.categoria && b.categoria.startsWith('KAHOOT')) || b.categoria === 'PENALITZACIO' || (b.imatge && b.imatge.endsWith('.svg'))) ? 'rounded-2xl border border-slate-700/40' : ''} transition-transform duration-300 hover:scale-105 ${!isUnlocked ? 'grayscale contrast-75' : ''}"
                            style="${isUnlocked ? (isLevel ? 'filter: drop-shadow(0 0 10px rgba(99,102,241,0.7));' : 'filter: drop-shadow(0 0 8px rgba(0,0,0,0.5));') : ''}"
                            loading="lazy"
                        />
                        ${!isUnlocked ? `
                            <div class="absolute inset-0 rounded-2xl flex items-center justify-center bg-slate-950/50 backdrop-blur-[1px]">
                                <span class="${isLarge ? 'text-3xl' : 'text-2xl'} filter drop-shadow">🔒</span>
                            </div>
                        ` : ''}
                    </div>

                    <!-- Categoria i XP -->
                    <div class="flex items-center justify-between gap-1 mb-1">
                        <span class="text-[9px] font-black uppercase px-2 py-0.5 rounded-full ${badgePill} border truncate">
                            ${badgeIcon} ${isLevel ? 'RANG' : b.categoria}
                        </span>
                        ${isLevel ? `
                            <span class="text-[10px] font-black text-indigo-300 whitespace-nowrap flex items-center gap-1">
                                <span>${b.minXP != null ? `${b.minXP} XP` : '0 XP'}</span>
                                ${b.monedes ? `<span class="text-yellow-300 font-black bg-amber-500/20 px-1 py-0.5 rounded border border-amber-500/30">🪙+${b.monedes}</span>` : ''}
                            </span>
                        ` : (b.punts !== 0 || b.monedes || coinBountyPillHtml ? `
                            <span class="text-[10px] font-black ${b.punts > 0 ? 'text-amber-400' : (b.punts < 0 ? 'text-rose-400' : 'text-yellow-400')} whitespace-nowrap flex items-center gap-1">
                                ${b.punts > 0 ? `+${b.punts} XP` : (b.punts < 0 ? `${b.punts} XP` : '')}
                                ${b.monedes ? `<span class="text-yellow-300">🪙+${b.monedes}</span>` : ''}
                                ${coinBountyPillHtml}
                            </span>
                        ` : '')}
                    </div>

                    <!-- Títol -->
                    <h4 class="text-xs sm:text-[13px] font-black text-white leading-tight mb-1.5 text-center break-words min-h-[2.2rem] flex items-center justify-center" title="${b.nom}">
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
    }

    // 3. ORGANITZACIÓ PER SECCIONS DE LA VITRINA
    // Secció Platí
    const platiList = collectibleBadges.filter(b => b.categoria === 'PLATINUM');

    // Secció Nivells (N1 a N12)
    const nivellsList = collectibleBadges.filter(b => b.categoria === 'NIVELL');

    // Secció Blocs (Superats i PRO)
    const blocOkIds = ['B1_OK', 'B2_OK', 'B3_OK', 'B4_OK', 'B5_OK'];
    const blocProIds = ['B1_PRO', 'B2_PRO', 'B3_PRO', 'B4_PRO', 'B5_PRO'];
    const blocOkBadges = blocOkIds.map(id => collectibleBadges.find(b => b.id === id)).filter(Boolean);
    const blocProBadges = blocProIds.map(id => collectibleBadges.find(b => b.id === id)).filter(Boolean);
    const blocsList = [...blocOkBadges, ...blocProBadges];
    // Per si s'afegiren altres insígnies de bloc en el futur
    collectibleBadges.forEach(b => {
        if ((b.categoria === 'PRO' || b.categoria === 'SUPERAT') && !blocsList.some(x => x.id === b.id)) {
            blocsList.push(b);
        }
    });

    // Secció Curriculars (activitats i reptes)
    const curricularsList = collectibleBadges.filter(b => b.categoria === 'ACTIVITAT');

    // Secció Especials
    const especialsList = collectibleBadges.filter(b => b.categoria === 'ESPECIAL');

    // Secció Mecanografia
    const mecanografiaList = collectibleBadges.filter(b => b.categoria === 'MECANOGRAFIA');

    // Secció Kahoot
    const kahootsList = collectibleBadges.filter(b => b.categoria && b.categoria.startsWith('KAHOOT'));

    // Filtre d'ajuda
    const filterGroup = (list) => {
        if (currentFilter === 'desbloquejades') {
            return list.filter(b => unlockedIds.includes(b.id));
        }
        return list;
    };

    const shouldShow = (categoryKey) => {
        if (currentFilter === 'totes' || currentFilter === 'desbloquejades') return true;
        return currentFilter === categoryKey;
    };

    // GENERACIÓ DE SECCIONS INDEPENDENTS
    // Secció 1: Platí
    let platiSectionHtml = '';
    const displayPlati = filterGroup(platiList);
    if (shouldShow('plati') && displayPlati.length > 0) {
        const countUnlocked = displayPlati.filter(b => unlockedIds.includes(b.id)).length;
        platiSectionHtml = `
            <section class="mb-10">
                <div class="flex items-center justify-between border-b border-cyan-500/30 pb-3 mb-4">
                    <div class="flex items-center gap-2.5">
                        <span class="text-xl">💎</span>
                        <div>
                            <h3 class="text-base sm:text-lg font-black text-cyan-200">Trofeu Màxim: Platí (100% del Curs)</h3>
                            <p class="text-[11px] sm:text-xs text-slate-400">Màxim guardó d'excel·lència per assolir el 100% de les insígnies actives del curs.</p>
                        </div>
                    </div>
                    <span class="text-xs font-black px-2.5 py-1 rounded-full bg-cyan-950 border border-cyan-500/50 text-cyan-300">
                        ${countUnlocked} / ${displayPlati.length}
                    </span>
                </div>
                <div class="flex justify-center">
                    <div class="w-full max-w-xs sm:max-w-sm">
                        ${displayPlati.map(renderBadgeCard).join('')}
                    </div>
                </div>
            </section>
        `;
    }

    // Secció 2: Nivells (2 files de 6)
    let nivellsSectionHtml = '';
    const displayNivells = filterGroup(nivellsList);
    if (shouldShow('nivells') && displayNivells.length > 0) {
        const countUnlocked = displayNivells.filter(b => unlockedIds.includes(b.id)).length;
        nivellsSectionHtml = `
            <section class="mb-10">
                <div class="flex items-center justify-between border-b border-indigo-500/30 pb-3 mb-4">
                    <div class="flex items-center gap-2.5">
                        <span class="text-xl">👑</span>
                        <div>
                            <h3 class="text-base sm:text-lg font-black text-indigo-200">Nivells de Rang (1 a 12)</h3>
                            <p class="text-[11px] sm:text-xs text-slate-400">Escala de rang i progressió d'experiència (XP) al llarg del curs. Els 3 últims nivells (N10 a N12) atorguen 1 CiberCoin!</p>
                        </div>
                    </div>
                    <span class="text-xs font-black px-2.5 py-1 rounded-full bg-indigo-950 border border-indigo-500/50 text-indigo-300">
                        ${countUnlocked} / ${displayNivells.length}
                    </span>
                </div>
                <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
                    ${displayNivells.map(renderBadgeCard).join('')}
                </div>
            </section>
        `;
    }

    // Secció 3: Blocs (10 de blocs en 2 files de 5)
    let blocsSectionHtml = '';
    const displayBlocs = filterGroup(blocsList);
    if (shouldShow('pro') && displayBlocs.length > 0) {
        const countUnlocked = displayBlocs.filter(b => unlockedIds.includes(b.id)).length;
        blocsSectionHtml = `
            <section class="mb-10">
                <div class="flex items-center justify-between border-b border-amber-500/30 pb-3 mb-4">
                    <div class="flex items-center gap-2.5">
                        <span class="text-xl">🥇</span>
                        <div>
                            <h3 class="text-base sm:text-lg font-black text-amber-200">Insígnies de Superació de Blocs (10)</h3>
                            <p class="text-[11px] sm:text-xs text-slate-400">Reconeixement de superació de continguts (nota ≥ 5) i excel·lència PRO (nota ≥ 9, 1 CiberCoin).</p>
                        </div>
                    </div>
                    <span class="text-xs font-black px-2.5 py-1 rounded-full bg-amber-950 border border-amber-500/50 text-amber-300">
                        ${countUnlocked} / ${displayBlocs.length}
                    </span>
                </div>
                <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-5 gap-3 sm:gap-4">
                    ${displayBlocs.map(renderBadgeCard).join('')}
                </div>
            </section>
        `;
    }

    // Secció 4: Curriculars (28 activitats en fila nova)
    let curricularsSectionHtml = '';
    const displayCurriculars = filterGroup(curricularsList);
    if (shouldShow('activitats') && displayCurriculars.length > 0) {
        const countUnlocked = displayCurriculars.filter(b => unlockedIds.includes(b.id)).length;
        curricularsSectionHtml = `
            <section class="mb-10">
                <div class="flex items-center justify-between border-b border-blue-500/30 pb-3 mb-4">
                    <div class="flex items-center gap-2.5">
                        <span class="text-xl">🔵</span>
                        <div>
                            <h3 class="text-base sm:text-lg font-black text-blue-200">Reptes i Activitats Curriculars (${displayCurriculars.length})</h3>
                            <p class="text-[11px] sm:text-xs text-slate-400">Tasques, activitats d'Aules i reptes pràctics dels Blocs 1 a 5.</p>
                        </div>
                    </div>
                    <span class="text-xs font-black px-2.5 py-1 rounded-full bg-blue-950 border border-blue-500/50 text-blue-300">
                        ${countUnlocked} / ${displayCurriculars.length}
                    </span>
                </div>
                <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3 sm:gap-4">
                    ${displayCurriculars.map(renderBadgeCard).join('')}
                </div>
            </section>
        `;
    }

    // Secció 5: Especials (Tamany i columnes adaptatius segons el nombre d'actives)
    let especialsSectionHtml = '';
    const displayEspecials = filterGroup(especialsList);
    if (shouldShow('especials') && displayEspecials.length > 0) {
        const countUnlocked = displayEspecials.filter(b => unlockedIds.includes(b.id)).length;
        const totalActiveEspecials = especialsList.length;

        // Configuració dinàmica: si hi ha <= 10 actives (com ara que n'hi ha 10), 5 per fila en 2 files i targetes més amples; si en són 11 o 12+, 6 per fila.
        let especialsGridClass = 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6';
        let isSpecialLarge = false;

        if (totalActiveEspecials <= 5) {
            especialsGridClass = 'grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-5 max-w-5xl mx-auto';
            isSpecialLarge = true;
        } else if (totalActiveEspecials <= 10) {
            especialsGridClass = 'grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-5';
            isSpecialLarge = true;
        } else {
            especialsGridClass = 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6';
            isSpecialLarge = false;
        }

        especialsSectionHtml = `
            <section class="mb-10">
                <div class="flex items-center justify-between border-b border-purple-500/30 pb-3 mb-4">
                    <div class="flex items-center gap-2.5">
                        <span class="text-xl">🟣</span>
                        <div>
                            <h3 class="text-base sm:text-lg font-black text-purple-200">Insígnies Especials de Mèrit (${displayEspecials.length})</h3>
                            <p class="text-[11px] sm:text-xs text-slate-400">Reconeixements per actitud, treball cooperatiu, mentoria, perseverança i iniciativa TIC.</p>
                        </div>
                    </div>
                    <span class="text-xs font-black px-2.5 py-1 rounded-full bg-purple-950 border border-purple-500/50 text-purple-300">
                        ${countUnlocked} / ${displayEspecials.length}
                    </span>
                </div>
                <div class="grid ${especialsGridClass} gap-3 sm:gap-4">
                    ${displayEspecials.map(b => renderBadgeCard(b, { isLarge: isSpecialLarge })).join('')}
                </div>
            </section>
        `;
    }

    // Secció 6: Gimnàs de Mecanografia (5 en una fila neta)
    let mecanografiaSectionHtml = '';
    const displayMecanografia = filterGroup(mecanografiaList);
    if (shouldShow('mecanografia') && displayMecanografia.length > 0) {
        const countUnlocked = displayMecanografia.filter(b => unlockedIds.includes(b.id)).length;
        mecanografiaSectionHtml = `
            <section class="mb-10">
                <div class="flex items-center justify-between border-b border-orange-500/30 pb-3 mb-4">
                    <div class="flex items-center gap-2.5">
                        <span class="text-xl">⌨️</span>
                        <div>
                            <h3 class="text-base sm:text-lg font-black text-orange-200">Gimnàs de Mecanografia</h3>
                            <p class="text-[11px] sm:text-xs text-slate-400">Medalles automàtiques per superar els blocs del curs de mecanografia, assolir 100% de precisió o batre els 40 PPM.</p>
                        </div>
                    </div>
                    <span class="text-xs font-black px-2.5 py-1 rounded-full bg-orange-950 border border-orange-500/50 text-orange-300">
                        ${countUnlocked} / ${displayMecanografia.length}
                    </span>
                </div>
                <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
                    ${displayMecanografia.map(renderBadgeCard).join('')}
                </div>
            </section>
        `;
    }

    // Secció 7: Kahoot (3 en fila nova)
    let kahootsSectionHtml = '';
    const displayKahoots = filterGroup(kahootsList);
    if (shouldShow('kahoots') && displayKahoots.length > 0) {
        const countUnlocked = displayKahoots.filter(b => unlockedIds.includes(b.id)).length;
        kahootsSectionHtml = `
            <section class="mb-10">
                <div class="flex items-center justify-between border-b border-yellow-500/30 pb-3 mb-4">
                    <div class="flex items-center gap-2.5">
                        <span class="text-xl">🏆</span>
                        <div>
                            <h3 class="text-base sm:text-lg font-black text-yellow-200">Podi Kahoot</h3>
                            <p class="text-[11px] sm:text-xs text-slate-400">Medalles oficials de podi (Or, Plata i Bronze) obtingudes a les partides i tornejos de Kahoot a l'aula.</p>
                        </div>
                    </div>
                    <span class="text-xs font-black px-2.5 py-1 rounded-full bg-yellow-950 border border-yellow-500/50 text-yellow-300">
                        ${countUnlocked} / ${displayKahoots.length}
                    </span>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 max-w-3xl mx-auto">
                    ${displayKahoots.map(renderBadgeCard).join('')}
                </div>
            </section>
        `;
    }

    const allSectionsCombinedHtml = [
        platiSectionHtml,
        nivellsSectionHtml,
        blocsSectionHtml,
        curricularsSectionHtml,
        especialsSectionHtml,
        mecanografiaSectionHtml,
        kahootsSectionHtml
    ].filter(Boolean).join('');

    const vitrinaSectionsHtml = allSectionsCombinedHtml || `
        <div class="p-8 rounded-3xl bg-slate-900/60 border border-slate-800 text-center my-6">
            <span class="text-4xl mb-3 block">🏅</span>
            <h3 class="text-base font-bold text-white mb-1">Encara no tens cap insígnia d'esta categoria</h3>
            <p class="text-xs text-slate-400">Completa activitats a Aules, supera el Tour Virtual o puja de nivell per a omplir la teua vitrina!</p>
        </div>
    `;

    // 3. TRACTAMENT SEPARAT DE LES INSÍGNIES NEGATIVES / INCIDÈNCIES (DIRECTES I PROGRESSIVES 1/5..5/5)
    const negativeBadgesList = INSIGNIES.filter(i => i.categoria === 'PENALITZACIO');
    const directNegList = negativeBadgesList.filter(i => i.tipusPenalitzacio !== 'progressiva');
    const progressiveNegList = negativeBadgesList.filter(i => i.tipusPenalitzacio === 'progressiva');
    const forcedPenaltyLock = student ? state.getActiveForcedPenaltyBadge(student) : null;

    const studentPenalties = negativeBadgesList.filter(b => unlockedIds.includes(b.id));
    const warningsInProgress = student ? progressiveNegList.map(b => ({
        badge: b,
        count: state.getPenaltyWarningsCount(student, b.id),
        max: b.maxAvisos || 5
    })).filter(w => w.count > 0 && w.count < w.max) : [];

    // Càlcul exacte d'XP restats (directes + tots els avisos acumulats en progressives)
    const totalPuntsRestatsDirectes = directNegList
        .filter(b => unlockedIds.includes(b.id))
        .reduce((sum, b) => sum + Math.abs(b.punts || 0), 0);
    const totalPuntsRestatsProgressives = student ? progressiveNegList.reduce((sum, b) => {
        const c = state.getPenaltyWarningsCount(student, b.id);
        return sum + (c * Math.abs(b.puntsPerAvis || 10));
    }, 0) : 0;
    const totalPuntsRestats = totalPuntsRestatsDirectes + totalPuntsRestatsProgressives;

    const hasAnyConductIssue = studentPenalties.length > 0 || warningsInProgress.length > 0;

    let conductSectionHtml = '';
    if (!hasAnyConductIssue) {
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
                            ${student ? `<strong class="text-slate-300">${student.alies || student.nomReal}</strong>` : 'L\'alumne/a'} no té cap avís ni penalització registrada a les sessions d'aula d'informàtica. Continua així!
                        </p>
                    </div>
                </div>
                <div class="flex items-center gap-3 w-full md:w-auto justify-end">
                    <span class="px-3.5 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-black">
                        0 XP restats
                    </span>
                    <button id="btn-toggle-penalties-guide" class="text-xs text-slate-400 hover:text-slate-200 underline font-medium cursor-pointer">
                        ${showPenaltiesGuide ? 'Amagar Reglament' : 'Veure Reglament ℹ️'}
                    </button>
                </div>
            </div>
        `;
    } else {
        conductSectionHtml = `
            <div class="p-6 rounded-3xl bg-rose-950/30 border border-rose-500/40 backdrop-blur-sm shadow-xl space-y-4">
                <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-rose-900/50">
                    <div class="flex items-center gap-3">
                        <div class="w-12 h-12 rounded-2xl bg-rose-900/60 border border-rose-500/50 flex items-center justify-center text-2xl flex-shrink-0">
                            ⚠️
                        </div>
                        <div>
                            <h3 class="text-base font-black text-rose-200">
                                Incidències i Avisos Registrats (${studentPenalties.length} ${studentPenalties.length === 1 ? 'insígnia' : 'insígnies'}${warningsInProgress.length > 0 ? ` • ${warningsInProgress.length} en curs` : ''})
                            </h3>
                            <p class="text-xs text-rose-300/80">
                                Les incidències resten XP i, en completar-se, bloquegen la teua insígnia destacada temporalment (o tot el curs en el cas d'El Troll).
                            </p>
                        </div>
                    </div>
                    <div class="flex items-center gap-3">
                        <span class="px-3.5 py-1.5 rounded-xl bg-rose-900/80 border border-rose-500/50 text-rose-200 text-xs font-black">
                            -${totalPuntsRestats} XP totals
                        </span>
                        <button id="btn-toggle-penalties-guide" class="text-xs text-rose-300 hover:text-white underline font-medium cursor-pointer">
                            ${showPenaltiesGuide ? 'Amagar' : 'Reglament ℹ️'}
                        </button>
                    </div>
                </div>

                ${forcedPenaltyLock ? `
                    <div class="p-3.5 rounded-2xl bg-rose-950/80 border-2 border-rose-500/80 flex items-center gap-3 text-xs">
                        <span class="text-2xl flex-shrink-0">🔒</span>
                        <div>
                            <strong class="text-rose-200 block">Insígnia destacada bloquejada: ${forcedPenaltyLock.badge.nom}</strong>
                            <span class="text-rose-300/90">${forcedPenaltyLock.textDurada}. No podràs canviar la medalla destacada al Rànquing fins que expire la sanció o la retire el professor.</span>
                        </div>
                    </div>
                ` : ''}

                ${studentPenalties.length > 0 ? `
                    <div>
                        <span class="text-[10px] font-black uppercase tracking-wider text-rose-300 block mb-2">🔴 Insígnies de Penalització Actives:</span>
                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                            ${studentPenalties.map(p => `
                                <div class="p-3.5 rounded-2xl bg-slate-900/90 border border-rose-500/50 flex items-center gap-3 shadow-md">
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
                ` : ''}

                ${warningsInProgress.length > 0 ? `
                    <div>
                        <span class="text-[10px] font-black uppercase tracking-wider text-amber-300 block mb-2">🟡 Avisos Progressius Acumulats (en arribar a 5/5 s'atorga la insígnia i es bloqueja 14 dies):</span>
                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                            ${warningsInProgress.map(w => {
                                const segs = Array.from({ length: w.max }, (_, idx) => `<span class="h-1.5 flex-1 rounded-full ${idx < w.count ? 'bg-amber-400' : 'bg-slate-800'}"></span>`).join('');
                                return `
                                    <div class="p-3.5 rounded-2xl bg-slate-900/90 border border-amber-600/50 shadow-md">
                                        <div class="flex items-center gap-3">
                                            <img src="${w.badge.imatge}" alt="${w.badge.nom}" class="w-10 h-10 object-contain rounded-xl border border-amber-500/40 bg-slate-950 opacity-85" />
                                            <div class="flex-1 min-w-0">
                                                <div class="flex items-center justify-between gap-1">
                                                    <h5 class="text-xs font-black text-amber-200 truncate">${w.badge.nom}</h5>
                                                    <span class="text-[10px] font-black text-amber-300 bg-amber-950 px-2 py-0.5 rounded-full border border-amber-700">${w.count}/${w.max} (${w.count * (w.badge.puntsPerAvis || -10)} XP)</span>
                                                </div>
                                                <div class="flex items-center gap-1 mt-2">${segs}</div>
                                            </div>
                                        </div>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    </div>
                ` : ''}
            </div>
        `;
    }

    const penaltiesGuideHtml = showPenaltiesGuide ? `
        <div class="mt-4 p-5 sm:p-6 rounded-3xl bg-slate-900/95 border border-slate-800 shadow-2xl animate-fade-in space-y-5">
            <div>
                <h4 class="text-xs sm:text-sm font-black text-white uppercase tracking-wider mb-1.5 flex items-center gap-2">
                    <span>📋</span> Reglament Oficial de Convivència i Insígnies d'Atenció (IES Benigasló)
                </h4>
                <p class="text-xs text-slate-400 leading-relaxed">
                    A classe d'informàtica existeixen dos tipus d'incidències: <strong class="text-amber-300">Progressives</strong> (et donen marge de rectificació fins a 5 avisos, però cada avís resta XP) i <strong class="text-rose-300">Directes</strong> (s'apliquen immediatament). Quan reps una insígnia negativa completa, queda <strong class="text-white">bloquejada com a insígnia destacada</strong> al Rànquing i <strong class="text-rose-300">la Tenda de Recompenses queda congelada</strong> (sense perdre les teues CiberCoins) fins que finalitze la sanció!
                </p>
            </div>

            <!-- Progressives -->
            <div>
                <div class="text-[11px] font-black uppercase tracking-wider text-amber-300 mb-2 flex items-center gap-1.5">
                    <span>🟡</span> Progressives per Avisos (5/5 → Insígnia + Bloqueig 14 dies al Rànquing)
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    ${progressiveNegList.map(neg => `
                        <div class="p-3.5 rounded-2xl bg-slate-950/85 border border-amber-900/40 flex flex-col justify-between">
                            <div class="flex items-center gap-2.5 mb-2">
                                <img src="${neg.imatge}" alt="${neg.nom}" class="w-11 h-11 object-contain rounded-xl bg-slate-900 border border-slate-800 flex-shrink-0" />
                                <div>
                                    <span class="text-xs font-black text-white block leading-tight">${neg.nom}</span>
                                    <span class="text-[10px] font-black text-amber-300 block">${neg.puntsPerAvis} XP/avís (5 = ${neg.punts} XP)</span>
                                    <span class="text-[9px] text-rose-400 font-bold">🔒 14 dies al 5/5</span>
                                </div>
                            </div>
                            <p class="text-[10px] text-slate-400 leading-snug">${neg.descripcio}</p>
                        </div>
                    `).join('')}
                </div>
            </div>

            <!-- Directes -->
            <div>
                <div class="text-[11px] font-black uppercase tracking-wider text-rose-300 mb-2 flex items-center gap-1.5">
                    <span>🔴</span> Directes (Aplicació immediata · 7 dies de bloqueig · El Troll: TOT EL CURS)
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    ${directNegList.map(neg => `
                        <div class="p-3.5 rounded-2xl bg-slate-950/85 border ${neg.bloqueigPermanent ? 'border-rose-500/70 shadow-md shadow-rose-950/50' : 'border-rose-900/40'} flex flex-col justify-between">
                            <div class="flex items-center gap-2.5 mb-2">
                                <img src="${neg.imatge}" alt="${neg.nom}" class="w-11 h-11 object-contain rounded-xl bg-slate-900 border border-slate-800 flex-shrink-0" />
                                <div>
                                    <span class="text-xs font-black text-white block leading-tight">${neg.nom}</span>
                                    <span class="text-[10px] font-black text-rose-400 block">${neg.punts} XP directa</span>
                                    <span class="text-[9px] font-black ${neg.bloqueigPermanent ? 'text-rose-300 bg-rose-950 px-1.5 py-0.2 rounded border border-rose-600' : 'text-rose-400'}">
                                        ${neg.bloqueigPermanent ? '🔒 TOT EL CURS' : `🔒 ${neg.bloqueigDies || 7} dies`}
                                    </span>
                                </div>
                            </div>
                            <p class="text-[10px] text-slate-400 leading-snug">${neg.descripcio}</p>
                        </div>
                    `).join('')}
                </div>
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
                            Completa reptes a l'aula, destaca en mecanografia i mantín una conducta exemplar per col·leccionar totes les medalles i conservar l'expedient net!
                        </p>
                    </div>

                    <!-- Estadístiques: Barra principal Trofeu Platí + barra discreta Total Col·lecció -->
                    <div class="flex flex-col gap-3 bg-slate-900/90 border border-cyan-500/35 p-4 rounded-2xl shadow-inner w-full md:w-auto min-w-[290px]">
                        <!-- Principal: Progrés Trofeu Platí -->
                        <div class="flex items-center gap-3.5">
                            <div class="relative flex-shrink-0">
                                <div class="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 via-sky-400 to-indigo-400 flex items-center justify-center text-2xl shadow-lg shadow-cyan-500/25">
                                    💎
                                </div>
                            </div>
                            <div class="flex flex-col flex-1 text-left min-w-0">
                                <div class="flex items-center justify-between gap-2">
                                    <span class="text-[11px] font-black uppercase tracking-wider text-cyan-300">Progrés Trofeu Platí</span>
                                    <span class="text-xs font-black text-cyan-300">${platinumUnlockedCount} / ${platinumTotalCount}</span>
                                </div>
                                <span class="text-sm font-black text-white">
                                    ${hasPlatinum ? '👑 Platí Aconseguit!' : `${pctPlatinum}% cap al Platí`}
                                </span>
                                <div class="w-full bg-slate-950 rounded-full h-2.5 mt-1.5 border border-cyan-900/70 overflow-hidden">
                                    <div class="bg-gradient-to-r from-cyan-400 via-sky-400 to-emerald-400 h-2.5 rounded-full transition-all duration-500" style="width: ${pctPlatinum}%"></div>
                                </div>
                            </div>
                        </div>

                        <!-- Secundària més discreta: Total Col·lecció (inclou Plata/Bronze Kahoot i Platí) -->
                        <div class="pt-2.5 border-t border-slate-800/80" title="Inclou totes les medalles positives actives (també Plata i Bronze de Kahoot i el propi Trofeu Platí)">
                            <div class="flex items-center justify-between gap-2 text-[11px]">
                                <span class="font-bold text-slate-400 flex items-center gap-1">
                                    <span>🎖️</span> Total col·lecció
                                </span>
                                <span class="font-bold text-slate-300">${unlockedCount} / ${totalBadgesCount} <span class="text-slate-500">(${pctUnlocked}%)</span></span>
                            </div>
                            <div class="w-full bg-slate-950 rounded-full h-1.5 mt-1 border border-slate-800 overflow-hidden">
                                <div class="bg-gradient-to-r from-amber-500/80 to-yellow-400/80 h-1.5 rounded-full transition-all duration-500" style="width: ${pctUnlocked}%"></div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Peu de la capçalera: retorn, accés ràpid a Normes de Convivència i medalla destacada -->
                <div class="mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                    <div class="flex flex-wrap items-center gap-2.5">
                        <button id="btn-vitrina-tornar" class="text-xs font-bold text-slate-400 hover:text-white flex items-center gap-1.5 transition">
                            <span>⬅️</span> Tornar al Mapa
                        </button>
                        <span class="text-slate-700 hidden sm:inline">•</span>
                        <button id="btn-vitrina-go-convivencia" type="button" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold border transition ${
                            student && (studentPenalties.length > 0 || warningsInProgress.length > 0)
                                ? 'bg-rose-950/70 hover:bg-rose-900/70 border-rose-500/60 text-rose-200 shadow-sm'
                                : 'bg-slate-900/80 hover:bg-slate-800 border-emerald-500/40 text-emerald-300'
                        }">
                            ${student && (studentPenalties.length > 0 || warningsInProgress.length > 0)
                                ? `<span>⚠️</span> Normes de Convivència (${[
                                    studentPenalties.length > 0 ? `${studentPenalties.length} ${studentPenalties.length === 1 ? 'sanció' : 'sancions'}` : '',
                                    warningsInProgress.length > 0 ? `${warningsInProgress.reduce((s, w) => s + w.count, 0)} avisos` : ''
                                  ].filter(Boolean).join(' · ')}) <span>↓</span>`
                                : (student
                                    ? `<span>🛡️</span> Normes de Convivència (Expedient net) <span>↓</span>`
                                    : `<span>⚖️</span> Normes de Convivència <span>↓</span>`
                                  )
                            }
                        </button>
                    </div>
                    ${student && student.insigniaDestacada ? `
                        <div class="text-xs text-amber-300 font-bold flex items-center gap-1.5">
                            <span>⭐</span> Destacada: <strong>${[...INSIGNIES, ...NIVELLS.map(n => ({ id: n.codi, nom: n.nom }))].find(i => i.id === student.insigniaDestacada)?.nom || 'Insígnia'}</strong>
                        </div>
                    ` : (!student && isTeacher && teacherClasses.length > 1 ? `
                        <div class="flex flex-wrap items-center gap-1.5 bg-purple-950/60 border border-purple-700/50 px-2.5 py-1 rounded-xl">
                            <span class="text-[11px] font-bold text-purple-300 flex items-center gap-1">
                                <span>🏫</span> Classe:
                            </span>
                            ${teacherClasses.map(c => `
                                <button type="button" data-vitrina-classe="${c.id}" class="btn-vitrina-classe px-2.5 py-0.5 rounded-lg text-[11px] font-black transition cursor-pointer ${activeTeacherClasse === c.id ? 'bg-purple-600 text-white shadow' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                                    ${c.id}
                                </button>
                            `).join('')}
                        </div>
                    ` : '')}
                </div>
            </div>

            <!-- Filtres per categoria (Exclusius de mèrits — compactes sense scroll) -->
            <div class="flex flex-wrap items-center gap-1.5 mb-6">
                <button data-filter="totes" class="btn-filter px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap border ${currentFilter === 'totes' ? 'bg-blue-600 text-white border-blue-400 shadow-md' : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-slate-200'}">
                    Totes (${totalBadgesCount})
                </button>
                <button data-filter="desbloquejades" class="btn-filter px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap border ${currentFilter === 'desbloquejades' ? 'bg-emerald-600 text-white border-emerald-400 shadow-md' : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-slate-200'}">
                    ✓ Meues (${unlockedCount})
                </button>
                <button data-filter="plati" class="btn-filter px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap border ${currentFilter === 'plati' ? 'bg-cyan-600 text-white border-cyan-300 shadow-md' : 'bg-slate-900/80 text-cyan-300 border-cyan-800/60 hover:text-cyan-100'}">
                    💎 Platí (${countPlati})
                </button>
                <button data-filter="nivells" class="btn-filter px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap border ${currentFilter === 'nivells' ? 'bg-indigo-600 text-white border-indigo-400 shadow-md' : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-slate-200'}">
                    👑 Nivells (${countNivells})
                </button>
                <button data-filter="pro" class="btn-filter px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap border ${currentFilter === 'pro' ? 'bg-amber-600 text-white border-amber-400 shadow-md' : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-slate-200'}">
                    🥇 Blocs (${countPro})
                </button>
                <button data-filter="activitats" class="btn-filter px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap border ${currentFilter === 'activitats' ? 'bg-cyan-600 text-white border-cyan-400 shadow-md' : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-slate-200'}">
                    🔵 Reptes (${countActivitats})
                </button>
                <button data-filter="especials" class="btn-filter px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap border ${currentFilter === 'especials' ? 'bg-purple-600 text-white border-purple-400 shadow-md' : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-slate-200'}">
                    🟣 Especials (${countEspecials})
                </button>
                <button data-filter="mecanografia" class="btn-filter px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap border ${currentFilter === 'mecanografia' ? 'bg-orange-600 text-white border-orange-400 shadow-md' : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-slate-200'}">
                    ⌨️ Mecanografia (${countMecanografia})
                </button>
                <button data-filter="kahoots" class="btn-filter px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap border ${currentFilter === 'kahoots' ? 'bg-yellow-600 text-white border-yellow-400 shadow-md' : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-slate-200'}">
                    🏆 Kahoot (${countKahoots})
                </button>
            </div>

            <!-- Seccions Organitzades de la Vitrina -->
            <div class="space-y-4">
                ${vitrinaSectionsHtml}
            </div>

            <!-- SECCIÓ INDEPENDENT: CONVIVÈNCIA I INCIDÈNCIES -->
            <div id="seccio-convivencia" class="mt-12 pt-8 border-t border-slate-800 scroll-mt-20">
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

    document.getElementById('btn-vitrina-go-convivencia')?.addEventListener('click', () => {
        sound.playClick();
        document.getElementById('seccio-convivencia')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    document.getElementById('btn-toggle-penalties-guide')?.addEventListener('click', () => {
        sound.playClick();
        showPenaltiesGuide = !showPenaltiesGuide;
        renderVitrina();
    });

    document.querySelectorAll('.btn-vitrina-classe').forEach(btn => {
        btn.addEventListener('click', () => {
            const cId = btn.getAttribute('data-vitrina-classe');
            if (cId && cId !== state.getActiveTeacherClasseId()) {
                sound.playClick();
                state.setActiveTeacherClasseId(cId);
                renderVitrina();
            }
        });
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
                const locked = state.getActiveForcedPenaltyBadge(student);
                if (locked) {
                    sound.playError();
                    alert(`🔒 Tens la insígnia destacada bloquejada per la sanció «${locked.badge.nom}» (${locked.textDurada}). No la pots canviar fins que finalitze la sanció.`);
                    return;
                }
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

    const activeStudentClass = state.currentStudent ? state.currentStudent.classeId : state.getActiveTeacherClasseId();
    const relevantStudentsModal = activeStudentClass ? state.students.filter(s => s.classeId === activeStudentClass) : state.students;

    let specialBountyModalHtml = '';
    if (badge.id === 'ESP_04') {
        const hasWinner = relevantStudentsModal.some(s => (s.insignies || []).includes('ESP_04'));
        specialBountyModalHtml = `
            <div class="p-3 rounded-2xl ${hasWinner ? 'bg-slate-950/80 border-slate-800 text-slate-400' : 'bg-amber-950/50 border-amber-500/60 text-amber-300'} border text-xs mb-4 flex items-center gap-2.5 text-left">
                <span class="text-2xl shrink-0">🪙</span>
                <div>
                    <strong class="text-white block font-black mb-0.5">Premi Especial: 1 CiberCoin per al primer alumne</strong>
                    <p class="text-[11px] leading-tight">
                        ${hasWinner 
                            ? '⚠️ La CiberCoin d\'este repte ja ha sigut atorgada al primer alumne de la teua classe. Rebràs els 50 XP en demanar la insígnia!' 
                            : '✨ <strong>CiberCoin encara en joc!</strong> El primer alumne de la classe que demane la insígnia s\'emportarà 1 CiberCoin extra!'}
                    </p>
                </div>
            </div>
        `;
    } else if (badge.id === 'ESP_05') {
        const winnersCount = relevantStudentsModal.filter(s => (s.insignies || []).includes('ESP_05')).length;
        const remaining = Math.max(0, 5 - winnersCount);
        specialBountyModalHtml = `
            <div class="p-3 rounded-2xl ${remaining === 0 ? 'bg-slate-950/80 border-slate-800 text-slate-400' : 'bg-amber-950/50 border-amber-500/60 text-amber-300'} border text-xs mb-4 flex items-center gap-2.5 text-left">
                <span class="text-2xl shrink-0">🪙</span>
                <div>
                    <strong class="text-white block font-black mb-0.5">Premi Especial: 1 CiberCoin per als 5 primers de cada classe</strong>
                    <p class="text-[11px] leading-tight">
                        ${remaining > 0 
                            ? `✨ <strong>Queden ${remaining} de 5 CiberCoins en joc!</strong> Els 5 primers alumnes de la classe que detecten i reporten una errada als materials guanyaran 1 CiberCoin extra cadascun.` 
                            : '⚠️ Les 5 CiberCoins d\'este repte ja han sigut atorgades a la teua classe. Igualment rebràs els 50 XP en aconseguir la insígnia!'}
                    </p>
                </div>
            </div>
        `;
    } else if (badge.id === 'ESP_10') {
        const winnersCount = relevantStudentsModal.filter(s => (s.insignies || []).includes('ESP_10')).length;
        const remaining = Math.max(0, 2 - winnersCount);
        specialBountyModalHtml = `
            <div class="p-3 rounded-2xl ${remaining === 0 ? 'bg-slate-950/80 border-slate-800 text-slate-400' : 'bg-amber-950/50 border-amber-500/60 text-amber-300'} border text-xs mb-4 flex items-center gap-2.5 text-left">
                <span class="text-2xl shrink-0">🪙🪙</span>
                <div>
                    <strong class="text-white block font-black mb-0.5">Premi Especial: 2 CiberCoins en joc (P1 i P7)</strong>
                    <p class="text-[11px] leading-tight">
                        ${remaining > 0 
                            ? `✨ <strong>Hi ha ${remaining} CiberCoin${remaining > 1 ? 's' : ''} en joc!</strong> (1 per a qui trobe la resposta a la P1 i 1 per a qui trobe la P7 sense ajuda).` 
                            : '⚠️ Les 2 CiberCoins ja han sigut reclamades a la teua classe. Igualment rebràs els 50 XP en superar-ho!'}
                    </p>
                </div>
            </div>
        `;
    }

    container.innerHTML = `
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
            <div class="bg-slate-900 border ${isLevel ? 'border-indigo-400/80' : catStyle.colorVora} rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative text-slate-100">
                <button id="modal-close-badge" class="absolute top-5 right-5 text-slate-400 hover:text-white text-xl">✕</button>

                <div class="text-center">
                    <div class="relative w-36 h-36 mx-auto mb-4 flex items-center justify-center">
                        <img src="${badge.imatge}" alt="${badge.nom}" class="w-full h-full object-contain ${(isLevel || badge.categoria === 'PLATINUM' || badge.categoria === 'ACTIVITAT' || badge.categoria === 'ESPECIAL' || badge.categoria === 'MECANOGRAFIA' || badge.categoria === 'SUPERAT' || badge.categoria === 'PRO' || (badge.categoria && badge.categoria.startsWith('KAHOOT')) || badge.categoria === 'PENALITZACIO' || (badge.imatge && badge.imatge.endsWith('.svg'))) ? 'rounded-2xl border border-slate-700/50' : ''} ${!isUnlocked ? 'grayscale contrast-75' : ''}" style="${isUnlocked ? (isLevel ? 'filter: drop-shadow(0 0 16px rgba(99,102,241,0.8));' : 'filter: drop-shadow(0 0 12px rgba(0,0,0,0.6));') : ''}" />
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
                            <span class="text-indigo-300 font-black flex items-center gap-1.5">
                                <span>👑 Requereix ${badge.minXP != null ? badge.minXP : 0} XP Acumulats</span>
                                ${badge.monedes ? `<span class="text-yellow-300 font-extrabold bg-amber-500/20 px-2 py-0.5 rounded-full border border-amber-500/40">🪙 +${badge.monedes} CiberCoin</span>` : ''}
                            </span>
                        ` : (badge.punts !== 0 || badge.monedes ? `
                            <span class="${badge.punts > 0 ? 'text-amber-400' : (badge.punts < 0 ? 'text-rose-400' : 'text-yellow-400')} flex items-center gap-1.5">
                                ${badge.punts > 0 ? `+${badge.punts} XP Recompensa` : (badge.punts < 0 ? `${badge.punts} XP` : '')}
                                ${badge.monedes ? `<span class="text-yellow-300 font-black">🪙 +${badge.monedes} CiberCoin</span>` : ''}
                            </span>
                        ` : '<span class="text-slate-400">Reconeixement de Fita (0 XP)</span>')}
                        <span class="text-slate-600">•</span>
                        <span class="${isUnlocked ? 'text-emerald-400' : 'text-slate-500'}">
                            ${isUnlocked ? '✓ Aconseguida' : '🔒 Pendent d\'aconseguir'}
                        </span>
                    </div>

                    ${specialBountyModalHtml}

                    <div class="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80 text-left mb-6">
                        <h5 class="text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5">Descripció i Criteris:</h5>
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
