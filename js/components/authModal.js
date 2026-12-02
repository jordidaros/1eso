// Modals d'autenticació, selecció d'avatar, onboarding i gestió d'alumnat
import { state } from '../state.js';
import { AVATARS } from '../data/defaultStudents.js';
import { getLevelForXP, INSIGNIES, NIVELLS } from '../data/gamificacio.js';
import { sound } from '../audio.js';
import { supabaseManager } from '../supabaseClient.js';

export function setupModals() {
    // Escolta d'esdeveniments personalitzats
    window.addEventListener('open-login-modal', () => showLoginModal());
    window.addEventListener('open-teacher-modal', () => showTeacherModal());
    window.addEventListener('open-avatar-modal', () => showAvatarModal());
    window.addEventListener('open-add-student-modal', (e) => showAddStudentModal(e.detail?.classeId));
    window.addEventListener('open-edit-student-modal', (e) => showEditStudentModal(e.detail?.studentId));
    window.addEventListener('open-bulk-import-modal', (e) => showBulkImportModal(e.detail?.classeId));
    window.addEventListener('check-student-news', (e) => checkAndShowStudentNewsModal(e.detail?.student));
    window.addEventListener('check-teacher-purchases', () => checkAndShowTeacherPurchaseModal());

    // Comprovació automàtica cada 15 segons de noves compres a la Tenda quan el professor està connectat
    if (!window._teacherPurchasePollTimer) {
        window._teacherPurchasePollTimer = setInterval(() => {
            if (state.isTeacherMode && !state.previewStudent) {
                state.pollTeacherPurchases();
            }
        }, 15000);
    }
}

// =========================================================================
// MUR D'ACCÉS OBLIGATORI (LOGIN GATE) - PORTADA NETA SENSE DADES DEMO
// =========================================================================
let loginGateTab = 'student'; // 'student' | 'teacher'

