// Modals d'autenticació, selecció d'avatar, onboarding i gestió d'alumnat
import { state } from '../state.js';
import { AVATARS } from '../data/defaultStudents.js';
import { getLevelForXP, INSIGNIES, NIVELLS } from '../data/gamificacio.js';
import { sound } from '../audio.js';
import { supabaseManager } from '../supabase.js';

export function setupModals() {
    // Escolta d'esdeveniments personalitzats
    window.addEventListener('open-login-modal', () => showLoginModal());
    window.addEventListener('open-teacher-modal', () => showTeacherModal());
    window.addEventListener('open-avatar-modal', () => showAvatarModal());
    window.addEventListener('open-add-student-modal', (e) => showAddStudentModal(e.detail?.classeId));
    window.addEventListener('open-bulk-import-modal', (e) => showBulkImportModal(e.detail?.classeId));
    window.addEventListener('check-student-news', (e) => checkAndShowStudentNewsModal(e.detail?.student));
}

export function showLoginModal() {
    const container = document.getElementById('modal-container');
    if (!container) return;

    // Comprovar si ja hi ha un alumne guardat per a oferir accés directe ràpid
    let quickAccessHtml = '';
    if (state.currentStudent && state.currentStudent.alies) {
        const curAvatar = AVATARS.find(a => a.id === state.currentStudent.avatar) || AVATARS[0];
        quickAccessHtml = `
            <div class="mb-5 p-3.5 rounded-2xl bg-gradient-to-r from-blue-950/70 to-indigo-950/70 border border-blue-500/40 flex items-center justify-between">
                <div class="flex items-center gap-3">
                    <span class="text-3xl">${curAvatar.icon}</span>
                    <div class="text-left">
                        <span class="text-[10px] font-black uppercase tracking-wider text-blue-300 block">Sessió activa en este equip</span>
                        <span class="text-sm font-extrabold text-white">${state.currentStudent.alies}</span>
                        <span class="text-xs text-slate-400 ml-1.5 font-medium">(${state.currentStudent.grupId || state.currentStudent.classeId})</span>
                    </div>
                </div>
                <button type="button" id="btn-quick-access" class="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs shadow-md transition hover:scale-105">
                    Accés Directe ⚡
                </button>
            </div>
            <div class="relative flex py-2 items-center mb-4">
                <div class="flex-grow border-t border-slate-800"></div>
                <span class="flex-shrink mx-3 text-[10px] uppercase font-bold text-slate-500">o entra amb un altre NIA</span>
                <div class="flex-grow border-t border-slate-800"></div>
            </div>
        `;
    }

    container.innerHTML = `
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
            <div class="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative text-slate-100">
                <button id="modal-close" class="absolute top-5 right-5 text-slate-400 hover:text-white text-xl">✕</button>

                <div class="text-center mb-6">
                    <div class="w-16 h-16 mx-auto mb-3 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center text-3xl shadow-lg shadow-blue-500/30">
                        🚀
                    </div>
                    <h2 class="text-2xl font-black tracking-tight text-white">Identifica't com a Alumne/a</h2>
                    <p class="text-xs text-slate-400 mt-1">Introdueix el teu NIA i la teua contrasenya d'accés</p>
                </div>

                ${quickAccessHtml}

                <form id="form-student-login" class="space-y-4">
                    <div>
                        <label class="block text-xs font-bold text-slate-300 uppercase mb-1.5 flex items-center justify-between">
                            <span>El teu NIA (Número d'Identificació)</span>
                            <span class="text-[10px] text-cyan-400 lowercase font-normal">te'l saps de memòria</span>
                        </label>
                        <input id="login-nia" type="text" required placeholder="Ex: 10821001" autocomplete="username" class="w-full tracking-wider text-base bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 font-mono font-bold text-cyan-300 placeholder-slate-500 focus:outline-none focus:border-blue-500" />
                    </div>

                    <div>
                        <label class="block text-xs font-bold text-slate-300 uppercase mb-1.5">Contrasenya inicial d'accés</label>
                        <input id="login-password" type="password" required placeholder="••••••••" autocomplete="current-password" class="w-full text-base bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 font-mono font-bold text-amber-400 placeholder-slate-500 focus:outline-none focus:border-blue-500" />
                        <p class="text-[11px] text-slate-400 mt-1.5">💡 La contrasenya inicial te l'ha donada el teu professor (o és la del teu compte de l'institut).</p>
                    </div>

                    <div id="login-error" class="hidden text-xs text-rose-400 bg-rose-950/50 border border-rose-800/60 p-2.5 rounded-xl text-center"></div>

                    <button type="submit" class="w-full mt-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-extrabold text-sm py-3 rounded-xl shadow-lg shadow-blue-600/30 transition-all hover:scale-[1.02]">
                        Començar la Missió ⚡
                    </button>
                </form>

                <div class="mt-5 pt-4 border-t border-slate-800 text-center">
                    <p class="text-[11px] font-bold text-slate-400 mb-2 flex items-center justify-center gap-1.5">
                        <span>🧪</span> Accés Ràpid de Proves (Professor / Tester):
                    </p>
                    <button type="button" id="btn-login-tester" class="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-purple-950/70 to-indigo-950/70 border border-purple-500/40 hover:border-purple-400 text-purple-200 text-xs font-bold transition flex items-center justify-center gap-2 hover:scale-[1.01] shadow-md">
                        <span>⚡</span> Entrar com a "Usuari de Prova" (TesterPro • Nivell 5)
                    </button>
                    <span class="text-[10px] text-slate-500 block mt-1">NIA: 10829999 • Clau: ies1234 (825 XP, 6 insígnies actives)</span>
                </div>
            </div>
        </div>
    `;

    document.getElementById('modal-close')?.addEventListener('click', closeModal);

    document.getElementById('btn-login-tester')?.addEventListener('click', () => {
        const res = state.loginStudent('10829999', 'ies1234');
        if (res.ok) {
            closeModal();
            state.setView('dashboard');
            setTimeout(() => checkAndShowStudentNewsModal(res.student), 300);
        }
    });

    document.getElementById('btn-quick-access')?.addEventListener('click', () => {
        closeModal();
        state.setView('dashboard');
        setTimeout(() => checkAndShowStudentNewsModal(state.currentStudent), 300);
    });

    document.getElementById('form-student-login')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const nia = document.getElementById('login-nia').value.trim();
        const pass = document.getElementById('login-password').value.trim();

        const res = state.loginStudent(nia, pass);
        if (!res.ok) {
            const err = document.getElementById('login-error');
            err.textContent = res.error || 'Dades d\'accés incorrectes.';
            err.classList.remove('hidden');
            return;
        }

        // Si és el primer accés, mostrar modal d'onboarding per a triar àlies i avatar
        if (res.needsOnboarding) {
            showOnboardingModal(res.student);
        } else {
            // Accés directe
            closeModal();
            state.setView('dashboard');
            setTimeout(() => checkAndShowStudentNewsModal(res.student), 300);
        }
    });
}

