// Component de la Tenda de Recompenses i Privilegis d'Aula (CiberCoins)
import { state } from '../state.js';
import { sound } from '../audio.js';

export function renderTenda() {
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
                <h2 class="text-2xl font-black text-white mb-2">Inicia sessió per a veure la Tenda de Recompenses</h2>
                <p class="text-sm text-slate-400 mb-6 max-w-md mx-auto">
                    Identifica't amb el teu NIA per a consultar el teu saldo de Monedes Digitals (CiberCoins) i descobrir els privilegis d'aula.
                </p>
                <button id="btn-tenda-login" class="px-6 py-3 bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-black text-sm rounded-xl shadow-lg shadow-amber-500/20 hover:scale-105 transition-all">
                    🚀 Entra amb el teu NIA
                </button>
            </div>
        `;
        document.getElementById('btn-tenda-login')?.addEventListener('click', () => {
            window.dispatchEvent(new CustomEvent('open-login-modal'));
        });
        return;
    }

    const monedesDisponibles = student ? (student.monedes || 0) : 0;
    const monedesAcumulades = student ? (student.monedesAcumulades || 0) : 0;
    const isDirectTeacher = isTeacher && !state.previewStudent;
    const isBotigaOberta = state.isBotigaOberta(student ? student.classeId : null);
    const activeSanction = student ? state.getActiveForcedPenaltyBadge(student) : null;
    const canBuyInShop = isBotigaOberta && !activeSanction;

    // Catàleg oficial de beneficis carregat des de state / Supabase (ordenat per ordre i cost)
    const catalegActiu = (Array.isArray(state.beneficisCataleg) ? state.beneficisCataleg : [])
        .filter(b => b.actiu !== false)
        .slice()
        .sort((a, b) => ((a.ordre || 99) - (b.ordre || 99)) || ((a.cost_monedes || 1) - (b.cost_monedes || 1)));

    const RECOMPENSES = catalegActiu.map(b => ({
        id: b.id,
        nom: b.nom,
        descripcio: b.descripcio,
        icona: b.icona || '🎁',
        cost: b.cost_monedes || b.cost || 1,
        tipus: b.tipus === 'classe' ? 'Col·lectiu' : 'Individual'
    }));

    // Compres pròpies de l'alumne
    const myPurchases = student
        ? (state.beneficisAdquirits || []).filter(p => p.alumne_id === student.id)
        : [];

    const formatTendaDate = (iso) => {
        if (!iso) return '';
        try {
            const d = new Date(iso);
            return d.toLocaleDateString('ca-ES', { day: '2-digit', month: '2-digit' }) + ' ' +
                d.toLocaleTimeString('ca-ES', { hour: '2-digit', minute: '2-digit' });
        } catch (e) { return ''; }
    };

    const getPurchaseStatusBadge = (estat) => {
        if (estat === 'aprovat') return '<span class="px-2 py-0.5 rounded-lg bg-emerald-950/80 border border-emerald-500/60 text-emerald-300 text-[10px] font-black">✅ Aprovat</span>';
        if (estat === 'consumit') return '<span class="px-2 py-0.5 rounded-lg bg-blue-950/80 border border-blue-500/60 text-blue-300 text-[10px] font-black">🎉 Aplicat</span>';
        if (estat === 'rebutjat') return '<span class="px-2 py-0.5 rounded-lg bg-rose-950/80 border border-rose-500/60 text-rose-300 text-[10px] font-black">❌ Rebutjat (🪙 retornades)</span>';
        return '<span class="px-2 py-0.5 rounded-lg bg-amber-950/80 border border-amber-500/60 text-amber-300 text-[10px] font-black">🟡 Sol·licitat</span>';
    };

    const myPurchasesHtml = (student && myPurchases.length > 0) ? `
        <div class="mb-10 p-5 sm:p-6 rounded-3xl bg-slate-900/90 border border-emerald-500/30 shadow-xl">
            <div class="flex items-center justify-between gap-2 mb-4">
                <h3 class="text-base sm:text-lg font-black text-white flex items-center gap-2">
                    <span>🧾</span> Les meues compres i privilegis (${myPurchases.length})
                </h3>
                <span class="text-[11px] text-slate-400">Historial sincronitzat amb el professor</span>
            </div>
            <div class="space-y-2.5">
                ${myPurchases.map(p => {
                    const catItem = (state.beneficisCataleg || []).find(b => b.id === p.benefici_id);
                    const icona = catItem ? catItem.icona : '🎁';
                    const nom = catItem ? catItem.nom : p.benefici_id;
                    return `
                        <div class="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                            <div class="flex items-center gap-3">
                                <div class="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-xl flex-shrink-0">${icona}</div>
                                <div>
                                    <div class="text-xs sm:text-sm font-black text-white">${nom}</div>
                                    <div class="text-[11px] text-slate-400 flex flex-wrap items-center gap-2">
                                        <span>🪙 ${p.cost_monedes || 1} ${(p.cost_monedes || 1) === 1 ? 'CiberCoin' : 'CiberCoins'}</span>
                                        ${p.sol_licitat_el ? `<span>• ${formatTendaDate(p.sol_licitat_el)}</span>` : ''}
                                        ${p.notes_alumne ? `<span class="text-cyan-300 italic">• «${p.notes_alumne}»</span>` : ''}
                                    </div>
                                </div>
                            </div>
                            <div class="flex items-center gap-2 sm:justify-end">
                                ${getPurchaseStatusBadge(p.estat)}
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    ` : '';

    main.innerHTML = `
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
            <!-- Barra superior amb botó arrere -->
            <div class="flex items-center justify-between gap-4 mb-4">
                <button id="btn-tenda-top-back" class="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700/80 px-3.5 py-2 rounded-xl border border-slate-700 transition">
                    ← Arrere
                </button>
            </div>

            <!-- Capçalera Hero de la Tenda -->
            <div class="relative overflow-hidden rounded-3xl bg-gradient-to-r from-amber-950/70 via-slate-900 to-yellow-950/70 border border-amber-500/40 p-6 sm:p-8 mb-8 shadow-2xl">
                <div class="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div>
                        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-900/50 border border-amber-500/40 text-amber-300 text-xs font-bold mb-3">
                            <span>🪙</span> Tenda Oficial de Recompenses Digitals
                        </div>
                        <h1 class="text-2xl sm:text-3xl font-black text-white tracking-tight">
                            ${student ? `El Racó de Recompenses de <span class="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-200">${student.alies}</span> 🪙` : 'Tenda de Recompenses i Privilegis d\'Aula 🪙'}
                        </h1>
                        <p class="text-xs sm:text-sm text-slate-300 mt-1.5 max-w-xl leading-relaxed">
                            Bescanvia les teues <strong>CiberCoins</strong> (monedes digitals) per privilegis, comodins d'aula i avantatges cooperatius acordats amb el professorat!
                        </p>
                    </div>

                    <!-- Comptador de Monedes de l'Alumne -->
                    <div class="flex items-center gap-4 bg-slate-900/90 border border-amber-500/40 p-4 sm:p-5 rounded-2xl shadow-inner w-full md:w-auto min-w-[280px]">
                        <div class="relative flex-shrink-0">
                            <div class="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-400 via-yellow-300 to-amber-500 flex items-center justify-center text-3xl shadow-lg shadow-amber-500/30 animate-pulse">
                                🪙
                            </div>
                        </div>
                        <div class="flex flex-col flex-1 text-left min-w-0">
                            <span class="text-[10px] font-black uppercase tracking-wider text-amber-300/80">El teu saldo actual</span>
                            <div class="flex items-baseline gap-1.5">
                                <span class="text-3xl font-black text-amber-300">${monedesDisponibles}</span>
                                <span class="text-xs font-bold text-amber-200/90">CiberCoins</span>
                            </div>
                            <span class="text-[10px] text-slate-400 mt-0.5">
                                Total aconseguides: <strong class="text-slate-200">${monedesAcumulades}</strong> monedes
                            </span>
                        </div>
                    </div>
                </div>

                <!-- Botó per a tornar al Tauler -->
                <div class="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                    <button id="btn-tenda-tornar" class="text-xs font-bold text-slate-400 hover:text-white flex items-center gap-1.5 transition">
                        <span>⬅️</span> Tornar al Mapa de la Missió
                    </button>
                    <div class="text-[11px] text-amber-300/90 font-bold flex items-center gap-1.5">
                        <span>🛡️</span> Saldo Paral·lel: Les monedes mai resten punts XP ni fan baixar de rang!
                    </div>
                </div>
            </div>

            <!-- Estat de la Tenda (Congelada per sanció, Oberta o Tancada) -->
            ${activeSanction ? `
                <div class="p-6 sm:p-7 rounded-3xl bg-gradient-to-r from-rose-950/75 via-slate-900/95 to-rose-950/60 border-2 border-rose-500/70 shadow-xl mb-8">
                    <div class="flex flex-col sm:flex-row items-center justify-between gap-5">
                        <div class="flex items-center gap-4 text-center sm:text-left">
                            <img src="${activeSanction.badge.imatge}" alt="${activeSanction.badge.nom}" class="w-16 h-16 object-contain rounded-2xl border-2 border-rose-500/70 bg-slate-950 flex-shrink-0 shadow-lg" />
                            <div>
                                <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 text-[10px] font-black uppercase tracking-wider mb-1 border border-rose-500/50">
                                    🔒 Tenda Congelada per Sanció de Convivència
                                </div>
                                <h2 class="text-lg sm:text-xl font-black text-white">
                                    No pots bescanviar privilegis mentre dure «${activeSanction.badge.nom}»
                                </h2>
                                <p class="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
                                    Estat del bloqueig: <strong class="text-rose-300">${activeSanction.textDurada}</strong>. Les teues <strong class="text-amber-300">${monedesDisponibles} CiberCoins</strong> continuen intactes i podràs tornar a comprar quan finalitze la sanció.
                                </p>
                            </div>
                        </div>
                        <button id="btn-tenda-go-vitrina-conv" type="button" class="px-4 py-2.5 rounded-xl bg-rose-600/90 hover:bg-rose-500 text-white text-xs font-black shadow-lg transition whitespace-nowrap cursor-pointer">
                            ⚖️ Veure Convivència ➔
                        </button>
                    </div>
                </div>
            ` : (isBotigaOberta ? `
                <div class="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-emerald-950/50 via-slate-900/90 to-amber-950/40 border border-emerald-500/50 shadow-xl mb-8">
                    <div class="flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div class="flex items-center gap-4 text-center sm:text-left">
                            <div class="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-400/60 flex items-center justify-center text-3xl flex-shrink-0 shadow-lg">
                                🛍️
                            </div>
                            <div>
                                <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-black uppercase tracking-wider mb-1 border border-emerald-500/40">
                                    ✓ Tenda Oberta i Operativa
                                </div>
                                <h2 class="text-lg sm:text-xl font-black text-white">
                                    Tria el teu privilegi i canvia les teues CiberCoins!
                                </h2>
                                <p class="text-xs text-slate-300 mt-0.5">
                                    En confirmar una compra, el professor rebrà l'avís automàticament al seu panell per aplicar la millora a classe.
                                </p>
                            </div>
                        </div>
                        ${isDirectTeacher ? `
                            <button id="btn-tenda-go-admin-compres" class="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-black shadow-lg transition whitespace-nowrap cursor-pointer">
                                📋 Veure Compres al Panell Docent ➔
                            </button>
                        ` : ''}
                    </div>
                </div>
            ` : `
                <div class="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-amber-950/40 via-slate-900/90 to-amber-950/40 border-2 border-amber-500/60 shadow-xl mb-8 relative overflow-hidden">
                    <div class="flex flex-col sm:flex-row items-center gap-5">
                        <div class="w-16 h-16 rounded-2xl bg-amber-500/20 border-2 border-amber-400/80 flex items-center justify-center text-3xl flex-shrink-0 shadow-lg shadow-amber-500/20">
                            🔒
                        </div>
                        <div class="text-center sm:text-left flex-1">
                            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-black uppercase tracking-wider mb-2 border border-amber-500/40">
                                ⏸️ Tenda Pausada pel Professorat
                            </div>
                            <h2 class="text-xl font-black text-white mb-1">
                                La Tenda està tancada temporalment
                            </h2>
                            <p class="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
                                Pots consultar tots els privilegis disponibles i el teu saldo. Quan el professor òbriga la tenda, podràs bescanviar les teues CiberCoins en 1 sol clic!
                            </p>
                        </div>
                    </div>
                </div>
            `)}

            ${myPurchasesHtml}

            <!-- Catàleg de Privilegis Disponibles -->
            <div class="mb-10">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                    <div>
                        <h3 class="text-lg font-black text-white flex items-center gap-2">
                            <span>🛍️</span> Catàleg Oficial de Privilegis d'Aula
                        </h3>
                        <p class="text-xs text-slate-400">
                            ${isBotigaOberta ? 'Polsa «Canviar» en qualsevol privilegi que pugues pagar amb les teues CiberCoins:' : 'Estes són les recompenses que podràs canviar quan la tenda estiga oberta:'}
                        </p>
                    </div>
                    <span class="text-xs font-bold px-3 py-1 rounded-xl bg-slate-900 border border-slate-800 text-slate-400">
                        Preus: 1 a ${Math.max(3, ...RECOMPENSES.map(r => r.cost || 1))} monedes • ${RECOMPENSES.length} privilegis
                    </span>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    ${RECOMPENSES.map(rec => {
                        const isPreviewSim = state.isPreviewSimulation();
                        const isOwnedPack = student && rec.id === 'BEN_PACK_AVATARS_1' && state.hasStudentUnlockedBenefici(student.id, rec.id);
                        const isOwnedVipTitle = student && rec.id === 'BEN_AVATAR_VIP' && state.hasStudentUnlockedBenefici(student.id, rec.id);
                        const isOwnedKahootGold = student && rec.id === 'BEN_INSIGNIA_KAHOOT_OR' && (student.insignies || []).includes('KHT_01');
                        const isOwnedInstant = isOwnedPack || isOwnedVipTitle || isOwnedKahootGold;
                        const canAfford = student && !isOwnedInstant && monedesDisponibles >= rec.cost;
                        const missingCoins = Math.max(0, rec.cost - monedesDisponibles);
                        let actionFooterHtml = '';
                        if (isOwnedPack) {
                            actionFooterHtml = `
                                <span class="text-[10px] font-black text-emerald-400 flex items-center gap-1">✅ Ja desbloquejat!</span>
                                <button type="button" class="btn-open-avatars-from-tenda px-3.5 py-1.5 rounded-xl text-xs font-black bg-emerald-600 hover:bg-emerald-500 text-white shadow transition cursor-pointer">
                                    🎭 Triar Avatar ➔
                                </button>
                            `;
                        } else if (isOwnedVipTitle) {
                            actionFooterHtml = `
                                <span class="text-[10px] font-black text-emerald-400 flex items-center gap-1">✅ Ja desbloquejat!</span>
                                <button type="button" class="btn-open-avatars-from-tenda px-3.5 py-1.5 rounded-xl text-xs font-black bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 shadow transition cursor-pointer">
                                    👑 Configurar Títol ➔
                                </button>
                            `;
                        } else if (isOwnedKahootGold) {
                            actionFooterHtml = `
                                <span class="text-[10px] font-black text-emerald-400 flex items-center gap-1">✅ Ja la tens!</span>
                                <button disabled class="px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-950/60 text-emerald-300 border border-emerald-700/60 cursor-not-allowed">
                                    🥇 A la Vitrina
                                </button>
                            `;
                        } else if (activeSanction) {
                            actionFooterHtml = `
                                <span class="text-[10px] font-black text-rose-400 flex items-center gap-1">🔒 Sanció activa</span>
                                <button disabled class="px-3 py-1.5 rounded-xl text-xs font-bold bg-rose-950/60 text-rose-300/70 border border-rose-800/60 cursor-not-allowed">Bloquejada</button>
                            `;
                        } else if (!isBotigaOberta) {
                            actionFooterHtml = `
                                <span class="text-[10px] font-black text-amber-400/90 flex items-center gap-1">🔒 Tancada</span>
                                <button disabled class="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-800 text-slate-500 cursor-not-allowed">Canviar ➔</button>
                            `;
                        } else if (isDirectTeacher) {
                            actionFooterHtml = `
                                <span class="text-[10px] font-bold text-purple-300">👨‍🏫 Vista Docent</span>
                                <span class="text-[11px] font-black text-emerald-400">✓ Actiu per a l'alumnat</span>
                            `;
                        } else if (canAfford) {
                            actionFooterHtml = `
                                <span class="text-[10px] font-black ${isPreviewSim ? 'text-indigo-300' : 'text-emerald-400'} flex items-center gap-1">${isPreviewSim ? '🧪 Prova simulada' : '✓ Disponible per a tu!'}</span>
                                <button type="button" data-buy-id="${rec.id}" class="btn-buy-reward px-3.5 py-1.5 rounded-xl text-xs font-black bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 shadow-md shadow-amber-500/20 hover:scale-105 transition cursor-pointer">
                                    Canviar (${rec.cost} 🪙) ➔
                                </button>
                            `;
                        } else {
                            actionFooterHtml = `
                                <span class="text-[10px] font-bold text-slate-500">Et falten ${missingCoins} 🪙</span>
                                <button disabled class="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-800/80 text-slate-500 border border-slate-700/60 cursor-not-allowed">
                                    Saldo insuficient
                                </button>
                            `;
                        }
                        return `
                        <div class="p-5 rounded-2xl bg-slate-900/90 border ${canAfford && canBuyInShop ? 'border-amber-500/50 hover:border-amber-400 shadow-amber-950/30' : 'border-slate-800/90 hover:border-slate-700'} transition-all flex flex-col justify-between shadow-lg relative overflow-hidden group">
                            <div class="flex items-start justify-between gap-3 mb-3">
                                <div class="w-12 h-12 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                                    ${rec.icona}
                                </div>
                                <div class="flex flex-col items-end">
                                    <span class="px-2.5 py-1 rounded-xl bg-amber-950/80 border border-amber-500/60 text-amber-300 text-xs font-black shadow-sm flex items-center gap-1">
                                        🪙 ${rec.cost} ${rec.cost === 1 ? 'CiberCoin' : 'CiberCoins'}
                                    </span>
                                    <span class="text-[9px] text-slate-400 font-bold uppercase tracking-wider mt-1">
                                        ${rec.tipus}
                                    </span>
                                </div>
                            </div>

                            <div class="mb-4">
                                <h4 class="text-sm font-black text-white mb-1">${rec.nom}</h4>
                                <p class="text-xs text-slate-400 leading-relaxed">${rec.descripcio}</p>
                            </div>

                            <div class="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
                                ${actionFooterHtml}
                            </div>
                        </div>
                    `;
                    }).join('')}
                </div>
            </div>

            <!-- Com s'aconsegueixen les Monedes Digitals -->
            <div class="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-xl">
                <h3 class="text-base font-black text-white flex items-center gap-2 mb-3">
                    <span>💡</span> Com s'aconsegueixen les CiberCoins a classe?
                </h3>
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 text-xs">
                    <div class="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800/80 flex flex-col justify-between">
                        <div>
                            <span class="text-lg mb-1 block">🥇</span>
                            <strong class="text-white block mb-1">Superació de Blocs PRO (+1 🪙)</strong>
                            <p class="text-slate-400 text-[11px] leading-snug">
                                Si acabes els continguts del Bloc amb una nota superior a 9 a Aules, rebràs la insígnia PRO i 1 moneda digital automàtica.
                            </p>
                        </div>
                    </div>
                    <div class="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800/80 flex flex-col justify-between">
                        <div>
                            <span class="text-lg mb-1 block">🏆</span>
                            <strong class="text-white block mb-1">Medalla d'Or al Kahoot (+1 🪙)</strong>
                            <p class="text-slate-400 text-[11px] leading-snug">
                                Guanyar el 1r lloc a una partida competitiva de Kahoot a l'aula atorga la insígnia d'Or i 1 CiberCoin de prestigi.
                            </p>
                        </div>
                    </div>
                    <div class="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800/80 flex flex-col justify-between">
                        <div>
                            <span class="text-lg mb-1 block">👑</span>
                            <strong class="text-white block mb-1">3 Últims Nivells N10-N12 (+1 🪙)</strong>
                            <p class="text-slate-400 text-[11px] leading-snug">
                                Aconseguir els 3 rangs més alts del curs (N10 Arquitecte de Sistemes - 2.600 XP, N11 Ciberguardià Digital - 2.950 XP i N12 Llegenda Digital - 3.300 XP) recompensa amb 1 CiberCoin en cadascun.
                            </p>
                        </div>
                    </div>
                    <div class="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800/80 flex flex-col justify-between">
                        <div>
                            <span class="text-lg mb-1 block">🔍</span>
                            <strong class="text-white block mb-1">Bounties i Reptes Secrets (+1 🪙)</strong>
                            <p class="text-slate-400 text-[11px] leading-snug">
                                Ser el 1r a explorar la vitrina, estar entre els 5 primers de la classe a avisar d'errades (Debugger) o trobar respostes secretes a la xarxa atorga 1 CiberCoin extra.
                            </p>
                        </div>
                    </div>
                    <div class="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800/80 flex flex-col justify-between">
                        <div>
                            <span class="text-lg mb-1 block">💎</span>
                            <strong class="text-white block mb-1">Trofeu Platí 100% (+3 🪙)</strong>
                            <p class="text-slate-400 text-[11px] leading-snug">
                                L'alumnat d'excel·lència que desbloquege tots els mèrits del curs rebrà el Trofeu Platí i 3 valuoses monedes.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Connectar esdeveniments
    document.getElementById('btn-tenda-top-back')?.addEventListener('click', () => {
        sound.playClick();
        state.goBack();
    });
    document.getElementById('btn-tenda-tornar')?.addEventListener('click', () => {
        sound.playClick();
        state.setView('dashboard');
    });
    document.getElementById('btn-tenda-go-admin-compres')?.addEventListener('click', () => {
        sound.playClick();
        window.dispatchEvent(new CustomEvent('open-admin-tab', { detail: { tab: 'compres' } }));
    });
    document.getElementById('btn-tenda-go-vitrina-conv')?.addEventListener('click', () => {
        sound.playClick();
        state.setView('vitrina');
        setTimeout(() => {
            document.getElementById('seccio-convivencia')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
    });

    // Obrir selector d'avatars si ja té el pack comprat
    document.querySelectorAll('.btn-open-avatars-from-tenda').forEach(btn => {
        btn.addEventListener('click', () => {
            sound.playClick();
            window.dispatchEvent(new CustomEvent('open-avatar-modal'));
        });
    });

    // Botons de compra de recompenses
    document.querySelectorAll('.btn-buy-reward').forEach(btn => {
        btn.addEventListener('click', () => {
            if (!student) return;
            const recId = btn.getAttribute('data-buy-id');
            const rec = RECOMPENSES.find(r => r.id === recId);
            if (!rec) return;
            sound.playClick();
            openConfirmPurchaseModal(student, rec);
        });
    });
}

function openConfirmPurchaseModal(student, rec) {
    const container = document.getElementById('modal-container');
    if (!container) return;

    const currentCoins = student.monedes || 0;
    const afterCoins = Math.max(0, currentCoins - rec.cost);

    container.innerHTML = `
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fade-in">
            <div class="bg-slate-900 border-2 border-amber-500/60 rounded-3xl max-w-md w-full p-6 shadow-2xl text-slate-100">
                <div class="flex items-center gap-3.5 mb-4">
                    <div class="w-14 h-14 rounded-2xl bg-amber-950/80 border border-amber-500/50 flex items-center justify-center text-3xl flex-shrink-0">
                        ${rec.icona}
                    </div>
                    <div>
                        <span class="text-[10px] font-black uppercase tracking-wider text-amber-400">Confirmar bescanvi</span>
                        <h3 class="text-lg font-black text-white leading-tight">${rec.nom}</h3>
                    </div>
                </div>

                <p class="text-xs text-slate-300 leading-relaxed mb-4">${rec.descripcio}</p>

                <div class="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 mb-4 flex items-center justify-between text-xs">
                    <span class="text-slate-400 font-bold">Saldo de CiberCoins:</span>
                    <span class="font-black text-amber-300">
                        🪙 ${currentCoins} <span class="text-slate-500 mx-1">➔</span> <span class="text-emerald-400">🪙 ${afterCoins}</span>
                    </span>
                </div>

                <div class="mb-4">
                    <label class="block text-[11px] font-bold text-slate-300 mb-1.5">
                        Detall o comentari per al professor (opcional):
                    </label>
                    <input id="input-purchase-notes" type="text" maxlength="120" placeholder="Ex: Per a la pràctica 4 / Tema: videojocs / Parella amb..." class="w-full bg-slate-950 border border-slate-700 focus:border-amber-400 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none" />
                </div>

                <div id="purchase-error-msg" class="hidden mb-3 p-2.5 rounded-xl bg-rose-950/70 border border-rose-600/60 text-rose-200 text-xs font-bold"></div>

                <p class="text-[11px] text-emerald-300/90 mb-4 flex items-center gap-1.5">
                    <span>🛡️</span> Recorda: mai es resten punts XP ni baixes de nivell.
                </p>

                ${state.isPreviewSimulation() ? `
                    <div class="mb-4 p-2.5 rounded-xl bg-indigo-950/70 border border-indigo-500/50 text-indigo-200 text-[11px] font-bold">
                        🧪 Mode Previsualització: esta compra és només una simulació i NO es guardarà ni gastarà monedes reals.
                    </div>
                ` : ''}

                <div class="flex items-center gap-2.5">
                    <button type="button" id="btn-cancel-purchase" class="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition cursor-pointer">
                        Cancel·lar
                    </button>
                    <button type="button" id="btn-confirm-purchase" class="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 font-black text-xs shadow-lg transition cursor-pointer">
                        ✅ Confirmar (-${rec.cost} 🪙)
                    </button>
                </div>
            </div>
        </div>
    `;

    document.getElementById('btn-cancel-purchase')?.addEventListener('click', () => {
        sound.playClick();
        container.innerHTML = '';
    });

    document.getElementById('btn-confirm-purchase')?.addEventListener('click', async () => {
        const confirmBtn = document.getElementById('btn-confirm-purchase');
        const notes = (document.getElementById('input-purchase-notes')?.value || '').trim();
        const errEl = document.getElementById('purchase-error-msg');
        if (confirmBtn) {
            confirmBtn.disabled = true;
            confirmBtn.textContent = '⏳ Registrant compra...';
        }
        const res = await state.adquirirBenefici(student.id, rec.id, notes);
        if (!res || !res.ok) {
            sound.playError();
            if (errEl) {
                errEl.textContent = '⚠️ ' + (res?.error || 'No s\'ha pogut completar la compra.');
                errEl.classList.remove('hidden');
            }
            if (confirmBtn) {
                confirmBtn.disabled = false;
                confirmBtn.textContent = `✅ Confirmar (-${rec.cost} 🪙)`;
            }
            return;
        }

        // Mostrar confirmació festiva
        container.innerHTML = `
            <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fade-in">
                <div class="bg-slate-900 border-2 border-emerald-500/70 rounded-3xl max-w-sm w-full p-6 text-center shadow-2xl text-slate-100">
                    <div class="w-16 h-16 mx-auto mb-3 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-3xl shadow-lg shadow-emerald-500/30">
                        ${rec.icona}
                    </div>
                    <h3 class="text-xl font-black text-white mb-1">${res.isPreview ? 'Compra simulada!' : 'Compra realitzada!'}</h3>
                    <p class="text-xs font-bold text-amber-300 mb-3">${rec.nom} (-${rec.cost} 🪙)</p>
                    <p class="text-xs text-slate-300 leading-relaxed mb-5">
                        ${res.isPreview
                            ? (rec.id === 'BEN_AVATAR_VIP'
                                ? '🧪 Mode Previsualització: el Títol VIP s\'ha desbloquejat en memòria! Pots provar a configurar-lo ara mateix sense gastar monedes reals ni tocar Supabase.'
                                : (res.grantedBadge
                                    ? `🧪 Mode Previsualització: compra simulada i insígnia «${res.grantedBadge.nom}» (+${res.grantedBadge.punts} XP) afegida només en memòria!`
                                    : '🧪 Estàs en mode Previsualització: s\'ha simulat el flux de compra, però NO s\'ha guardat a Supabase ni s\'han gastat monedes reals.'))
                            : (rec.id === 'BEN_PACK_AVATARS_1'
                                ? 'Els 6 nous avatars exclusius ja estan desbloquejats al teu perfil! Polsa el botó d\'ací baix per estrenar-ne un ara mateix.'
                                : (rec.id === 'BEN_AVATAR_VIP'
                                    ? 'El teu Títol Personalitzat VIP ja està desbloquejat! Polsa el botó d\'ací baix per escriure la teua etiqueta i triar color i icona.'
                                    : (res.grantedBadge
                                        ? `🏅 Enhorabona! S'ha atorgat automàticament la insígnia «${res.grantedBadge.nom}» (+${res.grantedBadge.punts} XP) a la teua Vitrina i la sol·licitud ja apareix al panell del professor!`
                                        : 'La teua sol·licitud ja apareix al panell del professor. Pots consultar l\'estat en qualsevol moment a «Les meues compres» ací mateix!')))}
                    </p>
                    <div class="flex flex-col gap-2">
                        ${rec.id === 'BEN_PACK_AVATARS_1' ? `
                            <button type="button" id="btn-purchase-open-avatars" class="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 font-black text-xs shadow-lg transition cursor-pointer">
                                🎭 Estrenar el meu nou Avatar ara!
                            </button>
                        ` : (rec.id === 'BEN_AVATAR_VIP' ? `
                            <button type="button" id="btn-purchase-open-avatars" class="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 font-black text-xs shadow-lg transition cursor-pointer">
                                👑 Configurar el meu Títol VIP ara!
                            </button>
                        ` : '')}
                        <button type="button" id="btn-close-purchase-ok" class="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs shadow-lg transition cursor-pointer">
                            Genial! Tornar a la Tenda
                        </button>
                    </div>
                </div>
            </div>
        `;
        document.getElementById('btn-purchase-open-avatars')?.addEventListener('click', () => {
            sound.playClick();
            container.innerHTML = '';
            renderTenda();
            window.dispatchEvent(new CustomEvent('open-avatar-modal'));
        });
        document.getElementById('btn-close-purchase-ok')?.addEventListener('click', () => {
            sound.playClick();
            container.innerHTML = '';
            renderTenda();
        });
    });
}
