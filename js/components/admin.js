// Panell de Control del Professorat (Avaluació, Obertura de Reptes i Exportació)
import { state } from '../state.js';
import { BLOCS } from '../data/continguts.js';
import { supabaseManager } from '../supabaseClient.js';
import { sound } from '../audio.js';

let activeAdminTab = 'control'; // 'control', 'notes', 'respostes', 'supabase'
let selectedClasseForControl = null;
let selectedClasseForNotes = 'TOTES_MEUES';
let selectedGrupForNotes = 'TOTS';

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
    const isAdmin = teacher.id === 'admin';

    // Si no és l'administrador i s'intentava entrar a supabase, redirigir a control
    if (activeAdminTab === 'supabase' && !isAdmin) {
        activeAdminTab = 'control';
    }

    // Validar seleccions
    if (!selectedClasseForControl || !teacherClassIds.includes(selectedClasseForControl)) {
        selectedClasseForControl = teacherClassIds[0] || 'BCE';
    }
    if (selectedClasseForNotes !== 'TOTES_MEUES' && !teacherClassIds.includes(selectedClasseForNotes)) {
        selectedClasseForNotes = 'TOTES_MEUES';
    }

    const navTabsHtml = `
        <div class="flex flex-wrap gap-2 mb-6 border-b border-slate-800 pb-3">
            <button data-tab="control" class="btn-admin-tab px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all ${activeAdminTab === 'control' ? 'bg-purple-600 text-white shadow-lg' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                🎛️ Control d'Aula (Obrir/Tancar)
            </button>
            <button data-tab="notes" class="btn-admin-tab px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all ${activeAdminTab === 'notes' ? 'bg-purple-600 text-white shadow-lg' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                📊 Qualificacions i CSV
            </button>
            <button data-tab="respostes" class="btn-admin-tab px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all ${activeAdminTab === 'respostes' ? 'bg-purple-600 text-white shadow-lg' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                📝 Opinions i Treballs (Repte 7)
            </button>
            ${isAdmin ? `
            <button data-tab="supabase" class="btn-admin-tab px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all ${activeAdminTab === 'supabase' ? 'bg-purple-600 text-white shadow-lg' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                ☁️ Núvol (Supabase)
            </button>
            ` : ''}
        </div>
    `;

    let contentHtml = '';
    if (activeAdminTab === 'control') {
        contentHtml = renderControlTab();
    } else if (activeAdminTab === 'notes') {
        contentHtml = renderNotesTab();
    } else if (activeAdminTab === 'respostes') {
        contentHtml = renderRespostesTab();
    } else if (activeAdminTab === 'supabase') {
        contentHtml = renderSupabaseTab();
    }

    main.innerHTML = `
        <div class="max-w-6xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
            <!-- Barra superior -->
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <button id="btn-exit-admin" class="flex items-center gap-2 text-xs sm:text-sm font-bold text-purple-300 bg-purple-950/60 hover:bg-purple-900/60 px-3.5 py-2 rounded-xl border border-purple-700/50 transition w-fit">
                    ← Tornar a la Vista d'Alumne
                </button>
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
        state.exitTeacherMode();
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
    const config = state.classConfig[selectedClasseForControl] || { reptesOberts: [] };

    // Selector de classe (només les classes del professor actual)
    const classButtons = teacherClasses.map(c => `
        <button data-sel-classe="${c.id}" class="btn-sel-control-classe px-4 py-2 rounded-xl text-xs font-extrabold transition-all ${c.id === selectedClasseForControl ? 'bg-purple-600 text-white shadow-md' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
            ${c.nom} (${c.id})
        </button>
    `).join('');

    // Llistat de tots els reptes amb interruptor
    let reptesTogglesHtml = '';
    BLOCS.forEach(bloc => {
        const toggles = bloc.reptes.map(r => {
            const isOpen = config.reptesOberts.includes(r.id);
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
        </div>
    `;
}