export function showOnboardingModal(student) {
    const container = document.getElementById('modal-container');
    if (!container) return;

    let selectedAvatar = student.avatar || 'robot-1';

    const avatarsHtml = AVATARS.map(a => `
        <button type="button" data-avatar-id="${a.id}" class="btn-onboard-avatar p-3 rounded-xl bg-slate-800/90 border-2 ${a.id === selectedAvatar ? 'border-amber-400 bg-amber-950/40 ring-2 ring-amber-400/50' : 'border-slate-700 hover:border-slate-500'} flex flex-col items-center gap-1 transition-all">
            <span class="text-2xl">${a.icon}</span>
            <span class="text-[10px] font-bold text-slate-300">${a.nom}</span>
        </button>
    `).join('');

    container.innerHTML = `
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in">
            <div class="bg-slate-900 border border-blue-500/50 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative text-slate-100">
                <div class="text-center mb-6">
                    <span class="inline-block px-3 py-1 rounded-full text-xs font-black bg-blue-950 text-blue-300 border border-blue-500/50 mb-2">🎉 Benvingut/da a bord!</span>
                    <h2 class="text-2xl font-black text-white">Hola, ${student.nomReal || 'Alumne/a'}!</h2>
                    <p class="text-xs text-slate-300 mt-1">És el teu primer accés. Configura el teu perfil públic per al joc i la classificació.</p>
                </div>

                <form id="form-onboarding" class="space-y-4">
                    <div>
                        <label class="block text-xs font-bold text-slate-300 uppercase mb-1">El teu Àlies de Jugador (Públic)</label>
                        <p class="text-[11px] text-slate-400 mb-1.5">Tria un nom de joc xulo (sense cognoms reals). Serà el que veuran els teus companys.</p>
                        <input id="onboarding-alies" type="text" required placeholder="Ex: CiberGuerrer, Neo7, HackerValencià..." value="${student.alies || ''}" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm font-bold text-cyan-300 placeholder-slate-500 focus:outline-none focus:border-cyan-500" />
                    </div>

                    <div>
                        <label class="block text-xs font-bold text-slate-300 uppercase mb-2">Tria el teu Avatar</label>
                        <div class="grid grid-cols-4 sm:grid-cols-6 gap-2 max-h-48 overflow-y-auto p-1 custom-scrollbar">
                            ${avatarsHtml}
                        </div>
                    </div>

                    <div id="onboarding-error" class="hidden text-xs text-rose-400 bg-rose-950/50 border border-rose-800/60 p-2.5 rounded-xl text-center"></div>

                    <button type="submit" class="w-full mt-4 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white font-extrabold text-sm py-3 rounded-xl shadow-lg shadow-emerald-600/30 transition-all hover:scale-[1.02]">
                        Guardar el meu Perfil i Entrar 🚀
                    </button>
                </form>
            </div>
        </div>
    `;

    document.querySelectorAll('.btn-onboard-avatar').forEach(btn => {
        btn.addEventListener('click', () => {
            selectedAvatar = btn.getAttribute('data-avatar-id');
            document.querySelectorAll('.btn-onboard-avatar').forEach(b => {
                b.classList.remove('border-amber-400', 'bg-amber-950/40', 'ring-2', 'ring-amber-400/50');
                b.classList.add('border-slate-700');
            });
            btn.classList.add('border-amber-400', 'bg-amber-950/40', 'ring-2', 'ring-amber-400/50');
            btn.classList.remove('border-slate-700');
        });
    });

    document.getElementById('form-onboarding')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const alies = document.getElementById('onboarding-alies').value;
        const res = state.completeOnboarding(alies, selectedAvatar);
        if (res.ok) {
            closeModal();
            state.setView('dashboard');
            setTimeout(() => checkAndShowStudentNewsModal(state.currentStudent), 300);
        } else {
            const err = document.getElementById('onboarding-error');
            err.textContent = res.error;
            err.classList.remove('hidden');
        }
    });
}

