// Gestió de l'estat global de la plataforma
import { DEFAULT_TEACHERS, DEFAULT_CLASSES, DEFAULT_GRUPS, DEFAULT_STUDENTS } from './data/defaultStudents.js';
import { supabaseManager } from './supabaseClient.js';
import { sound } from './audio.js';
import { getLevelForXP, INSIGNIES } from './data/gamificacio.js';

// Alumne virtual avançat per a simulació docent (MAI es guarda ni apareix als rànquings)
export const VIRTUAL_DEMO_STUDENT = {
    id: 'virtual-demo-cyberalex',
    isVirtualDemo: true,
    nomReal: 'Alumne Avançat (Simulació)',
    nia: 'DEMO-VIRTUAL',
    password: '',
    alies: 'CiberÀlex (Demo)',
    classeId: 'BCE',
    grupId: '1B',
    avatar: 'robot-1',
    onboardingCompletat: true,
    punts: 825,
    punts_aules: 550,
    puntsAules: 550,
    puntsWeb: 275,
    monedes: 3,
    monedesAcumulades: 4,
    insignies: ['B1_OK', 'B1_PRO', 'B2_R1', 'ESP_01', 'ESP_02', 'ESP_13'],
    insigniaDestacada: 'ESP_13',
    ultimNivellNotificat: 4,
    insigniesNotificades: ['B1_OK', 'B1_PRO', 'B2_R1', 'ESP_01', 'ESP_02', 'ESP_13'],
    mecaStats: {
        maxLevel: 5,
        records: {
            'mec-1': { maxPpm: 42, bestPrecisio: 98, completions: 3 },
            'mec-2': { maxPpm: 39, bestPrecisio: 96, completions: 2 },
            'mec-3': { maxPpm: 36, bestPrecisio: 95, completions: 2 },
            'mec-4': { maxPpm: 33, bestPrecisio: 93, completions: 1 },
            'mec-5': { maxPpm: 31, bestPrecisio: 92, completions: 1 }
        }
    }
};

class AppState {
    constructor() {
        this.currentView = 'dashboard'; // 'dashboard', 'repte', 'mecanografia', 'ranquing', 'admin'
        this.activeRepteId = null;
        this.currentStudent = null;
        this.currentTeacher = null;
        this.isTeacherMode = false;
        this.previewStudent = null;
        this.savedTeacher = null;
        
        // Professors, Classes i grups
        this.teachers = this.loadTeachers();
        this.classes = DEFAULT_CLASSES;
        this.grups = DEFAULT_GRUPS;

        // Alumnes carregats
        this.students = this.loadStudents();

        // Progrés dels alumnes (map de alumneId -> { [repteId]: { completat, punts, respostes } })
        this.progress = this.loadProgress();

        // Tasques entregades d'Aules (map de alumneId -> { [tascaId]: { blocId, estat, nota, puntsXp, ... } })
        this.tasquesEntregades = this.loadTasquesEntregades();

        // Catàleg i adquisicions de beneficis (Botiga de CiberCoins)
        this.beneficisCataleg = this.loadBeneficisCataleg();
        this.beneficisAdquirits = this.loadBeneficisAdquirits();

        // Configuració d'obertura de reptes per classe
        this.classConfig = this.loadClassConfig();

        // Nivells desbloquejats de mecanografia pel professor (1 a 15, per defecte 5)
        this.mecaMaxUnlockedLevel = this.loadMecaMaxUnlockedLevel();

        // So
        this.soundEnabled = localStorage.getItem('rdr_sound') !== 'false';
        sound.setEnabled(this.soundEnabled);

        // Subscriptors per a reactivitat
        this.listeners = [];

        // Comprovar sessió prèvia
        this.restoreSession();

        // Inicialitzar router d'historial
        this.initRouter();

        // Sincronitzar amb el núvol en segon pla si està actiu
        this.syncWithCloud();
    }

    loadMecaMaxUnlockedLevel() {
        const isMecaV2 = localStorage.getItem('rdr_meca_v2');
        if (isMecaV2) {
            const saved = localStorage.getItem('rdr_meca_max_level');
            if (saved !== null) {
                const p = parseInt(saved, 10);
                if (!isNaN(p) && p >= 0 && p <= 15) return p;
            }
        }
        localStorage.setItem('rdr_meca_v2', 'true');
        localStorage.setItem('rdr_meca_max_level', '0');
        return 0; // Per defecte tots tancats (0)
    }

    setMecaMaxUnlockedLevel(level) {
        const lvl = Math.max(0, Math.min(15, parseInt(level, 10) || 0));
        this.mecaMaxUnlockedLevel = lvl;
        localStorage.setItem('rdr_meca_max_level', lvl.toString());

        // Sincronitzar amb les classes del professor actual (o totes) a Supabase
        const classIds = this.getTeacherClassIds();
        classIds.forEach(cid => {
            if (!this.classConfig[cid]) {
                this.classConfig[cid] = { reptesOberts: ['B1_R0', 'B1_FINAL'], mecanografiaOberta: lvl > 0, mecaMaxLevel: lvl };
            } else {
                this.classConfig[cid].mecaMaxLevel = lvl;
                this.classConfig[cid].mecanografiaOberta = lvl > 0;
            }
            supabaseManager.saveConfiguracioAula(cid, this.classConfig[cid].reptesOberts, lvl > 0, {
                mecaMaxLevel: lvl,
                botigaOberta: !!this.classConfig[cid].botigaOberta
            });
        });
        this.saveClassConfig();
        this.notify();
    }

    getMecaMaxUnlockedLevel() {
        if (this.isTeacherMode) return 15;
        return this.mecaMaxUnlockedLevel !== undefined ? this.mecaMaxUnlockedLevel : 0;
    }

    isAuthenticated() {
        return !!(this.currentStudent || this.isTeacherMode || this.previewStudent);
    }

