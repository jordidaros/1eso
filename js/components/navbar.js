// Barra de navegació principal
import { state } from '../state.js';
import { AVATARS } from '../data/defaultStudents.js';
import { getLevelForXP, INSIGNIES, NIVELLS } from '../data/gamificacio.js';

export function renderNavbar() {
    const nav = document.getElementById('navbar-container');
    if (!nav) return;

    // Si no hi ha sessió iniciada (Mur d'Accés Obligatori), mostrar barra minimalista sense pestanyes
    if (!state.isAuthenticated()) {
        nav.innerHTML = `
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex items-center justify-between h-14">
                    <div class="flex items-center gap-2.5">
                        <div class="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-cyan-400 flex items-center justify-center text-base shadow-md shadow-blue-500/30">
                            ⚡
                        </div>
                        <div class="flex flex-col">
                            <span class="font-black text-sm tracking-tight bg-gradient-to-r from-blue-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent leading-tight">
                                RELACIONS DIGITALS
                            </span>
                            <span class="text-[9px] font-semibold text-slate-400 tracking-wider uppercase leading-none mt-0.5">
                                1r d'ESO • IES Benigasló
                            </span>
                        </div>
                    </div>
                    <button id="btn-toggle-sound" title="${state.soundEnabled ? 'Silenciar efectes de so' : 'Activar so'}" class="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 text-sm border border-slate-700 transition">
                        ${state.soundEnabled ? '🔊' : '🔇'}
                    </button>
                </div>
            </div>
        `;
        document.getElementById('btn-toggle-sound')?.addEventListener('click', () => state.toggleSound());
        return;
    }

    const student = state.currentStudent;
    const isTeacher = state.isTeacherMode;
    const activeView = state.currentView;

    let userSection = '';
    if (student && (!isTeacher || state.previewStudent)) {
        const avatarObj = AVATARS.find(a => a.id === student.avatar) || AVATARS[0];
        const lvl = getLevelForXP(student.punts || 0);
        const allBadgesCatalog = [...INSIGNIES, ...NIVELLS.map(n => ({ id: n.codi, nom: n.nom, imatge: n.imatge }))];
        const forcedPenalty = state.getActiveForcedPenaltyBadge(student);
        const destacadaBadge = forcedPenalty
            ? forcedPenalty.badge
            : (student.insigniaDestacada ? allBadgesCatalog.find(b => b.id === student.insigniaDestacada) : null);
        const isForcedPenaltyShown = !!forcedPenalty;

        const vipTitleObj = state.getStudentTitolVip(student);

        userSection = `
            <div class="flex items-center gap-3 bg-slate-900/90 border border-slate-800 px-3 py-1.5 rounded-2xl shadow-inner">
                <!-- Avatar de l'alumne (i configuració Títol VIP) -->
                <button id="btn-change-avatar" title="${vipTitleObj ? `Canvia avatar o Títol VIP (${vipTitleObj.icona} ${vipTitleObj.text})` : 'Canvia el teu avatar i Títol VIP'}" class="relative text-2xl hover:scale-125 transition-transform cursor-pointer">
                    ${avatarObj.icon}
                    ${vipTitleObj ? `<span class="absolute -top-1 -right-1 text-[10px] drop-shadow">${vipTitleObj.icona}</span>` : ''}
                </button>

                <!-- Insígnia del Nivell actual -->
                <button id="btn-nav-level-badge" class="relative group cursor-pointer" title="Veure la teua Vitrina d'Insígnies • ${lvl.nom} (${lvl.puntsActuals} XP)">
                    <img src="${lvl.imatge}" alt="${lvl.nom}" class="w-8 h-8 rounded-xl object-cover border border-slate-700 shadow-sm transition-transform group-hover:scale-110" />
                    <span class="absolute -bottom-1 -right-1 text-[9px] font-black px-1 rounded bg-slate-950/90 text-amber-400 border border-slate-700">
                        ${lvl.codi}
                    </span>
                </button>

                <!-- Insígnia Destacada (o Sanció Activa Bloquejada) -->
                ${destacadaBadge ? `
                    <button id="btn-nav-destacada" class="relative group cursor-pointer" title="${isForcedPenaltyShown ? `⚠️ Sanció activa: ${destacadaBadge.nom} (${forcedPenalty.textDurada})` : `Insígnia Destacada: ${destacadaBadge.nom} • Clica per anar a la Vitrina`}">
                        <img src="${destacadaBadge.imatge}" alt="${destacadaBadge.nom}" class="w-8 h-8 rounded-xl object-contain border ${isForcedPenaltyShown ? 'border-rose-500 ring-2 ring-rose-500/50 bg-rose-950' : 'border-amber-400/60 bg-slate-900'} shadow-md transition-transform group-hover:scale-110" />
                        <span class="absolute -top-1 -right-1 text-[9px] drop-shadow">${isForcedPenaltyShown ? '⚠️' : '⭐'}</span>
                    </button>
                ` : ''}

                <!-- Dades de l'alumne i barra de nivell -->
                <div class="flex flex-col text-left min-w-[100px] max-w-[130px]">
                    <div class="flex items-center gap-1.5">
                        <span class="text-xs sm:text-sm font-black text-slate-100 truncate max-w-[85px]" title="${student.alies}">
                            ${student.alies}
                        </span>
                        <span class="text-[9px] font-bold px-1.5 py-0.2 rounded-full bg-blue-900/60 text-blue-300 border border-blue-700/50">
                            ${student.grupId || student.classeId}
                        </span>
                    </div>

                    <!-- Punts XP i Monedes Digitals -->
                    <div class="flex items-center justify-between gap-1 leading-tight">
                        <span class="text-[11px] font-black text-amber-400">⚡ ${student.punts || 0} XP</span>
                        <button id="btn-nav-coins" class="flex items-center gap-0.5 px-1 py-0.2 rounded bg-amber-950/70 border border-amber-500/50 text-amber-300 hover:bg-amber-900/60 text-[10px] font-black transition cursor-pointer" title="CiberCoins: ${student.monedes || 0} monedes • Clica per anar a la Tenda">
                            <span>🪙</span>
                            <span>${student.monedes || 0}</span>
                        </button>
                    </div>

                    <!-- Mini barra de progrés i text a sota -->
                    ${!lvl.esMaximNivell ? `
                        <div class="w-full bg-slate-950 rounded-full h-1 mt-0.5 border border-slate-800 overflow-hidden" title="${lvl.percentatgeProgres}% completat">
                            <div class="bg-gradient-to-r from-blue-500 via-indigo-400 to-emerald-400 h-1 rounded-full transition-all duration-300" style="width: ${lvl.percentatgeProgres}%"></div>
                        </div>
                        <span class="text-[9px] text-slate-400 font-medium tracking-tight mt-0.5 truncate block" title="Falten ${lvl.puntsFalten} XP per a ${lvl.seguentNivell?.nom}">
                            Falten ${lvl.puntsFalten} XP per a ${lvl.seguentNivell?.nom || 'següent'}
                        </span>
                    ` : `
                        <span class="text-[9px] text-amber-400 font-bold mt-0.5">👑 Rang Màxim</span>
                    `}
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
                <span class="text-xl cursor-pointer" id="btn-user-admin-icon" title="Anar al Panell Docent">👨‍🏫</span>
                <div class="flex flex-col text-left cursor-pointer" id="btn-user-admin-text" title="Anar al Panell Docent">
                    <span class="text-xs font-bold text-purple-200 hover:text-white transition">${teacher.nom}</span>
                    <span class="text-[10px] text-purple-300 font-medium">${teacher.classes ? `Classes: ${teacher.classes.join(', ')}` : 'Docent'}</span>
                </div>
                <button id="btn-nav-go-admin" class="text-xs bg-purple-700 hover:bg-purple-600 text-white font-black px-2.5 py-1 rounded-xl shadow transition hover:scale-105 ml-1 flex items-center gap-1">
                    <span>🎛️</span> Panell
                </button>
                <button id="btn-exit-teacher" title="Tancar la sessió docent" class="text-[11px] text-purple-400 hover:text-rose-400 px-1.5 py-1 rounded-lg hover:bg-purple-950/60 transition ml-0.5">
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

    const previewBannerHtml = state.previewStudent ? `
        <div class="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 text-white text-xs font-bold py-2 px-4 shadow-md border-b border-amber-400/40">
            <div class="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
                <div class="flex items-center gap-2">
                    <span class="text-base">👁️</span>
                    <span><strong>Mode Previsualització d'Alumne:</strong> Estàs explorant la plataforma com a <u class="font-black text-amber-100">${state.previewStudent.nomReal || state.previewStudent.alies}</u> (Classe <strong>${state.previewStudent.classeId}</strong> • Grup <strong>${state.previewStudent.grupId}</strong> • NIA <code>${state.previewStudent.nia}</code>)</span>
                </div>
                <button id="btn-exit-preview" class="bg-slate-950/80 hover:bg-slate-900 text-amber-300 hover:text-white px-3 py-1 rounded-xl text-xs font-black border border-amber-400/50 shadow transition flex items-center gap-1.5 whitespace-nowrap">
                    <span>✕</span> Eixir de la Previsualització
                </button>
            </div>
        </div>
    ` : '';

    nav.innerHTML = `
        ${previewBannerHtml}
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between h-16 gap-2 flex-nowrap">
                <!-- Logotip, títol i botó arrere -->
                <div class="flex items-center gap-2 sm:gap-2.5 flex-shrink-0">
                    ${activeView !== 'dashboard' ? `
                        <button id="nav-btn-back" class="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 text-xs font-black shadow transition hover:scale-105 cursor-pointer flex-shrink-0" title="Tornar arrere (o usa la fletxa del navegador)">
                            <span>⬅️</span> <span class="hidden sm:inline">Arrere</span>
                        </button>
                    ` : ''}

                    <div class="flex items-center gap-2.5 cursor-pointer flex-shrink-0" id="nav-brand">
                        <div class="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-cyan-400 flex items-center justify-center text-lg sm:text-xl shadow-md shadow-blue-500/30 flex-shrink-0">
                            ⚡
                        </div>
                        <div class="flex flex-col">
                            <span class="font-black text-sm sm:text-base lg:text-lg tracking-tight bg-gradient-to-r from-blue-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent leading-tight">
                                RELACIONS DIGITALS
                            </span>
                            <span class="text-[9px] sm:text-[10px] font-semibold text-slate-400 tracking-wider uppercase hidden sm:inline leading-none mt-0.5">
                                1r d'ESO • IES Benigasló
                            </span>
                        </div>
                    </div>
                </div>

                <!-- Botons de navegació principals (1 única paraula per pestanya) -->
                <div class="hidden md:flex items-center gap-1 bg-slate-900/80 p-1 rounded-2xl border border-slate-800 flex-shrink-0">
                    <button type="button" id="nav-btn-dashboard" class="px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${activeView === 'dashboard' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'}">
                        🗺️ Reptes
                    </button>
                    <button type="button" id="nav-btn-mecanografia" class="px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${activeView === 'mecanografia' ? 'bg-amber-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'}">
                        ⌨️ Gimnàs
                    </button>
                    <button type="button" id="nav-btn-ranquing" class="px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${activeView === 'ranquing' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'}">
                        🏆 Rànquing
                    </button>
                    <button type="button" id="nav-btn-vitrina" class="px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${activeView === 'vitrina' ? 'bg-purple-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'}">
                        🏅 Vitrina
                    </button>
                    <button type="button" id="nav-btn-tenda" class="px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${activeView === 'tenda' ? 'bg-amber-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'}">
                        🪙 Tenda
                    </button>
                    ${isTeacher ? `
                        <button type="button" id="nav-btn-admin" class="px-3 py-1.5 rounded-xl text-xs font-black transition-all whitespace-nowrap cursor-pointer ${activeView === 'admin' ? 'bg-purple-600 text-white shadow-md' : 'text-purple-300 hover:text-white hover:bg-purple-900/60'}">
                            👨‍🏫 Panell Docent
                        </button>
                    ` : ''}
                </div>

                <!-- Secció d'usuari i controls extres -->
                <div class="flex items-center gap-2 sm:gap-2.5 flex-shrink-0">
                    <!-- Botó So -->
                    <button id="btn-toggle-sound" title="${state.soundEnabled ? 'Silenciar efectes de so' : 'Activar so'}" class="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 text-sm border border-slate-700 transition flex-shrink-0">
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
    document.getElementById('nav-btn-back')?.addEventListener('click', () => {
        sound.playClick();
        state.goBack();
    });
    document.getElementById('nav-brand')?.addEventListener('click', () => {
        sound.playClick();
        state.setView('dashboard');
    });
    document.getElementById('nav-btn-dashboard')?.addEventListener('click', () => {
        sound.playClick();
        state.setView('dashboard');
    });
    document.getElementById('nav-btn-mecanografia')?.addEventListener('click', () => {
        sound.playClick();
        state.setView('mecanografia');
    });
    document.getElementById('nav-btn-ranquing')?.addEventListener('click', () => {
        sound.playClick();
        state.setView('ranquing');
    });
    document.getElementById('nav-btn-vitrina')?.addEventListener('click', () => {
        sound.playClick();
        state.setView('vitrina');
    });
    document.getElementById('nav-btn-tenda')?.addEventListener('click', () => {
        sound.playClick();
        state.setView('tenda');
    });
    document.getElementById('btn-nav-coins')?.addEventListener('click', () => {
        sound.playClick();
        state.setView('tenda');
    });
    document.getElementById('btn-nav-level-badge')?.addEventListener('click', () => {
        sound.playClick();
        state.setView('vitrina');
    });
    document.getElementById('btn-nav-destacada')?.addEventListener('click', () => {
        sound.playClick();
        state.setView('vitrina');
    });

    document.getElementById('btn-toggle-sound')?.addEventListener('click', () => state.toggleSound());

    document.getElementById('btn-open-login')?.addEventListener('click', () => {
        window.dispatchEvent(new CustomEvent('open-login-modal'));
    });

    document.getElementById('btn-logout')?.addEventListener('click', () => state.logout());

    document.getElementById('nav-btn-admin')?.addEventListener('click', () => state.setView('admin'));
    document.getElementById('btn-nav-go-admin')?.addEventListener('click', () => state.setView('admin'));
    document.getElementById('btn-user-admin-icon')?.addEventListener('click', () => state.setView('admin'));
    document.getElementById('btn-user-admin-text')?.addEventListener('click', () => state.setView('admin'));

    document.getElementById('btn-open-teacher-login')?.addEventListener('click', () => {
        if (state.currentTeacher) {
            state.isTeacherMode = true;
            state.setView('admin');
        } else {
            window.dispatchEvent(new CustomEvent('open-teacher-modal'));
        }
    });

    document.getElementById('btn-exit-teacher')?.addEventListener('click', () => state.exitTeacherMode());
    document.getElementById('btn-exit-preview')?.addEventListener('click', () => state.exitPreviewMode());

    document.getElementById('btn-change-avatar')?.addEventListener('click', () => {
        window.dispatchEvent(new CustomEvent('open-avatar-modal'));
    });
}