export function showAddStudentModal(defaultClasseId = null) {
    const container = document.getElementById('modal-container');
    if (!container) return;

    // Només permetre les classes assignades al professor actual
    const teacherClasses = state.getTeacherClasses();
    const effectiveClasseId = (defaultClasseId && teacherClasses.some(c => c.id === defaultClasseId)) 
        ? defaultClasseId 
        : (teacherClasses[0]?.id || 'BCE');

    const currentClassObj = teacherClasses.find(c => c.id === effectiveClasseId) || teacherClasses[0] || state.classes[0];
    const grupsOptions = (currentClassObj?.grups || []).map(g => `<option value="${g}">${g}</option>`).join('');

    const classOptionsHtml = teacherClasses.map(c => `
        <option value="${c.id}" ${c.id === effectiveClasseId ? 'selected' : ''}>${c.nom} (${c.professor})</option>
    `).join('');

    container.innerHTML = `
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
            <div class="bg-slate-900 border border-purple-800/60 rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative text-slate-100">
                <button id="modal-close" class="absolute top-5 right-5 text-slate-400 hover:text-white text-xl">✕</button>
                <div class="text-center mb-6">
                    <div class="w-14 h-14 mx-auto mb-2 bg-gradient-to-tr from-purple-600 to-indigo-600 rounded-2xl flex items-center justify-center text-2xl shadow-lg shadow-purple-500/30">👤</div>
                    <h2 class="text-xl font-black text-white">Afegir Nou Alumne</h2>
                    <p class="text-xs text-purple-300/70 mt-1">Registra l'alumne amb el seu NIA i contrasenya inicial</p>
                </div>
                <form id="form-add-student" class="space-y-4">
                    <div>
                        <label class="block text-xs font-bold text-slate-300 uppercase mb-1">Nom i Cognoms (Privat Ítaca)</label>
                        <input id="new-nom-real" type="text" required placeholder="Ex: Marc Pérez Gómez" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 focus:border-purple-500 focus:outline-none" />
                    </div>
                    <div>
                        <label class="block text-xs font-bold text-slate-300 uppercase mb-1">NIA (Número d'Identificació)</label>
                        <input id="new-nia" type="text" required placeholder="Ex: 10821045" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 font-mono text-xs font-bold text-cyan-300 focus:border-purple-500 focus:outline-none" />
                    </div>
                    <div class="grid grid-cols-2 gap-3">
                        <div>
                            <label class="block text-xs font-bold text-slate-300 uppercase mb-1">Classe</label>
                            <select id="new-classe" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200">
                                ${classOptionsHtml}
                            </select>
                        </div>
                        <div>
                            <label class="block text-xs font-bold text-slate-300 uppercase mb-1">Grup d'ESO</label>
                            <select id="new-grup" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200">
                                ${grupsOptions}
                            </select>
                        </div>
                    </div>
                    <div>
                        <label class="block text-xs font-bold text-slate-300 uppercase mb-1">Contrasenya Inicial (Alfanumèrica)</label>
                        <input id="new-password" type="text" required value="ies2026" placeholder="Ex: ies2026 o Aules2026" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 font-mono text-xs font-bold text-amber-400 focus:border-purple-500 focus:outline-none" />
                        <p class="text-[10px] text-slate-400 mt-1">Pots deixar <code class="text-purple-300">ies2026</code> o posar la que use en Aules/Microsoft.</p>
                    </div>
                    <div id="add-student-error" class="hidden text-xs text-rose-400 bg-rose-950/50 border border-rose-800 p-2.5 rounded-xl text-center"></div>
                    <button type="submit" class="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-extrabold text-xs py-3 rounded-xl shadow-lg hover:scale-[1.02] transition-all">
                        Guardar Alumne ➔
                    </button>
                </form>
            </div>
        </div>
    `;

    document.getElementById('modal-close')?.addEventListener('click', closeModal);
    
    document.getElementById('new-classe')?.addEventListener('change', (e) => {
        const cl = state.classes.find(c => c.id === e.target.value);
        const selGrup = document.getElementById('new-grup');
        if (selGrup && cl) {
            selGrup.innerHTML = (cl.grups || []).map(g => `<option value="${g}">${g}</option>`).join('');
        }
    });

    document.getElementById('form-add-student')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const nomReal = document.getElementById('new-nom-real').value;
        const nia = document.getElementById('new-nia').value;
        const classe = document.getElementById('new-classe').value;
        const grup = document.getElementById('new-grup').value;
        const pass = document.getElementById('new-password').value;

        const res = state.addStudent(nomReal, nia, classe, grup, pass);
        if (res.ok) {
            closeModal();
            window.dispatchEvent(new CustomEvent('student-added'));
        } else {
            const err = document.getElementById('add-student-error');
            err.textContent = res.error;
            err.classList.remove('hidden');
        }
    });
}