export function renderLoginGate() {
    const main = document.getElementById('main-content');
    if (!main) return;

    main.innerHTML = `
        <div class="min-h-[calc(100vh-140px)] flex items-center justify-center px-4 py-10 animate-fade-in">
            <div class="w-full max-w-md">
                <!-- Capçalera institucional -->
                <div class="text-center mb-7">
                    <div class="w-20 h-20 mx-auto mb-4 rounded-3xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-cyan-400 flex items-center justify-center text-4xl shadow-2xl shadow-blue-500/30 border border-blue-400/40">
                        ⚡
                    </div>
                    <h1 class="text-2xl sm:text-3xl font-black tracking-tight bg-gradient-to-r from-blue-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
                        RELACIONS DIGITALS
                    </h1>
                    <p class="text-xs sm:text-sm font-bold text-slate-400 mt-1">
                        Taller de Relacions Digitals Responsables • 1r d'ESO
                    </p>
                    <p class="text-[11px] font-semibold text-slate-500 uppercase tracking-widest mt-0.5">
                        IES Benigasló • La Vall d'Uixó
                    </p>
                </div>

                <!-- Targeta d'accés -->
                <div class="bg-slate-900/95 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl">
                    <!-- Selector Alumnat / Professorat -->
                    <div class="grid grid-cols-2 gap-2 p-1.5 bg-slate-950 rounded-2xl border border-slate-800 mb-6">
                        <button type="button" id="gate-tab-student" class="py-2.5 px-3 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 ${loginGateTab === 'student' ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'}">
                            <span>🎒</span> Alumnat
                        </button>
                        <button type="button" id="gate-tab-teacher" class="py-2.5 px-3 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 ${loginGateTab === 'teacher' ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'}">
                            <span>🔒</span> Professorat
                        </button>
                    </div>

                    ${loginGateTab === 'student' ? `
                        <form id="form-gate-student" class="space-y-4">
                            <div>
                                <label class="block text-xs font-bold text-slate-300 uppercase mb-1.5">NIA (Número d'Identificació)</label>
                                <input id="gate-nia" type="text" required autocomplete="username" placeholder="Introdueix el teu NIA" class="w-full tracking-wider text-sm bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 font-mono font-bold text-cyan-300 placeholder-slate-500 focus:outline-none focus:border-blue-500" />
                            </div>

                            <div>
                                <label class="block text-xs font-bold text-slate-300 uppercase mb-1.5">Contrasenya d'accés</label>
                                <input id="gate-student-pass" type="password" required autocomplete="current-password" placeholder="••••••••" class="w-full text-sm bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 font-mono font-bold text-amber-300 placeholder-slate-500 focus:outline-none focus:border-blue-500" />
                            </div>

                            <div id="gate-student-error" class="hidden text-xs text-rose-300 bg-rose-950/60 border border-rose-800/70 p-3 rounded-xl text-center font-semibold"></div>

                            <button type="submit" class="w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-extrabold text-sm py-3.5 rounded-xl shadow-lg shadow-blue-600/25 transition-all hover:scale-[1.01]">
                                Entrar a la Plataforma 🚀
                            </button>

                            <p class="text-[11px] text-slate-500 text-center pt-1 leading-relaxed">
                                Accés exclusiu per a l'alumnat matriculat.<br>
                                Si no recordes la contrasenya, demana-la al teu professor a classe.
                            </p>
                        </form>
                    ` : `
                        <form id="form-gate-teacher" class="space-y-4">
                            <div>
                                <label class="block text-xs font-bold text-slate-300 uppercase mb-1.5">Usuari Docent</label>
                                <input id="gate-teacher-user" type="text" required autocomplete="username" placeholder="Nom d'usuari" class="w-full text-sm bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 font-semibold text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500" />
                            </div>

                            <div>
                                <label class="block text-xs font-bold text-slate-300 uppercase mb-1.5">Contrasenya</label>
                                <input id="gate-teacher-pass" type="password" required autocomplete="current-password" placeholder="••••••••" class="w-full text-sm bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 font-semibold text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500" />
                            </div>

                            <div id="gate-teacher-error" class="hidden text-xs text-rose-300 bg-rose-950/60 border border-rose-800/70 p-3 rounded-xl text-center font-semibold"></div>

                            <button type="submit" class="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-extrabold text-sm py-3.5 rounded-xl shadow-lg shadow-purple-600/25 transition-all hover:scale-[1.01]">
                                Entrar al Panell Docent 👨‍🏫
                            </button>
                        </form>
                    `}
                </div>

                <!-- Estat del núvol -->
                <div class="mt-4 text-center">
                    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold ${supabaseManager.isCloudActive ? 'bg-emerald-950/70 text-emerald-300 border border-emerald-700/60' : 'bg-slate-900 text-slate-400 border border-slate-800'}">
                        ${supabaseManager.isCloudActive ? '🟢 Connectat al núvol de l\'aula' : '🟡 Mode local (sense connexió al núvol configurada)'}
                    </span>
                </div>
            </div>
        </div>
    `;

    document.getElementById('gate-tab-student')?.addEventListener('click', () => {
        loginGateTab = 'student';
        sound.playClick();
        renderLoginGate();
    });

    document.getElementById('gate-tab-teacher')?.addEventListener('click', () => {
        loginGateTab = 'teacher';
        sound.playClick();
        renderLoginGate();
    });

    document.getElementById('form-gate-student')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = e.target.querySelector('button[type="submit"]');
        const err = document.getElementById('gate-student-error');
        if (err) err.classList.add('hidden');
        const origLabel = btn ? btn.innerHTML : '';
        if (btn) { btn.disabled = true; btn.innerHTML = '⏳ Verificant...'; }
        const nia = document.getElementById('gate-nia').value.trim();
        const pass = document.getElementById('gate-student-pass').value.trim();
        const res = await state.loginStudent(nia, pass);
        if (!res.ok) {
            if (btn) { btn.disabled = false; btn.innerHTML = origLabel; }
            if (err) {
                err.textContent = res.error || 'Dades d\'accés incorrectes.';
                err.classList.remove('hidden');
            }
            sound.playError();
            return;
        }
        if (res.needsOnboarding) {
            showOnboardingModal(res.student);
        } else {
            state.setView('dashboard');
            setTimeout(() => checkAndShowStudentNewsModal(res.student), 300);
        }
    });

    document.getElementById('form-gate-teacher')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = e.target.querySelector('button[type="submit"]');
        const err = document.getElementById('gate-teacher-error');
        if (err) err.classList.add('hidden');
        const origLabel = btn ? btn.innerHTML : '';
        if (btn) { btn.disabled = true; btn.innerHTML = '⏳ Verificant...'; }
        const user = document.getElementById('gate-teacher-user').value.trim();
        const pass = document.getElementById('gate-teacher-pass').value.trim();
        const res = await state.enterTeacherMode(user, pass);
        if (!res.ok) {
            if (btn) { btn.disabled = false; btn.innerHTML = origLabel; }
            if (err) {
                err.textContent = res.error || 'Usuari o contrasenya incorrectes.';
                err.classList.remove('hidden');
            }
        }
    });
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
            </div>
        </div>
    `;

    document.getElementById('modal-close')?.addEventListener('click', closeModal);

    document.getElementById('btn-quick-access')?.addEventListener('click', () => {
        closeModal();
        state.setView('dashboard');
        setTimeout(() => checkAndShowStudentNewsModal(state.currentStudent), 300);
    });

    document.getElementById('form-student-login')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = e.target.querySelector('button[type="submit"]');
        const err = document.getElementById('login-error');
        if (err) err.classList.add('hidden');
        const origLabel = btn ? btn.innerHTML : '';
        if (btn) { btn.disabled = true; btn.innerHTML = '⏳ Verificant...'; }
        const nia = document.getElementById('login-nia').value.trim();
        const pass = document.getElementById('login-password').value.trim();

        const res = await state.loginStudent(nia, pass);
        if (!res.ok) {
            if (btn) { btn.disabled = false; btn.innerHTML = origLabel; }
            if (err) {
                err.textContent = res.error || 'Dades d\'accés incorrectes.';
                err.classList.remove('hidden');
            }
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

    const avatarsHtml = AVATARS.filter(a => !a.packId).map(a => `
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
                        <div class="flex gap-2">
                            <input id="new-password" type="text" required placeholder="Ex: contrasenya o NIA" class="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 font-mono text-xs font-bold text-amber-400 focus:border-purple-500 focus:outline-none" />
                            <button type="button" id="btn-copy-nia-pass" class="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[11px] font-bold text-cyan-300 whitespace-nowrap transition" title="Posar el mateix NIA com a contrasenya inicial">
                                Usar NIA
                            </button>
                        </div>
                        <p class="text-[10px] text-slate-400 mt-1">Pots escriure la contrasenya inicial que vulgues o polsar «Usar NIA».</p>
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

    document.getElementById('btn-copy-nia-pass')?.addEventListener('click', () => {
        const niaVal = document.getElementById('new-nia')?.value.trim();
        const passInput = document.getElementById('new-password');
        if (passInput && niaVal) passInput.value = niaVal;
    });
    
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

    const initialClassObj = state.classes.find(c => c.id === effectiveClasseId) || teacherClasses[0];
    const grupOptionsHtml = (initialClassObj?.grups || []).map(g => `
        <option value="${g}">1r ESO ${g.replace('1', '')} (${g})</option>
    `).join('');

    container.innerHTML = `
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
            <div class="bg-slate-900 border border-purple-800/60 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative text-slate-100 max-h-[92vh] overflow-y-auto">
                <button id="modal-close" class="absolute top-5 right-5 text-slate-400 hover:text-white text-xl">✕</button>
                <div class="text-center mb-5">
                    <div class="w-14 h-14 mx-auto mb-2 bg-gradient-to-tr from-purple-600 to-indigo-600 rounded-2xl flex items-center justify-center text-2xl shadow-lg shadow-purple-500/30">📋</div>
                    <h2 class="text-xl font-black text-white">Importació Massiva d'Alumnat</h2>
                    <p class="text-xs text-purple-300/70 mt-1">Copia i apega directament d'Ítaca (amb comes i «Nia : ...») o des d'Excel</p>
                </div>

                <form id="form-bulk-import" class="space-y-4">
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                            <label class="block text-xs font-bold text-slate-300 uppercase mb-1">Classe de destí</label>
                            <select id="bulk-classe" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200">
                                ${classOptionsHtml}
                            </select>
                        </div>
                        <div>
                            <label class="block text-xs font-bold text-slate-300 uppercase mb-1">Grup d'ESO (per defecte)</label>
                            <select id="bulk-grup" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200">
                                ${grupOptionsHtml}
                            </select>
                        </div>
                        <div>
                            <label class="block text-xs font-bold text-slate-300 uppercase mb-1">Contrasenya per defecte</label>
                            <input id="bulk-default-pass" type="text" placeholder="Buit = usar el NIA" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-amber-300 placeholder-slate-500 focus:border-purple-500 focus:outline-none" />
                        </div>
                    </div>

                    <div class="space-y-2 bg-slate-950/60 p-3 rounded-2xl border border-slate-800">
                        <label class="flex items-center gap-2 text-xs text-slate-300 cursor-pointer select-none">
                            <input id="bulk-use-nia-pass" type="checkbox" checked class="rounded bg-slate-800 border-slate-600 text-purple-500" />
                            <span>Si no hi ha columna de contrasenya, utilitzar el <strong>NIA</strong> de cada alumne com a clau inicial</span>
                        </label>
                        <label class="flex items-center gap-2 text-xs text-emerald-300 cursor-pointer select-none">
                            <input id="bulk-update-existing" type="checkbox" checked class="rounded bg-slate-800 border-slate-600 text-emerald-500" />
                            <span>Si un NIA ja existeix, <strong>actualitzar el seu Nom Real</strong> (ex: per a posar la coma «COGNOMS, NOM») i el seu Grup</span>
                        </label>
                    </div>

                    <div>
                        <label class="block text-xs font-bold text-slate-300 uppercase mb-1">Llista d'alumnes (Ítaca directe, Excel o CSV)</label>
                        <p class="text-[11px] text-slate-400 mb-1.5 leading-relaxed">
                            Accepta directament el format copiat d'<strong>Ítaca</strong> (respectant les comes entre cognoms i nom):<br>
                            • <code class="text-cyan-300 font-mono">VIVAS MASCARÓS, JULEN</code> + línia següent <code class="text-cyan-300 font-mono">Nia : 11523581</code><br>
                            • O en una sola línia (Excel/CSV): <code class="text-purple-300 font-mono">VIVAS MASCARÓS, JULEN; 11523581; 1B</code>
                        </p>
                        <textarea id="bulk-raw-text" rows="8" required placeholder="VIVAS MASCARÓS, JULEN&#10;&#10;Nia : 11523581&#10;&#10;GARCÍA LÓPEZ, MARÍA&#10;&#10;Nia : 11523582" class="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-xs font-mono text-slate-200 placeholder-slate-600 focus:border-purple-500 focus:outline-none"></textarea>
                    </div>

                    <div id="bulk-import-feedback" class="hidden text-xs p-3 rounded-xl border"></div>

                    <button type="submit" class="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-extrabold text-xs py-3 rounded-xl shadow-lg hover:scale-[1.02] transition-all">
                        Carregar / Actualitzar Alumnat a Supabase 🚀
                    </button>
                </form>
            </div>
        </div>
    `;

    document.getElementById('modal-close')?.addEventListener('click', closeModal);

    document.getElementById('bulk-classe')?.addEventListener('change', (e) => {
        const cl = state.classes.find(c => c.id === e.target.value);
        const selGrup = document.getElementById('bulk-grup');
        if (selGrup && cl) {
            selGrup.innerHTML = (cl.grups || []).map(g => `<option value="${g}">1r ESO ${g.replace('1', '')} (${g})</option>`).join('');
        }
    });

    document.getElementById('form-bulk-import')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const defaultClasseId = document.getElementById('bulk-classe').value;
        const defaultGrupId = document.getElementById('bulk-grup')?.value || state.getDefaultGrupForClasse(defaultClasseId);
        const customDefaultPass = (document.getElementById('bulk-default-pass')?.value || '').trim();
        const useNiaAsPass = document.getElementById('bulk-use-nia-pass')?.checked;
        const updateExisting = document.getElementById('bulk-update-existing')?.checked !== false;
        const raw = document.getElementById('bulk-raw-text').value;
        const lines = raw.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0);

        const normalizeGrup = (val) => {
            if (!val) return null;
            const m = val.toUpperCase().match(/\b1?\s*(?:R|º|R\s*ESO|ESO)?\s*([A-G])\b/);
            if (m && m[1]) return '1' + m[1];
            const direct = val.toUpperCase().trim();
            if (/^1[A-G]$/.test(direct)) return direct;
            return null;
        };

        const resolveClasseAndGrup = (detectedGrup) => {
            let grupId = detectedGrup || defaultGrupId;
            let classeId = defaultClasseId;
            if (detectedGrup) {
                const matchedGrup = state.grups.find(g => g.id === detectedGrup);
                if (matchedGrup && state.getTeacherClassIds().includes(matchedGrup.classeId)) {
                    classeId = matchedGrup.classeId;
                }
            }
            return { classeId, grupId };
        };

        const listToImport = [];
        let pendingItacaName = null;

        for (const line of lines) {
            // 1. Format nadiu d'Ítaca (línia de NIA: "Nia : 11523581" o "NIA: 11523581")
            const itacaNiaOnly = line.match(/^nia\s*[:\-]?\s*(\d{5,12})\b(.*)$/i);
            if (itacaNiaOnly) {
                if (pendingItacaName) {
                    const nia = itacaNiaOnly[1];
                    const detectedGrup = normalizeGrup(itacaNiaOnly[2]);
                    const { classeId, grupId } = resolveClasseAndGrup(detectedGrup);
                    const finalPass = customDefaultPass ? customDefaultPass : (useNiaAsPass ? nia : 'ies2026');
                    listToImport.push({ nomReal: pendingItacaName, nia, grupId, password: finalPass, classeId });
                    pendingItacaName = null;
                }
                continue;
            }

            // 2. Format Ítaca en una sola línia: "VIVAS MASCARÓS, JULEN Nia : 11523581"
            const itacaInline = line.match(/^(.*?)\s+nia\s*[:\-]?\s*(\d{5,12})\b(.*)$/i);
            if (itacaInline && itacaInline[1].trim()) {
                const nomReal = itacaInline[1].replace(/[;,\t]+$/, '').replace(/^"|"$/g, '').trim();
                const nia = itacaInline[2];
                const detectedGrup = normalizeGrup(itacaInline[3]);
                const { classeId, grupId } = resolveClasseAndGrup(detectedGrup);
                const finalPass = customDefaultPass ? customDefaultPass : (useNiaAsPass ? nia : 'ies2026');
                listToImport.push({ nomReal, nia, grupId, password: finalPass, classeId });
                pendingItacaName = null;
                continue;
            }

            // Ignorar línies de capçalera tipus "NIA, Nom..." sense números de NIA
            if (/^(nia|alumne|nom|cognoms|grup)\b/i.test(line) && !/\d{5,12}/.test(line)) {
                continue;
            }

            // 3. Si la línia NO conté un NIA (5-12 dígits), guardar-la com a nom pendent d'Ítaca (ex: "VIVAS MASCARÓS, JULEN")
            const niaInLine = line.match(/\b(\d{5,12})\b/);
            if (!niaInLine) {
                if (!line.includes('@') && line.length >= 3) {
                    pendingItacaName = line.replace(/^"|"$/g, '').trim();
                }
                continue;
            }

            // 4. Format d'una sola línia (Excel/CSV/Tab/Punt i coma) respectant comes dins "COGNOMS, NOM"
            pendingItacaName = null;
            let nomReal = '';
            let nia = '';
            let detectedGrup = null;
            let pass = '';

            if (line.includes('\t') || line.includes(';')) {
                const parts = line.split(/[\t;]/).map(p => p.replace(/^"|"$/g, '').trim()).filter(Boolean);
                const niaIdx = parts.findIndex(p => /^\d{5,12}$/.test(p));
                if (niaIdx === 0) {
                    nia = parts[0];
                    nomReal = parts[1] || '';
                    detectedGrup = normalizeGrup(parts[2]);
                    pass = parts[3] || '';
                } else if (niaIdx >= 1) {
                    nomReal = parts.slice(0, niaIdx).join(', ');
                    nia = parts[niaIdx];
                    detectedGrup = normalizeGrup(parts[niaIdx + 1]);
                    pass = parts[niaIdx + 2] || '';
                }
            } else {
                // Separar al voltant del NIA perquè les comes dins de "COGNOMS, NOM" no es trenquen mai
                nia = niaInLine[1];
                const idxNia = line.indexOf(nia);
                const before = line.slice(0, idxNia).replace(/[,\s"]+$/, '').replace(/^"+/, '').trim();
                const after = line.slice(idxNia + nia.length).replace(/^[,\s"]+/, '').trim();

                if (before.length > 0) {
                    nomReal = before;
                    const afterParts = after ? after.split(',').map(p => p.replace(/^"|"$/g, '').trim()).filter(Boolean) : [];
                    detectedGrup = normalizeGrup(afterParts[0]);
                    pass = detectedGrup ? (afterParts[1] || '') : (afterParts[0] || '');
                } else if (after.length > 0) {
                    const afterParts = after.split(',').map(p => p.replace(/^"|"$/g, '').trim()).filter(Boolean);
                    if (afterParts.length >= 2 && normalizeGrup(afterParts[afterParts.length - 1])) {
                        detectedGrup = normalizeGrup(afterParts.pop());
                    }
                    nomReal = afterParts.join(', ');
                }
            }

            if (!nia) continue;

            const { classeId, grupId } = resolveClasseAndGrup(detectedGrup);
            const finalPass = pass || (customDefaultPass ? customDefaultPass : (useNiaAsPass ? nia : 'ies2026'));
            listToImport.push({ nomReal, nia, grupId, password: finalPass, classeId });
        }

        if (listToImport.length === 0) {
            alert('No s\'ha pogut reconèixer cap alumne vàlid. Revisa que cada alumne tinga el seu Nom i NIA.');
            return;
        }

        const res = state.importStudents(listToImport, { updateExisting });
        closeModal();
        window.dispatchEvent(new CustomEvent('student-added'));
        alert(`✅ Importació completada!\n• Nous alumnes creats: ${res.created}\n• Alumnes existents actualitzats: ${res.updated}\n• Duplicats omesos: ${res.duplicates}`);
    });
}

