// Barra de navegació principal
import { state } from '../state.js';
import { AVATARS } from '../data/defaultStudents.js';
import { getLevelForXP, INSIGNIES, NIVELLS } from '../data/gamificacio.js';

let isProfileMenuOpen = false;
let navPopoverListenersBound = false;

function ensureNavPopoverGlobalListeners() {
    if (navPopoverListenersBound) return;
    navPopoverListenersBound = true;

    document.addEventListener('click', (e) => {
        if (!isProfileMenuOpen) return;
        const wrap = document.getElementById('nav-profile-wrapper');
        if (wrap && !wrap.contains(e.target)) {
            isProfileMenuOpen = false;
            const pop = document.getElementById('nav-profile-popover');
            const chev = document.getElementById('nav-profile-chevron');
            if (pop) pop.classList.add('hidden');
            if (chev) chev.textContent = '▾';
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isProfileMenuOpen) {
            isProfileMenuOpen = false;
            const pop = document.getElementById('nav-profile-popover');
            const chev = document.getElementById('nav-profile-chevron');
            if (pop) pop.classList.add('hidden');
            if (chev) chev.textContent = '▾';
        }
    });
}

export function renderNavbar() {
    ensureNavPopoverGlobalListeners();
    const nav = document.getElementById('navbar-container');
    if (!nav) return;

    // Si no hi ha sessió iniciada (Mur d'Accés Obligatori), mostrar barra minimalista sense pestanyes
    if (!state.isAuthenticated()) {
        isProfileMenuOpen = false;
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
    const isStudentNavbar = !!(student && (!isTeacher || state.previewStudent));

    let userSection = '';
    if (isStudentNavbar) {
        const avatarObj = AVATARS.find(a => a.id === student.avatar) || AVATARS[0];
        const lvl = getLevelForXP(student.punts || 0);
        const allBadgesCatalog = [...INSIGNIES, ...NIVELLS.map(n => ({ id: n.codi, nom: n.nom, imatge: n.imatge }))];
        const forcedPenalty = state.getActiveForcedPenaltyBadge(student);
        const destacadaBadge = forcedPenalty
            ? forcedPenalty.badge
            : (student.insigniaDestacada ? allBadgesCatalog.find(b => b.id === student.insigniaDestacada) : null);
        const isForcedPenaltyShown = !!forcedPenalty;

        const vipTitleObj = state.getStudentTitolVip(student);
        const vipPillHtml = state.renderVipTitlePillHtml ? state.renderVipTitlePillHtml(student, false) : '';

        userSection = `
            <div class="flex items-center gap-2">
                <!-- Píndola independent de CiberCoins (accés directe a la Tenda) -->
                <button type="button" id="btn-nav-coins" class="flex items-center gap-1 px-2.5 h-10 rounded-xl bg-amber-950/60 hover:bg-amber-900/70 border border-amber-500/50 text-amber-300 text-xs font-black shadow-inner transition hover:scale-105 cursor-pointer flex-shrink-0" title="CiberCoins: ${student.monedes || 0} monedes • Clica per anar a la Tenda">
                    <span>🪙</span>
                    <span>${student.monedes || 0}</span>
                </button>

                <!-- Contenidor de la Píndola de Perfil Compacta (44px) + Desplegable -->
                <div id="nav-profile-wrapper" class="relative flex-shrink-0">
                    <button type="button" id="btn-nav-profile-toggle" aria-expanded="${isProfileMenuOpen ? 'true' : 'false'}" title="Obrir el teu perfil, progrés d'XP, so i opcions" class="relative overflow-hidden flex items-center gap-2 px-2.5 h-11 rounded-2xl bg-slate-900/95 hover:bg-slate-800/95 border ${isForcedPenaltyShown ? 'border-rose-500/80 ring-1 ring-rose-500/40' : 'border-slate-700/90 hover:border-blue-500/60'} shadow-inner transition cursor-pointer">
                        <!-- Avatar -->
                        <span class="relative text-xl leading-none flex-shrink-0">
                            ${avatarObj.icon}
                            ${vipTitleObj ? `<span class="absolute -top-1 -right-1 text-[9px] drop-shadow">${vipTitleObj.icona}</span>` : ''}
                        </span>

                        <!-- Emblema real de Nivell (visible) -->
                        <span class="relative flex-shrink-0">
                            <img src="${lvl.imatge}" alt="${lvl.nom}" class="w-7 h-7 rounded-lg object-cover border border-slate-700 shadow-sm" />
                            <span class="absolute -bottom-1 -right-1 text-[8px] font-black px-1 rounded bg-slate-950/95 text-amber-400 border border-slate-700 leading-tight">
                                ${lvl.codi}
                            </span>
                        </span>

                        <!-- Medalla Destacada o Sanció Activa (visible) -->
                        ${destacadaBadge ? `
                            <span class="relative flex-shrink-0">
                                <img src="${destacadaBadge.imatge}" alt="${destacadaBadge.nom}" class="w-7 h-7 rounded-lg object-contain border ${isForcedPenaltyShown ? 'border-rose-500 bg-rose-950' : 'border-amber-400/60 bg-slate-950'} shadow-sm" />
                                <span class="absolute -top-1 -right-1 text-[8px] leading-none drop-shadow">${isForcedPenaltyShown ? '⚠️' : '⭐'}</span>
                            </span>
                        ` : ''}

                        <!-- Àlies + Grup i XP en 2 línies netes -->
                        <div class="flex flex-col text-left leading-tight min-w-[68px] max-w-[104px]">
                            <div class="flex items-center gap-1">
                                <span class="text-xs font-black text-slate-100 truncate">${student.alies}</span>
                                <span class="text-[9px] font-bold px-1 rounded bg-blue-900/60 text-blue-300 border border-blue-700/40 flex-shrink-0">${student.grupId || student.classeId}</span>
                            </div>
                            <span class="text-[10px] font-black text-amber-400 mt-0.5">⚡ ${student.punts || 0} XP</span>
                        </div>

                        <!-- Indicador de desplegable -->
                        <span id="nav-profile-chevron" class="text-[11px] text-slate-400 pl-0.5 flex-shrink-0">${isProfileMenuOpen ? '▴' : '▾'}</span>

                        <!-- Barra fina d'XP integrada a la vora inferior -->
                        <span class="absolute bottom-0 left-0 right-0 h-[2.5px] bg-slate-950">
                            <span class="block h-full bg-gradient-to-r from-blue-500 via-indigo-400 to-emerald-400 transition-all duration-300" style="width: ${lvl.esMaximNivell ? 100 : lvl.percentatgeProgres}%"></span>
                        </span>
                    </button>

                    <!-- Desplegable complet del Perfil d'Alumne -->
                    <div id="nav-profile-popover" style="background-color: #0f172a;" class="${isProfileMenuOpen ? '' : 'hidden '}absolute right-0 top-[calc(100%+10px)] z-50 w-72 sm:w-80 rounded-2xl bg-slate-900 border border-slate-600 shadow-2xl shadow-black/80 ring-1 ring-white/10 p-4 text-slate-100 space-y-3 animate-fade-in">
                        <!-- Capçalera: Avatar + Àlies + Nivell complet -->
                        <div class="flex items-center gap-3 pb-3 border-b border-slate-800">
                            <button type="button" id="btn-nav-pop-avatar" title="Canviar avatar o Títol VIP" class="relative w-12 h-12 rounded-2xl bg-slate-950 border border-slate-700 hover:border-blue-500 flex items-center justify-center text-2xl transition hover:scale-105 cursor-pointer flex-shrink-0">
                                ${avatarObj.icon}
                                ${vipTitleObj ? `<span class="absolute -top-1 -right-1 text-xs drop-shadow">${vipTitleObj.icona}</span>` : ''}
                            </button>
                            <div class="min-w-0 flex-1 text-left">
                                <div class="flex items-center gap-1.5 flex-wrap">
                                    <span class="text-sm font-black text-white truncate">${student.alies}</span>
                                    <span class="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-blue-900/60 text-blue-300 border border-blue-700/50">${student.grupId || student.classeId}</span>
                                </div>
                                ${vipPillHtml ? `<div class="mt-1">${vipPillHtml}</div>` : ''}
                                <div class="flex items-center gap-1.5 mt-1">
                                    <img src="${lvl.imatge}" alt="${lvl.nom}" class="w-4 h-4 rounded object-cover border border-slate-700" />
                                    <span class="text-[11px] font-bold text-amber-300 truncate">${lvl.nom}</span>
                                </div>
                            </div>
                        </div>

                        <!-- Progrés d'XP detallat -->
                        <div class="space-y-1.5">
                            <div class="flex items-center justify-between text-xs">
                                <span class="font-black text-amber-400">⚡ ${student.punts || 0} XP${!lvl.esMaximNivell && lvl.seguentNivell ? ` <span class="text-slate-500 font-semibold">/ ${lvl.seguentNivell.minXP}</span>` : ''}</span>
                                <span class="text-[11px] text-slate-400 font-medium">
                                    ${!lvl.esMaximNivell ? `Falten <strong class="text-slate-200">${lvl.puntsFalten} XP</strong>` : '👑 Rang Màxim'}
                                </span>
                            </div>
                            <div class="w-full bg-slate-950 rounded-full h-2 border border-slate-800 overflow-hidden">
                                <div class="bg-gradient-to-r from-blue-500 via-indigo-400 to-emerald-400 h-2 rounded-full transition-all duration-300" style="width: ${lvl.esMaximNivell ? 100 : lvl.percentatgeProgres}%"></div>
                            </div>
                            ${!lvl.esMaximNivell && lvl.seguentNivell ? `
                                <span class="text-[10px] text-slate-400 block">Següent rang: <strong class="text-slate-300">${lvl.seguentNivell.nom}</strong> (${lvl.percentatgeProgres}%)</span>
                            ` : ''}
                        </div>

                        <!-- Medalla Destacada / Sanció Activa (enllaç a Vitrina) -->
                        <button type="button" id="btn-nav-pop-vitrina" class="w-full p-2.5 rounded-xl border ${isForcedPenaltyShown ? 'bg-rose-950/60 border-rose-500/70 hover:bg-rose-950/80' : 'bg-slate-950/80 border-slate-800 hover:border-amber-500/50'} flex items-center justify-between gap-2.5 text-left transition cursor-pointer">
                            ${destacadaBadge ? `
                                <div class="flex items-center gap-2.5 min-w-0">
                                    <img src="${destacadaBadge.imatge}" alt="${destacadaBadge.nom}" class="w-8 h-8 rounded-lg object-contain border ${isForcedPenaltyShown ? 'border-rose-500 bg-rose-950' : 'border-amber-400/50 bg-slate-900'} flex-shrink-0" />
                                    <div class="min-w-0">
                                        <span class="text-[10px] font-black uppercase tracking-wider block ${isForcedPenaltyShown ? 'text-rose-300' : 'text-amber-300'}">${isForcedPenaltyShown ? '⚠️ Sanció activa' : '⭐ Insígnia destacada'}</span>
                                        <span class="text-xs font-bold text-white truncate block">${destacadaBadge.nom}</span>
                                        ${isForcedPenaltyShown && forcedPenalty?.textDurada ? `<span class="text-[10px] text-rose-300/90 block">${forcedPenalty.textDurada}</span>` : ''}
                                    </div>
                                </div>
                                <span class="text-[11px] font-bold text-slate-400 flex-shrink-0">Vitrina →</span>
                            ` : `
                                <span class="text-xs font-bold text-slate-300">⭐ Tria la teua Insígnia Destacada</span>
                                <span class="text-[11px] font-bold text-amber-300 flex-shrink-0">Vitrina →</span>
                            `}
                        </button>

                        <!-- Botons d'acció ràpida (Avatar/VIP, So i Eixir) -->
                        <div class="grid grid-cols-2 gap-2 pt-0.5">
                            <button type="button" id="btn-change-avatar" class="px-3 py-2 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700/80 text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer">
                                <span>🎭</span> <span>Avatar / VIP</span>
                            </button>
                            <button type="button" id="btn-toggle-sound" class="px-3 py-2 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700/80 text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer">
                                <span>${state.soundEnabled ? '🔊' : '🔇'}</span> <span>${state.soundEnabled ? 'So: Actiu' : 'So: Mut'}</span>
                            </button>
                            <button type="button" id="btn-logout" class="col-span-2 px-3 py-2 rounded-xl bg-rose-950/50 hover:bg-rose-900/60 text-rose-300 hover:text-rose-200 border border-rose-800/60 text-xs font-extrabold flex items-center justify-center gap-1.5 transition cursor-pointer">
                                <span>🚪</span> <span>Eixir de la sessió</span>
                            </button>
                        </div>
                    </div>
                </div>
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
                    <!-- Botó So (amagat de la barra per a alumnat; disponible dins el desplegable del perfil) -->
                    ${!isStudentNavbar ? `
                        <button id="btn-toggle-sound" title="${state.soundEnabled ? 'Silenciar efectes de so' : 'Activar so'}" class="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 text-sm border border-slate-700 transition flex-shrink-0">
                            ${state.soundEnabled ? '🔊' : '🔇'}
                        </button>
                    ` : ''}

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
    const closeProfilePopover = () => {
        isProfileMenuOpen = false;
        const pop = document.getElementById('nav-profile-popover');
        const chev = document.getElementById('nav-profile-chevron');
        if (pop) pop.classList.add('hidden');
        if (chev) chev.textContent = '▾';
    };

    document.getElementById('btn-nav-profile-toggle')?.addEventListener('click', (e) => {
        e.stopPropagation();
        sound.playClick();
        isProfileMenuOpen = !isProfileMenuOpen;
        const pop = document.getElementById('nav-profile-popover');
        const chev = document.getElementById('nav-profile-chevron');
        const btn = document.getElementById('btn-nav-profile-toggle');
        if (pop) pop.classList.toggle('hidden', !isProfileMenuOpen);
        if (chev) chev.textContent = isProfileMenuOpen ? '▴' : '▾';
        if (btn) btn.setAttribute('aria-expanded', isProfileMenuOpen ? 'true' : 'false');
    });

    document.getElementById('nav-btn-back')?.addEventListener('click', () => {
        closeProfilePopover();
        sound.playClick();
        state.goBack();
    });
    document.getElementById('nav-brand')?.addEventListener('click', () => {
        closeProfilePopover();
        sound.playClick();
        state.setView('dashboard');
    });
    document.getElementById('nav-btn-dashboard')?.addEventListener('click', () => {
        closeProfilePopover();
        sound.playClick();
        state.setView('dashboard');
    });
    document.getElementById('nav-btn-mecanografia')?.addEventListener('click', () => {
        closeProfilePopover();
        sound.playClick();
        state.setView('mecanografia');
    });
    document.getElementById('nav-btn-ranquing')?.addEventListener('click', () => {
        closeProfilePopover();
        sound.playClick();
        state.setView('ranquing');
    });
    document.getElementById('nav-btn-vitrina')?.addEventListener('click', () => {
        closeProfilePopover();
        sound.playClick();
        state.setView('vitrina');
    });
    document.getElementById('nav-btn-tenda')?.addEventListener('click', () => {
        closeProfilePopover();
        sound.playClick();
        state.setView('tenda');
    });
    document.getElementById('btn-nav-coins')?.addEventListener('click', () => {
        closeProfilePopover();
        sound.playClick();
        state.setView('tenda');
    });
    document.getElementById('btn-nav-pop-vitrina')?.addEventListener('click', () => {
        closeProfilePopover();
        sound.playClick();
        state.setView('vitrina');
    });

    document.getElementById('btn-toggle-sound')?.addEventListener('click', (e) => {
        e.stopPropagation();
        state.toggleSound();
    });

    document.getElementById('btn-open-login')?.addEventListener('click', () => {
        window.dispatchEvent(new CustomEvent('open-login-modal'));
    });

    document.getElementById('btn-logout')?.addEventListener('click', () => {
        closeProfilePopover();
        state.logout();
    });

    document.getElementById('nav-btn-admin')?.addEventListener('click', () => { closeProfilePopover(); state.setView('admin'); });
    document.getElementById('btn-nav-go-admin')?.addEventListener('click', () => { closeProfilePopover(); state.setView('admin'); });
    document.getElementById('btn-user-admin-icon')?.addEventListener('click', () => { closeProfilePopover(); state.setView('admin'); });
    document.getElementById('btn-user-admin-text')?.addEventListener('click', () => { closeProfilePopover(); state.setView('admin'); });

    document.getElementById('btn-open-teacher-login')?.addEventListener('click', () => {
        closeProfilePopover();
        if (state.currentTeacher) {
            state.isTeacherMode = true;
            state.setView('admin');
        } else {
            window.dispatchEvent(new CustomEvent('open-teacher-modal'));
        }
    });

    document.getElementById('btn-exit-teacher')?.addEventListener('click', () => { closeProfilePopover(); state.exitTeacherMode(); });
    document.getElementById('btn-exit-preview')?.addEventListener('click', () => { closeProfilePopover(); state.exitPreviewMode(); });

    const openAvatarHandler = () => {
        closeProfilePopover();
        window.dispatchEvent(new CustomEvent('open-avatar-modal'));
    };
    document.getElementById('btn-change-avatar')?.addEventListener('click', openAvatarHandler);
    document.getElementById('btn-nav-pop-avatar')?.addEventListener('click', openAvatarHandler);
}