export function showBulkImportModal(defaultClasseId = null) {
    const container = document.getElementById('modal-container');
    if (!container) return;

    const teacherClasses = state.getTeacherClasses();
    const effectiveClasseId = (defaultClasseId && teacherClasses.some(c => c.id === defaultClasseId)) 
        ? defaultClasseId 
        : (teacherClasses[0]?.id || 'BCE');

    const classOptionsHtml = teacherClasses.map(c => `
        <option value="${c.id}" ${c.id === effectiveClasseId ? 'selected' : ''}>${c.nom} (${c.professor})</option>
    `).join('');

    container.innerHTML = `
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
            <div class="bg-slate-900 border border-purple-800/60 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative text-slate-100">
                <button id="modal-close" class="absolute top-5 right-5 text-slate-400 hover:text-white text-xl">✕</button>
                <div class="text-center mb-5">
                    <div class="w-14 h-14 mx-auto mb-2 bg-gradient-to-tr from-purple-600 to-indigo-600 rounded-2xl flex items-center justify-center text-2xl shadow-lg shadow-purple-500/30">📋</div>
                    <h2 class="text-xl font-black text-white">Importació Massiva d'Alumnat</h2>
                    <p class="text-xs text-purple-300/70 mt-1">Copia i enganxa la llista de classe directament d'Ítaca o Excel</p>
                </div>

                <form id="form-bulk-import" class="space-y-4">
                    <div>
                        <label class="block text-xs font-bold text-slate-300 uppercase mb-1">Classe de destí</label>
                        <select id="bulk-classe" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200">
                            ${classOptionsHtml}
                        </select>
                    </div>

                    <div>
                        <label class="block text-xs font-bold text-slate-300 uppercase mb-1">Llista d'alumnes (Format CSV, tabuladors o línies)</label>
                        <p class="text-[11px] text-slate-400 mb-1.5 leading-relaxed">
                            Formats admesos per línia:<br>
                            • <code class="text-purple-300 font-mono">Cognoms i Nom, NIA, Grup, Contrasenya</code><br>
                            • <code class="text-purple-300 font-mono">Cognoms i Nom, NIA, Grup</code> (contrasenya per defecte: <code>ies2026</code>)<br>
                            • O directament: <code class="text-purple-300 font-mono">Cognoms i Nom, NIA</code>
                        </p>
                        <textarea id="bulk-raw-text" rows="8" required placeholder="García López Marc, 10821045, 1B, ies2026&#10;Martínez Sanchis Laia, 10821046, 1C&#10;Navarro Roig Pau, 10821047" class="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-xs font-mono text-slate-200 placeholder-slate-600 focus:border-purple-500 focus:outline-none"></textarea>
                    </div>

                    <div id="bulk-import-feedback" class="hidden text-xs p-3 rounded-xl border"></div>

                    <button type="submit" class="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-extrabold text-xs py-3 rounded-xl shadow-lg hover:scale-[1.02] transition-all">
                        Carregar Alumnat a la Base de Dades 🚀
                    </button>
                </form>
            </div>
        </div>
    `;

    document.getElementById('modal-close')?.addEventListener('click', closeModal);

    document.getElementById('form-bulk-import')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const classeId = document.getElementById('bulk-classe').value;
        const raw = document.getElementById('bulk-raw-text').value;
        const lines = raw.split('\n').map(l => l.trim()).filter(l => l.length > 0);

        const listToImport = [];
        for (const line of lines) {
            const parts = line.split(/[,\t;]/).map(p => p.trim());
            if (parts.length >= 4) {
                listToImport.push({ nomReal: parts[0], nia: parts[1], grupId: parts[2], password: parts[3], classeId });
            } else if (parts.length === 3) {
                listToImport.push({ nomReal: parts[0], nia: parts[1], grupId: parts[2], password: 'ies2026', classeId });
            } else if (parts.length === 2) {
                listToImport.push({ nomReal: parts[0], nia: parts[1], grupId: state.getDefaultGrupForClasse(classeId), password: 'ies2026', classeId });
            }
        }

        if (listToImport.length === 0) {
            alert('No s\'ha pogut reconèixer cap línia amb dades vàlides. Revisa el format.');
            return;
        }

        const res = state.importStudents(listToImport);
        closeModal();
        window.dispatchEvent(new CustomEvent('student-added'));
        alert(`✅ S'han processat les dades: ${res.created} alumnes nous afegits (${res.duplicates} duplicats o ja existents) a la classe ${classeId}!`);
    });
}

