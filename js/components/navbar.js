// Barra de navegació principal
import { state } from '../state.js';
import { AVATARS } from '../data/defaultStudents.js';
import { getLevelForXP, INSIGNIES, NIVELLS } from '../data/gamificacio.js';

export function renderNavbar() {
    const nav = document.getElementById('navbar-container');
    if (!nav) return;

    const student = state.currentStudent;
    const isTeacher = state.isTeacherMode;
    const activeView = state.currentView;

    let userSection = '';
    if (student) {
        const avatarObj = AVATARS.find(a => a.id === student.avatar) || AVATARS[0];
        const lvl = getLevelForXP(student.punts || 0);
        const allBadgesCatalog = [...INSIGNIES, ...NIVELLS.map(n => ({ id: n.codi, nom: n.nom, imatge: n.imatge }))];
        const destacadaBadge = student.insigniaDestacada ? allBadgesCatalog.find(b => b.id === student.insigniaDestacada) : null;

        userSection = `
            <div class="flex items-center gap-3 bg-slate-900/90 border border-slate-800 px-3 py-1.5 rounded-2xl shadow-inner">
                <!-- Avatar de l'alumne -->
                <button id="btn-change-avatar" title="Canvia el teu avatar" class="text-2xl hover:scale-125 transition-transform">
                    ${avatarObj.icon}
                </button>

                <!-- Insígnia del Nivell actual -->
                <button id="btn-nav-level-badge" class="relative group cursor-pointer" title="Veure la teua Vitrina d'Insígnies • ${lvl.nom} (${lvl.puntsActuals} XP)">
                    <img src="${lvl.imatge}" alt="${lvl.nom}" class="w-8 h-8 rounded-xl object-cover border border-slate-700 shadow-sm transition-transform group-hover:scale-110" />
                    <span class="absolute -bottom-1 -right-1 text-[9px] font-black px-1 rounded bg-slate-950/90 text-amber-400 border border-slate-700">
                        ${lvl.codi}
                    </span>
                </button>

                <!-- Insígnia Destacada (Visible públicament) -->
                ${destacadaBadge ? `
                    <button id="btn-nav-destacada" class="relative group cursor-pointer" title="Insígnia Destacada: ${destacadaBadge.nom} • Clica per anar a la Vitrina">
                        <img src="${destacadaBadge.imatge}" alt="${destacadaBadge.nom}" class="w-8 h-8 rounded-xl object-contain border border-amber-400/60 shadow-md bg-slate-900 transition-transform group-hover:scale-110" />
                        <span class="absolute -top-1 -right-1 text-[9px] drop-shadow">⭐</span>
                    </button>
                ` : ''}

                <!-- Dades de l'alumne i barra de nivell -->
                <div class="flex flex-col text-left min-w-[120px]">
                    <div class="flex items-center gap-1.5">
                        <span class="text-xs sm:text-sm font-black text-slate-100 truncate max-w-[100px]">
                            ${student.alies}
                        </span>
                        <span class="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-blue-900/60 text-blue-300 border border-blue-700/50">
                            ${student.grupId || student.classeId}
                        </span>
                    </div>

                    <!-- Punts XP i text de progrés -->
                    <div class="flex items-center justify-between text-[11px] font-black text-amber-400">
                        <span>⚡ ${student.punts || 0} XP</span>
                        <span class="text-[9px] text-slate-400 font-semibold truncate max-w-[140px] hidden lg:inline ml-1">
                            ${lvl.esMaximNivell ? '👑 Màxim' : `Falten ${lvl.puntsFalten} per a ${lvl.seguentNivell?.nom}`}
                        </span>
                    </div>

                    <!-- Mini barra de progrés -->
                    ${!lvl.esMaximNivell ? `
                        <div class="w-full bg-slate-950 rounded-full h-1 mt-0.5 border border-slate-800 overflow-hidden">
                            <div class="bg-gradient-to-r from-blue-500 via-indigo-400 to-emerald-400 h-1 rounded-full transition-all duration-300" style="width: ${lvl.percentatgeProgres}%"></div>
                        </div>
                    ` : ''}
                </div>

                <!-- Botó d'eixir -->
                <button id="btn-logout" title="Eixir de la sessió" class="ml-1 text-slate-400 hover:text-rose-400 text-xs px-2 py-1 rounded-lg hover:bg-slate-800 transition-colors">
                    Eixir
                </button>
            </div>
        `;
    } else if (isTeacher) {
        const teacher = state.currentTeacher || { nom: 'Professorat', classes: [] };
        userSection = `
            <div class="flex items-center gap-2 bg-purple-900/40 border border-purple-500/50 px-3 py-1.5 rounded-2xl">
                <span class="text-xl">👨‍🏫</span>
                <div class="flex flex-col text-left">
                    <span class="text-xs font-bold text-purple-200">${teacher.nom}</span>
                    <span class="text-[10px] text-purple-300 font-medium">${teacher.classes ? `Classes: ${teacher.classes.join(', ')}` : 'Docent'}</span>
                </div>
                <button id="btn-exit-teacher" class="text-xs bg-purple-800 hover:bg-purple-700 text-purple-100 px-2 py-1 rounded-lg ml-2 transition">
                    Eixir
                </button>
            </div>
        `;
    } else {
        userSection = `
            <button id="btn-open-login" class="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-sm px-4 py-2 rounded-xl shadow-lg shadow-blue-500/20 hover:scale-105 transition-all flex items-center gap-2">
                <span>🚀</span> Entra amb el teu NIA
            </button>
        `;
    }

    nav.innerHTML = `
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between h-16">
                <!-- Logotip i títol -->
                <div class="flex items-center gap-3 cursor-pointer" id="nav-brand">
                    <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-cyan-400 flex items-center justify-center text-xl shadow-md shadow-blue-500/30">
                        ⚡
                    </div>
                    <div class="flex flex-col">
                        <span class="font-black text-base sm:text-lg tracking-tight bg-gradient-to-r from-blue-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
                            RELACIONS DIGITALS
                        </span>
                        <span class="text-[10px] sm:text-xs font-semibold text-slate-400 tracking-wider uppercase">
                            1r d'ESO • IES Benigasló
                        </span>
                    </div>
                </div>

                <!-- Botons de navegació principals -->
                <div class="hidden md:flex items-center gap-1 bg-slate-900/60 p-1 rounded-2xl border border-slate-800">
                    <button id="nav-btn-dashboard" class="px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${activeView === 'dashboard' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'}">
                        🗺️ Missió i Reptes
                    </button>
                    <button id="nav-btn-mecanografia" class="px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${activeView === 'mecanografia' ? 'bg-amber-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'}">
                        ⌨️ Mecanografia
                    </button>
                    <button id="nav-btn-ranquing" class="px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${activeView === 'ranquing' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'}">
                        🏆 Rànquing
                    </button>
                    <button id="nav-btn-vitrina" class="px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${activeView === 'vitrina' ? 'bg-purple-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'}">
                        🏅 Vitrina
                    </button>
                </div>

                <!-- Secció d'usuari i controls extres -->
                <div class="flex items-center gap-3">
                    <!-- Botó So -->
                    <button id="btn-toggle-sound" title="${state.soundEnabled ? 'Silenciar efectes de so' : 'Activar so'}" class="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 text-sm border border-slate-700 transition">
                        ${state.soundEnabled ? '🔊' : '🔇'}
                    </button>

                    <!-- Usuari / Login -->
                    ${userSection}

                    <!-- Botó Accés Professorat -->
                    ${!isTeacher ? `
                        <button id="btn-open-teacher-login" title="Accés Professorat" class="p-2 rounded-xl bg-slate-800/50 hover:bg-purple-900/40 text-slate-400 hover:text-purple-300 text-xs border border-slate-800 hover:border-purple-600/50 transition">
                            🔒
                        </button>
                    ` : ''}
                </div>
            </div>
        </div>
    `;

    // Connectar esdeveniments
    document.getElementById('nav-brand')?.addEventListener('click', () => state.setView('dashboard'));
    document.getElementById('nav-btn-dashboard')?.addEventListener('click', () => state.setView('dashboard'));
    document.getElementById('nav-btn-mecanografia')?.addEventListener('click', () => state.setView('mecanografia'));
    document.getElementById('nav-btn-ranquing')?.addEventListener('click', () => state.setView('ranquing'));
    document.getElementById('nav-btn-vitrina')?.addEventListener('click', () => state.setView('vitrina'));
    document.getElementById('btn-nav-level-badge')?.addEventListener('click', () => state.setView('vitrina'));
    document.getElementById('btn-nav-destacada')?.addEventListener('click', () => state.setView('vitrina'));

    document.getElementById('btn-toggle-sound')?.addEventListener('click', () => state.toggleSound());

    document.getElementById('btn-open-login')?.addEventListener('click', () => {
        window.dispatchEvent(new CustomEvent('open-login-modal'));
    });

    document.getElementById('btn-logout')?.addEventListener('click', () => state.logout());

    document.getElementById('btn-open-teacher-login')?.addEventListener('click', () => {
        window.dispatchEvent(new CustomEvent('open-teacher-modal'));
    });

    document.getElementById('btn-exit-teacher')?.addEventListener('click', () => state.exitTeacherMode());

    document.getElementById('btn-change-avatar')?.addEventListener('click', () => {
        window.dispatchEvent(new CustomEvent('open-avatar-modal'));
    });
}