    loadTeachers() {
        const saved = localStorage.getItem('rdr_teachers');
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                if (Array.isArray(parsed) && parsed.length > 0) return parsed;
            } catch(e) {}
        }
        return DEFAULT_TEACHERS.map(t => ({ ...t, rol: t.id === 'admin' ? 'admin' : 'professor' }));
    }

    saveTeachers() {
        localStorage.setItem('rdr_teachers', JSON.stringify(this.teachers));
    }

    loadStudents() {
        const saved = localStorage.getItem('rdr_students');
        if (saved) {
            try {
                const list = JSON.parse(saved);
                if (Array.isArray(list)) {
                    // Assegurar compatibilitat amb el camp NIA i contrasenya alfanumèrica
                    return list
                        .filter(s => !s.isVirtualDemo && s.id !== VIRTUAL_DEMO_STUDENT.id)
                        .map(s => ({
                            ...s,
                            nomReal: s.nomReal || '',
                            nia: s.nia || (s.pin ? '1082' + s.pin : ''),
                            password: s.password || s.pin || 'ies2026',
                            pin: s.pin || s.password || ''
                        }));
                }
            } catch(e) {}
        }
        // Si Supabase està actiu i encara no hi ha res en local, començar net per rebre les dades del núvol
        if (supabaseManager.isCloudActive) return [];
        return [...DEFAULT_STUDENTS];
    }

    saveStudents() {
        const clean = this.students.filter(s => !s.isVirtualDemo && s.id !== VIRTUAL_DEMO_STUDENT.id);
        localStorage.setItem('rdr_students', JSON.stringify(clean));
    }

    loadProgress() {
        const saved = localStorage.getItem('rdr_progress');
        if (saved) {
            try { return JSON.parse(saved); } catch(e) {}
        }
        // Valors inicials d'exemple
        return {
            's-b-01': { 'B1_R1': { completat: true, punts: 100 }, 'B2_R1': { completat: true, punts: 100 }, 'B2_R2': { completat: true, punts: 150 } },
            's-f-01': { 'B1_R1': { completat: true, punts: 100 }, 'B2_R1': { completat: true, punts: 100 }, 'B2_R2': { completat: true, punts: 150 }, 'B2_R3': { completat: true, punts: 120 } }
        };
    }

    saveProgress() {
        localStorage.setItem('rdr_progress', JSON.stringify(this.progress));
    }

    loadTasquesEntregades() {
        const saved = localStorage.getItem('rdr_tasques_entregades');
        if (saved) {
            try { return JSON.parse(saved); } catch(e) {}
        }
        return {};
    }

    saveTasquesEntregades() {
        localStorage.setItem('rdr_tasques_entregades', JSON.stringify(this.tasquesEntregades));
    }

    loadBeneficisCataleg() {
        const saved = localStorage.getItem('rdr_beneficis_cataleg');
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                if (Array.isArray(parsed) && parsed.length > 0) return parsed;
            } catch(e) {}
        }
        return [
            { id: 'BEN_LLOC', nom: 'Triar lloc a l\'aula', descripcio: 'Tria el teu ordinador o company/a de treball durant una sessió acordada amb el professor.', icona: '🪑', cost_monedes: 1, tipus: 'individual', actiu: true },
            { id: 'BEN_MUSICA', nom: 'Música ambiental de treball', descripcio: 'Proposa una llista de música instrumental o relaxant per a la classe durant el treball autònom.', icona: '🎧', cost_monedes: 1, tipus: 'classe', actiu: true },
            { id: 'BEN_KAHOOT', nom: 'Proposar un Kahoot de repàs', descripcio: 'Sol·licita una partida especial de Kahoot per a repassar el tema amb tota la classe.', icona: '🏆', cost_monedes: 2, tipus: 'classe', actiu: true },
            { id: 'BEN_JOCS', nom: 'Temps extra de jocs educatius', descripcio: 'Gaudeix de 10 minuts de jocs digitals educatius al final de la sessió en acabar la faena.', icona: '🎮', cost_monedes: 2, tipus: 'individual', actiu: true },
            { id: 'BEN_COMODI', nom: 'Comodí de revisió prèvia', descripcio: 'Revisió prèvia ràpida del professor abans d\'entregar una tasca d\'Aules per a polir detalls.', icona: '✨', cost_monedes: 2, tipus: 'individual', actiu: true }
        ];
    }

    loadBeneficisAdquirits() {
        const saved = localStorage.getItem('rdr_beneficis_adquirits');
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                if (Array.isArray(parsed)) return parsed;
            } catch(e) {}
        }
        return [];
    }

    saveBeneficisAdquirits() {
        localStorage.setItem('rdr_beneficis_adquirits', JSON.stringify(this.beneficisAdquirits));
    }

    loadClassConfig() {
        const isV3 = localStorage.getItem('rdr_config_v3');
        if (isV3) {
            const saved = localStorage.getItem('rdr_class_config');
            if (saved) {
                try {
                    const parsed = JSON.parse(saved);
                    // Assegurar que B2_R1 estiga tancat a tots els grups
                    Object.keys(parsed).forEach(cid => {
                        if (parsed[cid] && parsed[cid].reptesOberts) {
                            parsed[cid].reptesOberts = parsed[cid].reptesOberts.filter(id => id !== 'B2_R1');
                        }
                    });
                    return parsed;
                } catch(e) {}
            }
        }
        // Per defecte, només el Tour (B1_R0) i l'Escape Room (B1_FINAL) estan oberts
        localStorage.setItem('rdr_config_v3', 'true');
        const defaultReptes = ['B1_R0', 'B1_FINAL'];
        const initialConfig = {
            'BCE': { reptesOberts: [...defaultReptes], mecanografiaOberta: false },
            'FG': { reptesOberts: [...defaultReptes], mecanografiaOberta: false },
            'AD': { reptesOberts: [...defaultReptes], mecanografiaOberta: false }
        };
        localStorage.setItem('rdr_class_config', JSON.stringify(initialConfig));
        return initialConfig;
    }

    saveClassConfig() {
        localStorage.setItem('rdr_class_config', JSON.stringify(this.classConfig));
    }

    restoreSession() {
        const savedStudent = localStorage.getItem('rdr_session_student');
        if (savedStudent) {
            try {
                const s = JSON.parse(savedStudent);
                // Buscar l'estat actualitzat de l'alumne
                const found = this.students.find(st => st.id === s.id || (st.nia && s.nia && st.nia === s.nia));
                if (found) this.currentStudent = found;
            } catch(e) {}
        }
        const savedTeacher = localStorage.getItem('rdr_session_teacher');
        if (savedTeacher) {
            try {
                const t = JSON.parse(savedTeacher);
                const found = this.teachers.find(th => th.id === t.id || th.username === t.username);
                if (found) {
                    this.currentTeacher = found;
                    this.isTeacherMode = true;
                }
            } catch(e) {}
        }
    }

    async syncWithCloud() {
        if (!supabaseManager.isCloudActive) return;
        try {
            const cloudTeachers = await supabaseManager.getProfessors();
            if (Array.isArray(cloudTeachers) && cloudTeachers.length > 0) {
                this.teachers = cloudTeachers;
                this.saveTeachers();
                if (this.currentTeacher) {
                    const updatedT = this.teachers.find(t => t.id === this.currentTeacher.id);
                    if (updatedT) {
                        this.currentTeacher = updatedT;
                        localStorage.setItem('rdr_session_teacher', JSON.stringify(updatedT));
                    }
                }
            }

            const cloudStudents = await supabaseManager.getAlumnes();
            if (Array.isArray(cloudStudents) && cloudStudents.length > 0) {
                this.students = cloudStudents.filter(s => !s.isVirtualDemo && s.id !== VIRTUAL_DEMO_STUDENT.id);
                this.saveStudents();
                // Actualitzar sessió activa d'alumne si n'hi ha (excepte simulació virtual)
                if (this.currentStudent && !this.currentStudent.isVirtualDemo) {
                    const updated = this.students.find(st =>
                        st.id === this.currentStudent.id ||
                        (st.nia && this.currentStudent.nia && st.nia === this.currentStudent.nia)
                    );
                    if (updated) {
                        this.currentStudent = updated;
                        localStorage.setItem('rdr_session_student', JSON.stringify(updated));
                    }
                }
            }

            const cloudConfig = await supabaseManager.getConfiguracioAula();
            if (cloudConfig) {
                this.classConfig = cloudConfig;
                this.saveClassConfig();
                // Sincronitzar el nivell màxim de mecanografia de la classe activa
                const refClasse = (this.currentStudent && this.currentStudent.classeId) || 'BCE';
                if (cloudConfig[refClasse] && typeof cloudConfig[refClasse].mecaMaxLevel === 'number') {
                    this.mecaMaxUnlockedLevel = cloudConfig[refClasse].mecaMaxLevel;
                    localStorage.setItem('rdr_meca_max_level', this.mecaMaxUnlockedLevel.toString());
                }
            }

            const cloudProgress = await supabaseManager.getProgresReptes();
            if (cloudProgress) {
                this.progress = { ...this.progress, ...cloudProgress };
                this.saveProgress();
            }

            const cloudTasques = await supabaseManager.getTasquesEntregades();
            if (cloudTasques) {
                this.tasquesEntregades = cloudTasques;
                this.saveTasquesEntregades();
            }

            const cloudBeneficis = await supabaseManager.getBeneficisCataleg();
            if (Array.isArray(cloudBeneficis) && cloudBeneficis.length > 0) {
                this.beneficisCataleg = cloudBeneficis;
                localStorage.setItem('rdr_beneficis_cataleg', JSON.stringify(cloudBeneficis));
            }

            const cloudAdquirits = await supabaseManager.getBeneficisAdquirits();
            if (Array.isArray(cloudAdquirits)) {
                this.beneficisAdquirits = cloudAdquirits;
                this.saveBeneficisAdquirits();
            }

            this.notify();
        } catch(e) {
            console.warn('Error sincronitzant amb el núvol:', e);
        }
    }

    subscribe(fn) {
        this.listeners.push(fn);
        return () => {
            this.listeners = this.listeners.filter(l => l !== fn);
        };
    }

    notify() {
        this.listeners.forEach(fn => fn(this));
    }

    // Navegació amb suport per a historial del navegador i botó arrere
    setView(view, repteId = null, pushHistory = true) {
        if (this.currentView === view && this.activeRepteId === repteId && !pushHistory) return;

        this.currentView = view;
        this.activeRepteId = repteId;
        window.scrollTo({ top: 0, behavior: 'smooth' });

        if (pushHistory) {
            const hash = '#/' + view + (repteId ? '/' + repteId : '');
            if (window.location.hash !== hash) {
                try {
                    window.location.hash = hash;
                } catch(e) {
                    console.warn('Error modificant hash:', e);
                }
            }
        }

        this.notify();
    }

    goBack() {
        if (window.history.length > 1) {
            window.history.back();
        } else {
            this.setView('dashboard');
        }
    }

    initRouter() {
        if (typeof window === 'undefined') return;

        const parseHash = () => {
            const hash = window.location.hash.replace(/^#\/?/, '');
            if (!hash) return { view: 'dashboard', repteId: null };
            const parts = hash.split('/');
            const view = parts[0] || 'dashboard';
            const repteId = parts[1] || null;
            return { view, repteId };
        };

        // Escolta canvis d'historial (botó arrere/avant del navegador)
        window.addEventListener('hashchange', () => {
            const { view, repteId } = parseHash();
            const validViews = ['dashboard', 'repte', 'mecanografia', 'ranquing', 'admin', 'vitrina'];
            if (validViews.includes(view)) {
                this.setView(view, repteId, false);
            } else {
                this.setView('dashboard', null, false);
            }
        });

        // Ruta inicial si hi ha un hash al carregar la pàgina
        const initial = parseHash();
        if (initial.view && initial.view !== 'dashboard') {
            this.currentView = initial.view;
            this.activeRepteId = initial.repteId;
        }
    }

    // So
    toggleSound() {
        this.soundEnabled = !this.soundEnabled;
        sound.setEnabled(this.soundEnabled);
        localStorage.setItem('rdr_sound', this.soundEnabled ? 'true' : 'false');
        if (this.soundEnabled) sound.playClick();
        this.notify();
    }

    // Autenticació d'alumnes mitjançant NIA i contrasenya alfanumèrica
    loginStudent(nia, password, classeId = null) {
        const cleanNia = (nia || '').toString().trim();
        const cleanPass = (password || '').toString().trim();

        if (!cleanNia) {
            return { ok: false, error: 'Has d\'introduir el teu NIA.' };
        }
        if (!cleanPass) {
            return { ok: false, error: 'Has d\'introduir la teua contrasenya.' };
        }

        // Busca per NIA o per PIN (compatibilitat)
        let student = this.students.find(s => {
            if (s.isVirtualDemo) return false;
            const matchesNia = s.nia && s.nia.toString().trim().toLowerCase() === cleanNia.toLowerCase();
            const matchesPin = s.pin && s.pin.toString().trim() === cleanNia;
            if (classeId) {
                return (matchesNia || matchesPin) && s.classeId === classeId;
            }
            return matchesNia || matchesPin;
        });

        if (!student) {
            return { ok: false, error: `No s'ha trobat cap alumne amb el NIA "${cleanNia}". Consulta amb el teu professor.` };
        }

        // Comprovació estricta de la contrasenya real de l'alumne
        const expectedPass = (student.password || student.pin || '').toString().trim();
        const validPassword = expectedPass.length > 0 && expectedPass === cleanPass;

        if (!validPassword) {
            return { ok: false, error: 'Contrasenya incorrecta. Comprova les majúscules i minúscules.' };
        }

        const needsOnboarding = !student.onboardingCompletat || !student.alies;
        student.ultimAcces = new Date().toISOString();
        this.currentStudent = student;
        this.isTeacherMode = false;
        this.currentTeacher = null;
        localStorage.removeItem('rdr_session_teacher');
        localStorage.setItem('rdr_session_student', JSON.stringify(student));
        this.saveStudents();
        supabaseManager.saveAlumne(student);
        sound.playSuccess();
        return { ok: true, student, needsOnboarding };
    }

    // Compatibilitat amb l'antic mètode de login per PIN
    loginWithPin(classeId, pin) {
        return this.loginStudent(pin, pin, classeId);
    }

    completeOnboarding(alies, avatarId) {
        if (!this.currentStudent) return { ok: false, error: 'No hi ha cap sessió activa.' };
        const cleanAlies = (alies || '').trim();
        if (!cleanAlies) return { ok: false, error: 'Has d\'introduir un àlies públic.' };

        // Comprovar àlies duplicat en la mateixa classe
        const existing = this.students.find(s => 
            s.id !== this.currentStudent.id && 
            s.classeId === this.currentStudent.classeId && 
            s.alies && s.alies.toLowerCase() === cleanAlies.toLowerCase()
        );
        if (existing) {
            return { ok: false, error: 'Este àlies ja l\'utilitza un altre company de la teua classe. Tria\'n un altre!' };
        }

        this.currentStudent.alies = cleanAlies;
        this.currentStudent.avatar = avatarId || this.currentStudent.avatar || 'robot-1';
        this.currentStudent.onboardingCompletat = true;

        const idx = this.students.findIndex(s => s.id === this.currentStudent.id);
        if (idx >= 0) this.students[idx] = { ...this.currentStudent };

        this.saveStudents();
        localStorage.setItem('rdr_session_student', JSON.stringify(this.currentStudent));
        supabaseManager.saveAlumne(this.currentStudent);
        sound.playSuccess();
        this.notify();
        return { ok: true };
    }

    // Obtenir la llista d'insígnies que té un alumne (automàtiques + manuals)
    getStudentBadges(studentId) {
        const student = this.students.find(s => s.id === studentId) || this.currentStudent;
        if (!student) return [];

        const manualBadges = Array.isArray(student.insignies) ? student.insignies : [];

        // Automàtiques per reptes completats
        const sProg = this.progress[student.id] || {};
        const repteBadges = [];
        Object.keys(sProg).forEach(rId => {
            if (sProg[rId] && sProg[rId].completat) {
                repteBadges.push(rId);
            }
        });

        // Automàtiques per nivells aconseguits
        const lvl = getLevelForXP(student.punts || 0);
        const levelBadges = [];
        for (let i = 1; i <= lvl.nivell; i++) {
            levelBadges.push(`N${i}`);
        }

        // Activitats del Bloc 1 (Aules) segons punts d'Aules o punts totals
        const aulesBadges = [];
        const puntsAules = student.punts_aules || student.punts || 0;
        const numAules = Math.min(12, Math.floor(puntsAules / 50));
        for (let i = 1; i <= numAules; i++) {
            aulesBadges.push(`B1_A${i}`);
        }

        return Array.from(new Set([...manualBadges, ...repteBadges, ...levelBadges, ...aulesBadges]));
    }

    // Destacar una insígnia per a mostrar-la al perfil i navbar
    setInsigniaDestacada(badgeId) {
        if (!this.currentStudent) return false;
        if (this.currentStudent.insigniaDestacada === badgeId) {
            this.currentStudent.insigniaDestacada = null; // desmarcar si es torna a prémer
        } else {
            this.currentStudent.insigniaDestacada = badgeId;
        }

        if (this.currentStudent.isVirtualDemo) {
            this.notify();
            return true;
        }

        const idx = this.students.findIndex(s => s.id === this.currentStudent.id);
        if (idx >= 0) {
            this.students[idx] = { ...this.currentStudent };
        }

        this.saveStudents();
        localStorage.setItem('rdr_session_student', JSON.stringify(this.currentStudent));
        supabaseManager.saveAlumne(this.currentStudent);
        this.notify();
        return true;
    }

    // Gestió d'alumnes per part del professorat amb NIA i contrasenya alfanumèrica
    addStudent(nomReal, nia, classeId, grupId, password) {
        const cleanNia = (nia || '').toString().trim();
        const cleanPass = (password || 'ies2026').toString().trim();
        if (!cleanNia) return { ok: false, error: 'Has d\'indicar el NIA de l\'alumne.' };
        if (!cleanPass) return { ok: false, error: 'Has d\'indicar una contrasenya inicial.' };

        const exists = this.students.find(s => s.nia && s.nia.toString().toLowerCase() === cleanNia.toLowerCase());
        if (exists) {
            return { ok: false, error: `Ja existeix un alumne (${exists.nomReal || exists.alies}) amb el NIA ${cleanNia}.` };
        }

        const student = {
            id: 's-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
            nomReal: (nomReal || '').trim(),
            nia: cleanNia,
            password: cleanPass,
            pin: cleanPass,
            alies: '',
            classeId: classeId,
            grupId: grupId || this.getDefaultGrupForClasse(classeId),
            avatar: 'robot-1',
            onboardingCompletat: false,
            punts: 0,
            mecaStats: { maxLevel: 0, records: {} }
        };
        this.students.push(student);
        this.saveStudents();
        supabaseManager.saveAlumne(student);
        this.notify();
        return { ok: true, student };
    }

    importStudents(list) {
        let created = 0;
        let duplicates = 0;
        list.forEach(item => {
            const cleanNia = (item.nia || item.pin || '').toString().trim();
            if (!cleanNia) return;
            const exists = this.students.some(s => s.nia && s.nia.toString().toLowerCase() === cleanNia.toLowerCase());
            if (!exists) {
                const pass = (item.password || item.pin || 'ies2026').toString().trim();
                const s = {
                    id: 's-' + Date.now() + '-' + Math.floor(Math.random() * 10000) + '-' + created,
                    nomReal: (item.nomReal || '').trim(),
                    nia: cleanNia,
                    password: pass,
                    pin: pass,
                    alies: item.alies || '',
                    classeId: item.classeId,
                    grupId: item.grupId || this.getDefaultGrupForClasse(item.classeId),
                    avatar: item.avatar || 'robot-1',
                    onboardingCompletat: !!item.onboardingCompletat,
                    punts: item.punts || 0,
                    mecaStats: item.mecaStats || { maxLevel: 0, records: {} }
                };
                this.students.push(s);
                supabaseManager.saveAlumne(s);
                created++;
            } else {
                duplicates++;
            }
        });
        this.saveStudents();
        this.notify();
        return { created, duplicates };
    }

    deleteStudent(id) {
        const idx = this.students.findIndex(s => s.id === id);
        if (idx >= 0) {
            const student = this.students[idx];
            this.students.splice(idx, 1);
            this.saveStudents();
            supabaseManager.deleteAlumne(student.id);
            this.notify();
            return true;
        }
        return false;
    }

    // Editar dades d'un alumne existent (nom, NIA, classe, grup, contrasenya, àlies, monedes)
    updateStudent(studentId, updates = {}) {
        const student = this.students.find(s => s.id === studentId);
        if (!student) return { ok: false, error: 'Alumne no trobat.' };

        const newNia = updates.nia !== undefined ? updates.nia.toString().trim() : student.nia;
        if (!newNia) return { ok: false, error: 'El NIA no pot quedar buit.' };

        const dupNia = this.students.find(s => s.id !== studentId && s.nia && s.nia.toString().trim().toLowerCase() === newNia.toLowerCase());
        if (dupNia) {
            return { ok: false, error: `El NIA ${newNia} ja pertany a ${dupNia.nomReal || dupNia.alies}.` };
        }

        if (updates.nomReal !== undefined) student.nomReal = updates.nomReal.trim();
        student.nia = newNia;
        if (updates.classeId) student.classeId = updates.classeId;
        if (updates.grupId) student.grupId = updates.grupId;
        if (updates.password && updates.password.trim()) {
            student.password = updates.password.trim();
            student.pin = student.password;
        }
        if (updates.resetOnboarding) {
            student.alies = '';
            student.onboardingCompletat = false;
        } else if (updates.alies !== undefined) {
            student.alies = updates.alies.trim();
            if (student.alies) student.onboardingCompletat = true;
        }
        if (typeof updates.monedes === 'number' && !isNaN(updates.monedes)) {
            const diff = Math.max(0, updates.monedes) - (student.monedes || 0);
            student.monedes = Math.max(0, updates.monedes);
            if (diff > 0) student.monedesAcumulades = (student.monedesAcumulades || 0) + diff;
            if (diff !== 0) {
                supabaseManager.registrarMovimentMonedes(student.id, diff, 'ajust_docent', 'Ajust manual des de fitxa d\'alumne', null, this.currentTeacher?.id || null);
            }
        }

        this.saveStudents();
        if (this.currentStudent && this.currentStudent.id === student.id) {
            this.currentStudent = { ...student };
            localStorage.setItem('rdr_session_student', JSON.stringify(this.currentStudent));
        }
        supabaseManager.saveAlumne(student);
        this.notify();
        return { ok: true, student };
    }

    // Netejar tots els alumnes ficticis locals (ids s-b-*, s-f-*, s-a-*, s-test-*)
    clearLocalDemoStudents() {
        const before = this.students.length;
        this.students = this.students.filter(s => !/^s-(b|c|e|f|g|a|d|test)-/i.test(s.id || ''));
        const removed = before - this.students.length;
        this.saveStudents();
        this.notify();
        return removed;
    }

    // Canviar contrasenya del professor (guardada a Supabase)
    async changeTeacherPassword(teacherId, currentPassword, newPassword, isAdminOverride = false) {
        const teacher = this.teachers.find(t => t.id === teacherId);
        if (!teacher) return { ok: false, error: 'Compte docent no trobat.' };

        const cleanNew = (newPassword || '').toString().trim();
        if (cleanNew.length < 4) {
            return { ok: false, error: 'La nova contrasenya ha de tindre com a mínim 4 caràcters.' };
        }
        if (!isAdminOverride && teacher.password !== (currentPassword || '').toString().trim()) {
            return { ok: false, error: 'La contrasenya actual no és correcta.' };
        }

        teacher.password = cleanNew;
        this.saveTeachers();
        if (this.currentTeacher && this.currentTeacher.id === teacher.id) {
            this.currentTeacher = { ...teacher };
            localStorage.setItem('rdr_session_teacher', JSON.stringify(this.currentTeacher));
        }
        await supabaseManager.saveProfessor(teacher);
        this.notify();
        return { ok: true, teacher };
    }

    // Crear o actualitzar un compte docent (només admin)
    async addOrUpdateTeacher({ id, username, nom, password, rol = 'professor', classes = [], icon = '👨‍🏫' }) {
        const cleanUser = (username || '').toString().trim().toLowerCase();
        const cleanNom = (nom || '').toString().trim();
        if (!cleanUser || !cleanNom) {
            return { ok: false, error: 'Cal indicar nom i usuari d\'accés.' };
        }

        const existing = this.teachers.find(t => t.id === (id || cleanUser) || t.username.toLowerCase() === cleanUser);
        if (existing && !id) {
            return { ok: false, error: `Ja existeix un compte docent amb l'usuari "${cleanUser}".` };
        }

        const finalId = id || cleanUser;
        const cleanPass = (password || '').toString().trim();
        if (!existing && cleanPass.length < 4) {
            return { ok: false, error: 'La contrasenya inicial ha de tindre com a mínim 4 caràcters.' };
        }

        const profObj = {
            id: finalId,
            username: cleanUser,
            nom: cleanNom,
            password: cleanPass || (existing ? existing.password : 'ies2026'),
            rol: rol === 'admin' ? 'admin' : 'professor',
            classes: Array.isArray(classes) && classes.length > 0 ? classes : ['BCE'],
            icon: rol === 'admin' ? '⚙️' : (icon || '👨‍🏫'),
            actiu: true
        };

        if (existing) {
            Object.assign(existing, profObj);
        } else {
            this.teachers.push(profObj);
        }
        this.saveTeachers();
        await supabaseManager.saveProfessor(profObj);
        this.notify();
        return { ok: true, teacher: profObj };
    }

    async deactivateTeacher(teacherId) {
        if (teacherId === 'admin') return { ok: false, error: 'No es pot desactivar el compte administrador.' };
        if (this.currentTeacher && this.currentTeacher.id === teacherId) {
            return { ok: false, error: 'No pots desactivar el teu propi compte amb sessió oberta.' };
        }
        const teacher = this.teachers.find(t => t.id === teacherId);
        if (!teacher) return { ok: false, error: 'Professor no trobat.' };

        await supabaseManager.saveProfessor({ ...teacher, actiu: false });
        this.teachers = this.teachers.filter(t => t.id !== teacherId);
        this.saveTeachers();
        this.notify();
        return { ok: true };
    }

    getDefaultGrupForClasse(classeId) {
        const c = this.classes.find(cl => cl.id === classeId);
        return (c && c.grups && c.grups[0]) || '1B';
    }

    logout() {
        this.currentStudent = null;
        this.isTeacherMode = false;
        this.currentTeacher = null;
        localStorage.removeItem('rdr_session_student');
        localStorage.removeItem('rdr_session_teacher');
        sound.playClick();
        this.setView('dashboard');
    }

    // Mode Professor (Accés estricte amb contrasenya real des de Supabase/estat)
    enterTeacherMode(username, password) {
        const cleanUser = (username || '').toString().trim().toLowerCase();
        const cleanPass = (password || '').toString().trim();

        if (!cleanUser || !cleanPass) {
            sound.playError();
            return { ok: false, error: 'Introdueix el teu usuari i la teua contrasenya.' };
        }

        const teacher = this.teachers.find(t => t.username.toLowerCase() === cleanUser || t.id.toLowerCase() === cleanUser);
        if (!teacher) {
            sound.playError();
            return { ok: false, error: 'Usuari o contrasenya incorrectes.' };
        }

        if (cleanPass === (teacher.password || '').toString().trim()) {
            this.currentTeacher = teacher;
            this.isTeacherMode = true;
            this.currentStudent = null;
            this.previewStudent = null;
            localStorage.removeItem('rdr_session_student');
            localStorage.setItem('rdr_session_teacher', JSON.stringify(teacher));
            sound.playSuccess();
            this.setView('admin');
            return { ok: true, teacher };
        } else {
            sound.playError();
            return { ok: false, error: 'Usuari o contrasenya incorrectes.' };
        }
    }

    exitTeacherMode() {
        this.currentTeacher = null;
        this.isTeacherMode = false;
        this.previewStudent = null;
        this.savedTeacher = null;
        localStorage.removeItem('rdr_session_teacher');
        sound.playClick();
        this.setView('dashboard');
    }

    // Retorna les classes que pertanyen al professor actual
    getTeacherClasses() {
        if (this.currentTeacher && this.currentTeacher.classes) {
            return this.classes.filter(c => this.currentTeacher.classes.includes(c.id));
        }
        return this.classes;
    }

    getTeacherClassIds() {
        if (this.currentTeacher && this.currentTeacher.classes) {
            return this.currentTeacher.classes;
        }
        return this.classes.map(c => c.id);
    }

    // Retorna el desglossament de punts (Aules, Web, Total) per a un alumne
    getStudentPoints(student) {
        if (!student) return { aules: 0, web: 0, total: 0 };
        const aules = (typeof student.punts_aules === 'number')
            ? student.punts_aules
            : ((typeof student.puntsAules === 'number') ? student.puntsAules : (student.punts || 0));
        const total = student.punts || 0;
        const web = Math.max(0, total - aules);
        return { aules, web, total };
    }

    // Actualitzar manualment els punts d'Aules d'un alumne
    updateStudentPuntsAules(studentId, newPuntsAules) {
        const student = this.students.find(s => s.id === studentId);
        if (!student) return false;
        const pts = this.getStudentPoints(student);
        const val = Math.max(0, parseInt(newPuntsAules, 10) || 0);
        student.punts_aules = val;
        student.puntsAules = val;
        student.punts = pts.web + val;
        this.saveStudents();
        if (this.currentStudent && this.currentStudent.id === student.id) {
            this.currentStudent.punts = student.punts;
            this.currentStudent.punts_aules = val;
            this.currentStudent.puntsAules = val;
            localStorage.setItem('rdr_session_student', JSON.stringify(this.currentStudent));
        }
        supabaseManager.saveAlumne(student);
        this.notify();
        return true;
    }

    // Importació massiva o actualització de punts d'Aules (CSV / llista)
    importPuntsAules(list) {
        let updated = 0;
        let notFound = 0;
        list.forEach(item => {
            const cleanNia = (item.nia || '').toString().trim().toLowerCase();
            const pts = Math.max(0, parseInt(item.puntsAules, 10) || 0);
            let student = null;
            if (cleanNia) {
                student = this.students.find(s => (s.nia || '').toString().toLowerCase() === cleanNia);
            }
            if (!student && item.nomReal) {
                const nomClean = item.nomReal.toString().trim().toLowerCase();
                student = this.students.find(s => (s.nomReal || '').toLowerCase().includes(nomClean));
            }
            if (student) {
                const currentPts = this.getStudentPoints(student);
                student.punts_aules = pts;
                student.puntsAules = pts;
                student.punts = currentPts.web + pts;
                supabaseManager.saveAlumne(student);
                updated++;
            } else {
                notFound++;
            }
        });
        this.saveStudents();
        this.notify();
        return { updated, notFound };
    }

    // Assignació d'insígnia manual (Especials, Kahoot o Convivència)
    assignManualBadge(studentId, badgeId) {
        const student = this.students.find(s => s.id === studentId);
        if (!student) return { ok: false, error: 'Alumne no trobat' };
        const badge = INSIGNIES.find(b => b.id === badgeId);
        if (!badge) return { ok: false, error: 'Insígnia no trobada al catàleg' };

        student.insignies = student.insignies || [];
        if (student.insignies.includes(badgeId)) {
            return { ok: false, error: 'L\'alumne ja té esta insígnia assignada' };
        }

        student.insignies.push(badgeId);
        const puntsChange = badge.punts || 0;
        student.punts = Math.max(0, (student.punts || 0) + puntsChange);

        this.saveStudents();
        if (this.currentStudent && this.currentStudent.id === student.id) {
            this.currentStudent.insignies = [...student.insignies];
            this.currentStudent.punts = student.punts;
            localStorage.setItem('rdr_session_student', JSON.stringify(this.currentStudent));
        }
        const teacherId = this.currentTeacher ? this.currentTeacher.id : null;
        supabaseManager.saveAlumne(student);
        supabaseManager.saveAlumneInsignia(student.id, badgeId, {
            origen: badge.categoria === 'NEGATIVA' ? 'convivencia' : (badge.categoria === 'KAHOOT' ? 'kahoot' : 'manual'),
            puntsXp: puntsChange,
            atorgadaPer: teacherId,
            motiu: badge.nom
        });
        if (puntsChange !== 0) {
            supabaseManager.registrarMovimentPunts(
                student.id,
                badge.categoria === 'NEGATIVA' ? 'convivencia' : 'insignia',
                puntsChange,
                `Insígnia: ${badge.nom}`,
                badgeId,
                teacherId
            );
        }
        this.notify();
        return { ok: true, student, badge };
    }

    // Retirar insígnia manual
    revokeManualBadge(studentId, badgeId) {
        const student = this.students.find(s => s.id === studentId);
        if (!student) return { ok: false, error: 'Alumne no trobat' };
        const badge = INSIGNIES.find(b => b.id === badgeId);
        if (!badge) return { ok: false, error: 'Insígnia no trobada al catàleg' };

        student.insignies = (student.insignies || []).filter(id => id !== badgeId);
        if (student.insigniaDestacada === badgeId) {
            student.insigniaDestacada = null;
        }
        const puntsChange = badge.punts || 0;
        student.punts = Math.max(0, (student.punts || 0) - puntsChange);

        this.saveStudents();
        if (this.currentStudent && this.currentStudent.id === student.id) {
            this.currentStudent.insignies = [...student.insignies];
            this.currentStudent.insigniaDestacada = student.insigniaDestacada;
            this.currentStudent.punts = student.punts;
            localStorage.setItem('rdr_session_student', JSON.stringify(this.currentStudent));
        }
        const teacherId = this.currentTeacher ? this.currentTeacher.id : null;
        supabaseManager.saveAlumne(student);
        supabaseManager.deleteAlumneInsignia(student.id, badgeId);
        if (puntsChange !== 0) {
            supabaseManager.registrarMovimentPunts(
                student.id,
                'ajust_docent',
                -puntsChange,
                `Retirada insígnia: ${badge.nom}`,
                badgeId,
                teacherId
            );
        }
        this.notify();
        return { ok: true, student, badge };
    }

    // Assignació d'insígnia a una llista concreta d'alumnes seleccionats
    assignBadgeToSelectedStudents(badgeId, studentIds, isRevoke = false) {
        const badge = INSIGNIES.find(b => b.id === badgeId);
        if (!badge) return { ok: false, error: 'Insígnia no trobada al catàleg' };
        if (!Array.isArray(studentIds) || studentIds.length === 0) {
            return { ok: false, error: 'Has de seleccionar com a mínim un alumne.' };
        }

        let count = 0;
        const puntsChange = badge.punts || 0;

        const teacherId = this.currentTeacher ? this.currentTeacher.id : null;
        studentIds.forEach(sId => {
            const student = this.students.find(s => s.id === sId);
            if (!student) return;

            student.insignies = student.insignies || [];
            const hasBadge = student.insignies.includes(badgeId);

            if (!isRevoke && !hasBadge) {
                student.insignies.push(badgeId);
                student.punts = Math.max(0, (student.punts || 0) + puntsChange);
                supabaseManager.saveAlumne(student);
                supabaseManager.saveAlumneInsignia(student.id, badgeId, {
                    origen: badge.categoria === 'NEGATIVA' ? 'convivencia' : (badge.categoria === 'KAHOOT' ? 'kahoot' : 'manual'),
                    puntsXp: puntsChange,
                    atorgadaPer: teacherId,
                    motiu: badge.nom
                });
                if (puntsChange !== 0) {
                    supabaseManager.registrarMovimentPunts(student.id, badge.categoria === 'NEGATIVA' ? 'convivencia' : 'insignia', puntsChange, `Insígnia en bloc: ${badge.nom}`, badgeId, teacherId);
                }
                count++;
            } else if (isRevoke && hasBadge) {
                student.insignies = student.insignies.filter(id => id !== badgeId);
                if (student.insigniaDestacada === badgeId) {
                    student.insigniaDestacada = null;
                }
                student.punts = Math.max(0, (student.punts || 0) - puntsChange);
                supabaseManager.saveAlumne(student);
                supabaseManager.deleteAlumneInsignia(student.id, badgeId);
                if (puntsChange !== 0) {
                    supabaseManager.registrarMovimentPunts(student.id, 'ajust_docent', -puntsChange, `Retirada en bloc: ${badge.nom}`, badgeId, teacherId);
                }
                count++;
            }
        });

        this.saveStudents();
        if (this.currentStudent) {
            const updatedCur = this.students.find(s => s.id === this.currentStudent.id);
            if (updatedCur) {
                this.currentStudent = { ...updatedCur };
                localStorage.setItem('rdr_session_student', JSON.stringify(this.currentStudent));
            }
        }
        this.notify();
        return { ok: true, updated: count, totalTargeted: studentIds.length, badge };
    }

    // Assignació d'insígnia en bloc (per exemple: a tots els alumnes, o per classe/grup)
    assignBadgeInBulk(badgeId, targetType = 'ALL', targetId = null, isRevoke = false) {
        const teacherClassIds = this.getTeacherClassIds();
        let targetStudents = this.students.filter(s => teacherClassIds.includes(s.classeId));

        if (targetType === 'CLASSE' && targetId) {
            targetStudents = targetStudents.filter(s => s.classeId === targetId);
        } else if (targetType === 'GRUP' && targetId) {
            targetStudents = targetStudents.filter(s => s.grupId === targetId);
        }

        return this.assignBadgeToSelectedStudents(badgeId, targetStudents.map(s => s.id), isRevoke);
    }

    // Mode Previsualitzar com a alumne (real o alumne virtual avançat sense rànquing)
    startPreviewMode(studentId) {
        let student = null;
        if (studentId === VIRTUAL_DEMO_STUDENT.id || studentId === '__VIRTUAL_DEMO__') {
            const teacherClassIds = this.getTeacherClassIds();
            const demoClasse = teacherClassIds[0] || 'BCE';
            const demoGrup = this.getDefaultGrupForClasse(demoClasse);
            student = {
                ...VIRTUAL_DEMO_STUDENT,
                classeId: demoClasse,
                grupId: demoGrup,
                insignies: [...VIRTUAL_DEMO_STUDENT.insignies],
                insigniesNotificades: [...VIRTUAL_DEMO_STUDENT.insigniesNotificades],
                mecaStats: JSON.parse(JSON.stringify(VIRTUAL_DEMO_STUDENT.mecaStats))
            };
            // Progrés virtual en memòria (mai guardat ni enviat a Supabase)
            this.progress[student.id] = {
                'B1_R0': { completat: true, punts: 25, respostes: { nota: 10 } },
                'B1_FINAL': { completat: true, punts: 50, respostes: { nota: 9 } },
                'B2_R1': { completat: true, punts: 25, respostes: { nota: 10 } }
            };
        } else {
            student = this.students.find(s => s.id === studentId);
        }

        if (!student) return false;
        this.previewStudent = student;
        this.savedTeacher = this.currentTeacher;
        this.currentStudent = student;
        this.isTeacherMode = false;
        sound.playClick();
        this.setView('dashboard');
        if (!student.isVirtualDemo) {
            setTimeout(() => {
                window.dispatchEvent(new CustomEvent('check-student-news', { detail: { student } }));
            }, 400);
        }
        return true;
    }

    exitPreviewMode() {
        if (this.previewStudent && this.previewStudent.isVirtualDemo) {
            delete this.progress[this.previewStudent.id];
        }
        this.previewStudent = null;
        if (this.savedTeacher) {
            this.currentTeacher = this.savedTeacher;
            this.isTeacherMode = true;
        }
        const sess = localStorage.getItem('rdr_session_student');
        this.currentStudent = sess ? JSON.parse(sess) : null;
        sound.playClick();
        this.setView('admin');
    }

    // Comprovar si un repte està obert per a l'alumne actual
    isRepteUnlocked(repteId) {
        // Reptes universals oberts per defecte (Tour Virtual i Escape Room B1)
        const universalReptes = ['B1_R0', 'B1_FINAL'];
        if (universalReptes.includes(repteId)) return true;

        if (this.previewStudent) {
            const classeId = this.previewStudent.classeId || 'BCE';
            const config = this.classConfig[classeId];
            if (!config) return false;
            return config.reptesOberts.includes(repteId);
        }
        if (this.isTeacherMode) return true;
        const classeId = this.currentStudent ? this.currentStudent.classeId : 'BCE';
        const config = this.classConfig[classeId];
        if (!config) return false;
        return config.reptesOberts.includes(repteId);
    }

    // Toggle d'obertura de repte per classe des del panell del professor
    toggleRepteForClass(classeId, repteId) {
        if (!this.classConfig[classeId]) {
            this.classConfig[classeId] = { reptesOberts: [], mecanografiaOberta: true };
        }
        const list = this.classConfig[classeId].reptesOberts;
        const idx = list.indexOf(repteId);
        if (idx >= 0) {
            list.splice(idx, 1);
        } else {
            list.push(repteId);
        }
        this.saveClassConfig();
        supabaseManager.saveConfiguracioAula(classeId, list, this.classConfig[classeId].mecanografiaOberta, {
            mecaMaxLevel: typeof this.classConfig[classeId].mecaMaxLevel === 'number'
                ? this.classConfig[classeId].mecaMaxLevel
                : this.mecaMaxUnlockedLevel,
            botigaOberta: !!this.classConfig[classeId].botigaOberta
        });
        sound.playClick();
        this.notify();
    }

    // Completar repte i sumar punts
    completeRepte(blocId, repteId, puntsGuanyats, respostes = {}) {
        if (!this.currentStudent) return;
        const sId = this.currentStudent.id;
        if (!this.progress[sId]) this.progress[sId] = {};
        
        const prev = this.progress[sId][repteId] || { completat: false, punts: 0 };
        const jaCompletat = prev.completat;
        const puntsIncrement = jaCompletat ? Math.max(0, puntsGuanyats - prev.punts) : puntsGuanyats;

        this.progress[sId][repteId] = {
            completat: true,
            punts: Math.max(prev.punts, puntsGuanyats),
            respostes: { ...(prev.respostes || {}), ...respostes },
            data: new Date().toISOString()
        };

        this.currentStudent.punts = (this.currentStudent.punts || 0) + puntsIncrement;

        // Si és l'alumne virtual de simulació, no guardar mai en localStorage ni Supabase
        if (this.currentStudent.isVirtualDemo) {
            sound.playBadge();
            this.notify();
            return;
        }

        // Actualitzar l'alumne a la llista
        const idx = this.students.findIndex(s => s.id === sId);
        if (idx >= 0) {
            this.students[idx] = { ...this.currentStudent };
        }

        this.saveProgress();
        this.saveStudents();
        localStorage.setItem('rdr_session_student', JSON.stringify(this.currentStudent));

        // Enviar a Supabase
        supabaseManager.saveProgresRepte(sId, blocId, repteId, this.progress[sId][repteId].punts, true, this.progress[sId][repteId].respostes);
        supabaseManager.saveAlumne(this.currentStudent);
        if (puntsIncrement > 0) {
            supabaseManager.registrarMovimentPunts(sId, 'web', puntsIncrement, `Repte completat: ${repteId}`, repteId);
        }

        sound.playBadge();
        this.notify();
    }

    // Rècord de mecanografia
    recordMecanografia(llicoId, ppm, precisio, puntsGuanyats) {
        if (!this.currentStudent) return;
        this.currentStudent.punts = (this.currentStudent.punts || 0) + puntsGuanyats;
        
        // Estructura d'estadístiques de mecanografia per a la subclasificació
        if (!this.currentStudent.mecaStats) {
            this.currentStudent.mecaStats = {
                maxLevel: 1,
                records: {}
            };
        }
        if (!this.currentStudent.mecaStats.records) {
            this.currentStudent.mecaStats.records = {};
        }

        const recs = this.currentStudent.mecaStats.records;
        const prev = recs[llicoId] || { maxPpm: 0, bestPrecisio: 0, completions: 0 };
        recs[llicoId] = {
            maxPpm: Math.max(prev.maxPpm || 0, ppm),
            bestPrecisio: Math.max(prev.bestPrecisio || 0, precisio),
            completions: (prev.completions || 0) + 1,
            lastCompleted: new Date().toISOString()
        };

        const levelNum = parseInt(llicoId.replace('mec-', ''), 10);
        if (!isNaN(levelNum)) {
            this.currentStudent.mecaStats.maxLevel = Math.max(
                this.currentStudent.mecaStats.maxLevel || 1,
                levelNum
            );
        }

        if (this.currentStudent.isVirtualDemo) {
            sound.playSuccess();
            this.notify();
            return;
        }

        const idx = this.students.findIndex(s => s.id === this.currentStudent.id);
        if (idx >= 0) {
            this.students[idx] = { ...this.currentStudent };
        }
        this.saveStudents();
        localStorage.setItem('rdr_session_student', JSON.stringify(this.currentStudent));
        supabaseManager.saveMecanografiaRecord(this.currentStudent.id, llicoId, ppm, precisio, puntsGuanyats);
        supabaseManager.saveAlumne(this.currentStudent);
        if (puntsGuanyats > 0) {
            supabaseManager.registrarMovimentPunts(this.currentStudent.id, 'mecanografia', puntsGuanyats, `Mecanografia ${llicoId} (${ppm} PPM, ${precisio}%)`, llicoId);
        }
        sound.playSuccess();
        this.notify();
    }

    // Registrar o actualitzar una tasca entregada d'Aules (B1_A1..B5_P1)
    recordTascaEntregada(studentId, blocId, tascaId, datos = {}) {
        const student = this.students.find(s => s.id === studentId);
        if (!student) return { ok: false, error: 'Alumne no trobat' };

        if (!this.tasquesEntregades[studentId]) this.tasquesEntregades[studentId] = {};
        const teacherId = this.currentTeacher ? this.currentTeacher.id : null;
        const entry = {
            blocId,
            tascaId,
            tipus: datos.tipus || 'aules',
            estat: datos.estat || 'entregat',
            nota: typeof datos.nota === 'number' ? datos.nota : null,
            puntsXp: datos.puntsXp || 0,
            comentariDocent: datos.comentariDocent || '',
            corregitPer: datos.corregitPer || teacherId,
            dataEntrega: datos.dataEntrega || new Date().toISOString()
        };
        this.tasquesEntregades[studentId][tascaId] = entry;
        this.saveTasquesEntregades();
        supabaseManager.saveTascaEntregada(student.id, blocId, tascaId, entry);
        this.notify();
        return { ok: true, entry };
    }

    // Afegir o ajustar Monedes Digitals (CiberCoins - saldo paral·lel que MAI resta XP)
    addMonedes(studentId, quantitat, concepte = 'Recompensa d\'aula', referenciaId = null) {
        const student = this.students.find(s => s.id === studentId);
        if (!student) return { ok: false, error: 'Alumne no trobat' };
        const delta = parseInt(quantitat, 10) || 0;
        if (delta === 0) return { ok: false, error: 'La quantitat ha de ser diferent de zero' };

        const nouSaldo = Math.max(0, (student.monedes || 0) + delta);
        student.monedes = nouSaldo;
        if (delta > 0) {
            student.monedesAcumulades = (student.monedesAcumulades || 0) + delta;
        }

        if (this.currentStudent && this.currentStudent.id === student.id) {
            this.currentStudent.monedes = student.monedes;
            this.currentStudent.monedesAcumulades = student.monedesAcumulades;
            localStorage.setItem('rdr_session_student', JSON.stringify(this.currentStudent));
        }

        const teacherId = this.currentTeacher ? this.currentTeacher.id : null;
        this.saveStudents();
        supabaseManager.saveAlumne(student);
        supabaseManager.registrarMovimentMonedes(
            student.id,
            delta,
            delta > 0 ? 'guany' : 'ajust_docent',
            concepte,
            referenciaId,
            teacherId
        );
        this.notify();
        return { ok: true, monedes: student.monedes };
    }

    // Sol·licitar/adquirir un benefici de la Botiga amb CiberCoins (MAI resta XP)
    async adquirirBenefici(studentId, beneficiId, notesAlumne = '') {
        const student = this.students.find(s => s.id === studentId);
        if (!student) return { ok: false, error: 'Alumne no trobat' };
        const benefici = this.beneficisCataleg.find(b => b.id === beneficiId && b.actiu !== false);
        if (!benefici) return { ok: false, error: 'Benefici no disponible al catàleg' };

        const cost = benefici.cost_monedes || 1;
        if ((student.monedes || 0) < cost) {
            return { ok: false, error: `No tens prou monedes (necessites ${cost} 🪙 i en tens ${student.monedes || 0}).` };
        }

        student.monedes -= cost;
        if (this.currentStudent && this.currentStudent.id === student.id) {
            this.currentStudent.monedes = student.monedes;
            localStorage.setItem('rdr_session_student', JSON.stringify(this.currentStudent));
        }
        this.saveStudents();

        const localRecord = {
            id: 'ben-' + Date.now(),
            alumne_id: student.id,
            benefici_id: beneficiId,
            cost_monedes: cost,
            estat: 'sol_licitat',
            notes_alumne: notesAlumne || '',
            sol_licitat_el: new Date().toISOString()
        };

        const cloudRecord = await supabaseManager.adquirirBenefici(student.id, beneficiId, cost, notesAlumne);
        this.beneficisAdquirits.unshift(cloudRecord || localRecord);
        this.saveBeneficisAdquirits();

        supabaseManager.saveAlumne(student);
        supabaseManager.registrarMovimentMonedes(student.id, -cost, 'bescanvi', `Benefici: ${benefici.nom}`, beneficiId);
        sound.playSuccess();
        this.notify();
        return { ok: true, adquisicio: cloudRecord || localRecord };
    }

    // Aprovar, marcar com a consumit o rebutjar (amb devolució de monedes) un benefici
    async actualitzarEstatBenefici(adquisicioId, nouEstat, notesDocent = '') {
        const rec = this.beneficisAdquirits.find(b => b.id === adquisicioId);
        if (!rec) return { ok: false, error: 'Registre de benefici no trobat' };

        const prevEstat = rec.estat;
        const teacherId = this.currentTeacher ? this.currentTeacher.id : null;
        rec.estat = nouEstat;
        rec.notes_docent = notesDocent;
        rec.gestionat_per = teacherId;
        if (nouEstat === 'consumit') rec.consumit_el = new Date().toISOString();

        // Si el professor rebutja una sol·licitud, retornar les monedes a l'alumne
        if (nouEstat === 'rebutjat' && prevEstat !== 'rebutjat') {
            const student = this.students.find(s => s.id === rec.alumne_id);
            if (student) {
                student.monedes = (student.monedes || 0) + (rec.cost_monedes || 0);
                this.saveStudents();
                supabaseManager.saveAlumne(student);
                supabaseManager.registrarMovimentMonedes(student.id, rec.cost_monedes, 'devolucio', `Devolució benefici rebutjat (${rec.benefici_id})`, rec.benefici_id, teacherId);
            }
        }

        this.saveBeneficisAdquirits();
        await supabaseManager.actualitzarEstatBenefici(adquisicioId, nouEstat, teacherId, notesDocent);
        this.notify();
        return { ok: true, rec };
    }

    // Actualitzar avatar de l'alumne
    updateAvatar(avatarId) {
        if (!this.currentStudent) return;
        this.currentStudent.avatar = avatarId;
        if (this.currentStudent.isVirtualDemo) {
            sound.playClick();
            this.notify();
            return;
        }
        const idx = this.students.findIndex(s => s.id === this.currentStudent.id);
        if (idx >= 0) {
            this.students[idx].avatar = avatarId;
        }
        this.saveStudents();
        localStorage.setItem('rdr_session_student', JSON.stringify(this.currentStudent));
        supabaseManager.saveAlumne(this.currentStudent);
        sound.playClick();
        this.notify();
    }
}

export const state = new AppState();