function renderNotesTab() {
    const teacherClasses = state.getTeacherClasses();
    const teacherClassIds = state.getTeacherClassIds();

    // 1. Filtrar estrictament pels grups/classes del professor actiu
    let list = state.students.filter(s => teacherClassIds.includes(s.classeId));

    // 2. Filtre de classe seleccionada
    if (selectedClasseForNotes !== 'TOTES_MEUES') {
        list = list.filter(s => s.classeId === selectedClasseForNotes);
    }

    // 3. Filtre de grup seleccionat
    if (selectedGrupForNotes !== 'TOTS') {
        list = list.filter(s => s.grupId === selectedGrupForNotes);
    }

    // Ordenar per nom real o àlies
    list.sort((a, b) => (a.nomReal || a.alies || '').localeCompare(b.nomReal || b.alies || ''));

    const totalPossiblesXP = 1100; // Puntuació base del curs

    const rowsHtml = list.length === 0 ? `
        <tr>
            <td colspan="8" class="text-center py-10 text-slate-400 text-xs">
                No hi ha cap alumne registrat amb els filtres seleccionats. Utilitza els botons superiors per a afegir o importar alumnes.
            </td>
        </tr>
    ` : list.map((s, idx) => {
        const punts = s.punts || 0;
        const notaEstimada = Math.min(10, (punts / totalPossiblesXP) * 10).toFixed(1);

        return `
            <tr class="border-b border-slate-800/80 hover:bg-slate-800/40 text-slate-300 text-xs sm:text-sm">
                <td class="px-4 py-3 font-mono text-slate-400">${idx + 1}</td>
                <td class="px-4 py-3 font-bold text-white">${s.nomReal || '<span class="text-slate-500 font-normal">Sense nom real</span>'}</td>
                <td class="px-4 py-3 font-mono text-cyan-300 font-bold text-xs">${s.nia || '-'}</td>
                <td class="px-4 py-3 text-slate-300 font-semibold">${s.alies ? `<span class="text-blue-300">${s.alies}</span>` : '<span class="text-slate-500 italic text-[11px]">Pendent d\'onboarding</span>'}</td>
                <td class="px-4 py-3 font-mono text-amber-400 text-xs">${s.password || s.pin || '-'}</td>
                <td class="px-4 py-3">${s.grupId ? `1r ${s.grupId.replace('1', '')}` : ''}</td>
                <td class="px-4 py-3 text-slate-400">${s.classeId}</td>
                <td class="px-4 py-3 font-black text-amber-400">${punts} XP</td>
                <td class="px-4 py-3 text-right font-black ${parseFloat(notaEstimada) >= 5 ? 'text-emerald-400' : 'text-rose-400'}">
                    ${notaEstimada} / 10
                </td>
            </tr>
        `;
    }).join('');

    // Opcions de classe només del professor
    const classOptionsHtml = `
        <option value="TOTES_MEUES" ${selectedClasseForNotes === 'TOTES_MEUES' ? 'selected' : ''}>Les meues classes (${teacherClassIds.join(', ')})</option>
        ${teacherClasses.map(c => `
            <option value="${c.id}" ${selectedClasseForNotes === c.id ? 'selected' : ''}>${c.nom}</option>
        `).join('')}
    `;

    // Opcions de grup només del professor
    const availableGroups = Array.from(new Set(teacherClasses.flatMap(c => c.grups || [])));
    const grupOptionsHtml = `
        <option value="TOTS" ${selectedGrupForNotes === 'TOTS' ? 'selected' : ''}>Tots els grups</option>
        ${availableGroups.map(g => `
            <option value="${g}" ${selectedGrupForNotes === g ? 'selected' : ''}>1r ESO ${g.replace('1', '')}</option>
        `).join('')}
    `;

    return `
        <div class="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl">
            <!-- Barra d'accions i filtres -->
            <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-800">
                <div class="flex flex-wrap items-center gap-3">
                    <div>
                        <label class="block text-[11px] font-black text-slate-400 uppercase mb-1">Filtrar per Classe</label>
                        <select id="sel-notes-classe" class="bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 rounded-xl px-3 py-2">
                            ${classOptionsHtml}
                        </select>
                    </div>

                    <div>
                        <label class="block text-[11px] font-black text-slate-400 uppercase mb-1">Filtrar per Grup</label>
                        <select id="sel-notes-grup" class="bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 rounded-xl px-3 py-2">
                            ${grupOptionsHtml}
                        </select>
                    </div>
                </div>

                <div class="flex flex-wrap items-center gap-2.5">
                    <button id="btn-admin-add-student" class="px-3.5 py-2 bg-purple-700 hover:bg-purple-600 text-white font-extrabold text-xs rounded-xl shadow-md transition hover:scale-105 flex items-center gap-1.5">
                        <span>👤</span> Afegir Alumne
                    </button>
                    <button id="btn-admin-bulk-import" class="px-3.5 py-2 bg-indigo-700 hover:bg-indigo-600 text-white font-extrabold text-xs rounded-xl shadow-md transition hover:scale-105 flex items-center gap-1.5">
                        <span>📋</span> Importar (Ítaca/Excel)
                    </button>
                    <button id="btn-export-csv" class="px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-xs rounded-xl shadow-lg transition hover:scale-105 flex items-center gap-1.5">
                        <span>📥</span> Exportar CSV
                    </button>
                </div>
            </div>

            <!-- Taula -->
            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="bg-slate-950/80 border-b border-slate-800 text-[11px] font-black uppercase tracking-wider text-slate-400">
                            <th class="px-4 py-3 w-10">#</th>
                            <th class="px-4 py-3">Nom i Cognoms (Privat)</th>
                            <th class="px-4 py-3">NIA (Usuari)</th>
                            <th class="px-4 py-3">Àlies Públic</th>
                            <th class="px-4 py-3">Contrasenya</th>
                            <th class="px-4 py-3">Grup</th>
                            <th class="px-4 py-3">Classe</th>
                            <th class="px-4 py-3">Punts XP</th>
                            <th class="px-4 py-3 text-right">Nota Sobre 10</th>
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

function setupTabEvents() {
    // Control de classe a la pestanya de control
    document.querySelectorAll('.btn-sel-control-classe').forEach(btn => {
        btn.addEventListener('click', () => {
            selectedClasseForControl = btn.getAttribute('data-sel-classe');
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

    // Filtres de notes
    document.getElementById('sel-notes-classe')?.addEventListener('change', (e) => {
        selectedClasseForNotes = e.target.value;
        renderAdmin();
    });

    document.getElementById('sel-notes-grup')?.addEventListener('change', (e) => {
        selectedGrupForNotes = e.target.value;
        renderAdmin();
    });

    // Botons d'afegir i importar alumne
    document.getElementById('btn-admin-add-student')?.addEventListener('click', () => {
        window.dispatchEvent(new CustomEvent('open-add-student-modal', {
            detail: { classeId: selectedClasseForControl }
        }));
    });

    document.getElementById('btn-admin-bulk-import')?.addEventListener('click', () => {
        window.dispatchEvent(new CustomEvent('open-bulk-import-modal', {
            detail: { classeId: selectedClasseForControl }
        }));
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
}

function exportToCSV() {
    const teacher = state.currentTeacher || state.teachers[0];
    const teacherClassIds = state.getTeacherClassIds();

    let list = state.students.filter(s => teacherClassIds.includes(s.classeId));
    if (selectedClasseForNotes !== 'TOTES_MEUES') list = list.filter(s => s.classeId === selectedClasseForNotes);
    if (selectedGrupForNotes !== 'TOTS') list = list.filter(s => s.grupId === selectedGrupForNotes);

    list.sort((a, b) => (a.nomReal || a.alies || '').localeCompare(b.nomReal || b.alies || ''));

    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += 'Nom_Real,NIA,Alies,Classe,Grup,Contrasenya,Punts_XP,Nota_Estimada_10\n';

    list.forEach(s => {
        const punts = s.punts || 0;
        const nota = Math.min(10, (punts / 1100) * 10).toFixed(1);
        csvContent += `"${s.nomReal || ''}","${s.nia || ''}","${s.alies || ''}","${s.classeId}","${s.grupId || ''}","${s.password || s.pin || ''}","${punts}","${nota}"\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    const fileLabel = selectedClasseForNotes === 'TOTES_MEUES' ? teacher.id : selectedClasseForNotes;
    link.setAttribute('download', `Qualificacions_${fileLabel}_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    sound.playSuccess();
}