export function showTeacherModal() {
    const container = document.getElementById('modal-container');
    if (!container) return;

    container.innerHTML = `
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
            <div class="bg-slate-900 border border-purple-800/60 rounded-3xl max-w-sm w-full p-6 shadow-2xl relative text-slate-100">
                <button id="modal-close" class="absolute top-5 right-5 text-slate-400 hover:text-white text-xl">✕</button>

                <div class="text-center mb-5">
                    <div class="w-14 h-14 mx-auto mb-2 bg-gradient-to-tr from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center text-2xl shadow-lg shadow-purple-500/30">
                        👨‍🏫
                    </div>
                    <h2 class="text-xl font-black text-white">Accés al Panell Docent</h2>
                    <p class="text-xs text-purple-300/70 mt-1">Identifica't amb el teu usuari de professor</p>
                </div>

                <!-- Botons ràpids per a triar professor o admin -->
                <div class="grid grid-cols-3 gap-2 mb-4">
                    <button type="button" data-teacher-user="jordi" class="btn-quick-teacher p-2 rounded-xl bg-purple-950/60 border border-purple-700/60 hover:bg-purple-900 text-purple-200 text-xs font-bold transition flex flex-col items-center justify-center">
                        <span>👨‍🏫 Jordi</span>
                        <span class="text-[9px] text-purple-400">BCE, FG</span>
                    </button>
                    <button type="button" data-teacher-user="alfonso" class="btn-quick-teacher p-2 rounded-xl bg-purple-950/60 border border-purple-700/60 hover:bg-purple-900 text-purple-200 text-xs font-bold transition flex flex-col items-center justify-center">
                        <span>👨‍🏫 Alfonso</span>
                        <span class="text-[9px] text-purple-400">AD</span>
                    </button>
                    <button type="button" data-teacher-user="admin" class="btn-quick-teacher p-2 rounded-xl bg-slate-800 border border-slate-700 hover:bg-slate-700 text-slate-300 text-xs font-bold transition flex flex-col items-center justify-center">
                        <span>⚙️ Admin</span>
                        <span class="text-[9px] text-slate-400">Núvol / Totes</span>
                    </button>
                </div>

                <form id="form-teacher-login" class="space-y-3.5">
                    <div>
                        <label class="block text-xs font-bold text-slate-300 uppercase mb-1">Usuari Docent / Administrador</label>
                        <input id="teacher-user" type="text" required placeholder="jordi, alfonso o admin" value="jordi" autocomplete="username" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-center text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500" />
                    </div>

                    <div>
                        <label class="block text-xs font-bold text-slate-300 uppercase mb-1">Contrasenya</label>
                        <input id="teacher-pass" type="password" required value="ies2026" placeholder="Contrasenya" autocomplete="current-password" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-center text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500" />
                    </div>

                    <div id="teacher-error" class="hidden text-xs text-rose-400 bg-rose-950/50 border border-rose-800/60 p-2.5 rounded-xl text-center"></div>

                    <button type="submit" class="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-extrabold text-xs py-3 rounded-xl shadow-lg shadow-purple-600/30 transition-all hover:scale-[1.02]">
                        Entrar al Panell 👨‍🏫
                    </button>
                </form>

                <p class="text-[10px] text-center text-slate-500 mt-3 leading-relaxed">
                    Docents: <code class="text-purple-400">jordi</code> (BCE, FG) o <code class="text-purple-400">alfonso</code> (AD)<br>
                    Administrador (Núvol Supabase): <code class="text-purple-400">admin</code><br>
                    Contrasenya mestra: <code class="text-purple-400">ies2026</code>
                </p>
            </div>
        </div>
    `;

    document.getElementById('modal-close')?.addEventListener('click', closeModal);

    document.querySelectorAll('.btn-quick-teacher').forEach(btn => {
        btn.addEventListener('click', () => {
            const u = btn.getAttribute('data-teacher-user');
            const inputUser = document.getElementById('teacher-user');
            if (inputUser && u) inputUser.value = u;
        });
    });

    document.getElementById('form-teacher-login')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const user = document.getElementById('teacher-user').value;
        const pass = document.getElementById('teacher-pass').value;
        const res = state.enterTeacherMode(user, pass);
        if (res.ok) {
            closeModal();
        } else {
            const err = document.getElementById('teacher-error');
            if (err) {
                err.textContent = res.error || 'Usuari o contrasenya incorrectes.';
                err.classList.remove('hidden');
            }
        }
    });
}

