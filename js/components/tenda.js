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

    // Catàleg de beneficis previstos d'aula
    const RECOMPENSES = [
        {
            id: 'BEN_LLOC',
            nom: 'Triar lloc a l\'aula',
            descripcio: 'Tria el teu ordinador o company/a de treball durant una sessió acordada amb el professor.',
            icona: '🪑',
            cost: 1,
            tipus: 'Individual'
        },
        {
            id: 'BEN_MUSICA',
            nom: 'Música ambiental de treball',
            descripcio: 'Proposa una llista de música instrumental o relaxant per a la classe durant el treball autònom.',
            icona: '🎧',
            cost: 1,
            tipus: 'Col·lectiu'
        },
        {
            id: 'BEN_KAHOOT',
            nom: 'Proposar una partida de Kahoot',
            descripcio: 'Sol·licita una partida especial de Kahoot amb tota la classe.',
            icona: '🏆',
            cost: 2,
            tipus: 'Col·lectiu'
        },
        {
            id: 'BEN_JOCS',
            nom: 'Temps extra de jocs educatius',
            descripcio: 'Gaudeix de 10 minuts de jocs digitals educatius al final de la sessió en acabar la faena.',
            icona: '🎮',
            cost: 2,
            tipus: 'Individual'
        },
        {
            id: 'BEN_COMODI',
            nom: 'Comodí de revisió prèvia',
            descripcio: 'Revisió prèvia ràpida del professor abans d\'entregar una tasca d\'Aules per a polir detalls i pujar nota.',
            icona: '✨',
            cost: 2,
            tipus: 'Individual'
        }
    ];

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

            <!-- Gran Cartell: TENDA EN CONSTRUCCIÓ 🚧 -->
            <div class="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-amber-950/40 via-slate-900/90 to-amber-950/40 border-2 border-amber-500/60 shadow-xl mb-8 relative overflow-hidden">
                <div class="flex flex-col sm:flex-row items-center gap-5">
                    <div class="w-20 h-20 rounded-3xl bg-amber-500/20 border-2 border-amber-400/80 flex items-center justify-center text-4xl flex-shrink-0 shadow-lg shadow-amber-500/20">
                        🚧
                    </div>
                    <div class="text-center sm:text-left flex-1">
                        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-black uppercase tracking-wider mb-2 border border-amber-500/40">
                            ⚠️ En Construcció i Preparació del Catàleg
                        </div>
                        <h2 class="text-xl sm:text-2xl font-black text-white mb-1.5">
                            La Tenda de Recompenses estarà disponible molt prompte!
                        </h2>
                        <p class="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
                            El professorat de l'IES Benigasló està dissenyant i acordant el reglament oficial de canvis d'aula. Molt prompte podràs sol·licitar ací mateix els teus privilegis en 1 sol clic gastant les teues CiberCoins. 
                            Mentre obrim la tenda, <strong>ves estalviant i aconseguint monedes</strong> superant Blocs amb excel·lència (PRO) i destacant en Kahoot!
                        </p>
                    </div>
                </div>
            </div>

            <!-- Previsualització dels Privilegis que estaran disponibles -->
            <div class="mb-10">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                    <div>
                        <h3 class="text-lg font-black text-white flex items-center gap-2">
                            <span>🛍️</span> Catàleg en Preparació (Previsió de Premis)
                        </h3>
                        <p class="text-xs text-slate-400">
                            Estes són les recompenses que podràs canviar quan la tenda òbriga les seues portes:
                        </p>
                    </div>
                    <span class="text-xs font-bold px-3 py-1 rounded-xl bg-slate-900 border border-slate-800 text-slate-400">
                        Preus ajustats: 1 o 2 monedes
                    </span>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    ${RECOMPENSES.map(rec => `
                        <div class="p-5 rounded-2xl bg-slate-900/90 border border-slate-800/90 hover:border-amber-500/40 transition-all flex flex-col justify-between shadow-lg relative overflow-hidden group">
                            <!-- Banda decorativa -->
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

                            <div class="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                                <span class="text-[10px] font-black text-amber-400/90 flex items-center gap-1">
                                    🔒 Pròximament
                                </span>
                                <button disabled class="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-800 text-slate-500 cursor-not-allowed">
                                    Canviar ➔
                                </button>
                            </div>
                        </div>
                    `).join('')}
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
                                Ser el 1r a explorar la vitrina, avisar d'errades als materials (Debugger) o trobar respostes secretes a la xarxa atorga 1 CiberCoin extra.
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
}
