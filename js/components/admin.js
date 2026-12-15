// Panell de Control del Professorat (Avaluació, Obertura de Reptes i Exportació)
import { state } from '../state.js';
import { BLOCS } from '../data/continguts.js';
import { supabaseManager } from '../supabaseClient.js';
import { sound } from '../audio.js';
import { getLevelForXP, INSIGNIES, CATEGORIES_INSIGNIA, CURRICULAR_TASKS, OPTIONAL_TASKS, getSortableSurname } from '../data/gamificacio.js';
import { AVATARS } from '../data/defaultStudents.js';

let activeAdminTab = 'control'; // 'control', 'matriu', 'notes', 'alumnes', 'compres', 'supabase', 'usuaris', 'insignies'
let adminOwnerKey = null;
let lastSyncedAdminClasse = null;
let selectedClasseForControl = null;
let selectedClasseForNotes = null;
let selectedGrupForNotes = 'TOTS';
let notesViewMode = 'blocs'; // 'blocs' (per defecte) | 'origen'
let selectedClasseForAlumnes = null;
let selectedGrupForAlumnes = 'TOTS';
let searchQueryAlumnes = '';
let selectedClasseForMatriu = null;
let selectedGrupForMatriu = 'TOTS';
let selectedClasseForCompres = 'TOTES_MEUES';
let selectedEstatForCompres = 'TOTS';
let showCatalegBeneficisPanel = false;
let beneficisFilterState = 'ALL'; // 'ALL' | 'ACTIUS' | 'AMAGATS'
let selectedClasseForInsignies = null;
let selectedGrupForInsignies = 'TOTS';
let matriuSearchQuery = '';
let matriuSortOrder = 'cognom_asc'; // Per defecte ordenat per cognom (A-Z)
let showConfigPassadesModal = false;
let searchQueryNotes = '';
let insigniaSearchQuery = '';
let insigniaFilterCat = 'ALL';

if (typeof window !== 'undefined' && !window._adminTabListenerAttached) {
    window._adminTabListenerAttached = true;
    window.addEventListener('open-admin-tab', (e) => {
        if (e.detail && e.detail.tab) {
            activeAdminTab = e.detail.tab;
        }
        if (state.isTeacherMode && !state.previewStudent) {
            if (state.currentView === 'admin') {
                renderAdmin();
            } else {
                state.setView('admin');
            }
        }
    });
}

function syncAdminTabsToClasse(classeId) {
    if (!classeId || classeId === 'TOTES_MEUES') return;
    lastSyncedAdminClasse = classeId;
    if (selectedClasseForControl !== classeId) selectedClasseForControl = classeId;
    if (selectedClasseForNotes !== classeId) {
        selectedClasseForNotes = classeId;
        selectedGrupForNotes = 'TOTS';
    }
    if (selectedClasseForAlumnes !== classeId) {
        selectedClasseForAlumnes = classeId;
        selectedGrupForAlumnes = 'TOTS';
    }
    if (selectedClasseForMatriu !== classeId) {
        selectedClasseForMatriu = classeId;
        selectedGrupForMatriu = 'TOTS';
    }
    if (selectedClasseForInsignies !== classeId) {
        selectedClasseForInsignies = classeId;
        selectedGrupForInsignies = 'TOTS';
    }
}

export function renderAdmin() {
    const main = document.getElementById('main-content');
    if (!main) return;

    if (!state.isTeacherMode) {
        state.setView('dashboard');
        return;
    }

    const teacher = state.currentTeacher || state.teachers[0];
    const teacherClasses = state.getTeacherClasses();
    const teacherClassIds = state.getTeacherClassIds();
    const activeGlobalClasse = state.getActiveTeacherClasseId();
    const isAdmin = teacher.id === 'admin';

    // En iniciar o canviar de sessió docent, inicialitzar seleccions segons la classe activa (Compres manté TOTES_MEUES)
    const ownerKey = `${teacher.id}_${state.teacherSessionNonce || 1}`;
    if (adminOwnerKey !== ownerKey) {
        adminOwnerKey = ownerKey;
        selectedClasseForCompres = 'TOTES_MEUES';
        syncAdminTabsToClasse(activeGlobalClasse);
    } else if (lastSyncedAdminClasse !== activeGlobalClasse) {
        // Si el docent ha canviat de classe des d'una altra pantalla (Vitrina, Rànquing, Mecanografia), sincronitzar el panell
        syncAdminTabsToClasse(activeGlobalClasse);
    }

    // Si no és l'administrador i s'intentava entrar a supabase, o si era la pestanya retirada de respostes, redirigir a control
    if ((activeAdminTab === 'supabase' && !isAdmin) || activeAdminTab === 'respostes') {
        activeAdminTab = 'control';
    }

    // Validar seleccions (per defecte sempre filtrat per la classe activa del professor)
    if (!selectedClasseForControl || (!teacherClassIds.includes(selectedClasseForControl) && selectedClasseForControl !== 'TOTES_MEUES')) {
        selectedClasseForControl = activeGlobalClasse;
    }
    if (!selectedClasseForNotes || (!teacherClassIds.includes(selectedClasseForNotes) && selectedClasseForNotes !== 'TOTES_MEUES')) {
        selectedClasseForNotes = activeGlobalClasse;
    }
    if (!selectedClasseForAlumnes || (!teacherClassIds.includes(selectedClasseForAlumnes) && selectedClasseForAlumnes !== 'TOTES_MEUES')) {
        selectedClasseForAlumnes = activeGlobalClasse;
    }
    if (!selectedClasseForMatriu || (!teacherClassIds.includes(selectedClasseForMatriu) && selectedClasseForMatriu !== 'TOTES_MEUES')) {
        selectedClasseForMatriu = activeGlobalClasse;
    }
    if (!selectedClasseForInsignies || (!teacherClassIds.includes(selectedClasseForInsignies) && selectedClasseForInsignies !== 'TOTES_MEUES')) {
        selectedClasseForInsignies = activeGlobalClasse;
    }

    // Classe activa actual al panell (si la pestanya té una classe concreta seleccionada, la respecta; si no, la global activa)
    const activeTabClasseCandidate =
        activeAdminTab === 'control' ? selectedClasseForControl :
        activeAdminTab === 'matriu' ? selectedClasseForMatriu :
        activeAdminTab === 'notes' ? selectedClasseForNotes :
        activeAdminTab === 'alumnes' ? selectedClasseForAlumnes :
        activeAdminTab === 'insignies' ? selectedClasseForInsignies :
        activeAdminTab === 'compres' ? selectedClasseForCompres :
        null;
    const activePreviewClasseId = (activeTabClasseCandidate && teacherClassIds.includes(activeTabClasseCandidate))
        ? activeTabClasseCandidate
        : activeGlobalClasse;

    // Comptador de compres pendents a la Tenda per a les classes del docent
    const teacherStudentIds = new Set(state.students.filter(s => teacherClassIds.includes(s.classeId)).map(s => s.id));
    const pendingPurchasesCount = (state.beneficisAdquirits || []).filter(p =>
        p.estat === 'sol_licitat' && teacherStudentIds.has(p.alumne_id)
    ).length;

    const navTabsHtml = `
        <div class="flex flex-wrap items-center gap-1.5 mb-6 border-b border-slate-800 pb-3">
            <button data-tab="control" title="Control d'Aula: obrir o tancar blocs, reptes, mecanografia i tenda" class="btn-admin-tab px-3 py-2 rounded-xl text-xs font-extrabold transition-all whitespace-nowrap ${activeAdminTab === 'control' ? 'bg-purple-600 text-white shadow-lg' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                🎛️ Blocs
            </button>
            <button data-tab="matriu" title="Seguiment i matriu de les 28 tasques curriculars" class="btn-admin-tab px-3 py-2 rounded-xl text-xs font-extrabold transition-all whitespace-nowrap ${activeAdminTab === 'matriu' ? 'bg-purple-600 text-white shadow-lg' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                📋 Tasques
            </button>
            <button data-tab="notes" title="Auditoria i desglossament de punts XP per origen i per blocs + CSV" class="btn-admin-tab px-3 py-2 rounded-xl text-xs font-extrabold transition-all whitespace-nowrap ${activeAdminTab === 'notes' ? 'bg-purple-600 text-white shadow-lg' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                📊 Punts
            </button>
            <button data-tab="alumnes" title="Gestió d'alumnat: insígnies, convivència, monedes, edició i simulació" class="btn-admin-tab px-3 py-2 rounded-xl text-xs font-extrabold transition-all whitespace-nowrap ${activeAdminTab === 'alumnes' ? 'bg-purple-600 text-white shadow-lg' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                👥 Alumnes
            </button>
            <button data-tab="compres" title="Compres de la Tenda de CiberCoins" class="btn-admin-tab px-3 py-2 rounded-xl text-xs font-extrabold transition-all whitespace-nowrap flex items-center gap-1.5 ${activeAdminTab === 'compres' ? 'bg-amber-500 text-slate-950 shadow-lg' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                <span>🛍️ Compres</span>
                ${pendingPurchasesCount > 0 ? `<span class="px-1.5 py-0.5 rounded-full text-[10px] font-black ${activeAdminTab === 'compres' ? 'bg-slate-950 text-amber-300' : 'bg-amber-400 text-slate-950 animate-pulse'}">${pendingPurchasesCount}</span>` : ''}
            </button>
            <button data-tab="insignies" title="Catàleg d'Insígnies i estat per alumne" class="btn-admin-tab px-3 py-2 rounded-xl text-xs font-extrabold transition-all whitespace-nowrap ${activeAdminTab === 'insignies' ? 'bg-purple-600 text-white shadow-lg' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                🏅 Insígnies
            </button>
            <button data-tab="usuaris" title="Contrasenyes i comptes docents" class="btn-admin-tab px-3 py-2 rounded-xl text-xs font-extrabold transition-all whitespace-nowrap ${activeAdminTab === 'usuaris' ? 'bg-purple-600 text-white shadow-lg' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                🔐 Usuaris
            </button>
            ${isAdmin ? `
            <button data-tab="supabase" title="Configuració del Núvol (Supabase)" class="btn-admin-tab px-3 py-2 rounded-xl text-xs font-extrabold transition-all whitespace-nowrap ${activeAdminTab === 'supabase' ? 'bg-purple-600 text-white shadow-lg' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                ☁️ Núvol
            </button>
            ` : ''}
        </div>
    `;

    let contentHtml = '';
    if (activeAdminTab === 'control') {
        contentHtml = renderControlTab();
    } else if (activeAdminTab === 'matriu') {
        contentHtml = renderMatriuTab();
    } else if (activeAdminTab === 'notes') {
        contentHtml = renderNotesTab();
    } else if (activeAdminTab === 'alumnes') {
        contentHtml = renderAlumnesTab();
    } else if (activeAdminTab === 'compres') {
        contentHtml = renderCompresTab();
    } else if (activeAdminTab === 'usuaris') {
        contentHtml = renderUsuarisTab();
    } else if (activeAdminTab === 'insignies') {
        contentHtml = renderInsigniesTab();
    } else if (activeAdminTab === 'supabase') {
        contentHtml = renderSupabaseTab();
    }

    // Llista d'alumnes per a la previsualització ràpida (filtrada per la classe activa actual i ordenada per cognoms)
    const previewStudents = state.students.filter(s => s.classeId === activePreviewClasseId);
    previewStudents.sort((a, b) => getSortableSurname(a).localeCompare(getSortableSurname(b), 'ca', { sensitivity: 'base' }));
    const previewOptionsHtml = previewStudents.map(s => `
        <option value="${s.id}">${getSortableSurname(s)} (${s.grupId})</option>
    `).join('');

    main.innerHTML = `
        <div class="max-w-6xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
            <!-- Barra superior -->
            <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
                <div class="flex flex-wrap items-center gap-2.5">
                    <button id="btn-exit-admin" class="flex items-center gap-2 text-xs sm:text-sm font-bold text-purple-300 bg-purple-950/60 hover:bg-purple-900/60 px-3.5 py-2 rounded-xl border border-purple-700/50 transition w-fit" title="Explorar els continguts mantenint la teua sessió docent oberta">
                        🗺️ Veure Reptes d'Alumne
                    </button>
                    <!-- Selector ràpid de Previsualització com a alumne (Real o Demo Virtual) -->
                    <div class="flex flex-wrap items-center gap-2 bg-amber-950/40 border border-amber-600/50 px-3 py-1.5 rounded-xl">
                        <span class="text-xs font-black text-amber-300 flex items-center gap-1">
                            <span>👁️</span> Simular (${activePreviewClasseId}):
                        </span>
                        <select id="sel-preview-student" class="bg-slate-900 border border-amber-700/60 text-xs font-bold text-amber-200 rounded-lg px-2.5 py-1 focus:outline-none focus:border-amber-400 max-w-[190px] truncate">
                            <option value="">Tria un alumne de ${activePreviewClasseId}...</option>
                            ${previewOptionsHtml}
                        </select>
                        <button id="btn-preview-virtual-demo" type="button" class="px-2.5 py-1 rounded-lg bg-indigo-600/90 hover:bg-indigo-500 text-white text-[11px] font-black border border-indigo-400/50 shadow transition flex items-center gap-1 whitespace-nowrap" title="Simula un alumne virtual avançat de la classe ${activePreviewClasseId} (Nivell 4, 825 XP, medalles) sense que aparega mai als rànquings">
                            <span>🧪</span> Demo Avançat (${activePreviewClasseId})
                        </button>
                    </div>
                </div>
                <div class="flex flex-wrap items-center gap-3">
                    <div class="flex items-center gap-2 bg-purple-900/40 border border-purple-600/50 px-3.5 py-1.5 rounded-2xl">
                        <span class="text-sm font-bold text-purple-200">
                            👨‍🏫 Sessió de: <strong class="text-white">${teacher.nom}</strong>
                        </span>
                        <button id="btn-switch-teacher" class="text-[11px] font-semibold bg-purple-800 hover:bg-purple-700 text-purple-100 px-2.5 py-0.5 rounded-lg ml-2 transition">
                            Canviar
                        </button>
                    </div>
                    <div class="flex items-center gap-2">
                        <span class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-extrabold ${supabaseManager.isCloudActive ? 'bg-emerald-950 text-emerald-300 border border-emerald-600' : 'bg-amber-950 text-amber-300 border border-amber-600'}">
                            ${supabaseManager.isCloudActive ? '🟢 Supabase Connectat' : '🟡 Mode Local'}
                        </span>
                    </div>
                </div>
            </div>

            <!-- Títol -->
            <div class="bg-gradient-to-r from-purple-950/60 via-slate-900 to-slate-900 border border-purple-900/60 rounded-3xl p-6 sm:p-8 mb-6 shadow-xl">
                <div class="flex items-center gap-2 text-xs font-black text-purple-400 uppercase tracking-widest mb-1.5">
                    👨‍🏫 Gestió Docent • Taller de Relacions Digitals Responsables
                </div>
                <h1 class="text-2xl sm:text-3xl font-black text-white tracking-tight">
                    Panell de Control: ${teacher.nom}
                </h1>
                <p class="text-xs sm:text-sm text-slate-300 mt-1">
                    Gestió exclusiva per a les teues classes assignades: <strong>${teacherClasses.map(c => c.nom).join(', ')}</strong>.
                </p>
            </div>

            ${navTabsHtml}
            ${contentHtml}
        </div>
    `;

    document.getElementById('btn-exit-admin')?.addEventListener('click', () => {
        state.setView('dashboard');
    });

    document.getElementById('btn-switch-teacher')?.addEventListener('click', () => {
        window.dispatchEvent(new CustomEvent('open-teacher-modal'));
    });

    document.querySelectorAll('.btn-admin-tab').forEach(btn => {
        btn.addEventListener('click', () => {
            activeAdminTab = btn.getAttribute('data-tab');
            sound.playClick();
            renderAdmin();
        });
    });

    // Connectar esdeveniments específics de cada pestanya
    setupTabEvents();
}

function renderControlTab() {
    const teacherClasses = state.getTeacherClasses();
    const isAllClasses = selectedClasseForControl === 'TOTES_MEUES';
    const config = !isAllClasses
        ? (state.classConfig[selectedClasseForControl] || { reptesOberts: [] })
        : { reptesOberts: [] };

    // Selector de classe (només les classes del professor actual + Totes les meues classes)
    const classButtons = [
        ...teacherClasses.map(c => `
            <button data-sel-classe="${c.id}" class="btn-sel-control-classe px-4 py-2 rounded-xl text-xs font-extrabold transition-all ${c.id === selectedClasseForControl ? 'bg-purple-600 text-white shadow-md' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                ${c.nom} (${c.id})
            </button>
        `),
        ...(teacherClasses.length > 1 ? [`
            <button data-sel-classe="TOTES_MEUES" class="btn-sel-control-classe px-4 py-2 rounded-xl text-xs font-extrabold transition-all ${isAllClasses ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                👥 Totes les meues classes (${teacherClasses.map(c => c.id).join(' + ')})
            </button>
        `] : [])
    ].join('');

    // Llistat de tots els reptes amb interruptor
    let reptesTogglesHtml = '';
    BLOCS.forEach(bloc => {
        const toggles = bloc.reptes.map(r => {
            const isOpen = isAllClasses
                ? teacherClasses.every(c => (state.classConfig[c.id]?.reptesOberts || []).includes(r.id))
                : config.reptesOberts.includes(r.id);
            return `
                <div class="flex items-center justify-between p-3.5 rounded-xl bg-slate-800/80 border border-slate-700/80">
                    <div>
                        <span class="text-xs font-black text-white block">
                            ${r.titol}
                        </span>
                        <span class="text-[11px] text-slate-400">
                            ${r.id} • ${r.punts} XP
                        </span>
                    </div>
                    <button data-repte-id="${r.id}" class="btn-toggle-repte-status px-3 py-1.5 rounded-xl text-xs font-black transition-all ${isOpen ? 'bg-emerald-600 text-white shadow-md shadow-emerald-950/30' : 'bg-rose-950/80 border border-rose-800 text-rose-300'}">
                        ${isOpen ? 'Obert (Accessible)' : 'Tancat (Bloquejat)'}
                    </button>
                </div>
            `;
        }).join('');

        reptesTogglesHtml += `
            <div class="mb-5">
                <h4 class="text-xs font-black uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1.5">
                    ${bloc.icon} Bloc ${bloc.numero}: ${bloc.titol}
                </h4>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">${toggles}</div>
            </div>
        `;
    });

    const currentMecaLevel = state.getClassMecaMaxLevel(selectedClasseForControl);
    const isMecaMixed = isAllClasses && state.isMecaLevelMixedForTeacher();
    const mecaTargetLabel = isAllClasses
        ? `Totes les meues classes (${teacherClasses.map(c => c.id).join(' + ')})`
        : `Classe ${selectedClasseForControl}`;

    return `
        <div class="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 mb-6 border-b border-slate-800">
                <div>
                    <h3 class="text-lg font-black text-white">Obertura de Continguts per Classe</h3>
                    <p class="text-xs text-slate-400">Tria la classe que vols configurar i activa o desactiva els reptes que poden fer hui.</p>
                </div>
                <div class="flex flex-wrap gap-2">
                    ${classButtons}
                </div>
            </div>

            ${reptesTogglesHtml}

            <!-- Control de Nivells del Gimnàs de Mecanografia -->
            <div class="mt-8 pt-6 border-t border-slate-800">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                    <div>
                        <h4 class="text-base font-black text-white flex items-center gap-2">
                            <span>⌨️</span> Gimnàs de Mecanografia: Desbloqueig de Lliçons (5 Blocs)
                        </h4>
                        <p class="text-xs text-slate-400 mt-0.5">Aplicant a: <strong class="text-purple-300">${mecaTargetLabel}</strong>. Controla quantes lliçons estan obertes (de 0 = Tancat fins a 25).</p>
                    </div>
                    <div class="flex items-center gap-2 bg-slate-950 px-3.5 py-1.5 rounded-xl border border-slate-800 shadow-inner">
                        <span class="text-xs text-slate-400 font-semibold">Obertes actualment:</span>
                        <span class="text-sm font-black ${isMecaMixed ? 'text-cyan-300' : (currentMecaLevel === 0 ? 'text-rose-400' : 'text-amber-400')}">
                            ${isMecaMixed
                                ? `⚙️ Mixt (${teacherClasses.map(c => `${c.id}:${state.getClassMecaMaxLevel(c.id)}`).join(' · ')})`
                                : (currentMecaLevel === 0 ? '🔒 Totes Tancades (0 de 25)' : `Lliçons 1 a ${currentMecaLevel} (de 25)`)}
                        </span>
                    </div>
                </div>

                <!-- Botons ràpids en 5 blocs de 5 (estil AgileFingers) -->
                <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-3">
                    <button type="button" data-meca-set="0" class="btn-set-meca-level p-3 rounded-2xl border text-left transition flex flex-col justify-between cursor-pointer ${currentMecaLevel === 0 ? 'bg-rose-950/70 border-rose-400 text-rose-200 ring-2 ring-rose-400/50' : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700'}">
                        <div>
                            <span class="text-xs font-black block">🔒 Tancat (0)</span>
                            <span class="text-[10px] text-slate-400">Sense accés</span>
                        </div>
                        ${currentMecaLevel === 0 ? '<span class="text-rose-400 font-bold text-[10px] mt-1">✓ Actiu</span>' : ''}
                    </button>
                    <button type="button" data-meca-set="5" class="btn-set-meca-level p-3 rounded-2xl border text-left transition flex flex-col justify-between cursor-pointer ${currentMecaLevel === 5 ? 'bg-amber-950/70 border-amber-400 text-amber-200 ring-2 ring-amber-400/50' : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700'}">
                        <div>
                            <span class="text-xs font-black block">🖐️ Bloc 1 (1–5)</span>
                            <span class="text-[10px] text-slate-400">Fila Guia</span>
                        </div>
                        ${currentMecaLevel === 5 ? '<span class="text-amber-400 font-bold text-[10px] mt-1">✓ Actiu</span>' : ''}
                    </button>
                    <button type="button" data-meca-set="10" class="btn-set-meca-level p-3 rounded-2xl border text-left transition flex flex-col justify-between cursor-pointer ${currentMecaLevel === 10 ? 'bg-cyan-950/70 border-cyan-400 text-cyan-200 ring-2 ring-cyan-400/50' : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700'}">
                        <div>
                            <span class="text-xs font-black block">⬆️ Bloc 2 (1–10)</span>
                            <span class="text-[10px] text-slate-400">Fila Superior</span>
                        </div>
                        ${currentMecaLevel === 10 ? '<span class="text-cyan-400 font-bold text-[10px] mt-1">✓ Actiu</span>' : ''}
                    </button>
                    <button type="button" data-meca-set="15" class="btn-set-meca-level p-3 rounded-2xl border text-left transition flex flex-col justify-between cursor-pointer ${currentMecaLevel === 15 ? 'bg-emerald-950/70 border-emerald-400 text-emerald-200 ring-2 ring-emerald-400/50' : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700'}">
                        <div>
                            <span class="text-xs font-black block">⬇️ Bloc 3 (1–15)</span>
                            <span class="text-[10px] text-slate-400">Fila Inf. (Bronze)</span>
                        </div>
                        ${currentMecaLevel === 15 ? '<span class="text-emerald-400 font-bold text-[10px] mt-1">✓ Actiu</span>' : ''}
                    </button>
                    <button type="button" data-meca-set="20" class="btn-set-meca-level p-3 rounded-2xl border text-left transition flex flex-col justify-between cursor-pointer ${currentMecaLevel === 20 ? 'bg-purple-950/70 border-purple-400 text-purple-200 ring-2 ring-purple-400/50' : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700'}">
                        <div>
                            <span class="text-xs font-black block">⚡ Bloc 4 (1–20)</span>
                            <span class="text-[10px] text-slate-400">Tècnic (Plata)</span>
                        </div>
                        ${currentMecaLevel === 20 ? '<span class="text-purple-400 font-bold text-[10px] mt-1">✓ Actiu</span>' : ''}
                    </button>
                    <button type="button" data-meca-set="25" class="btn-set-meca-level p-3 rounded-2xl border text-left transition flex flex-col justify-between cursor-pointer ${currentMecaLevel === 25 ? 'bg-yellow-950/70 border-yellow-400 text-yellow-200 ring-2 ring-yellow-400/50' : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700'}">
                        <div>
                            <span class="text-xs font-black block">🏆 Tots (1–25)</span>
                            <span class="text-[10px] text-slate-400">Or (+1 🪙)</span>
                        </div>
                        ${currentMecaLevel === 25 ? '<span class="text-yellow-400 font-bold text-[10px] mt-1">✓ Actiu</span>' : ''}
                    </button>
                </div>

                <!-- Ajust fi individual -->
                <div class="flex items-center gap-3 p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
                    <span class="text-xs text-slate-400">Ajust manual pas a pas:</span>
                    <button type="button" id="btn-meca-dec" class="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-black text-xs transition cursor-pointer">
                        ➖ Reduir 1 nivell
                    </button>
                    <button type="button" id="btn-meca-inc" class="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-black text-xs transition cursor-pointer">
                        ➕ Desbloquejar 1 nivell més
                    </button>
                </div>
            </div>

            <!-- Control d'Obertura de la Tenda de CiberCoins -->
            <div class="mt-8 pt-6 border-t border-slate-800">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-slate-950/70 border border-amber-500/30">
                    <div>
                        <h4 class="text-base font-black text-white flex items-center gap-2">
                            <span>🛍️</span> Tenda de Recompenses (CiberCoins)
                        </h4>
                        <p class="text-xs text-slate-400 mt-0.5">
                            Aplicant a: <strong class="text-amber-300">${mecaTargetLabel}</strong>. Quan està oberta, l'alumnat pot bescanviar les seues monedes pels 16 privilegis.
                        </p>
                    </div>
                    <button type="button" id="btn-toggle-botiga-oberta" class="px-4 py-2 rounded-xl text-xs font-black transition cursor-pointer whitespace-nowrap ${state.isBotigaOberta(selectedClasseForControl) ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-950/40' : 'bg-rose-950/80 hover:bg-rose-900/80 border border-rose-700 text-rose-300'}">
                        ${state.isBotigaOberta(selectedClasseForControl) ? '🛍️ Tenda Oberta (Activa)' : '🔒 Tenda Tancada (Pausada)'}
                    </button>
                </div>
            </div>
        </div>
    `;
}