export function showAvatarModal() {
    const container = document.getElementById('modal-container');
    if (!container || !state.currentStudent) return;

    const avatarsHtml = AVATARS.map(a => `
        <button data-avatar-id="${a.id}" class="btn-select-avatar p-4 rounded-2xl bg-slate-800/90 border-2 ${state.currentStudent.avatar === a.id ? 'border-amber-400 bg-amber-950/30' : 'border-slate-700 hover:border-blue-400'} flex flex-col items-center gap-1.5 transition-all hover:scale-105">
            <span class="text-3xl">${a.icon}</span>
            <span class="text-[11px] font-bold text-slate-200">${a.nom}</span>
        </button>
    `).join('');

    container.innerHTML = `
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
            <div class="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl relative text-slate-100">
                <button id="modal-close" class="absolute top-5 right-5 text-slate-400 hover:text-white text-xl">✕</button>

                <div class="text-center mb-6">
                    <h2 class="text-xl font-black text-white">Tria el teu Avatar</h2>
                    <p class="text-xs text-slate-400 mt-1">Este personatge et representarà al rànquing de l'aula</p>
                </div>

                <div class="grid grid-cols-4 gap-3 mb-4">
                    ${avatarsHtml}
                </div>
            </div>
        </div>
    `;

    document.getElementById('modal-close')?.addEventListener('click', closeModal);

    document.querySelectorAll('.btn-select-avatar').forEach(btn => {
        btn.addEventListener('click', () => {
            const avatarId = btn.getAttribute('data-avatar-id');
            state.updateAvatar(avatarId);
            closeModal();
        });
    });
}

function closeModal() {
    const container = document.getElementById('modal-container');
    if (container) container.innerHTML = '';
}

/**
 * Comprova si des de l'última sessió l'alumne ha rebut noves insígnies o ha pujat de nivell
 */
export function checkStudentLoginNews(student) {
    if (!student) return null;
    const pts = state.getStudentPoints(student);
    const curLevelObj = getLevelForXP(pts.total);
    const curLevel = curLevelObj.nivell;

    // 1. Comprovació de pujada de nivell
    let levelUp = null;
    if (typeof student.ultimNivellNotificat === 'number') {
        if (curLevel > student.ultimNivellNotificat) {
            levelUp = {
                oldLevel: student.ultimNivellNotificat,
                newLevel: curLevel,
                levelObj: curLevelObj
            };
        }
    } else {
        student.ultimNivellNotificat = curLevel;
    }

    // 2. Comprovació de noves insígnies
    const currentBadges = student.insignies || [];
    const notifiedBadges = Array.isArray(student.insigniesNotificades) ? student.insigniesNotificades : null;

    let newBadgeIds = [];
    if (notifiedBadges === null) {
        newBadgeIds = [...currentBadges];
    } else {
        newBadgeIds = currentBadges.filter(id => !notifiedBadges.includes(id));
    }

    const allCatalog = [
        ...INSIGNIES,
        ...NIVELLS.map(n => ({ id: n.codi, nom: `Rang Nivell ${n.nivell}: ${n.nom}`, imatge: n.imatge, punts: 0, descripcio: n.descripcio, categoria: 'RANG' }))
    ];

    const newBadges = newBadgeIds
        .map(id => allCatalog.find(b => b.id === id))
        .filter(b => !!b);

    if (!levelUp && newBadges.length === 0) {
        return null;
    }

    return {
        student,
        levelUp,
        newBadges,
        curLevelObj
    };
}