// Modal per editar un alumne existent (nom, NIA, classe/grup, contrasenya, àlies, monedes o eliminar)
export function showEditStudentModal(studentId) {
    const container = document.getElementById('modal-container');
    if (!container) return;
    const student = state.students.find(s => s.id === studentId);
    if (!student) return;

    const teacherClasses = state.getTeacherClasses();
    const classOptionsHtml = teacherClasses.map(c => `
        <option value="${c.id}" ${c.id === student.classeId ? 'selected' : ''}>${c.nom} (${c.professor})</option>
    `).join('');

    const curClasseObj = state.classes.find(c => c.id === student.classeId) || teacherClasses[0];
    const grupOptionsHtml = (curClasseObj?.grups || []).map(g => `
        <option value="${g}" ${g === student.grupId ? 'selected' : ''}>1r ESO ${g.replace('1', '')} (${g})</option>
    `).join('');

    container.innerHTML = `
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fade-in">
            <div class="bg-slate-900 border border-blue-700/60 rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl relative text-slate-100 max-h-[92vh] overflow-y-auto">
                <button id="modal-close" class="absolute top-5 right-5 text-slate-400 hover:text-white text-xl">✕</button>

                <div class="text-center mb-5">
                    <div class="w-14 h-14 mx-auto mb-2 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center text-2xl shadow-lg">✏️</div>
                    <h2 class="text-xl font-black text-white">Editar Fitxa d'Alumne</h2>
                    <p class="text-xs text-slate-400 mt-1">${student.nomReal || student.alies} • NIA ${student.nia}</p>
                </div>

                <form id="form-edit-student" class="space-y-4">
                    <div>
                        <label class="block text-xs font-bold text-slate-300 uppercase mb-1">Nom i Cognoms (Privat Ítaca)</label>
                        <input id="edit-nom-real" type="text" required value="${(student.nomReal || '').replace(/"/g, '&quot;')}" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 focus:border-blue-500 focus:outline-none" />
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label class="block text-xs font-bold text-slate-300 uppercase mb-1">NIA</label>
                            <input id="edit-nia" type="text" required value="${student.nia || ''}" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 font-mono text-xs font-bold text-cyan-300 focus:border-blue-500 focus:outline-none" />
                        </div>
                        <div>
                            <label class="block text-xs font-bold text-slate-300 uppercase mb-1">Àlies públic</label>
                            <input id="edit-alies" type="text" value="${(student.alies || '').replace(/"/g, '&quot;')}" placeholder="Pendent d'onboarding" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs font-bold text-blue-300 focus:border-blue-500 focus:outline-none" />
                        </div>
                    </div>

                    <div class="grid grid-cols-2 gap-3">
                        <div>
                            <label class="block text-xs font-bold text-slate-300 uppercase mb-1">Classe</label>
                            <select id="edit-classe" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200">
                                ${classOptionsHtml}
                            </select>
                        </div>
                        <div>
                            <label class="block text-xs font-bold text-slate-300 uppercase mb-1">Grup d'ESO</label>
                            <select id="edit-grup" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200">
                                ${grupOptionsHtml}
                            </select>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label class="block text-xs font-bold text-slate-300 uppercase mb-1">Nova Contrasenya (opcional)</label>
                            <input id="edit-password" type="text" placeholder="Deixa buit per a mantindre l'actual" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 font-mono text-xs font-bold text-amber-300 placeholder-slate-500 focus:border-blue-500 focus:outline-none" />
                        </div>
                        <div>
                            <label class="block text-xs font-bold text-slate-300 uppercase mb-1">🪙 Monedes (CiberCoins)</label>
                            <input id="edit-monedes" type="number" min="0" max="99" value="${student.monedes || 0}" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 font-mono text-xs font-black text-amber-400 focus:border-amber-500 focus:outline-none" />
                        </div>
                    </div>

                    <div>
                        <label class="block text-xs font-bold text-amber-300 uppercase mb-1">👑 Títol Personalitzat VIP (Rànquing • Moderació docent)</label>
                        <input id="edit-titol-vip" type="text" maxlength="24" value="${(state.getStudentTitolVip(student)?.text || '').replace(/"/g, '&quot;')}" placeholder="Sense títol VIP (deixa buit per a llevar-lo)" class="w-full bg-slate-800 border border-amber-700/50 rounded-xl px-3.5 py-2.5 text-xs font-bold text-amber-200 placeholder-slate-500 focus:border-amber-400 focus:outline-none" />
                    </div>

                    <label class="flex items-center gap-2 text-xs text-slate-300 cursor-pointer select-none bg-slate-950/60 p-2.5 rounded-xl border border-slate-800">
                        <input id="edit-reset-onboarding" type="checkbox" class="rounded bg-slate-800 border-slate-600 text-amber-500" />
                        <span>Reiniciar àlies i forçar que l'alumne torne a triar àlies i avatar en el pròxim accés</span>
                    </label>

                    <div id="edit-student-error" class="hidden text-xs text-rose-400 bg-rose-950/50 border border-rose-800 p-2.5 rounded-xl text-center"></div>

                    <div class="flex items-center justify-between gap-3 pt-2 border-t border-slate-800">
                        <button type="button" id="btn-delete-student-confirm" class="px-3.5 py-2.5 rounded-xl bg-rose-950/60 hover:bg-rose-800 text-rose-300 hover:text-white border border-rose-800/60 text-xs font-extrabold transition">
                            🗑️ Eliminar
                        </button>
                        <button type="submit" class="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-extrabold text-xs py-3 rounded-xl shadow-lg transition">
                            Guardar Canvis ✓
                        </button>
                    </div>
                </form>
            </div>
        </div>
    `;

    document.getElementById('modal-close')?.addEventListener('click', closeModal);

    document.getElementById('edit-classe')?.addEventListener('change', (e) => {
        const cl = state.classes.find(c => c.id === e.target.value);
        const selGrup = document.getElementById('edit-grup');
        if (selGrup && cl) {
            selGrup.innerHTML = (cl.grups || []).map(g => `<option value="${g}">1r ESO ${g.replace('1', '')} (${g})</option>`).join('');
        }
    });

    document.getElementById('btn-delete-student-confirm')?.addEventListener('click', () => {
        if (confirm(`Segur que vols eliminar definitivament a "${student.nomReal || student.alies}" (NIA: ${student.nia}) de la base de dades?`)) {
            state.deleteStudent(student.id);
            sound.playClick();
            closeModal();
        }
    });

    document.getElementById('form-edit-student')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const res = state.updateStudent(student.id, {
            nomReal: document.getElementById('edit-nom-real').value,
            nia: document.getElementById('edit-nia').value,
            alies: document.getElementById('edit-alies').value,
            classeId: document.getElementById('edit-classe').value,
            grupId: document.getElementById('edit-grup').value,
            password: document.getElementById('edit-password').value,
            monedes: parseInt(document.getElementById('edit-monedes').value, 10) || 0,
            titolVipText: document.getElementById('edit-titol-vip')?.value ?? '',
            resetOnboarding: document.getElementById('edit-reset-onboarding').checked
        });
        if (res.ok) {
            sound.playSuccess();
            closeModal();
        } else {
            const err = document.getElementById('edit-student-error');
            if (err) {
                err.textContent = res.error;
                err.classList.remove('hidden');
            }
            sound.playError();
        }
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
                    <p class="text-xs text-purple-300/70 mt-1">Identifica't amb el teu usuari i contrasenya</p>
                </div>

                <form id="form-teacher-login" class="space-y-3.5">
                    <div>
                        <label class="block text-xs font-bold text-slate-300 uppercase mb-1">Usuari Docent / Administrador</label>
                        <input id="teacher-user" type="text" required placeholder="Nom d'usuari" autocomplete="username" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-center text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500" />
                    </div>

                    <div>
                        <label class="block text-xs font-bold text-slate-300 uppercase mb-1">Contrasenya</label>
                        <input id="teacher-pass" type="password" required placeholder="••••••••" autocomplete="current-password" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-center text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500" />
                    </div>

                    <div id="teacher-error" class="hidden text-xs text-rose-400 bg-rose-950/50 border border-rose-800/60 p-2.5 rounded-xl text-center"></div>

                    <button type="submit" class="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-extrabold text-xs py-3 rounded-xl shadow-lg shadow-purple-600/30 transition-all hover:scale-[1.02]">
                        Entrar al Panell 👨‍🏫
                    </button>
                </form>
            </div>
        </div>
    `;

    document.getElementById('modal-close')?.addEventListener('click', closeModal);

    document.getElementById('form-teacher-login')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = e.target.querySelector('button[type="submit"]');
        const err = document.getElementById('teacher-error');
        if (err) err.classList.add('hidden');
        const origLabel = btn ? btn.innerHTML : '';
        if (btn) { btn.disabled = true; btn.innerHTML = '⏳ Verificant...'; }
        const user = document.getElementById('teacher-user').value;
        const pass = document.getElementById('teacher-pass').value;
        const res = await state.enterTeacherMode(user, pass);
        if (res.ok) {
            closeModal();
        } else {
            if (btn) { btn.disabled = false; btn.innerHTML = origLabel; }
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

    const student = state.currentStudent;
    const baseAvatars = AVATARS.filter(a => !a.packId);
    const pack1Avatars = AVATARS.filter(a => a.packId === 'BEN_PACK_AVATARS_1');
    const hasPack1 = state.hasStudentUnlockedBenefici(student.id, 'BEN_PACK_AVATARS_1');
    const hasVipTitle = state.hasStudentUnlockedBenefici(student.id, 'BEN_AVATAR_VIP');
    const currentVip = state.getStudentTitolVip(student);
    const vipPalette = state.getVipTitlePalette();
    let selectedVipColor = currentVip?.color || 'amber';
    let selectedVipIcon = currentVip?.icona || '👑';

    const baseAvatarsHtml = baseAvatars.map(a => `
        <button data-avatar-id="${a.id}" class="btn-select-avatar p-3 rounded-2xl bg-slate-800/90 border-2 ${student.avatar === a.id ? 'border-amber-400 bg-amber-950/30 ring-2 ring-amber-400/40' : 'border-slate-700 hover:border-blue-400'} flex flex-col items-center gap-1 transition-all hover:scale-105 cursor-pointer">
            <span class="text-3xl">${a.icon}</span>
            <span class="text-[10px] font-bold text-slate-200">${a.nom}</span>
        </button>
    `).join('');

    const pack1AvatarsHtml = pack1Avatars.map(a => {
        if (hasPack1) {
            return `
                <button data-avatar-id="${a.id}" class="btn-select-avatar p-3 rounded-2xl bg-gradient-to-b from-amber-950/60 to-slate-900 border-2 ${student.avatar === a.id ? 'border-amber-300 ring-2 ring-amber-400/60' : 'border-amber-600/50 hover:border-amber-400'} flex flex-col items-center gap-1 transition-all hover:scale-105 cursor-pointer relative">
                    <span class="absolute top-1 right-1 text-[9px]">👑</span>
                    <span class="text-3xl">${a.icon}</span>
                    <span class="text-[10px] font-bold text-amber-200">${a.nom}</span>
                </button>
            `;
        }
        return `
            <button type="button" class="btn-locked-avatar-pack p-3 rounded-2xl bg-slate-950/80 border border-slate-800 opacity-65 hover:opacity-90 hover:border-amber-500/50 flex flex-col items-center gap-1 transition cursor-pointer relative" title="Desbloqueja'l a la Tenda per 1 CiberCoin!">
                <span class="absolute top-1 right-1 text-[10px]">🔒</span>
                <span class="text-3xl grayscale">${a.icon}</span>
                <span class="text-[10px] font-bold text-slate-400">${a.nom}</span>
            </button>
        `;
    }).join('');

    container.innerHTML = `
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
            <div class="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl relative text-slate-100 max-h-[90vh] overflow-y-auto">
                <button id="modal-close" class="absolute top-5 right-5 text-slate-400 hover:text-white text-xl cursor-pointer">✕</button>

                <div class="text-center mb-5">
                    <h2 class="text-xl font-black text-white">Perfil: Avatar i Títol VIP</h2>
                    <p class="text-xs text-slate-400 mt-1">Personalitza com apareixes al rànquing de l'aula</p>
                </div>

                <div class="text-[11px] font-black uppercase tracking-wider text-slate-400 mb-2">Avatars Bàsics (Gratuïts)</div>
                <div class="grid grid-cols-4 gap-2.5 mb-5">
                    ${baseAvatarsHtml}
                </div>

                <div class="p-4 rounded-2xl bg-amber-950/20 border border-amber-500/30 mb-4">
                    <div class="flex items-center justify-between gap-2 mb-3">
                        <span class="text-xs font-black text-amber-300 flex items-center gap-1.5">
                            <span>🎭</span> Pack de 6 Avatars Exclusius
                        </span>
                        ${hasPack1
                            ? '<span class="text-[10px] font-black px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-600/50">✓ Desbloquejat</span>'
                            : '<span class="text-[10px] font-black px-2 py-0.5 rounded-full bg-amber-950 text-amber-300 border border-amber-600/50">🪙 1 CiberCoin a la Tenda</span>'}
                    </div>
                    <div class="grid grid-cols-3 gap-2.5">
                        ${pack1AvatarsHtml}
                    </div>
                    ${!hasPack1 ? `
                        <button type="button" id="btn-avatar-go-tenda" class="w-full mt-3 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 font-black text-xs shadow transition cursor-pointer">
                            🛍️ Desbloquejar Pack a la Tenda (1 🪙) ➔
                        </button>
                    ` : ''}
                </div>

                <!-- Títol Personalitzat VIP al Rànquing (BEN_AVATAR_VIP) -->
                <div class="p-4 rounded-2xl ${hasVipTitle ? 'bg-indigo-950/30 border border-amber-400/50' : 'bg-slate-950/70 border border-slate-800'}">
                    <div class="flex items-center justify-between gap-2 mb-3">
                        <span class="text-xs font-black ${hasVipTitle ? 'text-amber-300' : 'text-slate-300'} flex items-center gap-1.5">
                            <span>👑</span> Títol Personalitzat al Rànquing
                        </span>
                        ${hasVipTitle
                            ? '<span class="text-[10px] font-black px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-600/50">✓ Desbloquejat</span>'
                            : '<span class="text-[10px] font-black px-2 py-0.5 rounded-full bg-amber-950 text-amber-300 border border-amber-600/50">🪙 2 CiberCoins a la Tenda</span>'}
                    </div>
                    ${hasVipTitle ? `
                        <div class="space-y-3">
                            <!-- Vista prèvia en directe -->
                            <div class="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-center gap-2 flex-wrap">
                                <span class="text-xs font-extrabold text-white">${student.alies || student.nomReal}</span>
                                <span id="vip-title-live-preview" class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] font-black shadow-sm ${(vipPalette.colors[selectedVipColor] || vipPalette.colors.amber).cls}">
                                    <span id="vip-preview-icon">${selectedVipIcon}</span>
                                    <span id="vip-preview-text">${(currentVip?.text || 'El teu Títol VIP').replace(/</g, '&lt;')}</span>
                                </span>
                            </div>

                            <div>
                                <div class="flex items-center justify-between mb-1">
                                    <label class="text-[10px] font-black uppercase text-slate-400">Etiqueta personalitzada (màx. 24 caràcters)</label>
                                    <span id="vip-title-char-count" class="text-[10px] font-mono text-slate-500">${(currentVip?.text || '').length}/24</span>
                                </div>
                                <input id="input-vip-title-text" type="text" maxlength="24" value="${(currentVip?.text || '').replace(/"/g, '&quot;')}" placeholder="Ex: Mestre del Teclat, CiberPro..." class="w-full bg-slate-900 border border-slate-700 focus:border-amber-400 rounded-xl px-3 py-2 text-xs font-bold text-white placeholder-slate-500 focus:outline-none" />
                            </div>

                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                <div>
                                    <span class="block text-[10px] font-black uppercase text-slate-400 mb-1">Icona</span>
                                    <div class="flex flex-wrap gap-1.5">
                                        ${vipPalette.icons.map(ic => `
                                            <button type="button" data-vip-icon="${ic}" class="btn-vip-icon w-7 h-7 rounded-lg border text-sm flex items-center justify-center transition cursor-pointer ${ic === selectedVipIcon ? 'bg-amber-500/25 border-amber-400 scale-110' : 'bg-slate-900 border-slate-700 hover:border-slate-500'}">${ic}</button>
                                        `).join('')}
                                    </div>
                                </div>
                                <div>
                                    <span class="block text-[10px] font-black uppercase text-slate-400 mb-1">Color de l'etiqueta</span>
                                    <div class="flex flex-wrap gap-1.5">
                                        ${Object.entries(vipPalette.colors).map(([k, info]) => `
                                            <button type="button" data-vip-color="${k}" class="btn-vip-color px-2 py-1 rounded-lg border text-[10px] font-black transition cursor-pointer ${info.cls} ${k === selectedVipColor ? 'ring-2 ring-white scale-105' : 'opacity-75 hover:opacity-100'}">${info.nom}</button>
                                        `).join('')}
                                    </div>
                                </div>
                            </div>

                            <div id="vip-title-feedback" class="hidden text-[11px] font-bold text-center p-2 rounded-xl"></div>

                            <div class="flex items-center gap-2 pt-1">
                                <button type="button" id="btn-save-vip-title" class="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 font-black text-xs shadow transition cursor-pointer">
                                    💾 Guardar Títol VIP
                                </button>
                                ${currentVip ? `
                                    <button type="button" id="btn-clear-vip-title" class="px-3 py-2.5 rounded-xl bg-slate-800 hover:bg-rose-900/70 text-slate-300 hover:text-rose-200 border border-slate-700 font-bold text-xs transition cursor-pointer" title="Llevar etiqueta actual">
                                        🗑️
                                    </button>
                                ` : ''}
                            </div>
                        </div>
                    ` : `
                        <p class="text-[11px] text-slate-400 leading-relaxed mb-3">
                            Afegeix una etiqueta exclusiva (amb icona i color a triar) just al costat del teu àlies al Podi i al Rànquing de la classe!
                        </p>
                        <button type="button" id="btn-vip-title-go-tenda" class="w-full py-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 font-black text-xs shadow transition cursor-pointer">
                            🛍️ Desbloquejar Títol VIP a la Tenda (2 🪙) ➔
                        </button>
                    `}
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

    const goTenda = () => {
        sound.playClick();
        closeModal();
        state.setView('tenda');
    };
    document.getElementById('btn-avatar-go-tenda')?.addEventListener('click', goTenda);
    document.getElementById('btn-vip-title-go-tenda')?.addEventListener('click', goTenda);
    document.querySelectorAll('.btn-locked-avatar-pack').forEach(btn => {
        btn.addEventListener('click', goTenda);
    });

    if (hasVipTitle) {
        const inpText = document.getElementById('input-vip-title-text');
        const charCount = document.getElementById('vip-title-char-count');
        const prevPill = document.getElementById('vip-title-live-preview');
        const prevIcon = document.getElementById('vip-preview-icon');
        const prevText = document.getElementById('vip-preview-text');
        const feedbackEl = document.getElementById('vip-title-feedback');

        const refreshVipPreview = () => {
            const raw = (inpText?.value || '').trim();
            if (charCount) charCount.textContent = `${(inpText?.value || '').length}/24`;
            if (prevText) prevText.textContent = raw || 'El teu Títol VIP';
            if (prevIcon) prevIcon.textContent = selectedVipIcon;
            if (prevPill) {
                const cCls = (vipPalette.colors[selectedVipColor] || vipPalette.colors.amber).cls;
                prevPill.className = `inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] font-black shadow-sm ${cCls}`;
            }
        };

        inpText?.addEventListener('input', refreshVipPreview);

        document.querySelectorAll('.btn-vip-icon').forEach(btn => {
            btn.addEventListener('click', () => {
                selectedVipIcon = btn.getAttribute('data-vip-icon') || '👑';
                document.querySelectorAll('.btn-vip-icon').forEach(b => {
                    const active = b.getAttribute('data-vip-icon') === selectedVipIcon;
                    b.className = `btn-vip-icon w-7 h-7 rounded-lg border text-sm flex items-center justify-center transition cursor-pointer ${active ? 'bg-amber-500/25 border-amber-400 scale-110' : 'bg-slate-900 border-slate-700 hover:border-slate-500'}`;
                });
                sound.playClick();
                refreshVipPreview();
            });
        });

        document.querySelectorAll('.btn-vip-color').forEach(btn => {
            btn.addEventListener('click', () => {
                selectedVipColor = btn.getAttribute('data-vip-color') || 'amber';
                document.querySelectorAll('.btn-vip-color').forEach(b => {
                    const k = b.getAttribute('data-vip-color');
                    const active = k === selectedVipColor;
                    const cls = (vipPalette.colors[k] || vipPalette.colors.amber).cls;
                    b.className = `btn-vip-color px-2 py-1 rounded-lg border text-[10px] font-black transition cursor-pointer ${cls} ${active ? 'ring-2 ring-white scale-105' : 'opacity-75 hover:opacity-100'}`;
                });
                sound.playClick();
                refreshVipPreview();
            });
        });

        document.getElementById('btn-save-vip-title')?.addEventListener('click', () => {
            const val = (inpText?.value || '').trim();
            if (!val) {
                if (feedbackEl) {
                    feedbackEl.textContent = 'Escriu un text breu per al teu Títol VIP (o polsa 🗑️ per llevar-lo).';
                    feedbackEl.className = 'text-[11px] font-bold text-center p-2 rounded-xl bg-amber-950/60 border border-amber-600/50 text-amber-300';
                }
                sound.playError();
                return;
            }
            const res = state.updateStudentTitolVip(val, selectedVipColor, selectedVipIcon);
            if (res.ok) {
                closeModal();
            } else if (feedbackEl) {
                feedbackEl.textContent = res.error;
                feedbackEl.className = 'text-[11px] font-bold text-center p-2 rounded-xl bg-rose-950/60 border border-rose-600/50 text-rose-300';
            }
        });

        document.getElementById('btn-clear-vip-title')?.addEventListener('click', () => {
            state.updateStudentTitolVip('', selectedVipColor, selectedVipIcon);
            closeModal();
        });
    }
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
    state.checkAndAwardLevelCoins(student);
    const pts = state.getStudentPoints(student);
    const curLevelObj = getLevelForXP(pts.total);
    const curLevel = curLevelObj.nivell;

    // Si estem en mode simulació docent (previewStudent), volem mostrar sempre la previsualització completa
    const isPreview = !!(state.previewStudent && (state.previewStudent.id === student.id || student.isVirtualDemo));

    // 1. Comprovació de pujada de nivell
    let levelUp = null;
    if (isPreview) {
        levelUp = {
            oldLevel: Math.max(1, curLevel - 1),
            newLevel: curLevel,
            levelObj: curLevelObj
        };
    } else if (typeof student.ultimNivellNotificat === 'number') {
        if (curLevel > student.ultimNivellNotificat) {
            levelUp = {
                oldLevel: student.ultimNivellNotificat,
                newLevel: curLevel,
                levelObj: curLevelObj
            };
        }
    } else {
        student.ultimNivellNotificat = 1;
        if (curLevel > 1) {
            levelUp = {
                oldLevel: 1,
                newLevel: curLevel,
                levelObj: curLevelObj
            };
        }
    }

    // 2. Comprovació de noves insígnies
    const currentBadges = student.insignies || [];
    const notifiedBadges = Array.isArray(student.insigniesNotificades) ? student.insigniesNotificades : null;

    let newBadgeIds = [];
    if (isPreview) {
        newBadgeIds = [...currentBadges];
    } else if (notifiedBadges === null) {
        newBadgeIds = [...currentBadges];
    } else {
        newBadgeIds = currentBadges.filter(id => !notifiedBadges.includes(id));
    }

    const allCatalog = [
        ...INSIGNIES,
        ...NIVELLS.map(n => ({ id: n.codi, nom: n.nom, imatge: n.imatge, punts: 0, monedes: n.monedes || 0, descripcio: n.descripcio, categoria: 'RANG' }))
    ];

    const newBadges = newBadgeIds
        .map(id => allCatalog.find(b => b.id === id))
        .filter(b => !!b);

    if (!levelUp && newBadges.length === 0 && (!student.monedes || student.monedes === 0)) {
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
    const totalStudentCoins = student.monedes || 0;

    // Calcular monedes obtingudes de les noves insígnies
    const badgesWithCoins = (newBadges || []).filter(b => b.monedes > 0);
    const coinsFromBadges = badgesWithCoins.reduce((sum, b) => sum + (b.monedes || 0), 0);
    const coinsFromLevel = (levelUp && levelUp.levelObj && levelUp.levelObj.monedes) ? levelUp.levelObj.monedes : 0;
    const totalCoinsEarned = coinsFromBadges + coinsFromLevel;

    // Banner destacat de Monedes Digitals (CiberCoins)
    let coinsBannerHtml = '';
    if (totalStudentCoins > 0 || totalCoinsEarned > 0) {
        coinsBannerHtml = `
            <div class="p-4 rounded-2xl bg-gradient-to-r from-amber-950/90 via-yellow-950/80 to-slate-900 border-2 border-amber-400 shadow-xl shadow-amber-500/25 mb-4 flex items-center justify-between gap-3 animate-fade-in">
                <div class="flex items-center gap-3.5 min-w-0">
                    <div class="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 via-yellow-400 to-amber-600 flex items-center justify-center text-3xl shadow-lg shadow-amber-500/50 flex-shrink-0 animate-bounce">
                        🪙
                    </div>
                    <div class="min-w-0">
                        <span class="text-[10px] font-black uppercase tracking-wider text-amber-300 flex items-center gap-1">
                            <span>✨</span> RECOMPENSA DE MONEDES DIGITALS
                        </span>
                        <h4 class="text-sm sm:text-base font-black text-white leading-snug truncate">
                            ${totalCoinsEarned > 0 ? `+${totalCoinsEarned} CiberCoin${totalCoinsEarned > 1 ? 's' : ''} guanyada${totalCoinsEarned > 1 ? 'es' : ''}!` : `Tens ${totalStudentCoins} CiberCoin${totalStudentCoins > 1 ? 's' : ''} disponibles!`}
                        </h4>
                        <p class="text-[11px] text-amber-200/90 mt-0.5 line-clamp-1">
                            Saldo total: <strong class="text-yellow-300 font-black">${totalStudentCoins} 🪙 CiberCoins</strong> • Bescanvia-les a la <strong>🪙 Tenda</strong> per privilegis d'aula!
                        </p>
                    </div>
                </div>
                <div class="flex-shrink-0 text-right">
                    <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/30 border border-amber-400 text-yellow-300 font-black text-base sm:text-lg shadow-inner">
                        <span>🪙</span> ${totalStudentCoins}
                    </span>
                </div>
            </div>
        `;
    }

    let levelUpHtml = '';
    if (levelUp) {
        levelUpHtml = `
            <div class="p-4 rounded-2xl bg-gradient-to-r from-indigo-950/80 via-purple-950/70 to-slate-900 border-2 border-indigo-400/90 shadow-xl flex items-center gap-4 mb-4">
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
                    <div class="flex items-center gap-2 mt-2 flex-wrap">
                        <span class="text-[11px] font-bold text-amber-300 bg-amber-950/80 border border-amber-500/60 px-2.5 py-0.5 rounded-full inline-block">
                            ⚡ ${student.punts || 0} XP Acumulats
                        </span>
                        ${totalStudentCoins > 0 ? `
                            <span class="text-[11px] font-black px-2.5 py-0.5 rounded-full bg-amber-500/25 text-yellow-300 border border-amber-400/80 inline-flex items-center gap-1 animate-pulse shadow-sm">
                                🪙 ${totalStudentCoins} CiberCoin${totalStudentCoins === 1 ? '' : 's'}
                            </span>
                        ` : ''}
                    </div>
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
                                        <div class="flex items-center gap-2 flex-wrap">
                                            <span class="text-xs sm:text-sm font-black text-white truncate">${b.nom}</span>
                                            <span class="text-[10px] font-black px-1.5 py-0.2 rounded-full bg-amber-950 text-amber-300 border border-amber-600 flex-shrink-0">
                                                ${b.punts > 0 ? `+${b.punts} XP` : '0 XP'}
                                            </span>
                                            ${b.monedes > 0 ? `
                                                <span class="text-[10px] font-black px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-600 to-yellow-600 text-white border border-yellow-300 shadow-md flex-shrink-0 flex items-center gap-1 animate-pulse">
                                                    <span>🪙</span> +${b.monedes} CiberCoin${b.monedes > 1 ? 's' : ''}!
                                                </span>
                                            ` : ''}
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
                    ${coinsBannerHtml}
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
                    ${totalStudentCoins > 0 ? `
                        <button id="btn-ack-news-tenda" type="button" class="col-span-1 sm:col-span-2 w-full bg-gradient-to-r from-amber-600 via-yellow-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white font-extrabold text-xs sm:text-sm py-2.5 px-4 rounded-xl shadow-lg hover:scale-[1.01] transition-all flex items-center justify-center gap-2 cursor-pointer border border-yellow-300/60">
                            <span>🪙</span> Anar a la Tenda a veure els Privilegis (${totalStudentCoins} CiberCoin${totalStudentCoins > 1 ? 's' : ''})
                        </button>
                    ` : ''}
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

        // En mode previsualització/simulació, mai guardar l'estat notificat a l'alumne real ni a Supabase
        if (state.previewStudent || student.isVirtualDemo) {
            if (destination) {
                state.setView(destination);
            }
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
    document.getElementById('btn-ack-news-tenda')?.addEventListener('click', () => markAsNotified('tenda'));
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

// =========================================================================
// FINESTRA EMERGENT PER AL PROFESSORAT: NOVES COMPRES A LA TENDA (CIBERCOINS)
// =========================================================================
export function checkAndShowTeacherPurchaseModal() {
    if (!state.isTeacherMode || state.previewStudent || !state.currentTeacher) return;

    const teacherId = state.currentTeacher.id || 'docent';
    const seenKey = `rdr_teacher_seen_purchases_${teacherId}`;
    let seenIds = [];
    try {
        seenIds = JSON.parse(localStorage.getItem(seenKey) || '[]');
        if (!Array.isArray(seenIds)) seenIds = [];
    } catch (e) {
        seenIds = [];
    }

    const teacherClassIds = state.getTeacherClassIds();
    const studentsById = new Map(state.students.map(s => [s.id, s]));
    const catalegById = new Map((state.beneficisCataleg || []).map(b => [b.id, b]));

    const newPurchases = (state.beneficisAdquirits || [])
        .filter(p => p.estat === 'sol_licitat' && !seenIds.includes(p.id))
        .map(p => ({
            ...p,
            student: studentsById.get(p.alumne_id) || null,
            benefici: catalegById.get(p.benefici_id) || null
        }))
        .filter(p => p.student && teacherClassIds.includes(p.student.classeId));

    if (newPurchases.length === 0) return;

    const container = document.getElementById('modal-container');
    if (!container) return;
    // No interrompre un altre modal obert (com edició d'alumne o mèrits)
    if (container.innerHTML.trim() !== '' && !document.getElementById('modal-teacher-purchase-alert')) {
        return;
    }

    const markSeen = () => {
        const updated = Array.from(new Set([...seenIds, ...newPurchases.map(p => p.id)]));
        try {
            localStorage.setItem(seenKey, JSON.stringify(updated));
        } catch (e) {}
    };

    const itemsHtml = newPurchases.slice(0, 5).map(p => {
        const s = p.student;
        const ben = p.benefici;
        const icona = ben ? ben.icona : '🎁';
        const benNom = ben ? ben.nom : p.benefici_id;
        return `
            <div class="p-3.5 rounded-2xl bg-slate-950/90 border border-amber-500/40 flex items-start gap-3 text-left">
                <div class="w-11 h-11 rounded-xl bg-amber-950/70 border border-amber-500/50 flex items-center justify-center text-2xl flex-shrink-0">
                    ${icona}
                </div>
                <div class="min-w-0 flex-1">
                    <div class="flex items-center justify-between gap-2">
                        <span class="text-xs font-black text-white truncate">${s.nomReal || s.alies}</span>
                        <span class="px-2 py-0.5 rounded-lg bg-amber-500/20 border border-amber-400/50 text-amber-300 text-[10px] font-black whitespace-nowrap">
                            🪙 ${p.cost_monedes || 1}
                        </span>
                    </div>
                    <span class="text-[11px] text-slate-400 block">
                        ${s.alies ? `«${s.alies}» • ` : ''}1r ${s.grupId ? s.grupId.replace('1', '') : ''} (${s.classeId})
                    </span>
                    <span class="text-xs font-extrabold text-amber-300 block mt-1">${benNom}</span>
                    ${p.notes_alumne ? `<span class="text-[11px] text-cyan-300 italic block mt-0.5">💬 «${p.notes_alumne}»</span>` : ''}
                </div>
            </div>
        `;
    }).join('');

    const singlePurchase = newPurchases.length === 1 ? newPurchases[0] : null;

    container.innerHTML = `
        <div id="modal-teacher-purchase-alert" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
            <div class="bg-slate-900 border-2 border-amber-400/80 rounded-3xl max-w-md w-full p-6 shadow-2xl shadow-amber-950/60 text-slate-100">
                <div class="flex items-center justify-between gap-2 mb-4">
                    <div class="flex items-center gap-2.5">
                        <div class="w-11 h-11 rounded-2xl bg-gradient-to-tr from-amber-500 to-yellow-400 flex items-center justify-center text-2xl shadow-lg shadow-amber-500/30">
                            🛍️
                        </div>
                        <div>
                            <span class="text-[10px] font-black uppercase tracking-wider text-amber-400 block">Avís de la Tenda</span>
                            <h3 class="text-lg font-black text-white leading-tight">
                                ${newPurchases.length === 1 ? 'Nova compra d\'un alumne!' : `${newPurchases.length} noves compres a la Tenda!`}
                            </h3>
                        </div>
                    </div>
                    <button type="button" id="btn-close-teacher-purchase-x" class="text-slate-400 hover:text-white text-lg px-2 py-1 rounded-lg hover:bg-slate-800 transition cursor-pointer">✕</button>
                </div>

                <div class="space-y-2.5 max-h-72 overflow-y-auto mb-5 pr-1">
                    ${itemsHtml}
                    ${newPurchases.length > 5 ? `<p class="text-[11px] text-center text-amber-300 font-bold">+ ${newPurchases.length - 5} compres més al llistat complet</p>` : ''}
                </div>

                <div class="flex flex-col gap-2">
                    <button type="button" id="btn-teacher-purchase-go-list" class="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 font-black text-xs shadow-lg transition cursor-pointer">
                        🛍️ Obrir el Llistat de Compres ➔
                    </button>
                    ${singlePurchase ? `
                        <button type="button" id="btn-teacher-purchase-mark-done" class="w-full py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-extrabold text-xs transition cursor-pointer">
                            🎉 Marcar com a Aplicat ara mateix
                        </button>
                    ` : ''}
                    <button type="button" id="btn-teacher-purchase-ack" class="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition cursor-pointer">
                        Entés, tancar avís
                    </button>
                </div>
            </div>
        </div>
    `;

    try {
        sound.playBadge();
    } catch (e) {}

    const closeOnly = () => {
        markSeen();
        container.innerHTML = '';
    };

    document.getElementById('btn-close-teacher-purchase-x')?.addEventListener('click', closeOnly);
    document.getElementById('btn-teacher-purchase-ack')?.addEventListener('click', closeOnly);
    document.getElementById('btn-teacher-purchase-go-list')?.addEventListener('click', () => {
        markSeen();
        container.innerHTML = '';
        sound.playClick();
        window.dispatchEvent(new CustomEvent('open-admin-tab', { detail: { tab: 'compres' } }));
    });
    document.getElementById('btn-teacher-purchase-mark-done')?.addEventListener('click', async () => {
        if (!singlePurchase) return;
        markSeen();
        container.innerHTML = '';
        await state.actualitzarEstatBenefici(singlePurchase.id, 'consumit');
        sound.playSuccess();
    });
}
