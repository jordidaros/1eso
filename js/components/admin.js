// Panell de Control del Professorat (Avaluació, Obertura de Reptes i Exportació)
import { state } from '../state.js';
import { BLOCS } from '../data/continguts.js';
import { supabaseManager } from '../supabaseClient.js';
import { sound } from '../audio.js';
import { getLevelForXP, INSIGNIES } from '../data/gamificacio.js';
import { AVATARS } from '../data/defaultStudents.js';

let activeAdminTab = 'control'; // 'control', 'notes', 'respostes', 'supabase'
let selectedClasseForControl = null;
let selectedClasseForNotes = 'TOTES_MEUES';
let selectedGrupForNotes = 'TOTS';
let searchQueryNotes = '';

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
            <button data-tab="usuaris" class="btn-admin-tab px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all ${activeAdminTab === 'usuaris' ? 'bg-purple-600 text-white shadow-lg' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                🔐 Usuaris i Accés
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
    } else if (activeAdminTab === 'usuaris') {
        contentHtml = renderUsuarisTab();
    } else if (activeAdminTab === 'supabase') {
        contentHtml = renderSupabaseTab();
    }

    // Llista d'alumnes per a la previsualització ràpida
    const previewStudents = state.students.filter(s => teacherClassIds.includes(s.classeId));
    previewStudents.sort((a, b) => (a.nomReal || a.alies || '').localeCompare(b.nomReal || b.alies || ''));
    const previewOptionsHtml = previewStudents.map(s => `
        <option value="${s.id}">${s.nomReal || s.alies} (${s.classeId} - ${s.grupId})</option>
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
                            <span>👁️</span> Simular:
                        </span>
                        <select id="sel-preview-student" class="bg-slate-900 border border-amber-700/60 text-xs font-bold text-amber-200 rounded-lg px-2.5 py-1 focus:outline-none focus:border-amber-400 max-w-[190px] truncate">
                            <option value="">Tria un alumne real...</option>
                            ${previewOptionsHtml}
                        </select>
                        <button id="btn-preview-virtual-demo" type="button" class="px-2.5 py-1 rounded-lg bg-indigo-600/90 hover:bg-indigo-500 text-white text-[11px] font-black border border-indigo-400/50 shadow transition flex items-center gap-1 whitespace-nowrap" title="Simula un alumne virtual avançat (Nivell 4, 825 XP, medalles) sense que aparega mai als rànquings">
                            <span>🧪</span> Demo Avançat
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

    const currentMecaLevel = state.getMecaMaxUnlockedLevel();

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
                            <span>⌨️</span> Gimnàs de Mecanografia: Desbloqueig de Nivells
                        </h4>
                        <p class="text-xs text-slate-400 mt-0.5">Controla quants nivells estan oberts per a la pràctica de l'alumnat. Pots obrir-los en blocs de 5 en 5.</p>
                    </div>
                    <div class="flex items-center gap-2 bg-slate-950 px-3.5 py-1.5 rounded-xl border border-slate-800 shadow-inner">
                        <span class="text-xs text-slate-400 font-semibold">Oberts actualment:</span>
                        <span class="text-sm font-black ${currentMecaLevel === 0 ? 'text-rose-400' : 'text-amber-400'}">
                            ${currentMecaLevel === 0 ? '🔒 Tots Tancats (0 de 15)' : `Nivells 1 a ${currentMecaLevel} (de 15)`}
                        </span>
                    </div>
                </div>

                <!-- Botons ràpids en blocs -->
                <div class="grid grid-cols-1 sm:grid-cols-4 gap-2.5 mb-3">
                    <button type="button" data-meca-set="0" class="btn-set-meca-level p-3 rounded-2xl border text-left transition flex items-center justify-between cursor-pointer ${currentMecaLevel === 0 ? 'bg-rose-950/70 border-rose-400 text-rose-200 ring-2 ring-rose-400/50' : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700'}">
                        <div>
                            <span class="text-xs font-black block">🔒 Tots Tancats</span>
                            <span class="text-[10px] text-slate-400">Gimnàs en preparació (0 nivells)</span>
                        </div>
                        ${currentMecaLevel === 0 ? '<span class="text-rose-400 font-bold text-xs">✓ Actiu</span>' : ''}
                    </button>
                    <button type="button" data-meca-set="5" class="btn-set-meca-level p-3 rounded-2xl border text-left transition flex items-center justify-between cursor-pointer ${currentMecaLevel === 5 ? 'bg-amber-950/70 border-amber-400 text-amber-200 ring-2 ring-amber-400/50' : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700'}">
                        <div>
                            <span class="text-xs font-black block">🎯 Bloc 1 (Nivells 1 a 5)</span>
                            <span class="text-[10px] text-slate-400">Iniciació bàsica (asdf jklñ)</span>
                        </div>
                        ${currentMecaLevel === 5 ? '<span class="text-amber-400 font-bold text-xs">✓ Actiu</span>' : ''}
                    </button>
                    <button type="button" data-meca-set="10" class="btn-set-meca-level p-3 rounded-2xl border text-left transition flex items-center justify-between cursor-pointer ${currentMecaLevel === 10 ? 'bg-indigo-950/70 border-indigo-400 text-indigo-200 ring-2 ring-indigo-400/50' : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700'}">
                        <div>
                            <span class="text-xs font-black block">🔓 Bloc 2 (Nivells 1 a 10)</span>
                            <span class="text-[10px] text-slate-400">Intermedi (files sup. i inf.)</span>
                        </div>
                        ${currentMecaLevel === 10 ? '<span class="text-indigo-400 font-bold text-xs">✓ Actiu</span>' : ''}
                    </button>
                    <button type="button" data-meca-set="15" class="btn-set-meca-level p-3 rounded-2xl border text-left transition flex items-center justify-between cursor-pointer ${currentMecaLevel === 15 ? 'bg-emerald-950/70 border-emerald-400 text-emerald-200 ring-2 ring-emerald-400/50' : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700'}">
                        <div>
                            <span class="text-xs font-black block">🏆 Bloc 3 (Nivells 1 a 15)</span>
                            <span class="text-[10px] text-slate-400">Tots oberts (xifres i signes)</span>
                        </div>
                        ${currentMecaLevel === 15 ? '<span class="text-emerald-400 font-bold text-xs">✓ Actiu</span>' : ''}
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

    // 4. Cerca per text (Nom, NIA o Àlies)
    if (searchQueryNotes.trim()) {
        const q = searchQueryNotes.trim().toLowerCase();
        list = list.filter(s => 
            (s.nomReal && s.nomReal.toLowerCase().includes(q)) ||
            (s.alies && s.alies.toLowerCase().includes(q)) ||
            (s.nia && s.nia.toString().toLowerCase().includes(q))
        );
    }

    // Ordenar per nom real o àlies
    list.sort((a, b) => (a.nomReal || a.alies || '').localeCompare(b.nomReal || b.alies || ''));

    const totalPossiblesXP = 1100; // Puntuació base del curs

    // Càlcul d'estadístiques per al resum superior
    const totalAlumnes = list.length;
    const totalXPGeneral = list.reduce((sum, s) => sum + (s.punts || 0), 0);
    const mitjanaXP = totalAlumnes > 0 ? Math.round(totalXPGeneral / totalAlumnes) : 0;
    const totalPuntsAules = list.reduce((sum, s) => sum + (state.getStudentPoints(s).aules), 0);
    const totalPuntsWeb = list.reduce((sum, s) => sum + (state.getStudentPoints(s).web), 0);

    const rowsHtml = list.length === 0 ? `
        <tr>
            <td colspan="9" class="text-center py-10 text-slate-400 text-xs">
                No hi ha cap alumne registrat amb els filtres seleccionats. Utilitza els botons superiors per a afegir o importar alumnes.
            </td>
        </tr>
    ` : list.map((s, idx) => {
        const pts = state.getStudentPoints(s);
        const lvl = getLevelForXP(pts.total);
        const avatar = AVATARS.find(a => a.id === s.avatar) || AVATARS[0];
        const numBadges = (s.insignies || []).length;

        return `
            <tr class="border-b border-slate-800/80 hover:bg-slate-800/40 text-slate-300 text-xs transition">
                <td class="px-2.5 py-2.5 font-mono text-slate-500 text-[11px]">${idx + 1}</td>
                <td class="px-3 py-2.5 font-bold text-white whitespace-nowrap">
                    ${s.nomReal || '<span class="text-slate-500 font-normal italic">Sense nom real</span>'}
                    <span class="text-[10px] text-slate-500 font-mono font-normal block leading-tight">NIA: ${s.nia || '-'}</span>
                </td>
                <td class="px-2.5 py-2.5 whitespace-nowrap">
                    <span class="inline-flex items-center gap-1.5">
                        <span>${avatar.icon}</span>
                        <span class="font-bold ${s.alies ? 'text-blue-300' : 'text-slate-500 italic text-[11px]'}">
                            ${s.alies || 'Pendent'}
                        </span>
                    </span>
                </td>
                <td class="px-2.5 py-2.5 whitespace-nowrap font-medium text-slate-400">
                    <span class="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] font-bold">1r ${s.grupId ? s.grupId.replace('1', '') : ''}</span>
                    <span class="text-[10px] text-slate-500">(${s.classeId})</span>
                </td>
                
                <!-- 1. Punts Aules (Bloc 1) amb edició inline -->
                <td class="px-2.5 py-2 bg-amber-950/20 border-x border-amber-900/30 text-center whitespace-nowrap">
                    <div class="inline-flex items-center gap-1 justify-center">
                        <input type="number" min="0" max="2500" step="5" value="${pts.aules}" data-student-id="${s.id}" title="Prem Enter o canvia el valor per guardar automàticament" class="input-inline-aules w-16 bg-slate-950 border border-slate-700 hover:border-amber-500 focus:border-amber-400 rounded-lg px-2 py-1 text-center font-black text-amber-300 text-xs focus:outline-none transition shadow-inner" />
                        <span class="text-[10px] text-slate-500 font-bold">XP</span>
                    </div>
                </td>

                <!-- 2. Punts Plataforma (Web) -->
                <td class="px-2.5 py-2.5 bg-blue-950/20 border-r border-blue-900/30 text-center whitespace-nowrap font-black text-cyan-300">
                    ${pts.web} <span class="text-[10px] font-normal text-slate-500">XP</span>
                </td>

                <!-- 3. Total Acumulat (XP) -->
                <td class="px-2.5 py-2.5 bg-purple-950/20 border-r border-purple-900/30 text-center whitespace-nowrap">
                    <span class="font-black text-amber-400 text-sm">⚡ ${pts.total}</span> <span class="text-[10px] text-slate-500 font-bold">XP</span>
                </td>

                <!-- Nivell automàtic -->
                <td class="px-2.5 py-2.5 whitespace-nowrap">
                    <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-black ${lvl.colorBadge || 'bg-slate-800 text-slate-200 border border-slate-700'}" title="${lvl.descripcio || ''}">
                        <span>${lvl.emblema || '👑'}</span> N${lvl.nivell}: ${lvl.nom}
                    </span>
                </td>

                <!-- Accions: Insígnies manuals, Editar i Simular -->
                <td class="px-2.5 py-2.5 text-center whitespace-nowrap">
                    <div class="flex items-center justify-center gap-1.5">
                        <button data-student-id="${s.id}" title="Assignar o retirar insígnies i mèrits" class="btn-manage-badges px-2.5 py-1 rounded-lg bg-purple-900/70 hover:bg-purple-800 text-purple-200 border border-purple-700/60 font-bold text-[11px] transition hover:scale-105 flex items-center gap-1">
                            <span>🏅</span> <span>${numBadges > 0 ? `${numBadges}` : 'Mèrits'}</span>
                        </button>
                        <button data-student-id="${s.id}" title="Editar dades, contrasenya, àlies, monedes o eliminar alumne" class="btn-edit-student-row px-2 py-1 rounded-lg bg-blue-950/70 hover:bg-blue-800 text-blue-200 border border-blue-700/60 font-bold text-[11px] transition hover:scale-105">
                            ✏️
                        </button>
                        <button data-student-id="${s.id}" title="Previsualitzar la plataforma com a este alumne" class="btn-preview-student-row px-2 py-1 rounded-lg bg-slate-800 hover:bg-amber-900/60 text-slate-300 hover:text-amber-200 border border-slate-700 font-bold text-[11px] transition hover:scale-105">
                            👁️
                        </button>
                    </div>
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
            <!-- Targetes de resum estadístic -->
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                <div class="bg-slate-950/70 border border-slate-800 p-3.5 rounded-2xl">
                    <span class="text-[10px] font-black uppercase tracking-wider text-slate-400 block">Alumnes en llista</span>
                    <span class="text-xl font-black text-white">${totalAlumnes}</span>
                </div>
                <div class="bg-amber-950/30 border border-amber-900/40 p-3.5 rounded-2xl">
                    <span class="text-[10px] font-black uppercase tracking-wider text-amber-400 block">Punts Aules (Bloc 1)</span>
                    <span class="text-xl font-black text-amber-300">${totalPuntsAules} <span class="text-xs font-semibold text-amber-500">XP</span></span>
                </div>
                <div class="bg-blue-950/30 border border-blue-900/40 p-3.5 rounded-2xl">
                    <span class="text-[10px] font-black uppercase tracking-wider text-cyan-400 block">Punts Plataforma (Web)</span>
                    <span class="text-xl font-black text-cyan-300">${totalPuntsWeb} <span class="text-xs font-semibold text-cyan-500">XP</span></span>
                </div>
                <div class="bg-purple-950/30 border border-purple-900/40 p-3.5 rounded-2xl">
                    <span class="text-[10px] font-black uppercase tracking-wider text-purple-400 block">Mitjana Total per Alumne</span>
                    <span class="text-xl font-black text-purple-200">${mitjanaXP} <span class="text-xs font-semibold text-purple-400">XP</span></span>
                </div>
            </div>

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

                    <div>
                        <label class="block text-[11px] font-black text-slate-400 uppercase mb-1">Busca ràpida</label>
                        <input id="input-search-notes" type="text" placeholder="🔍 Nom, NIA o Àlies..." value="${searchQueryNotes}" class="bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 rounded-xl px-3 py-2 w-48 sm:w-56 focus:border-purple-500 focus:outline-none placeholder-slate-500" />
                    </div>
                </div>

                <div class="flex flex-wrap items-center gap-2">
                    <button id="btn-admin-add-student" class="px-3.5 py-2 bg-purple-700 hover:bg-purple-600 text-white font-extrabold text-xs rounded-xl shadow-md transition hover:scale-105 flex items-center gap-1.5">
                        <span>👤</span> Afegir Alumne
                    </button>
                    <button id="btn-admin-bulk-import" class="px-3.5 py-2 bg-indigo-700 hover:bg-indigo-600 text-white font-extrabold text-xs rounded-xl shadow-md transition hover:scale-105 flex items-center gap-1.5">
                        <span>📋</span> Importar Alumnes
                    </button>
                    <button id="btn-admin-bulk-badge" class="px-3.5 py-2 bg-gradient-to-r from-purple-700 to-pink-700 hover:from-purple-600 hover:to-pink-600 text-white font-extrabold text-xs rounded-xl shadow-md transition hover:scale-105 flex items-center gap-1.5" title="Atorgar una insígnia a tota la classe o a un grup">
                        <span>🏅</span> Insígnia en Bloc
                    </button>
                    <button id="btn-admin-import-aules" class="px-3.5 py-2 bg-amber-600 hover:bg-amber-500 text-white font-extrabold text-xs rounded-xl shadow-md transition hover:scale-105 flex items-center gap-1.5" title="Actualitzar o importar punts de les tasques d'Aules">
                        <span>📁</span> Punts Aules
                    </button>
                    <button id="btn-export-csv" class="px-3.5 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-xs rounded-xl shadow-lg transition hover:scale-105 flex items-center gap-1.5">
                        <span>📥</span> CSV
                    </button>
                </div>
            </div>

            <!-- Taula -->
            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="bg-slate-950/80 border-b border-slate-800 text-[11px] font-black uppercase tracking-wider text-slate-400">
                            <th class="px-2.5 py-3 w-8">#</th>
                            <th class="px-3 py-3">Nom i Cognoms (Privat)</th>
                            <th class="px-2.5 py-3">Àlies Públic</th>
                            <th class="px-2.5 py-3">Grup</th>
                            <th class="px-2.5 py-3 bg-amber-950/30 text-amber-300 border-x border-amber-900/40 text-center">📁 Punts Aules (B1)</th>
                            <th class="px-2.5 py-3 bg-blue-950/30 text-cyan-300 border-r border-blue-900/40 text-center">💻 Punts Web</th>
                            <th class="px-2.5 py-3 bg-purple-950/30 text-amber-400 border-r border-purple-900/40 text-center">⚡ Total XP</th>
                            <th class="px-2.5 py-3">👑 Nivell</th>
                            <th class="px-2.5 py-3 text-center">Accions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${rowsHtml}
                    </tbody>
                </table>
            </div>
            <p class="text-[11px] text-slate-500 mt-4 text-center">
                💡 <strong>Edició ràpida de Punts d'Aules:</strong> Pots canviar el número de la columna taronja directament sobre la casella i prémer Enter. Es guardarà automàticament i recalcularà el Total XP i el Nivell!
            </p>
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

    // Control de desbloqueig de nivells de mecanografia
    document.querySelectorAll('.btn-set-meca-level').forEach(btn => {
        btn.addEventListener('click', () => {
            const raw = parseInt(btn.getAttribute('data-meca-set'), 10);
            const lvl = isNaN(raw) ? 0 : raw;
            state.setMecaMaxUnlockedLevel(lvl);
            sound.playSuccess();
            renderAdmin();
        });
    });

    document.getElementById('btn-meca-dec')?.addEventListener('click', () => {
        const cur = state.getMecaMaxUnlockedLevel();
        if (cur > 0) {
            state.setMecaMaxUnlockedLevel(cur - 1);
            sound.playClick();
            renderAdmin();
        }
    });

    document.getElementById('btn-meca-inc')?.addEventListener('click', () => {
        const cur = state.getMecaMaxUnlockedLevel();
        if (cur < 15) {
            state.setMecaMaxUnlockedLevel(cur + 1);
            sound.playSuccess();
            renderAdmin();
        }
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
        state.startPreviewMode('__VIRTUAL_DEMO__');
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
        window.dispatchEvent(new CustomEvent('open-add-student-modal', { detail: { classeId: selectedClasseForControl } }));
    });
    document.getElementById('btn-users-bulk-import')?.addEventListener('click', () => {
        window.dispatchEvent(new CustomEvent('open-bulk-import-modal', { detail: { classeId: selectedClasseForControl } }));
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
            detail: { classeId: selectedClasseForControl }
        }));
    });

    document.getElementById('btn-admin-bulk-import')?.addEventListener('click', () => {
        window.dispatchEvent(new CustomEvent('open-bulk-import-modal', {
            detail: { classeId: selectedClasseForControl }
        }));
    });

    // Assignar Insígnies en Bloc
    document.getElementById('btn-admin-bulk-badge')?.addEventListener('click', () => {
        showBulkBadgeModal();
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
}

function exportToCSV() {
    const teacher = state.currentTeacher || state.teachers[0];
    const teacherClassIds = state.getTeacherClassIds();

    let list = state.students.filter(s => teacherClassIds.includes(s.classeId));
    if (selectedClasseForNotes !== 'TOTES_MEUES') list = list.filter(s => s.classeId === selectedClasseForNotes);
    if (selectedGrupForNotes !== 'TOTS') list = list.filter(s => s.grupId === selectedGrupForNotes);

    list.sort((a, b) => (a.nomReal || a.alies || '').localeCompare(b.nomReal || b.alies || ''));

    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += 'Nom_Real,NIA,Alies,Classe,Grup,Contrasenya,Punts_Aules_B1,Punts_Plataforma_Web,Total_XP,Nivell,Nota_Sobre_10\n';

    list.forEach(s => {
        const pts = state.getStudentPoints(s);
        const lvl = getLevelForXP(pts.total);
        const nota = Math.min(10, (pts.total / 1100) * 10).toFixed(1);
        csvContent += `"${s.nomReal || ''}","${s.nia || ''}","${s.alies || ''}","${s.classeId}","${s.grupId || ''}","${s.password || s.pin || ''}","${pts.aules}","${pts.web}","${pts.total}","N${lvl.nivell} - ${lvl.nom}","${nota}"\n`;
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

    // Llistat d'insígnies manuals (Especials, Kahoot i Convivència)
    // Llistat complet d'insígnies per categories
    const specialBadges = INSIGNIES.filter(b => b.categoria === 'ESPECIAL' || b.categoria.startsWith('KAHOOT'));
    const blocBadges = INSIGNIES.filter(b => b.categoria === 'SUPERAT' || b.categoria === 'PRO');
    const activitatBadges = INSIGNIES.filter(b => b.categoria === 'ACTIVITAT');
    const penaltyBadges = INSIGNIES.filter(b => b.categoria === 'PENALITZACIO');

    const renderBadgeItem = (b) => {
        const hasBadge = assignedBadges.includes(b.id);
        const isNegative = b.categoria === 'PENALITZACIO';
        return `
            <div class="flex items-center justify-between p-3 rounded-2xl ${hasBadge ? (isNegative ? 'bg-rose-950/40 border border-rose-700/60' : 'bg-purple-950/50 border border-purple-600/60 shadow-md') : 'bg-slate-800/60 border border-slate-700/60 opacity-80 hover:opacity-100'} transition-all">
                <div class="flex items-center gap-3">
                    <img src="${b.imatge}" alt="${b.nom}" class="w-10 h-10 rounded-xl object-contain bg-slate-950 border ${hasBadge ? (isNegative ? 'border-rose-500' : 'border-amber-400') : 'border-slate-700'} shadow" />
                    <div>
                        <div class="flex items-center gap-2">
                            <span class="text-xs font-black text-white">${b.nom}</span>
                            <span class="text-[10px] font-black px-1.5 py-0.2 rounded-full ${b.punts > 0 ? 'bg-amber-950 text-amber-300 border border-amber-600' : (b.punts < 0 ? 'bg-rose-950 text-rose-300 border border-rose-600' : 'bg-slate-800 text-slate-300')}">
                                ${b.punts > 0 ? `+${b.punts} XP` : (b.punts < 0 ? `${b.punts} XP` : '0 XP')}
                            </span>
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
                            NIA: <span class="font-mono text-cyan-300 font-bold">${student.nia || '-'}</span> • Total: <strong class="text-amber-400 font-black">${pts.total} XP</strong> • Nivell: <span class="text-purple-300 font-extrabold">N${lvl.nivell}: ${lvl.nom}</span>
                        </p>
                    </div>
                </div>

                <!-- Llistat amb scroll -->
                <div class="overflow-y-auto pr-1 space-y-6 flex-1">
                    <!-- Insígnies Especials i Mèrits -->
                    <div>
                        <h4 class="text-xs font-black uppercase tracking-wider text-purple-300 mb-2.5 flex items-center gap-1.5">
                            <span>⭐</span> Mèrits Especials i Podi Kahoot (+XP)
                        </h4>
                        <div class="space-y-2">
                            ${specialBadges.map(renderBadgeItem).join('')}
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
                        <div class="space-y-2">
                            ${penaltyBadges.map(renderBadgeItem).join('')}
                        </div>
                    </div>
                </div>
                            <span>⚠️</span> Convivència i Incidències d'Aula (-XP)
                        </h4>
                        <div class="space-y-2">
                            ${penaltyBadges.map(renderBadgeItem).join('')}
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
export function showBulkBadgeModal() {
    const container = document.getElementById('modal-container');
    if (!container) return;

    const teacherClasses = state.getTeacherClasses();
    const teacherClassIds = state.getTeacherClassIds();
    const availableGroups = Array.from(new Set(teacherClasses.flatMap(c => c.grups || [])));

    // Catàleg d'insígnies complet organitzat per categories
    const specialBadges = INSIGNIES.filter(b => b.categoria === 'ESPECIAL' || b.categoria.startsWith('KAHOOT'));
    const blocBadges = INSIGNIES.filter(b => b.categoria === 'SUPERAT' || b.categoria === 'PRO');
    const activitatBadges = INSIGNIES.filter(b => b.categoria === 'ACTIVITAT');
    const penaltyBadges = INSIGNIES.filter(b => b.categoria === 'PENALITZACIO');

    const badgeOptionsHtml = `
        <optgroup label="⭐ Mèrits Especials i Podi Kahoot (+XP)">
            ${specialBadges.map(b => `<option value="${b.id}" ${b.id === 'ESP_01' ? 'selected' : ''}>${b.nom} (${b.punts > 0 ? `+${b.punts}` : b.punts} XP)</option>`).join('')}
        </optgroup>
        <optgroup label="🥇 Insígnies de Bloc i PRO (+XP)">
            ${blocBadges.map(b => `<option value="${b.id}">${b.nom} (${b.punts > 0 ? `+${b.punts}` : b.punts} XP)</option>`).join('')}
        </optgroup>
        <optgroup label="📘 Activitats i Reptes Curriculars (+XP)">
            ${activitatBadges.map(b => `<option value="${b.id}">${b.nom} (${b.punts > 0 ? `+${b.punts}` : b.punts} XP)</option>`).join('')}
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
                                ${teacherClasses.map(c => `<option value="CLASSE:${c.id}">Classe ${c.nom} (${c.id})</option>`).join('')}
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
            alert(`✅ S'ha ${actionText} la insígnia «${res.badge.nom}» a ${res.updated} alumnes dels ${res.totalTargeted} seleccionats!`);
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