/**
 * Mostra un pop-up interactiu de celebració amb les insígnies guanyades o la pujada de nivell
 */
export function showStudentNewsModal(newsData) {
    if (!newsData) return;
    const container = document.getElementById('modal-container');
    if (!container) return;

    const { student, levelUp, newBadges } = newsData;

    let levelUpHtml = '';
    if (levelUp) {
        levelUpHtml = `
            <div class="p-4 rounded-2xl bg-gradient-to-r from-amber-950/80 via-purple-950/70 to-indigo-950/80 border-2 border-amber-400/90 shadow-xl flex items-center gap-4 mb-4">
                <div class="relative flex-shrink-0">
                    <img src="${levelUp.levelObj.imatge}" alt="${levelUp.levelObj.nom}" class="w-16 h-16 rounded-2xl object-cover border-2 border-amber-400 shadow-md" />
                    <span class="absolute -bottom-1 -right-1 text-xs px-1.5 py-0.5 rounded bg-slate-950 font-black text-amber-300 border border-amber-500">N${levelUp.newLevel}</span>
                </div>
                <div>
                    <span class="text-[10px] font-black uppercase tracking-wider text-amber-300 flex items-center gap-1">
                        <span>👑</span> PUJADA DE NIVELL ASSOLIDA!
                    </span>
                    <h3 class="text-base sm:text-lg font-black text-white leading-snug">
                        Has assolit el Nivell ${levelUp.newLevel}: <span class="text-amber-300">${levelUp.levelObj.nom}</span>!
                    </h3>
                    <p class="text-xs text-slate-300 mt-0.5">${levelUp.levelObj.descripcio || ''}</p>
                    <span class="text-[11px] font-bold text-amber-400 mt-1 inline-block">⚡ ${student.punts || 0} XP Acumulats</span>
                </div>
            </div>
        `;
    }

    let badgesHtml = '';
    if (newBadges.length > 0) {
        const positiveBadges = newBadges.filter(b => b.categoria !== 'PENALITZACIO');
        const penaltyBadges = newBadges.filter(b => b.categoria === 'PENALITZACIO');

        badgesHtml = `
            <div class="space-y-3 mb-5">
                ${positiveBadges.length > 0 ? `
                    <div>
                        <span class="text-xs font-black uppercase tracking-wider text-purple-300 mb-2 flex items-center gap-1.5">
                            <span>🏅</span> ${positiveBadges.length === 1 ? 'Nova Insígnia Aconseguida:' : 'Noves Insígnies Aconseguides:'}
                        </span>
                        <div class="space-y-2">
                            ${positiveBadges.map(b => `
                                <div class="flex items-center gap-3 p-3 rounded-2xl bg-purple-950/40 border border-purple-500/50 shadow-sm">
                                    <img src="${b.imatge}" alt="${b.nom}" class="w-12 h-12 rounded-xl object-contain bg-slate-950 border border-amber-400/80 shadow flex-shrink-0" />
                                    <div class="flex-1 min-w-0">
                                        <div class="flex items-center gap-2">
                                            <span class="text-xs sm:text-sm font-black text-white truncate">${b.nom}</span>
                                            <span class="text-[10px] font-black px-1.5 py-0.2 rounded-full bg-amber-950 text-amber-300 border border-amber-600 flex-shrink-0">
                                                ${b.punts > 0 ? `+${b.punts} XP` : '0 XP'}
                                            </span>
                                        </div>
                                        <p class="text-[11px] text-purple-200/80 mt-0.5 line-clamp-2">${b.criteri || b.descripcio || 'Medalla atorgada pel professor'}</p>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                ` : ''}

                ${penaltyBadges.length > 0 ? `
                    <div class="mt-3">
                        <span class="text-xs font-black uppercase tracking-wider text-rose-300 mb-2 flex items-center gap-1.5">
                            <span>⚠️</span> Incidències de Convivència Registrades:
                        </span>
                        <div class="space-y-2">
                            ${penaltyBadges.map(b => `
                                <div class="flex items-center gap-3 p-3 rounded-2xl bg-rose-950/40 border border-rose-700/60 shadow-sm">
                                    <img src="${b.imatge}" alt="${b.nom}" class="w-12 h-12 rounded-xl object-contain bg-slate-950 border border-rose-500 shadow flex-shrink-0" />
                                    <div class="flex-1 min-w-0">
                                        <div class="flex items-center gap-2">
                                            <span class="text-xs sm:text-sm font-black text-rose-200 truncate">${b.nom}</span>
                                            <span class="text-[10px] font-black px-1.5 py-0.2 rounded-full bg-rose-950 text-rose-300 border border-rose-600 flex-shrink-0">
                                                ${b.punts} XP
                                            </span>
                                        </div>
                                        <p class="text-[11px] text-rose-300/80 mt-0.5 line-clamp-2">${b.descripcio || ''}</p>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                ` : ''}
            </div>
        `;
    }

    container.innerHTML = `
        <div id="modal-news-backdrop" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in">
            <div class="bg-slate-900 border border-amber-500/60 rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl relative text-slate-100 max-h-[90vh] flex flex-col" onclick="event.stopPropagation()">
                <button id="modal-close-news" type="button" class="absolute top-5 right-5 text-slate-400 hover:text-white text-xl z-10 p-1 cursor-pointer">✕</button>

                <div class="text-center mb-5">
                    <div class="w-16 h-16 mx-auto mb-2 bg-gradient-to-tr from-amber-500 via-purple-600 to-indigo-600 rounded-2xl flex items-center justify-center text-3xl shadow-lg shadow-purple-500/40 animate-pulse">
                        🎉
                    </div>
                    <h2 class="text-xl sm:text-2xl font-black text-white">Enhorabona, ${student.alies || student.nomReal}!</h2>
                    <p class="text-xs text-purple-200/80 mt-1">Tens novetats i recompenses des de la teua última connexió:</p>
                </div>

                <div class="overflow-y-auto pr-1 flex-1">
                    ${levelUpHtml}
                    ${badgesHtml}
                </div>

                <div class="pt-4 mt-2 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button id="btn-ack-news-mission" type="button" class="w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-extrabold text-xs sm:text-sm py-3.5 px-4 rounded-2xl shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2 cursor-pointer">
                        <span>🚀</span> Tornar a la Missió
                    </button>
                    <button id="btn-ack-news-vitrina" type="button" class="w-full bg-gradient-to-r from-amber-600 via-purple-600 to-indigo-600 hover:from-amber-500 hover:to-purple-500 text-white font-extrabold text-xs sm:text-sm py-3.5 px-4 rounded-2xl shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2 cursor-pointer border border-amber-400/50">
                        <span>🏆</span> Veure la Vitrina
                    </button>
                </div>
            </div>
        </div>
    `;

    const markAsNotified = (destination = null) => {
        container.innerHTML = '';
        try { sound.playClick?.(); } catch(e) {}

        // No persistir canvis si és una simulació del professor
        if (state.previewStudent) {
            if (destination) state.setView(destination);
            return;
        }

        try {
            const pts = state.getStudentPoints(student);
            const curLevel = getLevelForXP(pts.total).nivell;

            student.ultimNivellNotificat = curLevel;
            student.insigniesNotificades = [...(student.insignies || [])];
            state.saveStudents();

            if (state.currentStudent && state.currentStudent.id === student.id) {
                state.currentStudent.ultimNivellNotificat = student.ultimNivellNotificat;
                state.currentStudent.insigniesNotificades = [...student.insigniesNotificades];
                localStorage.setItem('rdr_session_student', JSON.stringify(state.currentStudent));
            }
            supabaseManager.saveAlumne(student);
        } catch(err) {
            console.warn('Error actualitzant estat notificat:', err);
        }

        if (destination) {
            state.setView(destination);
        }
    };

    // Enllaçar esdeveniments de tancament immediatament
    document.getElementById('modal-close-news')?.addEventListener('click', () => markAsNotified('dashboard'));
    document.getElementById('btn-ack-news-mission')?.addEventListener('click', () => markAsNotified('dashboard'));
    document.getElementById('btn-ack-news-vitrina')?.addEventListener('click', () => markAsNotified('vitrina'));
    document.getElementById('modal-news-backdrop')?.addEventListener('click', (e) => {
        if (e.target.id === 'modal-news-backdrop') markAsNotified('dashboard');
    });

    // So de celebració protegit
    try {
        sound.playBadge();
    } catch(e) {
        console.warn('SoundFX error:', e);
    }
}

export function checkAndShowStudentNewsModal(student) {
    if (!student) return;
    const news = checkStudentLoginNews(student);
    if (news) {
        showStudentNewsModal(news);
    }
}
