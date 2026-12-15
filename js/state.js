// Gestió de l'estat global de la plataforma
import { DEFAULT_TEACHERS, DEFAULT_CLASSES, DEFAULT_GRUPS, DEFAULT_STUDENTS, OFFICIAL_FG_BADGES, OFFICIAL_BCE_BADGES, AVATARS } from './data/defaultStudents.js';
import { supabaseManager } from './supabaseClient.js';
import { sound } from './audio.js';
import { getLevelForXP, INSIGNIES, CURRICULAR_TASKS, OPTIONAL_TASKS } from './data/gamificacio.js';
import { MECANOGRAFIA_LESSONS } from './data/mecanografiaData.js';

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
    insignies: ['B1_OK', 'B1_PRO', 'B2_R1', 'ESP_01', 'ESP_02', 'KHT_01', 'EN_04'],
    insigniaDestacada: 'EN_04',
    ultimNivellNotificat: 4,
    insigniesNotificades: ['B1_OK', 'B1_PRO', 'B2_R1', 'ESP_01', 'ESP_02', 'KHT_01', 'EN_04'],
    escapeEstat: {},
    convivencia: {
        avisos: {
            'EN_06': 3, // Fora de Joc: 3/5 avisos (-30 XP)
            'EN_02': 2  // El Pesat: 2/5 avisos (-20 XP)
        },
        destacadaBloquejada: {
            badgeId: 'EN_04', // Escapista bloquejada com a destacada (exemple visual)
            permanent: false,
            fins: null // S'assigna dinàmicament a +5 dies en startPreviewMode
        }
    },
    titolVip: null,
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
        this.currentView = 'dashboard'; // 'dashboard', 'repte', 'mecanografia', 'ranquing', 'admin', 'vitrina', 'tenda'
        this.activeRepteId = null;
        this._isNavigatingProgrammatically = false;
        this.currentStudent = null;
        this.currentTeacher = null;
        this.isTeacherMode = false;
        this.teacherSessionNonce = 1;
        this.activeTeacherClasseId = null;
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

        // Insígnies desactivades / amagades pel professorat (IDs d'insígnies inactives)
        this.inactiveBadges = this.loadInactiveBadges();

        // Tasques curriculars que ja han passat (data límit d'entrega vençuda a Aules)
        this.tasquesPassades = this.loadTasquesPassades();

        // Activitats opcionals que ja han passat / tancat termini (sense penalització en roig)
        this.optionalPassades = this.loadOptionalPassades();

        // So
        this.soundEnabled = localStorage.getItem('rdr_sound') !== 'false';
        sound.setEnabled(this.soundEnabled);

        // Pestanya activa de blocs (per defecte sempre Bloc 1)
        this.activeBlocTab = 'B1';

        // Subscriptors per a reactivitat
        this.listeners = [];

        // Sincronització automàtica de les insígnies oficials atorgades pel professorat (Grups F i G)
        this.syncOfficialBadges();

        // Comprovar sessió prèvia
        this.restoreSession();

        // Inicialitzar router d'historial
        this.initRouter();

        // Sincronitzar amb el núvol en segon pla si està actiu
        this.syncWithCloud();

        // Activar sincronització automàtica en viu i detecció de noves versions de la web
        this.startLiveAutoSync();
    }

    loadMecaMaxUnlockedLevel() {
        const isMecaV2 = localStorage.getItem('rdr_meca_v2');
        if (isMecaV2) {
            const saved = localStorage.getItem('rdr_meca_max_level');
            if (saved !== null) {
                const p = parseInt(saved, 10);
                if (!isNaN(p) && p >= 0 && p <= 25) return p;
            }
        }
        localStorage.setItem('rdr_meca_v2', 'true');
        localStorage.setItem('rdr_meca_max_level', '0');
        return 0; // Per defecte tots tancats (0)
    }

    setMecaMaxUnlockedLevel(level, classeId = 'TOTES_MEUES') {
        const lvl = Math.max(0, Math.min(25, parseInt(level, 10) || 0));

        // Respectar la classe seleccionada al panell (o totes les classes del professor si és TOTES_MEUES)
        const targetClasses = (!classeId || classeId === 'TOTES_MEUES')
            ? this.getTeacherClassIds()
            : [classeId];

        targetClasses.forEach(cid => {
            if (!this.classConfig[cid]) {
                this.classConfig[cid] = { reptesOberts: ['B1_R0'], mecanografiaOberta: lvl > 0, mecaMaxLevel: lvl };
            } else {
                this.classConfig[cid].mecaMaxLevel = lvl;
                this.classConfig[cid].mecanografiaOberta = lvl > 0;
            }
            supabaseManager.saveConfiguracioAula(cid, this.classConfig[cid].reptesOberts, lvl > 0, {
                mecaMaxLevel: lvl,
                botigaOberta: !!this.classConfig[cid].botigaOberta
            });
        });

        this.mecaMaxUnlockedLevel = lvl;
        localStorage.setItem('rdr_meca_max_level', lvl.toString());
        this.saveClassConfig();
        this.notify();
    }

    // Llig el nivell REAL configurat per a una classe (sense sobreescriure a 15 pel rol docent!)
    getClassMecaMaxLevel(classeId = null) {
        if (!classeId || classeId === 'TOTES_MEUES') {
            const cIds = this.getTeacherClassIds();
            if (!cIds || cIds.length === 0) return 0;
            const levels = cIds.map(cid => {
                const cfg = this.classConfig[cid];
                return (cfg && typeof cfg.mecaMaxLevel === 'number') ? cfg.mecaMaxLevel : 0;
            });
            return levels[0];
        }
        const cfg = this.classConfig[classeId];
        if (cfg && typeof cfg.mecaMaxLevel === 'number') {
            return Math.max(0, Math.min(25, cfg.mecaMaxLevel));
        }
        return 0;
    }

    // Comprova si les classes del professor tenen nivells de mecanografia diferents entre si
    isMecaLevelMixedForTeacher() {
        const cIds = this.getTeacherClassIds();
        if (!cIds || cIds.length <= 1) return false;
        const levels = cIds.map(cid => this.getClassMecaMaxLevel(cid));
        return new Set(levels).size > 1;
    }

    getMecaMaxUnlockedLevel() {
        // En mode simulació d'alumne o alumne real: respectar SEMPRE la configuració exacta de la seua classe
        const activeStudent = this.previewStudent || this.currentStudent;
        if (activeStudent) {
            return this.getClassMecaMaxLevel(activeStudent.classeId);
        }
        // Si és el professor navegant directament pel gimnàs (sense simular), pot provar les 25 lliçons
        if (this.isTeacherMode) return 25;
        return 0;
    }

    // Control d'obertura/tancament de la Tenda de CiberCoins per classe
    isBotigaOberta(classeId = null) {
        if (!classeId) {
            const activeStudent = this.previewStudent || this.currentStudent;
            if (activeStudent && activeStudent.classeId) {
                classeId = activeStudent.classeId;
            } else {
                const cIds = this.getTeacherClassIds();
                if (!cIds || cIds.length === 0) return true;
                return cIds.some(cid => this.isBotigaOberta(cid));
            }
        }
        if (classeId === 'TOTES_MEUES') {
            const cIds = this.getTeacherClassIds();
            if (!cIds || cIds.length === 0) return true;
            return cIds.every(cid => this.isBotigaOberta(cid));
        }
        const cfg = this.classConfig[classeId];
        if (cfg && typeof cfg.botigaOberta === 'boolean') {
            return cfg.botigaOberta;
        }
        return true; // Oberta per defecte
    }

    setBotigaOberta(oberta, classeId = 'TOTES_MEUES') {
        const isOpen = !!oberta;
        const targetClasses = (!classeId || classeId === 'TOTES_MEUES')
            ? this.getTeacherClassIds()
            : [classeId];

        targetClasses.forEach(cid => {
            if (!this.classConfig[cid]) {
                this.classConfig[cid] = { reptesOberts: ['B1_R0'], mecanografiaOberta: false, mecaMaxLevel: 0, botigaOberta: isOpen };
            } else {
                this.classConfig[cid].botigaOberta = isOpen;
            }
            const mecaLvl = typeof this.classConfig[cid].mecaMaxLevel === 'number' ? this.classConfig[cid].mecaMaxLevel : 0;
            supabaseManager.saveConfiguracioAula(cid, this.classConfig[cid].reptesOberts, mecaLvl > 0, {
                mecaMaxLevel: mecaLvl,
                botigaOberta: isOpen
            });
        });

        this.saveClassConfig();
        sound.playClick();
        this.notify();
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

    // Assegura les insígnies de nivell (N1..N12) coherents amb l'XP de cada alumne
    syncOfficialBadges() {
        if (!Array.isArray(this.students)) return;
        let modified = false;

        // Assegurar automàticament les insígnies/emblemes de nivell (N1 fins a N{curLevel}) per a tot l'alumnat
        this.students.forEach(student => {
            if (student.isVirtualDemo) return;
            if (this.ensureLevelBadges(student)) {
                modified = true;
            }
        });

        if (modified) {
            this.saveStudents();
        }
    }

    // Assegura que l'alumne tinga desbloquejats tots els emblemes d'insígnia de nivell (N1 a N{nivell}) segons els seus punts XP
    ensureLevelBadges(student) {
        if (!student) return false;
        student.insignies = student.insignies || [];
        const pts = student.punts || 0;
        const curLevel = getLevelForXP(pts).nivell;
        let modified = false;

        for (let i = 1; i <= curLevel; i++) {
            const badgeId = `N${i}`;
            if (!student.insignies.includes(badgeId)) {
                student.insignies.push(badgeId);
                modified = true;
            }
        }
        return modified;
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
        const defaultBeneficis = [
            { id: 'BEN_LLOC', nom: 'Triar lloc a l\'aula', descripcio: 'Tria el teu ordinador o company/a de treball durant una sessió acordada amb el professor.', icona: '🪑', cost_monedes: 1, tipus: 'individual', actiu: true, ordre: 1 },
            { id: 'BEN_PARELLA', nom: 'Escollir parella o equip de treball', descripcio: 'Tria amb qui vols formar parella o equip en la pròxima pràctica o treball col·laboratiu.', icona: '🤝', cost_monedes: 1, tipus: 'individual', actiu: true, ordre: 2 },
            { id: 'BEN_PACK_AVATARS_1', nom: 'Pack de 6 Avatars Exclusius', descripcio: 'Desbloqueja a l\'instant 6 avatars exclusius per al teu perfil i rànquing: 🥷 CiberNinja, 🧑‍🚀 Astronauta, 🦁 Lleó Daurat, 🦄 Unicorn Neó, 🧙 Mag del Codi i 👾 Invader Retro!', icona: '🎭', cost_monedes: 1, tipus: 'individual', actiu: true, ordre: 3 },
            { id: 'BEN_MUSICA', nom: 'Música ambiental de treball', descripcio: 'Proposa una llista de música instrumental o relaxant per a la classe durant el treball autònom.', icona: '🎧', cost_monedes: 1, tipus: 'classe', actiu: true, ordre: 4 },
            { id: 'BEN_AURICULARS', nom: 'Auriculars individuals (1 sessió)', descripcio: 'Permís per a treballar amb auriculars propis i música suau durant una sessió de treball autònom.', icona: '🎵', cost_monedes: 1, tipus: 'individual', actiu: true, ordre: 5 },
            { id: 'BEN_TEST_RETRY', nom: 'Segona oportunitat en un test web', descripcio: 'El professor reinicia un qüestionari de la plataforma perquè pugues repetir-lo i millorar la nota.', icona: '🔄', cost_monedes: 1, tipus: 'individual', actiu: true, ordre: 6 },
            { id: 'BEN_PISTA', nom: 'Comodí de pista / 50-50', descripcio: 'En un test o fase d\'Escape Room, el professor descarta 2 opcions incorrectes o et dona una pista clau.', icona: '💡', cost_monedes: 1, tipus: 'individual', actiu: true, ordre: 7 },
            { id: 'BEN_EXPOSICIO', nom: 'Triar l\'ordre d\'exposició', descripcio: 'Decideix si vols presentar el teu treball dels primers o dels últims davant la classe.', icona: '🎤', cost_monedes: 1, tipus: 'individual', actiu: true, ordre: 8 },
            { id: 'BEN_TECNIC', nom: 'Tècnic / Ajudant oficial de l\'aula', descripcio: 'Rol especial durant una sessió per ajudar companys o gestionar el projector i la pissarra digital. Atorga automàticament la insígnia «ESP - Mentor Digital» (+50 XP)!', icona: '🛠️', cost_monedes: 1, tipus: 'individual', actiu: true, ordre: 9 },
            { id: 'BEN_COMODI', nom: 'Comodí de revisió prèvia', descripcio: 'Revisió prèvia ràpida del professor abans d\'entregar una tasca d\'Aules per a polir detalls i pujar nota.', icona: '✨', cost_monedes: 1, tipus: 'individual', actiu: true, ordre: 10 },
            { id: 'BEN_KAHOOT', nom: 'Proposar una partida de Kahoot', descripcio: 'Sol·licita una partida especial de Kahoot per a tota la classe (el professor tria el tema).', icona: '🏆', cost_monedes: 2, tipus: 'classe', actiu: true, ordre: 11 },
            { id: 'BEN_TEMA_KAHOOT', nom: 'Escollir la temàtica del Kahoot', descripcio: 'Decideix de quin tema divertit (videojocs, cinema, esports, curiositats...) serà la pròxima partida de Kahoot.', icona: '🎯', cost_monedes: 2, tipus: 'classe', actiu: true, ordre: 12 },
            { id: 'BEN_JOCS', nom: 'Temps extra de joc lliure (15 min)', descripcio: 'Gaudeix de 15 minuts de joc lliure al final de la sessió una vegada acabada la faena.', icona: '🎮', cost_monedes: 2, tipus: 'individual', actiu: true, ordre: 13 },
            { id: 'BEN_AVATAR_VIP', nom: 'Títol personalitzat al Rànquing', descripcio: 'Afegeix una etiqueta o títol personalitzat exclusiu al costat del teu àlies al Rànquing de la classe.', icona: '👑', cost_monedes: 2, tipus: 'individual', actiu: true, ordre: 14 },
            { id: 'BEN_REDEMPCIO', nom: 'Redempció d\'incidència lleu', descripcio: 'Retira una insígnia negativa lleu del registre de convivència després d\'una setmana de bona actitud.', icona: '🕊️', cost_monedes: 2, tipus: 'individual', actiu: true, ordre: 15 },
            { id: 'BEN_PUNT_EXTRA', nom: '+1 punt en una pràctica concreta', descripcio: 'Suma +1 punt extra a la nota d\'una pràctica d\'Aules (màxim 10, màxim 1 vegada per tasca).', icona: '📈', cost_monedes: 2, tipus: 'individual', actiu: true, ordre: 16 },
            { id: 'BEN_JOCS_CLASSE', nom: '15 minuts de joc lliure per a TOTA la classe', descripcio: 'Premi cooperatiu: desbloqueja 15 minuts finals de joc lliure per a tot el grup en acabar la faena.', icona: '🕹️', cost_monedes: 3, tipus: 'classe', actiu: true, ordre: 17 },
            { id: 'BEN_INSIGNIA_ESPECIAL', nom: 'Comprar una insígnia especial', descripcio: 'Tria i aconsegueix una insígnia especial activa del curs que encara et falte (indica-la en les notes al professor).', icona: '🟣', cost_monedes: 3, tipus: 'individual', actiu: true, ordre: 18 },
            { id: 'BEN_INSIGNIA_KAHOOT_OR', nom: 'Comprar insígnia Or al Kahoot', descripcio: 'Aconsegueix directament la medalla d\'Or al Kahoot («KHT - Guanyador de Kahoot», +100 XP) per completar la teua Vitrina i apropar-te al Trofeu Platí!', icona: '🥇', cost_monedes: 5, tipus: 'individual', actiu: true, ordre: 19 }
        ];
        if (localStorage.getItem('rdr_beneficis_v4')) {
            const saved = localStorage.getItem('rdr_beneficis_cataleg');
            if (saved) {
                try {
                    const parsed = JSON.parse(saved);
                    if (Array.isArray(parsed) && parsed.length >= defaultBeneficis.length) return parsed;
                } catch(e) {}
            }
        }
        localStorage.setItem('rdr_beneficis_v4', 'true');
        localStorage.setItem('rdr_beneficis_cataleg', JSON.stringify(defaultBeneficis));
        return defaultBeneficis;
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

    getDefaultTasquesPassadesForClass(classeId) {
        // 1r A i 1r D (Alfonso) no han seguit el mateix temari del Bloc 1 al 1r trimestre: cap tasca passada per defecte
        if (classeId === 'AD') return [];
        return [
            'B1_A1', 'B1_A2', 'B1_A3', 'B1_A4', 'B1_A5',
            'B1_A6', 'B1_A7', 'B1_A8', 'B1_A9', 'B1_A10', 'B1_A11',
            'B1_A12'
        ];
    }

    getDefaultOptionalPassadesForClass(classeId) {
        if (classeId === 'AD') return [];
        return OPTIONAL_TASKS.filter(t => t.passadaPerDefecte).map(t => t.id);
    }

    mergeCloudClassConfig(cloudConfig) {
        if (!cloudConfig || typeof cloudConfig !== 'object') return;
        const merged = {};
        const allClassIds = Array.from(new Set([
            ...Object.keys(this.classConfig || {}),
            ...Object.keys(cloudConfig)
        ]));
        allClassIds.forEach(cid => {
            const prev = (this.classConfig && this.classConfig[cid]) || {};
            const cloud = cloudConfig[cid] || {};
            merged[cid] = {
                ...prev,
                ...cloud,
                reptesOberts: Array.isArray(cloud.reptesOberts)
                    ? cloud.reptesOberts
                    : (Array.isArray(prev.reptesOberts) ? prev.reptesOberts : ['B1_R0', 'B1_FINAL']),
                tasquesPassades: Array.isArray(cloud.tasquesPassades)
                    ? cloud.tasquesPassades
                    : (Array.isArray(prev.tasquesPassades) ? prev.tasquesPassades : this.getDefaultTasquesPassadesForClass(cid)),
                optionalPassades: Array.isArray(cloud.optionalPassades)
                    ? cloud.optionalPassades
                    : (Array.isArray(prev.optionalPassades) ? prev.optionalPassades : this.getDefaultOptionalPassadesForClass(cid))
            };
        });
        this.classConfig = merged;
        this.saveClassConfig();
    }

    syncClassExtraToCloud(classeId) {
        if (!classeId || !this.classConfig[classeId]) return;
        const cfg = this.classConfig[classeId];
        supabaseManager.saveConfigExtra(classeId, {
            tasquesPassades: Array.isArray(cfg.tasquesPassades)
                ? cfg.tasquesPassades
                : this.getDefaultTasquesPassadesForClass(classeId),
            optionalPassades: Array.isArray(cfg.optionalPassades)
                ? cfg.optionalPassades
                : this.getDefaultOptionalPassadesForClass(classeId)
        });
    }

    loadClassConfig() {
        const isV3 = localStorage.getItem('rdr_config_v3');
        if (isV3) {
            const saved = localStorage.getItem('rdr_class_config');
            if (saved) {
                try {
                    const parsed = JSON.parse(saved);
                    // Assegurar que B2_R1 estiga tancat a tots els grups i que cada classe tinga els seus valors de tasques passades
                    Object.keys(parsed).forEach(cid => {
                        if (parsed[cid] && parsed[cid].reptesOberts) {
                            parsed[cid].reptesOberts = parsed[cid].reptesOberts.filter(id => id !== 'B2_R1');
                        }
                        if (parsed[cid] && !Array.isArray(parsed[cid].tasquesPassades)) {
                            parsed[cid].tasquesPassades = this.getDefaultTasquesPassadesForClass(cid);
                        }
                        if (parsed[cid] && !Array.isArray(parsed[cid].optionalPassades)) {
                            parsed[cid].optionalPassades = this.getDefaultOptionalPassadesForClass(cid);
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
            'BCE': {
                reptesOberts: [...defaultReptes],
                mecanografiaOberta: false,
                mecaMaxLevel: 0,
                botigaOberta: true,
                tasquesPassades: this.getDefaultTasquesPassadesForClass('BCE'),
                optionalPassades: this.getDefaultOptionalPassadesForClass('BCE')
            },
            'FG': {
                reptesOberts: [...defaultReptes],
                mecanografiaOberta: false,
                mecaMaxLevel: 0,
                botigaOberta: true,
                tasquesPassades: this.getDefaultTasquesPassadesForClass('FG'),
                optionalPassades: this.getDefaultOptionalPassadesForClass('FG')
            },
            'AD': {
                reptesOberts: [...defaultReptes],
                mecanografiaOberta: false,
                mecaMaxLevel: 0,
                botigaOberta: true,
                tasquesPassades: this.getDefaultTasquesPassadesForClass('AD'),
                optionalPassades: this.getDefaultOptionalPassadesForClass('AD')
            }
        };
        localStorage.setItem('rdr_class_config', JSON.stringify(initialConfig));
        return initialConfig;
    }

    saveClassConfig() {
        localStorage.setItem('rdr_class_config', JSON.stringify(this.classConfig));
    }

    // Gestió de les 28 tasques curriculars que ja han passat (data d'Aules finalitzada)
    loadTasquesPassades() {
        const isV3 = localStorage.getItem('rdr_tasques_passades_v3');
        if (isV3) {
            const saved = localStorage.getItem('rdr_tasques_passades');
            if (saved) {
                try {
                    const parsed = JSON.parse(saved);
                    if (Array.isArray(parsed)) return parsed;
                } catch(e) {}
            }
        }
        // Per defecte: Només les 12 tasques d'Aules del Bloc 1 (B1_A1 a B1_A12) estan passades.
        // El Tour Virtual (B1_R0) i l'Escape Room (B1_FINAL) es fan a la web el primer dia i han d'eixir en BLAU.
        localStorage.setItem('rdr_tasques_passades_v3', 'true');
        const defaultPassades = [
            'B1_A1', 'B1_A2', 'B1_A3', 'B1_A4', 'B1_A5',
            'B1_A6', 'B1_A7', 'B1_A8', 'B1_A9', 'B1_A10', 'B1_A11',
            'B1_A12'
        ];
        localStorage.setItem('rdr_tasques_passades', JSON.stringify(defaultPassades));
        return defaultPassades;
    }

    saveTasquesPassades() {
        localStorage.setItem('rdr_tasques_passades', JSON.stringify(this.tasquesPassades));
    }

    isTascaPassada(tascaId, classeId = null) {
        if (classeId) {
            if (this.classConfig[classeId] && Array.isArray(this.classConfig[classeId].tasquesPassades)) {
                return this.classConfig[classeId].tasquesPassades.includes(tascaId);
            }
            return this.getDefaultTasquesPassadesForClass(classeId).includes(tascaId);
        }
        // Sense classe concreta (p. ex. vista global "Totes les meues classes"): consultar les classes del docent
        const teacherCids = this.isTeacherMode ? this.getTeacherClassIds() : [];
        if (teacherCids.length > 0) {
            return teacherCids.every(cid => this.isTascaPassada(tascaId, cid));
        }
        return this.tasquesPassades.includes(tascaId);
    }

    _resolveTargetClassesForPassades(classeId = null) {
        if (classeId && classeId !== 'TOTES_MEUES') return [classeId];
        const teacherCids = this.isTeacherMode ? this.getTeacherClassIds() : [];
        return teacherCids.length > 0 ? teacherCids : ['BCE', 'FG', 'AD'];
    }

    _ensureClassPassadesConfig(cid) {
        if (!this.classConfig[cid]) {
            this.classConfig[cid] = {
                reptesOberts: ['B1_R0', 'B1_FINAL'],
                mecanografiaOberta: false,
                mecaMaxLevel: 0,
                botigaOberta: true,
                tasquesPassades: this.getDefaultTasquesPassadesForClass(cid),
                optionalPassades: this.getDefaultOptionalPassadesForClass(cid)
            };
        }
        if (!Array.isArray(this.classConfig[cid].tasquesPassades)) {
            this.classConfig[cid].tasquesPassades = this.getDefaultTasquesPassadesForClass(cid);
        }
        if (!Array.isArray(this.classConfig[cid].optionalPassades)) {
            this.classConfig[cid].optionalPassades = this.getDefaultOptionalPassadesForClass(cid);
        }
        return this.classConfig[cid];
    }

    toggleTascaPassada(tascaId, classeId = null) {
        const targets = this._resolveTargetClassesForPassades(classeId);
        const currentlyPassed = targets.every(cid => this.isTascaPassada(tascaId, cid));
        targets.forEach(cid => {
            const cfg = this._ensureClassPassadesConfig(cid);
            const list = cfg.tasquesPassades;
            const idx = list.indexOf(tascaId);
            if (currentlyPassed) {
                if (idx >= 0) list.splice(idx, 1);
            } else {
                if (idx === -1) list.push(tascaId);
            }
            this.syncClassExtraToCloud(cid);
        });
        this.saveClassConfig();
        this.notify();
    }

    setBlocTasquesPassades(blocCurt, passat = true, classeId = null, includeWeb = false) {
        let blocTaskIds = CURRICULAR_TASKS.filter(t => t.blocCurt === blocCurt).map(t => t.id);
        if (blocCurt === 'B1' && !includeWeb) {
            // A B1, per defecte només les 12 tasques d'Aules (el Tour i l'Escape Room són propis de la web)
            blocTaskIds = blocTaskIds.filter(id => id !== 'B1_R0' && id !== 'B1_FINAL');
        }
        const targets = this._resolveTargetClassesForPassades(classeId);
        targets.forEach(cid => {
            const cfg = this._ensureClassPassadesConfig(cid);
            const list = cfg.tasquesPassades;
            blocTaskIds.forEach(id => {
                const idx = list.indexOf(id);
                if (passat && idx === -1) list.push(id);
                else if (!passat && idx >= 0) list.splice(idx, 1);
            });
            this.syncClassExtraToCloud(cid);
        });
        this.saveClassConfig();
        this.notify();
    }

    clearTasquesPassades(classeId = null) {
        const targets = this._resolveTargetClassesForPassades(classeId);
        targets.forEach(cid => {
            const cfg = this._ensureClassPassadesConfig(cid);
            cfg.tasquesPassades = [];
            this.syncClassExtraToCloud(cid);
        });
        this.saveClassConfig();
        this.notify();
    }

    resetTasquesPassadesB1Aules(classeId = null) {
        const b1Aules = [
            'B1_A1', 'B1_A2', 'B1_A3', 'B1_A4', 'B1_A5',
            'B1_A6', 'B1_A7', 'B1_A8', 'B1_A9', 'B1_A10', 'B1_A11',
            'B1_A12'
        ];
        const targets = this._resolveTargetClassesForPassades(classeId);
        targets.forEach(cid => {
            const cfg = this._ensureClassPassadesConfig(cid);
            cfg.tasquesPassades = [...b1Aules];
            this.syncClassExtraToCloud(cid);
        });
        this.saveClassConfig();
        this.notify();
    }

    setTasquesPassadesFinsA(tascaId, classeId = null) {
        const allIds = CURRICULAR_TASKS.map(t => t.id);
        const targetIdx = allIds.indexOf(tascaId);
        if (targetIdx === -1) return;

        const newPassed = allIds.slice(0, targetIdx + 1);
        const targets = this._resolveTargetClassesForPassades(classeId);
        targets.forEach(cid => {
            const cfg = this._ensureClassPassadesConfig(cid);
            cfg.tasquesPassades = [...newPassed];
            this.syncClassExtraToCloud(cid);
        });
        this.saveClassConfig();
        this.notify();
    }

    // Gestió d'activitats opcionals passades / fora de termini (p. ex. OPT_B1_JOC del Bloc 1)
    loadOptionalPassades() {
        if (localStorage.getItem('rdr_optional_passades_v1')) {
            const saved = localStorage.getItem('rdr_optional_passades');
            if (saved) {
                try {
                    const parsed = JSON.parse(saved);
                    if (Array.isArray(parsed)) return parsed;
                } catch (e) {}
            }
        }
        const defaults = OPTIONAL_TASKS.filter(t => t.passadaPerDefecte).map(t => t.id);
        localStorage.setItem('rdr_optional_passades_v1', 'true');
        localStorage.setItem('rdr_optional_passades', JSON.stringify(defaults));
        return defaults;
    }

    saveOptionalPassades() {
        localStorage.setItem('rdr_optional_passades', JSON.stringify(this.optionalPassades || []));
    }

    isOptionalTaskPassada(optId, classeId = null) {
        if (classeId) {
            if (this.classConfig[classeId] && Array.isArray(this.classConfig[classeId].optionalPassades)) {
                return this.classConfig[classeId].optionalPassades.includes(optId);
            }
            return this.getDefaultOptionalPassadesForClass(classeId).includes(optId);
        }
        const teacherCids = this.isTeacherMode ? this.getTeacherClassIds() : [];
        if (teacherCids.length > 0) {
            return teacherCids.every(cid => this.isOptionalTaskPassada(optId, cid));
        }
        return (this.optionalPassades || []).includes(optId);
    }

    toggleOptionalTaskPassada(optId, classeId = null) {
        const targets = this._resolveTargetClassesForPassades(classeId);
        const currentlyPassed = targets.every(cid => this.isOptionalTaskPassada(optId, cid));
        targets.forEach(cid => {
            const cfg = this._ensureClassPassadesConfig(cid);
            const list = cfg.optionalPassades;
            const idx = list.indexOf(optId);
            if (currentlyPassed) {
                if (idx >= 0) list.splice(idx, 1);
            } else {
                if (idx === -1) list.push(optId);
            }
            this.syncClassExtraToCloud(cid);
        });
        this.saveClassConfig();
        this.notify();
    }

    // Calcula l'estat de totes les activitats opcionals d'un alumne (Joc de Programació B1 + 5 Blocs de Mecanografia)
    getStudentOptionalTasksProgress(student) {
        const badges = student ? this.getStudentBadges(student.id) : [];
        const recs = (student && student.mecaStats && student.mecaStats.records) ? student.mecaStats.records : {};
        const classeId = student ? student.classeId : null;
        const maxMecaLvl = classeId ? this.getClassMecaMaxLevel(classeId) : this.getMecaMaxUnlockedLevel();

        const items = OPTIONAL_TASKS.map(opt => {
            if (opt.tipus === 'insignia') {
                const isDone = badges.includes(opt.badgeId);
                const isPast = this.isOptionalTaskPassada(opt.id, classeId);
                let status = 'available'; // 'done' | 'closed' | 'available'
                if (isDone) status = 'done';
                else if (isPast) status = 'closed';
                return {
                    ...opt,
                    isDone,
                    isPast,
                    doneLessons: isDone ? 1 : 0,
                    totalLessons: 1,
                    status
                };
            }

            // Bloc del Gimnàs de Mecanografia (5 lliçons)
            const [from, to] = opt.mecaRang || [1, 5];
            const totalLessons = (to - from) + 1;
            let doneLessons = 0;
            for (let n = from; n <= to; n++) {
                const r = recs[`mec-${n}`];
                if (r && (r.completions || 0) > 0) doneLessons++;
            }
            const isDone = doneLessons >= totalLessons;
            const isBlocOpen = maxMecaLvl >= from;
            let status = 'locked'; // 'done' | 'in_progress' | 'available' | 'locked'
            if (isDone) status = 'done';
            else if (doneLessons > 0) status = 'in_progress';
            else if (isBlocOpen) status = 'available';
            else status = 'locked';

            return {
                ...opt,
                isDone,
                isPast: false,
                isBlocOpen,
                doneLessons,
                totalLessons,
                status
            };
        });

        const doneCount = items.filter(i => i.status === 'done').length;
        const inProgressCount = items.filter(i => i.status === 'in_progress').length;
        const closedCount = items.filter(i => i.status === 'closed').length;
        const availableCount = items.filter(i => i.status === 'available').length;
        const lockedCount = items.filter(i => i.status === 'locked').length;
        const totalCount = items.length;
        const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

        return {
            items,
            doneCount,
            inProgressCount,
            closedCount,
            availableCount,
            lockedCount,
            totalCount,
            pct
        };
    }

    restoreSession() {
        // Si Supabase està actiu, exigir un token de sessió vàlid (es revalida en syncWithCloud)
        if (supabaseManager.isCloudActive && !supabaseManager.authToken) {
            localStorage.removeItem('rdr_session_student');
            localStorage.removeItem('rdr_session_teacher');
            return;
        }
        const savedTeacher = localStorage.getItem('rdr_session_teacher');
        if (savedTeacher && (!supabaseManager.isCloudActive || supabaseManager.authRole === 'teacher')) {
            try {
                const t = JSON.parse(savedTeacher);
                if (t && t.id) {
                    const found = this.teachers.find(th => th.id === t.id || th.username === t.username) || t;
                    this.currentTeacher = found;
                    this.isTeacherMode = true;
                    this.currentStudent = null;
                    localStorage.removeItem('rdr_session_student');
                    return;
                }
            } catch(e) {}
        }
        const savedStudent = localStorage.getItem('rdr_session_student');
        if (savedStudent && (!supabaseManager.isCloudActive || supabaseManager.authRole === 'student')) {
            try {
                const s = JSON.parse(savedStudent);
                if (s && s.id) {
                    const found = this.students.find(st => st.id === s.id || (st.nia && s.nia && st.nia === s.nia)) || s;
                    this.currentStudent = found;
                    this.checkAndAwardLevelCoins(this.currentStudent);
                }
            } catch(e) {}
        }
    }

    async syncWithCloud() {
        if (!supabaseManager.isCloudActive) return;
        try {
            // 1. Validar sessió activa al servidor abans de carregar dades protegides
            if (supabaseManager.authToken) {
                const validation = await supabaseManager.validateSession();
                if (!validation.ok && !validation.networkError) {
                    // Sessió caducada o revocada: netejar estat local i tornar al Login Gate
                    this.currentStudent = null;
                    this.currentTeacher = null;
                    this.isTeacherMode = false;
                    this.previewStudent = null;
                    this.students = [];
                    localStorage.removeItem('rdr_session_student');
                    localStorage.removeItem('rdr_session_teacher');
                    localStorage.removeItem('rdr_students');
                    localStorage.removeItem('rdr_teachers');
                    this.notify();
                    return;
                } else if (validation.ok && validation.role === 'teacher' && validation.professor) {
                    this.currentTeacher = validation.professor;
                    this.isTeacherMode = true;
                    this.currentStudent = null;
                    localStorage.setItem('rdr_session_teacher', JSON.stringify(validation.professor));
                } else if (validation.ok && validation.role === 'student' && validation.alumne && !this.previewStudent) {
                    this.currentStudent = validation.alumne;
                    this.isTeacherMode = false;
                    this.currentTeacher = null;
                    localStorage.setItem('rdr_session_student', JSON.stringify(validation.alumne));
                }
            }

            // 2. Dades protegides (només si hi ha sessió vàlida)
            if (supabaseManager.authToken && supabaseManager.authRole === 'teacher') {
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
            }

            if (supabaseManager.authToken) {
                const cloudStudents = await supabaseManager.getAlumnes();
                if (Array.isArray(cloudStudents) && cloudStudents.length > 0) {
                    this.students = cloudStudents.filter(s => !s.isVirtualDemo && s.id !== VIRTUAL_DEMO_STUDENT.id);
                    this.syncOfficialBadges();
                    this.saveStudents();
                    // Actualitzar sessió activa d'alumne si n'hi ha (excepte simulació virtual)
                    if (this.currentStudent && !this.currentStudent.isVirtualDemo) {
                        const updatedIdx = this.students.findIndex(st =>
                            st.id === this.currentStudent.id ||
                            (st.nia && this.currentStudent.nia && st.nia === this.currentStudent.nia)
                        );
                        if (updatedIdx >= 0) {
                            const cloudSelf = this.students[updatedIdx];
                            // Evitar sobreescriure un rècord acabat de guardar localment mentre Supabase processa l'upsert
                            const recentlySavedLocal = this._lastLocalStudentSaveAt && (Date.now() - this._lastLocalStudentSaveAt) < 5000;
                            if (recentlySavedLocal && (this.currentStudent.punts || 0) >= (cloudSelf.punts || 0)) {
                                this.students[updatedIdx] = { ...this.currentStudent };
                            } else {
                                this.currentStudent = cloudSelf;
                                if (!this.previewStudent) {
                                    localStorage.setItem('rdr_session_student', JSON.stringify(cloudSelf));
                                }
                            }
                        }
                    }
                }
            }

            // 3. Dades públiques de configuració i catàlegs
            const cloudConfig = await supabaseManager.getConfiguracioAula();
            if (cloudConfig) {
                this.mergeCloudClassConfig(cloudConfig);
                const refClasse = (this.currentStudent && this.currentStudent.classeId) || 'BCE';
                if (this.classConfig[refClasse] && typeof this.classConfig[refClasse].mecaMaxLevel === 'number') {
                    this.mecaMaxUnlockedLevel = this.classConfig[refClasse].mecaMaxLevel;
                    localStorage.setItem('rdr_meca_max_level', this.mecaMaxUnlockedLevel.toString());
                }
            }

            if (supabaseManager.authToken) {
                const [cloudProgress, cloudTasques, cloudAdquirits] = await Promise.all([
                    supabaseManager.getProgresReptes(),
                    supabaseManager.getTasquesEntregades(),
                    supabaseManager.getBeneficisAdquirits()
                ]);
                if (cloudProgress) {
                    this.progress = { ...this.progress, ...cloudProgress };
                    this.saveProgress();
                }
                if (cloudTasques) {
                    this.tasquesEntregades = cloudTasques;
                    this.saveTasquesEntregades();
                }
                if (Array.isArray(cloudAdquirits)) {
                    this.beneficisAdquirits = cloudAdquirits;
                    this.saveBeneficisAdquirits();
                }
            }

            const cloudBeneficis = await supabaseManager.getBeneficisCataleg();
            if (Array.isArray(cloudBeneficis) && cloudBeneficis.length > 0) {
                this.beneficisCataleg = cloudBeneficis;
                localStorage.setItem('rdr_beneficis_cataleg', JSON.stringify(cloudBeneficis));
            }

            const cloudInsignies = await supabaseManager.getInsigniesCataleg();
            if (Array.isArray(cloudInsignies) && cloudInsignies.length > 0) {
                this.inactiveBadges = cloudInsignies
                    .filter(b => b.activa === false)
                    .map(b => b.id);
                this.saveInactiveBadges();
            }

            // Només el professorat sincronitza el catàleg oficial d'insígnies cap a Supabase
            if (supabaseManager.authRole === 'teacher') {
                await supabaseManager.syncCatalegInsignies(INSIGNIES);
            }

            this.notify();
            if (this.isTeacherMode && !this.previewStudent) {
                window.dispatchEvent(new CustomEvent('check-teacher-purchases'));
            }
        } catch(e) {
            console.warn('Error sincronitzant amb el núvol:', e);
        }
    }

    // Comprovació ràpida de noves compres a la Tenda per a notificar al professorat en temps real
    async pollTeacherPurchases() {
        if (!supabaseManager.isCloudActive || !this.isTeacherMode || this.previewStudent) return false;
        if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return false;
        try {
            const cloudAdquirits = await supabaseManager.getBeneficisAdquirits();
            if (Array.isArray(cloudAdquirits)) {
                const prevJson = JSON.stringify((this.beneficisAdquirits || []).map(b => `${b.id}:${b.estat}`));
                const nextJson = JSON.stringify(cloudAdquirits.map(b => `${b.id}:${b.estat}`));
                this.beneficisAdquirits = cloudAdquirits;
                this.saveBeneficisAdquirits();
                if (prevJson !== nextJson) {
                    const cloudStudents = await supabaseManager.getAlumnes();
                    if (Array.isArray(cloudStudents) && cloudStudents.length > 0) {
                        this.students = cloudStudents.filter(s => !s.isVirtualDemo && s.id !== VIRTUAL_DEMO_STUDENT.id);
                        this.syncOfficialBadges();
                        this.saveStudents();
                    }
                    this.notify();
                }
                window.dispatchEvent(new CustomEvent('check-teacher-purchases'));
                return true;
            }
        } catch(e) {
            console.warn('Error comprovant noves compres de la tenda:', e);
        }
        return false;
    }

    // Refresc ràpid d'alumnes i configuració d'aula des de Supabase (per a rànquings en directe)
    async refreshStudentsFromCloud(force = false) {
        if (!supabaseManager.isCloudActive) return false;
        const now = Date.now();
        if (!force && this._lastStudentsRefresh && (now - this._lastStudentsRefresh) < 3000) {
            return false;
        }
        if (this._isRefreshingStudents) return false;
        this._isRefreshingStudents = true;
        this._lastStudentsRefresh = now;
        try {
            const [cloudStudents, cloudConfig, cloudProgress, cloudAdquirits] = await Promise.all([
                supabaseManager.getAlumnes(),
                supabaseManager.getConfiguracioAula(),
                supabaseManager.getProgresReptes(),
                supabaseManager.getBeneficisAdquirits()
            ]);
            let changed = false;
            if (Array.isArray(cloudStudents) && cloudStudents.length > 0) {
                const filtered = cloudStudents.filter(s => !s.isVirtualDemo && s.id !== VIRTUAL_DEMO_STUDENT.id);
                this.students = filtered;
                this.syncOfficialBadges();
                this.saveStudents();
                if (this.currentStudent && !this.currentStudent.isVirtualDemo) {
                    const updatedIdx = this.students.findIndex(st =>
                        st.id === this.currentStudent.id ||
                        (st.nia && this.currentStudent.nia && st.nia === this.currentStudent.nia)
                    );
                    if (updatedIdx >= 0) {
                        const cloudSelf = this.students[updatedIdx];
                        // Evitar sobreescriure un rècord acabat de guardar localment mentre Supabase processa l'upsert
                        const recentlySavedLocal = this._lastLocalStudentSaveAt && (Date.now() - this._lastLocalStudentSaveAt) < 5000;
                        if (recentlySavedLocal && (this.currentStudent.punts || 0) >= (cloudSelf.punts || 0)) {
                            this.students[updatedIdx] = { ...this.currentStudent };
                        } else {
                            this.currentStudent = cloudSelf;
                            if (!this.previewStudent) {
                                localStorage.setItem('rdr_session_student', JSON.stringify(cloudSelf));
                            }
                        }
                    }
                }
                changed = true;
            }
            if (cloudConfig) {
                this.mergeCloudClassConfig(cloudConfig);
                const refClasse = (this.previewStudent && this.previewStudent.classeId) ||
                    (this.currentStudent && this.currentStudent.classeId) || 'BCE';
                if (this.classConfig[refClasse] && typeof this.classConfig[refClasse].mecaMaxLevel === 'number') {
                    this.mecaMaxUnlockedLevel = this.classConfig[refClasse].mecaMaxLevel;
                    localStorage.setItem('rdr_meca_max_level', this.mecaMaxUnlockedLevel.toString());
                }
                changed = true;
            }
            if (cloudProgress) {
                this.progress = { ...this.progress, ...cloudProgress };
                this.saveProgress();
                changed = true;
            }
            if (Array.isArray(cloudAdquirits)) {
                this.beneficisAdquirits = cloudAdquirits;
                this.saveBeneficisAdquirits();
                changed = true;
                if (this.isTeacherMode && !this.previewStudent) {
                    window.dispatchEvent(new CustomEvent('check-teacher-purchases'));
                }
            }
            return changed;
        } catch(e) {
            console.warn('Error refrescant alumnes des del núvol:', e);
            return false;
        } finally {
            this._isRefreshingStudents = false;
        }
    }

    // -------------------------------------------------------------------------
    // SINCRONITZACIÓ AUTOMÀTICA EN VIU I DETECCIÓ DE NOVES VERSIONS DE LA WEB
    // -------------------------------------------------------------------------
    getLoadedAppVersion() {
        if (typeof document === 'undefined') return null;
        try {
            const scripts = Array.from(document.querySelectorAll('script[src]'));
            for (const s of scripts) {
                const src = s.getAttribute('src') || '';
                const m = src.match(/bundle\.js\?v=([^&"'\s]+)/i);
                if (m && m[1]) return m[1];
            }
        } catch(e) {}
        return null;
    }

    _isUserBusyForUiRefresh() {
        if (typeof document === 'undefined') return false;
        // 1. Escrivint activament dins del Gimnàs de Mecanografia
        if (typeof window !== 'undefined' && typeof window.__isMecaTypingActive === 'function' && window.__isMecaTypingActive()) {
            return true;
        }
        // 2. Modal obert (no interrompre formularis ni celebracions)
        const mc = document.getElementById('modal-container');
        if (mc && mc.children && mc.children.length > 0) {
            return true;
        }
        // 3. Usuari enfocant un camp d'entrada o selector
        const activeEl = document.activeElement;
        if (activeEl && activeEl.id !== 'hidden-typing-input' && ['INPUT', 'TEXTAREA', 'SELECT'].includes(activeEl.tagName)) {
            return true;
        }
        return false;
    }

    _computeLiveSnapshot() {
        const stu = this.currentStudent;
        const refClasse = (this.previewStudent && this.previewStudent.classeId) ||
            (stu && stu.classeId) || 'BCE';
        const cfg = (this.classConfig && this.classConfig[refClasse]) ? this.classConfig[refClasse] : null;
        const selfProgress = (stu && this.progress && this.progress[stu.id]) ? this.progress[stu.id] : null;
        const viewNeedsPeers = ['ranquing', 'mecanografia', 'vitrina', 'admin'].includes(this.currentView);

        return JSON.stringify({
            self: stu ? {
                id: stu.id,
                alies: stu.alies,
                avatar: stu.avatar,
                punts: stu.punts || 0,
                monedes: stu.monedes || 0,
                insignies: Array.isArray(stu.insignies) ? stu.insignies : [],
                destacada: stu.insigniaDestacada || null,
                vip: stu.titolVip || null,
                conv: stu.convivencia || null,
                meca: stu.mecaStats || null
            } : null,
            cfg: cfg ? {
                r: cfg.reptesOberts || [],
                m: cfg.mecaMaxLevel || 0,
                b: !!cfg.botigaOberta,
                tp: cfg.tasquesPassades || [],
                op: cfg.optionalPassades || []
            } : null,
            prog: selfProgress,
            inact: this.inactiveBadges || [],
            adq: (this.beneficisAdquirits || []).map(x => `${x.id}:${x.estat}`),
            peers: viewNeedsPeers
                ? (this.students || []).map(s => `${s.id}:${s.punts || 0}:${s.monedes || 0}:${(s.insignies || []).length}:${s.mecaStats?.maxLevel || 0}`)
                : null
        });
    }

    _showLiveToast(message, tone = 'info') {
        if (typeof document === 'undefined' || !document.body) return;
        const existing = document.getElementById('rdr-live-toast');
        if (existing) existing.remove();
        const toast = document.createElement('div');
        toast.id = 'rdr-live-toast';
        const colors = tone === 'emerald'
            ? 'bg-emerald-950/95 border-emerald-400/70 text-emerald-100'
            : 'bg-blue-950/95 border-cyan-400/70 text-cyan-100';
        toast.className = `fixed bottom-4 right-4 z-50 px-4 py-2.5 rounded-2xl border shadow-2xl text-xs font-extrabold flex items-center gap-2 backdrop-blur-md animate-fade-in ${colors}`;
        toast.textContent = message;
        document.body.appendChild(toast);
        setTimeout(() => {
            if (toast.parentNode) toast.remove();
        }, 4500);
    }

    _showUpdateAvailableBanner() {
        if (typeof document === 'undefined' || !document.body) return;
        if (document.getElementById('rdr-app-update-banner')) return;
        const banner = document.createElement('div');
        banner.id = 'rdr-app-update-banner';
        banner.className = 'fixed bottom-4 left-1/2 -translate-x-1/2 z-50 px-4 py-3 rounded-2xl bg-gradient-to-r from-indigo-950 via-blue-950 to-slate-900 border-2 border-cyan-400/80 text-white shadow-2xl flex items-center gap-3 text-xs font-bold backdrop-blur-md max-w-[92vw]';
        banner.innerHTML = `
            <span class="text-base shrink-0">✨</span>
            <span>Hi ha una nova versió de la plataforma amb noves tasques o millores!</span>
            <button type="button" id="btn-rdr-reload-now" class="px-3 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black whitespace-nowrap cursor-pointer transition">
                🔄 Actualitzar ara
            </button>
        `;
        document.body.appendChild(banner);
        document.getElementById('btn-rdr-reload-now')?.addEventListener('click', () => {
            window.location.reload();
        });
    }

    async checkForAppUpdate(force = false) {
        if (typeof window === 'undefined' || typeof fetch !== 'function') return false;
        if (!window.location || window.location.protocol === 'file:') return false;
        if (typeof navigator !== 'undefined' && navigator.onLine === false) return false;

        const loadedVersion = this.getLoadedAppVersion();
        if (!loadedVersion) return false;

        const now = Date.now();
        if (!force && this._lastVersionCheckAt && (now - this._lastVersionCheckAt) < 60000) {
            return false;
        }
        this._lastVersionCheckAt = now;

        try {
            const resp = await fetch(`index.html?_vchk=${now}`, { cache: 'no-store' });
            if (!resp.ok) return false;
            const html = await resp.text();
            const match = html.match(/bundle\.js\?v=([^&"'\s]+)/i);
            const remoteVersion = match && match[1] ? match[1] : null;
            if (remoteVersion && remoteVersion !== loadedVersion) {
                this._updateAvailableVersion = remoteVersion;
                const isBusy = this._isUserBusyForUiRefresh() || this.currentView === 'repte';
                if (!isBusy) {
                    this._showLiveToast('🔄 Nova versió disponible! Actualitzant la plataforma...', 'info');
                    setTimeout(() => {
                        try { window.location.reload(); } catch(e) {}
                    }, 900);
                } else {
                    this._reloadOnNextSafeNavigation = true;
                    this._showUpdateAvailableBanner();
                }
                return true;
            }
        } catch(e) {
            // Silenciós si no hi ha xarxa o servei temporalment inaccessible
        }
        return false;
    }

    async refreshLiveStateFromCloud({ force = false, source = 'poll' } = {}) {
        if (!supabaseManager.isCloudActive) return false;
        if (this.isPreviewSimulation()) return false;
        if (!this.isAuthenticated()) return false;
        if (typeof navigator !== 'undefined' && navigator.onLine === false) return false;

        const now = Date.now();
        const minGap = force ? 1500 : 4000;
        if (this._lastLiveSyncAt && (now - this._lastLiveSyncAt) < minGap) {
            return false;
        }
        if (this._isLiveSyncing) return false;
        this._isLiveSyncing = true;
        this._lastLiveSyncAt = now;

        try {
            const wasHiddenLong = this._lastHiddenAt && (now - this._lastHiddenAt) > 300000; // > 5 min
            if ((source === 'visibility' && wasHiddenLong) || source === 'session_check') {
                this._lastHiddenAt = null;
                if (supabaseManager.authToken) {
                    const validation = await supabaseManager.validateSession();
                    if (!validation.ok && !validation.networkError) {
                        this.currentStudent = null;
                        this.currentTeacher = null;
                        this.isTeacherMode = false;
                        this.previewStudent = null;
                        this.students = [];
                        localStorage.removeItem('rdr_session_student');
                        localStorage.removeItem('rdr_session_teacher');
                        localStorage.removeItem('rdr_students');
                        localStorage.removeItem('rdr_teachers');
                        this.notify();
                        return true;
                    }
                }
            }

            const prevSnapshot = this._computeLiveSnapshot();
            const prevMecaLevel = this.getMecaMaxUnlockedLevel();
            const prevStudentBadgesCount = (this.currentStudent && Array.isArray(this.currentStudent.insignies))
                ? this.currentStudent.insignies.length
                : 0;
            const prevStudentCoins = this.currentStudent ? (this.currentStudent.monedes || 0) : 0;

            const shouldFetchCatalogs = force || source === 'visibility' || ((this._liveSyncTicks || 0) % 4 === 0);
            this._liveSyncTicks = (this._liveSyncTicks || 0) + 1;

            const [cloudStudents, cloudConfig, cloudProgress, cloudAdquirits, cloudInsignies, cloudBeneficis] = await Promise.all([
                supabaseManager.getAlumnes(),
                supabaseManager.getConfiguracioAula(),
                supabaseManager.getProgresReptes(),
                supabaseManager.getBeneficisAdquirits(),
                shouldFetchCatalogs ? supabaseManager.getInsigniesCataleg() : Promise.resolve(null),
                shouldFetchCatalogs ? supabaseManager.getBeneficisCataleg() : Promise.resolve(null)
            ]);

            // Si la sessió ha caducat al servidor (p. ex. pestanya oberta dies/setmanes), validar-la explícitament
            if ((!Array.isArray(cloudStudents) || cloudStudents.length === 0) && supabaseManager.authToken) {
                const validation = await supabaseManager.validateSession();
                if (!validation.ok && !validation.networkError) {
                    this.currentStudent = null;
                    this.currentTeacher = null;
                    this.isTeacherMode = false;
                    this.previewStudent = null;
                    this.students = [];
                    localStorage.removeItem('rdr_session_student');
                    localStorage.removeItem('rdr_session_teacher');
                    localStorage.removeItem('rdr_students');
                    localStorage.removeItem('rdr_teachers');
                    this.notify();
                    return true;
                }
            }

            if (Array.isArray(cloudStudents) && cloudStudents.length > 0) {
                const filtered = cloudStudents.filter(s => !s.isVirtualDemo && s.id !== VIRTUAL_DEMO_STUDENT.id);
                this.students = filtered;
                this.syncOfficialBadges();
                this.saveStudents();
                if (this.currentStudent && !this.currentStudent.isVirtualDemo) {
                    const updatedIdx = this.students.findIndex(st =>
                        st.id === this.currentStudent.id ||
                        (st.nia && this.currentStudent.nia && st.nia === this.currentStudent.nia)
                    );
                    if (updatedIdx >= 0) {
                        const cloudSelf = this.students[updatedIdx];
                        const recentlySavedLocal = this._lastLocalStudentSaveAt && (Date.now() - this._lastLocalStudentSaveAt) < 5000;
                        if (recentlySavedLocal && (this.currentStudent.punts || 0) >= (cloudSelf.punts || 0)) {
                            this.students[updatedIdx] = { ...this.currentStudent };
                        } else {
                            this.currentStudent = cloudSelf;
                            if (!this.previewStudent) {
                                localStorage.setItem('rdr_session_student', JSON.stringify(cloudSelf));
                            }
                        }
                    }
                }
            }

            if (cloudConfig) {
                this.mergeCloudClassConfig(cloudConfig);
                const refClasse = (this.previewStudent && this.previewStudent.classeId) ||
                    (this.currentStudent && this.currentStudent.classeId) || 'BCE';
                if (this.classConfig[refClasse] && typeof this.classConfig[refClasse].mecaMaxLevel === 'number') {
                    this.mecaMaxUnlockedLevel = this.classConfig[refClasse].mecaMaxLevel;
                    localStorage.setItem('rdr_meca_max_level', this.mecaMaxUnlockedLevel.toString());
                }
            }

            if (cloudProgress) {
                this.progress = { ...this.progress, ...cloudProgress };
                this.saveProgress();
            }

            if (Array.isArray(cloudAdquirits)) {
                const prevAdqJson = JSON.stringify((this.beneficisAdquirits || []).map(b => `${b.id}:${b.estat}`));
                const nextAdqJson = JSON.stringify(cloudAdquirits.map(b => `${b.id}:${b.estat}`));
                this.beneficisAdquirits = cloudAdquirits;
                this.saveBeneficisAdquirits();
                if (prevAdqJson !== nextAdqJson && this.isTeacherMode && !this.previewStudent) {
                    window.dispatchEvent(new CustomEvent('check-teacher-purchases'));
                }
            }

            if (Array.isArray(cloudInsignies) && cloudInsignies.length > 0) {
                this.inactiveBadges = cloudInsignies
                    .filter(b => b.activa === false)
                    .map(b => b.id);
                this.saveInactiveBadges();
            }

            if (Array.isArray(cloudBeneficis) && cloudBeneficis.length > 0) {
                this.beneficisCataleg = cloudBeneficis;
                localStorage.setItem('rdr_beneficis_cataleg', JSON.stringify(cloudBeneficis));
            }

            const afterSnapshot = this._computeLiveSnapshot();
            if (afterSnapshot === prevSnapshot) {
                return false;
            }

            const newMecaLevel = this.getMecaMaxUnlockedLevel();
            const isMecaUnlockedMore = !this.isTeacherMode && newMecaLevel > prevMecaLevel;
            const isInsideClosedRepte = this.currentView === 'repte' && this.activeRepteId && !this.isRepteUnlocked(this.activeRepteId);
            const isTeacherAdminPoll = this.isTeacherMode && !this.previewStudent && this.currentView === 'admin' && source === 'poll';
            const isBusy = this._isUserBusyForUiRefresh() || (this.currentView === 'repte' && !isInsideClosedRepte) || isTeacherAdminPoll;

            if (isBusy) {
                this._pendingUiRefresh = true;
                if (typeof window !== 'undefined' && typeof window.__renderNavbarOnly === 'function') {
                    window.__renderNavbarOnly();
                }
                if (isMecaUnlockedMore && this.currentView === 'mecanografia') {
                    this._showLiveToast(`🔓 Noves lliçons de mecanografia obertes (fins a la ${newMecaLevel})!`, 'emerald');
                }
            } else {
                this._pendingUiRefresh = false;
                this.notify();
                if (isMecaUnlockedMore && this.currentView === 'mecanografia') {
                    this._showLiveToast(`🔓 S'ha obert fins a la lliçó ${newMecaLevel} de mecanografia!`, 'emerald');
                }
                // Si el professor ha atorgat una nova insígnia o CiberCoin a l'alumne en directe, mostrar notificació
                if (this.currentStudent && !this.isTeacherMode && !this.previewStudent) {
                    const newBadgesCount = Array.isArray(this.currentStudent.insignies) ? this.currentStudent.insignies.length : 0;
                    const newCoins = this.currentStudent.monedes || 0;
                    if (newBadgesCount > prevStudentBadgesCount && ['dashboard', 'vitrina', 'tenda', 'ranquing'].includes(this.currentView)) {
                        setTimeout(() => {
                            window.dispatchEvent(new CustomEvent('check-student-news', { detail: { student: this.currentStudent } }));
                        }, 250);
                    } else if (newCoins > prevStudentCoins) {
                        this._showLiveToast(`🪙 Has rebut +${newCoins - prevStudentCoins} CiberCoin!`, 'emerald');
                    }
                }
            }
            return true;
        } catch(e) {
            console.warn('Error en sincronització en viu:', e);
            return false;
        } finally {
            this._isLiveSyncing = false;
        }
    }

    startLiveAutoSync() {
        if (typeof window === 'undefined' || window._rdrLiveAutoSyncStarted) return;
        window._rdrLiveAutoSyncStarted = true;

        // 1. Sondeig periòdic intel·ligent cada 15 segons mentre la pestanya estiga visible
        window._rdrLivePollTimer = setInterval(() => {
            if (typeof document !== 'undefined' && document.visibilityState !== 'visible') return;
            if (!this.isAuthenticated() || this.isPreviewSimulation()) return;
            this.refreshLiveStateFromCloud({ source: 'poll' });
            // Comprovar cada ~2 minuts si s'ha publicat una nova versió de la web
            this._versionPollCounter = (this._versionPollCounter || 0) + 1;
            if (this._versionPollCounter % 8 === 0) {
                this.checkForAppUpdate(false);
            }
        }, 15000);

        // 2. Refresc immediat en tornar a la pestanya (p. ex. despertar ordinador o canviar de pestanya)
        if (typeof document !== 'undefined') {
            document.addEventListener('visibilitychange', () => {
                if (document.visibilityState === 'hidden') {
                    this._lastHiddenAt = Date.now();
                } else if (document.visibilityState === 'visible') {
                    if (this.isAuthenticated() && !this.isPreviewSimulation()) {
                        this.refreshLiveStateFromCloud({ force: true, source: 'visibility' });
                    }
                    this.checkForAppUpdate(false);
                }
            });
        }

        // 3. Refresc en recuperar el focus de la finestra o la connexió a Internet
        window.addEventListener('focus', () => {
            if (this.isAuthenticated() && !this.isPreviewSimulation()) {
                this.refreshLiveStateFromCloud({ source: 'focus' });
            }
        });

        window.addEventListener('online', () => {
            if (this.isAuthenticated() && !this.isPreviewSimulation()) {
                this.refreshLiveStateFromCloud({ force: true, source: 'online' });
            }
            this.checkForAppUpdate(true);
        });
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
        // Si hi havia una nova versió pendent de recarregar en eixir d'un repte/meca, recarregar ara de forma neta
        if (this._reloadOnNextSafeNavigation && view === 'dashboard' && typeof window !== 'undefined' && window.location && window.location.protocol !== 'file:') {
            this._reloadOnNextSafeNavigation = false;
            window.location.reload();
            return;
        }

        const isSameView = (this.currentView === view && this.activeRepteId === repteId);
        if (isSameView && !pushHistory) return;

        this.currentView = view;
        this.activeRepteId = repteId;
        this._pendingUiRefresh = false;
        window.scrollTo({ top: 0, behavior: 'smooth' });

        if (pushHistory) {
            const hash = '#/' + view + (repteId ? '/' + repteId : '');
            if (window.location.hash !== hash) {
                try {
                    this._isNavigatingProgrammatically = true;
                    window.location.hash = hash;
                    setTimeout(() => {
                        this._isNavigatingProgrammatically = false;
                    }, 120);
                } catch(e) {
                    console.warn('Error modificant hash:', e);
                    this._isNavigatingProgrammatically = false;
                }
            }
        }

        this.notify();

        // Sincronització ràpida en segon pla en canviar de pantalla (o en re-clicar la pestanya actual)
        if (this.isAuthenticated() && !this.isPreviewSimulation()) {
            this.refreshLiveStateFromCloud({ force: isSameView, source: 'nav' });
        }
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
            if (this._isNavigatingProgrammatically) {
                this._isNavigatingProgrammatically = false;
                return;
            }
            const { view, repteId } = parseHash();
            const validViews = ['dashboard', 'repte', 'mecanografia', 'ranquing', 'admin', 'vitrina', 'tenda'];
            if (validViews.includes(view)) {
                this.setView(view, repteId, false);
            } else {
                this.setView('dashboard', null, false);
            }
        });

        // Ruta inicial si hi ha un hash al carregar la pàgina
        const initial = parseHash();
        const validViews = ['dashboard', 'repte', 'mecanografia', 'ranquing', 'admin', 'vitrina', 'tenda'];
        if (initial.view && initial.view !== 'dashboard' && validViews.includes(initial.view)) {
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

    // Autenticació segura d'alumnes al servidor mitjançant NIA i contrasenya
    async loginStudent(nia, password, classeId = null) {
        const cleanNia = (nia || '').toString().trim();
        const cleanPass = (password || '').toString().trim();

        if (!cleanNia) {
            return { ok: false, error: 'Has d\'introduir el teu NIA.' };
        }
        if (!cleanPass) {
            return { ok: false, error: 'Has d\'introduir la teua contrasenya.' };
        }

        if (!supabaseManager.isCloudActive) {
            return { ok: false, error: 'Cal connexió a Internet per a verificar el teu NIA i contrasenya.' };
        }

        const res = await supabaseManager.loginAlumne(cleanNia, cleanPass, classeId);
        if (!res.ok || !res.alumne) {
            return { ok: false, error: res.error || 'NIA o contrasenya incorrectes.' };
        }

        const student = res.alumne;
        const needsOnboarding = !student.onboardingCompletat || !student.alies;
        this.currentStudent = student;
        this.isTeacherMode = false;
        this.currentTeacher = null;
        this.previewStudent = null;
        localStorage.removeItem('rdr_session_teacher');
        localStorage.removeItem('rdr_teachers');
        localStorage.setItem('rdr_session_student', JSON.stringify(student));

        // Carregar rànquing públic, progrés i configuració d'aula ara que la sessió està autenticada
        await this.syncWithCloud();

        sound.playSuccess();
        return { ok: true, student: this.currentStudent || student, needsOnboarding };
    }

    // Compatibilitat amb l'antic mètode de login per PIN
    async loginWithPin(classeId, pin) {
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

        // Atorgar automàticament la insígnia «ESP - Benvingut» (ESP_01, 0 XP, 0 🪙) en completar l'onboarding
        this.currentStudent.insignies = Array.isArray(this.currentStudent.insignies) ? this.currentStudent.insignies : [];
        let grantedWelcomeBadge = false;
        if (!this.currentStudent.insignies.includes('ESP_01')) {
            this.currentStudent.insignies.push('ESP_01');
            grantedWelcomeBadge = true;
        }

        const idx = this.students.findIndex(s => s.id === this.currentStudent.id);
        if (idx >= 0) this.students[idx] = { ...this.currentStudent };

        this.saveStudents();
        localStorage.setItem('rdr_session_student', JSON.stringify(this.currentStudent));
        if (!this.isPreviewSimulation()) {
            supabaseManager.saveAlumne(this.currentStudent);
            if (grantedWelcomeBadge) {
                supabaseManager.saveAlumneInsignia(this.currentStudent.id, 'ESP_01', {
                    origen: 'onboarding',
                    puntsXp: 0,
                    monedes: 0
                });
            }
        }
        sound.playSuccess();
        this.notify();
        return { ok: true, grantedWelcomeBadge };
    }

    // Gestió d'estat de Convivència (columna pròpia `convivencia`, amb fallback per a dades antigues)
    getStudentConvivencia(student) {
        if (!student) return { avisos: {}, destacadaBloquejada: null };
        const c = (student.convivencia && typeof student.convivencia === 'object')
            ? student.convivencia
            : (student.escapeEstat && student.escapeEstat._convivencia ? student.escapeEstat._convivencia : null);
        if (!c) {
            return { avisos: {}, destacadaBloquejada: null };
        }
        return {
            avisos: (c.avisos && typeof c.avisos === 'object') ? c.avisos : {},
            destacadaBloquejada: c.destacadaBloquejada || null
        };
    }

    ensureStudentConvivencia(student) {
        if (!student.convivencia || typeof student.convivencia !== 'object') {
            const legacy = (student.escapeEstat && student.escapeEstat._convivencia && typeof student.escapeEstat._convivencia === 'object')
                ? student.escapeEstat._convivencia
                : null;
            student.convivencia = legacy
                ? { avisos: { ...(legacy.avisos || {}) }, destacadaBloquejada: legacy.destacadaBloquejada || null }
                : { avisos: {}, destacadaBloquejada: null };
        }
        if (student.escapeEstat && student.escapeEstat._convivencia) {
            delete student.escapeEstat._convivencia;
        }
        if (!student.convivencia.avisos || typeof student.convivencia.avisos !== 'object') {
            student.convivencia.avisos = {};
        }
        return student.convivencia;
    }

    getPenaltyWarningsCount(student, badgeId) {
        const conv = this.getStudentConvivencia(student);
        return Math.max(0, parseInt(conv.avisos[badgeId] || 0, 10) || 0);
    }

    getActiveForcedPenaltyBadge(student) {
        if (!student) return null;
        const conv = this.getStudentConvivencia(student);
        const lock = conv.destacadaBloquejada;
        if (!lock || !lock.badgeId) return null;
        const badge = INSIGNIES.find(b => b.id === lock.badgeId);
        if (!badge) return null;
        if (!Array.isArray(student.insignies) || !student.insignies.includes(lock.badgeId)) {
            return null;
        }
        if (lock.permanent) {
            return {
                badgeId: lock.badgeId,
                badge,
                permanent: true,
                fins: null,
                diesRestants: null,
                textDurada: 'Bloquejada tot el curs'
            };
        }
        if (lock.fins) {
            const msLeft = new Date(lock.fins).getTime() - Date.now();
            if (msLeft > 0) {
                const dies = Math.ceil(msLeft / 86400000);
                const d = new Date(lock.fins);
                const dataStr = d.toLocaleDateString('ca-ES', { day: '2-digit', month: '2-digit' });
                return {
                    badgeId: lock.badgeId,
                    badge,
                    permanent: false,
                    fins: lock.fins,
                    diesRestants: dies,
                    textDurada: `Bloquejada ${dies} ${dies === 1 ? 'dia' : 'dies'} (fins al ${dataStr})`
                };
            }
        }
        return null;
    }

    applyForcedPenaltyLock(student, badge) {
        if (!student || !badge || badge.categoria !== 'PENALITZACIO') return;
        const conv = this.ensureStudentConvivencia(student);
        // No rebaixar un bloqueig permanent (El Troll) amb una sanció menor temporal
        if (conv.destacadaBloquejada && conv.destacadaBloquejada.permanent && !badge.bloqueigPermanent) {
            student.insigniaDestacada = conv.destacadaBloquejada.badgeId;
            return;
        }
        if (badge.bloqueigPermanent) {
            conv.destacadaBloquejada = {
                badgeId: badge.id,
                permanent: true,
                fins: null,
                atorgatEl: new Date().toISOString()
            };
        } else {
            const dies = badge.bloqueigDies || 7;
            conv.destacadaBloquejada = {
                badgeId: badge.id,
                permanent: false,
                fins: new Date(Date.now() + dies * 86400000).toISOString(),
                atorgatEl: new Date().toISOString()
            };
        }
        student.insigniaDestacada = badge.id;
    }

    unlockForcedPenaltyBadge(studentId) {
        const student = this.students.find(s => s.id === studentId);
        if (!student) return { ok: false, error: 'Alumne no trobat' };
        const conv = this.ensureStudentConvivencia(student);
        const prevBadgeId = conv.destacadaBloquejada ? conv.destacadaBloquejada.badgeId : null;
        conv.destacadaBloquejada = null;
        if (prevBadgeId && student.insigniaDestacada === prevBadgeId) {
            student.insigniaDestacada = null;
        }
        this.saveStudents();
        supabaseManager.saveAlumne(student);
        this.notify();
        return { ok: true, student };
    }

    // Calcula la suma de punts XP de totes les insígnies assignades a un alumne (incloent avisos progressius sense duplicar al 5/5)
    getStudentBadgePoints(student) {
        if (!student || !Array.isArray(student.insignies)) return 0;
        let total = student.insignies.reduce((sum, bId) => {
            const badge = INSIGNIES.find(b => b.id === bId);
            if (!badge) return sum;
            if (badge.categoria === 'PENALITZACIO' && badge.tipusPenalitzacio === 'progressiva') {
                return sum;
            }
            return sum + (badge.punts || 0);
        }, 0);
        const conv = this.getStudentConvivencia(student);
        INSIGNIES.filter(b => b.categoria === 'PENALITZACIO' && b.tipusPenalitzacio === 'progressiva').forEach(b => {
            const maxA = b.maxAvisos || 5;
            const avisos = Math.max(0, Math.min(maxA, parseInt(conv.avisos[b.id] || 0, 10) || 0));
            if (avisos > 0) {
                total += avisos * (b.puntsPerAvis || -10);
            }
        });
        return total;
    }

    // Obtenir la llista d'insígnies que té un alumne (automàtiques + manuals)
    getStudentBadges(studentId) {
        const student = this.students.find(s => s.id === studentId) || this.currentStudent;
        if (!student) return [];

        const manualBadges = Array.isArray(student.insignies) ? student.insignies : [];

        // Automàtiques per reptes completats a la web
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

        return Array.from(new Set([...manualBadges, ...repteBadges, ...levelBadges]));
    }

    // Destacar una insígnia per a mostrar-la al perfil i navbar (bloquejat si hi ha sanció activa)
    setInsigniaDestacada(badgeId) {
        if (!this.currentStudent) return false;
        const forced = this.getActiveForcedPenaltyBadge(this.currentStudent);
        if (forced) {
            sound.playError();
            return false;
        }
        if (this.currentStudent.insigniaDestacada === badgeId) {
            this.currentStudent.insigniaDestacada = null; // desmarcar si es torna a prémer
        } else {
            this.currentStudent.insigniaDestacada = badgeId;
        }

        if (this.isPreviewSimulation()) {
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

    // -------------------------------------------------------------------------
    // GESTIÓ D'INSÍGNIES ACTIVES / AMAGADES (CATÀLEG)
    // -------------------------------------------------------------------------
    loadInactiveBadges() {
        const isV2 = localStorage.getItem('rdr_inactive_badges_v2');
        if (isV2) {
            try {
                const saved = localStorage.getItem('rdr_inactive_badges');
                if (saved) {
                    const parsed = JSON.parse(saved);
                    if (Array.isArray(parsed)) return parsed;
                }
            } catch (e) {
                console.warn('Error carregant insígnies inactives de localStorage:', e);
            }
        }
        // Per defecte: ESP_08 (Visitant TIC) i ESP_09 (Scratcher) comencen desactivades de moment
        const defaults = ['ESP_08', 'ESP_09'];
        localStorage.setItem('rdr_inactive_badges_v2', 'true');
        localStorage.setItem('rdr_inactive_badges', JSON.stringify(defaults));
        return defaults;
    }

    saveInactiveBadges() {
        try {
            localStorage.setItem('rdr_inactive_badges', JSON.stringify(this.inactiveBadges || []));
        } catch (e) {
            console.warn('Error desant insígnies inactives a localStorage:', e);
        }
    }

    isBadgeActive(badgeId) {
        return !(this.inactiveBadges || []).includes(badgeId);
    }

    getInactiveBadges() {
        return Array.isArray(this.inactiveBadges) ? [...this.inactiveBadges] : [];
    }

    getActiveBadges() {
        const inactives = this.getInactiveBadges();
        return INSIGNIES.filter(b => !inactives.includes(b.id));
    }

    async toggleBadgeActive(badgeId) {
        if (!badgeId) return false;
        this.inactiveBadges = this.inactiveBadges || [];
        const isCurrentlyInactive = this.inactiveBadges.includes(badgeId);
        
        if (isCurrentlyInactive) {
            this.inactiveBadges = this.inactiveBadges.filter(id => id !== badgeId);
        } else {
            this.inactiveBadges.push(badgeId);
        }
        this.saveInactiveBadges();
        
        // Sincronitzar amb Supabase
        const newActiveState = isCurrentlyInactive; // Si era inactiva, ara és activa (true)
        await supabaseManager.updateInsigniaActiva(badgeId, newActiveState);
        
        this.notify();
        return newActiveState;
    }

    // Activar o amagar temporalment un benefici/privilegi de la Tenda (només professorat)
    async toggleBeneficiActiu(beneficiId) {
        if (!beneficiId || !Array.isArray(this.beneficisCataleg)) return { ok: false, cloudOk: false };
        const idx = this.beneficisCataleg.findIndex(b => b.id === beneficiId);
        if (idx === -1) return { ok: false, cloudOk: false };

        const current = this.beneficisCataleg[idx];
        const newActiveState = current.actiu === false ? true : false;
        this.beneficisCataleg[idx] = { ...current, actiu: newActiveState };
        localStorage.setItem('rdr_beneficis_cataleg', JSON.stringify(this.beneficisCataleg));

        let cloudOk = true;
        if (supabaseManager.isCloudActive) {
            cloudOk = await supabaseManager.updateBeneficiActiu(beneficiId, newActiveState);
        }

        this.notify();
        return { ok: true, active: newActiveState, cloudOk };
    }

    // Comprovació automàtica del Trofeu Platí (100% de mèrits actius del curs)
    checkAndAwardPlatinumBadge(student) {
        if (!student || !Array.isArray(student.insignies)) return false;
        
        // Si ja té el trofeu de platí, res a fer
        if (student.insignies.includes('TROFEU_PLATI')) return false;

        // Si el Trofeu Platí està desactivat pel professorat, no atorgar
        if (!this.isBadgeActive('TROFEU_PLATI')) return false;

        const studentBadges = this.getStudentBadges(student.id);

        // 1. Totes les de Bloc actives (10: B1_OK..B5_OK i B1_PRO..B5_PRO)
        const requiredBlocs = INSIGNIES.filter(b => 
            (b.categoria === 'PRO' || b.categoria === 'SUPERAT') && 
            this.isBadgeActive(b.id)
        );
        if (requiredBlocs.length > 0 && !requiredBlocs.every(b => studentBadges.includes(b.id))) {
            return false;
        }

        // 2. Totes les d'activitats i reptes curriculars actives (28: B1 (14), B2 (7), B3 (4), B4 (2), B5 (1))
        const requiredActivitats = INSIGNIES.filter(b => 
            b.categoria === 'ACTIVITAT' && 
            this.isBadgeActive(b.id)
        );
        if (requiredActivitats.length > 0 && !requiredActivitats.every(b => studentBadges.includes(b.id))) {
            return false;
        }

        // 3. Totes les 12 de nivell (N1 a N12 assolit, >= 3300 XP)
        const lvl = getLevelForXP(student.punts || 0);
        if (lvl.nivell < 12) {
            return false;
        }

        // 4. Les especials i de mecanografia que estiguen actives actualment (excloent les inactives)
        const requiredEspecials = INSIGNIES.filter(b => 
            (b.categoria === 'ESPECIAL' || b.categoria === 'MECANOGRAFIA') && 
            this.isBadgeActive(b.id)
        );
        if (requiredEspecials.length > 0 && !requiredEspecials.every(b => studentBadges.includes(b.id))) {
            return false;
        }

        // 5. De les de Kahoot, ha de tindre almenys la Medalla d'Or (KHT_01) si està activa
        if (this.isBadgeActive('KHT_01')) {
            if (!studentBadges.includes('KHT_01')) return false;
        }

        // Totes les condicions s'han complit satisfactòriament! Atorgar el Trofeu Platí!
        console.log(`💎 [TROFEU PLATÍ] L'alumne ${student.nomReal || student.alies} ha assolit el 100% dels mèrits actius! Atorgant Trofeu Platí (100%)...`);
        this.assignManualBadge(student.id, 'TROFEU_PLATI');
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
        if (updates.titolVipText !== undefined) {
            const cleanVip = (updates.titolVipText || '').toString().replace(/[<>\r\n]/g, '').trim().slice(0, 24);
            if (student.escapeEstat && student.escapeEstat._titolVip) {
                delete student.escapeEstat._titolVip;
            }
            if (!cleanVip) {
                student.titolVip = null;
            } else {
                const prev = student.titolVip || {};
                student.titolVip = {
                    text: cleanVip,
                    color: updates.titolVipColor || prev.color || 'amber',
                    icona: updates.titolVipIcona || prev.icona || '👑',
                    updatedAt: new Date().toISOString()
                };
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

    // Canviar contrasenya del professor (verificada i guardada directament al servidor Supabase)
    async changeTeacherPassword(teacherId, currentPassword, newPassword, isAdminOverride = false) {
        const teacher = this.teachers.find(t => t.id === teacherId);
        if (!teacher) return { ok: false, error: 'Compte docent no trobat.' };

        const cleanNew = (newPassword || '').toString().trim();
        if (cleanNew.length < 4) {
            return { ok: false, error: 'La nova contrasenya ha de tindre com a mínim 4 caràcters.' };
        }

        const res = await supabaseManager.saveProfessor({
            id: teacher.id,
            currentPassword: isAdminOverride ? '' : (currentPassword || '').toString().trim(),
            newPassword: cleanNew
        }, 'change_password');
        if (!res.ok) {
            return { ok: false, error: res.error || 'No s\'ha pogut actualitzar la contrasenya.' };
        }
        this.notify();
        return { ok: true, teacher };
    }

    // Crear o actualitzar un compte docent (només admin, verificat al servidor)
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
            rol: rol === 'admin' ? 'admin' : 'professor',
            classes: Array.isArray(classes) && classes.length > 0 ? classes : ['BCE'],
            icon: rol === 'admin' ? '⚙️' : (icon || '👨‍🏫'),
            actiu: true
        };

        const res = await supabaseManager.saveProfessor({ ...profObj, newPassword: cleanPass }, 'upsert');
        if (!res.ok) {
            return { ok: false, error: res.error || 'No s\'ha pogut guardar el compte docent.' };
        }

        if (existing) {
            Object.assign(existing, profObj);
        } else {
            this.teachers.push(profObj);
        }
        this.saveTeachers();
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

        const res = await supabaseManager.saveProfessor({ id: teacherId, actiu: false }, 'deactivate');
        if (!res.ok) {
            return { ok: false, error: res.error || 'No s\'ha pogut desactivar el compte.' };
        }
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
        this.clearActiveTeacherClasseOverride();
        this.currentStudent = null;
        this.isTeacherMode = false;
        this.currentTeacher = null;
        this.previewStudent = null;
        this.students = [];
        localStorage.removeItem('rdr_session_student');
        localStorage.removeItem('rdr_session_teacher');
        localStorage.removeItem('rdr_students');
        localStorage.removeItem('rdr_teachers');
        supabaseManager.logoutSession();
        sound.playClick();
        this.setView('dashboard');
    }

    // Mode Professor (Accés estricte verificat al servidor Supabase mitjançant RPC segura)
    async enterTeacherMode(username, password) {
        const cleanUser = (username || '').toString().trim().toLowerCase();
        const cleanPass = (password || '').toString().trim();

        if (!cleanUser || !cleanPass) {
            sound.playError();
            return { ok: false, error: 'Introdueix el teu usuari i la teua contrasenya.' };
        }

        if (!supabaseManager.isCloudActive) {
            sound.playError();
            return { ok: false, error: 'Cal connexió a Internet per a verificar les credencials docents.' };
        }

        const res = await supabaseManager.loginProfessor(cleanUser, cleanPass);
        if (!res.ok || !res.professor) {
            sound.playError();
            return { ok: false, error: res.error || 'Usuari o contrasenya incorrectes.' };
        }

        const teacher = res.professor;
        this.clearActiveTeacherClasseOverride();
        this.currentTeacher = teacher;
        this.isTeacherMode = true;
        this.teacherSessionNonce = (this.teacherSessionNonce || 0) + 1;
        this.currentStudent = null;
        this.previewStudent = null;
        localStorage.removeItem('rdr_session_student');
        localStorage.setItem('rdr_session_teacher', JSON.stringify(teacher));

        // Carregar immediatament llistat d'alumnat i professorat ara que el token docent és actiu
        await this.syncWithCloud();

        sound.playSuccess();
        this.setView('admin');
        setTimeout(() => this.pollTeacherPurchases(), 400);
        return { ok: true, teacher };
    }

    exitTeacherMode() {
        this.clearActiveTeacherClasseOverride();
        this.currentTeacher = null;
        this.isTeacherMode = false;
        this.previewStudent = null;
        this.savedTeacher = null;
        this.students = [];
        localStorage.removeItem('rdr_session_teacher');
        localStorage.removeItem('rdr_students');
        localStorage.removeItem('rdr_teachers');
        supabaseManager.logoutSession();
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

    // Determina la classe per defecte del professorat segons el dia i l'hora actuals
    // Dilluns -> FG | Dimarts (< 12:00) -> FG, (>= 12:00) -> BCE | Dijous -> BCE | Resta -> BCE
    getDefaultTeacherClasseId(now = new Date()) {
        const teacherClassIds = this.getTeacherClassIds();
        if (!teacherClassIds || teacherClassIds.length === 0) return 'BCE';
        if (teacherClassIds.length === 1) return teacherClassIds[0];

        if (teacherClassIds.includes('BCE') && teacherClassIds.includes('FG')) {
            const day = now.getDay(); // 0=Dg, 1=Dl, 2=Dm, 3=Dc, 4=Dj, 5=Dv, 6=Ds
            const hour = now.getHours();
            if (day === 1) return 'FG';
            if (day === 2) return hour < 12 ? 'FG' : 'BCE';
            if (day === 4) return 'BCE';
            return 'BCE';
        }

        return teacherClassIds[0] || 'BCE';
    }

    // Classe activa sincronitzada del docent a tota la plataforma (arranca per dia/hora i conserva canvis manuals)
    getActiveTeacherClasseId() {
        const teacherClassIds = this.getTeacherClassIds();
        if (this.activeTeacherClasseId && teacherClassIds.includes(this.activeTeacherClasseId)) {
            return this.activeTeacherClasseId;
        }
        const teacherKey = this.currentTeacher?.id || this.currentTeacher?.username || null;
        if (teacherKey && typeof sessionStorage !== 'undefined') {
            try {
                const saved = sessionStorage.getItem(`rdr_active_teacher_classe_${teacherKey}`);
                if (saved && teacherClassIds.includes(saved)) {
                    this.activeTeacherClasseId = saved;
                    return saved;
                }
            } catch (e) {}
        }
        const def = this.getDefaultTeacherClasseId();
        this.activeTeacherClasseId = def;
        return def;
    }

    setActiveTeacherClasseId(classeId) {
        const teacherClassIds = this.getTeacherClassIds();
        if (!classeId || !teacherClassIds.includes(classeId)) return false;
        this.activeTeacherClasseId = classeId;
        const teacherKey = this.currentTeacher?.id || this.currentTeacher?.username || null;
        if (teacherKey && typeof sessionStorage !== 'undefined') {
            try {
                sessionStorage.setItem(`rdr_active_teacher_classe_${teacherKey}`, classeId);
            } catch (e) {}
        }
        return true;
    }

    clearActiveTeacherClasseOverride() {
        this.activeTeacherClasseId = null;
        if (typeof sessionStorage !== 'undefined') {
            try {
                Object.keys(sessionStorage).forEach(k => {
                    if (k.startsWith('rdr_active_teacher_classe_')) {
                        sessionStorage.removeItem(k);
                    }
                });
            } catch (e) {}
        }
    }

    // Retorna el desglossament complet i auditable d'XP d'un alumne (Obligatòries, Web, Mecanografia, Especials, Kahoot, Convivència i per Blocs)
    getStudentPointsBreakdown(student) {
        const emptyBlocs = {
            B1: { aules: 0, web: 0, total: 0 },
            B2: { aules: 0, web: 0, total: 0 },
            B3: { aules: 0, web: 0, total: 0 },
            B4: { aules: 0, web: 0, total: 0 },
            B5: { aules: 0, web: 0, total: 0 }
        };
        if (!student) {
            return {
                obligatories: 0, web: 0, mecanografia: 0, mecaLlicons: 0, mecaInsignies: 0, mecaLliconsCount: 0,
                especials: 0, kahoot: 0, convivencia: 0,
                calculat: 0, guardat: 0, desquadre: 0,
                blocs: emptyBlocs, detalls: [], avisosAuditoria: []
            };
        }

        const uniqueBadges = Array.from(new Set(Array.isArray(student.insignies) ? student.insignies : []));
        const WEB_ONLY_IDS = new Set(['B1_R0', 'B1_FINAL']);
        const blocs = {
            B1: { aules: 0, web: 0, total: 0 },
            B2: { aules: 0, web: 0, total: 0 },
            B3: { aules: 0, web: 0, total: 0 },
            B4: { aules: 0, web: 0, total: 0 },
            B5: { aules: 0, web: 0, total: 0 }
        };
        const getBlocKey = (id, fallbackBlocId = null) => {
            if (typeof id === 'string') {
                if (id.startsWith('B1_')) return 'B1';
                if (id.startsWith('B2_')) return 'B2';
                if (id.startsWith('B3_')) return 'B3';
                if (id.startsWith('B4_')) return 'B4';
                if (id.startsWith('B5_')) return 'B5';
            }
            if (fallbackBlocId && blocs[fallbackBlocId]) return fallbackBlocId;
            return 'B1';
        };

        let obligatories = 0;
        let web = 0;
        let mecaLlicons = 0;
        let mecaInsignies = 0;
        let mecaLliconsCount = 0;
        let especials = 0;
        let kahoot = 0;
        let convivencia = 0;
        const detalls = [];
        const avisosAuditoria = [];

        // 1. Tasques obligatòries (Aules / Curriculars), Especials, Kahoot, Meca insígnies i Penalitzacions directes
        const badgeById = new Map(INSIGNIES.map(b => [b.id, b]));
        uniqueBadges.forEach(bId => {
            const badge = badgeById.get(bId);
            if (!badge) return;
            const xp = badge.punts || 0;

            if (badge.categoria === 'ACTIVITAT') {
                if (WEB_ONLY_IDS.has(bId)) return; // Es computen dins de Reptes Web sense duplicar
                obligatories += xp;
                const bKey = getBlocKey(bId);
                blocs[bKey].aules += xp;
                detalls.push({ grup: 'obligatories', bloc: bKey, id: bId, nom: badge.nom, xp });
            } else if (badge.categoria === 'ESPECIAL' || badge.categoria === 'PRO' || badge.categoria === 'SUPERAT' || badge.categoria === 'PLATINUM') {
                if (xp !== 0) {
                    especials += xp;
                    detalls.push({ grup: 'especials', id: bId, nom: badge.nom, xp });
                }
            } else if (badge.categoria && badge.categoria.startsWith('KAHOOT')) {
                kahoot += xp;
                detalls.push({ grup: 'kahoot', id: bId, nom: badge.nom, xp });
            } else if (badge.categoria === 'MECANOGRAFIA') {
                if (xp !== 0) {
                    mecaInsignies += xp;
                    detalls.push({ grup: 'meca_insignies', id: bId, nom: badge.nom, xp });
                }
                if ((bId === 'MEC_04' || bId === 'MEC_05') && (student.mecaStats?.maxLevel || 0) < 16) {
                    avisosAuditoria.push(`Insígnia «${badge.nom}» (+${xp} XP) assignada abans dels Blocs 4–5 (lliçó màx. actual: ${student.mecaStats?.maxLevel || 0}).`);
                }
            } else if (badge.categoria === 'PENALITZACIO' && badge.tipusPenalitzacio !== 'progressiva') {
                convivencia += xp;
                detalls.push({ grup: 'convivencia', id: bId, nom: `${badge.nom} (Directa)`, xp });
            }
        });

        // 2. Avisos progressius de convivència
        const conv = this.getStudentConvivencia(student);
        INSIGNIES.filter(b => b.categoria === 'PENALITZACIO' && b.tipusPenalitzacio === 'progressiva').forEach(b => {
            const maxA = b.maxAvisos || 5;
            const avisos = Math.max(0, Math.min(maxA, parseInt(conv.avisos[b.id] || 0, 10) || 0));
            if (avisos > 0) {
                const xpPen = avisos * (b.puntsPerAvis || -10);
                convivencia += xpPen;
                detalls.push({ grup: 'convivencia', id: b.id, nom: `${b.nom} (${avisos}/${maxA} avisos)`, xp: xpPen });
            }
        });

        // 3. Reptes Web (progress completat + B1_R0 / B1_FINAL sense duplicar mai)
        const sProg = (this.progress && this.progress[student.id]) ? this.progress[student.id] : {};
        const seenWebIds = new Set();
        Object.keys(sProg).forEach(rId => {
            const entry = sProg[rId];
            if (!entry || !entry.completat) return;
            const badge = badgeById.get(rId);
            const xp = (typeof entry.punts === 'number' && !isNaN(entry.punts))
                ? entry.punts
                : (badge ? (badge.punts || 0) : 25);
            const bKey = getBlocKey(rId, entry.blocId);
            const notaVal = (typeof entry.nota === 'number' && !isNaN(entry.nota))
                ? entry.nota
                : (entry.respostes && typeof entry.respostes.nota === 'number' && !isNaN(entry.respostes.nota) ? entry.respostes.nota : null);
            const encertsVal = (entry.respostes && typeof entry.respostes.encerts === 'number') ? entry.respostes.encerts : null;
            const totalVal = (entry.respostes && typeof entry.respostes.total === 'number') ? entry.respostes.total : null;
            const guiaCompletada = !!(entry.respostes && entry.respostes.guiaCompletada);
            web += xp;
            blocs[bKey].web += xp;
            seenWebIds.add(rId);
            detalls.push({
                grup: 'web',
                bloc: bKey,
                id: rId,
                nom: badge ? badge.nom : `Repte Web (${rId})`,
                xp,
                nota: notaVal,
                encerts: encertsVal,
                total: totalVal,
                data: entry.data || null,
                guiaCompletada,
                origen: 'progres'
            });
        });

        WEB_ONLY_IDS.forEach(wId => {
            if (uniqueBadges.includes(wId)) {
                const badge = badgeById.get(wId);
                if (!seenWebIds.has(wId)) {
                    const xp = badge ? (badge.punts || 0) : 0;
                    web += xp;
                    blocs.B1.web += xp;
                    seenWebIds.add(wId);
                    detalls.push({
                        grup: 'web',
                        bloc: 'B1',
                        id: wId,
                        nom: `${badge ? badge.nom : wId} (assignat manualment)`,
                        xp,
                        nota: null,
                        encerts: null,
                        total: null,
                        data: null,
                        guiaCompletada: false,
                        origen: 'manual'
                    });
                } else {
                    avisosAuditoria.push(`«${badge ? badge.nom : wId}» consta tant a progrés web com a insígnies manuals (comptat només 1 vegada).`);
                }
            }
        });

        // 4. Lliçons superades del Gimnàs de Mecanografia (15/25/30 XP 1 sola vegada per lliçó)
        const recs = (student.mecaStats && student.mecaStats.records) ? student.mecaStats.records : {};
        MECANOGRAFIA_LESSONS.forEach(lesson => {
            const r = recs[lesson.id];
            if (r && (r.completions || 0) > 0) {
                const xp = lesson.puntsPerSuperacio || 0;
                mecaLlicons += xp;
                mecaLliconsCount++;
                detalls.push({
                    grup: 'meca_llicons',
                    id: lesson.id,
                    nom: `Lliçó ${lesson.id.replace('mec-', '')} (Bloc ${lesson.bloc}) · ${r.maxPpm || 0} PPM / ${r.bestPrecisio || 0}%`,
                    xp
                });
            }
        });

        const mecanografia = mecaLlicons + mecaInsignies;
        Object.keys(blocs).forEach(k => {
            blocs[k].total = blocs[k].aules + blocs[k].web;
        });

        const calculat = Math.max(0, obligatories + web + mecanografia + especials + kahoot + convivencia);
        const guardat = student.punts || 0;
        const desquadre = guardat - calculat;
        if (desquadre !== 0) {
            avisosAuditoria.unshift(
                desquadre > 0
                    ? `Hi ha +${desquadre} XP guardats que NO corresponen a cap tasca, repte, lliçó ni insígnia.`
                    : `Falten ${Math.abs(desquadre)} XP respecte a la suma real de mèrits assolits.`
            );
        }

        return {
            obligatories,
            web,
            mecanografia,
            mecaLlicons,
            mecaInsignies,
            mecaLliconsCount,
            especials,
            kahoot,
            convivencia,
            calculat,
            guardat,
            desquadre,
            blocs,
            detalls,
            avisosAuditoria
        };
    }

    // Sincronitza exactament les insígnies de nivell (N1..N12) amb l'XP actual (afegint o retirant si baixa)
    syncLevelBadgesExact(student) {
        if (!student) return false;
        student.insignies = Array.isArray(student.insignies) ? student.insignies : [];
        const curLevel = getLevelForXP(student.punts || 0).nivell;
        const before = student.insignies.join(',');
        // Retirar nivells superiors al rang actual
        student.insignies = student.insignies.filter(id => {
            const m = /^N(\d+)$/.exec(id);
            if (!m) return true;
            return parseInt(m[1], 10) <= curLevel;
        });
        // Assegurar tots els nivells fins al rang actual
        for (let i = 1; i <= curLevel; i++) {
            const bId = `N${i}`;
            if (!student.insignies.includes(bId)) student.insignies.push(bId);
        }
        return student.insignies.join(',') !== before;
    }

    // Recalcula i quadra l'XP guardat d'un alumne amb la suma matemàtica exacta dels seus mèrits
    reconcileStudentPoints(studentId) {
        const student = this.students.find(s => s.id === studentId);
        if (!student) return { ok: false, error: 'Alumne no trobat.' };
        const bd = this.getStudentPointsBreakdown(student);
        const diff = bd.calculat - bd.guardat;
        if (diff === 0) return { ok: true, changed: false, student, diff: 0, newTotal: bd.calculat };

        student.punts = bd.calculat;
        student.punts_aules = this.getStudentBadgePoints(student);
        student.puntsAules = student.punts_aules;
        student.puntsWeb = Math.max(0, student.punts - student.punts_aules);
        this.syncLevelBadgesExact(student);

        this.saveStudents();
        if (this.currentStudent && this.currentStudent.id === student.id) {
            this.currentStudent = { ...student };
            localStorage.setItem('rdr_session_student', JSON.stringify(this.currentStudent));
        }
        const teacherId = this.currentTeacher ? this.currentTeacher.id : null;
        supabaseManager.saveAlumne(student);
        supabaseManager.registrarMovimentPunts(
            student.id,
            'ajust_docent',
            diff,
            `Auditoria i quadrat automàtic d'XP (${bd.guardat} -> ${bd.calculat} XP)`,
            'AUDIT_RECONCILE',
            teacherId
        );
        this.notify();
        return { ok: true, changed: true, student, diff, newTotal: bd.calculat };
    }

    // Recalcula i quadra en bloc tots els alumnes d'una llista d'IDs que tinguen desquadre
    reconcileStudentsPoints(studentIds = []) {
        let updated = 0;
        const teacherId = this.currentTeacher ? this.currentTeacher.id : null;
        (studentIds || []).forEach(sId => {
            const student = this.students.find(s => s.id === sId);
            if (!student) return;
            const bd = this.getStudentPointsBreakdown(student);
            const diff = bd.calculat - bd.guardat;
            if (diff === 0) return;
            student.punts = bd.calculat;
            student.punts_aules = this.getStudentBadgePoints(student);
            student.puntsAules = student.punts_aules;
            student.puntsWeb = Math.max(0, student.punts - student.punts_aules);
            this.syncLevelBadgesExact(student);
            supabaseManager.saveAlumne(student);
            supabaseManager.registrarMovimentPunts(
                student.id,
                'ajust_docent',
                diff,
                `Auditoria i quadrat massiu d'XP (${bd.guardat} -> ${bd.calculat} XP)`,
                'AUDIT_RECONCILE',
                teacherId
            );
            updated++;
        });
        if (updated > 0) {
            this.saveStudents();
            this.notify();
        }
        return { ok: true, updated };
    }

    // Retorna el desglossament de punts (Insígnies, Web, Total) per a un alumne
    getStudentPoints(student) {
        if (!student) return { insignies: 0, aules: 0, web: 0, total: 0 };
        // Els punts d'insígnies es calculen directament del catàleg d'insígnies atorgades
        const insignies = this.getStudentBadgePoints(student);
        const total = student.punts || 0;
        const web = Math.max(0, total - insignies);
        return {
            insignies,
            aules: insignies, // àlies de retrocompatibilitat
            web,
            total
        };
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

    // Sumar o restar un avís (+1 / -1) en una insígnia negativa progressiva (1/5 .. 5/5)
    adjustPenaltyWarning(studentId, badgeId, delta = 1) {
        const student = this.students.find(s => s.id === studentId);
        if (!student) return { ok: false, error: 'Alumne no trobat' };
        const badge = INSIGNIES.find(b => b.id === badgeId && b.categoria === 'PENALITZACIO' && b.tipusPenalitzacio === 'progressiva');
        if (!badge) return { ok: false, error: 'Insígnia progressiva no trobada' };

        const conv = this.ensureStudentConvivencia(student);
        const maxA = badge.maxAvisos || 5;
        const prevA = Math.max(0, Math.min(maxA, parseInt(conv.avisos[badgeId] || 0, 10) || 0));
        const nextA = Math.max(0, Math.min(maxA, prevA + delta));
        if (nextA === prevA) return { ok: true, student, badge, avisos: nextA, changed: false };

        const actualDelta = nextA - prevA;
        const xpDelta = actualDelta * (badge.puntsPerAvis || -10);
        conv.avisos[badgeId] = nextA;
        student.insignies = student.insignies || [];
        student.punts = Math.max(0, (student.punts || 0) + xpDelta);

        const teacherId = this.currentTeacher ? this.currentTeacher.id : null;
        let completedNow = false;

        if (nextA >= maxA) {
            if (!student.insignies.includes(badgeId)) {
                student.insignies.push(badgeId);
                completedNow = true;
            }
            this.applyForcedPenaltyLock(student, badge);
            supabaseManager.saveAlumneInsignia(student.id, badgeId, {
                origen: 'convivencia',
                puntsXp: badge.punts || (maxA * (badge.puntsPerAvis || -10)),
                atorgadaPer: teacherId,
                motiu: `${badge.nom} (${nextA}/${maxA} avisos)`
            });
        } else if (student.insignies.includes(badgeId)) {
            student.insignies = student.insignies.filter(id => id !== badgeId);
            if (conv.destacadaBloquejada && conv.destacadaBloquejada.badgeId === badgeId) {
                conv.destacadaBloquejada = null;
            }
            if (student.insigniaDestacada === badgeId) {
                student.insigniaDestacada = null;
            }
            supabaseManager.deleteAlumneInsignia(student.id, badgeId);
        }

        student.punts_aules = this.getStudentBadgePoints(student);
        student.puntsAules = student.punts_aules;
        this.ensureLevelBadges(student);

        this.saveStudents();
        supabaseManager.saveAlumne(student);
        supabaseManager.registrarMovimentPunts(
            student.id,
            actualDelta > 0 ? 'convivencia' : 'ajust_docent',
            xpDelta,
            actualDelta > 0 ? `Avís ${nextA}/${maxA}: ${badge.nom}` : `Retirada avís (${nextA}/${maxA}): ${badge.nom}`,
            badgeId,
            teacherId
        );
        this.notify();
        return { ok: true, student, badge, avisos: nextA, completedNow, changed: true };
    }

    // Quotes de CiberCoin per classe en insígnies especials manuals (1 🪙 per als N primers de cada classe)
    getClassQuotaCoinLimit(badgeId) {
        if (badgeId === 'ESP_04') return 1; // 1r de cada classe (+1 🪙)
        if (badgeId === 'ESP_05') return 5; // 5 primers de cada classe (+1 🪙 cadascun)
        return 0;
    }

    getClassQuotaCoinStatus(badgeId, classeId) {
        const limit = this.getClassQuotaCoinLimit(badgeId);
        if (!limit || !classeId) return { limit: 0, used: 0, remaining: 0 };
        const used = (this.students || []).filter(s =>
            !s.isVirtualDemo &&
            s.classeId === classeId &&
            Array.isArray(s.insignies) &&
            s.insignies.includes(badgeId)
        ).length;
        return { limit, used, remaining: Math.max(0, limit - used) };
    }

    _recordQuotaCoinAward(student, badgeId) {
        if (!student || !badgeId) return;
        if (!student.escapeEstat || typeof student.escapeEstat !== 'object') {
            student.escapeEstat = {};
        }
        if (!Array.isArray(student.escapeEstat._quotaCoins)) {
            student.escapeEstat._quotaCoins = [];
        }
        if (!student.escapeEstat._quotaCoins.includes(badgeId)) {
            student.escapeEstat._quotaCoins.push(badgeId);
        }
    }

    _consumeQuotaCoinAward(student, badgeId) {
        if (!student || !badgeId || !student.escapeEstat || !Array.isArray(student.escapeEstat._quotaCoins)) {
            return false;
        }
        const idx = student.escapeEstat._quotaCoins.indexOf(badgeId);
        if (idx >= 0) {
            student.escapeEstat._quotaCoins.splice(idx, 1);
            return true;
        }
        return false;
    }

    // Assignació d'insígnia manual (Especials, Kahoot, Aules o Convivència)
    assignManualBadge(studentId, badgeId) {
        const student = this.students.find(s => s.id === studentId);
        if (!student) return { ok: false, error: 'Alumne no trobat' };
        const badge = INSIGNIES.find(b => b.id === badgeId);
        if (!badge) return { ok: false, error: 'Insígnia no trobada al catàleg' };

        // Si és una penalització progressiva, pujar directament al màxim d'avisos (5/5)
        if (badge.categoria === 'PENALITZACIO' && badge.tipusPenalitzacio === 'progressiva') {
            const curA = this.getPenaltyWarningsCount(student, badgeId);
            const maxA = badge.maxAvisos || 5;
            if (curA >= maxA) return { ok: false, error: 'L\'alumne ja té esta insígnia al 5/5' };
            return this.adjustPenaltyWarning(studentId, badgeId, maxA - curA);
        }

        student.insignies = student.insignies || [];
        if (student.insignies.includes(badgeId)) {
            return { ok: false, error: 'L\'alumne ja té esta insígnia assignada' };
        }

        // Comprovar quota de CiberCoins per classe abans d'afegir la insígnia (ESP_04: 1r, ESP_05: 5 primers)
        const quotaLimit = this.getClassQuotaCoinLimit(badgeId);
        let quotaCoinBonus = 0;
        let quotaRank = null;
        if (quotaLimit > 0 && student.classeId) {
            const holdersInClassBefore = (this.students || []).filter(s =>
                !s.isVirtualDemo &&
                s.classeId === student.classeId &&
                s.id !== student.id &&
                Array.isArray(s.insignies) &&
                s.insignies.includes(badgeId)
            ).length;
            if (holdersInClassBefore < quotaLimit) {
                quotaCoinBonus = 1;
                quotaRank = holdersInClassBefore + 1;
            }
        }

        student.insignies.push(badgeId);
        const alreadyCompletedOnWeb = (badgeId === 'B1_R0' || badgeId === 'B1_FINAL') &&
            !!(this.progress && this.progress[student.id] && this.progress[student.id][badgeId] && this.progress[student.id][badgeId].completat);
        const puntsChange = alreadyCompletedOnWeb ? 0 : (badge.punts || 0);
        student.punts = Math.max(0, (student.punts || 0) + puntsChange);

        // Si és una penalització directa, bloquejar-la com a insígnia destacada (7 dies o tot el curs per El Troll)
        if (badge.categoria === 'PENALITZACIO') {
            this.applyForcedPenaltyLock(student, badge);
        }

        // Recompensa automàtica de Monedes Digitals (CiberCoins): base + quota per classe
        const baseMonedes = badge.monedes || 0;
        const monedesChange = baseMonedes + quotaCoinBonus;
        if (monedesChange > 0) {
            student.monedes = (student.monedes || 0) + monedesChange;
            student.monedesAcumulades = (student.monedesAcumulades || 0) + monedesChange;
        }
        if (quotaCoinBonus > 0) {
            this._recordQuotaCoinAward(student, badgeId);
        }

        // Sincronitzar punts_aules com a Punts Insígnies per compatibilitat amb Supabase
        student.punts_aules = this.getStudentBadgePoints(student);
        student.puntsAules = student.punts_aules;

        // Comprovar i atorgar automàticament els emblemes de nivell assolits
        this.ensureLevelBadges(student);
        this.checkAndAwardLevelCoins(student);

        this.saveStudents();
        if (this.currentStudent && this.currentStudent.id === student.id) {
            this.currentStudent.insignies = [...student.insignies];
            this.currentStudent.punts = student.punts;
            this.currentStudent.monedes = student.monedes;
            this.currentStudent.monedesAcumulades = student.monedesAcumulades;
            this.currentStudent.punts_aules = student.punts_aules;
            this.currentStudent.puntsAules = student.puntsAules;
            this.currentStudent.escapeEstat = student.escapeEstat ? { ...student.escapeEstat } : {};
            localStorage.setItem('rdr_session_student', JSON.stringify(this.currentStudent));
        }
        const teacherId = this.currentTeacher ? this.currentTeacher.id : null;
        supabaseManager.saveAlumne(student);
        supabaseManager.saveAlumneInsignia(student.id, badgeId, {
            origen: badge.categoria === 'PENALITZACIO' ? 'convivencia' : (badge.categoria.startsWith('KAHOOT') ? 'kahoot' : 'manual'),
            puntsXp: puntsChange,
            atorgadaPer: teacherId,
            motiu: quotaCoinBonus > 0
                ? `${badge.nom} (${quotaLimit === 1 ? '1r' : `Top ${quotaRank}/${quotaLimit}`} classe ${student.classeId} · +1 🪙)`
                : badge.nom
        });
        if (puntsChange !== 0) {
            supabaseManager.registrarMovimentPunts(
                student.id,
                badge.categoria === 'PENALITZACIO' ? 'convivencia' : 'insignia',
                puntsChange,
                `Insígnia: ${badge.nom}`,
                badgeId,
                teacherId
            );
        }
        if (baseMonedes > 0) {
            supabaseManager.registrarMovimentMonedes(
                student.id,
                baseMonedes,
                'insignia',
                `Recompensa insígnia: ${badge.nom}`,
                badgeId,
                teacherId
            );
        }
        if (quotaCoinBonus > 0) {
            supabaseManager.registrarMovimentMonedes(
                student.id,
                quotaCoinBonus,
                'insignia',
                quotaLimit === 1
                    ? `1r de la classe ${student.classeId} en aconseguir ${badge.nom}`
                    : `Top ${quotaRank}/${quotaLimit} de la classe ${student.classeId} en aconseguir ${badge.nom}`,
                badgeId,
                teacherId
            );
        }
        // Comprovar si l'alumne assoleix el Trofeu Platí (100% de les insígnies actives del curs)
        if (badgeId !== 'TROFEU_PLATI' && badge.categoria !== 'PENALITZACIO') {
            this.checkAndAwardPlatinumBadge(student);
        }
        this.notify();
        return { ok: true, student, badge, monedesAtorgades: monedesChange, quotaRank, quotaLimit };
    }

    // Retirar insígnia manual
    revokeManualBadge(studentId, badgeId) {
        const student = this.students.find(s => s.id === studentId);
        if (!student) return { ok: false, error: 'Alumne no trobat' };
        const badge = INSIGNIES.find(b => b.id === badgeId);
        if (!badge) return { ok: false, error: 'Insígnia no trobada al catàleg' };

        // Si és una penalització progressiva, reiniciar tots els avisos a 0
        if (badge.categoria === 'PENALITZACIO' && badge.tipusPenalitzacio === 'progressiva') {
            const curA = this.getPenaltyWarningsCount(student, badgeId);
            if (curA > 0) {
                return this.adjustPenaltyWarning(studentId, badgeId, -curA);
            }
        }

        student.insignies = (student.insignies || []).filter(id => id !== badgeId);
        if (badge.categoria === 'PENALITZACIO') {
            const conv = this.ensureStudentConvivencia(student);
            if (conv.destacadaBloquejada && conv.destacadaBloquejada.badgeId === badgeId) {
                conv.destacadaBloquejada = null;
            }
        }
        if (student.insigniaDestacada === badgeId) {
            student.insigniaDestacada = null;
        }
        const puntsChange = badge.punts || 0;
        student.punts = Math.max(0, (student.punts || 0) - puntsChange);

        // Descomptar monedes atorgades si la insígnia en donava (base + moneda de quota si la va rebre)
        const revokedQuotaCoin = this._consumeQuotaCoinAward(student, badgeId) ? 1 : 0;
        const monedesChange = (badge.monedes || 0) + revokedQuotaCoin;
        if (monedesChange > 0) {
            student.monedes = Math.max(0, (student.monedes || 0) - monedesChange);
            student.monedesAcumulades = Math.max(0, (student.monedesAcumulades || 0) - monedesChange);
        }

        // Sincronitzar punts_aules com a Punts Insígnies per compatibilitat amb Supabase
        student.punts_aules = this.getStudentBadgePoints(student);
        student.puntsAules = student.punts_aules;

        // Comprovar i atorgar automàticament els emblemes de nivell assolits
        this.ensureLevelBadges(student);
        this.checkAndAwardLevelCoins(student);

        this.saveStudents();
        if (this.currentStudent && this.currentStudent.id === student.id) {
            this.currentStudent.insignies = [...student.insignies];
            this.currentStudent.insigniaDestacada = student.insigniaDestacada;
            this.currentStudent.punts = student.punts;
            this.currentStudent.monedes = student.monedes;
            this.currentStudent.monedesAcumulades = student.monedesAcumulades;
            this.currentStudent.punts_aules = student.punts_aules;
            this.currentStudent.puntsAules = student.puntsAules;
            this.currentStudent.escapeEstat = student.escapeEstat ? { ...student.escapeEstat } : {};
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
        if (monedesChange > 0) {
            supabaseManager.registrarMovimentMonedes(
                student.id,
                -monedesChange,
                'ajust_docent',
                `Retirada insígnia: ${badge.nom}`,
                badgeId,
                teacherId
            );
        }
        this.notify();
        return { ok: true, student, badge, monedesRetirades: monedesChange };
    }

    // Assignació d'insígnia a una llista concreta d'alumnes seleccionats
    assignBadgeToSelectedStudents(badgeId, studentIds, isRevoke = false) {
        const badge = INSIGNIES.find(b => b.id === badgeId);
        if (!badge) return { ok: false, error: 'Insígnia no trobada al catàleg' };
        if (!Array.isArray(studentIds) || studentIds.length === 0) {
            return { ok: false, error: 'Has de seleccionar com a mínim un alumne.' };
        }

        let count = 0;
        let coinsAwardedCount = 0;
        const puntsChange = badge.punts || 0;
        const baseMonedes = badge.monedes || 0;
        const quotaLimit = this.getClassQuotaCoinLimit(badgeId);
        const teacherId = this.currentTeacher ? this.currentTeacher.id : null;

        studentIds.forEach(sId => {
            const student = this.students.find(s => s.id === sId);
            if (!student) return;

            student.insignies = student.insignies || [];
            const hasBadge = student.insignies.includes(badgeId);

            if (!isRevoke && !hasBadge) {
                let quotaCoinBonus = 0;
                let quotaRank = null;
                if (quotaLimit > 0 && student.classeId) {
                    const holdersInClassBefore = (this.students || []).filter(s =>
                        !s.isVirtualDemo &&
                        s.classeId === student.classeId &&
                        s.id !== student.id &&
                        Array.isArray(s.insignies) &&
                        s.insignies.includes(badgeId)
                    ).length;
                    if (holdersInClassBefore < quotaLimit) {
                        quotaCoinBonus = 1;
                        quotaRank = holdersInClassBefore + 1;
                    }
                }

                student.insignies.push(badgeId);
                const alreadyCompletedOnWeb = (badgeId === 'B1_R0' || badgeId === 'B1_FINAL') &&
                    !!(this.progress && this.progress[student.id] && this.progress[student.id][badgeId] && this.progress[student.id][badgeId].completat);
                const effectivePunts = alreadyCompletedOnWeb ? 0 : puntsChange;
                student.punts = Math.max(0, (student.punts || 0) + effectivePunts);

                const effectiveMonedes = baseMonedes + quotaCoinBonus;
                if (effectiveMonedes > 0) {
                    student.monedes = (student.monedes || 0) + effectiveMonedes;
                    student.monedesAcumulades = (student.monedesAcumulades || 0) + effectiveMonedes;
                    coinsAwardedCount += effectiveMonedes;
                }
                if (quotaCoinBonus > 0) {
                    this._recordQuotaCoinAward(student, badgeId);
                }

                student.punts_aules = this.getStudentBadgePoints(student);
                student.puntsAules = student.punts_aules;

                supabaseManager.saveAlumne(student);
                supabaseManager.saveAlumneInsignia(student.id, badgeId, {
                    origen: badge.categoria === 'PENALITZACIO' ? 'convivencia' : (badge.categoria.startsWith('KAHOOT') ? 'kahoot' : 'manual'),
                    puntsXp: effectivePunts,
                    atorgadaPer: teacherId,
                    motiu: quotaCoinBonus > 0
                        ? `${badge.nom} (${quotaLimit === 1 ? '1r' : `Top ${quotaRank}/${quotaLimit}`} classe ${student.classeId} · +1 🪙)`
                        : badge.nom
                });
                if (effectivePunts !== 0) {
                    supabaseManager.registrarMovimentPunts(student.id, badge.categoria === 'PENALITZACIO' ? 'convivencia' : 'insignia', effectivePunts, `Insígnia en bloc: ${badge.nom}`, badgeId, teacherId);
                }
                if (baseMonedes > 0) {
                    supabaseManager.registrarMovimentMonedes(student.id, baseMonedes, 'insignia', `Recompensa insígnia en bloc: ${badge.nom}`, badgeId, teacherId);
                }
                if (quotaCoinBonus > 0) {
                    supabaseManager.registrarMovimentMonedes(
                        student.id,
                        quotaCoinBonus,
                        'insignia',
                        quotaLimit === 1
                            ? `1r de la classe ${student.classeId} en aconseguir ${badge.nom}`
                            : `Top ${quotaRank}/${quotaLimit} de la classe ${student.classeId} en aconseguir ${badge.nom}`,
                        badgeId,
                        teacherId
                    );
                }
                count++;
                this.ensureLevelBadges(student);
                this.checkAndAwardLevelCoins(student);
            } else if (isRevoke && hasBadge) {
                student.insignies = student.insignies.filter(id => id !== badgeId);
                if (student.insigniaDestacada === badgeId) {
                    student.insigniaDestacada = null;
                }
                student.punts = Math.max(0, (student.punts || 0) - puntsChange);
                const revokedQuotaCoin = this._consumeQuotaCoinAward(student, badgeId) ? 1 : 0;
                const effectiveMonedes = baseMonedes + revokedQuotaCoin;
                if (effectiveMonedes > 0) {
                    student.monedes = Math.max(0, (student.monedes || 0) - effectiveMonedes);
                    student.monedesAcumulades = Math.max(0, (student.monedesAcumulades || 0) - effectiveMonedes);
                }
                student.punts_aules = this.getStudentBadgePoints(student);
                student.puntsAules = student.punts_aules;

                supabaseManager.saveAlumne(student);
                supabaseManager.deleteAlumneInsignia(student.id, badgeId);
                if (puntsChange !== 0) {
                    supabaseManager.registrarMovimentPunts(student.id, 'ajust_docent', -puntsChange, `Retirada en bloc: ${badge.nom}`, badgeId, teacherId);
                }
                if (effectiveMonedes > 0) {
                    supabaseManager.registrarMovimentMonedes(student.id, -effectiveMonedes, 'ajust_docent', `Retirada en bloc: ${badge.nom}`, badgeId, teacherId);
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
        // Comprovar si algun dels alumnes seleccionats assoleix el Trofeu Platí
        if (!isRevoke && badgeId !== 'TROFEU_PLATI' && badge.categoria !== 'PENALITZACIO') {
            studentIds.forEach(id => {
                const s = this.students.find(st => st.id === id);
                if (s) this.checkAndAwardPlatinumBadge(s);
            });
        }
        this.notify();
        return { ok: true, updated: count, totalTargeted: studentIds.length, coinsAwarded: coinsAwardedCount, badge };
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

    // Comprova si estem en mode previsualització/simulació (mai guarda canvis reals ni toca Supabase)
    isPreviewSimulation() {
        return !!(this.previewStudent || (this.currentStudent && this.currentStudent.isVirtualDemo));
    }

    // Mode Previsualitzar com a alumne (real o alumne virtual avançat sense rànquing)
    startPreviewMode(studentId, preferredClasseId = null) {
        let student = null;
        if (studentId === VIRTUAL_DEMO_STUDENT.id || studentId === '__VIRTUAL_DEMO__') {
            const teacherClassIds = this.getTeacherClassIds();
            const demoClasse = (preferredClasseId && teacherClassIds.includes(preferredClasseId))
                ? preferredClasseId
                : this.getActiveTeacherClasseId();
            const demoGrup = this.getDefaultGrupForClasse(demoClasse);
            student = {
                ...VIRTUAL_DEMO_STUDENT,
                classeId: demoClasse,
                grupId: demoGrup,
                insignies: [...VIRTUAL_DEMO_STUDENT.insignies],
                insigniesNotificades: [...VIRTUAL_DEMO_STUDENT.insigniesNotificades],
                mecaStats: JSON.parse(JSON.stringify(VIRTUAL_DEMO_STUDENT.mecaStats)),
                escapeEstat: {},
                convivencia: {
                    avisos: { 'EN_06': 3, 'EN_02': 2 },
                    destacadaBloquejada: {
                        badgeId: 'EN_04',
                        permanent: false,
                        fins: new Date(Date.now() + 5 * 86400000).toISOString(),
                        atorgatEl: new Date().toISOString()
                    }
                },
                titolVip: null
            };
            this._previewSavedProgress = { studentId: student.id, existed: false, data: null };
            // Progrés virtual en memòria (mai guardat ni enviat a Supabase)
            this.progress[student.id] = {
                'B1_R0': { completat: true, punts: 25, respostes: { nota: 10 } },
                'B1_FINAL': { completat: true, punts: 50, respostes: { nota: 9 } },
                'B2_R1': { completat: true, punts: 25, respostes: { nota: 10 } }
            };
        } else {
            const realStudent = this.students.find(s => s.id === studentId);
            if (!realStudent) return false;
            // Clonar profundament l'alumne perquè cap acció en previsualització modifique l'alumne real
            student = JSON.parse(JSON.stringify(realStudent));
            this._previewSavedProgress = {
                studentId: student.id,
                existed: !!this.progress[student.id],
                data: this.progress[student.id] ? JSON.parse(JSON.stringify(this.progress[student.id])) : null
            };
        }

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
        // Restaurar el progrés original i descartar qualsevol canvi/compra simulada en memòria
        if (this._previewSavedProgress) {
            const snap = this._previewSavedProgress;
            if (snap.existed && snap.data) {
                this.progress[snap.studentId] = snap.data;
            } else {
                delete this.progress[snap.studentId];
            }
            this._previewSavedProgress = null;
        } else if (this.previewStudent && this.previewStudent.isVirtualDemo) {
            delete this.progress[this.previewStudent.id];
        }
        if (Array.isArray(this.beneficisAdquirits)) {
            this.beneficisAdquirits = this.beneficisAdquirits.filter(p => !p.isPreview);
        }
        this.previewStudent = null;
        if (this.savedTeacher) {
            this.currentTeacher = this.savedTeacher;
            this.isTeacherMode = true;
        }
        // En eixir de la previsualització com a docent, netejar sempre l'alumne simulat
        this.currentStudent = null;
        localStorage.removeItem('rdr_session_student');
        sound.playClick();
        this.setView('admin');
    }

    // Comprovar si un repte està obert per a l'alumne actual
    isRepteUnlocked(repteId) {
        // En mode professor directe (no en simulació d'alumne), tots els reptes estan oberts per a revisió docent
        if (this.isTeacherMode && !this.previewStudent) return true;

        // Mode simulació d'alumne o sessió d'alumne real
        const student = this.previewStudent || this.currentStudent;
        const classeId = student ? student.classeId : 'BCE';
        const config = this.classConfig[classeId];

        if (config && Array.isArray(config.reptesOberts)) {
            return config.reptesOberts.includes(repteId);
        }

        // Fallback de seguretat (si la configuració no s'ha carregat mai)
        return repteId === 'B1_R0';
    }

    // Toggle d'obertura de repte per classe des del panell del professor
    toggleRepteForClass(classeId, repteId) {
        const isAll = classeId === 'TOTES_MEUES' || !classeId;
        const targetClasses = isAll ? this.getTeacherClassIds() : [classeId];

        // Si és per a totes les classes, determinem si cal tancar o obrir per a totes uniformement
        let shouldOpen = false;
        if (isAll) {
            const allOpen = targetClasses.every(cId => 
                this.classConfig[cId] && Array.isArray(this.classConfig[cId].reptesOberts) && this.classConfig[cId].reptesOberts.includes(repteId)
            );
            shouldOpen = !allOpen;
        }

        targetClasses.forEach(cId => {
            if (!this.classConfig[cId]) {
                this.classConfig[cId] = { reptesOberts: ['B1_R0', 'B1_FINAL'], mecanografiaOberta: false };
            }
            let list = this.classConfig[cId].reptesOberts;
            if (isAll) {
                if (shouldOpen) {
                    if (!list.includes(repteId)) list.push(repteId);
                } else {
                    list = list.filter(id => id !== repteId);
                    this.classConfig[cId].reptesOberts = list;
                }
            } else {
                const idx = list.indexOf(repteId);
                if (idx >= 0) {
                    list.splice(idx, 1);
                } else {
                    list.push(repteId);
                }
            }
            supabaseManager.saveConfiguracioAula(cId, this.classConfig[cId].reptesOberts, this.classConfig[cId].mecanografiaOberta, {
                mecaMaxLevel: typeof this.classConfig[cId].mecaMaxLevel === 'number'
                    ? this.classConfig[cId].mecaMaxLevel
                    : this.mecaMaxUnlockedLevel,
                botigaOberta: !!this.classConfig[cId].botigaOberta
            });
        });
        this.saveClassConfig();
        sound.playClick();
        this.notify();
    }

    // Completar repte i sumar punts (intent únic: no permet re-enviar ni sobreescriure si ja està completat)
    completeRepte(blocId, repteId, puntsGuanyats, respostes = {}, forceOverwrite = false) {
        if (!this.currentStudent) return false;
        const sId = this.currentStudent.id;
        if (!this.progress[sId]) this.progress[sId] = {};
        
        const prev = this.progress[sId][repteId] || { completat: false, punts: 0 };
        if (prev.completat && !forceOverwrite) {
            return false;
        }
        const puntsIncrement = prev.completat ? Math.max(0, puntsGuanyats - prev.punts) : puntsGuanyats;

        this.progress[sId][repteId] = {
            completat: true,
            punts: prev.completat ? Math.max(prev.punts, puntsGuanyats) : puntsGuanyats,
            nota: typeof respostes?.nota === 'number' ? respostes.nota : (prev.nota ?? null),
            respostes: { ...(prev.respostes || {}), ...respostes },
            data: new Date().toISOString()
        };

        this.currentStudent.punts = (this.currentStudent.punts || 0) + puntsIncrement;

        // Si estem en previsualització o demo virtual, no guardar mai en localStorage ni Supabase
        if (this.isPreviewSimulation()) {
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
        this.checkAndAwardLevelCoins(this.currentStudent);

        sound.playBadge();
        this.notify();
    }

    // Rècord de mecanografia (atorga XP 1 SOLA vegada per nivell superat, bloqueja nivells tancats i gestiona 1r de classe +1 🪙 en MEC_04/MEC_05)
    async recordMecanografia(llicoId, ppm, precisio, puntsGuanyats, meta = {}) {
        if (!this.currentStudent) return { awardedPoints: 0, alreadyCompleted: false, blocked: true };

        const levelNum = parseInt((llicoId || '').replace('mec-', ''), 10);
        const maxUnlocked = this.getMecaMaxUnlockedLevel();
        if (!this.isTeacherMode || this.previewStudent) {
            if (maxUnlocked <= 0 || (!isNaN(levelNum) && levelNum > maxUnlocked)) {
                console.warn(`Bloquejat intent de guardar mecanografia ${llicoId} (maxUnlocked=${maxUnlocked})`);
                return { awardedPoints: 0, alreadyCompleted: false, blocked: true };
            }
        }

        // Estructura d'estadístiques de mecanografia per a la subclasificació
        if (!this.currentStudent.mecaStats) {
            this.currentStudent.mecaStats = {
                maxLevel: 0,
                records: {}
            };
        }
        if (!this.currentStudent.mecaStats.records) {
            this.currentStudent.mecaStats.records = {};
        }

        const recs = this.currentStudent.mecaStats.records;
        const prev = recs[llicoId] || { maxPpm: 0, bestPrecisio: 0, completions: 0 };
        const alreadyCompleted = (prev.completions || 0) > 0;
        // Només suma punts XP la PRIMERA vegada que se supera cada nivell (evita suma infinita en repetir)
        const awardedPoints = alreadyCompleted ? 0 : (puntsGuanyats || 0);

        if (awardedPoints > 0) {
            this.currentStudent.punts = (this.currentStudent.punts || 0) + awardedPoints;
        }

        recs[llicoId] = {
            maxPpm: Math.max(prev.maxPpm || 0, ppm),
            bestPrecisio: Math.max(prev.bestPrecisio || 0, precisio),
            completions: (prev.completions || 0) + 1,
            lastCompleted: new Date().toISOString()
        };

        if (!isNaN(levelNum)) {
            this.currentStudent.mecaStats.maxLevel = Math.max(
                this.currentStudent.mecaStats.maxLevel || 0,
                levelNum
            );
        }

        // Atorgament automàtic d'insígnies de Mecanografia (MEC_01..MEC_05)
        const isSim = this.isPreviewSimulation();
        if (!Array.isArray(this.currentStudent.insignies)) this.currentStudent.insignies = [];
        const hasRangeDone = (from, to) => {
            for (let n = from; n <= to; n++) {
                const r = recs[`mec-${n}`];
                if (!r || !(r.completions > 0)) return false;
            }
            return true;
        };

        const autoCandidates = [];
        if (hasRangeDone(1, 15)) autoCandidates.push('MEC_01');
        if (hasRangeDone(1, 20)) autoCandidates.push('MEC_02');
        if (hasRangeDone(1, 25)) autoCandidates.push('MEC_03');
        // MEC_04 (Precisió Quirúrgica: 0 errades reals en les 3 fases + ≥25 PPM) i MEC_05 (Dit de Llamp: ≥40 PPM i ≥95%) només als Blocs 4 i 5 (lliçons 16..25)
        const isFullKeyboardLesson = !isNaN(levelNum) && levelNum >= 16;
        const hasZeroRealErrors = typeof meta.totalErrors === 'number' ? (meta.totalErrors === 0) : (precisio === 100);
        if (isFullKeyboardLesson && hasZeroRealErrors && ppm >= 25) autoCandidates.push('MEC_04');
        if (isFullKeyboardLesson && ppm >= 40 && precisio >= 95) autoCandidates.push('MEC_05');

        const FIRST_IN_CLASS_COIN_BADGES = new Set(['MEC_04', 'MEC_05']);
        const myClasseId = this.currentStudent.classeId;
        const myStudentId = this.currentStudent.id;
        const classmatesIds = new Set(
            (this.students || [])
                .filter(s => s.classeId === myClasseId && s.id !== myStudentId)
                .map(s => s.id)
        );

        const newBadges = [];
        for (const bId of autoCandidates) {
            if (!this.isBadgeActive(bId)) continue;
            if (this.currentStudent.insignies.includes(bId)) continue;
            const bObj = INSIGNIES.find(b => b.id === bId);
            if (!bObj) continue;

            // Comprovar si és el 1r alumne de la seua classe en guanyar MEC_04 o MEC_05 (+1 🪙 extra)
            let firstInClassCoin = false;
            if (FIRST_IN_CLASS_COIN_BADGES.has(bId) && myClasseId) {
                let someoneInClassHasIt = (this.students || []).some(s =>
                    s.classeId === myClasseId &&
                    s.id !== myStudentId &&
                    Array.isArray(s.insignies) &&
                    s.insignies.includes(bId)
                );
                if (!someoneInClassHasIt && !isSim && supabaseManager.isCloudActive) {
                    const cloudHolderIds = await supabaseManager.getAlumneIdsWithInsignia(bId);
                    if (Array.isArray(cloudHolderIds)) {
                        someoneInClassHasIt = cloudHolderIds.some(hId => classmatesIds.has(hId));
                    }
                }
                firstInClassCoin = !someoneInClassHasIt;
            }

            this.currentStudent.insignies.push(bId);
            if (!Array.isArray(this.currentStudent.insigniesNotificades)) this.currentStudent.insigniesNotificades = [];
            if (!this.currentStudent.insigniesNotificades.includes(bId)) this.currentStudent.insigniesNotificades.push(bId);
            if (bObj.punts > 0) {
                this.currentStudent.punts = (this.currentStudent.punts || 0) + bObj.punts;
            }
            const totalCoinsForBadge = (bObj.monedes || 0) + (firstInClassCoin ? 1 : 0);
            if (totalCoinsForBadge > 0) {
                this.currentStudent.monedes = (this.currentStudent.monedes || 0) + totalCoinsForBadge;
                this.currentStudent.monedesAcumulades = (this.currentStudent.monedesAcumulades || 0) + totalCoinsForBadge;
            }
            newBadges.push({
                ...bObj,
                monedesAtorgades: totalCoinsForBadge,
                firstInClassCoin
            });
            if (!isSim) {
                supabaseManager.saveAlumneInsignia(this.currentStudent.id, bId, {
                    motiu: `Automàtica Mecanografia (${llicoId})${firstInClassCoin ? ` · 1r de la classe ${myClasseId}` : ''}`
                });
                if (bObj.punts > 0) {
                    supabaseManager.registrarMovimentPunts(this.currentStudent.id, 'insignia', bObj.punts, `Insígnia automàtica: ${bObj.nom}`, bId);
                }
                if (bObj.monedes > 0) {
                    supabaseManager.registrarMovimentMonedes(this.currentStudent.id, bObj.monedes, 'insignia', `Insígnia automàtica: ${bObj.nom}`, bId);
                }
                if (firstInClassCoin) {
                    supabaseManager.registrarMovimentMonedes(this.currentStudent.id, 1, 'insignia', `1r de la classe ${myClasseId} en aconseguir ${bObj.nom}`, bId);
                }
            }
        }

        if (isSim) {
            sound.playSuccess();
            this.notify();
            return { awardedPoints, alreadyCompleted, blocked: false, newBadges };
        }

        // Sincronitzar punts_aules i emblemes de nivell abans de pujar a Supabase
        this.currentStudent.punts_aules = this.getStudentBadgePoints(this.currentStudent);
        this.currentStudent.puntsAules = this.currentStudent.punts_aules;
        this.ensureLevelBadges(this.currentStudent);

        const idx = this.students.findIndex(s => s.id === this.currentStudent.id);
        if (idx >= 0) {
            this.students[idx] = { ...this.currentStudent };
        }
        this._lastLocalStudentSaveAt = Date.now();
        this.saveStudents();
        localStorage.setItem('rdr_session_student', JSON.stringify(this.currentStudent));
        supabaseManager.saveMecanografiaRecord(this.currentStudent.id, llicoId, ppm, precisio, awardedPoints);
        supabaseManager.saveAlumne(this.currentStudent);
        if (awardedPoints > 0 || newBadges.some(b => b.punts > 0)) {
            if (awardedPoints > 0) {
                supabaseManager.registrarMovimentPunts(this.currentStudent.id, 'mecanografia', awardedPoints, `Mecanografia ${llicoId} (${ppm} PPM, ${precisio}%)`, llicoId);
            }
            this.checkAndAwardLevelCoins(this.currentStudent);
        }
        sound.playSuccess();
        this.notify();
        return { awardedPoints, alreadyCompleted, blocked: false, newBadges };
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

    // Comprovar i atorgar automàticament 1 CiberCoin per assolir cadascun dels 3 últims nivells (N10, N11 i N12)
    checkAndAwardLevelCoins(student) {
        if (!student || student.isVirtualDemo || this.previewStudent) return 0;
        const pts = this.getStudentPoints(student);
        const lvl = getLevelForXP(pts.total);
        student.nivellsMonedesAtorgades = student.nivellsMonedesAtorgades || [];

        let coinsToAdd = 0;
        [10, 11, 12].forEach(lvlNum => {
            if (lvl.nivell >= lvlNum && !student.nivellsMonedesAtorgades.includes(lvlNum)) {
                student.nivellsMonedesAtorgades.push(lvlNum);
                coinsToAdd += 1;
            }
        });

        if (coinsToAdd > 0) {
            student.monedes = (student.monedes || 0) + coinsToAdd;
            student.monedesAcumulades = (student.monedesAcumulades || 0) + coinsToAdd;
            this.saveStudents();
            if (this.currentStudent && this.currentStudent.id === student.id) {
                this.currentStudent.monedes = student.monedes;
                this.currentStudent.monedesAcumulades = student.monedesAcumulades;
                this.currentStudent.nivellsMonedesAtorgades = student.nivellsMonedesAtorgades;
                localStorage.setItem('rdr_session_student', JSON.stringify(this.currentStudent));
            }
            supabaseManager.saveAlumne(student);
            supabaseManager.registrarMovimentMonedes(student.id, coinsToAdd, 'nivell', `Recompensa de rang (Nivell ${lvl.nivell})`, `N${lvl.nivell}`);
            this.notify();
        }
        return coinsToAdd;
    }

    // Comprovar si un alumne té desbloquejat un benefici permanent (ex: Pack d'Avatars)
    hasStudentUnlockedBenefici(studentId, beneficiId) {
        if (!studentId || !beneficiId) return false;
        return (this.beneficisAdquirits || []).some(p =>
            p.alumne_id === studentId &&
            p.benefici_id === beneficiId &&
            p.estat !== 'rebutjat'
        );
    }

    // Sol·licitar/adquirir un benefici de la Botiga amb CiberCoins (MAI resta XP)
    async adquirirBenefici(studentId, beneficiId, notesAlumne = '') {
        const isSim = this.isPreviewSimulation();
        const student = isSim
            ? (this.previewStudent || this.currentStudent)
            : this.students.find(s => s.id === studentId);
        if (!student) return { ok: false, error: 'Alumne no trobat' };
        if (!this.isBotigaOberta(student.classeId)) {
            return { ok: false, error: 'La Tenda està tancada temporalment pel professorat.' };
        }
        const activeSanction = this.getActiveForcedPenaltyBadge(student);
        if (activeSanction) {
            return {
                ok: false,
                error: `🔒 Tens la Tenda tancada temporalment per la sanció «${activeSanction.badge.nom}» (${activeSanction.textDurada}). Les teues CiberCoins continuen intactes.`
            };
        }
        if (beneficiId === 'BEN_PACK_AVATARS_1' && this.hasStudentUnlockedBenefici(student.id, beneficiId)) {
            return { ok: false, error: 'Ja tens este Pack de 6 Avatars desbloquejat! Pots triar-los des del teu avatar a la barra superior.' };
        }
        if (beneficiId === 'BEN_AVATAR_VIP' && this.hasStudentUnlockedBenefici(student.id, beneficiId)) {
            return { ok: false, error: 'Ja tens el Títol Personalitzat desbloquejat! Pots configurar-lo des del teu perfil a la barra superior.' };
        }
        if (beneficiId === 'BEN_INSIGNIA_KAHOOT_OR' && (student.insignies || []).includes('KHT_01')) {
            return { ok: false, error: 'Ja tens la medalla d\'Or al Kahoot («KHT - Guanyador de Kahoot») a la teua Vitrina!' };
        }
        const benefici = this.beneficisCataleg.find(b => b.id === beneficiId && b.actiu !== false);
        if (!benefici) return { ok: false, error: 'Benefici no disponible al catàleg' };

        const cost = benefici.cost_monedes || 1;
        if ((student.monedes || 0) < cost) {
            return { ok: false, error: `No tens prou monedes (necessites ${cost} 🪙 i en tens ${student.monedes || 0}).` };
        }

        // Helper intern per atorgar automàticament una insígnia vinculada a la compra (sense sumar monedes extra de la insígnia)
        const autoBadgeId = beneficiId === 'BEN_TECNIC' ? 'ESP_02' : (beneficiId === 'BEN_INSIGNIA_KAHOOT_OR' ? 'KHT_01' : null);
        const grantPurchasedBadge = (targetStudent, persistToCloud) => {
            if (!autoBadgeId) return null;
            targetStudent.insignies = targetStudent.insignies || [];
            if (targetStudent.insignies.includes(autoBadgeId)) return null;
            const bObj = INSIGNIES.find(b => b.id === autoBadgeId);
            if (!bObj) return null;
            targetStudent.insignies.push(autoBadgeId);
            const xpBonus = bObj.punts || 0;
            if (xpBonus > 0) {
                targetStudent.puntsAules = (targetStudent.puntsAules || 0) + xpBonus;
                targetStudent.punts = (targetStudent.puntsAules || 0) + (targetStudent.puntsWeb || 0);
            }
            const lvl = getLevelForXP(targetStudent.punts || 0);
            targetStudent.nivell = lvl.nivell;
            if (persistToCloud) {
                this.checkAndAwardPlatinumBadge(targetStudent);
                supabaseManager.saveAlumneInsignia(targetStudent.id, autoBadgeId, {
                    origen: 'tenda',
                    puntsXp: xpBonus,
                    motiu: `Atorgada automàticament en comprar «${benefici.nom}» a la Tenda`
                });
            }
            return bObj;
        };

        // En mode previsualització / simulació: simular la compra NOMÉS en memòria (mai toca Supabase ni l'alumne real)
        if (isSim) {
            student.monedes -= cost;
            const grantedBadge = grantPurchasedBadge(student, false);
            const previewRecord = {
                id: 'preview-ben-' + Date.now(),
                alumne_id: student.id,
                benefici_id: beneficiId,
                cost_monedes: cost,
                estat: 'sol_licitat',
                notes_alumne: notesAlumne || '',
                sol_licitat_el: new Date().toISOString(),
                isPreview: true
            };
            this.beneficisAdquirits.unshift(previewRecord);
            sound.playBadge();
            this.notify();
            return { ok: true, isPreview: true, adquisicio: previewRecord, benefici, grantedBadge };
        }

        student.monedes -= cost;
        const grantedBadge = grantPurchasedBadge(student, true);
        this._lastLocalStudentSaveAt = Date.now();
        if (this.currentStudent && this.currentStudent.id === student.id) {
            this.currentStudent.monedes = student.monedes;
            if (grantedBadge) {
                this.currentStudent.insignies = [...student.insignies];
                this.currentStudent.puntsAules = student.puntsAules;
                this.currentStudent.punts = student.punts;
                this.currentStudent.nivell = student.nivell;
            }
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

        await supabaseManager.saveAlumne(student);
        supabaseManager.registrarMovimentMonedes(student.id, -cost, 'bescanvi', `Benefici: ${benefici.nom}`, beneficiId);
        sound.playBadge();
        this.notify();
        return { ok: true, isPreview: false, adquisicio: cloudRecord || localRecord, benefici, grantedBadge };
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
        const avObj = AVATARS.find(a => a.id === avatarId);
        if (avObj && avObj.packId && !this.hasStudentUnlockedBenefici(this.currentStudent.id, avObj.packId)) {
            sound.playError();
            return;
        }
        this.currentStudent.avatar = avatarId;
        if (this.isPreviewSimulation()) {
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

    // Paleta d'estils i icones per al Títol Personalitzat VIP (BEN_AVATAR_VIP)
    getVipTitlePalette() {
        return {
            colors: {
                amber: { nom: 'Or', cls: 'bg-gradient-to-r from-amber-500/25 to-yellow-500/20 border-amber-400/70 text-amber-200 shadow-amber-500/20' },
                cyan: { nom: 'Cian', cls: 'bg-gradient-to-r from-cyan-500/25 to-sky-500/20 border-cyan-400/70 text-cyan-200 shadow-cyan-500/20' },
                purple: { nom: 'Morat', cls: 'bg-gradient-to-r from-purple-500/25 to-fuchsia-500/20 border-purple-400/70 text-purple-200 shadow-purple-500/20' },
                emerald: { nom: 'Maragda', cls: 'bg-gradient-to-r from-emerald-500/25 to-teal-500/20 border-emerald-400/70 text-emerald-200 shadow-emerald-500/20' },
                rose: { nom: 'Rosa', cls: 'bg-gradient-to-r from-rose-500/25 to-pink-500/20 border-rose-400/70 text-rose-200 shadow-rose-500/20' }
            },
            icons: ['👑', '⚡', '🔥', '🌟', '🚀', '💎', '🛡️', '🎯']
        };
    }

    // Obtindre el Títol VIP actiu d'un alumne (columna pròpia `titol_vip`, amb fallback per a dades antigues)
    getStudentTitolVip(student) {
        if (!student) return null;
        const raw = (student.titolVip && typeof student.titolVip === 'object')
            ? student.titolVip
            : (student.escapeEstat && student.escapeEstat._titolVip ? student.escapeEstat._titolVip : null);
        if (!raw) return null;
        const text = (raw.text || '').toString().trim();
        if (!text) return null;
        const palette = this.getVipTitlePalette();
        const color = palette.colors[raw.color] ? raw.color : 'amber';
        const icona = palette.icons.includes(raw.icona) ? raw.icona : '👑';
        return { text, color, icona };
    }

    // Generar HTML segur de la píndola del Títol VIP per a Rànquing, Podi i Navbar
    renderVipTitlePillHtml(student, compact = false) {
        const vip = this.getStudentTitolVip(student);
        if (!vip) return '';
        const palette = this.getVipTitlePalette();
        const styleCls = (palette.colors[vip.color] || palette.colors.amber).cls;
        const safeText = vip.text
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
        if (compact) {
            return `<span class="inline-flex items-center gap-0.5 px-1.5 py-0.2 rounded-full border text-[9px] font-black shadow-sm max-w-[120px] truncate ${styleCls}" title="Títol VIP: ${safeText}"><span>${vip.icona}</span><span class="truncate">${safeText}</span></span>`;
        }
        return `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] font-black shadow-sm ${styleCls}" title="Títol Personalitzat VIP: ${safeText}"><span>${vip.icona}</span><span>${safeText}</span></span>`;
    }

    // Guardar o netejar el Títol Personalitzat VIP de l'alumne actual (BEN_AVATAR_VIP)
    updateStudentTitolVip(text, color = 'amber', icona = '👑') {
        if (!this.currentStudent) return { ok: false, error: 'Has d\'iniciar sessió com a alumne.' };
        const hasUnlocked = this.hasStudentUnlockedBenefici(this.currentStudent.id, 'BEN_AVATAR_VIP');
        if (!hasUnlocked) {
            sound.playError();
            return { ok: false, error: 'Necessites desbloquejar el «Títol personalitzat al Rànquing» a la Tenda (2 🪙).' };
        }

        const palette = this.getVipTitlePalette();
        const cleanText = (text || '').toString().replace(/[<>\r\n]/g, '').trim().slice(0, 24);
        const safeColor = palette.colors[color] ? color : 'amber';
        const safeIcon = palette.icons.includes(icona) ? icona : '👑';

        if (this.currentStudent.escapeEstat && this.currentStudent.escapeEstat._titolVip) {
            delete this.currentStudent.escapeEstat._titolVip;
        }

        if (!cleanText) {
            this.currentStudent.titolVip = null;
        } else {
            this.currentStudent.titolVip = {
                text: cleanText,
                color: safeColor,
                icona: safeIcon,
                updatedAt: new Date().toISOString()
            };
        }

        if (this.isPreviewSimulation()) {
            sound.playSuccess();
            this.notify();
            return { ok: true, isPreview: true };
        }

        const idx = this.students.findIndex(s => s.id === this.currentStudent.id);
        if (idx >= 0) {
            this.students[idx].titolVip = this.currentStudent.titolVip ? { ...this.currentStudent.titolVip } : null;
            if (this.students[idx].escapeEstat && this.students[idx].escapeEstat._titolVip) {
                delete this.students[idx].escapeEstat._titolVip;
            }
        }
        this._lastLocalStudentSaveAt = Date.now();
        this.saveStudents();
        localStorage.setItem('rdr_session_student', JSON.stringify(this.currentStudent));
        supabaseManager.saveAlumne(this.currentStudent);
        sound.playSuccess();
        this.notify();
        return { ok: true, isPreview: false };
    }
}

export const state = new AppState();