function renderMatriuTab() {
    const teacherClasses = state.getTeacherClasses();
    const teacherClassIds = state.getTeacherClassIds();

    // 1. Filtrar alumnes de les classes assignades al docent
    let list = state.students.filter(s => teacherClassIds.includes(s.classeId));

    // 2. Filtre per classe
    if (selectedClasseForMatriu !== 'TOTES_MEUES') {
        list = list.filter(s => s.classeId === selectedClasseForMatriu);
    }

    // 3. Obtenir grups disponibles per al filtre
    const availableGrups = [...new Set(list.map(s => s.grupId).filter(Boolean))].sort();
    if (selectedGrupForMatriu !== 'TOTS') {
        list = list.filter(s => s.grupId === selectedGrupForMatriu);
    }

    // 4. Cerca per text (Nom, NIA o Àlies)
    if (matriuSearchQuery.trim()) {
        const q = matriuSearchQuery.trim().toLowerCase();
        list = list.filter(s => 
            (s.nomReal || '').toLowerCase().includes(q) ||
            (s.alies || '').toLowerCase().includes(q) ||
            (s.nia || '').toLowerCase().includes(q)
        );
    }

    // 5. Càlcul de tasques per a cada alumne (Superada ✓, No superada / passada ✗, Pendent / futura)
    const activeClasseTarget = selectedClasseForMatriu !== 'TOTES_MEUES' ? selectedClasseForMatriu : null;
    const studentRows = list.map(student => {
        const badges = state.getStudentBadges(student.id);
        const tasks = CURRICULAR_TASKS.map(t => {
            const isDone = badges.includes(t.id);
            const isPast = state.isTascaPassada(t.id, student.classeId);
            let status = 'pending';
            if (isDone) status = 'done';
            else if (isPast) status = 'failed';
            return {
                ...t,
                isDone,
                isPast,
                status
            };
        });
        const doneCount = tasks.filter(t => t.status === 'done').length;
        const failedCount = tasks.filter(t => t.status === 'failed').length;
        const pendingCount = tasks.filter(t => t.status === 'pending').length;
        const totalCount = CURRICULAR_TASKS.length; // 28
        const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;
        const optProg = state.getStudentOptionalTasksProgress(student);
        return {
            student,
            tasks,
            optProg,
            doneCount,
            failedCount,
            pendingCount,
            totalCount,
            pct
        };
    });

    // 6. Ordenació (Per defecte: Per Cognom A-Z)
    if (matriuSortOrder === 'cognom_asc') {
        studentRows.sort((a, b) => {
            const surA = getSortableSurname(a.student);
            const surB = getSortableSurname(b.student);
            return surA.localeCompare(surB, 'ca', { sensitivity: 'base' }) || (a.student.nomReal || '').localeCompare(b.student.nomReal || '');
        });
    } else if (matriuSortOrder === 'nom_asc') {
        studentRows.sort((a, b) => (a.student.nomReal || a.student.alies || '').localeCompare(b.student.nomReal || b.student.alies || '', 'ca', { sensitivity: 'base' }));
    } else if (matriuSortOrder === 'pct_desc') {
        studentRows.sort((a, b) => b.pct - a.pct || getSortableSurname(a.student).localeCompare(getSortableSurname(b.student), 'ca', { sensitivity: 'base' }));
    } else if (matriuSortOrder === 'pct_asc') {
        studentRows.sort((a, b) => a.pct - b.pct || getSortableSurname(a.student).localeCompare(getSortableSurname(b.student), 'ca', { sensitivity: 'base' }));
    } else if (matriuSortOrder === 'grup_asc') {
        studentRows.sort((a, b) => (a.student.grupId || '').localeCompare(b.student.grupId || '') || getSortableSurname(a.student).localeCompare(getSortableSurname(b.student), 'ca', { sensitivity: 'base' }));
    }

    // Estadístiques resum
    const totalCount = studentRows.length;
    const avgPct = totalCount > 0 ? Math.round(studentRows.reduce((acc, r) => acc + r.pct, 0) / totalCount) : 0;
    const completedAllCount = studentRows.filter(r => r.doneCount === r.totalCount).length;

    // Nombre de tasques passades
    const passedTasksCount = CURRICULAR_TASKS.filter(t => state.isTascaPassada(t.id, activeClasseTarget)).length;

    // Selector de classes (classes individuals primer, Totes al final)
    const classButtons = [
        ...teacherClasses,
        ...(teacherClasses.length > 1 ? [{ id: 'TOTES_MEUES', nom: 'Totes les meues classes' }] : [])
    ].map(c => `
        <button data-matriu-classe="${c.id}" class="btn-sel-matriu-classe px-3.5 py-1.5 rounded-xl text-xs font-black transition ${c.id === selectedClasseForMatriu ? 'bg-purple-600 text-white shadow-md' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
            ${c.nom}
        </button>
    `).join('');

    // Selector de grups
    const grupButtons = [
        'TOTS',
        ...availableGrups
    ].map(g => `
        <button data-matriu-grup="${g}" class="btn-sel-matriu-grup px-2.5 py-1 rounded-lg text-xs font-bold transition ${g === selectedGrupForMatriu ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'}">
            ${g === 'TOTS' ? 'Tots els Grups' : `Grup ${g}`}
        </button>
    `).join('');

    // Panell de configuració de tasques passades
    const configPassadesHtml = showConfigPassadesModal ? `
        <div class="p-5 rounded-3xl bg-amber-950/40 border border-amber-600/50 shadow-2xl space-y-4 animate-fade-in">
            <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-amber-800/60">
                <div>
                    <div class="flex items-center gap-2">
                        <span class="text-xl">⚙️</span>
                        <h4 class="text-base font-black text-amber-200">
                            Configuració de Tasques Passades / Vençudes a Aules
                        </h4>
                        <span class="text-xs font-black px-2.5 py-0.5 rounded-full bg-amber-900/80 text-amber-300 border border-amber-500/50">
                            ${passedTasksCount} de 28 passades
                        </span>
                        <span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-purple-900/70 text-purple-200 border border-purple-500/50">
                            ${activeClasseTarget ? `Classe ${activeClasseTarget}` : 'Totes les meues classes'}
                        </span>
                    </div>
                    <p class="text-xs text-amber-300/80 mt-1">
                        Configuració independent per classe (sincronitzada al núvol). Les tasques passades que un alumne <strong>no haja aconseguit</strong> apareixeran en <strong>roig (✗)</strong> tant a la matriu, al panell de seguiment com a les targetes dels blocs. Clica qualsevol casella per alternar-la:
                    </p>
                </div>
                <button id="btn-close-config-passades" class="text-xs text-amber-300 hover:text-white bg-amber-900/60 hover:bg-amber-800 px-3 py-1.5 rounded-xl border border-amber-600/60 font-bold transition">
                    ✕ Tancar
                </button>
            </div>

            <!-- Botons ràpids per blocs -->
            <div class="flex flex-wrap items-center gap-2 text-xs">
                <span class="text-slate-400 font-bold mr-1">Accions ràpides:</span>
                <button data-quick-bloc="NONE" class="btn-quick-passada px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-rose-900/60 text-slate-200 border border-slate-700 font-bold transition" title="Desmarca totes les tasques passades d'aquesta classe (0 passades)">
                    🧹 Cap passada (0)
                </button>
                <button data-quick-bloc="B1_AULES" class="btn-quick-passada px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold transition">
                    ✓ Bloc 1 Aules (12 tasques)
                </button>
                <button data-quick-bloc="B1_TOT" class="btn-quick-passada px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold transition">
                    ✓ Tot Bloc 1 (+ Tour i Escape)
                </button>
                <button data-quick-bloc="B2" class="btn-quick-passada px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold transition">
                    ✓ Tot Bloc 2 (7)
                </button>
                <button data-quick-bloc="RESET_B1" class="btn-quick-passada px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 font-bold transition">
                    ↺ Només Aules B1
                </button>
            </div>

            <!-- Graella de les 28 tasques individuals -->
            <div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2 pt-2">
                ${CURRICULAR_TASKS.map(t => {
                    const isPast = state.isTascaPassada(t.id, activeClasseTarget);
                    return `
                        <button 
                            data-toggle-task-id="${t.id}"
                            class="btn-toggle-task-passada p-2 rounded-xl border text-left transition flex items-center justify-between text-xs cursor-pointer ${isPast ? 'bg-amber-950/80 border-amber-500/80 text-amber-200 shadow-sm' : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'}"
                            title="${t.nom} (${t.bloc} • ${t.xp} XP) - Clic per a alternar estat"
                        >
                            <span class="truncate font-bold">${t.nom.split(' - ')[0] || t.id}</span>
                            <span class="font-mono text-[9px] ml-1 px-1.5 py-0.2 rounded ${isPast ? 'bg-amber-900 text-amber-300 font-black' : 'bg-slate-800 text-slate-500'}">
                                ${isPast ? 'Passada' : 'Futura'}
                            </span>
                        </button>
                    `;
                }).join('')}
            </div>

            <!-- Activitats opcionals amb termini tancat (es marquen en gris neutre sense creu) -->
            <div class="pt-3 border-t border-amber-800/50">
                <div class="text-[11px] font-black text-slate-300 mb-2">
                    ⭐ Activitats Opcionals fora de termini (gris neutre sense creu per a qui no l'ha feta):
                </div>
                <div class="flex flex-wrap gap-2">
                    ${OPTIONAL_TASKS.filter(o => o.tipus === 'insignia').map(o => {
                        const isPast = state.isOptionalTaskPassada(o.id, activeClasseTarget);
                        return `
                            <button
                                type="button"
                                data-toggle-opt-id="${o.id}"
                                class="btn-toggle-opt-passada px-3 py-2 rounded-xl border text-left transition flex items-center gap-2 text-xs cursor-pointer ${isPast ? 'bg-slate-600 border-slate-400 text-white shadow-sm' : 'bg-violet-950/70 border-violet-500/70 text-violet-200'}"
                                title="${o.nom} (${o.descripcio}) — Clica per obrir o tancar termini"
                            >
                                <span class="font-bold">${o.nom}</span>
                                <span class="font-mono text-[9px] px-1.5 py-0.5 rounded ${isPast ? 'bg-black/25 text-slate-100 font-black' : 'bg-violet-800 text-violet-100 font-black'}">
                                    ${isPast ? 'Passada / Tancada' : '★ Oberta'}
                                </span>
                            </button>
                        `;
                    }).join('')}
                </div>
            </div>
        </div>
    ` : '';

    return `
        <div class="space-y-6 animate-fade-in">
            <!-- Capçalera i Estadístiques -->
            <div class="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                <div>
                    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-900/40 text-purple-300 text-xs font-black mb-2 border border-purple-500/40">
                        <span>📋</span> Matriu d'Aula Oficial • Seguiment Aules
                    </div>
                    <h3 class="text-xl sm:text-2xl font-black text-white">
                        Panell de Progrés de Tasques Curriculars (28 Tasques)
                    </h3>
                    <p class="text-xs sm:text-sm text-slate-400 mt-1 max-w-xl">
                        Vista global estil Moodle/Aules. Caselles verdes (<strong class="text-emerald-400">✓</strong>): tasques superades; caselles roges (<strong class="text-rose-400">✗</strong>): tasques passades no superades; caselles blaves: tasques pendents.
                    </p>
                </div>

                <!-- Mètriques ràpides -->
                <div class="grid grid-cols-3 gap-3 w-full lg:w-auto">
                    <div class="bg-slate-950 p-3 rounded-2xl border border-slate-800 text-center min-w-[90px]">
                        <span class="text-xs text-slate-400 font-bold block">Alumnat</span>
                        <span class="text-xl font-black text-white">${totalCount}</span>
                    </div>
                    <div class="bg-slate-950 p-3 rounded-2xl border border-slate-800 text-center min-w-[90px]">
                        <span class="text-xs text-slate-400 font-bold block">Mitjana</span>
                        <span class="text-xl font-black ${avgPct >= 70 ? 'text-emerald-400' : 'text-amber-400'}">${avgPct}%</span>
                    </div>
                    <div class="bg-slate-950 p-3 rounded-2xl border border-slate-800 text-center min-w-[90px]">
                        <span class="text-xs text-slate-400 font-bold block">100% Fet</span>
                        <span class="text-xl font-black text-cyan-300">${completedAllCount}</span>
                    </div>
                </div>
            </div>

            <!-- Filtres, Cerca i Configuració de Tasques Passades -->
            <div class="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
                <div class="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                    <div class="flex items-center gap-1.5 flex-wrap">
                        ${classButtons}
                    </div>
                    <div class="flex items-center gap-1 flex-wrap border-t sm:border-t-0 sm:border-l border-slate-800 pt-2 sm:pt-0 sm:pl-3">
                        ${grupButtons}
                    </div>
                </div>

                <div class="flex items-center gap-2.5 flex-wrap justify-end">
                    <!-- Botó d'actualització en directe des de Supabase -->
                    <button type="button" id="btn-refresh-admin-matriu" class="px-3 py-1.5 rounded-xl text-xs font-black transition flex items-center gap-1.5 whitespace-nowrap bg-cyan-950/70 hover:bg-cyan-900/70 text-cyan-300 border border-cyan-700/60 cursor-pointer" title="Refrescar dades d'alumnes, onboarding i tasques des del servidor">
                        <span>🔄</span> Actualitzar
                    </button>

                    <!-- Botó per a obrir configurador de tasques passades -->
                    <button id="btn-toggle-config-passades" class="px-3 py-1.5 rounded-xl text-xs font-black transition flex items-center gap-1.5 whitespace-nowrap ${showConfigPassadesModal ? 'bg-amber-600 text-white shadow-md' : 'bg-slate-800 text-amber-300 hover:bg-slate-700 border border-amber-500/40'}" title="Configura quines tasques s'han impartit ja a classe i han de mostrar roig (✗) si no s'han aconseguit">
                        <span>⚙️</span> Tasques Passades (${passedTasksCount}/28)
                    </button>

                    <!-- Cercador -->
                    <div class="relative flex-1 sm:w-52">
                        <input id="input-search-matriu" type="text" value="${matriuSearchQuery}" placeholder="Cerca alumne o NIA..." class="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 pl-8" />
                        <span class="absolute left-2.5 top-2 text-slate-500 text-xs">🔍</span>
                    </div>

                    <!-- Ordenació: Per defecte per cognom (A-Z) -->
                    <select id="select-matriu-sort" class="bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-1.5 text-xs font-bold text-slate-300 focus:outline-none focus:border-purple-500">
                        <option value="cognom_asc" ${matriuSortOrder === 'cognom_asc' ? 'selected' : ''}>Per Cognom (A-Z) [Per defecte]</option>
                        <option value="nom_asc" ${matriuSortOrder === 'nom_asc' ? 'selected' : ''}>Per Nom de pila (A-Z)</option>
                        <option value="pct_desc" ${matriuSortOrder === 'pct_desc' ? 'selected' : ''}>Més completats primer</option>
                        <option value="pct_asc" ${matriuSortOrder === 'pct_asc' ? 'selected' : ''}>Més pendents primer</option>
                        <option value="grup_asc" ${matriuSortOrder === 'grup_asc' ? 'selected' : ''}>Per Grup</option>
                    </select>
                </div>
            </div>

            ${configPassadesHtml}

            <!-- Capçalera Guia dels Blocs sobre la Matriu -->
            <div class="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 overflow-x-auto scrollbar-thin">
                <div class="min-w-[850px] flex items-center justify-between text-xs font-black text-slate-400 mb-2 pb-2 border-b border-slate-800">
                    <div class="w-64 shrink-0 flex items-center gap-1">
                        <span>Alumne / Cognoms (A-Z)</span>
                    </div>
                    <div class="flex-1 flex items-center gap-1 px-2">
                        <span class="text-center px-2 py-0.5 rounded bg-blue-950 text-blue-300 border border-blue-800" style="width: calc(14 * 100% / 28)">Bloc 1: Identitat (14 tasques)</span>
                        <span class="text-center px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800" style="width: calc(7 * 100% / 28)">Bloc 2: Dispositius (7)</span>
                        <span class="text-center px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800" style="width: calc(4 * 100% / 28)">B3: Cerca (4)</span>
                        <span class="text-center px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800" style="width: calc(2 * 100% / 28)">B4 (2)</span>
                        <span class="text-center px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800" style="width: calc(1 * 100% / 28)">B5 (1)</span>
                    </div>
                    <div class="w-24 text-right shrink-0">Progrés %</div>
                </div>

                <!-- Llegenda de colors de casella -->
                <div class="min-w-[850px] flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400 mb-3 pb-2 border-b border-slate-800/80">
                    <div class="flex flex-wrap items-center gap-3.5">
                        <span class="flex items-center gap-1.5 text-emerald-400 font-semibold">
                            <span class="w-3 h-3 rounded bg-[#5cb85c] inline-block border border-emerald-400"></span> Superada (✓)
                        </span>
                        <span class="flex items-center gap-1.5 text-rose-400 font-semibold">
                            <span class="w-3 h-3 rounded bg-[#c9302c] inline-block border border-rose-500"></span> Curricular no superada (✗)
                        </span>
                        <span class="flex items-center gap-1.5 text-blue-300 font-semibold">
                            <span class="w-3 h-3 rounded bg-[#004b87] inline-block border border-blue-900"></span> Curricular pendent (⏳)
                        </span>
                        <span class="text-slate-700">|</span>
                        <span class="flex items-center gap-1.5 text-slate-300 font-semibold">
                            <span class="w-3 h-3 rounded bg-slate-600 inline-block border border-slate-400"></span> Opcional tancada (🔒)
                        </span>
                        <span class="flex items-center gap-1.5 text-orange-300 font-semibold">
                            <span class="inline-flex overflow-hidden w-4 h-3 rounded bg-slate-800 border border-orange-500"><span class="w-1/2 h-full bg-[#f97316]"></span></span> Gimnàs Mecanografia (progrés)
                        </span>
                    </div>
                    <div class="text-[10px] text-slate-500">
                        <strong>28 oficials</strong> + <strong>${OPTIONAL_TASKS.filter(o => o.tipus === 'insignia').length} opt.</strong> + <strong>${OPTIONAL_TASKS.filter(o => o.tipus === 'mecanografia').length} gym</strong>
                    </div>
                </div>

                <!-- Llistat de files d'alumnes -->
                <div class="min-w-[850px] space-y-2">
                    ${studentRows.map(r => {
                        const avatarObj = AVATARS.find(a => a.id === r.student.avatar) || AVATARS[0];
                        const studentSortedName = getSortableSurname(r.student);
                        const optNormalItems = r.optProg.items.filter(o => o.tipus === 'insignia');
                        const optGymItems = r.optProg.items.filter(o => o.tipus === 'mecanografia');
                        const optNormalDone = optNormalItems.filter(o => o.status === 'done').length;
                        const optGymDone = optGymItems.filter(o => o.status === 'done').length;

                        const optCellsHtml = r.optProg.items.map((opt, oIdx) => {
                            const sep = oIdx === optNormalItems.length ? '<span class="w-px h-4 bg-slate-700/80 mx-1 shrink-0"></span>' : '';
                            if (opt.tipus === 'mecanografia') {
                                const pctMeca = opt.totalLessons > 0 ? Math.round((opt.doneLessons / opt.totalLessons) * 100) : 0;
                                if (opt.status === 'done') {
                                    return `${sep}<div class="flex-1 h-5 px-1.5 rounded flex items-center justify-center text-[9px] font-black whitespace-nowrap bg-[#5cb85c] text-white border border-emerald-400/80 shadow-sm" title="${studentSortedName} • ${opt.nom} (+${opt.xp} XP)\nEstat: ✓ Completat (5/5 lliçons)">✓ ${opt.short}</div>`;
                                }
                                const isLocked = opt.status === 'locked';
                                const baseCls = isLocked
                                    ? 'bg-slate-900/90 text-slate-400 border border-slate-700/80'
                                    : 'bg-slate-800/95 text-orange-100 border border-orange-500/80';
                                const tipTxt = isLocked
                                    ? `⏳ Bloc pendent d'obrir (${opt.doneLessons}/${opt.totalLessons} lliçons)`
                                    : (opt.doneLessons > 0 ? `En progrés (${opt.doneLessons}/${opt.totalLessons} lliçons • ${pctMeca}%)` : `Disponible al Gimnàs (0/${opt.totalLessons} lliçons)`);
                                const labelTxt = isLocked ? `⏳ ${opt.short}` : opt.short;
                                return `${sep}<div class="relative overflow-hidden flex-1 h-5 px-1.5 rounded flex items-center justify-center text-[9px] font-black whitespace-nowrap ${baseCls}" title="${studentSortedName} • ${opt.nom} (+${opt.xp} XP)\nEstat: ${tipTxt}">${pctMeca > 0 ? `<div class="absolute inset-y-0 left-0 bg-[#f97316] transition-all" style="width:${pctMeca}%"></div>` : ''}<span class="relative z-10 drop-shadow-[0_1px_1px_rgba(0,0,0,0.75)]">${labelTxt}</span></div>`;
                            }

                            // Activitat opcional (insígnia)
                            let oCls = '';
                            let oTxt = '';
                            let oTip = '';
                            if (opt.status === 'done') {
                                oCls = 'bg-[#5cb85c] text-white border border-emerald-400/80 shadow-sm';
                                oTxt = `✓ ${opt.short}`;
                                oTip = '✓ Superada (Insígnia Superador)';
                            } else if (opt.status === 'closed') {
                                oCls = 'bg-slate-600 text-slate-100 border border-slate-400/70 shadow-sm';
                                oTxt = `🔒 ${opt.short}`;
                                oTip = '🔒 Opcional tancada / fora de termini (sense penalització)';
                            } else {
                                oCls = 'bg-violet-700/80 text-violet-100 border border-violet-400/60';
                                oTxt = opt.short;
                                oTip = 'Opcional disponible';
                            }
                            return `${sep}<div class="flex-1 h-5 px-1.5 rounded flex items-center justify-center text-[9px] font-black whitespace-nowrap ${oCls}" title="${studentSortedName} • ${opt.nom} (+${opt.xp} XP)\nEstat: ${oTip}">${oTxt}</div>`;
                        }).join('');

                        return `
                            <div class="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 transition space-y-1.5">
                                <div class="flex items-center justify-between">
                                    <!-- Columna Alumne (Cognom primer) -->
                                    <div class="w-64 shrink-0 flex items-center gap-2.5">
                                        <span class="text-xl">${avatarObj.icon}</span>
                                        <div class="min-w-0">
                                            <div class="flex items-center gap-1.5">
                                                <span class="text-xs font-black text-white truncate max-w-[140px]" title="${studentSortedName}">
                                                    ${studentSortedName}
                                                </span>
                                                <span class="text-[9px] font-black px-1.5 py-0.2 rounded-full bg-blue-900/60 text-blue-300 border border-blue-700/50">
                                                    ${r.student.grupId || r.student.classeId}
                                                </span>
                                            </div>
                                            <span class="text-[10px] text-slate-400 block truncate">
                                                Àlies: <strong class="text-slate-300">${r.student.alies}</strong> • NIA: <code>${r.student.nia}</code>
                                            </span>
                                        </div>
                                    </div>

                                    <!-- Columna de les 28 Caselles Curriculars -->
                                    <div class="flex-1 flex items-center gap-1 px-2">
                                        ${r.tasks.map((t, idx) => {
                                            let cellClass = '';
                                            let cellIcon = '';
                                            let titleText = '';
                                            if (t.status === 'done') {
                                                cellClass = 'bg-[#5cb85c] text-white border border-emerald-400/80 shadow-sm';
                                                cellIcon = '✓';
                                                titleText = '✓ Superada';
                                            } else if (t.status === 'failed') {
                                                cellClass = 'bg-[#c9302c] text-white border border-rose-500/80 shadow-sm';
                                                cellIcon = '✗';
                                                titleText = '✗ No superada (Tasca passada a Aules)';
                                            } else {
                                                cellClass = 'bg-[#004b87] text-blue-200/70 border border-blue-900/60';
                                                cellIcon = '<span class="text-[8px] leading-none opacity-80">⏳</span>';
                                                titleText = '⏳ Pendent (Futura / pendent d\'obrir)';
                                            }
                                            return `
                                                <div 
                                                    class="flex-1 h-7 rounded-sm flex items-center justify-center text-[10px] font-black transition cursor-pointer hover:scale-125 hover:z-20 ${cellClass}"
                                                    title="${studentSortedName} • ${t.nom} (${t.bloc} • ${t.xp} XP)\nEstat: ${titleText}"
                                                >
                                                    ${cellIcon}
                                                </div>
                                            `;
                                        }).join('')}
                                    </div>

                                    <!-- Columna Progrés Curricular -->
                                    <div class="w-24 text-right shrink-0">
                                        <span class="text-xs font-black ${r.pct >= 80 ? 'text-emerald-400' : (r.pct >= 50 ? 'text-amber-400' : 'text-blue-400')}">
                                            ${r.pct}%
                                        </span>
                                        <span class="text-[10px] text-slate-400 block">
                                            ${r.doneCount}/${r.totalCount}
                                        </span>
                                    </div>
                                </div>

                                <!-- Segona barra compacta: Activitats Opcionals + Gimnàs Mecanografia -->
                                <div class="flex items-center justify-between pt-1 border-t border-slate-800/60">
                                    <div class="w-64 shrink-0 pl-8 text-[10px] font-bold text-slate-300 flex items-center gap-1">
                                        <span>⭐</span> <span>Opcionals</span> <span class="text-slate-600">+</span> <span class="text-orange-300">⌨️ Gimnàs:</span>
                                    </div>
                                    <div class="flex-1 flex items-center gap-1 px-2">
                                        ${optCellsHtml}
                                    </div>
                                    <div class="w-24 text-right shrink-0 text-[10px] font-bold leading-tight">
                                        <span class="${optNormalDone === optNormalItems.length ? 'text-emerald-400' : 'text-slate-300'}">${optNormalDone}/${optNormalItems.length} opt.</span>
                                        <span class="block text-orange-300">${optGymDone}/${optGymItems.length} gym</span>
                                    </div>
                                </div>
                            </div>
                        `;
                    }).join('')}

                    ${studentRows.length === 0 ? `
                        <div class="py-12 text-center text-slate-500 text-xs">
                            No s'han trobat alumnes amb els filtres seleccionats.
                        </div>
                    ` : ''}
                </div>
            </div>
        </div>
    `;
}

function renderNotesTab() {
    const teacherClasses = state.getTeacherClasses();
    const teacherClassIds = state.getTeacherClassIds();

    let list = state.students.filter(s => teacherClassIds.includes(s.classeId));
    if (selectedClasseForNotes !== 'TOTES_MEUES') {
        list = list.filter(s => s.classeId === selectedClasseForNotes);
    }
    if (selectedGrupForNotes !== 'TOTS') {
        list = list.filter(s => s.grupId === selectedGrupForNotes);
    }
    if (searchQueryNotes.trim()) {
        const q = searchQueryNotes.trim().toLowerCase();
        list = list.filter(s =>
            (s.nomReal && s.nomReal.toLowerCase().includes(q)) ||
            (s.alies && s.alies.toLowerCase().includes(q)) ||
            (s.nia && s.nia.toString().toLowerCase().includes(q))
        );
    }

    list.sort((a, b) => getSortableSurname(a).localeCompare(getSortableSurname(b), 'ca', { sensitivity: 'base' }));

    // Calcular el desglossament auditable per a cada alumne
    const enriched = list.map(s => ({
        student: s,
        bd: state.getStudentPointsBreakdown(s),
        lvl: getLevelForXP(s.punts || 0)
    }));

    const totalAlumnes = enriched.length;
    const sumOblig = enriched.reduce((acc, e) => acc + e.bd.obligatories, 0);
    const sumWeb = enriched.reduce((acc, e) => acc + e.bd.web, 0);
    const sumMeca = enriched.reduce((acc, e) => acc + e.bd.mecanografia, 0);
    const sumEsp = enriched.reduce((acc, e) => acc + e.bd.especials, 0);
    const sumKht = enriched.reduce((acc, e) => acc + e.bd.kahoot, 0);
    const sumTotal = enriched.reduce((acc, e) => acc + e.bd.guardat, 0);
    const mitjanaXP = totalAlumnes > 0 ? Math.round(sumTotal / totalAlumnes) : 0;
    const mismatchList = enriched.filter(e => e.bd.desquadre !== 0);
    const warningBadgesCount = enriched.filter(e => e.bd.avisosAuditoria.some(a => a.includes('Blocs 4–5'))).length;

    const fmtVal = (n, colorCls = 'text-slate-200') =>
        n === 0 ? '<span class="text-slate-600">0</span>' : `<span class="font-black ${colorCls}">${n}</span>`;

    const buildAuditCell = (s, bd) => {
        const hasEarlyMec = bd.avisosAuditoria.some(a => a.includes('Blocs 4–5'));
        const okBadge = bd.desquadre === 0
            ? `<span class="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-lg bg-emerald-950/70 border border-emerald-600/50 text-emerald-300 text-[10px] font-black" title="El total guardat coincidix exactament amb la suma real de mèrits">✅ OK</span>`
            : `<span class="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-lg bg-rose-950/80 border border-rose-500/70 text-rose-200 text-[10px] font-black" title="Guardat: ${bd.guardat} XP vs Suma real: ${bd.calculat} XP">⚠️ ${bd.desquadre > 0 ? `+${bd.desquadre}` : bd.desquadre}</span>`;
        const earlyTag = hasEarlyMec
            ? `<span class="inline-flex items-center px-1.5 py-0.5 rounded bg-amber-950/80 border border-amber-500/70 text-amber-300 text-[9px] font-black" title="Té MEC_04 o MEC_05 guanyada abans dels Blocs 4–5">⚠️ MEC</span>`
            : '';
        return `
            <div class="flex items-center justify-center gap-1">
                ${okBadge}
                ${earlyTag}
                ${bd.desquadre !== 0 ? `
                    <button type="button" data-reconcile-id="${s.id}" title="Quadrar automàticament a ${bd.calculat} XP" class="btn-reconcile-one px-1.5 py-0.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-slate-950 font-black text-[10px] transition cursor-pointer">
                        🔧
                    </button>
                ` : ''}
                <button type="button" data-web-student-id="${s.id}" data-web-bloc="TOTS" title="Veure el desglossament de punts per tasques a la web" class="btn-open-web-breakdown px-1.5 py-0.5 rounded-lg bg-cyan-950/60 hover:bg-cyan-700 text-cyan-300 hover:text-white border border-cyan-700/60 text-[10px] font-bold transition cursor-pointer">
                    🌐
                </button>
                <button type="button" data-audit-id="${s.id}" title="Veure el desglossament detallat d'XP línia a línia" class="btn-open-xp-audit px-1.5 py-0.5 rounded-lg bg-slate-800 hover:bg-purple-700 text-slate-300 hover:text-white border border-slate-700 text-[10px] font-bold transition cursor-pointer">
                    🔍
                </button>
            </div>
        `;
    };

    const isBlocsMode = notesViewMode === 'blocs';
    const colSpanEmpty = isBlocsMode ? 14 : 11;

    const tableHeadHtml = isBlocsMode ? `
        <tr class="bg-slate-950/90 border-b border-slate-800 text-[10px] font-black uppercase tracking-wider text-slate-400">
            <th class="px-2 py-3 w-7">#</th>
            <th class="px-2.5 py-3">Alumne</th>
            <th class="px-1.5 py-3 text-center">Grup</th>
            <th class="px-2 py-3 text-center bg-blue-950/25 text-blue-300 border-l border-slate-800" title="Bloc 1: Aules (600) + Web (75)">B1</th>
            <th class="px-2 py-3 text-center bg-blue-950/25 text-blue-300" title="Bloc 2: Aules (350) + Web (175)">B2</th>
            <th class="px-2 py-3 text-center bg-blue-950/25 text-blue-300" title="Bloc 3: Aules (400) + Web (100)">B3</th>
            <th class="px-2 py-3 text-center bg-blue-950/25 text-blue-300" title="Bloc 4: Aules (400) + Web (50)">B4</th>
            <th class="px-2 py-3 text-center bg-blue-950/25 text-blue-300 border-r border-slate-800" title="Bloc 5: Aules (300) + Web (25)">B5</th>
            <th class="px-2 py-3 text-center text-orange-300" title="Mecanografia (Lliçons + Insígnies MEC)">⌨️ Meca</th>
            <th class="px-2 py-3 text-center text-purple-300" title="Insígnies Especials">✨ Esp.</th>
            <th class="px-2 py-3 text-center text-yellow-300" title="Podi Kahoot">🏆 Kht.</th>
            <th class="px-2 py-3 text-center text-rose-300" title="Penalitzacions i avisos de convivència">⚠️ Conv.</th>
            <th class="px-2.5 py-3 text-center bg-purple-950/30 text-amber-400 border-x border-purple-900/40">⚡ Total</th>
            <th class="px-2 py-3 text-center">Auditoria</th>
        </tr>
    ` : `
        <tr class="bg-slate-950/90 border-b border-slate-800 text-[10px] font-black uppercase tracking-wider text-slate-400">
            <th class="px-2 py-3 w-7">#</th>
            <th class="px-2.5 py-3">Alumne</th>
            <th class="px-2 py-3 text-center">Grup</th>
            <th class="px-2.5 py-3 text-center bg-blue-950/30 text-blue-300 border-l border-blue-900/40" title="26 tasques obligatòries d'Aules (Blocs 1 a 5)">📚 Obligatòries</th>
            <th class="px-2.5 py-3 text-center bg-cyan-950/25 text-cyan-300" title="Reptes Web completats (Tour, Escape Room i tests web)">🌐 Web</th>
            <th class="px-2.5 py-3 text-center bg-orange-950/25 text-orange-300" title="Gimnàs de Mecanografia (Lliçons superades + Insígnies MEC_04/05)">⌨️ Meca</th>
            <th class="px-2.5 py-3 text-center bg-purple-950/25 text-purple-300" title="Insígnies Especials (ESP_01..13)">✨ Especials</th>
            <th class="px-2.5 py-3 text-center bg-yellow-950/20 text-yellow-300 border-r border-slate-800" title="Podi Kahoot (KHT_01..03)">🏆 Kahoot</th>
            <th class="px-2 py-3 text-center text-rose-300" title="Penalitzacions i avisos de convivència">⚠️ Conv.</th>
            <th class="px-2.5 py-3 text-center bg-purple-950/30 text-amber-400 border-x border-purple-900/40">⚡ Total XP</th>
            <th class="px-2.5 py-3 text-center">Auditoria</th>
        </tr>
    `;

    const rowsHtml = enriched.length === 0 ? `
        <tr>
            <td colspan="${colSpanEmpty}" class="text-center py-10 text-slate-400 text-xs">
                No hi ha cap alumne registrat amb els filtres seleccionats.
            </td>
        </tr>
    ` : enriched.map(({ student: s, bd, lvl }, idx) => {
        const rowHighlight = bd.desquadre !== 0 ? 'bg-rose-950/15' : '';
        const obligTip = `B1: ${bd.blocs.B1.aules} · B2: ${bd.blocs.B2.aules} · B3: ${bd.blocs.B3.aules} · B4: ${bd.blocs.B4.aules} · B5: ${bd.blocs.B5.aules} XP`;
        const mecaTip = `Lliçons (${bd.mecaLliconsCount}): ${bd.mecaLlicons} XP · Insígnies MEC: ${bd.mecaInsignies} XP`;
        const mecaCellHtml = bd.mecanografia === 0
            ? '<span class="text-slate-600">0</span>'
            : `<span class="font-black text-orange-300">${bd.mecanografia}</span>${bd.mecaInsignies > 0 ? `<span class="block text-[9px] text-amber-400 font-bold leading-none mt-0.5">(${bd.mecaLlicons}+${bd.mecaInsignies})</span>` : (bd.mecaLliconsCount > 0 ? `<span class="block text-[9px] text-slate-500 font-semibold leading-none mt-0.5">${bd.mecaLliconsCount} lliç.</span>` : '')}`;

        if (isBlocsMode) {
            const renderBlocCell = (bKey) => {
                const b = bd.blocs[bKey];
                const tip = `${bKey} — Aules: ${b.aules} XP · Web: ${b.web} XP (clica per veure tasques web de ${bKey})`;
                if (b.total === 0) return `<td class="px-2 py-2.5 text-center text-slate-600" title="${tip}">0</td>`;
                return `<td class="px-2 py-2.5 text-center" title="${tip}">
                    <span class="font-black text-blue-200">${b.total}</span>
                    ${b.web > 0 ? `<button type="button" data-web-student-id="${s.id}" data-web-bloc="${bKey}" class="btn-open-web-breakdown block mx-auto text-[9px] text-cyan-400 hover:text-cyan-200 hover:underline leading-none mt-0.5 cursor-pointer">+${b.web}w</button>` : ''}
                </td>`;
            };
            return `
                <tr class="border-b border-slate-800/80 hover:bg-slate-800/40 text-slate-300 text-xs transition ${rowHighlight}">
                    <td class="px-2 py-2.5 font-mono text-slate-500 text-[11px]">${idx + 1}</td>
                    <td class="px-2.5 py-2.5 font-bold text-white whitespace-nowrap">
                        <button type="button" data-audit-id="${s.id}" class="btn-open-xp-audit text-left hover:text-purple-300 transition cursor-pointer">
                            ${s.nomReal || '<span class="text-slate-500 font-normal italic">Sense nom real</span>'}
                        </button>
                    </td>
                    <td class="px-1.5 py-2.5 text-center whitespace-nowrap">
                        <span class="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] font-bold">1r ${s.grupId ? s.grupId.replace('1', '') : ''}</span>
                    </td>
                    ${renderBlocCell('B1')}
                    ${renderBlocCell('B2')}
                    ${renderBlocCell('B3')}
                    ${renderBlocCell('B4')}
                    ${renderBlocCell('B5')}
                    <td class="px-2 py-2.5 text-center whitespace-nowrap" title="${mecaTip}">${mecaCellHtml}</td>
                    <td class="px-2 py-2.5 text-center whitespace-nowrap">${fmtVal(bd.especials, 'text-purple-300')}</td>
                    <td class="px-2 py-2.5 text-center whitespace-nowrap">${fmtVal(bd.kahoot, 'text-yellow-300')}</td>
                    <td class="px-2 py-2.5 text-center whitespace-nowrap">${bd.convivencia < 0 ? `<span class="font-black text-rose-400">${bd.convivencia}</span>` : '<span class="text-slate-600">0</span>'}</td>
                    <td class="px-2.5 py-2.5 bg-purple-950/20 border-x border-purple-900/30 text-center whitespace-nowrap">
                        <span class="font-black text-amber-400 text-sm">${bd.guardat}</span>
                        <span class="ml-1 text-[9px] font-black px-1 py-0.2 rounded bg-slate-800 text-slate-300">${lvl.codi}</span>
                    </td>
                    <td class="px-2 py-2.5 text-center whitespace-nowrap">${buildAuditCell(s, bd)}</td>
                </tr>
            `;
        }

        return `
            <tr class="border-b border-slate-800/80 hover:bg-slate-800/40 text-slate-300 text-xs transition ${rowHighlight}">
                <td class="px-2 py-2.5 font-mono text-slate-500 text-[11px]">${idx + 1}</td>
                <td class="px-2.5 py-2.5 font-bold text-white whitespace-nowrap">
                    <button type="button" data-audit-id="${s.id}" class="btn-open-xp-audit text-left hover:text-purple-300 transition cursor-pointer" title="Clica per veure el desglossament complet d'XP">
                        ${s.nomReal || '<span class="text-slate-500 font-normal italic">Sense nom real</span>'}
                    </button>
                </td>
                <td class="px-2 py-2.5 text-center whitespace-nowrap">
                    <span class="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] font-bold">1r ${s.grupId ? s.grupId.replace('1', '') : ''}</span>
                    <span class="text-[10px] text-slate-500">(${s.classeId})</span>
                </td>
                <td class="px-2.5 py-2.5 bg-blue-950/15 border-l border-blue-900/30 text-center whitespace-nowrap" title="${obligTip}">
                    ${fmtVal(bd.obligatories, 'text-blue-300')}
                </td>
                <td class="px-2.5 py-2.5 bg-cyan-950/15 text-center whitespace-nowrap">
                    <button type="button" data-web-student-id="${s.id}" data-web-bloc="TOTS" title="Clica per veure el detall de cada tasca web" class="btn-open-web-breakdown inline-flex items-center gap-1 px-1.5 py-0.5 rounded-lg hover:bg-cyan-900/50 transition cursor-pointer">
                        ${fmtVal(bd.web, 'text-cyan-300')}
                    </button>
                </td>
                <td class="px-2.5 py-2.5 bg-orange-950/15 text-center whitespace-nowrap" title="${mecaTip}">
                    ${mecaCellHtml}
                </td>
                <td class="px-2.5 py-2.5 bg-purple-950/15 text-center whitespace-nowrap">
                    ${fmtVal(bd.especials, 'text-purple-300')}
                </td>
                <td class="px-2.5 py-2.5 bg-yellow-950/10 border-r border-slate-800 text-center whitespace-nowrap">
                    ${fmtVal(bd.kahoot, 'text-yellow-300')}
                </td>
                <td class="px-2 py-2.5 text-center whitespace-nowrap">
                    ${bd.convivencia < 0 ? `<span class="font-black text-rose-400">${bd.convivencia}</span>` : '<span class="text-slate-600">0</span>'}
                </td>
                <td class="px-2.5 py-2.5 bg-purple-950/20 border-x border-purple-900/30 text-center whitespace-nowrap">
                    <span class="font-black text-amber-400 text-sm">⚡ ${bd.guardat}</span>
                    <span class="ml-1 text-[9px] font-black px-1.5 py-0.2 rounded bg-slate-800 text-slate-300" title="${lvl.nom}">${lvl.codi}</span>
                </td>
                <td class="px-2.5 py-2.5 text-center whitespace-nowrap">
                    ${buildAuditCell(s, bd)}
                </td>
            </tr>
        `;
    }).join('');

    const classOptionsHtml = `
        ${teacherClasses.map(c => `
            <option value="${c.id}" ${selectedClasseForNotes === c.id ? 'selected' : ''}>${c.nom}</option>
        `).join('')}
        ${teacherClasses.length > 1 ? `
            <option value="TOTES_MEUES" ${selectedClasseForNotes === 'TOTES_MEUES' ? 'selected' : ''}>Les meues classes (${teacherClassIds.join(', ')})</option>
        ` : ''}
    `;

    const relevantClassesForGroups = selectedClasseForNotes === 'TOTES_MEUES'
        ? teacherClasses
        : teacherClasses.filter(c => c.id === selectedClasseForNotes);
    const availableGroups = Array.from(new Set(relevantClassesForGroups.flatMap(c => c.grups || [])));
    const grupOptionsHtml = `
        <option value="TOTS" ${selectedGrupForNotes === 'TOTS' ? 'selected' : ''}>Tots els grups</option>
        ${availableGroups.map(g => `
            <option value="${g}" ${selectedGrupForNotes === g ? 'selected' : ''}>1r ESO ${g.replace('1', '')}</option>
        `).join('')}
    `;

    return `
        <div class="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl">
            <!-- Targetes KPI d'Auditoria d'XP -->
            <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-6">
                <div class="bg-slate-950/70 border border-slate-800 p-3.5 rounded-2xl">
                    <span class="text-[10px] font-black uppercase tracking-wider text-slate-400 block">Alumnes · Mitjana</span>
                    <span class="text-lg font-black text-white">${totalAlumnes} <span class="text-xs font-bold text-amber-400">· ${mitjanaXP} XP</span></span>
                </div>
                <div class="bg-blue-950/30 border border-blue-900/40 p-3.5 rounded-2xl">
                    <span class="text-[10px] font-black uppercase tracking-wider text-blue-300 block">📚 Obligatòries</span>
                    <span class="text-lg font-black text-blue-200">${sumOblig} <span class="text-xs font-semibold text-blue-400">XP</span></span>
                </div>
                <div class="bg-cyan-950/25 border border-cyan-900/40 p-3.5 rounded-2xl">
                    <span class="text-[10px] font-black uppercase tracking-wider text-cyan-300 block">🌐 Web / ⌨️ Meca</span>
                    <span class="text-lg font-black text-cyan-200">${sumWeb} <span class="text-slate-500">/</span> <span class="text-orange-300">${sumMeca}</span></span>
                </div>
                <div class="bg-purple-950/25 border border-purple-900/40 p-3.5 rounded-2xl">
                    <span class="text-[10px] font-black uppercase tracking-wider text-purple-300 block">✨ Esp. / 🏆 Kahoot</span>
                    <span class="text-lg font-black text-purple-200">${sumEsp} <span class="text-slate-500">/</span> <span class="text-yellow-300">${sumKht}</span></span>
                </div>
                <div class="${mismatchList.length === 0 ? 'bg-emerald-950/30 border-emerald-700/50' : 'bg-rose-950/40 border-rose-600/60'} border p-3.5 rounded-2xl">
                    <span class="text-[10px] font-black uppercase tracking-wider ${mismatchList.length === 0 ? 'text-emerald-400' : 'text-rose-300'} block">🔍 Auditoria XP</span>
                    <span class="text-lg font-black ${mismatchList.length === 0 ? 'text-emerald-300' : 'text-rose-200'}">
                        ${mismatchList.length === 0 ? '✅ 0 desquadres' : `⚠️ ${mismatchList.length} desquadre${mismatchList.length === 1 ? '' : 's'}`}
                    </span>
                </div>
            </div>

            ${warningBadgesCount > 0 ? `
                <div class="mb-5 p-3.5 rounded-2xl bg-amber-950/50 border border-amber-500/60 text-amber-200 text-xs flex flex-wrap items-center justify-between gap-2">
                    <span>⚠️ <strong>Avís de Mecanografia:</strong> Hi ha <strong>${warningBadgesCount}</strong> alumne${warningBadgesCount === 1 ? '' : 's'} amb la insígnia <code>MEC_04</code> o <code>MEC_05</code> obtinguda abans dels Blocs 4–5 (marcades amb <strong>⚠️ MEC</strong>). Clica 🔍 en la fila per revisar-les o retirar-les.</span>
                </div>
            ` : ''}

            <!-- Barra de filtres, vista i accions -->
            <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 mb-5 border-b border-slate-800">
                <div class="flex flex-wrap items-end gap-3">
                    <div>
                        <label class="block text-[10px] font-black text-slate-400 uppercase mb-1">Classe</label>
                        <select id="sel-notes-classe" class="bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 rounded-xl px-3 py-2">
                            ${classOptionsHtml}
                        </select>
                    </div>
                    <div>
                        <label class="block text-[10px] font-black text-slate-400 uppercase mb-1">Grup</label>
                        <select id="sel-notes-grup" class="bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 rounded-xl px-3 py-2">
                            ${grupOptionsHtml}
                        </select>
                    </div>
                    <div>
                        <label class="block text-[10px] font-black text-slate-400 uppercase mb-1">Busca ràpida</label>
                        <input id="input-search-notes" type="text" placeholder="🔍 Nom, NIA o Àlies..." value="${searchQueryNotes}" class="bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 rounded-xl px-3 py-2 w-44 sm:w-52 focus:border-purple-500 focus:outline-none placeholder-slate-500" />
                    </div>
                </div>

                <div class="flex flex-wrap items-center gap-2">
                    <!-- Selector Vista Per Blocs vs Per Origen -->
                    <div class="inline-flex rounded-xl bg-slate-950 p-1 border border-slate-800">
                        <button type="button" data-notes-view="blocs" class="btn-notes-view-mode px-3 py-1.5 rounded-lg text-[11px] font-black transition cursor-pointer ${isBlocsMode ? 'bg-purple-600 text-white shadow' : 'text-slate-400 hover:text-white'}">
                            🧱 Per Blocs (B1–B5)
                        </button>
                        <button type="button" data-notes-view="origen" class="btn-notes-view-mode px-3 py-1.5 rounded-lg text-[11px] font-black transition cursor-pointer ${!isBlocsMode ? 'bg-purple-600 text-white shadow' : 'text-slate-400 hover:text-white'}">
                            📊 Per Origen
                        </button>
                    </div>

                    <button type="button" id="btn-refresh-admin-notes" class="px-3 py-2 bg-cyan-950/70 hover:bg-cyan-900/70 text-cyan-300 border border-cyan-700/60 font-extrabold text-xs rounded-xl shadow transition flex items-center gap-1.5 cursor-pointer" title="Refrescar punts i dades des de Supabase">
                        <span>🔄</span> Actualitzar
                    </button>
                    ${mismatchList.length > 0 ? `
                        <button type="button" id="btn-reconcile-all-notes" class="px-3 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs rounded-xl shadow transition flex items-center gap-1.5 cursor-pointer" title="Recalcular i quadrar a Supabase tots els alumnes amb desquadre en esta llista">
                            <span>🔧</span> Quadrar ${mismatchList.length}
                        </button>
                    ` : ''}
                    <button type="button" id="btn-export-csv" class="px-3 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-xs rounded-xl shadow transition flex items-center gap-1.5 cursor-pointer">
                        <span>📥</span> CSV
                    </button>
                </div>
            </div>

            <!-- Taula d'Auditoria de Punts -->
            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse">
                    <thead>
                        ${tableHeadHtml}
                    </thead>
                    <tbody>
                        ${rowsHtml}
                    </tbody>
                </table>
            </div>

            <p class="text-[11px] text-slate-500 mt-4 text-center">
                💡 <strong>Auditoria automàtica:</strong> Clica sobre el nom de qualsevol alumne o sobre <strong class="text-slate-300">🔍</strong> per veure línia a línia d'on ix cada punt XP.${mismatchList.length > 0 ? ' Tens desquadres detectats: usa <strong class="text-amber-400">🔧 Quadrar</strong> per ajustar el saldo a la suma exacta.' : ' Tots els saldos d\'esta llista quadren al 100% (el botó 🔧 només apareix si mai es detecta algun desquadre).'}
            </p>
        </div>
    `;
}

function renderAlumnesTab() {
    const teacherClasses = state.getTeacherClasses();
    const teacherClassIds = state.getTeacherClassIds();

    let list = state.students.filter(s => teacherClassIds.includes(s.classeId));
    if (selectedClasseForAlumnes !== 'TOTES_MEUES') {
        list = list.filter(s => s.classeId === selectedClasseForAlumnes);
    }
    if (selectedGrupForAlumnes !== 'TOTS') {
        list = list.filter(s => s.grupId === selectedGrupForAlumnes);
    }
    if (searchQueryAlumnes.trim()) {
        const q = searchQueryAlumnes.trim().toLowerCase();
        list = list.filter(s =>
            (s.nomReal && s.nomReal.toLowerCase().includes(q)) ||
            (s.alies && s.alies.toLowerCase().includes(q)) ||
            (s.nia && s.nia.toString().toLowerCase().includes(q))
        );
    }

    list.sort((a, b) => getSortableSurname(a).localeCompare(getSortableSurname(b), 'ca', { sensitivity: 'base' }));

    const totalAlumnes = list.length;
    const onboardingCount = list.filter(s => s.onboardingCompletat && s.alies).length;
    const totalMonedes = list.reduce((acc, s) => acc + (s.monedes || 0), 0);
    const withConvCount = list.filter(s => {
        const conv = state.getStudentConvivencia(s);
        const hasWarn = Object.values(conv.avisos || {}).some(v => (parseInt(v, 10) || 0) > 0);
        const hasPen = (s.insignies || []).some(id => id.startsWith('EN_'));
        return hasWarn || hasPen;
    }).length;

    const rowsHtml = list.length === 0 ? `
        <tr>
            <td colspan="7" class="text-center py-10 text-slate-400 text-xs">
                No hi ha cap alumne registrat amb els filtres seleccionats. Utilitza els botons superiors per afegir o importar alumnat.
            </td>
        </tr>
    ` : list.map((s, idx) => {
        const lvl = getLevelForXP(s.punts || 0);
        const avatar = AVATARS.find(a => a.id === s.avatar) || AVATARS[0];
        const vipHtml = state.renderVipTitlePillHtml(s, true);
        const allBadges = Array.isArray(s.insignies) ? s.insignies : [];
        const penCount = allBadges.filter(id => id.startsWith('EN_')).length;
        const conv = state.getStudentConvivencia(s);
        const totalAvisos = Object.values(conv.avisos || {}).reduce((acc, v) => acc + (parseInt(v, 10) || 0), 0);
        const activeSanction = state.getActiveForcedPenaltyBadge(s);
        const posBadgesCount = allBadges.filter(id => !id.startsWith('EN_') && !/^N\d+$/.test(id)).length;

        return `
            <tr class="border-b border-slate-800/80 hover:bg-slate-800/40 text-slate-300 text-xs transition ${activeSanction ? 'bg-rose-950/15' : ''}">
                <td class="px-2 py-2.5 font-mono text-slate-500 text-[11px]">${idx + 1}</td>
                <td class="px-2.5 py-2.5 font-bold text-white whitespace-nowrap">
                    <div class="flex items-center gap-2">
                        <span class="text-xl flex-shrink-0">${avatar.icon}</span>
                        <div>
                            <div class="flex items-center gap-1.5 flex-wrap">
                                <span>${s.nomReal || '<span class="text-slate-500 font-normal italic">Sense nom real</span>'}</span>
                                ${vipHtml}
                            </div>
                            <div class="text-[10px] font-medium flex items-center gap-1.5 mt-0.5 leading-tight">
                                <span class="${s.alies ? 'text-blue-300' : 'text-slate-500 italic'}">${s.alies ? `«${s.alies}»` : 'Pendent d\'àlies'}</span>
                                ${s.nia ? `<span class="text-slate-500 font-mono">· NIA ${s.nia}</span>` : ''}
                            </div>
                        </div>
                    </div>
                </td>
                <td class="px-2 py-2.5 text-center whitespace-nowrap">
                    <span class="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] font-bold">1r ${s.grupId ? s.grupId.replace('1', '') : ''}</span>
                    <span class="text-[10px] text-slate-500">(${s.classeId})</span>
                </td>
                <td class="px-2.5 py-2.5 whitespace-nowrap">
                    <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-black ${lvl.colorBadge || 'bg-slate-800 text-slate-200 border border-slate-700'}" title="${lvl.descripcio || ''}">
                        <span>${lvl.emblema || '👑'}</span> ${lvl.nom}
                    </span>
                    <span class="block text-[10px] text-amber-400 font-bold mt-0.5 pl-1">⚡ ${s.punts || 0} XP</span>
                </td>
                <td class="px-2.5 py-2.5 text-center whitespace-nowrap">
                    <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-yellow-950/50 border border-yellow-700/50 text-yellow-300 font-black text-xs" title="${s.monedesAcumulades || s.monedes || 0} CiberCoins acumulades en total">
                        <span>🪙</span> ${s.monedes || 0}
                    </span>
                </td>
                <td class="px-2.5 py-2.5 text-center whitespace-nowrap">
                    <div class="flex items-center justify-center gap-1.5 flex-wrap">
                        <span class="px-2 py-0.5 rounded-lg bg-purple-950/60 border border-purple-700/50 text-purple-200 text-[11px] font-bold" title="Insígnies positives assignades">
                            🏅 ${posBadgesCount}
                        </span>
                        ${(penCount > 0 || totalAvisos > 0) ? `
                            <span class="px-2 py-0.5 rounded-lg bg-rose-950/80 border border-rose-600/70 text-rose-200 text-[10px] font-black" title="${activeSanction ? `Sanció activa: ${activeSanction.badge.nom} (${activeSanction.textDurada})` : 'Avisos o incidències de convivència'}">
                                ⚠️ ${penCount > 0 ? `${penCount} sanc.` : ''}${penCount > 0 && totalAvisos > 0 ? ' · ' : ''}${totalAvisos > 0 ? `${totalAvisos} av.` : ''}
                            </span>
                        ` : '<span class="text-[10px] text-emerald-400/80 font-bold" title="Expedient net">🛡️</span>'}
                    </div>
                </td>
                <td class="px-2.5 py-2.5 text-center whitespace-nowrap">
                    <div class="flex items-center justify-center gap-1.5">
                        <button type="button" data-student-id="${s.id}" title="Assignar o retirar insígnies, mèrits i avisos de convivència" class="btn-manage-badges px-2.5 py-1.5 rounded-lg bg-purple-900/70 hover:bg-purple-800 text-purple-200 border border-purple-700/60 font-bold text-[11px] transition hover:scale-105 flex items-center gap-1 cursor-pointer">
                            <span>🏅</span> <span>Mèrits</span>
                        </button>
                        <button type="button" data-student-id="${s.id}" title="Editar dades, contrasenya, àlies, títol VIP, monedes o eliminar alumne" class="btn-edit-student-row px-2.5 py-1.5 rounded-lg bg-blue-950/70 hover:bg-blue-800 text-blue-200 border border-blue-700/60 font-bold text-[11px] transition hover:scale-105 cursor-pointer">
                            ✏️
                        </button>
                        <button type="button" data-student-id="${s.id}" title="Previsualitzar la plataforma com a este alumne (simulació aïllada)" class="btn-preview-student-row px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-amber-900/60 text-slate-300 hover:text-amber-200 border border-slate-700 font-bold text-[11px] transition hover:scale-105 cursor-pointer">
                            👁️
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');

    const classOptionsHtml = `
        ${teacherClasses.map(c => `
            <option value="${c.id}" ${selectedClasseForAlumnes === c.id ? 'selected' : ''}>${c.nom}</option>
        `).join('')}
        ${teacherClasses.length > 1 ? `
            <option value="TOTES_MEUES" ${selectedClasseForAlumnes === 'TOTES_MEUES' ? 'selected' : ''}>Les meues classes (${teacherClassIds.join(', ')})</option>
        ` : ''}
    `;

    const relevantClassesForGroups = selectedClasseForAlumnes === 'TOTES_MEUES'
        ? teacherClasses
        : teacherClasses.filter(c => c.id === selectedClasseForAlumnes);
    const availableGroups = Array.from(new Set(relevantClassesForGroups.flatMap(c => c.grups || [])));
    const grupOptionsHtml = `
        <option value="TOTS" ${selectedGrupForAlumnes === 'TOTS' ? 'selected' : ''}>Tots els grups</option>
        ${availableGroups.map(g => `
            <option value="${g}" ${selectedGrupForAlumnes === g ? 'selected' : ''}>1r ESO ${g.replace('1', '')}</option>
        `).join('')}
    `;

    return `
        <div class="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl">
            <!-- KPIs d'Alumnat -->
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                <div class="bg-slate-950/70 border border-slate-800 p-3.5 rounded-2xl">
                    <span class="text-[10px] font-black uppercase tracking-wider text-slate-400 block">Alumnes en llista</span>
                    <span class="text-xl font-black text-white">${totalAlumnes}</span>
                </div>
                <div class="bg-blue-950/30 border border-blue-900/40 p-3.5 rounded-2xl">
                    <span class="text-[10px] font-black uppercase tracking-wider text-blue-300 block">👤 Amb Àlies Actiu</span>
                    <span class="text-xl font-black text-blue-200">${onboardingCount} <span class="text-xs font-semibold text-slate-400">/ ${totalAlumnes}</span></span>
                </div>
                <div class="bg-yellow-950/30 border border-yellow-800/40 p-3.5 rounded-2xl">
                    <span class="text-[10px] font-black uppercase tracking-wider text-yellow-400 block">🪙 CiberCoins en Saldo</span>
                    <span class="text-xl font-black text-yellow-300">${totalMonedes}</span>
                </div>
                <div class="${withConvCount > 0 ? 'bg-rose-950/30 border-rose-800/50' : 'bg-emerald-950/25 border-emerald-800/40'} border p-3.5 rounded-2xl">
                    <span class="text-[10px] font-black uppercase tracking-wider ${withConvCount > 0 ? 'text-rose-300' : 'text-emerald-400'} block">🛡️ Convivència</span>
                    <span class="text-xl font-black ${withConvCount > 0 ? 'text-rose-200' : 'text-emerald-300'}">${withConvCount > 0 ? `${withConvCount} amb avisos` : 'Expedient net'}</span>
                </div>
            </div>

            <!-- Barra de filtres i gestió d'alumnat -->
            <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 mb-5 border-b border-slate-800">
                <div class="flex flex-wrap items-end gap-3">
                    <div>
                        <label class="block text-[10px] font-black text-slate-400 uppercase mb-1">Classe</label>
                        <select id="sel-alumnes-classe" class="bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 rounded-xl px-3 py-2">
                            ${classOptionsHtml}
                        </select>
                    </div>
                    <div>
                        <label class="block text-[10px] font-black text-slate-400 uppercase mb-1">Grup</label>
                        <select id="sel-alumnes-grup" class="bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 rounded-xl px-3 py-2">
                            ${grupOptionsHtml}
                        </select>
                    </div>
                    <div>
                        <label class="block text-[10px] font-black text-slate-400 uppercase mb-1">Busca ràpida</label>
                        <input id="input-search-alumnes" type="text" placeholder="🔍 Nom, NIA o Àlies..." value="${searchQueryAlumnes}" class="bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 rounded-xl px-3 py-2 w-44 sm:w-52 focus:border-purple-500 focus:outline-none placeholder-slate-500" />
                    </div>
                </div>

                <div class="flex flex-wrap items-center gap-2">
                    <button type="button" id="btn-refresh-admin-alumnes" class="px-3 py-2 bg-cyan-950/70 hover:bg-cyan-900/70 text-cyan-300 border border-cyan-700/60 font-extrabold text-xs rounded-xl shadow transition flex items-center gap-1.5 cursor-pointer" title="Refrescar llistat d'alumnat, àlies i monedes des de Supabase">
                        <span>🔄</span> Actualitzar
                    </button>
                    <button type="button" id="btn-admin-add-student" class="px-3 py-2 bg-purple-700 hover:bg-purple-600 text-white font-extrabold text-xs rounded-xl shadow transition flex items-center gap-1.5 cursor-pointer">
                        <span>👤</span> Afegir Alumne
                    </button>
                    <button type="button" id="btn-admin-bulk-import" class="px-3 py-2 bg-indigo-700 hover:bg-indigo-600 text-white font-extrabold text-xs rounded-xl shadow transition flex items-center gap-1.5 cursor-pointer">
                        <span>📋</span> Importar Alumnes
                    </button>
                    <button type="button" id="btn-admin-bulk-badge" class="px-3 py-2 bg-gradient-to-r from-purple-700 to-pink-700 hover:from-purple-600 hover:to-pink-600 text-white font-extrabold text-xs rounded-xl shadow transition flex items-center gap-1.5 cursor-pointer" title="Atorgar o retirar una insígnia a tota la classe o grup">
                        <span>🏅</span> Insígnia en Bloc
                    </button>
                </div>
            </div>

            <!-- Taula operativa d'Alumnat -->
            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="bg-slate-950/90 border-b border-slate-800 text-[10px] font-black uppercase tracking-wider text-slate-400">
                            <th class="px-2 py-3 w-7">#</th>
                            <th class="px-2.5 py-3">Alumne / Àlies / NIA</th>
                            <th class="px-2 py-3 text-center">Grup</th>
                            <th class="px-2.5 py-3">👑 Nivell / XP</th>
                            <th class="px-2.5 py-3 text-center text-yellow-300">🪙 Monedes</th>
                            <th class="px-2.5 py-3 text-center">🏅 Insígnies / Conv.</th>
                            <th class="px-2.5 py-3 text-center">Accions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${rowsHtml}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function renderCompresTab() {
    const teacherClasses = state.getTeacherClasses();
    const teacherClassIds = state.getTeacherClassIds();
    const studentsById = new Map(state.students.map(s => [s.id, s]));
    const catalegById = new Map((state.beneficisCataleg || []).map(b => [b.id, b]));

    // Totes les compres dels alumnes de les classes del docent
    let allTeacherPurchases = (state.beneficisAdquirits || [])
        .map(p => ({
            ...p,
            student: studentsById.get(p.alumne_id) || null,
            benefici: catalegById.get(p.benefici_id) || null
        }))
        .filter(p => p.student && teacherClassIds.includes(p.student.classeId));

    const totalCompres = allTeacherPurchases.length;
    const pendentsCount = allTeacherPurchases.filter(p => p.estat === 'sol_licitat').length;
    const aplicadesCount = allTeacherPurchases.filter(p => p.estat === 'consumit' || p.estat === 'aprovat').length;
    const monedesGastades = allTeacherPurchases
        .filter(p => p.estat !== 'rebutjat')
        .reduce((sum, p) => sum + (p.cost_monedes || 0), 0);

    // Aplicar filtres de classe i estat
    let list = allTeacherPurchases;
    if (selectedClasseForCompres !== 'TOTES_MEUES') {
        list = list.filter(p => p.student && p.student.classeId === selectedClasseForCompres);
    }
    if (selectedEstatForCompres !== 'TOTS') {
        list = list.filter(p => p.estat === selectedEstatForCompres);
    }

    const formatPurchaseDate = (iso) => {
        if (!iso) return '-';
        try {
            const d = new Date(iso);
            return d.toLocaleDateString('ca-ES', { day: '2-digit', month: '2-digit' }) + ' ' +
                d.toLocaleTimeString('ca-ES', { hour: '2-digit', minute: '2-digit' });
        } catch (e) { return '-'; }
    };

    const getEstatBadge = (estat) => {
        if (estat === 'aprovat') return '<span class="px-2 py-0.5 rounded-lg bg-emerald-950/80 border border-emerald-500/60 text-emerald-300 text-[10px] font-black">✅ Aprovat</span>';
        if (estat === 'consumit') return '<span class="px-2 py-0.5 rounded-lg bg-blue-950/80 border border-blue-500/60 text-blue-300 text-[10px] font-black">🎉 Aplicat</span>';
        if (estat === 'rebutjat') return '<span class="px-2 py-0.5 rounded-lg bg-rose-950/80 border border-rose-500/60 text-rose-300 text-[10px] font-black">❌ Rebutjat</span>';
        return '<span class="px-2 py-0.5 rounded-lg bg-amber-950/80 border border-amber-500/60 text-amber-300 text-[10px] font-black">🟡 Pendent</span>';
    };

    const rowsHtml = list.length === 0 ? `
        <tr>
            <td colspan="6" class="text-center py-12 text-slate-400">
                <div class="text-3xl mb-2">🛍️</div>
                <p class="font-bold text-sm text-slate-300">Encara no hi ha cap compra registrada amb estos filtres.</p>
                <p class="text-xs text-slate-500 mt-1">Quan un alumne bescanvie CiberCoins a la Tenda, apareixerà ací i rebràs una finestra emergent d'avís.</p>
            </td>
        </tr>
    ` : list.map(p => {
        const s = p.student;
        const ben = p.benefici;
        const icona = ben ? ben.icona : '🎁';
        const benNom = ben ? ben.nom : p.benefici_id;
        return `
            <tr class="border-b border-slate-800/80 hover:bg-slate-800/40 text-xs transition ${p.estat === 'sol_licitat' ? 'bg-amber-950/15' : ''}">
                <td class="px-3 py-3 text-slate-400 font-mono text-[11px] whitespace-nowrap">
                    ${formatPurchaseDate(p.sol_licitat_el)}
                </td>
                <td class="px-3 py-3 whitespace-nowrap">
                    <span class="font-bold text-white block">${s.nomReal || s.alies || 'Alumne'}</span>
                    <span class="text-[10px] text-slate-400">
                        ${s.alies ? `<span class="text-blue-300 font-semibold">«${s.alies}»</span> • ` : ''}
                        <span class="px-1.5 py-0.2 rounded bg-slate-800 text-slate-300 font-bold">1r ${s.grupId ? s.grupId.replace('1', '') : ''} (${s.classeId})</span>
                    </span>
                </td>
                <td class="px-3 py-3">
                    <div class="flex items-center gap-2">
                        <span class="text-lg flex-shrink-0">${icona}</span>
                        <div>
                            <span class="font-black text-amber-200 block">${benNom}</span>
                            ${p.notes_alumne ? `<span class="text-[11px] text-cyan-300 italic block">💬 «${p.notes_alumne}»</span>` : ''}
                        </div>
                    </div>
                </td>
                <td class="px-3 py-3 text-center whitespace-nowrap">
                    <span class="px-2 py-0.5 rounded-lg bg-amber-950/70 border border-amber-600/50 text-amber-300 font-black">
                        🪙 ${p.cost_monedes || 1}
                    </span>
                </td>
                <td class="px-3 py-3 text-center whitespace-nowrap">
                    ${getEstatBadge(p.estat)}
                </td>
                <td class="px-3 py-3 text-center whitespace-nowrap">
                    <div class="flex items-center justify-center gap-1.5">
                        ${p.estat === 'sol_licitat' ? `
                            <button type="button" data-purchase-id="${p.id}" data-new-status="aprovat" class="btn-purchase-status px-2.5 py-1 rounded-lg bg-emerald-900/70 hover:bg-emerald-700 text-emerald-200 border border-emerald-600/60 font-bold text-[11px] transition cursor-pointer" title="Aprovar sol·licitud (pendent d'aplicar a classe)">
                                ✅ Aprovar
                            </button>
                        ` : ''}
                        ${(p.estat === 'sol_licitat' || p.estat === 'aprovat') ? `
                            <button type="button" data-purchase-id="${p.id}" data-new-status="consumit" class="btn-purchase-status px-2.5 py-1 rounded-lg bg-blue-900/70 hover:bg-blue-700 text-blue-200 border border-blue-600/60 font-bold text-[11px] transition cursor-pointer" title="Marcar com a aplicat/consumit">
                                🎉 Aplicat
                            </button>
                        ` : ''}
                        ${p.estat !== 'rebutjat' ? `
                            <button type="button" data-purchase-id="${p.id}" data-new-status="rebutjat" class="btn-purchase-status px-2 py-1 rounded-lg bg-rose-950/70 hover:bg-rose-800 text-rose-300 border border-rose-700/60 font-bold text-[11px] transition cursor-pointer" title="Rebutjar i retornar les CiberCoins a l'alumne">
                                ↩️ Retornar 🪙
                            </button>
                        ` : '<span class="text-[10px] text-slate-500 italic">Monedes retornades</span>'}
                    </div>
                </td>
            </tr>
        `;
    }).join('');

    const totalBeneficisList = (state.beneficisCataleg || [])
        .slice()
        .sort((a, b) => ((a.ordre || 99) - (b.ordre || 99)) || ((a.cost_monedes || 1) - (b.cost_monedes || 1)));
    const totalBeneficisCount = totalBeneficisList.length;
    const actiusBeneficisCount = totalBeneficisList.filter(b => b.actiu !== false).length;
    const amagatsBeneficisCount = totalBeneficisCount - actiusBeneficisCount;

    const filteredBeneficis = totalBeneficisList.filter(b => {
        const isActiu = b.actiu !== false;
        if (beneficisFilterState === 'ACTIUS') return isActiu;
        if (beneficisFilterState === 'AMAGATS') return !isActiu;
        return true;
    });

    const catalegBeneficisPanelHtml = showCatalegBeneficisPanel ? `
        <div class="mb-6 p-4 sm:p-5 rounded-2xl bg-slate-950/90 border border-amber-500/40 shadow-inner space-y-4 animate-fade-in">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
                <div>
                    <h4 class="text-sm sm:text-base font-black text-amber-300 flex items-center gap-2">
                        <span>⚙️</span> Gestió de Privilegis de la Tenda (${actiusBeneficisCount}/${totalBeneficisCount} actius)
                    </h4>
                    <p class="text-[11px] text-slate-400 mt-0.5">
                        Amaga temporalment qualsevol benefici que no aplique ara (p. ex. si ja no hi ha més tests) sense esborrar-lo ni perdre l'historial de compres.
                    </p>
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                    <button type="button" data-ben-filter="ALL" class="btn-filter-beneficis h-7 px-2.5 rounded-lg text-[11px] font-black transition cursor-pointer ${beneficisFilterState === 'ALL' ? 'bg-amber-500 text-slate-950 shadow' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                        Tots (${totalBeneficisCount})
                    </button>
                    <button type="button" data-ben-filter="ACTIUS" class="btn-filter-beneficis h-7 px-2.5 rounded-lg text-[11px] font-black transition cursor-pointer ${beneficisFilterState === 'ACTIUS' ? 'bg-emerald-600 text-white shadow' : 'bg-slate-800 text-emerald-300 hover:bg-slate-700'}">
                        👁️ Actius (${actiusBeneficisCount})
                    </button>
                    <button type="button" data-ben-filter="AMAGATS" class="btn-filter-beneficis h-7 px-2.5 rounded-lg text-[11px] font-black transition cursor-pointer ${beneficisFilterState === 'AMAGATS' ? 'bg-slate-600 text-white shadow' : 'bg-slate-800 text-amber-300 hover:bg-slate-700'}">
                        🙈 Amagats (${amagatsBeneficisCount})
                    </button>
                </div>
            </div>

            ${filteredBeneficis.length === 0 ? `
                <div class="text-center py-6 text-xs text-slate-400">
                    No hi ha cap privilegi en este filtre.
                </div>
            ` : `
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    ${filteredBeneficis.map(b => {
                        const isActiu = b.actiu !== false;
                        return `
                            <div class="p-3 rounded-xl border transition flex flex-col justify-between gap-2 ${isActiu ? 'bg-slate-900/90 border-slate-800 hover:border-amber-500/40' : 'bg-slate-950/60 border-dashed border-slate-700/80 opacity-65'}">
                                <div class="flex items-start justify-between gap-2">
                                    <div class="flex items-start gap-2 min-w-0">
                                        <span class="text-xl leading-none shrink-0 mt-0.5">${b.icona || '🎁'}</span>
                                        <div class="min-w-0">
                                            <div class="text-xs font-black ${isActiu ? 'text-white' : 'text-slate-400 line-through'} leading-snug">
                                                ${b.nom}
                                            </div>
                                            <p class="text-[10px] text-slate-400 mt-0.5 line-clamp-2">
                                                ${b.descripcio || ''}
                                            </p>
                                        </div>
                                    </div>
                                    <span class="px-1.5 py-0.5 rounded-md bg-amber-950/80 border border-amber-600/50 text-amber-300 text-[10px] font-black whitespace-nowrap shrink-0">
                                        🪙 ${b.cost_monedes || 1}
                                    </span>
                                </div>
                                <div class="flex items-center justify-between pt-2 border-t border-slate-800/80">
                                    <span class="text-[10px] font-bold ${isActiu ? 'text-emerald-400' : 'text-amber-400'}">
                                        ${isActiu ? 'Visible a la Tenda' : 'Amagat a l\'alumnat'}
                                    </span>
                                    <button type="button" data-toggle-benefici-id="${b.id}" class="btn-toggle-benefici-actiu px-2.5 py-1 rounded-lg text-[10px] font-black transition cursor-pointer ${isActiu ? 'bg-emerald-950/80 hover:bg-rose-950 text-emerald-300 hover:text-rose-200 border border-emerald-600/60 hover:border-rose-500/60' : 'bg-amber-950/80 hover:bg-emerald-900 text-amber-300 hover:text-emerald-200 border border-amber-500/60 hover:border-emerald-500/60'}" title="${isActiu ? 'Amagar este benefici temporalment de la Tenda' : 'Tornar a mostrar este benefici a la Tenda'}">
                                        ${isActiu ? '👁️ Actiu' : '🙈 Amagat'}
                                    </button>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            `}
        </div>
    ` : '';

    return `
        <div class="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-800">
                <div>
                    <h3 class="text-lg sm:text-xl font-black text-white flex items-center gap-2">
                        <span>🛍️</span> Registre Global de Compres a la Tenda
                    </h3>
                    <p class="text-xs text-slate-400 mt-0.5">
                        Llistat en directe de totes les millores adquirides per l'alumnat i gestió dels privilegis disponibles.
                    </p>
                </div>
                <div class="flex flex-wrap items-center gap-2 self-start sm:self-auto">
                    <button type="button" id="btn-toggle-cataleg-beneficis" class="px-3.5 py-2 font-extrabold text-xs rounded-xl shadow-md transition hover:scale-105 flex items-center gap-1.5 cursor-pointer ${showCatalegBeneficisPanel ? 'bg-amber-500 text-slate-950 border border-amber-300' : 'bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/50'}" title="Activar o amagar temporalment privilegis de la Tenda">
                        <span>⚙️</span> Catàleg Tenda (${actiusBeneficisCount}/${totalBeneficisCount}${amagatsBeneficisCount > 0 ? ` • ${amagatsBeneficisCount} 🙈` : ''})
                    </button>
                    <button type="button" id="btn-refresh-admin-compres" class="px-3.5 py-2 bg-cyan-950/70 hover:bg-cyan-900/70 text-cyan-300 border border-cyan-700/60 font-extrabold text-xs rounded-xl shadow-md transition hover:scale-105 flex items-center gap-1.5 cursor-pointer">
                        <span>🔄</span> Actualitzar Compres
                    </button>
                </div>
            </div>

            ${catalegBeneficisPanelHtml}

            <!-- KPIs -->
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                <div class="bg-slate-950/70 border border-slate-800 p-3.5 rounded-2xl">
                    <span class="text-[10px] font-black uppercase tracking-wider text-slate-400 block">Total Compres</span>
                    <span class="text-xl font-black text-white">${totalCompres}</span>
                </div>
                <div class="bg-amber-950/30 border border-amber-800/50 p-3.5 rounded-2xl">
                    <span class="text-[10px] font-black uppercase tracking-wider text-amber-400 block">🟡 Pendents</span>
                    <span class="text-xl font-black text-amber-300">${pendentsCount}</span>
                </div>
                <div class="bg-emerald-950/30 border border-emerald-800/50 p-3.5 rounded-2xl">
                    <span class="text-[10px] font-black uppercase tracking-wider text-emerald-400 block">🎉 Aprovades / Aplicades</span>
                    <span class="text-xl font-black text-emerald-300">${aplicadesCount}</span>
                </div>
                <div class="bg-yellow-950/30 border border-yellow-800/40 p-3.5 rounded-2xl">
                    <span class="text-[10px] font-black uppercase tracking-wider text-yellow-400 block">🪙 CiberCoins Canviades</span>
                    <span class="text-xl font-black text-yellow-300">${monedesGastades}</span>
                </div>
            </div>

            <!-- Filtres -->
            <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div class="flex flex-wrap items-center gap-1.5">
                    <button type="button" data-compres-classe="TOTES_MEUES" class="btn-sel-compres-classe px-3 py-1.5 rounded-xl text-xs font-black transition cursor-pointer ${selectedClasseForCompres === 'TOTES_MEUES' ? 'bg-amber-500 text-slate-950 shadow' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                        👥 Totes les meues classes
                    </button>
                    ${teacherClasses.map(c => `
                        <button type="button" data-compres-classe="${c.id}" class="btn-sel-compres-classe px-3 py-1.5 rounded-xl text-xs font-black transition cursor-pointer ${selectedClasseForCompres === c.id ? 'bg-amber-500 text-slate-950 shadow' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                            🏫 ${c.id}
                        </button>
                    `).join('')}
                </div>
                <div class="flex flex-wrap items-center gap-1.5">
                    ${[
                        { id: 'TOTS', lbl: 'Tots els estats' },
                        { id: 'sol_licitat', lbl: '🟡 Pendents' },
                        { id: 'aprovat', lbl: '✅ Aprovats' },
                        { id: 'consumit', lbl: '🎉 Aplicats' },
                        { id: 'rebutjat', lbl: '❌ Rebutjats' }
                    ].map(st => `
                        <button type="button" data-compres-estat="${st.id}" class="btn-sel-compres-estat px-2.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${selectedEstatForCompres === st.id ? 'bg-indigo-600 text-white shadow' : 'bg-slate-800 text-slate-400 hover:text-white'}">
                            ${st.lbl}
                        </button>
                    `).join('')}
                </div>
            </div>

            <!-- Taula -->
            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="bg-slate-950/80 border-b border-slate-800 text-[11px] font-black uppercase tracking-wider text-slate-400">
                            <th class="px-3 py-3">Data</th>
                            <th class="px-3 py-3">Alumne</th>
                            <th class="px-3 py-3">Millora Adquirida</th>
                            <th class="px-3 py-3 text-center">Cost</th>
                            <th class="px-3 py-3 text-center">Estat</th>
                            <th class="px-3 py-3 text-center">Accions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${rowsHtml}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function renderRespostesTab() {
    const teacherClassIds = state.getTeacherClassIds();
    let cardsHtml = '';

    // Filtrar només els alumnes de les classes del professor actual
    state.students
        .filter(s => teacherClassIds.includes(s.classeId))
        .forEach(s => {
            const prog = state.progress[s.id] && state.progress[s.id]['B2_R7'];
            if (prog && prog.respostes) {
                const resp = prog.respostes;
                cardsHtml += `
                    <div class="p-5 rounded-2xl bg-slate-800/80 border border-slate-700">
                        <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-700">
                            <div>
                                <span class="text-sm font-black text-purple-300">${s.nomReal || s.alies}</span>
                                <span class="text-xs text-slate-400 ml-1.5">(${s.alies ? `Àlies: ${s.alies} • ` : ''}${s.grupId || s.classeId})</span>
                            </div>
                            <span class="text-xs text-slate-400">${new Date(prog.data || Date.now()).toLocaleDateString('ca-ES')}</span>
                        </div>
                        <div class="space-y-2 text-xs text-slate-300">
                            <p><strong class="text-slate-100">El que més li ha agradat:</strong> ${resp.mes_agradat || '-'}</p>
                            <p><strong class="text-slate-100">El que menys li ha agradat:</strong> ${resp.menys_agradat || '-'}</p>
                            <p><strong class="text-slate-100">Cosa nova apresa:</strong> ${resp.cosa_nova || '-'}</p>
                            <p><strong class="text-slate-100">Ordinador Ideal:</strong> ${resp.ordinador_ideal || '-'}</p>
                            <p><strong class="text-slate-100">Ordinadors en 2050:</strong> ${resp.ordinador_futur || '-'}</p>
                        </div>
                    </div>
                `;
            }
        });

    if (!cardsHtml) {
        cardsHtml = `
            <div class="p-8 text-center text-slate-500 text-xs">
                Encara cap alumne dels teus grups ha enviat el formulari de reflexió del Repte 7.
            </div>
        `;
    }

    return `
        <div class="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl">
            <h3 class="text-lg font-black text-white mb-2">Opinions i Reflexions Personals (Repte 7)</h3>
            <p class="text-xs text-slate-400 mb-6">Llig directament el que han escrit els teus alumnes sobre el bloc de Dispositius Digitals.</p>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                ${cardsHtml}
            </div>
        </div>
    `;
}

function renderSupabaseTab() {
    return `
        <div class="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl max-w-2xl">
            <h3 class="text-lg font-black text-white mb-2">Configuració de Supabase (Base de dades al núvol)</h3>
            <p class="text-xs text-slate-400 mb-6 leading-relaxed">
                Pots utilitzar un projecte gratuït de Supabase per a sincronitzar notes, rànquings i obertura de reptes entre tots els ordinadors de l'institut.
            </p>

            <form id="form-supabase-config" class="space-y-4">
                <div>
                    <label class="block text-xs font-bold text-slate-300 mb-1">Project URL de Supabase</label>
                    <input id="input-supabase-url" type="text" placeholder="https://teuprojecte.supabase.co" value="${supabaseManager.url || ''}" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-200 focus:border-purple-500 focus:outline-none" />
                </div>

                <div>
                    <label class="block text-xs font-bold text-slate-300 mb-1">Anon / Publishable API Key</label>
                    <input id="input-supabase-key" type="password" placeholder="sb_publishable_... o eyJhbGciOiJIUzI1Ni..." value="${supabaseManager.anonKey || ''}" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-200 focus:border-purple-500 focus:outline-none" />
                </div>

                <div id="supabase-feedback-box" class="hidden text-xs p-3 rounded-xl border"></div>

                <div class="flex items-center gap-3 pt-2">
                    <button id="btn-save-supabase" type="submit" class="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-extrabold text-xs rounded-xl shadow-md transition flex items-center gap-2">
                        <span>Guardar i Connectar</span> ☁️
                    </button>
                    <button type="button" id="btn-clear-supabase" class="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white text-xs font-bold rounded-xl transition">
                        Desconnectar
                    </button>
                </div>
            </form>

            <div class="mt-6 pt-5 border-t border-slate-800">
                <h4 class="text-xs font-black uppercase tracking-wider text-slate-300 mb-2">Gestió de Dades de l'Aula</h4>
                <p class="text-xs text-slate-400 mb-3">Tria com vols gestionar els alumnes que es mostren a les classificacions:</p>
                <div class="flex flex-wrap gap-2.5">
                    <button type="button" id="btn-clean-demo-students" class="px-3.5 py-2 rounded-xl bg-rose-950/40 hover:bg-rose-900/60 border border-rose-800/60 text-rose-300 text-xs font-bold transition flex items-center gap-1.5">
                        🧹 Netejar Alumnes de Prova Locals
                    </button>
                    <button type="button" id="btn-sync-cloud-now" class="px-3.5 py-2 rounded-xl bg-purple-950/80 hover:bg-purple-900 border border-purple-700/60 text-purple-200 text-xs font-bold transition flex items-center gap-1.5">
                        🔄 Sincronitzar amb el Núvol Ara
                    </button>
                </div>
            </div>

            <div class="mt-6 pt-5 border-t border-slate-800 text-xs text-slate-500">
                <p>💡 L'esquema SQL per a crear les taules a Supabase està disponible al fitxer <code class="text-purple-400 font-mono">supabase_schema.sql</code>.</p>
            </div>
        </div>
    `;
}

function renderUsuarisTab() {
    const teacher = state.currentTeacher || state.teachers[0];
    const isAdmin = teacher.id === 'admin' || teacher.rol === 'admin';
    const localDemoCount = state.students.filter(s => /^s-(b|c|e|f|g|a|d|test)-/i.test(s.id || '')).length;

    const teachersRowsHtml = state.teachers.map(t => `
        <tr class="border-b border-slate-800/80 text-xs text-slate-200">
            <td class="px-3 py-2.5 font-bold text-white">${t.icon || '👨‍🏫'} ${t.nom}</td>
            <td class="px-3 py-2.5 font-mono text-cyan-300">${t.username}</td>
            <td class="px-3 py-2.5">
                <span class="px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${t.rol === 'admin' || t.id === 'admin' ? 'bg-amber-950 text-amber-300 border border-amber-700/60' : 'bg-purple-950 text-purple-300 border border-purple-700/60'}">
                    ${t.rol === 'admin' || t.id === 'admin' ? 'Admin' : 'Professor'}
                </span>
            </td>
            <td class="px-3 py-2.5 text-slate-400">${(t.classes || []).join(', ')}</td>
            <td class="px-3 py-2.5 text-right whitespace-nowrap">
                <button data-reset-teacher-id="${t.id}" class="btn-admin-reset-teacher-pass px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-blue-900/70 text-blue-300 border border-slate-700 text-[11px] font-bold transition mr-1">
                    🔑 Canviar clau
                </button>
                ${t.id !== 'admin' && t.id !== teacher.id ? `
                    <button data-del-teacher-id="${t.id}" class="btn-admin-del-teacher px-2 py-1 rounded-lg bg-rose-950/60 hover:bg-rose-800 text-rose-300 hover:text-white border border-rose-800/60 text-[11px] font-bold transition">
                        🗑️
                    </button>
                ` : ''}
            </td>
        </tr>
    `).join('');

    return `
        <div class="space-y-6">
            <!-- 1. Canvi de contrasenya personal del docent -->
            <div class="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl max-w-2xl">
                <h2 class="text-lg font-black text-white mb-1 flex items-center gap-2">
                    <span>🔑</span> Canviar la meua contrasenya (${teacher.username})
                </h2>
                <p class="text-xs text-slate-400 mb-5">
                    Actualitza la teua contrasenya privada d'accés. El canvi es guarda directament a la taula <code class="text-purple-300">professors</code> de Supabase.
                </p>

                <form id="form-change-my-pass" class="space-y-3.5">
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                            <label class="block text-[11px] font-bold text-slate-300 uppercase mb-1">Contrasenya actual</label>
                            <input id="my-pass-current" type="password" required placeholder="••••••••" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100 focus:border-purple-500 focus:outline-none" />
                        </div>
                        <div>
                            <label class="block text-[11px] font-bold text-slate-300 uppercase mb-1">Nova contrasenya</label>
                            <input id="my-pass-new" type="password" required minlength="4" placeholder="Mínim 4 caràcters" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100 focus:border-purple-500 focus:outline-none" />
                        </div>
                        <div>
                            <label class="block text-[11px] font-bold text-slate-300 uppercase mb-1">Repeteix la nova</label>
                            <input id="my-pass-confirm" type="password" required minlength="4" placeholder="Repeteix-la" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100 focus:border-purple-500 focus:outline-none" />
                        </div>
                    </div>
                    <div id="my-pass-feedback" class="hidden text-xs p-2.5 rounded-xl border"></div>
                    <button type="submit" class="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-extrabold text-xs shadow-md transition">
                        Guardar Nova Contrasenya 🔒
                    </button>
                </form>
            </div>

            <!-- 2. Gestió ràpida d'alumnat i neteja de dades demo -->
            <div class="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl">
                <h2 class="text-lg font-black text-white mb-1 flex items-center gap-2">
                    <span>🎒</span> Alumnat i Dades de Prova
                </h2>
                <p class="text-xs text-slate-400 mb-4">
                    Dona d'alta o importa l'alumnat real d'Ítaca/Excel. Per a provar la plataforma com un alumne avançat sense embrutar els rànquings, usa el botó <strong>🧪 Demo Avançat</strong> de la barra superior.
                </p>
                <div class="flex flex-wrap items-center gap-3">
                    <button id="btn-users-add-student" class="px-4 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-600 text-white font-extrabold text-xs shadow transition flex items-center gap-1.5">
                        <span>👤</span> Afegir Alumne Individual
                    </button>
                    <button id="btn-users-bulk-import" class="px-4 py-2.5 rounded-xl bg-indigo-700 hover:bg-indigo-600 text-white font-extrabold text-xs shadow transition flex items-center gap-1.5">
                        <span>📋</span> Importar Llistat d'Ítaca / Excel
                    </button>
                    <button id="btn-users-push-cloud" class="px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-extrabold text-xs shadow transition flex items-center gap-1.5" title="Puja a Supabase tots els alumnes reals que estiguen guardats en local">
                        <span>⬆️</span> Pujar Alumnes Locals a Supabase
                    </button>
                    ${localDemoCount > 0 ? `
                        <button id="btn-users-clear-demo" class="px-4 py-2.5 rounded-xl bg-rose-950/70 hover:bg-rose-800 text-rose-200 hover:text-white border border-rose-700/60 font-extrabold text-xs transition flex items-center gap-1.5">
                            <span>🧹</span> Eliminar ${localDemoCount} alumnes demo locals
                        </button>
                    ` : `
                        <span class="text-xs font-bold text-emerald-400 bg-emerald-950/50 border border-emerald-700/50 px-3 py-2 rounded-xl">
                            ✓ Sense alumnes ficticis en memòria
                        </span>
                    `}
                </div>
            </div>

            <!-- 3. Gestió de Comptes Docents (Només Administrador) -->
            ${isAdmin ? `
                <div class="bg-slate-900 border border-purple-900/60 rounded-3xl p-6 sm:p-8 shadow-xl">
                    <h2 class="text-lg font-black text-white mb-1 flex items-center gap-2">
                        <span>👨‍🏫</span> Gestió de Comptes Docents (Administrador)
                    </h2>
                    <p class="text-xs text-slate-400 mb-5">
                        Afig nous professors, assigna'ls classes o reinicia les seues contrasenyes a Supabase.
                    </p>

                    <div class="overflow-x-auto mb-6 border border-slate-800 rounded-2xl">
                        <table class="w-full text-left border-collapse">
                            <thead>
                                <tr class="bg-slate-950 border-b border-slate-800 text-[11px] uppercase text-slate-400">
                                    <th class="px-3 py-2.5">Nom</th>
                                    <th class="px-3 py-2.5">Usuari</th>
                                    <th class="px-3 py-2.5">Rol</th>
                                    <th class="px-3 py-2.5">Classes</th>
                                    <th class="px-3 py-2.5 text-right">Accions</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${teachersRowsHtml}
                            </tbody>
                        </table>
                    </div>

                    <form id="form-add-teacher" class="p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-4">
                        <h3 class="text-sm font-black text-purple-300">➕ Afegir Nou Professor</h3>
                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                            <div>
                                <label class="block text-[11px] font-bold text-slate-400 uppercase mb-1">Nom visible</label>
                                <input id="new-teacher-nom" type="text" required placeholder="Ex: Maria López" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100" />
                            </div>
                            <div>
                                <label class="block text-[11px] font-bold text-slate-400 uppercase mb-1">Usuari d'accés</label>
                                <input id="new-teacher-user" type="text" required placeholder="Ex: maria" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-cyan-300" />
                            </div>
                            <div>
                                <label class="block text-[11px] font-bold text-slate-400 uppercase mb-1">Contrasenya inicial</label>
                                <input id="new-teacher-pass" type="text" required minlength="4" placeholder="Mínim 4 caràcters" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-amber-300" />
                            </div>
                            <div>
                                <label class="block text-[11px] font-bold text-slate-400 uppercase mb-1">Rol</label>
                                <select id="new-teacher-rol" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200">
                                    <option value="professor">Professor</option>
                                    <option value="admin">Administrador</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <span class="block text-[11px] font-bold text-slate-400 uppercase mb-1.5">Classes assignades:</span>
                            <div class="flex flex-wrap gap-3 text-xs text-slate-200">
                                ${state.classes.map(c => `
                                    <label class="flex items-center gap-1.5 bg-slate-900 border border-slate-700 px-3 py-1.5 rounded-xl cursor-pointer">
                                        <input type="checkbox" name="new-teacher-classes" value="${c.id}" checked class="rounded bg-slate-800 border-slate-600 text-purple-500" />
                                        <span class="font-bold">${c.nom} (${c.id})</span>
                                    </label>
                                `).join('')}
                            </div>
                        </div>

                        <div id="add-teacher-feedback" class="hidden text-xs p-2.5 rounded-xl border"></div>

                        <button type="submit" class="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-xs shadow transition">
                            Crear Compte Docent ✓
                        </button>
                    </form>
                </div>
            ` : ''}
        </div>
    `;
}

function renderInsigniesTab() {
    const inactiveBadges = state.getInactiveBadges ? state.getInactiveBadges() : [];
    const totalBadges = INSIGNIES.length;
    const inactivesCount = inactiveBadges.length;
    const activesCount = totalBadges - inactivesCount;

    // Comptadors per categoria
    const countBlocs = INSIGNIES.filter(b => b.categoria === 'PRO' || b.categoria === 'SUPERAT').length;
    const countActivitats = INSIGNIES.filter(b => b.categoria === 'ACTIVITAT').length;
    const countEspecials = INSIGNIES.filter(b => b.categoria === 'ESPECIAL').length;
    const countMecanografia = INSIGNIES.filter(b => b.categoria === 'MECANOGRAFIA').length;
    const countKahoots = INSIGNIES.filter(b => b.categoria && b.categoria.startsWith('KAHOOT')).length;
    const countPlati = INSIGNIES.filter(b => b.categoria === 'PLATINUM').length;
    const countPenals = INSIGNIES.filter(b => b.categoria === 'PENALITZACIO').length;
    const countInactives = INSIGNIES.filter(b => inactiveBadges.includes(b.id)).length;

    // Filtre per text i per categoria
    const q = (insigniaSearchQuery || '').toLowerCase().trim();
    const filtered = INSIGNIES.filter(b => {
        // Filtre categoria
        if (insigniaFilterCat === 'BLOCS' && b.categoria !== 'PRO' && b.categoria !== 'SUPERAT') return false;
        if (insigniaFilterCat === 'ACTIVITATS' && b.categoria !== 'ACTIVITAT') return false;
        if (insigniaFilterCat === 'ESPECIALS' && b.categoria !== 'ESPECIAL') return false;
        if (insigniaFilterCat === 'MECANOGRAFIA' && b.categoria !== 'MECANOGRAFIA') return false;
        if (insigniaFilterCat === 'KAHOOT' && (!b.categoria || !b.categoria.startsWith('KAHOOT'))) return false;
        if (insigniaFilterCat === 'PLATINUM' && b.categoria !== 'PLATINUM') return false;
        if (insigniaFilterCat === 'PENALITZACIO' && b.categoria !== 'PENALITZACIO') return false;
        if (insigniaFilterCat === 'INACTIVES' && !inactiveBadges.includes(b.id)) return false;

        // Filtre cerca
        if (q) {
            const idMatch = (b.id || '').toLowerCase().includes(q);
            const nomMatch = (b.nom || '').toLowerCase().includes(q);
            const descMatch = (b.descripcio || '').toLowerCase().includes(q);
            if (!idMatch && !nomMatch && !descMatch) return false;
        }
        return true;
    });

    const teacherClasses = state.getTeacherClasses();
    const teacherClassIds = state.getTeacherClassIds();
    const allTeacherStudents = state.students.filter(s => teacherClassIds.includes(s.classeId));

    // Filtrar alumnes segons la classe i grup seleccionats a la pestanya d'insígnies
    let classScopedStudents = selectedClasseForInsignies === 'TOTES_MEUES'
        ? allTeacherStudents
        : allTeacherStudents.filter(s => s.classeId === selectedClasseForInsignies);

    const availableGrupsInsignies = [...new Set(classScopedStudents.map(s => s.grupId).filter(Boolean))].sort();
    if (selectedGrupForInsignies !== 'TOTS' && !availableGrupsInsignies.includes(selectedGrupForInsignies)) {
        selectedGrupForInsignies = 'TOTS';
    }

    const teacherStudents = selectedGrupForInsignies === 'TOTS'
        ? classScopedStudents
        : classScopedStudents.filter(s => s.grupId === selectedGrupForInsignies);

    const scopeLabel = selectedGrupForInsignies !== 'TOTS'
        ? `Grup 1r ${selectedGrupForInsignies.replace('1', '')} (${selectedClasseForInsignies})`
        : (selectedClasseForInsignies === 'TOTES_MEUES' ? 'Totes les meues classes' : `Classe ${selectedClasseForInsignies}`);

    const cardsHtml = filtered.map(b => {
        const isActive = !inactiveBadges.includes(b.id);
        const catStyle = CATEGORIES_INSIGNIA[b.categoria] || CATEGORIES_INSIGNIA.ACTIVITAT;
        const icon = catStyle.icon || '🎖️';
        const isPlat = b.categoria === 'PLATINUM';
        const isPenal = b.categoria === 'PENALITZACIO';
        const isKahootNonGold = b.categoria && b.categoria.startsWith('KAHOOT') && b.id !== 'KHT_01';
        const countsForPlati = isActive && !isPlat && !isPenal && !isKahootNonGold;

        const holdersCount = teacherStudents.filter(s => state.getStudentBadges(s.id).includes(b.id)).length;

        let statusFooterText = '';
        if (!isActive) {
            statusFooterText = '⚠️ Amagada (exclosa de la Vitrina i del recompte)';
        } else if (isPenal) {
            statusFooterText = '📋 Registre de Convivència (no compta per al Platí)';
        } else if (isPlat) {
            statusFooterText = '💎 Trofeu final automàtic en assolir tots els mèrits actius';
        } else if (isKahootNonGold) {
            statusFooterText = '🏆 Visible a la Vitrina (no obligatòria per al Platí)';
        } else {
            statusFooterText = 'Visible a la Vitrina i compta per al Platí';
        }

        return `
            <div data-card-badge-id="${b.id}" class="card-open-badge-holders relative p-4 rounded-2xl border transition-all duration-300 flex flex-col justify-between cursor-pointer hover:border-purple-500/60 ${isActive ? 'bg-slate-900/90 border-slate-700/80 shadow-md' : 'bg-slate-950/60 border-amber-900/40 opacity-75'}" title="Clica per veure els alumnes que tenen esta insígnia">
                <div>
                    <!-- Capçalera targeta: Imatge + Codi + Categoria + Estat -->
                    <div class="flex items-start justify-between gap-3 mb-3">
                        <div class="flex items-center gap-3">
                            <div class="w-14 h-14 rounded-xl bg-slate-950 border border-slate-800 p-1 flex items-center justify-center flex-shrink-0 relative overflow-hidden">
                                <img src="${b.imatge}" alt="${b.nom}" class="w-full h-full object-contain ${!isActive ? 'grayscale opacity-50' : ''}" onerror="this.src='assets/insignies/Ins_Esp_01_Benvingut.jpg'" />
                                ${!isActive ? `<div class="absolute inset-0 bg-slate-950/60 flex items-center justify-center text-xs">🔒</div>` : ''}
                            </div>
                            <div>
                                <span class="font-mono text-[10px] text-slate-400 block">${b.id}</span>
                                <h4 class="text-sm font-black text-white leading-tight ${isPlat ? 'text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-indigo-300' : ''}">${b.nom}</h4>
                                <span class="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full mt-1 border ${catStyle.badgePill}">
                                    <span>${icon}</span> ${catStyle.nom}
                                </span>
                            </div>
                        </div>

                        <!-- Indicador d'estat -->
                        <div>
                            ${isActive ? `
                                <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-black bg-emerald-950 border border-emerald-500/40 text-emerald-300">
                                    <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> Activa
                                </span>
                            ` : `
                                <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-black bg-slate-800 border border-slate-700 text-slate-400">
                                    ⚪ Amagada
                                </span>
                            `}
                        </div>
                    </div>

                    <!-- Recompenses, Valors i Recompte d'alumnes -->
                    <div class="flex flex-wrap items-center gap-2 mb-2.5 text-xs font-bold">
                        <span class="px-2 py-0.5 rounded-md ${b.punts > 0 ? 'bg-amber-950/60 border border-amber-600/40 text-amber-300' : (b.punts < 0 ? 'bg-rose-950/60 border border-rose-600/40 text-rose-300' : 'bg-slate-800 text-slate-400')}">
                            ${b.punts > 0 ? `+${b.punts} XP` : (b.punts < 0 ? `${b.punts} XP` : '0 XP')}
                        </span>
                        ${b.monedes > 0 ? `
                            <span class="px-2 py-0.5 rounded-md bg-yellow-950/60 border border-yellow-500/40 text-yellow-300 flex items-center gap-1 font-black">
                                🪙 +${b.monedes} ${b.monedes === 1 ? 'Moneda' : 'Monedes'}
                            </span>
                        ` : ''}
                        <span class="px-2 py-0.5 rounded-md ${teacherStudents.length > 0 && holdersCount === teacherStudents.length ? 'bg-emerald-950/90 border border-emerald-500/70 text-emerald-300 shadow-sm shadow-emerald-950/50' : (holdersCount > 0 ? 'bg-indigo-950/80 border border-indigo-500/50 text-indigo-200' : 'bg-slate-800/80 border border-slate-700 text-slate-400')} flex items-center gap-1 font-black" title="Alumnes amb esta insígnia dins de ${scopeLabel}">
                            <span>${teacherStudents.length > 0 && holdersCount === teacherStudents.length ? '✓' : '👥'}</span> ${holdersCount} / ${teacherStudents.length}
                        </span>
                        ${isPlat ? `
                            <span class="px-2 py-0.5 rounded-md bg-cyan-950 border border-cyan-400/40 text-cyan-300 text-[10px] font-black">
                                💎 Trofeu 100%
                            </span>
                        ` : ''}
                    </div>

                    <!-- Descripció -->
                    <p class="text-xs text-slate-300 leading-relaxed bg-slate-950/50 p-2.5 rounded-xl border border-slate-800/80 mb-3 line-clamp-3" title="${b.descripcio || ''}">
                        ${b.descripcio || 'Sense descripció'}
                    </p>
                </div>

                <!-- Botó d'acció toggle -->
                <div class="pt-2 border-t border-slate-800 flex items-center justify-between gap-2 mt-auto">
                    <span class="text-[10px] ${!isActive ? 'text-amber-400 font-semibold' : (countsForPlati ? 'text-slate-400' : 'text-slate-500')}">
                        ${statusFooterText}
                    </span>
                    <button type="button" data-toggle-insignia="${b.id}" class="btn-toggle-insignia px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${isActive ? 'bg-slate-800 hover:bg-rose-900/40 text-slate-300 hover:text-rose-200 border border-slate-700 hover:border-rose-500/50' : 'bg-emerald-600 hover:bg-emerald-500 text-white border border-emerald-400 shadow-md shadow-emerald-950/50'}">
                        ${isActive ? '⚪ Amagar' : '🟢 Activar'}
                    </button>
                </div>
            </div>
        `;
    }).join('');

    return `
        <div class="space-y-6 animate-fade-in">
            <!-- Capçalera i KPIs de la Pestanya d'Insígnies -->
            <div class="p-6 rounded-3xl bg-gradient-to-r from-indigo-950/60 via-slate-900 to-purple-950/40 border border-slate-800 shadow-xl">
                <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
                    <div>
                        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950 border border-purple-500/40 text-purple-300 text-xs font-black uppercase mb-2">
                            <span>🏅</span> Gestió del Catàleg Oficial
                        </div>
                        <h2 class="text-xl sm:text-2xl font-black text-white">Configuració d'Insígnies Actives i Amagades</h2>
                        <p class="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
                            Controla quines insígnies estan actives al curs. Pots amagar temporalment insígnies condicionades a activitats externes (com <strong class="text-white">«ESP - Visitant TIC»</strong> si no es fa l'excursió) perquè no perjudiquen el recompte ni impedisquen assolir la <strong class="text-cyan-300">Insígnia Platí (100%)</strong>.
                        </p>
                    </div>

                    <!-- Botó de Sincronització Núvol -->
                    <button id="btn-sync-insignies-cloud" class="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-extrabold text-xs shadow-lg transition flex items-center gap-2 flex-shrink-0">
                        <span>☁️</span> Sincronitzar amb Núvol
                    </button>
                </div>

                <!-- 3 KPIs Resum -->
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div class="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl flex items-center gap-3">
                        <div class="w-12 h-12 rounded-xl bg-purple-950 border border-purple-600/40 flex items-center justify-center text-2xl">
                            🎖️
                        </div>
                        <div>
                            <span class="text-[11px] font-black uppercase text-slate-400">Total Catàleg</span>
                            <div class="text-2xl font-black text-white">${totalBadges}</div>
                            <span class="text-[10px] text-slate-400">Insígnies definides</span>
                        </div>
                    </div>

                    <div class="bg-slate-900/90 border border-emerald-500/30 p-4 rounded-2xl flex items-center gap-3">
                        <div class="w-12 h-12 rounded-xl bg-emerald-950 border border-emerald-500/50 flex items-center justify-center text-2xl">
                            🟢
                        </div>
                        <div>
                            <span class="text-[11px] font-black uppercase text-emerald-400">Insígnies Actives</span>
                            <div class="text-2xl font-black text-emerald-300">${activesCount}</div>
                            <span class="text-[10px] text-slate-400">Visibles a la Vitrina de l'alumnat</span>
                        </div>
                    </div>

                    <div class="bg-slate-900/90 border border-amber-500/30 p-4 rounded-2xl flex items-center gap-3">
                        <div class="w-12 h-12 rounded-xl bg-amber-950 border border-amber-500/50 flex items-center justify-center text-2xl">
                            ⚪
                        </div>
                        <div>
                            <span class="text-[11px] font-black uppercase text-amber-400">Amagades / Inactives</span>
                            <div class="text-2xl font-black text-amber-300">${inactivesCount}</div>
                            <span class="text-[10px] text-slate-400">Excloses del recompte</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Filtre per Classe i Grup (per veure recomptes i alumnes filtrats) -->
            <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 bg-slate-900/90 p-3.5 rounded-2xl border border-indigo-500/30">
                <div class="flex flex-wrap items-center gap-2">
                    <span class="text-[11px] font-black uppercase tracking-wider text-indigo-300 mr-1">🏫 Classe:</span>
                    ${teacherClasses.map(c => `
                        <button type="button" data-ins-classe="${c.id}" class="btn-sel-insignies-classe inline-flex items-center justify-center h-8 px-3 rounded-xl text-xs font-black whitespace-nowrap transition cursor-pointer ${selectedClasseForInsignies === c.id ? 'bg-indigo-600 text-white shadow' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                            ${c.id}
                        </button>
                    `).join('')}
                    ${teacherClasses.length > 1 ? `
                        <button type="button" data-ins-classe="TOTES_MEUES" class="btn-sel-insignies-classe inline-flex items-center justify-center h-8 px-3 rounded-xl text-xs font-black whitespace-nowrap transition cursor-pointer ${selectedClasseForInsignies === 'TOTES_MEUES' ? 'bg-indigo-600 text-white shadow' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                            👥 Totes
                        </button>
                    ` : ''}

                    <span class="hidden sm:inline text-slate-700 mx-1">|</span>
                    <span class="text-[11px] font-black uppercase tracking-wider text-slate-400 mr-1">Grup:</span>
                    <button type="button" data-ins-grup="TOTS" class="btn-sel-insignies-grup inline-flex items-center justify-center h-8 px-3 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${selectedGrupForInsignies === 'TOTS' ? 'bg-purple-600 text-white shadow' : 'bg-slate-800 text-slate-400 hover:text-white'}">
                        Tots
                    </button>
                    ${availableGrupsInsignies.map(g => `
                        <button type="button" data-ins-grup="${g}" class="btn-sel-insignies-grup inline-flex items-center justify-center h-8 px-3 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${selectedGrupForInsignies === g ? 'bg-purple-600 text-white shadow' : 'bg-slate-800 text-slate-400 hover:text-white'}">
                            1r ${g.replace('1', '')}
                        </button>
                    `).join('')}
                </div>
                <span class="text-[11px] text-slate-400 font-semibold whitespace-nowrap">
                    👥 <strong class="text-indigo-200">${scopeLabel}</strong> (${teacherStudents.length} ${teacherStudents.length === 1 ? 'alumne' : 'alumnes'}) • Clica una insígnia per veure qui la té
                </span>
            </div>

            <!-- Barra de Filtres i Cerca -->
            <div class="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-2 bg-slate-900/80 p-2.5 rounded-2xl border border-slate-800">
                <!-- Filtres per Categoria (1 sola línia i mateixa altura) -->
                <div class="flex flex-wrap lg:flex-nowrap items-center gap-1">
                    <button type="button" data-cat="ALL" class="btn-filter-insignies-cat inline-flex items-center justify-center gap-1 h-8 px-2 rounded-xl text-[11px] font-black whitespace-nowrap border transition cursor-pointer ${insigniaFilterCat === 'ALL' ? 'bg-purple-600 text-white border-purple-400/70 shadow' : 'bg-slate-800 text-slate-300 border-slate-700/60 hover:bg-slate-700'}">
                        Totes (${totalBadges})
                    </button>
                    <button type="button" data-cat="PLATINUM" class="btn-filter-insignies-cat inline-flex items-center justify-center gap-1 h-8 px-2 rounded-xl text-[11px] font-black whitespace-nowrap border transition cursor-pointer ${insigniaFilterCat === 'PLATINUM' ? 'bg-cyan-600 text-white border-cyan-400 shadow' : 'bg-slate-800 text-cyan-300 border-slate-700/60 hover:bg-slate-700'}">
                        💎 Platí (${countPlati})
                    </button>
                    <button type="button" data-cat="BLOCS" class="btn-filter-insignies-cat inline-flex items-center justify-center gap-1 h-8 px-2 rounded-xl text-[11px] font-black whitespace-nowrap border transition cursor-pointer ${insigniaFilterCat === 'BLOCS' ? 'bg-amber-600 text-white border-amber-400/70 shadow' : 'bg-slate-800 text-slate-300 border-slate-700/60 hover:bg-slate-700'}">
                        🥇 Blocs (${countBlocs})
                    </button>
                    <button type="button" data-cat="ACTIVITATS" class="btn-filter-insignies-cat inline-flex items-center justify-center gap-1 h-8 px-2 rounded-xl text-[11px] font-black whitespace-nowrap border transition cursor-pointer ${insigniaFilterCat === 'ACTIVITATS' ? 'bg-blue-600 text-white border-blue-400/70 shadow' : 'bg-slate-800 text-slate-300 border-slate-700/60 hover:bg-slate-700'}">
                        🔵 Reptes (${countActivitats})
                    </button>
                    <button type="button" data-cat="ESPECIALS" class="btn-filter-insignies-cat inline-flex items-center justify-center gap-1 h-8 px-2 rounded-xl text-[11px] font-black whitespace-nowrap border transition cursor-pointer ${insigniaFilterCat === 'ESPECIALS' ? 'bg-purple-600 text-white border-purple-400/70 shadow' : 'bg-slate-800 text-slate-300 border-slate-700/60 hover:bg-slate-700'}">
                        🟣 Especials (${countEspecials})
                    </button>
                    <button type="button" data-cat="MECANOGRAFIA" class="btn-filter-insignies-cat inline-flex items-center justify-center gap-1 h-8 px-2 rounded-xl text-[11px] font-black whitespace-nowrap border transition cursor-pointer ${insigniaFilterCat === 'MECANOGRAFIA' ? 'bg-orange-600 text-white border-orange-400/70 shadow' : 'bg-slate-800 text-slate-300 border-slate-700/60 hover:bg-slate-700'}">
                        ⌨️ Meca (${countMecanografia})
                    </button>
                    <button type="button" data-cat="KAHOOT" class="btn-filter-insignies-cat inline-flex items-center justify-center gap-1 h-8 px-2 rounded-xl text-[11px] font-black whitespace-nowrap border transition cursor-pointer ${insigniaFilterCat === 'KAHOOT' ? 'bg-yellow-600 text-white border-yellow-400/70 shadow' : 'bg-slate-800 text-slate-300 border-slate-700/60 hover:bg-slate-700'}">
                        🏆 Kahoots (${countKahoots})
                    </button>
                    <button type="button" data-cat="PENALITZACIO" class="btn-filter-insignies-cat inline-flex items-center justify-center gap-1 h-8 px-2 rounded-xl text-[11px] font-black whitespace-nowrap border transition cursor-pointer ${insigniaFilterCat === 'PENALITZACIO' ? 'bg-rose-600 text-white border-rose-400/70 shadow' : 'bg-slate-800 text-slate-300 border-slate-700/60 hover:bg-slate-700'}">
                        🔴 Negatives (${countPenals})
                    </button>
                    <button type="button" data-cat="INACTIVES" class="btn-filter-insignies-cat inline-flex items-center justify-center gap-1 h-8 px-2 rounded-xl text-[11px] font-black whitespace-nowrap border transition cursor-pointer ${insigniaFilterCat === 'INACTIVES' ? 'bg-slate-600 text-white border-amber-400/80 shadow' : 'bg-slate-800 text-amber-300 border-slate-700/60 hover:bg-slate-700'}">
                        🙈 Inactives (${countInactives})
                    </button>
                </div>

                <!-- Input Buscar compacte -->
                <div class="relative lg:w-32 flex-shrink-0">
                    <input id="input-search-insignies" type="text" value="${insigniaSearchQuery}" placeholder="Buscar..." class="w-full h-8 bg-slate-950 border border-slate-700 rounded-xl pr-2 pl-7 text-[11px] text-white placeholder-slate-500 focus:outline-none focus:border-purple-500" />
                    <span class="absolute left-2 top-2 text-slate-500 text-[11px]">🔍</span>
                </div>
            </div>

            <!-- Graella de Targetes d'Insígnies -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                ${cardsHtml.length > 0 ? cardsHtml : `
                    <div class="col-span-full text-center py-12 text-slate-500 text-sm">
                        No s'ha trobat cap insígnia amb els criteris seleccionats.
                    </div>
                `}
            </div>
        </div>
    `;
}

function setupTabEvents() {
    // Control de classe a la pestanya de control
    document.querySelectorAll('.btn-sel-control-classe').forEach(btn => {
        btn.addEventListener('click', () => {
            const val = btn.getAttribute('data-sel-classe');
            if (val && val !== 'TOTES_MEUES') {
                state.setActiveTeacherClasseId(val);
                syncAdminTabsToClasse(val);
            } else {
                selectedClasseForControl = val;
            }
            sound.playClick();
            renderAdmin();
        });
    });

    // Toggle de cada repte
    document.querySelectorAll('.btn-toggle-repte-status').forEach(btn => {
        btn.addEventListener('click', () => {
            const repteId = btn.getAttribute('data-repte-id');
            state.toggleRepteForClass(selectedClasseForControl, repteId);
            renderAdmin();
        });
    });

    // Control de desbloqueig de nivells de mecanografia (respectant la classe seleccionada o totes)
    document.querySelectorAll('.btn-set-meca-level').forEach(btn => {
        btn.addEventListener('click', () => {
            const raw = parseInt(btn.getAttribute('data-meca-set'), 10);
            const lvl = isNaN(raw) ? 0 : raw;
            state.setMecaMaxUnlockedLevel(lvl, selectedClasseForControl);
            sound.playSuccess();
            renderAdmin();
        });
    });

    document.getElementById('btn-meca-dec')?.addEventListener('click', () => {
        const cur = state.getClassMecaMaxLevel(selectedClasseForControl);
        if (cur > 0) {
            state.setMecaMaxUnlockedLevel(cur - 1, selectedClasseForControl);
            sound.playClick();
            renderAdmin();
        }
    });

    document.getElementById('btn-meca-inc')?.addEventListener('click', () => {
        const cur = state.getClassMecaMaxLevel(selectedClasseForControl);
        if (cur < 25) {
            state.setMecaMaxUnlockedLevel(cur + 1, selectedClasseForControl);
            sound.playSuccess();
            renderAdmin();
        }
    });

    // Interruptor d'obertura/tancament de la Tenda de CiberCoins
    document.getElementById('btn-toggle-botiga-oberta')?.addEventListener('click', () => {
        const currentlyOpen = state.isBotigaOberta(selectedClasseForControl);
        state.setBotigaOberta(!currentlyOpen, selectedClasseForControl);
        renderAdmin();
    });

    // Botons d'actualització en directe (Matriu de Tasques, Punts, Alumnes i Compres Tenda)
    ['btn-refresh-admin-matriu', 'btn-refresh-admin-notes', 'btn-refresh-admin-alumnes', 'btn-refresh-admin-compres'].forEach(btnId => {
        const refreshBtn = document.getElementById(btnId);
        if (refreshBtn) {
            refreshBtn.addEventListener('click', async () => {
                sound.playClick();
                refreshBtn.disabled = true;
                refreshBtn.innerHTML = '<span>⏳</span> Actualitzant...';
                await state.refreshStudentsFromCloud(true);
                sound.playSuccess();
                renderAdmin();
            });
        }
    });

    // Filtres i accions de la pestanya Compres Tenda
    // Toggle del panell de gestió del Catàleg de Privilegis dins de Compres
    document.getElementById('btn-toggle-cataleg-beneficis')?.addEventListener('click', () => {
        showCatalegBeneficisPanel = !showCatalegBeneficisPanel;
        sound.playClick();
        renderAdmin();
    });

    document.querySelectorAll('.btn-filter-beneficis').forEach(btn => {
        btn.addEventListener('click', () => {
            beneficisFilterState = btn.getAttribute('data-ben-filter') || 'ALL';
            sound.playClick();
            renderAdmin();
        });
    });

    document.querySelectorAll('.btn-toggle-benefici-actiu').forEach(btn => {
        btn.addEventListener('click', async () => {
            const bId = btn.getAttribute('data-toggle-benefici-id');
            if (!bId) return;
            btn.disabled = true;
            sound.playClick();
            const res = await state.toggleBeneficiActiu(bId);
            if (supabaseManager.isCloudActive && !res.cloudOk) {
                alert('⚠️ Canvi aplicat en local, però falta executar la funció SQL «rpc_admin_update_benefici_actiu» a Supabase per guardar-ho al núvol per a tot l\'alumnat.');
            }
            renderAdmin();
        });
    });

    document.querySelectorAll('.btn-sel-compres-classe').forEach(btn => {
        btn.addEventListener('click', () => {
            const val = btn.getAttribute('data-compres-classe');
            selectedClasseForCompres = val;
            if (val && val !== 'TOTES_MEUES') {
                state.setActiveTeacherClasseId(val);
                syncAdminTabsToClasse(val);
            }
            sound.playClick();
            renderAdmin();
        });
    });

    document.querySelectorAll('.btn-sel-compres-estat').forEach(btn => {
        btn.addEventListener('click', () => {
            selectedEstatForCompres = btn.getAttribute('data-compres-estat');
            sound.playClick();
            renderAdmin();
        });
    });

    document.querySelectorAll('.btn-purchase-status').forEach(btn => {
        btn.addEventListener('click', async () => {
            const pId = btn.getAttribute('data-purchase-id');
            const newStatus = btn.getAttribute('data-new-status');
            if (newStatus === 'rebutjat') {
                if (!confirm('Vols rebutjar esta sol·licitud i retornar automàticament les CiberCoins a l\'alumne?')) {
                    return;
                }
            }
            btn.disabled = true;
            await state.actualitzarEstatBenefici(pId, newStatus);
            sound.playSuccess();
            renderAdmin();
        });
    });

    // Filtres i vista de Punts (Auditoria d'XP)
    document.getElementById('sel-notes-classe')?.addEventListener('change', (e) => {
        const val = e.target.value;
        if (val && val !== 'TOTES_MEUES') {
            state.setActiveTeacherClasseId(val);
            syncAdminTabsToClasse(val);
        } else {
            selectedClasseForNotes = val;
            selectedGrupForNotes = 'TOTS';
        }
        renderAdmin();
    });

    document.getElementById('sel-notes-grup')?.addEventListener('change', (e) => {
        selectedGrupForNotes = e.target.value;
        renderAdmin();
    });

    document.querySelectorAll('.btn-notes-view-mode').forEach(btn => {
        btn.addEventListener('click', () => {
            notesViewMode = btn.getAttribute('data-notes-view') || 'origen';
            sound.playClick();
            renderAdmin();
        });
    });

    document.querySelectorAll('.btn-open-xp-audit').forEach(btn => {
        btn.addEventListener('click', () => {
            const sId = btn.getAttribute('data-audit-id');
            if (sId) {
                sound.playClick();
                showStudentPointsAuditModal(sId);
            }
        });
    });

    document.querySelectorAll('.btn-open-web-breakdown').forEach(btn => {
        btn.addEventListener('click', () => {
            const sId = btn.getAttribute('data-web-student-id');
            const bloc = btn.getAttribute('data-web-bloc') || 'TOTS';
            if (sId) {
                sound.playClick();
                showStudentWebPointsModal(sId, bloc);
            }
        });
    });

    document.querySelectorAll('.btn-reconcile-one').forEach(btn => {
        btn.addEventListener('click', () => {
            const sId = btn.getAttribute('data-reconcile-id');
            const st = state.students.find(s => s.id === sId);
            if (!st) return;
            const bd = state.getStudentPointsBreakdown(st);
            if (confirm(`Vols quadrar l'XP de ${st.nomReal || st.alies}?\n\nGuardat actualment: ${bd.guardat} XP\nSuma real dels mèrits: ${bd.calculat} XP\nAjust: ${bd.calculat - bd.guardat > 0 ? '+' : ''}${bd.calculat - bd.guardat} XP`)) {
                state.reconcileStudentPoints(sId);
                sound.playSuccess();
                renderAdmin();
            }
        });
    });

    document.getElementById('btn-reconcile-all-notes')?.addEventListener('click', () => {
        const teacherClassIds = state.getTeacherClassIds();
        let list = state.students.filter(s => teacherClassIds.includes(s.classeId));
        if (selectedClasseForNotes !== 'TOTES_MEUES') list = list.filter(s => s.classeId === selectedClasseForNotes);
        if (selectedGrupForNotes !== 'TOTS') list = list.filter(s => s.grupId === selectedGrupForNotes);
        const toFix = list.filter(s => state.getStudentPointsBreakdown(s).desquadre !== 0);
        if (toFix.length === 0) return;
        const previewLines = toFix.slice(0, 8).map(s => {
            const bd = state.getStudentPointsBreakdown(s);
            return `• ${s.nomReal || s.alies}: ${bd.guardat} → ${bd.calculat} XP`;
        }).join('\n');
        const extra = toFix.length > 8 ? `\n... i ${toFix.length - 8} més.` : '';
        if (confirm(`Vols quadrar automàticament l'XP de ${toFix.length} alumne${toFix.length === 1 ? '' : 's'} a la suma exacta dels seus mèrits?\n\n${previewLines}${extra}`)) {
            const res = state.reconcileStudentsPoints(toFix.map(s => s.id));
            sound.playSuccess();
            alert(`✅ S'han quadrat correctament ${res.updated} alumnes i sincronitzat a Supabase.`);
            renderAdmin();
        }
    });

    // Filtres i cerca de la pestanya Alumnes
    document.getElementById('sel-alumnes-classe')?.addEventListener('change', (e) => {
        const val = e.target.value;
        if (val && val !== 'TOTES_MEUES') {
            state.setActiveTeacherClasseId(val);
            syncAdminTabsToClasse(val);
        } else {
            selectedClasseForAlumnes = val;
            selectedGrupForAlumnes = 'TOTS';
        }
        renderAdmin();
    });

    document.getElementById('sel-alumnes-grup')?.addEventListener('change', (e) => {
        selectedGrupForAlumnes = e.target.value;
        renderAdmin();
    });

    const alumnesSearchInput = document.getElementById('input-search-alumnes');
    if (alumnesSearchInput) {
        alumnesSearchInput.addEventListener('input', (e) => {
            searchQueryAlumnes = e.target.value;
            renderAdmin();
            const reInput = document.getElementById('input-search-alumnes');
            if (reInput) {
                reInput.focus();
                reInput.setSelectionRange(reInput.value.length, reInput.value.length);
            }
        });
    }

    // Esdeveniments de la Matriu de Tasques (Seguiment Curricular)
    document.querySelectorAll('.btn-sel-matriu-classe').forEach(btn => {
        btn.addEventListener('click', () => {
            const val = btn.getAttribute('data-matriu-classe');
            if (val && val !== 'TOTES_MEUES') {
                state.setActiveTeacherClasseId(val);
                syncAdminTabsToClasse(val);
            } else {
                selectedClasseForMatriu = val;
                selectedGrupForMatriu = 'TOTS';
            }
            sound.playClick();
            renderAdmin();
        });
    });

    document.querySelectorAll('.btn-sel-matriu-grup').forEach(btn => {
        btn.addEventListener('click', () => {
            selectedGrupForMatriu = btn.getAttribute('data-matriu-grup');
            sound.playClick();
            renderAdmin();
        });
    });

    const matriuSearchInput = document.getElementById('input-search-matriu');
    if (matriuSearchInput) {
        matriuSearchInput.addEventListener('input', (e) => {
            matriuSearchQuery = e.target.value;
            renderAdmin();
            const reInput = document.getElementById('input-search-matriu');
            if (reInput) {
                reInput.focus();
                reInput.setSelectionRange(reInput.value.length, reInput.value.length);
            }
        });
    }

    document.getElementById('select-matriu-sort')?.addEventListener('change', (e) => {
        matriuSortOrder = e.target.value;
        sound.playClick();
        renderAdmin();
    });

    // Controls del configurador de tasques passades
    document.getElementById('btn-toggle-config-passades')?.addEventListener('click', () => {
        showConfigPassadesModal = !showConfigPassadesModal;
        sound.playClick();
        renderAdmin();
    });

    document.getElementById('btn-close-config-passades')?.addEventListener('click', () => {
        showConfigPassadesModal = false;
        sound.playClick();
        renderAdmin();
    });

    document.querySelectorAll('.btn-quick-passada').forEach(btn => {
        btn.addEventListener('click', () => {
            const act = btn.getAttribute('data-quick-bloc');
            const targetClass = selectedClasseForMatriu !== 'TOTES_MEUES' ? selectedClasseForMatriu : null;
            sound.playClick();
            if (act === 'NONE') {
                state.clearTasquesPassades(targetClass);
            } else if (act === 'RESET_B1' || act === 'B1_AULES') {
                state.resetTasquesPassadesB1Aules(targetClass);
            } else if (act === 'B1_TOT') {
                state.setBlocTasquesPassades('B1', true, targetClass, true);
            } else if (act === 'B2') {
                state.setBlocTasquesPassades('B2', true, targetClass, true);
            } else if (act === 'B3') {
                state.setBlocTasquesPassades('B3', true, targetClass, true);
            }
            renderAdmin();
        });
    });

    document.querySelectorAll('.btn-toggle-task-passada').forEach(btn => {
        btn.addEventListener('click', () => {
            const tId = btn.getAttribute('data-toggle-task-id');
            const targetClass = selectedClasseForMatriu !== 'TOTES_MEUES' ? selectedClasseForMatriu : null;
            if (tId) {
                sound.playClick();
                state.toggleTascaPassada(tId, targetClass);
                renderAdmin();
            }
        });
    });

    document.querySelectorAll('.btn-toggle-opt-passada').forEach(btn => {
        btn.addEventListener('click', () => {
            const optId = btn.getAttribute('data-toggle-opt-id');
            const targetClass = selectedClasseForMatriu !== 'TOTES_MEUES' ? selectedClasseForMatriu : null;
            if (optId) {
                sound.playClick();
                state.toggleOptionalTaskPassada(optId, targetClass);
                renderAdmin();
            }
        });
    });

    // Busca en temps real a la taula de notes
    const searchInput = document.getElementById('input-search-notes');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQueryNotes = e.target.value;
            renderAdmin();
            // Mantindre el focus al final del text
            const reInput = document.getElementById('input-search-notes');
            if (reInput) {
                reInput.focus();
                reInput.setSelectionRange(reInput.value.length, reInput.value.length);
            }
        });
    }

    // Edició inline directa dels punts d'Aules
    document.querySelectorAll('.input-inline-aules').forEach(input => {
        const saveVal = () => {
            const sId = input.getAttribute('data-student-id');
            const newVal = input.value;
            state.updateStudentPuntsAules(sId, newVal);
            sound.playClick();
            renderAdmin();
        };
        input.addEventListener('change', saveVal);
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                saveVal();
            }
        });
    });

    // Gestió d'insígnies manuals per a un alumne
    document.querySelectorAll('.btn-manage-badges').forEach(btn => {
        btn.addEventListener('click', () => {
            const sId = btn.getAttribute('data-student-id');
            showManageBadgesModal(sId);
        });
    });

    // Editar un alumne des de la fila de la taula
    document.querySelectorAll('.btn-edit-student-row').forEach(btn => {
        btn.addEventListener('click', () => {
            const sId = btn.getAttribute('data-student-id');
            window.dispatchEvent(new CustomEvent('open-edit-student-modal', { detail: { studentId: sId } }));
        });
    });

    // Previsualització directa d'un alumne des de la fila de la taula
    document.querySelectorAll('.btn-preview-student-row').forEach(btn => {
        btn.addEventListener('click', () => {
            const sId = btn.getAttribute('data-student-id');
            state.startPreviewMode(sId);
        });
    });

    // Selector superior de previsualització
    document.getElementById('sel-preview-student')?.addEventListener('change', (e) => {
        const sId = e.target.value;
        if (sId) {
            state.startPreviewMode(sId);
        }
    });

    // Botó de simulació virtual avançada (no apareix mai als rànquings)
    document.getElementById('btn-preview-virtual-demo')?.addEventListener('click', () => {
        state.startPreviewMode('__VIRTUAL_DEMO__', activePreviewClasseId);
    });

    // Pestanya Usuaris i Accés: Canvi de contrasenya personal
    document.getElementById('form-change-my-pass')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const curPass = document.getElementById('my-pass-current').value;
        const newPass = document.getElementById('my-pass-new').value;
        const confirmPass = document.getElementById('my-pass-confirm').value;
        const fb = document.getElementById('my-pass-feedback');

        const showFb = (msg, ok) => {
            if (!fb) return;
            fb.className = `text-xs p-2.5 rounded-xl border ${ok ? 'bg-emerald-950/60 border-emerald-700 text-emerald-300' : 'bg-rose-950/60 border-rose-700 text-rose-300'}`;
            fb.textContent = msg;
            fb.classList.remove('hidden');
        };

        if (newPass !== confirmPass) {
            showFb('Les dos noves contrasenyes no coincideixen.', false);
            sound.playError();
            return;
        }

        const res = await state.changeTeacherPassword(state.currentTeacher.id, curPass, newPass);
        if (res.ok) {
            showFb('✅ Contrasenya actualitzada i guardada correctament!', true);
            sound.playSuccess();
            e.target.reset();
        } else {
            showFb(res.error || 'Error canviant la contrasenya.', false);
            sound.playError();
        }
    });

    // Pestanya Usuaris i Accés: Botons d'alumnat i neteja demo
    document.getElementById('btn-users-add-student')?.addEventListener('click', () => {
        window.dispatchEvent(new CustomEvent('open-add-student-modal', { detail: { classeId: activePreviewClasseId } }));
    });
    document.getElementById('btn-users-bulk-import')?.addEventListener('click', () => {
        window.dispatchEvent(new CustomEvent('open-bulk-import-modal', { detail: { classeId: activePreviewClasseId } }));
    });
    document.getElementById('btn-users-clear-demo')?.addEventListener('click', () => {
        if (confirm('Vols eliminar tots els alumnes ficticis de prova de la memòria local per a deixar només el teu alumnat real?')) {
            const n = state.clearLocalDemoStudents();
            sound.playSuccess();
            alert(`✅ S'han eliminat ${n} alumnes de prova locals. Recorda que sempre pots usar «🧪 Demo Avançat» per a provar sense embrutar els rànquings!`);
            renderAdmin();
        }
    });

    // Pestanya Usuaris i Accés: Gestió de comptes docents (Admin)
    document.querySelectorAll('.btn-admin-reset-teacher-pass').forEach(btn => {
        btn.addEventListener('click', async () => {
            const tId = btn.getAttribute('data-reset-teacher-id');
            const newPass = prompt(`Introdueix la nova contrasenya per a l'usuari docent "${tId}" (mínim 4 caràcters):`);
            if (!newPass) return;
            const res = await state.changeTeacherPassword(tId, '', newPass, true);
            if (res.ok) {
                sound.playSuccess();
                alert(`✅ Contrasenya de "${tId}" actualitzada a Supabase!`);
            } else {
                sound.playError();
                alert(res.error || 'Error actualitzant contrasenya.');
            }
        });
    });

    document.querySelectorAll('.btn-admin-del-teacher').forEach(btn => {
        btn.addEventListener('click', async () => {
            const tId = btn.getAttribute('data-del-teacher-id');
            if (!confirm(`Segur que vols desactivar el compte docent "${tId}"?`)) return;
            const res = await state.deactivateTeacher(tId);
            if (res.ok) {
                sound.playClick();
                renderAdmin();
            } else {
                alert(res.error || 'No s\'ha pogut desactivar.');
            }
        });
    });

    document.getElementById('form-add-teacher')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const nom = document.getElementById('new-teacher-nom').value;
        const username = document.getElementById('new-teacher-user').value;
        const password = document.getElementById('new-teacher-pass').value;
        const rol = document.getElementById('new-teacher-rol').value;
        const classes = Array.from(document.querySelectorAll('input[name="new-teacher-classes"]:checked')).map(cb => cb.value);
        const fb = document.getElementById('add-teacher-feedback');

        const res = await state.addOrUpdateTeacher({ username, nom, password, rol, classes });
        if (res.ok) {
            sound.playSuccess();
            if (fb) {
                fb.className = 'text-xs p-2.5 rounded-xl border bg-emerald-950/60 border-emerald-700 text-emerald-300';
                fb.textContent = `✅ Compte docent "${res.teacher.username}" creat i guardat a Supabase!`;
                fb.classList.remove('hidden');
            }
            setTimeout(() => renderAdmin(), 700);
        } else {
            sound.playError();
            if (fb) {
                fb.className = 'text-xs p-2.5 rounded-xl border bg-rose-950/60 border-rose-700 text-rose-300';
                fb.textContent = res.error || 'Error creant el compte.';
                fb.classList.remove('hidden');
            }
        }
    });

    // Botons d'afegir i importar alumne
    document.getElementById('btn-admin-add-student')?.addEventListener('click', () => {
        window.dispatchEvent(new CustomEvent('open-add-student-modal', {
            detail: { classeId: activePreviewClasseId }
        }));
    });

    document.getElementById('btn-admin-bulk-import')?.addEventListener('click', () => {
        window.dispatchEvent(new CustomEvent('open-bulk-import-modal', {
            detail: { classeId: activePreviewClasseId }
        }));
    });

    // Assignar Insígnies en Bloc
    document.getElementById('btn-admin-bulk-badge')?.addEventListener('click', () => {
        showBulkBadgeModal(activePreviewClasseId);
    });

    // Importar Punts d'Aules
    document.getElementById('btn-admin-import-aules')?.addEventListener('click', () => {
        showImportPuntsAulesModal();
    });

    // Exportar a CSV
    document.getElementById('btn-export-csv')?.addEventListener('click', () => {
        exportToCSV();
    });

    // Supabase
    document.getElementById('form-supabase-config')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = document.getElementById('btn-save-supabase');
        const feedbackBox = document.getElementById('supabase-feedback-box');
        
        const setFeedback = (msg, type) => {
            if (!feedbackBox) return;
            feedbackBox.classList.remove('hidden', 'bg-emerald-950/70', 'border-emerald-600', 'text-emerald-300', 'bg-rose-950/70', 'border-rose-600', 'text-rose-300', 'bg-amber-950/70', 'border-amber-600', 'text-amber-300');
            if (type === 'success') {
                feedbackBox.classList.add('bg-emerald-950/70', 'border-emerald-600', 'text-emerald-300');
            } else if (type === 'warning') {
                feedbackBox.classList.add('bg-amber-950/70', 'border-amber-600', 'text-amber-300');
            } else {
                feedbackBox.classList.add('bg-rose-950/70', 'border-rose-600', 'text-rose-300');
            }
            feedbackBox.innerHTML = msg;
        };

        const urlInput = document.getElementById('input-supabase-url');
        const keyInput = document.getElementById('input-supabase-key');
        const url = (urlInput ? urlInput.value : '').trim();
        const key = (keyInput ? keyInput.value : '').trim();

        if (!url || !key) {
            setFeedback('⚠️ Has d\'omplir tant la URL del projecte com la clau Publishable Key.', 'warning');
            return;
        }

        if (btn) {
            btn.disabled = true;
            btn.innerHTML = '⏳ Connectant i verificant...';
        }

        try {
            const connected = supabaseManager.setCredentials(url, key);
            if (!connected) {
                setFeedback('⚠️ No s\'ha pogut inicialitzar Supabase. Comprova el format de la URL (ex: https://xxx.supabase.co).', 'error');
                if (btn) {
                    btn.disabled = false;
                    btn.innerHTML = 'Guardar i Connectar ☁️';
                }
                return;
            }

            setFeedback('🔄 Verificant connexió amb les taules de Supabase...', 'warning');
            const test = await supabaseManager.testConnection();

            if (test.ok) {
                await state.syncWithCloud();
                sound.playSuccess();
                setFeedback('✅ <strong>Connectat amb èxit!</strong> Les dades de l\'aula i els alumnes s\'han sincronitzat amb el núvol.', 'success');
                setTimeout(() => renderAdmin(), 1200);
            } else {
                sound.playError();
                setFeedback(`❌ <strong>Error de connexió:</strong> ${test.error}`, 'error');
                if (btn) {
                    btn.disabled = false;
                    btn.innerHTML = 'Guardar i Connectar ☁️';
                }
            }
        } catch(err) {
            console.error(err);
            sound.playError();
            setFeedback(`❌ Error inesperat: ${err.message || err}`, 'error');
            if (btn) {
                btn.disabled = false;
                btn.innerHTML = 'Guardar i Connectar ☁️';
            }
        }
    });

    document.getElementById('btn-clear-supabase')?.addEventListener('click', () => {
        supabaseManager.clearCredentials();
        sound.playClick();
        renderAdmin();
    });

    document.getElementById('btn-clean-demo-students')?.addEventListener('click', async () => {
        if (confirm('Vols esborrar els alumnes de prova ficticis de la memòria local per a deixar el rànquing 100% net per als teus alumnes reals?')) {
            localStorage.removeItem('rdr_students');
            state.students = [];
            if (supabaseManager.isCloudActive) {
                await state.syncWithCloud();
            }
            sound.playSuccess();
            alert('✅ S\'han eliminat les dades de prova. Ara les llistes només mostraran els teus alumnes reals!');
            renderAdmin();
        }
    });

    document.getElementById('btn-sync-cloud-now')?.addEventListener('click', async () => {
        if (!supabaseManager.isCloudActive) {
            alert('⚠️ Supabase no està connectat encara. Introdueix la URL i la clau primer.');
            return;
        }
        await state.syncWithCloud();
        sound.playSuccess();
        alert('✅ Sincronització completada amb èxit! S\'han carregat les dades actuals del núvol.');
        renderAdmin();
    });

    // Cerca en temps real al catàleg d'insígnies
    const inputSearchInsignies = document.getElementById('input-search-insignies');
    if (inputSearchInsignies) {
        inputSearchInsignies.addEventListener('input', (e) => {
            insigniaSearchQuery = e.target.value;
            renderAdmin();
            const reInput = document.getElementById('input-search-insignies');
            if (reInput) {
                reInput.focus();
                reInput.setSelectionRange(reInput.value.length, reInput.value.length);
            }
        });
    }

    // Filtres de categoria per a les insígnies
    document.querySelectorAll('.btn-filter-insignies-cat').forEach(btn => {
        btn.addEventListener('click', () => {
            insigniaFilterCat = btn.getAttribute('data-cat') || 'ALL';
            sound.playClick();
            renderAdmin();
        });
    });

    // Filtre per classe i grup a la pestanya Catàleg d'Insígnies
    document.querySelectorAll('.btn-sel-insignies-classe').forEach(btn => {
        btn.addEventListener('click', () => {
            const val = btn.getAttribute('data-ins-classe');
            if (val && val !== 'TOTES_MEUES') {
                state.setActiveTeacherClasseId(val);
                syncAdminTabsToClasse(val);
            } else {
                selectedClasseForInsignies = val;
                selectedGrupForInsignies = 'TOTS';
            }
            sound.playClick();
            renderAdmin();
        });
    });

    document.querySelectorAll('.btn-sel-insignies-grup').forEach(btn => {
        btn.addEventListener('click', () => {
            selectedGrupForInsignies = btn.getAttribute('data-ins-grup');
            sound.playClick();
            renderAdmin();
        });
    });

    // Obrir modal amb tots els alumnes que tenen una insígnia en polsar sobre la seua targeta
    document.querySelectorAll('.card-open-badge-holders').forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('.btn-toggle-insignia')) return;
            const bId = card.getAttribute('data-card-badge-id');
            if (!bId) return;
            sound.playClick();
            openBadgeHoldersModal(bId, selectedClasseForInsignies, 'missing', selectedGrupForInsignies);
        });
    });

    // Toggle d'estat activa / amagada d'una insígnia
    document.querySelectorAll('.btn-toggle-insignia').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            e.stopPropagation();
            const bId = btn.getAttribute('data-toggle-insignia');
            if (!bId) return;
            btn.disabled = true;
            sound.playClick();
            await state.toggleBadgeActive(bId);
            renderAdmin();
        });
    });

    // Sincronitzar insígnies amb el núvol
    document.getElementById('btn-sync-insignies-cloud')?.addEventListener('click', async () => {
        if (!supabaseManager.isCloudActive) {
            alert('⚠️ Supabase no està connectat encara.');
            return;
        }
        await state.syncWithCloud();
        sound.playSuccess();
        alert('✅ Catàleg d\'insígnies sincronitzat amb el núvol correctament!');
        renderAdmin();
    });
}

