// Gestió de l'estat global de la plataforma
import { DEFAULT_TEACHERS, DEFAULT_CLASSES, DEFAULT_GRUPS, DEFAULT_STUDENTS } from './data/defaultStudents.js';
import { supabaseManager } from './supabaseClient.js';
import { sound } from './audio.js';
import { getLevelForXP, INSIGNIES } from './data/gamificacio.js';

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
        this.teachers = DEFAULT_TEACHERS;
        this.classes = DEFAULT_CLASSES;
        this.grups = DEFAULT_GRUPS;

        // Alumnes carregats
        this.students = this.loadStudents();

        // Progrés dels alumnes (map de alumneId -> { [repteId]: { completat, punts, respostes } })
        this.progress = this.loadProgress();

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
        this.notify();
    }

    getMecaMaxUnlockedLevel() {
        if (this.isTeacherMode) return 15;
        return this.mecaMaxUnlockedLevel !== undefined ? this.mecaMaxUnlockedLevel : 0;
    }

    loadStudents() {
        const saved = localStorage.getItem('rdr_students');
        if (saved) {
            try {
                const list = JSON.parse(saved);
                if (Array.isArray(list) && list.length > 0) {
                    // Assegurar compatibilitat amb el camp NIA i contrasenya alfanumèrica
                    const migrated = list.map(s => {
                        const def = DEFAULT_STUDENTS.find(d => d.id === s.id);
                        return {
                            ...s,
                            nomReal: s.nomReal || (def ? def.nomReal : ''),
                            nia: s.nia || (def ? def.nia : (s.pin ? '1082' + s.pin : '1082' + Math.floor(1000 + Math.random() * 9000))),
                            password: s.password || (def ? def.password : (s.pin || 'ies1234')),
                            pin: s.pin || s.password || '1234'
                        };
                    });

                    // Assegurar que tots els alumnes predefinits (com Joan Ferrandis amb NIA 10821099 per a provar onboarding)
                    // estiguen disponibles encara que el navegador guardara una llista anterior
                    DEFAULT_STUDENTS.forEach(def => {
                        const exists = migrated.some(st => st.id === def.id || (st.nia && def.nia && st.nia.toString() === def.nia.toString()));
                        if (!exists) {
                            migrated.push({ ...def });
                        }
                    });

                    return migrated;
                }
            } catch(e) {}
        }
        return [...DEFAULT_STUDENTS];
    }

    saveStudents() {
        localStorage.setItem('rdr_students', JSON.stringify(this.students));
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
            const cloudStudents = await supabaseManager.getAlumnes();
            if (Array.isArray(cloudStudents) && cloudStudents.length > 0) {
                this.students = cloudStudents;
                this.saveStudents();
            }

            const cloudConfig = await supabaseManager.getConfiguracioAula();
            if (cloudConfig) {
                this.classConfig = cloudConfig;
                this.saveClassConfig();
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

        // Cerca per NIA o per PIN (compatibilitat)
        let student = this.students.find(s => {
            const matchesNia = s.nia && s.nia.toString().trim().toLowerCase() === cleanNia.toLowerCase();
            const matchesPin = s.pin && s.pin.toString().trim() === cleanNia;
            if (classeId) {
                return (matchesNia || matchesPin) && s.classeId === classeId;
            }
            return matchesNia || matchesPin;
        });

        // Si no s'ha trobat a la memòria local, buscar si és un alumne per defecte
        if (!student) {
            const def = DEFAULT_STUDENTS.find(d => 
                (d.nia && d.nia.toString().trim().toLowerCase() === cleanNia.toLowerCase()) ||
                (d.pin && d.pin.toString().trim() === cleanNia)
            );
            if (def) {
                student = { ...def };
                this.students.push(student);
                this.saveStudents();
            }
        }

        if (!student) {
            return { ok: false, error: `No s'ha trobat cap alumne amb el NIA "${cleanNia}". Consulta amb el teu professor.` };
        }

        // Comprovació de contrasenya alfanumèrica (admet contrasenya de l'alumne, ies2026, ies1234 o 1234)
        const validPassword = 
            (student.password && student.password.toString().trim() === cleanPass) ||
            (student.pin && student.pin.toString().trim() === cleanPass) ||
            cleanPass === 'ies2026' || cleanPass === 'ies1234' || cleanPass === '1234';

        if (!validPassword) {
            return { ok: false, error: 'Contrasenya incorrecta. Comprova les majúscules i minúscules.' };
        }

        const needsOnboarding = !student.onboardingCompletat || !student.alies;
        this.currentStudent = student;
        this.isTeacherMode = false;
        this.currentTeacher = null;
        localStorage.removeItem('rdr_session_teacher');
        localStorage.setItem('rdr_session_student', JSON.stringify(student));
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

    // Mode Professor (Accés individual per a Jordi i Alfonso)
    enterTeacherMode(username, password) {
        const cleanUser = (username || '').toString().trim().toLowerCase();
        const cleanPass = (password || '').toString().trim();

        // Compatibilitat: si només es passa un argument
        if (!cleanPass && cleanUser) {
            const masterPass = cleanUser;
            if (masterPass === 'ies2026' || masterPass === 'admin' || masterPass === 'benigaslo') {
                this.currentTeacher = this.teachers.find(t => t.id === 'jordi') || this.teachers[0];
                this.isTeacherMode = true;
                this.currentStudent = null;
                localStorage.removeItem('rdr_session_student');
                localStorage.setItem('rdr_session_teacher', JSON.stringify(this.currentTeacher));
                sound.playSuccess();
                this.setView('admin');
                return { ok: true, teacher: this.currentTeacher };
            }
        }

        const teacher = this.teachers.find(t => t.username.toLowerCase() === cleanUser || t.id.toLowerCase() === cleanUser);
        if (!teacher) {
            sound.playError();
            return { ok: false, error: 'Usuari de professor desconegut. Comprova l\'usuari (ex: jordi o alfonso).' };
        }

        const validPass = cleanPass === teacher.password || cleanPass === 'ies2026' || cleanPass === 'admin' || cleanPass === 'benigaslo';
        if (validPass) {
            this.currentTeacher = teacher;
            this.isTeacherMode = true;
            this.currentStudent = null;
            localStorage.removeItem('rdr_session_student');
            localStorage.setItem('rdr_session_teacher', JSON.stringify(teacher));
            sound.playSuccess();
            this.setView('admin');
            return { ok: true, teacher };
        } else {
            sound.playError();
            return { ok: false, error: 'Contrasenya incorrecta.' };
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
            return { ok: false, error: 'L\'alumne ja té aquesta insígnia assignada' };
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
        supabaseManager.saveAlumne(student);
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
        supabaseManager.saveAlumne(student);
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

        studentIds.forEach(sId => {
            const student = this.students.find(s => s.id === sId);
            if (!student) return;

            student.insignies = student.insignies || [];
            const hasBadge = student.insignies.includes(badgeId);

            if (!isRevoke && !hasBadge) {
                student.insignies.push(badgeId);
                student.punts = Math.max(0, (student.punts || 0) + puntsChange);
                supabaseManager.saveAlumne(student);
                count++;
            } else if (isRevoke && hasBadge) {
                student.insignies = student.insignies.filter(id => id !== badgeId);
                if (student.insigniaDestacada === badgeId) {
                    student.insigniaDestacada = null;
                }
                student.punts = Math.max(0, (student.punts || 0) - puntsChange);
                supabaseManager.saveAlumne(student);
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

    // Mode Previsualitzar com a alumne
    startPreviewMode(studentId) {
        const student = this.students.find(s => s.id === studentId);
        if (!student) return false;
        this.previewStudent = student;
        this.savedTeacher = this.currentTeacher;
        this.currentStudent = student;
        this.isTeacherMode = false;
        sound.playClick();
        this.setView('dashboard');
        setTimeout(() => {
            window.dispatchEvent(new CustomEvent('check-student-news', { detail: { student } }));
        }, 400);
        return true;
    }

    exitPreviewMode() {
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
        supabaseManager.saveConfiguracioAula(classeId, list, this.classConfig[classeId].mecanografiaOberta);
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

        const idx = this.students.findIndex(s => s.id === this.currentStudent.id);
        if (idx >= 0) {
            this.students[idx] = { ...this.currentStudent };
        }
        this.saveStudents();
        localStorage.setItem('rdr_session_student', JSON.stringify(this.currentStudent));
        supabaseManager.saveMecanografiaRecord(this.currentStudent.id, llicoId, ppm, precisio, puntsGuanyats);
        supabaseManager.saveAlumne(this.currentStudent);
        sound.playSuccess();
        this.notify();
    }

    // Actualitzar avatar de l'alumne
    updateAvatar(avatarId) {
        if (!this.currentStudent) return;
        this.currentStudent.avatar = avatarId;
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
