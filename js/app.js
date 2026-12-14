// Aplicació principal i router de la plataforma
import { state } from './state.js';
import { renderNavbar } from './components/navbar.js';
import { setupModals, checkAndShowStudentNewsModal, renderLoginGate } from './components/authModal.js';
import { renderDashboard } from './components/dashboard.js';
import { renderRepteEngine } from './components/repteEngine.js';
import { renderMecanografia } from './components/mecanografia.js';
import { renderRanquing } from './components/ranquing.js';
import { renderAdmin } from './components/admin.js';
import { renderVitrina } from './components/vitrina.js';
import { renderTenda } from './components/tenda.js';

function initApp() {
    // Exposar refresc ràpid només de la barra superior (XP, monedes i nivell en directe)
    window.__renderNavbarOnly = () => renderNavbar();

    // Configurar escolta de modals
    setupModals();

    // Renderitzar segons l'estat actual
    renderCurrentState();

    // Subscriure's als canvis d'estat
    state.subscribe(() => {
        renderCurrentState();
    });

    // Comprovar si hi ha novetats o pujades de nivell per a l'alumne en sessió activa
    if (state.currentStudent && !state.isTeacherMode && !state.previewStudent) {
        setTimeout(() => checkAndShowStudentNewsModal(state.currentStudent), 600);
    }
}

function renderCurrentState() {
    // 1. Sempre renderitzar la barra de navegació
    renderNavbar();

    // 2. Mur d'Accés Obligatori (Login Gate): bloquejar tota vista sense sessió
    if (!state.isAuthenticated()) {
        renderLoginGate();
        return;
    }

    // 3. Renderitzar la vista activa
    switch (state.currentView) {
        case 'dashboard':
            renderDashboard();
            break;
        case 'repte':
            renderRepteEngine();
            break;
        case 'mecanografia':
            renderMecanografia();
            break;
        case 'ranquing':
            renderRanquing();
            break;
        case 'admin':
            renderAdmin();
            break;
        case 'vitrina':
            renderVitrina();
            break;
        case 'tenda':
            renderTenda();
            break;
        default:
            renderDashboard();
            break;
    }
}

// Inicialització quan el DOM està llest
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}