function exportToCSV() {
    const teacher = state.currentTeacher || state.teachers[0];
    const teacherClassIds = state.getTeacherClassIds();

    let list = state.students.filter(s => teacherClassIds.includes(s.classeId));
    if (selectedClasseForNotes !== 'TOTES_MEUES') list = list.filter(s => s.classeId === selectedClasseForNotes);
    if (selectedGrupForNotes !== 'TOTS') list = list.filter(s => s.grupId === selectedGrupForNotes);

    list.sort((a, b) => getSortableSurname(a).localeCompare(getSortableSurname(b), 'ca', { sensitivity: 'base' }));

    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += 'Nom_Real,NIA,Alies,Classe,Grup,Obligatories_Aules,B1_Aules,B2_Aules,B3_Aules,B4_Aules,B5_Aules,Reptes_Web,Meca_Llicons,Meca_Insignies,Especials,Kahoot,Convivencia,Total_Calculat,Total_Guardat,Desquadre,Monedes,Nivell\n';

    list.forEach(s => {
        const bd = state.getStudentPointsBreakdown(s);
        const lvl = getLevelForXP(bd.guardat);
        const esc = (v) => `"${(v ?? '').toString().replace(/"/g, '""')}"`;
        csvContent += [
            esc(s.nomReal || ''),
            esc(s.nia || ''),
            esc(s.alies || ''),
            esc(s.classeId || ''),
            esc(s.grupId || ''),
            bd.obligatories,
            bd.blocs.B1.aules,
            bd.blocs.B2.aules,
            bd.blocs.B3.aules,
            bd.blocs.B4.aules,
            bd.blocs.B5.aules,
            bd.web,
            bd.mecaLlicons,
            bd.mecaInsignies,
            bd.especials,
            bd.kahoot,
            bd.convivencia,
            bd.calculat,
            bd.guardat,
            bd.desquadre,
            s.monedes || 0,
            esc(lvl.nom)
        ].join(',') + '\n';
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    const fileLabel = selectedClasseForNotes === 'TOTES_MEUES' ? teacher.id : selectedClasseForNotes;
    link.setAttribute('download', `Auditoria_Punts_${fileLabel}_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    sound.playSuccess();
}

/**
 * Modal de detall d'auditoria d'XP línia a línia per a un alumne
 */
function showStudentPointsAuditModal(studentId) {
    const container = document.getElementById('modal-container');
    const student = state.students.find(s => s.id === studentId);
    if (!container || !student) return;

    const bd = state.getStudentPointsBreakdown(student);
    const lvl = getLevelForXP(bd.guardat);

    const groups = [
        { key: 'obligatories', label: '📚 Tasques Obligatòries (Aules)', total: bd.obligatories, badgeCls: 'text-blue-300 bg-blue-950/50 border-blue-800/60' },
        { key: 'web', label: '🌐 Reptes Web', total: bd.web, badgeCls: 'text-cyan-300 bg-cyan-950/50 border-cyan-800/60' },
        { key: 'meca_llicons', label: '⌨️ Gimnàs de Mecanografia (Lliçons)', total: bd.mecaLlicons, badgeCls: 'text-orange-300 bg-orange-950/50 border-orange-800/60' },
        { key: 'meca_insignies', label: '🏅 Insígnies de Mecanografia (MEC)', total: bd.mecaInsignies, badgeCls: 'text-amber-300 bg-amber-950/50 border-amber-800/60' },
        { key: 'especials', label: '✨ Insígnies Especials', total: bd.especials, badgeCls: 'text-purple-300 bg-purple-950/50 border-purple-800/60' },
        { key: 'kahoot', label: '🏆 Podi Kahoot', total: bd.kahoot, badgeCls: 'text-yellow-300 bg-yellow-950/50 border-yellow-800/60' },
        { key: 'convivencia', label: '⚠️ Convivència (Penalitzacions i Avisos)', total: bd.convivencia, badgeCls: 'text-rose-300 bg-rose-950/50 border-rose-800/60' }
    ];

    const sectionsHtml = groups.map(g => {
        const items = bd.detalls.filter(d => d.grup === g.key);
        if (items.length === 0) return '';
        return `
            <div class="rounded-2xl bg-slate-950/75 border border-slate-800 p-3.5">
                <div class="flex items-center justify-between gap-2 mb-2 pb-1.5 border-b border-slate-800/80">
                    <span class="text-xs font-black text-white">${g.label}</span>
                    <span class="px-2 py-0.5 rounded-lg border text-[11px] font-black ${g.badgeCls}">
                        ${g.total > 0 ? `+${g.total}` : g.total} XP
                    </span>
                </div>
                <div class="space-y-1">
                    ${items.map(it => {
                        const notaChip = (it.grup === 'web' && typeof it.nota === 'number')
                            ? `<span class="ml-1.5 text-[10px] font-bold px-1.5 py-0.2 rounded bg-cyan-950/70 border border-cyan-800/60 text-cyan-300">Nota ${it.nota.toFixed(1)}/10${(typeof it.encerts === 'number' && typeof it.total === 'number') ? ` (${it.encerts}/${it.total})` : ''}</span>`
                            : '';
                        return `
                            <div class="flex items-center justify-between gap-2 text-[11px] text-slate-300 py-0.5">
                                <span class="truncate">
                                    ${it.bloc ? `<span class="text-[9px] font-black px-1 py-0.2 rounded bg-slate-800 text-slate-400 mr-1">${it.bloc}</span>` : ''}
                                    ${it.nom}${notaChip}
                                </span>
                                <span class="font-mono font-bold whitespace-nowrap ${it.xp < 0 ? 'text-rose-400' : (it.xp === 0 ? 'text-slate-400' : 'text-emerald-400')}">
                                    ${it.xp > 0 ? `+${it.xp}` : it.xp} XP
                                </span>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    }).filter(Boolean).join('');

    const warningsHtml = bd.avisosAuditoria.length > 0 ? `
        <div class="p-3.5 rounded-2xl bg-amber-950/50 border border-amber-500/70 text-amber-200 text-xs space-y-1 mb-4">
            <div class="font-black text-amber-300">⚠️ Avisos d'Auditoria detectats:</div>
            ${bd.avisosAuditoria.map(w => `<div>• ${w}</div>`).join('')}
        </div>
    ` : `
        <div class="p-3 rounded-2xl bg-emerald-950/40 border border-emerald-700/50 text-emerald-300 text-xs font-bold mb-4">
            ✅ Tots els punts estan 100% justificats i quadren al cèntim!
        </div>
    `;

    container.innerHTML = `
        <div id="modal-xp-audit-backdrop" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fade-in">
            <div class="bg-slate-900 border border-purple-500/60 rounded-3xl max-w-2xl w-full p-6 shadow-2xl text-slate-100 max-h-[90vh] flex flex-col">
                <div class="flex items-start justify-between gap-3 pb-4 mb-4 border-b border-slate-800">
                    <div>
                        <span class="text-[10px] font-black uppercase tracking-wider text-purple-400">🔍 Auditoria detallada d'XP</span>
                        <h3 class="text-lg font-black text-white mt-0.5">${student.nomReal || student.alies}</h3>
                        <p class="text-xs text-slate-400">
                            ${student.alies ? `Àlies: <strong class="text-blue-300">«${student.alies}»</strong> · ` : ''}
                            1r ${student.grupId ? student.grupId.replace('1', '') : ''} (${student.classeId}) · ${lvl.nom}
                        </p>
                    </div>
                    <button type="button" id="btn-close-xp-audit" class="text-slate-400 hover:text-white text-xl px-2 py-1 rounded-lg hover:bg-slate-800 transition cursor-pointer">✕</button>
                </div>

                ${warningsHtml}

                <!-- Resum per blocs -->
                <div class="grid grid-cols-5 gap-1.5 mb-4 text-center">
                    ${['B1', 'B2', 'B3', 'B4', 'B5'].map(bKey => `
                        <div class="p-2 rounded-xl bg-slate-950/80 border border-slate-800">
                            <span class="block text-[10px] font-black text-slate-400">${bKey}</span>
                            <span class="text-xs font-black text-blue-300">${bd.blocs[bKey].total} XP</span>
                        </div>
                    `).join('')}
                </div>

                <!-- Llista detallada -->
                <div class="space-y-3 overflow-y-auto flex-1 pr-1 custom-scrollbar mb-4">
                    ${sectionsHtml || '<p class="text-center py-8 text-xs text-slate-500">Este alumne encara no té cap mèrit ni puntuació registrada.</p>'}
                </div>

                <!-- Peu de quadrat i accions -->
                <div class="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div class="flex items-center gap-4 text-xs">
                        <div>
                            <span class="text-slate-400 block text-[10px] uppercase font-bold">Suma real</span>
                            <span class="font-black text-emerald-300 text-sm">${bd.calculat} XP</span>
                        </div>
                        <div>
                            <span class="text-slate-400 block text-[10px] uppercase font-bold">Guardat</span>
                            <span class="font-black ${bd.desquadre === 0 ? 'text-amber-400' : 'text-rose-400'} text-sm">${bd.guardat} XP</span>
                        </div>
                        ${bd.desquadre !== 0 ? `
                            <div>
                                <span class="text-slate-400 block text-[10px] uppercase font-bold">Desquadre</span>
                                <span class="font-black text-rose-300 text-sm">${bd.desquadre > 0 ? `+${bd.desquadre}` : bd.desquadre} XP</span>
                            </div>
                        ` : ''}
                    </div>
                    <div class="flex items-center gap-2 flex-wrap">
                        <button type="button" id="btn-audit-open-web" class="px-3 py-2 rounded-xl bg-cyan-950/70 hover:bg-cyan-800 text-cyan-200 border border-cyan-700/60 font-bold text-xs transition cursor-pointer">
                            🌐 Tasques Web
                        </button>
                        <button type="button" id="btn-audit-open-badges" class="px-3.5 py-2 rounded-xl bg-purple-900/70 hover:bg-purple-800 text-purple-200 border border-purple-700/60 font-bold text-xs transition cursor-pointer">
                            🏅 Gestionar Mèrits
                        </button>
                        ${bd.desquadre !== 0 ? `
                            <button type="button" id="btn-audit-reconcile" class="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs shadow transition cursor-pointer">
                                🔧 Quadrar a ${bd.calculat} XP
                            </button>
                        ` : ''}
                    </div>
                </div>
            </div>
        </div>
    `;

    const close = () => { container.innerHTML = ''; };
    document.getElementById('btn-close-xp-audit')?.addEventListener('click', close);
    document.getElementById('modal-xp-audit-backdrop')?.addEventListener('click', (e) => {
        if (e.target.id === 'modal-xp-audit-backdrop') close();
    });
    document.getElementById('btn-audit-open-web')?.addEventListener('click', () => {
        close();
        showStudentWebPointsModal(studentId, 'TOTS');
    });
    document.getElementById('btn-audit-open-badges')?.addEventListener('click', () => {
        close();
        showManageBadgesModal(studentId);
    });
    document.getElementById('btn-audit-reconcile')?.addEventListener('click', () => {
        state.reconcileStudentPoints(studentId);
        sound.playSuccess();
        renderAdmin();
        showStudentPointsAuditModal(studentId);
    });
}

/**
 * Modal dedicat al desglossament de punts obtinguts a la WEB separats per cada tasca
 */
function showStudentWebPointsModal(studentId, initialBloc = 'TOTS') {
    const container = document.getElementById('modal-container');
    const student = state.students.find(s => s.id === studentId);
    if (!container || !student) return;

    let activeBlocFilter = initialBloc || 'TOTS';
    let onlyCompleted = false;

    const renderModal = () => {
        const bd = state.getStudentPointsBreakdown(student);
        const lvl = getLevelForXP(bd.guardat);
        const webDetallsMap = new Map(bd.detalls.filter(d => d.grup === 'web').map(d => [d.id, d]));

        // Construir llista completa de tasques web a partir de BLOCS
        const allWebTasks = [];
        BLOCS.forEach(bloc => {
            (bloc.reptes || []).forEach(r => {
                const maxWebXP = typeof r.punts === 'number' ? r.punts : 25;
                const det = webDetallsMap.get(r.id) || null;
                allWebTasks.push({
                    blocId: bloc.id,
                    blocTitol: bloc.titol,
                    blocIcon: bloc.icon,
                    id: r.id,
                    titol: r.titol,
                    etiqueta: r.etiqueta || (r.numero !== undefined ? `Repte ${r.numero}` : ''),
                    maxWebXP,
                    isAulesOnly: maxWebXP === 0,
                    completat: !!det,
                    xp: det ? det.xp : 0,
                    nota: det ? det.nota : null,
                    encerts: det ? det.encerts : null,
                    total: det ? det.total : null,
                    data: det ? det.data : null,
                    origen: det ? det.origen : null
                });
            });
        });

        // Afegir qualsevol registre web orfe o extra que existisca a detalls però no estiga a BLOCS
        bd.detalls.filter(d => d.grup === 'web').forEach(det => {
            if (!allWebTasks.some(t => t.id === det.id)) {
                allWebTasks.push({
                    blocId: det.bloc || 'B1',
                    blocTitol: 'Altres',
                    blocIcon: '🌐',
                    id: det.id,
                    titol: det.nom,
                    etiqueta: '',
                    maxWebXP: det.xp,
                    isAulesOnly: false,
                    completat: true,
                    xp: det.xp,
                    nota: det.nota,
                    encerts: det.encerts,
                    total: det.total,
                    data: det.data,
                    origen: det.origen
                });
            }
        });

        const completedCount = allWebTasks.filter(t => t.completat).length;
        const scorableTasks = allWebTasks.filter(t => !t.isAulesOnly);
        const completedScorableCount = scorableTasks.filter(t => t.completat).length;

        const filteredTasks = allWebTasks.filter(t => {
            if (activeBlocFilter !== 'TOTS' && t.blocId !== activeBlocFilter) return false;
            if (onlyCompleted && !t.completat) return false;
            return true;
        });

        const filteredXP = filteredTasks.reduce((acc, t) => acc + (t.completat ? t.xp : 0), 0);

        const formatDateShort = (iso) => {
            if (!iso) return '';
            try {
                const d = new Date(iso);
                if (isNaN(d.getTime())) return '';
                return d.toLocaleDateString('ca-ES', { day: '2-digit', month: '2-digit', year: '2-digit' });
            } catch (e) {
                return '';
            }
        };

        // Agrupar per bloc per a una lectura neta
        const blocKeys = ['B1', 'B2', 'B3', 'B4', 'B5'];
        const sectionsHtml = blocKeys.map(bKey => {
            const items = filteredTasks.filter(t => t.blocId === bKey);
            if (items.length === 0) return '';
            const blocObj = BLOCS.find(b => b.id === bKey);
            const blocDone = items.filter(t => t.completat).length;
            const blocXP = items.reduce((acc, t) => acc + (t.completat ? t.xp : 0), 0);

            return `
                <div class="rounded-2xl bg-slate-950/75 border border-slate-800 overflow-hidden">
                    <div class="px-4 py-2.5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between gap-2">
                        <span class="text-xs font-black text-white">
                            ${blocObj ? `${blocObj.icon} ${bKey}: ${blocObj.titol}` : bKey}
                            <span class="ml-1.5 text-[10px] font-bold text-slate-400">(${blocDone}/${items.length} completades)</span>
                        </span>
                        <span class="px-2 py-0.5 rounded-lg bg-cyan-950/60 border border-cyan-800/60 text-cyan-300 text-[11px] font-black">
                            +${blocXP} XP Web
                        </span>
                    </div>
                    <div class="divide-y divide-slate-800/70">
                        ${items.map(t => {
                            const statusBadge = t.completat
                                ? (t.isAulesOnly
                                    ? '<span class="px-2 py-0.5 rounded-md bg-blue-950/70 border border-blue-700/50 text-blue-300 text-[10px] font-bold">📋 Guia feta</span>'
                                    : `<span class="px-2 py-0.5 rounded-md bg-emerald-950/70 border border-emerald-700/50 text-emerald-300 text-[10px] font-bold">✅ Feta${t.origen === 'manual' ? ' (manual)' : ''}</span>`)
                                : '<span class="px-2 py-0.5 rounded-md bg-slate-800/80 border border-slate-700/60 text-slate-500 text-[10px] font-semibold">⏳ Pendent</span>';

                            const notaHtml = (t.completat && typeof t.nota === 'number')
                                ? `<span class="px-2 py-0.5 rounded-md ${t.nota >= 5 ? 'bg-cyan-950/70 border-cyan-700/50 text-cyan-200' : 'bg-rose-950/70 border-rose-700/50 text-rose-300'} border text-[10px] font-black">Nota: ${t.nota.toFixed(1)}/10${(typeof t.encerts === 'number' && typeof t.total === 'number') ? ` (${t.encerts}/${t.total})` : ''}</span>`
                                : '';

                            const dateStr = t.completat ? formatDateShort(t.data) : '';
                            const xpDisplay = t.isAulesOnly
                                ? '<span class="text-[11px] font-bold text-slate-500">0 XP (Aules)</span>'
                                : (t.completat
                                    ? `<span class="font-mono font-black text-xs ${t.xp === t.maxWebXP ? 'text-emerald-400' : (t.xp > 0 ? 'text-amber-300' : 'text-rose-400')}">+${t.xp}</span><span class="font-mono text-[10px] text-slate-500"> / ${t.maxWebXP} XP</span>`
                                    : `<span class="font-mono text-[11px] text-slate-600">— / ${t.maxWebXP} XP</span>`);

                            return `
                                <div class="px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${t.completat ? 'bg-cyan-950/10' : ''}">
                                    <div class="min-w-0 flex-1">
                                        <div class="flex items-center gap-2 flex-wrap">
                                            <span class="font-mono text-[10px] font-black px-1.5 py-0.5 rounded bg-slate-800 text-cyan-300 border border-slate-700">${t.id}</span>
                                            <span class="text-xs font-bold ${t.completat ? 'text-white' : 'text-slate-400'} truncate">${t.titol}</span>
                                        </div>
                                        <div class="flex items-center gap-1.5 flex-wrap mt-1">
                                            ${statusBadge}
                                            ${notaHtml}
                                            ${dateStr ? `<span class="text-[10px] text-slate-500">📅 ${dateStr}</span>` : ''}
                                        </div>
                                    </div>
                                    <div class="text-left sm:text-right shrink-0">
                                        ${xpDisplay}
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;
        }).filter(Boolean).join('');

        container.innerHTML = `
            <div id="modal-web-points-backdrop" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fade-in">
                <div class="bg-slate-900 border border-cyan-500/60 rounded-3xl max-w-3xl w-full p-6 shadow-2xl text-slate-100 max-h-[90vh] flex flex-col">
                    <div class="flex items-start justify-between gap-3 pb-4 mb-4 border-b border-slate-800">
                        <div>
                            <span class="text-[10px] font-black uppercase tracking-wider text-cyan-400">🌐 Desglossament de Puntuació Web per Tasques</span>
                            <h3 class="text-lg font-black text-white mt-0.5">${student.nomReal || student.alies}</h3>
                            <p class="text-xs text-slate-400">
                                ${student.alies ? `Àlies: <strong class="text-blue-300">«${student.alies}»</strong> · ` : ''}
                                1r ${student.grupId ? student.grupId.replace('1', '') : ''} (${student.classeId}) · ${lvl.nom}
                            </p>
                        </div>
                        <button type="button" id="btn-close-web-points" class="text-slate-400 hover:text-white text-xl px-2 py-1 rounded-lg hover:bg-slate-800 transition cursor-pointer">✕</button>
                    </div>

                    <!-- Filtres ràpids per bloc i estat -->
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-4">
                        <div class="flex items-center gap-1.5 flex-wrap">
                            ${['TOTS', 'B1', 'B2', 'B3', 'B4', 'B5'].map(b => `
                                <button type="button" data-web-filter-bloc="${b}" class="btn-web-filter-bloc px-2.5 py-1 rounded-xl text-[11px] font-extrabold border transition cursor-pointer ${activeBlocFilter === b ? 'bg-cyan-600 text-white border-cyan-400' : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'}">
                                    ${b === 'TOTS' ? 'Tots els blocs' : b}
                                </button>
                            `).join('')}
                        </div>
                        <label class="inline-flex items-center gap-2 text-xs font-bold text-slate-300 cursor-pointer select-none">
                            <input type="checkbox" id="chk-web-only-done" ${onlyCompleted ? 'checked' : ''} class="w-3.5 h-3.5 rounded text-cyan-500 bg-slate-800 border-slate-600">
                            <span>Només completades (${completedCount})</span>
                        </label>
                    </div>

                    <!-- Llistat de tasques web -->
                    <div class="space-y-3 overflow-y-auto flex-1 pr-1 custom-scrollbar mb-4">
                        ${sectionsHtml || '<p class="text-center py-10 text-xs text-slate-500">No hi ha cap tasca web que coincidisca amb el filtre actual.</p>'}
                    </div>

                    <!-- Peu resum -->
                    <div class="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
                        <div class="flex items-center gap-4 text-xs">
                            <div>
                                <span class="text-slate-400 block text-[10px] uppercase font-bold">Total Web Alumne</span>
                                <span class="font-black text-cyan-300 text-sm">+${bd.web} XP</span>
                            </div>
                            ${activeBlocFilter !== 'TOTS' ? `
                                <div>
                                    <span class="text-slate-400 block text-[10px] uppercase font-bold">Mostrat (${activeBlocFilter})</span>
                                    <span class="font-black text-white text-sm">+${filteredXP} XP</span>
                                </div>
                            ` : ''}
                            <div>
                                <span class="text-slate-400 block text-[10px] uppercase font-bold">Tests Web Fets</span>
                                <span class="font-black text-emerald-300 text-sm">${completedScorableCount} / ${scorableTasks.length}</span>
                            </div>
                        </div>
                        <div class="flex items-center gap-2">
                            <button type="button" id="btn-web-to-full-audit" class="px-3.5 py-2 rounded-xl bg-purple-900/70 hover:bg-purple-800 text-purple-200 border border-purple-700/60 font-bold text-xs transition cursor-pointer">
                                🔍 Auditoria Total d'XP
                            </button>
                            <button type="button" id="btn-web-close-bottom" class="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs transition cursor-pointer">
                                Tancar
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        const close = () => { container.innerHTML = ''; };
        document.getElementById('btn-close-web-points')?.addEventListener('click', close);
        document.getElementById('btn-web-close-bottom')?.addEventListener('click', close);
        document.getElementById('modal-web-points-backdrop')?.addEventListener('click', (e) => {
            if (e.target.id === 'modal-web-points-backdrop') close();
        });
        document.getElementById('btn-web-to-full-audit')?.addEventListener('click', () => {
            close();
            showStudentPointsAuditModal(studentId);
        });
        document.querySelectorAll('.btn-web-filter-bloc').forEach(btn => {
            btn.addEventListener('click', () => {
                sound.playClick();
                activeBlocFilter = btn.getAttribute('data-web-filter-bloc') || 'TOTS';
                renderModal();
            });
        });
        document.getElementById('chk-web-only-done')?.addEventListener('change', (e) => {
            onlyCompleted = !!e.target.checked;
            renderModal();
        });
    };

    renderModal();
}

/**
 * Modal interactiu per a assignar o retirar insígnies manuals (Especials, Kahoot i Convivència)
 */
export function showManageBadgesModal(studentId) {
    const container = document.getElementById('modal-container');
    if (!container) return;

    const student = state.students.find(s => s.id === studentId);
    if (!student) return;

    const pts = state.getStudentPoints(student);
    const lvl = getLevelForXP(pts.total);
    const assignedBadges = student.insignies || [];

    // Llistat complet d'insígnies per categories separades
    const specialBadges = INSIGNIES.filter(b => b.categoria === 'ESPECIAL');
    const kahootBadges = INSIGNIES.filter(b => b.categoria && b.categoria.startsWith('KAHOOT'));
    const mecaBadges = INSIGNIES.filter(b => b.categoria === 'MECANOGRAFIA');
    const blocBadges = INSIGNIES.filter(b => b.categoria === 'SUPERAT' || b.categoria === 'PRO');
    const activitatBadges = INSIGNIES.filter(b => b.categoria === 'ACTIVITAT');
    const penaltyBadges = INSIGNIES.filter(b => b.categoria === 'PENALITZACIO');
    const directPenalties = penaltyBadges.filter(b => b.tipusPenalitzacio !== 'progressiva');
    const progressivePenalties = penaltyBadges.filter(b => b.tipusPenalitzacio === 'progressiva');
    const activeForcedLock = state.getActiveForcedPenaltyBadge(student);

    const renderProgressivePenaltyItem = (b) => {
        const curA = state.getPenaltyWarningsCount(student, b.id);
        const maxA = b.maxAvisos || 5;
        const perAvis = b.puntsPerAvis || -10;
        const isComplete = curA >= maxA;
        const segmentsHtml = Array.from({ length: maxA }, (_, i) => `
            <span class="h-2 flex-1 rounded-full ${i < curA ? (isComplete ? 'bg-rose-500 shadow-sm shadow-rose-500/50' : 'bg-amber-400') : 'bg-slate-800 border border-slate-700'}"></span>
        `).join('');

        return `
            <div class="p-3 rounded-2xl ${isComplete ? 'bg-rose-950/50 border border-rose-500/70 shadow-md' : (curA > 0 ? 'bg-amber-950/25 border border-amber-700/50' : 'bg-slate-800/60 border border-slate-700/60')} transition-all">
                <div class="flex items-center justify-between gap-3">
                    <div class="flex items-center gap-3 min-w-0">
                        <img src="${b.imatge}" alt="${b.nom}" class="w-10 h-10 rounded-xl object-contain bg-slate-950 border ${isComplete ? 'border-rose-500' : 'border-slate-700'} shadow flex-shrink-0" />
                        <div class="min-w-0">
                            <div class="flex items-center gap-1.5 flex-wrap">
                                <span class="text-xs font-black text-white">${b.nom}</span>
                                <span class="text-[10px] font-black px-1.5 py-0.2 rounded-full bg-rose-950 text-rose-300 border border-rose-700">
                                    ${perAvis} XP / avís
                                </span>
                                <span class="text-[10px] font-black px-1.5 py-0.2 rounded-full ${isComplete ? 'bg-rose-600 text-white' : 'bg-slate-900 text-amber-300 border border-amber-700/50'}">
                                    ${curA}/${maxA} ${isComplete ? '• INSÍGNIA ACTIVA (14d)' : ''}
                                </span>
                            </div>
                            <p class="text-[10px] text-slate-400 line-clamp-1 mt-0.5">${b.descripcio || ''}</p>
                        </div>
                    </div>
                    <div class="flex items-center gap-1.5 flex-shrink-0">
                        <button type="button" data-warn-badge-id="${b.id}" data-warn-delta="-1" ${curA <= 0 ? 'disabled' : ''} class="btn-adjust-warning px-2.5 py-1.5 rounded-xl text-xs font-black transition cursor-pointer ${curA <= 0 ? 'bg-slate-900 text-slate-600 cursor-not-allowed' : 'bg-slate-700 hover:bg-slate-600 text-white'}">
                            ➖
                        </button>
                        <button type="button" data-warn-badge-id="${b.id}" data-warn-delta="1" ${curA >= maxA ? 'disabled' : ''} class="btn-adjust-warning px-3 py-1.5 rounded-xl text-xs font-black transition cursor-pointer ${curA >= maxA ? 'bg-slate-900 text-slate-600 cursor-not-allowed' : 'bg-rose-700 hover:bg-rose-600 text-white shadow'}">
                            ➕ Avís (${perAvis} XP)
                        </button>
                    </div>
                </div>
                <div class="flex items-center gap-1 mt-2.5">
                    ${segmentsHtml}
                </div>
            </div>
        `;
    };

    const renderBadgeItem = (b) => {
        const hasBadge = assignedBadges.includes(b.id);
        const isNegative = b.categoria === 'PENALITZACIO';
        const quotaStatus = state.getClassQuotaCoinStatus(b.id, student.classeId);
        const quotaPillHtml = quotaStatus.limit > 0
            ? (quotaStatus.remaining > 0
                ? `<span class="text-[10px] font-black px-1.5 py-0.2 rounded-full bg-yellow-950 text-yellow-300 border border-yellow-600 flex items-center gap-0.5" title="1 CiberCoin automàtica per als ${quotaStatus.limit === 1 ? '1r alumne' : `${quotaStatus.limit} primers alumnes`} de ${student.classeId} (${quotaStatus.used}/${quotaStatus.limit} atorgades)">🪙 +1 (${quotaStatus.remaining}/${quotaStatus.limit} en joc)</span>`
                : `<span class="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-slate-900 text-slate-400 border border-slate-700" title="Les ${quotaStatus.limit} CiberCoins de la classe ${student.classeId} ja s'han atorgat">🪙 ${quotaStatus.limit}/${quotaStatus.limit} esgotades</span>`)
            : '';
        return `
            <div class="flex items-center justify-between p-3 rounded-2xl ${hasBadge ? (isNegative ? 'bg-rose-950/40 border border-rose-700/60' : 'bg-purple-950/50 border border-purple-600/60 shadow-md') : 'bg-slate-800/60 border border-slate-700/60 opacity-80 hover:opacity-100'} transition-all">
                <div class="flex items-center gap-3">
                    <img src="${b.imatge}" alt="${b.nom}" class="w-10 h-10 rounded-xl object-contain bg-slate-950 border ${hasBadge ? (isNegative ? 'border-rose-500' : 'border-amber-400') : 'border-slate-700'} shadow" />
                    <div>
                        <div class="flex items-center gap-2 flex-wrap">
                            <span class="text-xs font-black text-white">${b.nom}</span>
                            <span class="text-[10px] font-black px-1.5 py-0.2 rounded-full ${b.punts > 0 ? 'bg-amber-950 text-amber-300 border border-amber-600' : (b.punts < 0 ? 'bg-rose-950 text-rose-300 border border-rose-600' : 'bg-slate-800 text-slate-300')}">
                                ${b.punts > 0 ? `+${b.punts} XP` : (b.punts < 0 ? `${b.punts} XP` : '0 XP')}
                            </span>
                            ${b.monedes ? `<span class="text-[10px] font-black px-1.5 py-0.2 rounded-full bg-yellow-950 text-yellow-300 border border-yellow-600 flex items-center gap-0.5">🪙 +${b.monedes}</span>` : ''}
                            ${quotaPillHtml}
                        </div>
                        <p class="text-[10px] text-slate-400 line-clamp-1 mt-0.5">${b.descripcio || b.criteri || ''}</p>
                    </div>
                </div>
                <div>
                    ${hasBadge ? `
                        <button data-badge-id="${b.id}" class="btn-revoke-badge px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-extrabold text-xs shadow transition hover:scale-105 flex items-center gap-1">
                            <span>🗑️</span> Retirar
                        </button>
                    ` : `
                        <button data-badge-id="${b.id}" class="btn-grant-badge px-3 py-1.5 rounded-xl ${isNegative ? 'bg-rose-900/80 hover:bg-rose-800 text-rose-200 border border-rose-600' : 'bg-purple-700 hover:bg-purple-600 text-white'} font-extrabold text-xs shadow transition hover:scale-105 flex items-center gap-1">
                            <span>➕</span> Atorgar
                        </button>
                    `}
                </div>
            </div>
        `;
    };

    container.innerHTML = `
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fade-in">
            <div class="bg-slate-900 border border-purple-800/80 rounded-3xl max-w-2xl w-full p-6 sm:p-7 shadow-2xl relative text-slate-100 max-h-[90vh] flex flex-col">
                <button id="modal-close-badges" class="absolute top-5 right-5 text-slate-400 hover:text-white text-xl">✕</button>

                <!-- Capçalera de l'alumne -->
                <div class="flex items-center gap-4 pb-4 mb-4 border-b border-slate-800">
                    <div class="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-2xl shadow-lg">
                        🏅
                    </div>
                    <div>
                        <div class="flex items-center gap-2">
                            <h2 class="text-lg font-black text-white">${student.nomReal || student.alies}</h2>
                            <span class="text-xs px-2 py-0.5 rounded-full bg-blue-900/60 text-blue-300 font-bold border border-blue-700/50">${student.grupId || student.classeId}</span>
                        </div>
                        <p class="text-xs text-slate-400 mt-0.5">
                            NIA: <span class="font-mono text-cyan-300 font-bold">${student.nia || '-'}</span> • Total: <strong class="text-amber-400 font-black">${pts.total} XP</strong> • Monedes: <strong class="text-yellow-400 font-black">🪙 ${student.monedes || 0}</strong> • Nivell: <span class="text-purple-300 font-extrabold">${lvl.nom}</span>
                        </p>
                    </div>
                </div>

                <!-- Llistat amb scroll -->
                <div class="overflow-y-auto pr-1 space-y-6 flex-1">
                    <!-- Insígnies Especials -->
                    <div>
                        <h4 class="text-xs font-black uppercase tracking-wider text-purple-300 mb-2.5 flex items-center gap-1.5">
                            <span>✨</span> Insígnies Especials (+XP)
                        </h4>
                        <div class="space-y-2">
                            ${specialBadges.map(renderBadgeItem).join('')}
                        </div>
                    </div>

                    <!-- Podi Kahoot -->
                    <div>
                        <h4 class="text-xs font-black uppercase tracking-wider text-yellow-300 mb-2.5 flex items-center gap-1.5">
                            <span>🏆</span> Podi Kahoot (+XP / 🪙)
                        </h4>
                        <div class="space-y-2">
                            ${kahootBadges.map(renderBadgeItem).join('')}
                        </div>
                    </div>

                    <!-- Gimnàs de Mecanografia -->
                    <div>
                        <h4 class="text-xs font-black uppercase tracking-wider text-orange-300 mb-2.5 flex items-center gap-1.5">
                            <span>⌨️</span> Gimnàs de Mecanografia (Automàtiques / Revisió)
                        </h4>
                        <div class="space-y-2">
                            ${mecaBadges.map(renderBadgeItem).join('')}
                        </div>
                    </div>

                    <!-- Insígnies de Bloc i PRO -->
                    <div>
                        <h4 class="text-xs font-black uppercase tracking-wider text-amber-300 mb-2.5 flex items-center gap-1.5">
                            <span>🥇</span> Insígnies de Bloc i PRO (+XP)
                        </h4>
                        <div class="space-y-2">
                            ${blocBadges.map(renderBadgeItem).join('')}
                        </div>
                    </div>

                    <!-- Activitats i Reptes Curriculars -->
                    <div>
                        <h4 class="text-xs font-black uppercase tracking-wider text-cyan-300 mb-2.5 flex items-center gap-1.5">
                            <span>📘</span> Activitats i Reptes Curriculars (+XP)
                        </h4>
                        <div class="space-y-2">
                            ${activitatBadges.map(renderBadgeItem).join('')}
                        </div>
                    </div>

                    <!-- Insígnies de Convivència -->
                    <div>
                        <h4 class="text-xs font-black uppercase tracking-wider text-rose-300 mb-2.5 flex items-center gap-1.5">
                            <span>⚠️</span> Convivència i Incidències d'Aula (-XP)
                        </h4>

                        ${activeForcedLock ? `
                            <div class="mb-3 p-3 rounded-2xl bg-rose-950/70 border border-rose-500/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                                <div>
                                    <span class="font-black text-rose-200 block">🔒 Insígnia destacada bloquejada: ${activeForcedLock.badge.nom}</span>
                                    <span class="text-[11px] text-rose-300/90">${activeForcedLock.textDurada}</span>
                                </div>
                                <button type="button" id="btn-unlock-forced-badge" class="px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-black text-[11px] shadow transition cursor-pointer whitespace-nowrap">
                                    🔓 Desbloquejar destacada
                                </button>
                            </div>
                        ` : ''}

                        <div class="text-[10px] font-black uppercase tracking-wider text-amber-300 mb-1.5">
                            Progressives per avisos (5/5 = insígnia + bloqueig 14 dies):
                        </div>
                        <div class="space-y-2 mb-4">
                            ${progressivePenalties.map(renderProgressivePenaltyItem).join('')}
                        </div>

                        <div class="text-[10px] font-black uppercase tracking-wider text-rose-300 mb-1.5">
                            Directes (1 clic · bloqueig 7 dies, o tot el curs per El Troll):
                        </div>
                        <div class="space-y-2">
                            ${directPenalties.map(renderBadgeItem).join('')}
                        </div>
                    </div>
                </div>

                <!-- Peu del modal -->
                <div class="pt-4 mt-4 border-t border-slate-800 flex justify-end">
                    <button id="btn-done-badges" class="px-5 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-600 text-white font-extrabold text-xs shadow-md transition">
                        Fet / Tancar
                    </button>
                </div>
            </div>
        </div>
    `;

    const close = () => {
        container.innerHTML = '';
        renderAdmin(); // Refrescar la taula amb els punts actualitzats
    };

    document.getElementById('modal-close-badges')?.addEventListener('click', close);
    document.getElementById('btn-done-badges')?.addEventListener('click', close);

    container.querySelectorAll('.btn-adjust-warning').forEach(btn => {
        btn.addEventListener('click', () => {
            const bId = btn.getAttribute('data-warn-badge-id');
            const delta = parseInt(btn.getAttribute('data-warn-delta'), 10) || 1;
            const res = state.adjustPenaltyWarning(studentId, bId, delta);
            if (res.ok) {
                if (delta > 0) sound.playError();
                else sound.playClick();
                showManageBadgesModal(studentId);
            } else {
                alert(res.error);
            }
        });
    });

    document.getElementById('btn-unlock-forced-badge')?.addEventListener('click', () => {
        state.unlockForcedPenaltyBadge(studentId);
        sound.playSuccess();
        showManageBadgesModal(studentId);
    });

    container.querySelectorAll('.btn-grant-badge').forEach(btn => {
        btn.addEventListener('click', () => {
            const bId = btn.getAttribute('data-badge-id');
            const res = state.assignManualBadge(studentId, bId);
            if (res.ok) {
                sound.playSuccess();
                showManageBadgesModal(studentId); // re-render modal amb les dades actualitzades
            } else {
                alert(res.error);
            }
        });
    });

    container.querySelectorAll('.btn-revoke-badge').forEach(btn => {
        btn.addEventListener('click', () => {
            const bId = btn.getAttribute('data-badge-id');
            const res = state.revokeManualBadge(studentId, bId);
            if (res.ok) {
                sound.playClick();
                showManageBadgesModal(studentId); // re-render modal
            } else {
                alert(res.error);
            }
        });
    });
}

/**
 * Modal d'importació massiva o actualització de punts d'Aules (Bloc 1)
 */
export function showImportPuntsAulesModal() {
    const container = document.getElementById('modal-container');
    if (!container) return;

    container.innerHTML = `
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fade-in">
            <div class="bg-slate-900 border border-purple-800/80 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative text-slate-100">
                <button id="modal-close-aules" class="absolute top-5 right-5 text-slate-400 hover:text-white text-xl">✕</button>

                <div class="text-center mb-5">
                    <div class="w-14 h-14 mx-auto mb-2 bg-gradient-to-tr from-amber-600 to-purple-600 rounded-2xl flex items-center justify-center text-2xl shadow-lg shadow-purple-500/30">📁</div>
                    <h2 class="text-xl font-black text-white">Importar o Actualitzar Punts d'Aules (Bloc 1)</h2>
                    <p class="text-xs text-purple-300/70 mt-1">Apega les qualificacions d'Aules o Excel per a actualitzar els alumnes en bloc</p>
                </div>

                <form id="form-import-aules" class="space-y-4">
                    <div>
                        <label class="block text-xs font-bold text-slate-300 uppercase mb-1">Dades a importar (NIA o Nom i Punts)</label>
                        <p class="text-[11px] text-slate-400 mb-1.5 leading-relaxed">
                            Formats admesos per línia (separat per coma, punt i coma o tabulador):<br>
                            • <code class="text-amber-300 font-mono">NIA, PuntsAules</code> (ex: <code>10821001, 550</code>)<br>
                            • <code class="text-amber-300 font-mono">Cognoms Nom, PuntsAules</code> (ex: <code>Martínez Soler Àlex, 550</code>)
                        </p>
                        <textarea id="aules-raw-text" rows="8" required placeholder="10821001, 550&#10;10821002, 480&#10;10821003, 520" class="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-xs font-mono text-slate-200 placeholder-slate-600 focus:border-purple-500 focus:outline-none"></textarea>
                    </div>

                    <button type="submit" class="w-full bg-gradient-to-r from-amber-600 via-purple-600 to-indigo-600 text-white font-extrabold text-xs py-3 rounded-xl shadow-lg hover:scale-[1.02] transition-all">
                        Actualitzar Punts d'Aules Ara 🚀
                    </button>
                </form>
            </div>
        </div>
    `;

    const close = () => { container.innerHTML = ''; };
    document.getElementById('modal-close-aules')?.addEventListener('click', close);

    document.getElementById('form-import-aules')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const raw = document.getElementById('aules-raw-text').value;
        const lines = raw.split('\n').map(l => l.trim()).filter(l => l.length > 0);

        const listToUpdate = [];
        for (const line of lines) {
            const parts = line.split(/[,\t;]/).map(p => p.trim());
            if (parts.length >= 2) {
                const isNia = /^\d+$/.test(parts[0]);
                const punts = parseInt(parts[1], 10) || 0;
                if (isNia) {
                    listToUpdate.push({ nia: parts[0], puntsAules: punts });
                } else {
                    listToUpdate.push({ nomReal: parts[0], puntsAules: punts });
                }
            }
        }

        if (listToUpdate.length === 0) {
            alert('No s\'ha pogut reconèixer cap línia vàlida. Assegura\'t d\'usar el format "NIA, Punts".');
            return;
        }

        const res = state.importPuntsAules(listToUpdate);
        close();
        sound.playSuccess();
        alert(`✅ S'han actualitzat ${res.updated} alumnes amb èxit (${res.notFound} no trobats a la llista)!`);
        renderAdmin();
    });
}

/**
 * Modal per a assignar o retirar una insígnia a una selecció d'alumnes amb caselles de verificació
 */
export function showBulkBadgeModal(defaultClasseId = null) {
    const container = document.getElementById('modal-container');
    if (!container) return;

    const teacherClasses = state.getTeacherClasses();
    const teacherClassIds = state.getTeacherClassIds();
    const initialBulkClasse = (defaultClasseId && teacherClassIds.includes(defaultClasseId))
        ? defaultClasseId
        : state.getActiveTeacherClasseId();
    const availableGroups = Array.from(new Set(teacherClasses.flatMap(c => c.grups || [])));

    // Catàleg d'insígnies complet organitzat per categories
    const specialBadges = INSIGNIES.filter(b => b.categoria === 'ESPECIAL' || b.categoria.startsWith('KAHOOT'));
    const blocBadges = INSIGNIES.filter(b => b.categoria === 'SUPERAT' || b.categoria === 'PRO');
    const activitatBadges = INSIGNIES.filter(b => b.categoria === 'ACTIVITAT');
    const penaltyBadges = INSIGNIES.filter(b => b.categoria === 'PENALITZACIO');

    const badgeOptionsHtml = `
        <optgroup label="⭐ Mèrits Especials i Podi Kahoot (+XP)">
            ${specialBadges.map(b => `<option value="${b.id}" ${b.id === 'ESP_01' ? 'selected' : ''}>${b.nom} (${b.punts > 0 ? `+${b.punts}` : b.punts} XP${b.monedes ? ` • +${b.monedes} 🪙` : ''})</option>`).join('')}
        </optgroup>
        <optgroup label="🥇 Insígnies de Bloc i PRO (+XP)">
            ${blocBadges.map(b => `<option value="${b.id}">${b.nom} (${b.punts > 0 ? `+${b.punts}` : b.punts} XP${b.monedes ? ` • +${b.monedes} 🪙` : ''})</option>`).join('')}
        </optgroup>
        <optgroup label="📘 Activitats i Reptes Curriculars (+XP)">
            ${activitatBadges.map(b => `<option value="${b.id}">${b.nom} (${b.punts > 0 ? `+${b.punts}` : b.punts} XP${b.monedes ? ` • +${b.monedes} 🪙` : ''})</option>`).join('')}
        </optgroup>
        <optgroup label="⚠️ Incidències de Convivència (-XP)">
            ${penaltyBadges.map(b => `<option value="${b.id}">${b.nom} (${b.punts} XP)</option>`).join('')}
        </optgroup>
    `;

    container.innerHTML = `
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fade-in">
            <div class="bg-slate-900 border border-purple-800/80 rounded-3xl max-w-xl w-full p-6 sm:p-7 shadow-2xl relative text-slate-100 max-h-[90vh] flex flex-col">
                <button id="modal-close-bulk-badge" class="absolute top-5 right-5 text-slate-400 hover:text-white text-xl">✕</button>

                <div class="text-center mb-5">
                    <div class="w-14 h-14 mx-auto mb-2 bg-gradient-to-tr from-purple-600 via-pink-600 to-indigo-600 rounded-2xl flex items-center justify-center text-2xl shadow-lg shadow-purple-500/30">
                        🏅
                    </div>
                    <h2 class="text-xl font-black text-white">Assignació d'Insígnies a l'Alumnat</h2>
                    <p class="text-xs text-purple-300/70 mt-0.5">Tria la insígnia i marca o desmarca l'alumnat a qui vols atorgar-la</p>
                </div>

                <div class="space-y-4 overflow-y-auto pr-1 flex-1">
                    <!-- 1. Tria la insígnia -->
                    <div>
                        <label class="block text-xs font-bold text-slate-300 uppercase mb-1">1. Tria la Insígnia</label>
                        <select id="bulk-badge-id" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-xs font-bold text-slate-100 focus:border-purple-500 focus:outline-none">
                            ${badgeOptionsHtml}
                        </select>
                    </div>

                    <!-- 2. Filtre ràpid d'aula -->
                    <div>
                        <label class="block text-xs font-bold text-slate-300 uppercase mb-1">2. Filtrar alumnat per classe o grup</label>
                        <select id="bulk-filter-group" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-xs font-bold text-slate-100 focus:border-purple-500 focus:outline-none">
                            <option value="ALL">Tots els meus alumnes (${teacherClassIds.join(', ')})</option>
                            <optgroup label="Per Classe">
                                ${teacherClasses.map(c => `<option value="CLASSE:${c.id}" ${c.id === initialBulkClasse ? 'selected' : ''}>Classe ${c.nom} (${c.id})</option>`).join('')}
                            </optgroup>
                            <optgroup label="Per Grup">
                                ${availableGroups.map(g => `<option value="GRUP:${g}">1r ESO ${g.replace('1', '')}</option>`).join('')}
                            </optgroup>
                        </select>
                    </div>

                    <!-- 3. Llista d'alumnes amb caselles de selecció -->
                    <div>
                        <div class="flex items-center justify-between mb-1.5">
                            <label class="text-xs font-bold text-slate-300 uppercase">3. Selecciona els Alumnes</label>
                            <div class="flex items-center gap-2 text-xs">
                                <button type="button" id="btn-check-all" class="text-purple-300 hover:text-white font-bold hover:underline">☑️ Tots</button>
                                <span class="text-slate-600">|</span>
                                <button type="button" id="btn-uncheck-all" class="text-purple-300 hover:text-white font-bold hover:underline">◻️ Cap</button>
                                <span class="text-slate-600">|</span>
                                <span id="lbl-bulk-count" class="font-bold text-amber-300">0 seleccionats</span>
                            </div>
                        </div>

                        <!-- Contenidor de la llista -->
                        <div id="bulk-checklist-container" class="max-h-56 overflow-y-auto space-y-1.5 p-2.5 bg-slate-950/80 rounded-2xl border border-slate-800">
                            <!-- Es genera dinàmicament -->
                        </div>
                    </div>
                </div>

                <!-- 4. Botons d'acció -->
                <div class="pt-4 mt-3 border-t border-slate-800 flex flex-col sm:flex-row gap-2.5">
                    <button type="button" id="btn-bulk-badge-grant" class="flex-1 bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-extrabold text-xs py-3 rounded-xl shadow-lg hover:scale-[1.02] transition-all flex items-center justify-center gap-1.5">
                        <span>➕</span> Atorgar a la Selecció (<span id="btn-count-grant">0</span>)
                    </button>
                    <button type="button" id="btn-bulk-badge-revoke" class="bg-rose-950/80 hover:bg-rose-900 border border-rose-700 text-rose-200 font-extrabold text-xs px-4 py-3 rounded-xl transition flex items-center justify-center gap-1.5">
                        <span>🗑️</span> Retirar (<span id="btn-count-revoke">0</span>)
                    </button>
                </div>
            </div>
        </div>
    `;

    const close = () => { container.innerHTML = ''; };
    document.getElementById('modal-close-bulk-badge')?.addEventListener('click', close);

    const checklistContainer = document.getElementById('bulk-checklist-container');
    const badgeSelect = document.getElementById('bulk-badge-id');
    const filterSelect = document.getElementById('bulk-filter-group');

    const updateChecklist = () => {
        if (!checklistContainer) return;
        const filterVal = filterSelect.value;
        const badgeId = badgeSelect.value;

        let studentsToShow = state.students.filter(s => teacherClassIds.includes(s.classeId));

        if (filterVal.startsWith('CLASSE:')) {
            const cId = filterVal.replace('CLASSE:', '');
            studentsToShow = studentsToShow.filter(s => s.classeId === cId);
        } else if (filterVal.startsWith('GRUP:')) {
            const gId = filterVal.replace('GRUP:', '');
            studentsToShow = studentsToShow.filter(s => s.grupId === gId);
        }

        studentsToShow.sort((a, b) => (a.nomReal || a.alies || '').localeCompare(b.nomReal || b.alies || ''));

        if (studentsToShow.length === 0) {
            checklistContainer.innerHTML = `
                <div class="text-center py-6 text-slate-500 text-xs">
                    No hi ha cap alumne amb este filtre.
                </div>
            `;
            updateCounts();
            return;
        }

        checklistContainer.innerHTML = studentsToShow.map(s => {
            const hasBadge = (s.insignies || []).includes(badgeId);
            return `
                <label class="flex items-center justify-between p-2 rounded-xl bg-slate-900/90 hover:bg-slate-800/80 border border-slate-800/80 cursor-pointer transition select-none">
                    <div class="flex items-center gap-2.5 min-w-0">
                        <input type="checkbox" value="${s.id}" class="chk-bulk-student w-4 h-4 rounded text-purple-600 bg-slate-800 border-slate-700 focus:ring-purple-500 cursor-pointer" checked />
                        <div class="truncate">
                            <span class="text-xs font-bold text-white">${s.nomReal || s.alies}</span>
                            <span class="text-[10px] text-slate-400 font-mono ml-1">(${s.grupId ? `1r ${s.grupId.replace('1', '')}` : s.classeId})</span>
                        </div>
                    </div>
                    ${hasBadge ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-950 text-purple-300 border border-purple-800 whitespace-nowrap ml-2">Ja la té</span>` : ''}
                </label>
            `;
        }).join('');

        checklistContainer.querySelectorAll('.chk-bulk-student').forEach(chk => {
            chk.addEventListener('change', updateCounts);
        });

        updateCounts();
    };

    const updateCounts = () => {
        const totalChecked = container.querySelectorAll('.chk-bulk-student:checked').length;
        const totalAll = container.querySelectorAll('.chk-bulk-student').length;

        const lbl = document.getElementById('lbl-bulk-count');
        const grantCount = document.getElementById('btn-count-grant');
        const revokeCount = document.getElementById('btn-count-revoke');

        if (lbl) lbl.textContent = `${totalChecked} de ${totalAll} seleccionats`;
        if (grantCount) grantCount.textContent = totalChecked;
        if (revokeCount) revokeCount.textContent = totalChecked;
    };

    filterSelect?.addEventListener('change', updateChecklist);
    badgeSelect?.addEventListener('change', updateChecklist);

    document.getElementById('btn-check-all')?.addEventListener('click', () => {
        container.querySelectorAll('.chk-bulk-student').forEach(chk => { chk.checked = true; });
        updateCounts();
    });

    document.getElementById('btn-uncheck-all')?.addEventListener('click', () => {
        container.querySelectorAll('.chk-bulk-student').forEach(chk => { chk.checked = false; });
        updateCounts();
    });

    // Càrrega inicial
    updateChecklist();

    const executeBulkSelected = (isRevoke) => {
        const badgeId = badgeSelect.value;
        const checkedBoxes = Array.from(container.querySelectorAll('.chk-bulk-student:checked'));
        const selectedIds = checkedBoxes.map(cb => cb.value);

        if (selectedIds.length === 0) {
            alert('Has de marcar com a mínim un alumne de la llista.');
            return;
        }

        const res = state.assignBadgeToSelectedStudents(badgeId, selectedIds, isRevoke);
        close();
        if (res.ok) {
            sound.playSuccess();
            const actionText = isRevoke ? 'retirat' : 'assignat';
            const coinsInfo = (!isRevoke && res.coinsAwarded > 0) ? ` (+${res.coinsAwarded} 🪙 CiberCoin${res.coinsAwarded > 1 ? 's' : ''} atorgades!)` : '';
            alert(`✅ S'ha ${actionText} la insígnia «${res.badge.nom}» a ${res.updated} alumnes dels ${res.totalTargeted} seleccionats!${coinsInfo}`);
            renderAdmin();
        } else {
            alert(res.error);
        }
    };

    document.getElementById('btn-bulk-badge-grant')?.addEventListener('click', () => {
        executeBulkSelected(false);
    });

    document.getElementById('btn-bulk-badge-revoke')?.addEventListener('click', () => {
        if (confirm('Segur que vols retirar esta insígnia dels alumnes seleccionats?')) {
            executeBulkSelected(true);
        }
    });
}

// Modal per consultar tots els alumnes que tenen pendent (o ja han aconseguit) una insígnia concreta
function openBadgeHoldersModal(badgeId, filterClasse = 'TOTES_MEUES', activeSubTab = 'missing', filterGrup = 'TOTS') {
    const badge = INSIGNIES.find(b => b.id === badgeId);
    const container = document.getElementById('modal-container');
    if (!badge || !container) return;

    const teacherClasses = state.getTeacherClasses();
    const teacherClassIds = state.getTeacherClassIds();
    const allTeacherStudents = state.students
        .filter(s => teacherClassIds.includes(s.classeId))
        .slice()
        .sort((a, b) => getSortableSurname(a).localeCompare(getSortableSurname(b), 'ca', { sensitivity: 'base' }));

    const classStudents = filterClasse === 'TOTES_MEUES'
        ? allTeacherStudents
        : allTeacherStudents.filter(s => s.classeId === filterClasse);

    const availableGrups = [...new Set(classStudents.map(s => s.grupId).filter(Boolean))].sort();
    const effectiveGrup = (filterGrup !== 'TOTS' && availableGrups.includes(filterGrup)) ? filterGrup : 'TOTS';

    const scopedStudents = effectiveGrup === 'TOTS'
        ? classStudents
        : classStudents.filter(s => s.grupId === effectiveGrup);

    const holders = scopedStudents.filter(s => state.getStudentBadges(s.id).includes(badgeId));
    const missing = scopedStudents.filter(s => !state.getStudentBadges(s.id).includes(badgeId));
    const displayList = activeSubTab === 'missing' ? missing : holders;
    const catStyle = CATEGORIES_INSIGNIA[badge.categoria] || CATEGORIES_INSIGNIA.ACTIVITAT;

    const listHtml = displayList.length === 0 ? `
        <div class="text-center py-10 text-slate-400">
            <div class="text-3xl mb-2">${activeSubTab === 'missing' ? '🎉' : '🏅'}</div>
            <p class="text-xs font-bold text-slate-300">
                ${activeSubTab === 'missing'
                    ? 'Tots els alumnes d\'esta selecció ja tenen esta insígnia!'
                    : 'Cap alumne d\'esta selecció ha aconseguit encara esta insígnia.'}
            </p>
        </div>
    ` : displayList.map((s, i) => {
        const av = AVATARS.find(a => a.id === s.avatar) || AVATARS[0];
        const isHolder = activeSubTab === 'holders';
        return `
            <div class="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-slate-700 transition text-xs">
                <div class="flex items-center gap-2.5 min-w-0">
                    <span class="text-[11px] font-mono text-slate-500 w-5 text-right flex-shrink-0">${i + 1}.</span>
                    <span class="text-lg flex-shrink-0">${av.icon}</span>
                    <div class="min-w-0">
                        <span class="font-bold text-white block truncate">${s.nomReal || s.alies}</span>
                        <span class="text-[10px] text-slate-400">
                            ${s.alies ? `<span class="text-blue-300">«${s.alies}»</span> • ` : ''}
                            <span class="px-1.5 py-0.2 rounded bg-slate-800 text-slate-300 font-bold">1r ${s.grupId ? s.grupId.replace('1', '') : ''} (${s.classeId})</span>
                        </span>
                    </div>
                </div>
                <button type="button" data-holder-student-id="${s.id}" data-holder-action="${isHolder ? 'revoke' : 'grant'}" class="btn-holder-toggle-badge px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer flex-shrink-0 ${isHolder ? 'bg-rose-950/70 hover:bg-rose-800 text-rose-300 border border-rose-700/60' : 'bg-emerald-900/70 hover:bg-emerald-700 text-emerald-200 border border-emerald-600/60'}">
                    ${isHolder ? '✕ Retirar' : '➕ Atorgar'}
                </button>
            </div>
        `;
    }).join('');

    container.innerHTML = `
        <div id="modal-badge-holders-backdrop" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fade-in">
            <div class="bg-slate-900 border border-purple-500/50 rounded-3xl max-w-2xl w-full p-6 shadow-2xl text-slate-100 max-h-[90vh] flex flex-col">
                <!-- Capçalera -->
                <div class="flex items-start justify-between gap-4 pb-4 mb-4 border-b border-slate-800">
                    <div class="flex items-center gap-3.5">
                        <div class="w-16 h-16 rounded-2xl bg-slate-950 border border-slate-700 p-1.5 flex items-center justify-center flex-shrink-0">
                            <img src="${badge.imatge}" alt="${badge.nom}" class="w-full h-full object-contain" onerror="this.src='assets/insignies/Ins_Esp_01_Benvingut.jpg'" />
                        </div>
                        <div>
                            <div class="flex items-center gap-2 flex-wrap">
                                <span class="font-mono text-[10px] text-slate-400">${badge.id}</span>
                                <span class="text-[10px] font-bold px-2 py-0.5 rounded-full border ${catStyle.badgePill}">${catStyle.icon || '🎖️'} ${catStyle.nom}</span>
                                <span class="text-[10px] font-black text-amber-300">${badge.punts > 0 ? `+${badge.punts} XP` : `${badge.punts} XP`}</span>
                                ${badge.monedes > 0 ? `<span class="text-[10px] font-black text-yellow-300">🪙 +${badge.monedes}</span>` : ''}
                                ${(() => {
                                    const qLimit = state.getClassQuotaCoinLimit(badge.id);
                                    if (!qLimit) return '';
                                    if (filterClasse !== 'TOTES_MEUES') {
                                        const qs = state.getClassQuotaCoinStatus(badge.id, filterClasse);
                                        return `<span class="text-[10px] font-black px-2 py-0.5 rounded-full ${qs.remaining > 0 ? 'bg-yellow-950/90 text-yellow-300 border border-yellow-500/60' : 'bg-slate-800 text-slate-400 border border-slate-700'}">🪙 ${qs.remaining}/${qs.limit} en joc (${filterClasse})</span>`;
                                    }
                                    return `<span class="text-[10px] font-black px-2 py-0.5 rounded-full bg-yellow-950/90 text-yellow-300 border border-yellow-500/60">🪙 +1 (${qLimit === 1 ? '1r' : `${qLimit} primers`}/classe)</span>`;
                                })()}
                            </div>
                            <h3 class="text-lg font-black text-white mt-0.5">${badge.nom}</h3>
                            <p class="text-[11px] text-slate-400 mt-0.5">${badge.descripcio || ''}</p>
                        </div>
                    </div>
                    <button type="button" id="btn-close-badge-holders" class="text-slate-400 hover:text-white text-xl px-2 py-1 rounded-lg hover:bg-slate-800 transition cursor-pointer">✕</button>
                </div>

                <!-- Filtre per classe i grup -->
                <div class="flex flex-col gap-2.5 mb-4">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <div class="flex flex-wrap items-center gap-1.5">
                            ${teacherClasses.map(c => {
                                const cCount = allTeacherStudents.filter(s => s.classeId === c.id && state.getStudentBadges(s.id).includes(badgeId)).length;
                                return `
                                    <button type="button" data-bh-classe="${c.id}" class="btn-bh-classe px-3 py-1.5 rounded-xl text-xs font-black transition cursor-pointer ${filterClasse === c.id ? 'bg-purple-600 text-white shadow' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                                        🏫 ${c.id} (${cCount})
                                    </button>
                                `;
                            }).join('')}
                            ${teacherClasses.length > 1 ? `
                                <button type="button" data-bh-classe="TOTES_MEUES" class="btn-bh-classe px-3 py-1.5 rounded-xl text-xs font-black transition cursor-pointer ${filterClasse === 'TOTES_MEUES' ? 'bg-purple-600 text-white shadow' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                                    👥 Totes (${allTeacherStudents.filter(s => state.getStudentBadges(s.id).includes(badgeId)).length})
                                </button>
                            ` : ''}
                        </div>

                        <div class="flex items-center gap-1.5">
                            <button type="button" data-bh-tab="missing" class="btn-bh-tab px-3 py-1.5 rounded-xl text-xs font-black transition cursor-pointer ${activeSubTab === 'missing' ? 'bg-amber-600 text-white shadow' : 'bg-slate-800 text-slate-400 hover:text-white'}">
                                ⏳ Pendents (${missing.length})
                            </button>
                            <button type="button" data-bh-tab="holders" class="btn-bh-tab px-3 py-1.5 rounded-xl text-xs font-black transition cursor-pointer ${activeSubTab === 'holders' ? 'bg-emerald-600 text-white shadow' : 'bg-slate-800 text-slate-400 hover:text-white'}">
                                ✅ La tenen (${holders.length})
                            </button>
                        </div>
                    </div>

                    ${availableGrups.length > 1 ? `
                        <div class="flex flex-wrap items-center gap-1.5">
                            <span class="text-[10px] font-black uppercase text-slate-400 mr-1">Grup:</span>
                            <button type="button" data-bh-grup="TOTS" class="btn-bh-grup px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${effectiveGrup === 'TOTS' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'}">
                                Tots els grups
                            </button>
                            ${availableGrups.map(g => {
                                const gCount = classStudents.filter(s => s.grupId === g && state.getStudentBadges(s.id).includes(badgeId)).length;
                                return `
                                    <button type="button" data-bh-grup="${g}" class="btn-bh-grup px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${effectiveGrup === g ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'}">
                                        1r ${g.replace('1', '')} (${gCount})
                                    </button>
                                `;
                            }).join('')}
                        </div>
                    ` : ''}
                </div>

                <!-- Llistat d'alumnes -->
                <div class="space-y-2 overflow-y-auto flex-1 pr-1 custom-scrollbar">
                    ${listHtml}
                </div>
            </div>
        </div>
    `;

    const close = () => { container.innerHTML = ''; };
    document.getElementById('btn-close-badge-holders')?.addEventListener('click', close);
    document.getElementById('modal-badge-holders-backdrop')?.addEventListener('click', (e) => {
        if (e.target.id === 'modal-badge-holders-backdrop') close();
    });

    document.querySelectorAll('.btn-bh-classe').forEach(btn => {
        btn.addEventListener('click', () => {
            sound.playClick();
            openBadgeHoldersModal(badgeId, btn.getAttribute('data-bh-classe'), activeSubTab, 'TOTS');
        });
    });

    document.querySelectorAll('.btn-bh-grup').forEach(btn => {
        btn.addEventListener('click', () => {
            sound.playClick();
            openBadgeHoldersModal(badgeId, filterClasse, activeSubTab, btn.getAttribute('data-bh-grup'));
        });
    });

    document.querySelectorAll('.btn-bh-tab').forEach(btn => {
        btn.addEventListener('click', () => {
            sound.playClick();
            openBadgeHoldersModal(badgeId, filterClasse, btn.getAttribute('data-bh-tab'), effectiveGrup);
        });
    });

    document.querySelectorAll('.btn-holder-toggle-badge').forEach(btn => {
        btn.addEventListener('click', () => {
            const sId = btn.getAttribute('data-holder-student-id');
            const action = btn.getAttribute('data-holder-action');
            const isRevoke = action === 'revoke';
            if (isRevoke && !confirm(`Vols retirar la insígnia «${badge.nom}» a este alumne?`)) {
                return;
            }
            state.assignBadgeToSelectedStudents(badgeId, [sId], isRevoke);
            sound.playSuccess();
            renderAdmin();
            openBadgeHoldersModal(badgeId, filterClasse, activeSubTab, effectiveGrup);
        });
    });
}
